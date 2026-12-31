import os
import subprocess
from unittest.mock import Mock, call

import pytest
import yaml

from hack import ui


@pytest.fixture
def dist(tmp_path, monkeypatch):
    root = tmp_path / "backend"
    repo = tmp_path / "frontend"
    monkeypatch.setattr(ui, "ROOT", root)
    monkeypatch.setattr(ui, "select_node", Mock())
    monkeypatch.setattr(ui, "LOCK", root / "ui.lock")
    monkeypatch.setenv("UI_DIR", str(repo))
    monkeypatch.delenv("UI_SOURCE", raising=False)
    (root / "gpustack/ui").mkdir(parents=True)
    (root / "gpustack/ui/old.js").write_text("old")
    (root / "static/catalog_icons").mkdir(parents=True)
    (root / "static/catalog_icons/model.png").write_bytes(b"icon")
    (repo / ".git").mkdir(parents=True)
    (repo / "pnpm-lock.yaml").touch()
    assets = repo / "dist"
    for folder in ("css", "js", "static"):
        (assets / folder).mkdir(parents=True)
    (assets / "index.html").write_text(
        '<title>乾元 · Token Origin</title><link href="/css/main.css">'
        '<link href="/static/favicon.png"><script src="/js/main.js"></script>'
    )
    for name in (
        "js/main.js",
        "css/main.css",
        "js/main.js.gz",
        "favicon.png",
        "static/favicon.png",
        "favicon.ico",
        "latest.tar.gz",
    ):
        (assets / name).touch()
    return assets


def test_sync_replaces_chunks_and_keeps_backend_resources(dist):
    target = ui.ROOT / "gpustack/ui"
    chart = target / "static/charts/gpustack-chart.tgz"
    chart.parent.mkdir(parents=True)
    chart.write_bytes(b"chart")
    ui.main("ui-sync")
    assert chart.read_bytes() == b"chart"
    assert (target / "static/catalog_icons/model.png").read_bytes() == b"icon"
    assert (target / "js/main.js.gz").is_file()
    assert not (target / "latest.tar.gz").exists()
    assert not (target / "old.js").exists()


@pytest.mark.parametrize("failure", ["missing", "link", "wrong_brand", "traversal"])
def test_invalid_dist_cannot_damage_existing_ui(dist, failure):
    entry = dist / "js/main.js"
    if failure == "missing":
        entry.unlink()
    elif failure == "link":
        (dist / "js/linked").symlink_to(entry)
    else:
        page = dist / "index.html"
        original, replacement = (
            ("乾元", "other")
            if failure == "wrong_brand"
            else ("js/main.js", "js/../favicon.png")
        )
        page.write_text(page.read_text().replace(original, replacement))
    with pytest.raises(ValueError):
        ui.sync(dist)
    assert (ui.ROOT / "gpustack/ui/old.js").read_text() == "old"


def test_lock_requires_clean_matching_checkout(dist, monkeypatch):
    git = Mock(return_value="a" * 40)
    monkeypatch.setattr(ui, "git", git)
    git.side_effect = ["a" * 40, "", "a" * 40, " M src", "b" * 40, ""]
    ui.main("ui-lock")
    assert ui.LOCK.read_text() == "a" * 40 + "\n"
    with pytest.raises(ValueError, match="clean checkout"):
        ui.prepare(dist.parent, True)
    with pytest.raises(ValueError, match="clean checkout"):
        ui.prepare(dist.parent, True)
    assert all(c.args[1] in ("status", "rev-parse") for c in git.call_args_list)


def test_missing_repository_clones_and_checks_out_pin(dist, monkeypatch):
    repo = dist.parent
    moved = repo.rename(repo.with_name("source"))
    ui.LOCK.write_text("a" * 40)
    monkeypatch.setenv("UI_BRANCH", "dev")
    git = Mock()

    def fake_git(cwd, command, *args):
        if command == "clone":
            moved.rename(repo)
        return "a" * 40 if command == "rev-parse" else ""

    git.side_effect = fake_git
    monkeypatch.setattr(ui, "git", git)
    assert ui.prepare(repo, True) == "a" * 40
    assert git.call_args_list[:2] == [
        call(ui.ROOT, "clone", "--branch", "dev", ui.REPOSITORY, str(repo)),
        call(repo, "checkout", "--detach", "a" * 40),
    ]


def test_dev_passes_database_only_to_backend(dist, monkeypatch):
    monkeypatch.setenv("GPUSTACK_DATABASE_URL", "postgresql://example")
    monkeypatch.setenv("API_PORT", "8181")
    monkeypatch.setenv("UI_PORT", "9123")
    monkeypatch.delenv("PROXY_HOST", raising=False)
    monkeypatch.setattr(ui, "install", Mock())
    serve = Mock()
    monkeypatch.setattr(ui, "serve", serve)
    ui.develop(dist.parent, "dev")
    server, frontend = serve.call_args.args[0]
    assert server[0][-2:] == ["--api-port", "8181"]
    assert "GPUSTACK_DATABASE_URL" in server[2]
    assert "GPUSTACK_DATABASE_URL" not in frontend[2]
    assert frontend[2]["PROXY_HOST"] == "http://127.0.0.1:8181"
    assert frontend[2]["UI_PORT"] == frontend[2]["PORT"] == "9123"


@pytest.mark.parametrize("target", ["build", "package"])
def test_build_uses_isolated_source_tree_and_bundled_ui(dist, monkeypatch, target):
    monkeypatch.setenv("GIT_COMMIT", "a" * 40)
    monkeypatch.setenv("GIT_VERSION", "v1.0.0")
    monkeypatch.setattr(ui, "git", Mock(return_value="gpustack/ui/old.js\0Makefile\0"))
    (ui.ROOT / "Makefile").write_text("local edits")

    def run(command, cwd, env, check):
        assert command == ["make", target] and check
        assert env["UI_SOURCE"] == "local"
        assert env["GPUSTACK_UI_COMMIT_ID"] == "b" * 40
        assert (cwd / "Makefile").read_text() == "local edits"
        assert (cwd / "gpustack/ui/js/main.js").exists()
        assert not (cwd / "gpustack/ui/old.js").exists()
        if target == "build":
            (cwd / "dist").mkdir()
            (cwd / "dist/console.whl").touch()

    monkeypatch.setattr(ui.subprocess, "run", run)
    ui.package(dist, target, "b" * 40)
    assert (ui.ROOT / "gpustack/ui/old.js").exists()
    assert (ui.ROOT / "dist/console.whl").exists() == (target == "build")


def test_dev_config_preserves_exported_options(tmp_path, monkeypatch):
    monkeypatch.setattr(ui, "ROOT", tmp_path)
    monkeypatch.delenv("CI", raising=False)
    monkeypatch.delenv("UI_DIR", raising=False)
    monkeypatch.setenv("API_PORT", "8123")
    (tmp_path / ".env.dev").write_text("UI_DIR=../custom\nAPI_PORT=8080\n")
    assert ui.configure() == tmp_path.parent / "custom"
    assert os.environ["API_PORT"] == "8123"


def test_build_failure_never_syncs(dist, monkeypatch):
    monkeypatch.setattr(ui, "prepare", Mock(return_value="a" * 40))
    monkeypatch.setattr(ui, "install", Mock())
    monkeypatch.setattr(ui.subprocess, "run", Mock(side_effect=OSError("failed")))
    with pytest.raises(OSError, match="failed"):
        ui.main("ui")
    assert (ui.ROOT / "gpustack/ui/old.js").exists()


@pytest.mark.parametrize(
    "ref,requested,expected",
    [
        ("heads/dev", "", "dev"),
        ("heads/dev", "b" * 40, "b" * 40),
        ("heads/main", "b" * 40, "a" * 40),
        ("tags/v1.0.0", "", "a" * 40),
        ("heads/dev", "not-a-sha", None),
    ],
)
def test_ci_revision_selection(tmp_path, ref, requested, expected):
    path = ui.ROOT / ".github/workflows/integrated-build.yml"
    steps = yaml.safe_load(path.read_text())["jobs"]["build"]["steps"]
    script = next(step["run"] for step in steps if step.get("id") == "ui")
    (tmp_path / "gpustack").mkdir()
    (tmp_path / "gpustack/ui.lock").write_text("a" * 40 + "\n")
    output = tmp_path / "output"
    result = subprocess.run(
        ["bash", "-c", script],
        cwd=tmp_path,
        env={
            "PATH": os.environ["PATH"],
            "GITHUB_OUTPUT": str(output),
            "GITHUB_REF": f"refs/{ref}",
            "REQUESTED_SHA": requested,
        },
    )
    if expected is None:
        assert result.returncode != 0 and not output.exists()
    else:
        assert result.returncode == 0
        assert output.read_text().strip() == f"ref={expected}"


@pytest.mark.parametrize("action", ["dev-install", "dev", "dev-server", "ui-ensure"])
@pytest.mark.parametrize("partial", [False, True])
def test_initialize_console_before_use(dist, monkeypatch, action, partial):
    target = ui.ROOT / "gpustack/ui"
    if not partial:
        target.rename(target.with_name("previous"))
    else:
        ui.sync(dist)
        (target / "js/main.js").unlink()
    monkeypatch.setattr(ui, "prepare", Mock(return_value="a" * 40))
    monkeypatch.setattr(ui, "install", Mock())
    build = Mock()
    monkeypatch.setattr(ui, "build_ui", build)
    monkeypatch.setenv("UI_DOWNLOAD", "true")

    def check_ready(*args, **kwargs):
        assert ui.ui_ready()

    monkeypatch.setattr(ui, "develop", check_ready)
    monkeypatch.setattr(ui.subprocess, "run", check_ready)
    ui.main(action)
    build.assert_called_once_with(dist.parent, "a" * 40, False)
    assert ui.ui_ready()
    assert (target / "static/catalog_icons/model.png").exists()


@pytest.mark.parametrize("action", ["dev-server", "ui-ensure"])
def test_complete_console_needs_no_frontend_checkout_or_node(dist, monkeypatch, action):
    ui.sync(dist)
    target = ui.ROOT / "gpustack/ui"
    (target / "keep.txt").write_text("local")
    monkeypatch.setattr(ui, "prepare", Mock(side_effect=AssertionError))
    monkeypatch.setattr(ui, "select_node", Mock(side_effect=AssertionError))
    monkeypatch.setattr(ui, "develop", Mock())
    ui.main(action)
    assert (target / "keep.txt").read_text() == "local"


def test_locked_initialization_rebuilds_an_existing_console(dist, monkeypatch):
    ui.sync(dist)
    monkeypatch.setenv("UI_SOURCE", "locked")
    monkeypatch.setattr(ui, "prepare", Mock(return_value="a" * 40))
    monkeypatch.setattr(ui, "install", Mock())
    build = Mock()
    monkeypatch.setattr(ui, "build_ui", build)
    ui.main("ui-ensure")
    build.assert_called_once_with(dist.parent, "a" * 40, True)


@pytest.mark.parametrize("workflow", ["pr.yml", "pack.yaml"])
def test_ci_stages_console_before_packaging(workflow):
    workflows = ui.ROOT / ".github/workflows"
    steps = yaml.safe_load((workflows / workflow).read_text())["jobs"]["build"]["steps"]
    prepare = next(
        index
        for index, step in enumerate(steps)
        if step.get("uses") == "./.github/actions/prepare-console"
    )
    build = next(
        index
        for index, step in enumerate(steps)
        if step.get("run", "").strip() == "make build"
        or step.get("uses", "").startswith("docker/build-push-action@")
    )
    assert prepare < build
