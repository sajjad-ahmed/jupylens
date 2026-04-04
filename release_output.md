# JupyLens v1.2.0 — Release Output

All text below is ready to copy and paste into the Chrome Web Store Developer Dashboard, Firefox AMO submission, and GitHub release forms.

---

## 1. Chrome Web Store Description

```
JupyLens opens, renders, and edits Jupyter Notebook (.ipynb) files directly in your browser. No Jupyter server, no Python installation, no setup — just open your notebook and start reading or editing.

Important: This extension does not execute or run notebook code. It is a viewer and editor only — you can read and edit cell source text, but code cells are never executed.

Key Features

- Instant Rendering: Open any .ipynb file and see it rendered with formatted markdown, syntax-highlighted Python code, and all cell outputs including images, HTML tables, and error tracebacks.

- Auto-Open: Navigate to any .ipynb file URL (local or remote) and JupyLens automatically intercepts and renders it. Works with file:// URLs when file access is enabled.

- 13 Themes: Choose from GitHub Theme, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Ayu, One Monokai, Rose Pine, Shades of Purple, Winter Is Coming, Solarized Light, Solarized Dark, and Nord. Your selection is saved across sessions.

- System-Aware Defaults: Automatically selects Ayu for dark system themes and GitHub Theme for light system themes on first launch.

- Inline Editing: Click the Edit button on any cell to modify its source. Tab key inserts 4 spaces. Save commits the change; Cancel discards it. Download the modified notebook as a .ipynb file.

- Line Numbers: Toggle line numbers on code cells with one click. The preference is saved automatically.

- Rich Output Support: Displays stream output, execution results, display_data with base64-encoded PNG/JPEG/GIF images, inline SVG, HTML content, and error tracebacks with full ANSI color rendering (including 256-color codes).

- Drag and Drop: Drop a notebook file onto the viewer to open it instantly.

How It Works

1. Install JupyLens from the Chrome Web Store.
2. Click the JupyLens icon in your toolbar and select "Open Notebook Viewer."
3. Drag and drop a .ipynb file onto the viewer, or click Open to browse your files.
4. The notebook renders immediately with your selected theme.
5. Edit any cell by clicking the Edit button, then Save or Cancel.
6. Download the modified notebook using the Download button.

For automatic interception of .ipynb files from your local file system:
1. Go to chrome://extensions and find JupyLens.
2. Click Details and enable "Allow access to file URLs."
3. Now any .ipynb file you open in Chrome will render automatically.

Privacy

JupyLens processes all notebook files entirely within your browser. No data is uploaded, transmitted, or shared with any server. The extension stores only your theme preference and line number setting using chrome.storage.local. No analytics, tracking, or third-party services are used. The extension works completely offline.

Technical Details

- Manifest V3 compliant
- Zero external dependencies — no npm packages, no CDN scripts, no build step
- Built-in markdown parser, Python syntax highlighter, and ANSI escape code parser
- All JavaScript is bundled locally within the extension package

Support

Report issues or contribute at: https://github.com/sajjad-ahmed/jupylens

Developed by Sajjad Ahmed Niloy.
```

---

## 2. Single Purpose Description

```
Opens, renders, and edits Jupyter Notebook (.ipynb) files directly in the browser with theme support. Does not execute or run notebook code.
```

---

## 3. Privacy Practice Justifications

### storage

```
The storage permission is used to save the user's theme preference and line number toggle state via chrome.storage.local. This allows settings to persist across browser sessions. No personal or sensitive data is stored.
```

### unlimitedStorage

```
The unlimitedStorage permission is used to temporarily store notebook file content in chrome.storage.local during the auto-open flow. When a user navigates to a .ipynb file URL, the content script reads the notebook JSON and passes it to the viewer page via storage. The data is deleted immediately after the viewer loads it. Large notebooks can exceed the default 10MB quota, so unlimitedStorage ensures reliable handling of any notebook size. No data is retained beyond the immediate viewing session.
```

### Host permissions (content_scripts with <all_urls>)

```
The content script runs on all URLs filtered by include_globs to match only .ipynb file URLs. It detects when a user navigates to a Jupyter Notebook file, reads the raw JSON from the page body, and redirects to the built-in viewer for rendering. The script only activates on pages whose URL ends with .ipynb. It does not read, collect, or transmit any page content from non-notebook pages.
```

### Remote code

```
This extension does not use any remote code. All JavaScript is bundled locally within the extension package. No scripts are fetched, injected, or executed from external servers. No eval(), Function constructor, or dynamic script loading is used.
```

### Data usage compliance

```
This extension does not collect, transmit, or share any user data. All notebook processing happens entirely within the user's browser. Settings (theme preference and line number toggle) are stored locally using chrome.storage.local and never leave the user's browser. No analytics, tracking, telemetry, or third-party services are used. The extension works completely offline.
```

---

## 4. Promotional Image Files

| Asset | File | Dimensions |
|---|---|---|
| Small promo tile | `graphic-assets/store/promo-small-440x280.jpg` | 440 x 280 |
| Marquee promo tile | `graphic-assets/store/promo-marquee-1400x560.jpg` | 1400 x 560 |
| Screenshot / banner | `graphic-assets/store/promo-banner-1280x800.jpg` | 1280 x 800 |
| Store icon | `chrome-extension/icons/icon128.png` | 128 x 128 |

---

## 5. Chrome Web Store Submission Fields

### Category

```
Productivity
```

### Language

```
English
```

### Visibility

```
Public
```

### Regions

```
All regions
```

---

## 6. GitHub Release

### Tag

```
v1.2.0
```

### Title

```
v1.2.0 — JupyLens: Jupyter Notebook Viewer & Editor
```

### Release notes

```
## What's New in v1.2.0

> **Note:** This extension does not execute or run notebook code — it is a viewer and editor only.

### Features
- Open, render, and edit Jupyter Notebook (.ipynb) files directly in Chrome and Firefox
- 13 built-in themes: GitHub Theme, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Ayu, One Monokai, Rosé Pine, Shades of Purple, Winter Is Coming, Solarized Light, Solarized Dark, Nord
- System-aware theme defaults — Ayu for dark OS themes, GitHub Theme for light
- Auto-open .ipynb files from local file system and remote URLs
- Inline cell editing with Tab-indent support, Save/Cancel, and Download
- Toggle line numbers on code cells
- Drag-and-drop file loading
- Built-in markdown parser with headings, lists, tables, blockquotes, code fences, math blocks, and inline formatting
- Python syntax highlighting with keywords, builtins, strings, comments, decorators, numbers, and booleans
- ANSI escape code parser with 256-color support for error tracebacks
- Rich output rendering: base64 PNG/JPEG/GIF, inline SVG, HTML tables, stream output, execution results

### Technical
- Chrome: Manifest V3 compliant
- Firefox: Manifest V2 with data_collection_permissions
- Zero external dependencies — no npm, no CDN, no build step
- CRX3 signed package included (Chrome)

### Assets
- `JpyLens_chrome_1.2.0.zip` — Chrome Web Store upload / load unpacked
- `JpyLens_chrome_1.2.0.crx` — Direct install (drag onto chrome://extensions)
- `JpyLens_firefox_1.2.0.zip` — Firefox AMO upload / load as temporary add-on
```

### Release commands (run when ready)

```bash
# Stage and commit
git add -A
git commit -m "Release v1.2.0: JupyLens — Jupyter Notebook Viewer & Editor"

# Push
git push origin main

# Tag
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0

# Create GitHub release with assets (requires gh CLI)
gh release create v1.2.0 \
  download/JpyLens_chrome_1.2.0.zip \
  download/JpyLens_chrome_1.2.0.crx \
  download/JpyLens_firefox_1.2.0.zip \
  --title "v1.2.0 — JupyLens: Jupyter Notebook Viewer & Editor" \
  --notes-file release_notes.md
```

---

## 7. Chrome Web Store Submission Checklist

| Step | Tab | Action | Status |
|---|---|---|---|
| 1 | Package | Upload `JpyLens_chrome_1.2.0.zip` | ☐ |
| 2 | Listing | Paste description from Section 1 above | ☐ |
| 3 | Listing | Upload screenshots from `graphic-assets/store/` | ☐ |
| 4 | Listing | Set category to "Productivity" | ☐ |
| 5 | Listing | Set language to "English" | ☐ |
| 6 | Privacy practices | Enter single purpose description from Section 2 | ☐ |
| 7 | Privacy practices | Enter storage justification from Section 3 | ☐ |
| 8 | Privacy practices | Enter unlimitedStorage justification from Section 3 | ☐ |
| 9 | Privacy practices | Enter host permissions justification from Section 3 | ☐ |
| 10 | Privacy practices | Enter remote code justification from Section 3 | ☐ |
| 11 | Privacy practices | Enter data usage compliance from Section 3 | ☐ |
| 12 | Distribution | Set visibility to "Public" | ☐ |
| 13 | Distribution | Set regions to "All regions" | ☐ |
| 14 | Account | Verify contact email | ☐ |
| 15 | — | Click "Submit for Review" | ☐ |

---

## 8. Firefox AMO (addons.mozilla.org) Submission

### AMO Description

```
JupyLens opens, renders, and edits Jupyter Notebook (.ipynb) files directly in your browser. No Jupyter server, no Python installation, no setup — just open your notebook and start reading or editing.

Important: This add-on does not execute or run notebook code. It is a viewer and editor only — you can read and edit cell source text, but code cells are never executed.

Key Features

- Instant Rendering: Open any .ipynb file and see it rendered with formatted markdown, syntax-highlighted Python code, and all cell outputs including images, HTML tables, and error tracebacks.

- Auto-Open: Navigate to any .ipynb file URL (local or remote) and JupyLens automatically intercepts and renders it.

- 13 Themes: Choose from GitHub Theme, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Ayu, One Monokai, Rose Pine, Shades of Purple, Winter Is Coming, Solarized Light, Solarized Dark, and Nord. Your selection is saved across sessions.

- System-Aware Defaults: Automatically selects Ayu for dark system themes and GitHub Theme for light system themes on first launch.

- Inline Editing: Click the Edit button on any cell to modify its source. Tab key inserts 4 spaces. Save commits the change; Cancel discards it. Download the modified notebook as a .ipynb file.

- Line Numbers: Toggle line numbers on code cells with one click. The preference is saved automatically.

- Rich Output Support: Displays stream output, execution results, display_data with base64-encoded PNG/JPEG/GIF images, inline SVG, HTML content, and error tracebacks with full ANSI color rendering (including 256-color codes).

- Drag and Drop: Drop a notebook file onto the viewer to open it instantly.

Privacy

JupyLens processes all notebook files entirely within your browser. No data is uploaded, transmitted, or shared with any server. The add-on stores only your theme preference and line number setting using browser.storage.local. No analytics, tracking, or third-party services are used. The add-on works completely offline.

Technical Details

- Manifest V2 compliant
- Zero external dependencies — no npm packages, no CDN scripts, no build step
- Built-in markdown parser, Python syntax highlighter, and ANSI escape code parser
- All JavaScript is bundled locally within the add-on package

Support

Report issues or contribute at: https://github.com/sajjad-ahmed/jupylens

Developed by Sajjad Ahmed Niloy.
```

### AMO Summary (one-liner, max 250 chars)

```
Open, render, and edit Jupyter Notebook (.ipynb) files directly in the browser with 13 themes. Does not execute or run notebook code.
```

### AMO Category

```
Other
```

### AMO Tags (comma-separated)

```
jupyter, notebook, ipynb, viewer, editor, python, data-science
```

### AMO Privacy Policy Note

```
JupyLens does not collect, transmit, or share any user data. All notebook processing happens entirely within the user's browser. Settings (theme preference and line number toggle) are stored locally using browser.storage.local and never leave the browser. No analytics, tracking, telemetry, or third-party services are used. The add-on works completely offline.
```

### Reviewer Notes (for AMO review team)

```
This add-on opens and renders Jupyter Notebook (.ipynb) files in the browser. It does not execute any notebook code — it is strictly a viewer and editor for the notebook JSON format.

Permissions justification:
- storage: Saves theme preference and line number toggle state via browser.storage.local.
- content_scripts with <all_urls>: The content script is filtered by include_globs to only activate on URLs ending in .ipynb. It reads the raw JSON from the page body and redirects to the built-in viewer. It does not interact with non-notebook pages.

No remote code is used. All JavaScript is bundled locally. No eval(), Function constructor, or dynamic script loading is used.

data_collection_permissions is set to "none" — this add-on does not collect or transmit any data.

To test: Open any .ipynb file URL or drag-and-drop a .ipynb file onto the viewer page.
```

### AMO Submission Checklist

| Step | Action | Status |
|---|---|---|
| 1 | Go to https://addons.mozilla.org/developers/ and sign in | ☐ |
| 2 | Click "Submit a New Add-on" | ☐ |
| 3 | Select "On this site" for distribution | ☐ |
| 4 | Upload `JpyLens_firefox_1.2.0.zip` | ☐ |
| 5 | Confirm no source code submission needed (no build step) | ☐ |
| 6 | Paste description from AMO Description above | ☐ |
| 7 | Paste summary from AMO Summary above | ☐ |
| 8 | Set category to "Other" | ☐ |
| 9 | Add tags from AMO Tags above | ☐ |
| 10 | Upload icon from `firefox-addon/icons/icon128.png` | ☐ |
| 11 | Upload screenshots from `graphic-assets/store/` | ☐ |
| 12 | Paste privacy policy note from above | ☐ |
| 13 | Paste reviewer notes from above | ☐ |
| 14 | Set license (e.g., All Rights Reserved or your preferred license) | ☐ |
| 15 | Click "Submit Version for Review" | ☐ |

### AMO Manifest Verification

| Check | Result |
|---|---|
| manifest_version | 2 |
| name | JupyLens - Jupyter Notebook Viewer & Editor |
| version | 1.2.0 |
| gecko.id | jupylens@sajjad-ahmed |
| strict_min_version | 142.0 |
| data_collection_permissions.required | ["none"] |
| permissions | storage |
| content_scripts matches | <all_urls> with include_globs *.ipynb |
| innerHTML usage | Replaced with DOMParser (AMO-safe) |

---

## 9. Pre-Release Verification Results

| Check | Result |
|---|---|
| manifest_version | 3 |
| name | JupyLens - Jupyter Notebook Viewer & Editor |
| version | 1.2.0 |
| description length | 98 chars (max 132) |
| permissions | storage, unlimitedStorage (both used in code) |
| icon16.png | 16x16 square |
| icon32.png | 32x32 square |
| icon48.png | 48x48 square |
| icon128.png | 128x128 square |
| console.log / debug statements | None found |
| TODO comments | None found |
| CRX format | CRX3 (Cr24, version 3, valid ZIP payload) |
