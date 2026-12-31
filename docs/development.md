# Development Guide

## Prerequisites

1. Install Python (version 3.11 to 3.12).
2. Run a database (PostgreSQL or MySQL).

For example, to run a PostgreSQL database using Docker:
```bash
docker run --name my-postgres -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 -d --restart=always postgres
```

## Set Up Environment

First-time setup needs Node 22, Corepack or pnpm 9.3.0, uv, Helm and read
access to the frontend repository.

```bash
make install
```

## Run

Use `disabled` gateway mode and connect to your database for development:

```bash
uv run gpustack start --database-url postgresql://postgres:mysecretpassword@localhost:5432/postgres --gateway-mode disabled --api-port 80
```

## Console development and integrated builds

On macOS and Linux, install Node 22, Corepack or pnpm 9.3.0, uv and Helm.
The scripts can select an existing Node 22 installation under NVM. Run from
the backend root. Copy `.env.dev.example` to `.env.dev` and set
`GPUSTACK_DATABASE_URL` for a development database. Use plain `KEY=value`
lines without quotes. Exported variables take precedence.

```bash
make dev-install
make dev
```

Open `http://localhost:9000`. Umi proxies requests to the API at
`http://127.0.0.1:8080`. Ctrl+C stops both processes. Use `make dev-server`
or `PROXY_HOST=http://127.0.0.1:8080 make dev-ui` to run either side alone.

The first run clones `LightInBit/gpustack-ui` over SSH into `../gpustack-ui`
if missing. Set `UI_DIR` to another checkout outside this repository, or
`UI_BRANCH` to select the initial branch (default `dev`). Existing checkouts
keep their branch and local changes.

| Command | Result |
| --- | --- |
| `make ui-ensure` | Build and sync a missing or incomplete console. |
| `make ui-build` | Build the frontend's `dist/` using frozen dependencies. |
| `make ui-sync` | **Replace** the ignored `gpustack/ui/` with a validated dist, catalog icons and the existing Helm archive. |
| `make ui` | Force a fresh build and refresh the local console. |
| `make build-all` | Build the sdist and wheel in isolation and copy them to `dist/`. |
| `make package-all` | Build a local image with Buildx (default `lightinbit/gpustack:dev`). |
| `make ui-lock` | Record the clean frontend HEAD in `ui.lock`. |

Git ignores `gpustack/ui/`. The install, dev-install, dev, dev-server, build
and package targets validate the page and its entry assets before using them.
They build from frontend source when assets are missing and reuse a working
console otherwise. Run `make ui` after frontend changes or before invoking
Docker directly. No target downloads an upstream UI archive.

The integrated targets use local sources by default. For a pinned build use
`UI_SOURCE=locked make build-all` or `UI_SOURCE=locked make package-all`.
Use a separate `UI_DIR` if your local checkout differs from the pin.

The LightInBit integrated workflow builds a wheel and checks the image build
without publishing an image. Backend dev pushes select UI dev. Frontend dev
pushes pass their exact SHA via `DISPATCH_PAT` (backend Actions write access).
The dispatch workflow must also exist on the backend default branch.
Main and release tags read `ui.lock`. Push the pinned frontend commit before
using it remotely. For a private UI repository configure `UI_REPO_TOKEN` on
the backend with read-only contents access to that repository.

## Build

```bash
make build
```

And check artifacts in `dist`.

## Test

```bash
make test
```

## Package

Building the container image requires Docker with the [Buildx](https://docs.docker.com/build/install-buildx/) plugin:

```bash
make package
```

If `docker buildx version` fails, install the plugin with the package manager (`apt-get install docker-buildx-plugin` or `yum install docker-buildx-plugin`), or drop the release binary in place:

```bash
mkdir -p /usr/local/lib/docker/cli-plugins
VER=$(curl -fsSL https://api.github.com/repos/docker/buildx/releases/latest | sed -n 's/.*"tag_name": *"\([^"]*\)".*/\1/p')
ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
curl -fsSL "https://github.com/docker/buildx/releases/download/${VER}/buildx-${VER}.linux-${ARCH}" \
  -o /usr/local/lib/docker/cli-plugins/docker-buildx
chmod +x /usr/local/lib/docker/cli-plugins/docker-buildx
docker buildx version
```

The unauthenticated GitHub API allows 60 requests per hour per IP. If it rate limits you, `VER` ends up empty and the download 404s — pick a version from the [releases page](https://github.com/docker/buildx/releases) and set it by hand.

Install the plugin under `/usr/local/lib/docker/cli-plugins` rather than `~/.docker/cli-plugins` when packaging with `sudo`, otherwise the changed `HOME` hides it from the Docker CLI.

## Update Dependencies

```bash
uv add <something>
```

Or

```bash
uv add --dev <something>
```

For dev/testing dependencies.
