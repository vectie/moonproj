#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
ROOT_DIR=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
MANIFEST=${1:-"$SCRIPT_DIR/pure_moonbit_runtime_paths.txt"}

if [ ! -f "$MANIFEST" ]; then
  printf '%s\n' "runtime manifest not found: $MANIFEST" >&2
  exit 2
fi

# Cover shell commands, shebangs, quoted executable arguments and script paths.
# Historical policy prose in the gateway is not an executable argument.
PYTHON_INVOKE='(^[[:space:]]*(#![[:space:]]*)?|[;|&(<"`\x27]\s*|\b(exec|env|command|then|do|sudo)\s+|\b[A-Za-z_][A-Za-z_0-9]*=[^[:space:]]*\s+)([^[:space:]"\x27]*/)?python([0-9.]*)?([[:space:]"\x27,;)]|$)|\.py([[:space:]"\x27,;)]|$)'
if ! command -v rg >/dev/null 2>&1; then
  printf '%s\n' 'ripgrep required for runtime verification' >&2
  exit 2
fi
failed=0

while IFS= read -r relative || [ -n "$relative" ]; do
  case "$relative" in
    ''|'#'*) continue ;;
  esac

  case "$relative" in
    /*|*..*)
      printf '%s\n' "invalid runtime-manifest path: $relative" >&2
      failed=1
      continue
      ;;
  esac

  path="$ROOT_DIR/$relative"
  if [ ! -e "$path" ]; then
    printf '%s\n' "runtime-manifest path missing: $relative" >&2
    failed=1
    continue
  fi

  if matches=$(rg --hidden --no-ignore --with-filename -n -e "$PYTHON_INVOKE" "$path"); then
    printf '%s\n' "Python invocation in supported runtime path: $relative" >&2
    printf '%s\n' "$matches" >&2
    failed=1
  else
    status=$?
    if [ "$status" -ne 1 ]; then
      printf '%s\n' "runtime verification failed to scan $relative" >&2
      exit 2
    fi
  fi
done < "$MANIFEST"

if [ "$failed" -ne 0 ]; then
  printf '%s\n' 'pure MoonBit runtime gate failed' >&2
  exit 1
fi

printf '%s\n' 'pure MoonBit runtime gate passed (compiled MoonBit plus shell/PostgreSQL tools only)'
