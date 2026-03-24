<p align="center">
  <img src="graphic-assets/logo1.png" alt="JupyLens Logo" width="160">
</p>

<h1 align="center">JupyLens</h1>
<p align="center"><strong>Jupyter Notebook Viewer & Editor</strong></p>
<p align="center">
  A Chrome extension that opens, renders, and edits Jupyter Notebook (<code>.ipynb</code>) files directly in your browser — no server required.
</p>

> **Important:** This extension **does not execute or run** notebook code. It is a viewer and editor only — you can read and edit cell source text, but code cells are never executed.

---

## Download & Install

### Quick install (pre-built)

Pre-built packages are available in the [`download/`](download/) folder:

| File | Use case |
|---|---|
| `JpyLens_chrome_1.2.0.zip` | Upload to Chrome Web Store, or unzip and load as unpacked |
| `JpyLens_chrome_1.2.0.crx` | Direct install on Chromium-based browsers with developer mode |

**Install from CRX:**

1. Download [`JpyLens_chrome_1.2.0.crx`](download/JpyLens_chrome_1.2.0.crx).
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Drag and drop the `.crx` file onto the extensions page.

**Install from ZIP:**

1. Download [`JpyLens_chrome_1.2.0.zip`](download/JpyLens_chrome_1.2.0.zip) and extract it.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the extracted folder.

> **Important:** After installing, go to `chrome://extensions/` → **JupyLens** → **Details** → enable **Allow access to file URLs** to auto-open local `.ipynb` files.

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

## Installation

### From source (developer mode)

1. Clone or download this repository:

```bash
git clone https://github.com/sajjad-ahmed/jupylens.git
```

2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `chrome-extension/` folder inside this repository.
5. The JupyLens icon appears in your toolbar.

### Enable local file access

To auto-open `.ipynb` files from your file system (`file://` URLs):

1. Go to `chrome://extensions/`.
2. Find **JupyLens** and click **Details**.
3. Enable **Allow access to file URLs**.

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
├── chrome-extension/          # The Chrome extension (load this folder)
│   ├── manifest.json          # Manifest V3 configuration
│   ├── background.js          # Service worker for auto-open routing
│   ├── content_script.js      # Detects .ipynb pages and triggers redirect
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon32.png
│   │   ├── icon48.png
│   │   ├── icon128.png
│   │   └── logo.png           # 256px logo for dropzone and toolbar
│   ├── popup/
│   │   ├── popup.html         # Extension popup UI
│   │   ├── popup.css          # Popup styling with all 13 themes
│   │   └── popup.js           # Theme sync and viewer launch
│   └── viewer/
│       ├── viewer.html        # Main notebook viewer page
│       ├── viewer.css         # Full styling with 13 theme definitions
│       └── viewer.js          # Rendering engine: markdown parser,
│                              #   syntax highlighter, ANSI parser,
│                              #   notebook viewer class
├── download/                  # Pre-built extension packages
│   ├── JpyLens_chrome_1.2.0.crx
│   └── JpyLens_chrome_1.2.0.zip
├── graphic-assets/            # Source logo and banner files
│   ├── logo1.png
│   └── banner-assets.png
├── test_notebook.ipynb        # Sample notebook for testing
└── README.md
```

## Development

### Prerequisites

- Google Chrome (version 111 or later for `color-mix()` CSS support)
- Python 3 with Pillow (only needed for regenerating icons)

### Architecture

The extension is zero-dependency — no npm, no build step, no bundled libraries. Everything is hand-written vanilla JavaScript:

| Component | File | Purpose |
|---|---|---|
| Markdown parser | `viewer.js` | Handles headings, lists, tables, blockquotes, code fences, math blocks, inline formatting, and images |
| Python syntax highlighter | `viewer.js` | Tokenizes and highlights keywords, builtins, strings, comments, decorators, numbers, and booleans |
| ANSI parser | `viewer.js` | Converts ANSI escape codes (including 256-color and bold/italic/underline) to styled HTML spans |
| Notebook viewer | `viewer.js` | Parses `.ipynb` JSON, renders cells, handles edit mode, download, theme/line-number persistence |
| Content script | `content_script.js` | Detects `.ipynb` page loads, extracts JSON, stores in `chrome.storage`, and messages the background worker |
| Background worker | `background.js` | Receives messages from content script and redirects the tab to the viewer page |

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

1. Load the extension in Chrome (see [Installation](#installation)).
2. Open `test_notebook.ipynb` in the viewer to verify rendering of markdown, code, images, HTML output, error tracebacks, and stream output.
3. Test each theme, toggle line numbers, edit a cell, and download the result.

## Author

**Sajjad Ahmed Niloy**

## License

This project is provided as-is. See the repository for license details.
