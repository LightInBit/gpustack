"""Develop and build the console alongside the server, without a submodule."""

import os
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Dict, List

from gpustack.utils.path_security import resolve_safe_path

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "git@github.com:LightInBit/gpustack-ui.git"
LOCK = ROOT / "ui.lock"


def configure() -> Path:
    config = ROOT / ".env.dev"
    if config.is_file() and not os.getenv("CI"):
        for line in config.read_text().splitlines():
            if line.strip() and not line.lstrip().startswith("#"):
                key, value = line.split("=", 1)
                os.environ.setdefault(key.strip(), value.strip())
    repo = (ROOT / os.getenv("UI_DIR", "../gpustack-ui")).resolve()
    if repo == ROOT or ROOT in repo.parents:
        raise ValueError("Keep UI_DIR outside the backend repository")
    return repo


def git(repo: Path, *args: str) -> str:
    return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()


def prepare(repo: Path, locked: bool) -> str:
    pin = LOCK.read_text().strip() if locked else ""
    if locked and not re.fullmatch("[0-9a-f]{40}", pin):
        raise ValueError("ui.lock must contain one full commit SHA")
    if not repo.exists():
        branch = os.getenv("UI_BRANCH", "dev")
        git(ROOT, "clone", "--branch", branch, REPOSITORY, str(repo))
        if locked:
            git(repo, "checkout", "--detach", pin)
    if not (repo / "pnpm-lock.yaml").is_file() or not (repo / ".git").exists():
        raise ValueError(f"Expected a gpustack-ui checkout at {repo}")
    sha = git(repo, "rev-parse", "HEAD")
    dirty = git(repo, "status", "--porcelain")
    if locked and (sha != pin or dirty):
        raise ValueError("Use a clean checkout at ui.lock via UI_DIR")
    return sha + ("-dirty" if dirty else "")


def frontend_env() -> Dict[str, str]:
    env = os.environ.copy()
    env.pop("GPUSTACK_DATABASE_URL", None)
    return env


def select_node() -> None:
    """Select Node only for commands that use frontend tooling."""
    node = shutil.which("node")
    if node and subprocess.check_output([node, "-v"], text=True).startswith("v22."):
        return
    nvm = Path(os.getenv("NVM_DIR", Path.home() / ".nvm"))
    for node in sorted(nvm.glob("versions/node/v22.*/bin/node"), reverse=True):
        if os.access(node, os.X_OK):
            os.environ["PATH"] = str(node.parent) + os.pathsep + os.environ["PATH"]
            return
    raise ValueError("Node 22 is required (see gpustack-ui/.nvmrc)")


def install(repo: Path) -> None:
    # Corepack reads the packageManager pin from the frontend's package.json.
    corepack = shutil.which("corepack")
    pnpm = [corepack, "pnpm"] if corepack else [shutil.which("pnpm") or "pnpm"]
    subprocess.run(
        [*pnpm, "install", "--frozen-lockfile"],
        cwd=repo,
        env=frontend_env(),
        check=True,
    )


def validate(dist: Path) -> None:
    if dist.is_symlink() or any(p.is_symlink() for p in dist.rglob("*")):
        raise ValueError("UI assets must not contain symbolic links")
    html = (dist / "index.html").read_text()
    if "<title>乾元 · Token Origin</title>" not in html:
        raise ValueError("Missing Token Origin page title")
    for folder in ("js", "css", "static"):
        paths = re.findall(rf'(?:src|href)="/({folder}/[^"]+)"', html)
        if not paths or not all(
            resolve_safe_path(path, dist, reject_dotdot_segments=True).is_file()
            for path in paths
        ):
            raise ValueError(f"Missing entry assets in {folder}")


def assemble(dist: Path, target: Path) -> None:
    validate(dist)
    target.mkdir(parents=True)
    for name in ("index.html", "favicon.png", "favicon.ico"):
        shutil.copy2(dist / name, target)
    for folder in ("js", "css", "static"):
        shutil.copytree(dist / folder, target / folder)
    shutil.copytree(ROOT / "static", target / "static", dirs_exist_ok=True)


def sync(dist: Path) -> None:
    target = ROOT / "gpustack/ui"
    if target.is_symlink():
        raise ValueError("Refusing to replace a linked UI directory")
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        staged = Path(tmp) / "ui"
        assemble(dist, staged)
        chart = Path("static/charts/gpustack-chart.tgz")
        if (target / chart).is_file():
            (staged / chart).parent.mkdir(exist_ok=True)
            shutil.copy2(resolve_safe_path(chart, target), staged / chart)
        previous = Path(tmp) / "previous"
        if target.exists():
            target.rename(previous)
        try:
            staged.rename(target)
        except BaseException:
            if previous.exists():
                previous.rename(target)
            raise


def stage_backend(stage: Path, dist: Path) -> None:
    # Include local edits and new source files, excluding ignored secrets, caches
    # and hashed assets from a local console build.
    files = git(ROOT, "ls-files", "-z", "--cached", "--others", "--exclude-standard")
    for name in files.split("\0"):
        if not name or name.startswith("gpustack/ui/"):
            continue
        source = ROOT / name
        if source.is_file():
            destination = stage / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(resolve_safe_path(name, ROOT), destination)
    assemble(dist, stage / "gpustack/ui")


def package(dist: Path, target: str, revision: str) -> None:
    env = dict(
        os.environ,
        VERSION=os.environ["GIT_VERSION"],
        GPUSTACK_BUILD_COMMIT=os.environ["GIT_COMMIT"],
        GPUSTACK_UI_COMMIT_ID=revision,
        UI_SOURCE="local",
    )
    if target == "package":
        env.setdefault("PACKAGE_NAMESPACE", "lightinbit")
    with tempfile.TemporaryDirectory() as tmp:
        stage = Path(tmp)
        stage_backend(stage, dist)
        subprocess.run(["make", target], cwd=stage, env=env, check=True)
        if target == "build":
            shutil.copytree(stage / "dist", ROOT / "dist", dirs_exist_ok=True)


def serve(commands: List[tuple]) -> None:
    children = []
    try:
        for command, cwd, env in commands:
            children.append(
                subprocess.Popen(command, cwd=cwd, env=env, start_new_session=True)
            )
        while all(child.poll() is None for child in children):
            time.sleep(0.2)
        raise SystemExit(
            next(c.returncode for c in children if c.returncode is not None)
        )
    finally:
        for child in children:
            try:
                os.killpg(child.pid, signal.SIGTERM)
            except ProcessLookupError:
                pass
        for child in children:
            try:
                child.wait(timeout=5)
            except subprocess.TimeoutExpired:
                os.killpg(child.pid, signal.SIGKILL)
                child.wait()


def develop(repo: Path, action: str) -> None:
    port = os.getenv("API_PORT", "8080")
    commands = []
    if action != "dev-ui":
        if not os.getenv("GPUSTACK_DATABASE_URL"):
            raise ValueError("Set GPUSTACK_DATABASE_URL in .env.dev or the environment")
        server = ["uv", "run", "gpustack", "start", "--gateway-mode", "disabled"]
        commands.append((server + ["--api-port", port], ROOT, os.environ.copy()))
    if action != "dev-server":
        if not (repo / "node_modules/.bin/max").exists():
            install(repo)
        env = dict(frontend_env(), PORT=os.getenv("UI_PORT", "9000"))
        env.setdefault("PROXY_HOST", f"http://127.0.0.1:{port}")
        commands.append((["npm", "run", "dev"], repo, env))
    serve(commands)


def build_ui(repo: Path, revision: str, locked: bool) -> None:
    env = dict(
        frontend_env(),
        GPUSTACK_UI_COMMIT_ID=revision[:7]
        + ("-dirty" if revision.endswith("-dirty") else ""),
    )
    command = (
        [shutil.which("npm") or "npm", "run", "build"]
        if os.name == "nt"
        else ["bash", "scripts/build"]
    )
    subprocess.run(command, cwd=repo, env=env, check=True)
    if locked:
        prepare(repo, True)


def ui_ready() -> bool:
    """A dependency-only install may have created mounting directories alone."""
    target = ROOT / "gpustack/ui"
    if target.is_symlink():
        raise ValueError("Refusing to use a linked UI directory")
    try:
        validate(target)
    except (FileNotFoundError, ValueError):
        return False
    return True


def initialize(repo: Path, action: str, locked: bool) -> None:
    """Reuse a working console for local development, or build it before startup."""
    needs_ui = locked or not ui_ready()
    if needs_ui or action in ("dev", "dev-install"):
        revision = prepare(repo, locked)
        select_node()
        if needs_ui or action == "dev-install":
            install(repo)
        if needs_ui:
            build_ui(repo, revision, locked)
            sync(repo / "dist")
    if action == "dev-install":
        subprocess.run(
            ["make", "install"],
            cwd=ROOT,
            env=dict(os.environ, UI_SOURCE="local"),
            check=True,
        )
    elif action in ("dev", "dev-server"):
        develop(repo, action)


def main(action: str) -> None:
    repo = configure()
    dist = repo / "dist"
    source = os.getenv("UI_SOURCE", "local")
    if source not in ("locked", "local"):
        raise ValueError("Integrated targets accept UI_SOURCE=local or locked")
    locked = source == "locked"
    if action in ("dev", "dev-install", "dev-server", "ui-ensure"):
        return initialize(repo, action, locked)
    if action == "ui-sync":
        if locked:
            raise ValueError("Use UI_SOURCE=locked make ui to rebuild from the pin")
        return sync(dist)
    revision = prepare(repo, locked and action != "ui-lock")
    if action == "ui-lock":
        if revision.endswith("-dirty"):
            raise ValueError("Commit frontend changes before locking the UI")
        LOCK.write_text(revision + "\n")
        return
    select_node()
    if action == "dev-ui":
        return develop(repo, action)
    install(repo)
    build_ui(repo, revision, locked)
    if action == "ui-build":
        validate(dist)
    elif action == "ui":
        sync(dist)
    elif action in ("build-all", "package-all"):
        package(dist, action.removesuffix("-all"), revision)


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, signal.default_int_handler)
    try:
        main(sys.argv[1])
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
    except KeyboardInterrupt:
        sys.exit(130)
