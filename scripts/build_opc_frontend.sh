#!/usr/bin/env sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
DIST=${1:-"$ROOT/dist/opc"}
DIST_REL=$DIST
case "$DIST" in
  "$ROOT"/*) DIST_REL=${DIST#"$ROOT"/} ;;
esac

(cd "$ROOT" && moon run scripts/build_platform.mbtx --target native)
sh "$ROOT/scripts/build_review_worksheet.sh"
if command -v warren >/dev/null 2>&1; then
  warren build -C "$ROOT" --browser-entry frontend/opc --dist "$DIST_REL"
else
  moon -C "$ROOT" build --target js --release frontend/opc
  mkdir -p "$DIST"
  cp "$ROOT/_build/js/release/build/frontend/opc/opc.js" "$DIST/index.js"
fi
cp "$ROOT/frontend/opc_public/index.html" "$DIST/index.html"
cp "$ROOT/frontend/opc_public/styles.css" "$DIST/styles.css"
cp "$ROOT/frontend/opc_public/prd_workspace.css" "$DIST/prd_workspace.css"
cp "$ROOT/frontend/opc_public/prd_workspace.js" "$DIST/prd_workspace.js"
cp "$ROOT/frontend/opc_public/portfolio_home.js" "$DIST/portfolio_home.js"
cp "$ROOT/frontend/opc_public/deliverable_panel.js" "$DIST/deliverable_panel.js"
cp "$ROOT/frontend/opc_public/deliverable_acceptance.js" "$DIST/deliverable_acceptance.js"
cp "$ROOT/frontend/opc_public/portfolio_home.css" "$DIST/portfolio_home.css"
cp "$ROOT/frontend/opc_public/portfolio_catalog.json" "$DIST/portfolio_catalog.json"
cp "$ROOT/frontend/opc_public/moonproj.svg" "$DIST/moonproj.svg"
cp "$ROOT/frontend/opc_public/company_workspace.css" "$DIST/company_workspace.css"
cp "$ROOT/frontend/opc_public/company_charter.css" "$DIST/company_charter.css"
cp "$ROOT/frontend/opc_public/workspace_motion.css" "$DIST/workspace_motion.css"
cp "$ROOT/frontend/opc_public/company_workspace.js" "$DIST/company_workspace.js"
cp "$ROOT/frontend/opc_public/founder_studio.js" "$DIST/founder_studio.js"
cp "$ROOT/frontend/opc_public/manuscript.js" "$DIST/manuscript.js"
cp "$ROOT/frontend/opc_public/packet_edits.js" "$DIST/packet_edits.js"
(cd "$ROOT" && moon run scripts/build_ventures.mbtx --target native -- "$DIST")

printf 'Basic OPC frontend built at %s\n' "$DIST"
