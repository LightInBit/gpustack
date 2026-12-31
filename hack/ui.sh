#!/usr/bin/env bash
set -o errexit -o nounset -o pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
cd "${ROOT_DIR}"
source "${ROOT_DIR}/hack/lib/init.sh"

export GIT_COMMIT GIT_VERSION
exec python3 -m hack.ui "${1:-ui}"
