# Browser-only salary dashboard

This project is a separate static web application. It does not use the existing
Python dashboard server or Microsoft Excel files.

## Requirements

- A modern Chromium, Firefox or Safari browser.
- Chrome or Edge for direct local-folder storage.
- Internet access for the PDF.js library loaded from CDN.
- A static web host or browser static preview:
  - VS Code Live Preview
  - VS Code Live Server
  - GitHub Pages
  - Netlify
  - Any static web server

No Python, Node.js, database or application server is required to use the
published static files.

## Run locally

Open this folder with VS Code Live Preview or Live Server, for example:

```text
FIZ-WebClient/index.html
```

You can also open `FIZ-WebClient/index.html` directly in Chrome or Edge.
Direct `file://` loading now works for language controls, PDF and JSON import,
and local IndexedDB. HTTP hosting remains the most reliable
option for a consistent browser origin and static-host deployment.

For a network UNC path such as `file://server/share/MzdyApp/index.html`,
Chrome/Edge may block the shared file origin or IndexedDB startup. The app
shows a startup warning instead of remaining permanently on the loading screen.
For reliable shared-browser access, run a static HTTP server in the project
folder and open `http://<server-host>:<port>/`.

## Data storage

### Folder authorization

Browsers do not allow JavaScript to obtain OS-folder write access without an
explicit browser authorization gesture. On first use:

1. Click **Select Folder** in the header.
2. On first use, select the folder you want the app to use as its Data folder.
3. After authorization, later syncs and imports use the remembered Data handle
   without opening another folder-selection dialog.

The selected folder itself becomes the Data storage root. The app writes:

- `<selected-folder>/records/YYYY-MM.json`
- `<selected-folder>/pdfs/YYYY-MM.pdf`
- `<selected-folder>/manifest.json`

The selected folder does not need to be named `Data`.

On startup and refresh, the app reads monthly records from IndexedDB cache only.
It does not scan or synchronize the Data folder automatically. The
**Synchronize folder** button re-reads `manifest.json`, `records/*.json`, and
the matching PDFs from the selected folder and replaces the browser cache with
exactly the folder contents. Cache records with no matching folder JSON are
deleted. If `records/` is missing or empty, the browser cache is cleared.
Matching PDFs are used to repair missing PDF-derived salary fields in JSON
records. An empty, missing, inaccessible, or stale folder selection clears the
browser cache instead of retaining old records.

Folder permissions are specific to the browser profile and app origin. If
permission is revoked or expires, the header shows **Select Folder**
again and clicking it requests permission for the remembered folder.
Browser security does not allow a web page to silently obtain access to an
absolute local path; the initial authorization requires a one-time folder
selection in the browser dialog. After that selection, the app never asks the
user to select a folder again.


### IndexedDB fallback

Firefox and Safari may not support the File System Access API:

- PDFs and JSON records remain in IndexedDB in the browser profile.

The app supports:

- PDF import.
- JSON import.
- Adjacent `Data` folder storage and synchronization.
- In-browser PDF opening for imported PDF records.
- PDF parsing with PDF.js.
- English and Slovak interface.
- Year accordions and salary charts.
- Hover tooltips for trend points and chart bars.
- Configurable, browser-persisted chart-series visibility checkboxes with Select all/Clear all.
- Chart series default to Salary-only fields: Total labor cost, Gross salary, Bank transfer and Net salary.
- Monthly Details year cards start collapsed.
- Configurable, draggable chart tabs with browser-persisted order and active mode.
- Loading overlay with percentage progress for PDF/JSON import batches.
- Loading overlay with real percentage progress for PDF/JSON imports.
- Responsive phone/tablet layout with collapsible left panel and sticky header.

## Static deployment

Upload the whole `FIZ-WebClient` folder to a static host.

There is no custom `/api/*` endpoint. All parsing and storage run in the browser.
