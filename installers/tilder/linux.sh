#!/usr/bin/env sh
# Tilder Installer
# Copyright (c) 2026 EvolvBits. All rights reserved.
# Author: William C. Canin <https://williamcanin.github.io>
#
# --- Usage:
# Help
# curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh -s -- --help
#
# List versions
# curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh -s -- --versions
#
# Install a specific version
# curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh -s -- 0.1.1
#
# Install the latest (no argument)
# curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh
#
# Uninstall
# curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh -s -- --uninstall
#
set -e
export PATH="/usr/local/bin:$PATH"

NAME="tilder"
REPO="evolvbits/tilder"

API_LATEST="https://api.github.com/repos/${REPO}/releases/latest"
API_RELEASES="https://api.github.com/repos/${REPO}/releases?per_page=50"

BINARY_NAME="tilder"
ARCH="$(uname -m)"

INSTALLATION_DIR="/usr/local/bin"
MAN_DIR="/usr/share/man/man1"
LICENSE_DIR="/usr/share/licenses/$NAME"
LICENSE_URL="https://raw.githubusercontent.com/${REPO}/refs/heads/main/LICENSE"
SHA256SUMS_URL="https://github.com/${REPO}/releases/download/v${version}/SHA256SUMS"

MAN_BASE_URL="https://raw.githubusercontent.com/${REPO}/main/docs/man/dist"
MAN_PAGES="
tilder.1
tilder-config.1
tilder-commands.1
tilder-security.1
"

# ----- UI -----
title() { printf "\033[0;35m[ %s ]\033[0m\n" "$1"; }
info() { printf "\033[0;36m-> %s\033[0m\n" "$1"; }
finish() { printf "\033[0;32m* %s\033[0m\n" "$1"; }
warning() { printf "\033[0;33m! %s\033[0m\n" "$1"; }
error() { printf "\033[0;31mx %s\033[0m\n" "$1"; }

# ----- Fetch (retry) -----
fetch_url() {
  url="$1"
  retries=3
  delay=1

  while [ "$retries" -gt 0 ]; do
    if command -v curl >/dev/null 2>&1; then
      curl -fsSL "$url" && return 0
    elif command -v wget >/dev/null 2>&1; then
      wget -qO- "$url" && return 0
    fi

    retries=$((retries - 1))
    sleep "$delay"
    delay=$((delay * 2))
  done

  return 1
}

# ----- Download (retry) -----
download_file() {
  url="$1"
  output="$2"

  retries=3
  delay=1

  while [ "$retries" -gt 0 ]; do
    if command -v curl >/dev/null 2>&1; then
      curl -L --fail --progress-bar "$url" -o "$output" && return 0
    else
      wget --show-progress "$url" -O "$output" && return 0
    fi

    retries=$((retries - 1))
    sleep "$delay"
    delay=$((delay * 2))
  done

  return 1
}

# ----- Checksum verify -----
verify_checksum() {
  file="$1"
  version="$2"

  if ! command -v sha256sum >/dev/null 2>&1; then
    warning "sha256sum not found, skipping verification"
    return 0
  fi
  
  TMP_SHA=$(mktemp 2>/dev/null || echo "/tmp/SHA256SUMS.$$")

  if ! download_file "$SHA256SUMS_URL" "$TMP_SHA"; then
    warning "Checksum file not found, skipping verification"
    return 0
  fi

  EXPECTED=$(grep "$(basename "$file")" "$TMP_SHA" | awk '{print $1}')
  ACTUAL=$(sha256sum "$file" | awk '{print $1}')

  rm -f "$TMP_SHA"

  if [ -z "$EXPECTED" ]; then
    warning "Checksum entry not found, skipping"
    return 0
  fi

  if [ "$EXPECTED" != "$ACTUAL" ]; then
    error "Checksum mismatch!"
    exit 1
  fi

  finish "Checksum verified"
}

# ----- License -----
license() {
  TMP_LICENSE=$(mktemp 2>/dev/null || echo "/tmp/license.$$")

  $SUDO mkdir -p "$LICENSE_DIR"

  if ! download_file "$LICENSE_URL" "$TMP_LICENSE"; then
    warning "LICENSE file not found"
    return 0
  fi

  $SUDO mv "$TMP_LICENSE" "$LICENSE_DIR/LICENSE"

  finish "LICENSE installed"
}

# ----- Man pages -----
install_man_pages() {
  info "Installing man pages"

  $SUDO mkdir -p "$MAN_DIR"

  for page in $MAN_PAGES; do
    url="$MAN_BASE_URL/$page"
    TMP_MAN=$(mktemp 2>/dev/null || echo "/tmp/page.$$")

    printf "  → %s\n" "$page"

    if ! download_file "$url" "$TMP_MAN"; then
      warning "Failed to download $page"
      continue
    fi

    $SUDO mv "$TMP_MAN" "$MAN_DIR/$page"
  done

  if command -v mandb >/dev/null 2>&1; then
    $SUDO mandb -q 2>/dev/null || true
  elif command -v makewhatis >/dev/null 2>&1; then
    $SUDO makewhatis >/dev/null 2>&1
  fi

  finish "Man pages installed"
}

# ----- Privileges -----
if [ "$(id -u)" -eq 0 ]; then
  SUDO=""
else
  if ! command -v sudo >/dev/null 2>&1; then
    error "Requires root privileges (install sudo or run as root)"
    exit 1
  fi
  SUDO="sudo"
fi

# ----- OS / ARCH check -----
if [ "$(uname -s)" != "Linux" ]; then
  error "Linux only"
  exit 1
fi

case "$ARCH" in
x86_64 | amd64) ARCH="x86_64" ;;
aarch64 | arm64) ARCH="aarch64" ;;
*)
  error "Unsupported architecture: $ARCH"
  exit 1
  ;;
esac

# -----Dependencies -----
if ! command -v curl >/dev/null 2>&1 && ! command -v wget >/dev/null 2>&1; then
  error "curl or wget required"
  exit 1
fi

# ----- Args -----
ARG="${1:-}"

case "$ARG" in
--help | -h)
  echo "Usage:"
  echo "  install latest: curl ... | sh"
  echo "  install version: curl ... | sh -s -- 0.1.1"
  echo "  list versions: --versions"
  echo "  uninstall: --uninstall"
  exit 0
  ;;

--versions)
  title "Available versions"
  fetch_url "$API_RELEASES" | sed -n 's/.*"tag_name": *"v\{0,1\}\([^"]*\)".*/\1/p'
  exit 0
  ;;

--uninstall)
  title "Uninstall"

  if [ -f "$INSTALLATION_DIR/$BINARY_NAME" ]; then
    $SUDO rm -f "$INSTALLATION_DIR/$BINARY_NAME"
    finish "Binary removed"
  fi

  for page in $MAN_PAGES; do
    $SUDO rm -f "$MAN_DIR/$page"
  done

  finish "Man pages removed"

  $SUDO rm -f "$LICENSE_DIR/LICENSE"
  
  finish "LICENSE removed"

  exit 0
  ;;

"")
	data="$(fetch_url "$API_LATEST")" || exit 1
  VERSION_TAG=$(printf "%s" "$data" | sed -n 's/.*"tag_name": *"v\{0,1\}\([^"]*\)".*/\1/p')
  ;;
--license)
  license
  ;;

*)
  VERSION_TAG="${ARG#v}"
  ;;
esac

# ----- Download URLs -----
PRIMARY_URL="https://github.com/${REPO}/releases/download/v${VERSION_TAG}/${BINARY_NAME}-${VERSION_TAG}-linux-${ARCH}"
# FALLBACK_URL="https://github.com/${REPO}/releases/download/v${VERSION_TAG}/${BINARY_NAME}-${VERSION_TAG}-linux-${ARCH}"

title "Installing $NAME $VERSION_TAG"

TMPFILE=$(mktemp 2>/dev/null || echo "/tmp/tilder.$$")
trap 'rm -f "$TMPFILE"' EXIT

# download with fallback
if ! download_file "$PRIMARY_URL" "$TMPFILE"; then
  # warning "Primary failed, trying fallback"
  # if ! download_file "$FALLBACK_URL" "$TMPFILE"; then
    error "Download failed"
    exit 1
  # fi
fi

finish "Download complete"

# checksum
verify_checksum "$TMPFILE" "$VERSION_TAG"

# ----- Install (atomic) -----
TMP_INSTALL=$(mktemp 2>/dev/null || echo "/tmp/tilder-install.$$")

cp "$TMPFILE" "$TMP_INSTALL"
chmod +x "$TMP_INSTALL"

$SUDO mkdir -p "$INSTALLATION_DIR"
$SUDO mv "$TMP_INSTALL" "$INSTALLATION_DIR/$BINARY_NAME"

finish "Binary installed"

# ----- Validate -----
if ! command -v "$BINARY_NAME" >/dev/null 2>&1; then
  error "Binary not found in PATH"
  exit 1
fi

finish "Installation OK"

# ----- Man pages -----
install_man_pages

# ----- LICENSE -----
license

finish "Done!"
