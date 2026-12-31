---
translation_status: translated
---

# 开发指南 { #development-guide }

## 前置条件 { #prerequisites }

1. 安装 Python（版本 3.11 至 3.12）。
2. 运行数据库（PostgreSQL 或 MySQL）。

例如，使用 Docker 运行 PostgreSQL 数据库：
```bash
docker run --name my-postgres -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 -d --restart=always postgres
```

## 配置环境 { #set-up-environment }

首次安装需要 Node 22、Corepack 或 pnpm 9.3.0、uv、Helm 和前端仓库的读取权限。
```bash
make install
```

## 运行 { #run }

开发时使用 `disabled` 网关模式，并连接你的数据库：
```bash
uv run gpustack start --database-url postgresql://postgres:mysecretpassword@localhost:5432/postgres --gateway-mode disabled --api-port 80
```

## 前后端联调与集成构建 { #console-development-and-integrated-builds }

macOS 和 Linux 需要 Node 22、Corepack 或 pnpm 9.3.0、uv 和 Helm。脚本可以选用 NVM 中已安装的 Node 22。将后端根目录的 `.env.dev.example` 复制为 `.env.dev`，用 `GPUSTACK_DATABASE_URL` 指定开发数据库。每行填写不带引号的 `KEY=value`，环境变量优先。

```bash
make dev-install
make dev
```

打开 `http://localhost:9000`，Umi 默认代理到 `http://127.0.0.1:8080`。按 Ctrl+C 停止两个进程。也可以分别运行 `make dev-server` 或 `PROXY_HOST=http://127.0.0.1:8080 make dev-ui`。

如果同级目录没有 `gpustack-ui`，首次运行会通过 SSH 克隆 `LightInBit/gpustack-ui`。可用 `UI_DIR` 指定后端仓库以外的目录，用 `UI_BRANCH` 指定首次克隆的分支，默认为 `dev`。已有仓库保留当前分支和本地修改。

| 命令 | 用途 |
| --- | --- |
| `make ui-ensure` | 缺少控制台或首页引用的资源时，自动从源码构建并同步。 |
| `make ui-build` | 按锁文件安装依赖并生成前端 `dist/`。 |
| `make ui-sync` | 校验后**替换**已被 Git 忽略的 `gpustack/ui/`，补充目录图标并保留已有 Helm 包。 |
| `make ui` | 强制重新构建并同步，更新本地静态资源。 |
| `make build-all` | 在临时目录构建源码包和 wheel，输出到后端 `dist/`。 |
| `make package-all` | 用 Buildx 构建本地镜像，默认标签为 `lightinbit/gpustack:dev`。 |
| `make ui-lock` | 将无未提交改动的前端 HEAD 写入 `ui.lock`。 |

`gpustack/ui/` 只在本地生成。首次运行 `make install`、`make dev-install`、`make dev`、`make dev-server`、`make build` 或 `make package` 时，会检查首页及入口资源，缺失时从前端源码构建。已有完整资源时复用，更新源码后用 `make ui` 刷新。直接运行 Docker 构建前需先在宿主机运行 `make ui`。安装和打包不再从上游下载 UI。

集成构建默认使用本地源码。用 `UI_SOURCE=locked make build-all` 或 `UI_SOURCE=locked make package-all` 锁定版本。本地版本不一致时，可通过 `UI_DIR` 另选目录。

LightInBit 的集成工作流会构建 wheel 并验证镜像构建，不发布镜像。后端 dev 推送时选取前端 dev，前端 dev 推送时通过 `DISPATCH_PAT` 传入精确提交号，该令牌需要后端 Actions 写入权限。后端默认分支也需包含该工作流。main 和发布标签读取 `ui.lock`，远程构建前应先推送对应的前端提交。对于私有前端仓库，需在后端配置具有前端仓库内容只读权限的 `UI_REPO_TOKEN`。

## 构建 { #build }
```bash
make build
```

在 `dist` 中查看构建产物。

## 测试 { #test }
```bash
make test
```

## 打包 { #package }

构建容器镜像需要安装带有 [Buildx](https://docs.docker.com/build/install-buildx/) 插件的 Docker：
```bash
make package
```

如果 `docker buildx version` 执行失败，请使用包管理器安装插件（`apt-get install docker-buildx-plugin` 或 `yum install docker-buildx-plugin`），或将发布的二进制文件放到指定位置：
```bash
mkdir -p /usr/local/lib/docker/cli-plugins
VER=$(curl -fsSL https://api.github.com/repos/docker/buildx/releases/latest | sed -n 's/.*"tag_name": *"\([^"]*\)".*/\1/p')
ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
curl -fsSL "https://github.com/docker/buildx/releases/download/${VER}/buildx-${VER}.linux-${ARCH}" \
  -o /usr/local/lib/docker/cli-plugins/docker-buildx
chmod +x /usr/local/lib/docker/cli-plugins/docker-buildx
docker buildx version
```

未经身份认证的 GitHub API 对每个 IP 的限制为每小时 60 次请求。如果触发限流，`VER` 会为空，下载会返回 404；请从[发布页面](https://github.com/docker/buildx/releases)选择版本并手动设置。

使用 `sudo` 打包时，应将插件安装到 `/usr/local/lib/docker/cli-plugins`，而不是 `~/.docker/cli-plugins`，否则 `HOME` 的变化会导致 Docker CLI 无法找到插件。

## 更新依赖 { #update-dependencies }
```bash
uv add <something>
```

或
```bash
uv add --dev <something>
```

用于开发和测试依赖。
