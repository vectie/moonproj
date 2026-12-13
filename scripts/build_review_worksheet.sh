#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
target_dir=${1:-_build}
moon build --target js --release --target-dir "$target_dir" frontend/worksheet
file="$target_dir/js/release/build/frontend/worksheet/worksheet.js"
test "$(grep -c '"__MOONPROJ_EXACT_TEMPLATE__"' "$file")" = 1
if grep -qi '</script' "$file"; then
  echo 'Unexpected script terminator in generated worksheet' >&2
  exit 1
fi
moon tool embed --text --name compiled_worksheet --input "$file" --output "$target_dir/worksheet_generated.mbt"
dest=frontend/opc/worksheet_generated.mbt
cmp -s "$target_dir/worksheet_generated.mbt" "$dest" || cp "$target_dir/worksheet_generated.mbt" "$dest"
