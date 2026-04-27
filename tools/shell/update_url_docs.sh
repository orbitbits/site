#!/usr/bin/env sh

FROM="https://evolvbits.github.io"
TO="https://evolvbits.com"

FILES=("README.md" "CODE_OF_CONDUCT.md" "CONTRIBUTING.md" "TRADEMARK_POLICY.md")

replace_urls() {
  local file="$1"

  if [ ! -f "$file" ]; then
    echo "Error: File '$file' not found!"
    return 1
  fi

  cp "$file" "${file}.bak"

  sed -i "s|${FROM}|${TO}|g" "$file"

  echo "Files processed: $file"
  return 0
}

echo "=== URL Replacement in Files ==="
echo "From: $FROM"
echo "To: $TO"
echo "Files to be processed: ${FILES[@]}"
echo ""

for file in "${FILES[@]}"; do
  replace_urls "$file"
done

echo ""
echo "Processing complete!"
echo "Backups of the original files were created with the .bak extension."
