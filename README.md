# Table Row Click to Toggle Checkbox — Chrome Extension

A lightweight Chrome extension that improves table usability in web-based hazard assessment or admin dashboards.  
It makes entire table rows clickable to toggle their corresponding checkboxes — ideal for internal tools where you frequently review or batch-select items.

Built for PHIVOLCS-style hazard assessment workflows.

---

## What It Does

- Enables full-row click-to-toggle behavior for tables with class `.items`.
- Automatically toggles the checkbox in the first column, or in a cell with class `.checkbox-column`.
- Leaves interactive elements (links, buttons, inputs, selects) untouched.
- Adds keyboard accessibility — rows can be focused and toggled using **Enter** or **Space**.
- Watches for dynamically added tables and automatically re-applies handlers.

---

## How to Load Locally

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer Mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the folder containing this extension (e.g. `chrome-extension-row-click-toggle`)

Once loaded, it activates automatically on pages matching your configured `manifest.json` rules.

---

## Configuration & Safety Notes

- The default `manifest.json` uses:
  ```json
  "matches": ["<all_urls>"]

---

## cense
You may use and modify this code freely for non-commercial or internal projects.  
Attribution appreciated but not required.  
No warranty provided — use at your own risk.