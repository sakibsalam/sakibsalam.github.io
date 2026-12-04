#!/bin/sh
# Render a Quarto post into _posts/<lang>/.
# Usage: bin/render-post.sh _quarto/2026-12-10-my-slug.qmd [en|bn]
set -e
qmd=$1; lang=${2:-en}
md=${qmd%.qmd}.md
quarto render "$qmd"
sed -e 's#\.\./assets/#/assets/#g' -e 's# width="[0-9]*"##' "$md" > "_posts/$lang/$(basename "$md")"
rm "$md"
echo "Wrote _posts/$lang/$(basename "$md")"
