#!/bin/bash
# Remove old zips
rm -f extension-*.zip

# Get version from manifest.json
VERSION=$(grep '"version"' manifest.json | cut -d '"' -f 4)
ZIP_NAME="extension-v$VERSION.zip"

# Create zip
echo "Creating $ZIP_NAME..."
zip -r "$ZIP_NAME" . -x "*.git*" -x "node_modules/*" -x "dist/*" -x "*.DS_Store" -x "interactive-commit.sh" -x "zip.sh" -x "package.json" -x "package-lock.json"

echo "Done: $ZIP_NAME"
