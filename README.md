# Browser-only salary dashboard

This project is a CLIENT-ONLY web application.

## Requirements

- Chrome or Edge for direct local-folder storage.

Needs Access rights to a local folder (where it stores local data for the app - The App asks for it for the first use)
Every setting is stored within the browser cache.

## Run locally

```text
https://gabrielbukor.github.io/SallaryFinances/
```

1. Click **Select Folder** and choose the folder that should store the local
   client data.
2. After authorization, later syncs and imports use the remembered storage
   folder handle without opening another folder-selection dialog.

The upper header stays sticky while its height is at most 20% of the visible
browser viewport. Taller headers scroll with the page. This adjusts automatically
when the viewport or header size changes.

## Data storage

### Folder authorization

Browsers do not allow JavaScript to obtain OS-folder write access without an
explicit browser authorization gesture. On first use:

**Select Folder** means choosing the local client data storage folder. This is
not the same as importing. The app writes its records and PDF copies to this
folder, so it can be synchronized and reused. It may be located anywhere outside
the application folder.

**Import** is a separate operation. It opens a file picker for source PDF or
JSON files; the selected files are parsed and copied into the browser cache and,
when a storage folder is selected, into that folder.

1. Click **Select Folder** and choose the folder that should store the local
   client data.
2. After authorization, later syncs and imports use the remembered storage
   folder handle without opening another folder-selection dialog.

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
absolute local path; the initial authorization requires a folder selection in
the browser dialog.

On Android Chrome, install the app with **Install app** or the browser menu.
Installing the app allows Chrome to keep folder permissions active across
visits more reliably. In the permission prompt, choose **Allow on every visit**
when it is offered. Browser support and site settings can still revoke access
when site data is cleared or browser permissions are reset. IndexedDB storage
is also requested as persistent storage, but this is separate from folder access
and the browser may decline it.
