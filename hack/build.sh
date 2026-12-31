#!/usr/bin/env bash

set -o errexit
set -o nounset
set -o pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
source "${ROOT_DIR}/hack/lib/init.sh"

function build() {
  uv build
}

function prepare_dependencies() {
  if [[ "${SKIP_PREPARE_DEPENDENCIES:-false}" == "true" ]]; then
    gpustack::log::info "skipping dependency preparation"
    return
  fi
  DEPS_ONLY=true bash "${ROOT_DIR}/hack/install.sh"
}

function set_version() {
  local version_file="${ROOT_DIR}/gpustack/__init__.py"
  local pyproject_file="${ROOT_DIR}/pyproject.toml"
  local git_commit="${GIT_COMMIT:-HEAD}"
  local git_commit_short="${git_commit:0:7}"

  gpustack::log::info "setting version to $GIT_VERSION"
  gpustack::log::info "setting git commit to $git_commit_short"

  # Replace the __version__ variable in the __init__.py file
  gpustack::util::sed "s/__version__ = .*/__version__ = '${GIT_VERSION}'/" "${version_file}"
  gpustack::util::sed "s/__git_commit__ = .*/__git_commit__ = '${git_commit_short}'/" "${version_file}"

  # Update the version in pyproject.toml
  gpustack::util::sed "s/^version = .*/version = \"${GIT_VERSION}\"/" "${pyproject_file}"
}

function restore_version_file() {
  local version_file="${ROOT_DIR}/gpustack/__init__.py"
  local pyproject_file="${ROOT_DIR}/pyproject.toml"
  cp "${backup}/__init__.py" "${version_file}"
  cp "${backup}/pyproject.toml" "${pyproject_file}"
  rm -r "${backup}"
}

#
# main
#

gpustack::log::info "+++ BUILD +++"
bash "${ROOT_DIR}/hack/ui.sh" ui-ensure
prepare_dependencies
backup="$(mktemp -d)"
cp "${ROOT_DIR}/gpustack/__init__.py" "${ROOT_DIR}/pyproject.toml" "${backup}/"
trap restore_version_file EXIT
set_version
build
gpustack::log::info "--- BUILD ---"
