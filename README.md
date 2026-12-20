# Browser-only salary dashboard

This project is a CLIENT-ONLY web application.

## Screenshots

The salary values and graph data in these screenshots are mocked for
demonstration purposes.

### Salary overview

![Mocked salary dashboard overview](docs/screenshots/salary-overview.png)

### Salary and inflation

![Mocked salary dashboard with inflation comparison](docs/screenshots/salary-inflation.png)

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

Startup refresh and Data-folder synchronization show a percentage progress bar
for loading and updating local records.
While Loading is displayed, the app blocks mouse, touch, keyboard, and dialog
interactions until the operation finishes.

## Chart period

Use **Period** in the top bar to choose a start year (**From**) and an end year
(**To**). Trend, annual averages, yearly sums, inflation views, and the year
breakdown use only records within that inclusive period.

In **Annual averages**, monetary salary, component, and deduction series are
annualized over 12 months. Leave balances remain regular averages of the
available monthly values. In **Yearly sums**, the fixed salary totals remain
visible and selected monetary component/deduction series are added; leave and
other non-monetary counts are excluded.

## Manual import

Choose **Import > Enter manually** to open the monthly entry dialog.

- Select the year and month.
- Edit or add salary, component, deduction, leave, employee, and custom fields.
- Use **Attach PDF** to attach a PDF to the same monthly record.
- After attaching a PDF or taking a photo, the app locally extracts period and
  salary information with multi-pass OCR when needed. It shows editable source
  crops, confidence, and approval checkboxes for each recognized value.
  High-confidence values are approved automatically when the matching form
  field is empty; nothing is saved until **Save** or **Next** is selected.
- The attached PDF filename is clickable and opens the attached document.
- On a mobile phone, use **Take Photo** to open the camera, convert the image
  into a PDF attachment, and prepare local OCR review. The image is never
  uploaded by this workflow. A compact spinner and percentage show PDF/OCR
  preparation, recognition, and review progress.
- **Save** stores the record and closes the dialog.
- **Next** stores the record and opens the following month in the same dialog.

Saving over an existing month asks for confirmation before replacing it. With
a selected Data folder, records are written to `records/YYYY-MM.json` and PDFs
to `pdfs/YYYY-MM.pdf`. Without a selected folder, Save keeps the record in the
browser and downloads `YYYY-MM.json`.

Scanned **Import PDF** files use Tesseract OCR with the combined Slovak and
English language models (`slk+eng`). The Import menu includes an optional
**Multiple OCR passes (slower)** checkbox. When enabled, each scanned page is
evaluated with several page-segmentation modes and the most reliable result is
used. Text-based PDFs remain on the direct PDF-text path and do not invoke OCR.
Manual Import always uses multi-pass OCR and a field review step when OCR is
needed, independently of this Import PDF checkbox.

Currently recognized payslip layouts are:

- older Slovak payroll format (`old`)
- current Slovak format (`new`)
- Siemens current Slovak layout (`new-siemens`)
- English Siemens equivalent of the current layout (`new-en`), including
  `BRUTTO/NETTO SALARY`, `TOTAL COST EMPLOYER`, `Pension EE/ER`, and `V-*`
  leave abbreviations

## Payslip JSON template

[`templates/payslip-record-template.json`](templates/payslip-record-template.json)
contains every currently recognized monthly-record field. It is intended as a
starting point for adding or testing older and newer payslip formats. Replace the
`period`, record metadata, and relevant values before using it as an importable
JSON record; unrecognized or unavailable values may remain `null`.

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
enumerates matching PDF filenames, then replaces the browser cache with exactly
the JSON record contents in one IndexedDB transaction. PDF bytes are not read or
stored during sync. They are loaded on demand only when the user opens an
attached PDF. Cache records with no matching folder JSON are deleted. If
`records/` is missing or empty, the browser cache is cleared. Sync and refresh
do not parse or OCR PDF files. PDFs are parsed only when the user explicitly
chooses **Import > Import PDF** or attaches a PDF in the Manual Import dialog.
An empty, missing, inaccessible, or stale folder selection clears the browser
cache instead of retaining old records.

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

## Inflation comparison

The **Salary vs. inflation** chart tab compares, for every year with payslips:

- **Nominal gross salary growth**: the change in average monthly gross salary
  against the previous year (average of the months available in each year).
- **Inflation**: the annual average inflation rate for Slovakia (HICP, all items).
- **Real gross salary growth**: `(1 + nominal) / (1 + inflation) − 1`.

A switch above the chart offers two more views, in euros, of the yearly
average gross salary:

- **Salary vs. inflation**: your actual salary next to the salary you would
  earn if it had only kept pace with inflation since your first imported year.
  When your line is above the dashed one, your salary beat inflation.
- **Real salary**: your salary converted into prices of the latest year, so the
  years are directly comparable. A rising line means rising purchasing power.

Below the chart, a summary shows the cumulative change of the average gross
salary, of prices, and the real change for the whole imported period. Each year
card in the year list also shows the year's inflation and real gross growth.

Data source: the [Eurostat API](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction)
(`prc_hicp_ainr` for ECOICOP ver. 2 and `prc_hicp_aind` for older history). The
Slovak HICP figures are compiled by the Statistical Office of the Slovak
Republic and published through Eurostat. The Eurostat API sends CORS headers,
so a client-only app can call it directly. The office's own DATAcube API is
being replaced by the STATdata database.

For the current year, whose annual figure is not published yet, the app shows
the 12-month moving average rate (`prc_hicp_minr`, `RCH_MV12MAVR`) for the
latest available month, marked with `*` as provisional.

Inflation data is cached in `localStorage` and refreshed at most once per day.
When the network is unavailable, the last cached data is shown with a notice.
Only this public statistics request leaves the browser; salary data is never
sent anywhere.
