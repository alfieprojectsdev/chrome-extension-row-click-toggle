Table Row Click to Toggle Checkbox - Chrome extension

What this does
- Injects a small content script and CSS that makes entire <tbody> rows clickable for tables with class `items`.
- Toggling occurs on the first-column checkbox (or the checkbox inside a cell with class `checkbox-column`).
- Leaves interactive elements (links, inputs, selects, buttons) untouched.
- Adds keyboard support: rows are focusable and can be toggled with Enter or Space.

How to load locally
1. Open Chrome and go to chrome://extensions
2. Enable "Developer mode" (top-right)
3. Click "Load unpacked" and select this folder:

   chrome-extension-row-click-toggle

Notes and safety
- The manifest currently uses `"matches": ["<all_urls>"]`. For privacy and safety, edit `manifest.json` to restrict `matches` to only the sites you trust (for example your internal host).
- If a page dynamically replaces the table markup, the script watches for added tables and attaches handlers automatically.
- If there are duplicate element IDs across pages/fragments, that can still cause issues for page scripts; this extension only manipulates checkboxes by DOM query and avoids changing IDs.

Customization
- To target a different table selector, edit `TABLE_SELECTOR` inside `content-script.js`.
- To disable keyboard handling, remove the keydown handler block.