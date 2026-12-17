#!/usr/bin/env sh
# smog Installer (Linux)
# Author: William C. Canin <https://williamcanin.github.io>
#
# --- Usage:
# Install the latest version
# curl -fsSL https://orbitbits.com/smog/linux.sh | sh
#
# Install a specific version
# curl -fsSL https://orbitbits.com/smog/linux.sh | sh -s -- 0.3.1
#
# List versions
# curl -fsSL https://orbitbits.com/smog/linux.sh | sh -s -- --versions
#
# Uninstall
# curl -fsSL https://orbitbits.com/smog/linux.sh | sh -s -- --uninstall
#
set -eu

# ===== Config =====
NAME="smog"
REPO="orbitbits/smog"
DIST_BRANCH="binaries"
BASE_URL="https://raw.githubusercontent.com/${REPO}/${DIST_BRANCH}"
INSTALL_DIR="/usr/local/bin"
ARCH="x86_64"
BINARY_SUFFIX="linux-${ARCH}"
SUDO=""
TMP_FILE=""

# ===== UI =====
title()   { printf '\033[0;35m[ %s ]\033[0m\n' "$1"; }
info()    { printf '\033[0;36m-> %s\033[0m\n' "$1"; }
warn()    { printf '\033[0;33m! %s\033[0m\n' "$1"; }
error()   { printf '\033[0;31mx %s\033[0m\n' "$1" >&2; }
success() { printf '\033[0;32m* %s\033[0m\n' "$1"; }

cleanup() {
  if [ -n "$TMP_FILE" ]; then rm -f "$TMP_FILE"; fi
}

# ===== Checks =====
check_environment() {
  if [ "$(uname -s)" != "Linux" ]; then
    error "Linux only"
    exit 1
  fi
  if [ "$(uname -m)" != "$ARCH" ]; then
    error "Only ${ARCH} supported"
    exit 1
  fi
  if ! command -v curl >/dev/null 2>&1; then
    error "curl is required"
    exit 1
  fi
}

# ===== Root handling =====
# sudo and doas ask for the password on the terminal, not on stdin, so this
# also works when the script is piped into sh.
require_root() {
  if [ "$(id -u)" -eq 0 ]; then
    SUDO=""
  elif command -v sudo >/dev/null 2>&1; then
    SUDO="sudo"
  elif command -v doas >/dev/null 2>&1; then
    SUDO="doas"
  else
    error "Root privileges required (sudo/doas not found)"
    exit 1
  fi
}

# ===== List versions =====
# The only step that uses api.github.com, which allows 60 unauthenticated
# requests per hour per IP.
list_versions() {
  title "Available versions"

  VERSIONS=$(curl -fsSL "https://api.github.com/repos/${REPO}/contents/?ref=${DIST_BRANCH}" \
    | grep '"name": "v' \
    | cut -d '"' -f 4 \
    | sort -V) || VERSIONS=""

  if [ -z "$VERSIONS" ]; then
    error "Could not list the versions (the GitHub API limit may have been reached)"
    error "See them at: https://github.com/${REPO}/tree/${DIST_BRANCH}"
    exit 1
  fi

  printf '%s\n' "$VERSIONS"
}

# ===== Uninstall =====
uninstall() {
  title "Uninstalling $NAME"

  if [ -f "${INSTALL_DIR}/${NAME}" ]; then
    require_root
    $SUDO rm -f "${INSTALL_DIR}/${NAME}"
    success "Removed from ${INSTALL_DIR}"
  else
    warn "Not installed"
  fi
}

# ===== Install =====
# $1: version to install, with or without the leading "v" (default: latest)
install_binary() {
  title "$NAME Installer"
  require_root

  VERSION_TAG="${1:-}"
  if [ -z "$VERSION_TAG" ]; then
    VERSION_TAG=$(curl -fsSL --retry 3 "${BASE_URL}/latest.txt" | tr -d '[:space:]') || VERSION_TAG=""
  fi
  if [ -z "$VERSION_TAG" ]; then
    error "Failed to resolve version"
    exit 1
  fi

  VERSION="${VERSION_TAG#v}"
  BIN_NAME="${NAME}-${VERSION}-${BINARY_SUFFIX}"
  DOWNLOAD_URL="${BASE_URL}/v${VERSION}/${BIN_NAME}"

  info "Version: $VERSION"
  info "Download: $DOWNLOAD_URL"

  TMP_FILE=$(mktemp)
  if ! curl -fL --progress-bar "$DOWNLOAD_URL" -o "$TMP_FILE"; then
    error "Download failed"
    exit 1
  fi
  success "Download complete"

  if command -v sha256sum >/dev/null 2>&1; then
    info "SHA256: $(sha256sum "$TMP_FILE" | cut -d ' ' -f 1)"
  fi

  title "Installing to ${INSTALL_DIR}"
  $SUDO install -Dm755 "$TMP_FILE" "${INSTALL_DIR}/${NAME}"

  success "Installation complete!"
  info "Run: ${NAME}"
}

# Everything runs from main, called on the last line, so a download of this
# script that is cut short does not execute half of it.
main() {
  trap cleanup EXIT
  trap 'exit 1' HUP INT TERM
  check_environment

  case "${1:-}" in
    --versions) list_versions ;;
    --uninstall) uninstall ;;
    -*)
      error "Unknown option: $1"
      exit 1
      ;;
    *) install_binary "${1:-}" ;;
  esac
}

main "$@"
