<p align="center">
  <img src="graphic-assets/logo1.png" alt="JupyLens Logo" width="160">
</p>

<h1 align="center">JupyLens</h1>
<p align="center"><strong>Jupyter Notebook Viewer & Editor</strong></p>
<p align="center">
  A browser extension for Chrome, Firefox, Opera, Edge, Brave, and other Chromium-based browsers that opens, renders, and edits Jupyter Notebook (<code>.ipynb</code>) files directly in your browser — no server required.
</p>

> **Important:** This extension **does not execute or run** notebook code. It is a viewer and editor only — you can read and edit cell source text, but code cells are never executed.

---

## Install

### Chrome

**[Install from Chrome Web Store](https://chromewebstore.google.com/detail/naabbnjehfabpfpmiefejpfoblhfjahg)** (recommended)

> After installing, go to `chrome://extensions/` → **JupyLens** → **Details** → enable **Allow access to file URLs** to auto-open local `.ipynb` files.

### Firefox

**[Install from Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/jupylens/)** (recommended)

### Opera, Edge, Brave & other Chromium browsers

Chromium-based browsers can install Chrome extensions directly:

1. Visit the **[Chrome Web Store listing](https://chromewebstore.google.com/detail/naabbnjehfabpfpmiefejpfoblhfjahg)**.
2. **Opera:** Click **Add to Opera** (Opera supports Chrome Web Store extensions natively via the [Install Chrome Extensions](https://addons.opera.com/extensions/details/install-chrome-extensions/) add-on).
3. **Edge:** Click **Allow extensions from other stores** (prompted on first visit) → **Add to Edge**.
4. **Brave:** Click **Add to Brave** — Chrome Web Store works out of the box.

Alternatively, load the extension manually:

1. Download [`JpyLens_chrome_1.2.0.zip`](download/JpyLens_chrome_1.2.0.zip) and extract it.
2. Open your browser's extensions page (e.g. `opera://extensions`, `edge://extensions`, `brave://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder.

---

### Manual install (pre-built packages)

Pre-built packages are also available in the [`download/`](download/) folder:

| File | Browser | Use case |
|---|---|---|
| `JpyLens_chrome_1.2.0.zip` | Chrome / Chromium | Unzip and load as unpacked extension |
| `JpyLens_firefox_1.2.0.zip` | Firefox | Load as temporary add-on |

<details>
<summary>Chrome — manual install from ZIP</summary>

1. Download [`JpyLens_chrome_1.2.0.zip`](download/JpyLens_chrome_1.2.0.zip) and extract it.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the extracted folder.

</details>

<details>
<summary>Firefox — manual install</summary>

Firefox release builds require add-ons to be [signed by Mozilla](https://support.mozilla.org/en-US/kb/add-on-signing-in-firefox). The pre-built ZIP can only be loaded as a temporary add-on (removed on restart).

1. Download [`JpyLens_firefox_1.2.0.zip`](download/JpyLens_firefox_1.2.0.zip) and **extract** it.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on...** and select `manifest.json` from the extracted folder.

</details>

---

## Features

- **Instant rendering** — Open any `.ipynb` file and see it rendered with proper markdown, syntax-highlighted code, and cell outputs.
- **Auto-open** — Navigate to a `.ipynb` file (local or remote) and the extension intercepts it automatically.
- **13 themes** — GitHub Theme, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Ayu, One Monokai, Rosé Pine, Shades of Purple, Winter Is Coming, Solarized Light, Solarized Dark, and Nord.
- **System-aware defaults** — Automatically picks Ayu for dark system themes and GitHub Theme for light ones.
- **Image support** — Renders base64-encoded PNG, JPEG, GIF images and inline SVG from cell outputs.
- **Inline editing** — Edit any cell (code or markdown) with a single click, then save or cancel.
- **Line numbers** — Toggle line numbers on code cells via the toolbar button.
- **Download** — Export the modified notebook as a `.ipynb` file.
- **Rich output handling** — Displays streams, execution results, HTML tables, error tracebacks with ANSI color support, and display data.
- **Drag & drop** — Drop a notebook file onto the viewer to open it instantly.

## Install from Source

For development or contributing:

```bash
git clone https://github.com/sajjad-ahmed/jupylens.git
```

**Chrome:**

1. Open `chrome://extensions/` and enable **Developer mode**.
2. Click **Load unpacked** and select the `chrome-extension/` folder.

**Firefox:**

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...** and select `manifest.json` inside `firefox-addon/`.

> Firefox temporary add-ons are removed on restart. For permanent use, install from the [official AMO listing](https://addons.mozilla.org/en-US/firefox/addon/jupylens/).

### Enable local file access

**Chrome:** Go to `chrome://extensions/` → **JupyLens** → **Details** → enable **Allow access to file URLs**.

**Firefox:** Firefox grants file access by default with the `<all_urls>` permission. If local files don't load, go to `about:addons` → **JupyLens** → **Permissions** and ensure data access is enabled.

## Usage

### Opening a notebook

**Option A — Popup:** Click the JupyLens icon in the toolbar, then click **Open Notebook Viewer**. Drag & drop a `.ipynb` file onto the viewer or click **Open** to browse.

**Option B — Auto-open:** Navigate directly to any `.ipynb` file URL (local or remote). The extension detects the notebook and renders it automatically.

### Editing cells

1. Click the **Edit** button on any cell header.
2. Modify the source in the textarea (Tab inserts 4 spaces).
3. Click **Save** to commit the change or **Cancel** to discard it.
4. Click **Download** in the toolbar to export the modified notebook.

### Switching themes

Use the **Theme** dropdown in the toolbar or popup to switch between the 13 available themes. Your selection is persisted across sessions. On first launch, the extension automatically selects **Ayu** if your system is in dark mode, or **GitHub Theme** if your system is in light mode.

### Line numbers

Click the **Line Number** button in the toolbar to toggle line numbers on code cells. The preference is saved automatically.

## Themes

| Theme | Style |
|---|---|
| GitHub Theme | Matches GitHub's code rendering palette (light default) |
| One Dark Pro | Atom's One Dark with purple keywords, green strings |
| Dracula | Dark theme with pink, yellow, and purple accents |
| Monokai Pro | Warm dark with pink keywords and yellow strings |
| Tokyo Night | Dark indigo with purple, green, and blue syntax |
| Ayu | Near-black background with orange and lime accents (dark default) |
| One Monokai | Hybrid of One Dark and Monokai syntax schemes |
| Rosé Pine | Warm dark with rose/red keywords, gold strings, lavender builtins |
| Shades of Purple | Deep purple with neon green, orange, and pink |
| Winter Is Coming | Deep navy with cyan, mint, and coral highlights |
| Solarized Light | Warm cream with Solarized color palette |
| Solarized Dark | Dark teal with Solarized color palette |
| Nord | Arctic blue-grey with muted pastel syntax colors |

## Project Structure

```
JpyLens/
├── chrome-extension/          # Chrome extension (Manifest V3)
│   ├── manifest.json          # Manifest V3 configuration
│   ├── background.js          # Service worker for auto-open routing
│   ├── content_script.js      # Detects .ipynb pages and triggers redirect
│   ├── icons/
│   ├── popup/
│   └── viewer/
├── firefox-addon/             # Firefox add-on (Manifest V2)
│   ├── manifest.json          # Manifest V2 with gecko ID
│   ├── background.js          # Event page for auto-open routing
│   ├── content_script.js      # Detects .ipynb pages and triggers redirect
│   ├── icons/
│   ├── popup/
│   └── viewer/
├── download/                  # Pre-built packages
│   ├── JpyLens_chrome_1.2.0.zip
│   └── JpyLens_firefox_1.2.0.zip
├── graphic-assets/            # Source logo and banner files
│   ├── logo1.png
│   └── banner-assets.png
├── test_notebook.ipynb        # Sample notebook for testing
└── README.md
```

## Development

### Prerequisites

- Google Chrome (version 111+) or Firefox (version 109+)
- Python 3 with Pillow (only needed for regenerating icons)

### Architecture

The extension is zero-dependency — no npm, no build step, no bundled libraries. Everything is hand-written vanilla JavaScript:

| Component | File | Purpose |
|---|---|---|
| Markdown parser | `viewer.js` | Handles headings, lists, tables, blockquotes, code fences, math blocks, inline formatting, and images |
| Python syntax highlighter | `viewer.js` | Tokenizes and highlights keywords, builtins, strings, comments, decorators, numbers, and booleans |
| ANSI parser | `viewer.js` | Converts ANSI escape codes (including 256-color and bold/italic/underline) to styled HTML spans |
| Notebook viewer | `viewer.js` | Parses `.ipynb` JSON, renders cells, handles edit mode, download, theme/line-number persistence |
| Content script | `content_script.js` | Detects `.ipynb` page loads, extracts JSON, stores in extension storage, and messages the background script |
| Background script | `background.js` | Receives messages from content script and redirects the tab to the viewer page |

### Regenerating icons

```bash
python3 -c "
from PIL import Image
logo = Image.open('graphic-assets/logo1.png')
for size in [16, 32, 48, 128]:
    logo.resize((size, size), Image.LANCZOS).save(f'chrome-extension/icons/icon{size}.png')
logo.resize((256, 256), Image.LANCZOS).save('chrome-extension/icons/logo.png')
"
```

### Adding a new theme

1. Add a `[data-theme="your-theme"]` block in `viewer/viewer.css` with all CSS custom properties (copy an existing block as a template).
2. Add a matching `[data-theme="your-theme"]` block in `popup/popup.css` with the popup-specific subset of variables.
3. Add an `<option value="your-theme">Your Theme</option>` entry to the `<select>` in both `viewer/viewer.html` and `popup/popup.html`.

### Testing

1. Load the extension in Chrome or Firefox (see [Installation](#installation)).
2. Open `test_notebook.ipynb` in the viewer to verify rendering of markdown, code, images, HTML output, error tracebacks, and stream output.
3. Test each theme, toggle line numbers, edit a cell, and download the result.

## Author

**Sajjad Ahmed Niloy**

## License

This project is provided as-is. See the repository for license details.
