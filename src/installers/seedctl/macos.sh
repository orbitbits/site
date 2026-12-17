#!/usr/bin/env sh
# seedctl Installer (macOS)
# Author: William C. Canin <https://williamcanin.github.io>
#
# --- Usage:
# Install the latest version
# curl -fsSL https://orbitbits.com/seedctl/macos.sh | sh
#
# Uninstall
# curl -fsSL https://orbitbits.com/seedctl/macos.sh | sh -s -- --uninstall
#
set -eu

NAME="seedctl"
REPO="orbitbits/seedctl"
RELEASES_URL="https://github.com/${REPO}/releases"
BINARY_NAME="seedctl"
INSTALLATION_DIR="$HOME/.local/bin"
TMP_FILE=""

# ----- UI -----
title() { printf '\033[0;35m[ %s ]\033[0m\n' "$1"; }
info() { printf '\033[0;36m-> %s\033[0m%s\n' "$1" "${2:-}"; }
finish() { printf '\033[0;32m* %s\033[0m\n' "$1"; }
warning() { printf '\033[0;33m! %s\033[0m%s\n' "$1" "${2:-}"; }
error() { printf '\033[0;31mx %s\033[0m\n' "$1" >&2; }

cleanup() {
	if [ -n "$TMP_FILE" ]; then rm -f "$TMP_FILE"; fi
}

# ----- Checks -----
check_environment() {
	if [ "$(uname -s)" != "Darwin" ]; then
		error "Error: This installer is only supported on macOS."
		exit 1
	fi

	if [ "$(id -u)" -eq 0 ]; then
		error "Error: This script should not be run as root or with sudo."
		exit 1
	fi

	if ! command -v curl >/dev/null 2>&1; then
		error "Error: 'curl' not found."
		exit 1
	fi
}

# ----- Architecture -----
detect_arch() {
	case "$(uname -m)" in
		arm64|aarch64) ARCH="macos-aarch64" ;;
		x86_64|amd64) ARCH="macos-x86_64" ;;
		*)
			error "Error: unsupported macOS architecture: $(uname -m)"
			exit 1
			;;
	esac
}

# ----- Uninstall mode -----
uninstall() {
	title "$NAME Uninstall"

	if [ -f "$INSTALLATION_DIR/$BINARY_NAME" ]; then
		info "Removing from: " "$INSTALLATION_DIR"
		rm -f "$INSTALLATION_DIR/$BINARY_NAME"
		finish "Uninstallation completed!"
	else
		warning "No installation found."
	fi
}

# ----- Latest version -----
# Resolve the latest version from the github.com redirect (/releases/latest ->
# /releases/tag/vX.Y.Z). Unlike api.github.com, it is not subject to the limit
# of 60 unauthenticated requests per hour per IP.
get_latest_version() {
	LATEST_URL=$(curl -fsSLI --retry 3 -o /dev/null -w '%{url_effective}' "$RELEASES_URL/latest") || LATEST_URL=""

	VERSION_TAG=""
	case "$LATEST_URL" in
		*/releases/tag/*)
			VERSION_TAG="${LATEST_URL##*/}"
			VERSION_TAG="${VERSION_TAG#v}"
			;;
	esac

	if [ -z "$VERSION_TAG" ]; then
		error "Error: Could not retrieve the latest release version from GitHub."
		exit 1
	fi
}

# ----- Install mode -----
install_binary() {
	title "$NAME Installation"
	detect_arch
	get_latest_version

	TARGET_FILE="${BINARY_NAME}-${VERSION_TAG}-${ARCH}"
	DOWNLOAD_URL="${RELEASES_URL}/download/v${VERSION_TAG}/${TARGET_FILE}"

	info "Latest version: " "$VERSION_TAG"
	info "Target file: " "$TARGET_FILE"
	info "Download link: " "$DOWNLOAD_URL"

	TMP_FILE=$(mktemp "${TMPDIR:-/tmp}/${BINARY_NAME}.XXXXXX")
	if ! curl -L --fail --progress-bar "$DOWNLOAD_URL" -o "$TMP_FILE"; then
		error "Error: Failed to download the latest release."
		exit 1
	fi
	finish "Download completed successfully."

	if command -v shasum >/dev/null 2>&1; then
		info "SHA256SUM Binary: " "$(shasum -a 256 "$TMP_FILE" | cut -d ' ' -f 1)"
	fi

	mkdir -p "$INSTALLATION_DIR"
	rm -f "$INSTALLATION_DIR/$BINARY_NAME"
	cp "$TMP_FILE" "$INSTALLATION_DIR/$BINARY_NAME"
	chmod 755 "$INSTALLATION_DIR/$BINARY_NAME"

	finish "Installation completed successfully!"
	warning "$NAME was installed on: " "$INSTALLATION_DIR"
	case ":$PATH:" in
		*":$INSTALLATION_DIR:"*) ;;
		*) warning "NOTE: " "Add the path \"$INSTALLATION_DIR\" to your shell PATH." ;;
	esac
}

# Everything runs from main, called on the last line, so a download of this
# script that is cut short does not execute half of it.
main() {
	trap cleanup EXIT
	trap 'exit 1' HUP INT TERM
	check_environment

	case "${1:-}" in
		"") install_binary ;;
		--uninstall) uninstall ;;
		*)
			error "Error: unknown option: $1"
			exit 1
			;;
	esac
}

main "$@"