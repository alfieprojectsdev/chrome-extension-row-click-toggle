# Table Row Click to Toggle Checkbox — Chrome Extension

![Icon](icon-128.png)

A lightweight, professional Chrome extension designed to enhance productivity on PHIVOLCS admin dashboards. It improves table usability by making entire rows clickable, allowing for rapid batch selection of items without needing to aim for small checkboxes.

## Features

- **Row Click Toggle**: Click anywhere on a table row to toggle the checkbox.
- **Keyboard Optimization**: Tab through rows and use **Enter** or **Space** to toggle.
- **Smart Detection**: automatically attaches to dynamic tables (SPA compatible) via `MutationObserver`.
- **Safety First**: Intelligent logic ensures clicks on links, buttons, or inputs are respected and don't trigger a toggle.
- **Non-Invasive**: Lightweight content script that only activates on configured admin domains.

## Installation

### Load Locally (Developer Mode)

1.  Clone this repository or download the source.
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Toggle **Developer mode** in the top right corner.
4.  Click **Load unpacked**.
5.  Select the `chrome-extension-row-click-toggle` folder.

The extension is now active on supported pages.

## Usage

Navigate to the `hasadmin` dashboard. Any table with the class `.items` will automatically be enhanced.
- **Click**: Toggle row.
- **Tab**: Focus row.
- **Enter/Space**: Toggle row while focused.

## Development

### Prerequisites

- Node.js (optional, for packaging)

### Packaging

To create a distribution zip file for sharing or the Chrome Web Store:

```bash
npm run zip
# or
./zip.sh
```

This will create `extension-vX.X.X.zip` in the project root.

### Structure

- `manifest.json`: Configuration and permissions.
- `content-script.js`: The core logic (modernized ES6+).
- `styles.css`: Visual cues (focus states).

## License

Internal Tool. 