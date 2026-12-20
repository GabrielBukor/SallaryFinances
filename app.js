const DB_NAME = "salary-browser-client";
const DB_STORE = "payslips";
const SETTINGS_STORE = "settings";
const FOLDER_SETTING_KEY = "data-folder";
const DATA_FOLDER_NAME = "Data";
const DATA_FOLDER_PICKER_ID = "fiz-salary-data-folder";
const CHART_TAB_ORDER_KEY = "salary-chart-tab-order";
const CHART_MODE_KEY = "salary-chart-mode";
const CHART_VISIBLE_SERIES_KEY = "salary-chart-visible-series";
const PERIOD_FROM_KEY = "salary-period-from";
const PERIOD_TO_KEY = "salary-period-to";
const PDF_OCR_MULTI_PASS_KEY = "salary-pdf-ocr-multi-pass";
const DEFAULT_SALARY_SERIES = [
  "salary.total_cost_celkova_cena_prace",
  "salary.gross_hruba_mzda",
  "salary.net_payment_to_account",
  "salary.net_cista_mzda_before_cuts"
];
const CHART_MODES = ["trend","annual","yearly-sums","inflation"];
const INFLATION_CACHE_KEY = "salary-inflation-cache-v1";
const INFLATION_CACHE_MAX_AGE_MS = 24*60*60*1000;
const INFLATION_FETCH_TIMEOUT_MS = 20000;
const INFLATION_VIEW_KEY = "salary-inflation-view";
const INFLATION_VIEWS = ["growth","matched","real"];
const EUROSTAT_API_BASE = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data";
const SIDEBAR_COLLAPSED_KEY = "salary-sidebar-collapsed";
const FALLBACK_PAYSLIPS_KEY = "salary-browser-client-payslips-fallback";
const FALLBACK_SETTINGS_KEY = "salary-browser-client-settings-fallback";
const SVG_NS = "http://www.w3.org/2000/svg";
const OCR_AUTO_APPROVE_CONFIDENCE=90;

const colors = ["#4f7cff", "#20a779", "#805ad5", "#ed8a3a", "#d94f70", "#39a6b7", "#7a9e4a"];

const I18N = {
  sk: {
    brandEyebrow: "Osobné financie", brandTitle: "Mzdy",
    seriesTitle: "Graf – série", selectAll: "Vybrať všetko", clearAll: "Zrušiť všetko",
    storageLabel: "Lokálne úložisko", importData: "Importovať", importPdf: "Importovať PDF", importJson: "Importovať JSON", importManually: "Zadať ručne",
    pdfOcrOptions: "Možnosti OCR PDF", pdfOcrModels: "OCR modely: SK + EN", pdfOcrMultiPass: "Viac prechodov OCR (pomalšie)",
    ocrReviewTitle: "Kontrola rozpoznaných hodnôt",
    ocrReviewDescription: "Len schválené hodnoty sa použijú do formulára. Každú navrhovanú hodnotu môžete upraviť.",
    ocrReviewApprove: "Použiť hodnotu",
    ocrReviewAutoApproved: "Automaticky schválené",
    ocrReviewConfidence: "Istota",
    ocrReviewNoEvidence: "Nenašiel sa zdrojový výrez",
    ocrReviewEvidence: "Výrez zo zdroja",
    ocrReviewParseFailed: "Rozpoznanie sa nepodarilo. PDF zostáva priložený a môžete hodnoty vyplniť ručne.",
    payslipEyebrow: "Výplatné pásky", pageTitle: "Prehľad miezd a odmien",
    period: "Obdobie", periodFrom: "Od", periodTo: "Do",
    latestMonth: "Najnovší mesiac", grossSalary: "Hrubá mzda",
    cleanSalary: "Čistá mzda", cleanSalaryNote: "Pred MIP, stravným a DDS", transfer: "Fin. prevod",
    leaveBalance: "Zostatok dovolenky", charts: "Grafy", monthlyTrend: "Mesačný vývoj",
    trend: "Trend", annualAverage: "Ročné priemery", salaryComponents: "Zložky mzdy", deductions: "Odpočty", yearlySums: "Ročné súčty",
    rearrangeChartTabs: "Presuňte kartu myšou alebo použite Alt + šípka",
    monthlyDetails: "Mesačné podrobnosti", yearBreakdown: "Rozbalenie podľa rokov",
    collapseAll: "Zbaliť všetko", expandAll: "Rozbaliť všetko", monthDetails: "Podrobnosti mesiaca",
    openPdf: "Otvoriť pôvodný PDF", noPdf: "Pre tento záznam nie je dostupný pôvodný PDF.",
    salarySection: "Mzdy", componentsSection: "Zložky", deductionsSection: "Odpočty",
    leaveSection: "Dovolenka", employeeSection: "Zamestnanec", rawLabels: "Rozpoznané textové riadky",
    originalJson: "Pôvodný JSON záznam", noEntry: "Žiadny záznam", month: "Mesiac",
    availableMonths: "dostupných mesiacov", averageGrossYear: "Priemer hrubej mzdy",
    grossYearSum: "Súčet hrubej mzdy", transferYearSum: "Súčet prevodov",
    leaveBalanceColumn: "Zostatok dovolenky",
    monthFormatHistorical: "Historický záznam",
    monthFormatNew: "Nový formát",
    monthFormatOld: "Starý formát",
    loading: "Načítavam",
    loadingRecords: "Načítavam záznamy",
    syncLoading: "Synchronizujem záznamy",
    loadingProgress: "Priebeh načítania",
    startupError: "Aplikácia sa nepodarila spustiť",
    startupTimeout: "Spustenie aplikácie prekročilo časový limit",
    fileOriginWarning: "Súborový režim file:// je limitovaný v Chrome. Pre zdieľanie projektu odporúčame spustiť ho cez localhost alebo HTTP/HTTPS static server.",
    importTooltip: "Importovať výplatnú pásku PDF alebo dátový súbor JSON",
    syncTooltip: "Prečítať vybraný priečinok Data a aktualizovať lokálnu cache",
    collapseSidebar: "Zbaliť ľavý panel",
    expandSidebar: "Rozbaliť ľavý panel",
    selectDataFolder: "Vybrať priečinok",
    selectFolderTooltip: "Vybrať miestny priečinok na uloženie dát klienta: JSON záznamy a PDF kópie. Toto nie je Import — Import iba vyberá zdrojové súbory.",
    syncFolder: "Synchronizovať priečinok",
    folderUnsupported: "Vybratie priečinka nie je podporované týmto prehliadačom.",
    folderPermissionRequired: "Povoľte prístup na čítanie a zápis do už autorizovaného priečinka Data.",
    folderSelectionCanceled: "Výber priečinka Data bol zrušený.",
    folderSecurityError: "Prehliadač zablokoval prístup k priečinku. Otvorte aplikáciu cez bezpečný localhost alebo HTTPS.",
    folderHttpRequired: "Pre zápis do Data otvorte aplikáciu cez localhost alebo HTTPS.",
    folderChosen: "Data priečinok je pripravený",
    folderSynced: "Dátový priečinok bol synchronizovaný",
    folderDataStatus: "Data: nie je povolený zápis",
    folderWriteOk: "Uložené v dátovom priečinku",
    folderWriteError: "Dátový priečinok sa nepodarilo aktualizovať",
    folderEmpty: "Vybraný priečinok je prázdny",
    folderName: "Priečinok",
    pdfLoading: "Spracúvam PDF…", pdfImported: "PDF bolo spracované",
    jsonImported: "JSON bolo načítané", pdfSkipped: "Nezodpovedajúci alebo duplicitný PDF bol vynechaný", importProgress: "Priebeh importu",
    sourceStatus: "{count} mesiacov | {years} rokov",
    installApp: "Inštalovať aplikáciu",
    installAppTooltip: "Inštalovať aplikáciu, aby prehliadač mohol zachovať povolenie priečinka medzi návštevami",
    readmeEyebrow: "Dokumentácia projektu",
    readmeTitle: "README",
    readmeLoading: "Načítavam README…",
    readmeError: "README sa nepodarilo načítať.",
    openReadmeTooltip: "Otvoriť README",
    closeDialog: "Zavrieť",
    inflationTab: "Mzdy vs. inflácia", inflationTitle: "Ročná inflácia a rast miezd",
    inflation: "Inflácia", inflationProvisional: "predbežne",
    nominalGrossGrowth: "Nominálny rast hrubej mzdy", realGrossGrowth: "Reálny rast hrubej mzdy",
    realNetGrowth: "Reálny rast čistej mzdy",
    inflationLoading: "Načítavam údaje o inflácii…",
    inflationUnavailable: "Údaje o inflácii sa nepodarilo načítať. Skontrolujte pripojenie k internetu.",
    inflationStale: "Zobrazujú sa uložené údaje o inflácii (aktualizácia zlyhala).",
    inflationSource: "Zdroj: Eurostat – HICP Slovensko (ročná priemerná miera inflácie), údaje zostavuje Štatistický úrad SR. Aktualizované {date}.",
    inflationProvisionalNote: "{year}* = predbežne, 12-mesačný kĺzavý priemer k {month}.",
    inflationCumulative: "{from}–{to}: priemerná hrubá mzda {gross}, ceny {prices}, reálne {real}.",
    inflationNoSalaryData: "Pre porovnanie s infláciou importujte výplatné pásky aspoň za dva roky.",
    inflationViewGrowth: "Rast v %", inflationViewMatched: "Mzda vs. inflácia", inflationViewReal: "Reálna mzda",
    inflationViewLabel: "Zobrazenie porovnania s infláciou",
    matchedTitle: "Hrubá mzda vs. mzda rastúca s infláciou", realTitle: "Reálna hrubá mzda v cenách roku {year}",
    actualGross: "Skutočná priemerná hrubá mzda", inflationMatchedGross: "Mzda rastúca s infláciou od roku {year}",
    realGross: "Reálna priemerná hrubá mzda (ceny {year})", nominalGrossAvg: "Nominálna priemerná hrubá mzda",
    matchedSummary: "Ak by vaša mzda od roku {base} rástla len s infláciou, v roku {last} by bola {matched}. Skutočná je {actual} ({diff}).",
    realSummary: "V cenách roku {last}: {base} {realBase} → {last} {realLast} ({pct} reálne).",
    inflationChainBroken: "Pre niektoré roky chýbajú údaje o inflácii, preto je porovnanie skrátené.",
    manualEntryEyebrow: "Ručný import",
    manualEntryTitle: "Pridať mesačný záznam",
    manualYear: "Rok",
    manualMonth: "Mesiac",
    attachPdf: "Priložiť PDF",
    takePhoto: "Take Photo",
    removePdf: "Odstrániť PDF",
    noPdfAttached: "Žiadny PDF nie je priložený",
    pdfAttached: "Priložený PDF",
    cameraProcessing: "Vytváram PDF z fotografie…",
    ocrPreparing: "Pripravujem dokument",
    ocrLoadingModels: "Načítavam OCR modely",
    ocrRendering: "Pripravujem stranu",
    ocrRecognizing: "Rozpoznávam stranu",
    ocrReviewing: "Pripravujem kontrolu",
    cameraPdfCreated: "Fotografia bola prevedená na PDF",
    cameraPdfError: "Fotografiu sa nepodarilo previesť na PDF.",
    manualPdfParsing: "Načítavam údaje z dokumentu…",
    manualPdfParsed: "Údaje z dokumentu boli načítané",
    manualPdfParseError: "Údaje z dokumentu sa nepodarilo rozpoznať",
    manualSave: "Uložiť",
    manualNext: "Ďalší",
    manualAddField: "Pridať vlastné pole",
    manualFieldName: "Názov poľa",
    manualFieldValue: "Hodnota",
    manualPeriodInvalid: "Zadajte platný rok a mesiac.",
    manualRecordSaved: "Mesačný záznam bol uložený",
    manualRecordReplaced: "Mesačný záznam bol nahradený",
    manualReplaceConfirm: "Pre obdobie {period} už existuje záznam. Chcete ho nahradiť?",
    manualSaveCanceled: "Ukladanie bolo zrušené.",
    manualNextSaved: "Záznam bol uložený. Otvára sa nasledujúci mesiac.",
    manualPdfRemoved: "Priložený PDF bude odstránený.",
    employeeSectionManual: "Zamestnanec",
    customFieldRemove: "Odstrániť pole",
  },
  en: {
    brandEyebrow: "Personal finance", brandTitle: "Salary",
    seriesTitle: "Chart series", selectAll: "Select all", clearAll: "Clear all",
    storageLabel: "Local storage", importData: "Import", importPdf: "Import PDF", importJson: "Import JSON", importManually: "Enter manually",
    pdfOcrOptions: "PDF OCR options", pdfOcrModels: "OCR models: SK + EN", pdfOcrMultiPass: "Multiple OCR passes (slower)",
    ocrReviewTitle: "Review recognized values",
    ocrReviewDescription: "Only approved values are applied to the form. You can edit every proposed value.",
    ocrReviewApprove: "Use value",
    ocrReviewAutoApproved: "Auto-approved",
    ocrReviewConfidence: "Confidence",
    ocrReviewNoEvidence: "No source crop found",
    ocrReviewEvidence: "Source crop",
    ocrReviewParseFailed: "Recognition failed. The PDF remains attached and you can enter the values manually.",
    payslipEyebrow: "Payslips", pageTitle: "Salary and rewards overview",
    period: "Period", periodFrom: "From", periodTo: "To",
    latestMonth: "Latest month", grossSalary: "Gross salary",
    cleanSalary: "Net salary", cleanSalaryNote: "Before MIP, meal allowance and pension deductions",
    transfer: "Bank transfer", leaveBalance: "Leave balance", charts: "Charts",
    monthlyTrend: "Monthly trend", trend: "Trend", annualAverage: "Annual averages",
    salaryComponents: "Salary components", deductions: "Deductions", yearlySums: "Yearly sums",
    rearrangeChartTabs: "Drag to rearrange or use Alt + arrow key",
    monthlyDetails: "Monthly details", yearBreakdown: "Expand by year",
    collapseAll: "Collapse all", expandAll: "Expand all", monthDetails: "Month details",
    openPdf: "Open original PDF", noPdf: "No original PDF is available for this record.",
    salarySection: "Salaries", componentsSection: "Components", deductionsSection: "Deductions",
    leaveSection: "Leave", employeeSection: "Employee", rawLabels: "Recognized PDF labels",
    originalJson: "Original JSON record", noEntry: "No record", month: "Month",
    availableMonths: "available months", averageGrossYear: "Average gross salary",
    grossYearSum: "Gross salary sum", transferYearSum: "Transfer sum",
    leaveBalanceColumn: "Leave balance",
    monthFormatHistorical: "Historical record",
    monthFormatNew: "New format",
    monthFormatOld: "Old format",
    loading: "Loading",
    loadingRecords: "Loading records",
    syncLoading: "Syncing records",
    loadingProgress: "Loading progress",
    startupError: "The app failed to start",
    startupTimeout: "App startup timed out",
    fileOriginWarning: "Chrome limits file:// mode. For sharing, run the app through localhost or an HTTP/HTTPS static server.",
    importTooltip: "Import a PDF payslip or a JSON data file",
    syncTooltip: "Read the selected Data folder and update the browser cache",
    collapseSidebar: "Collapse left panel",
    expandSidebar: "Expand left panel",
    selectDataFolder: "Select Folder",
    selectFolderTooltip: "Choose the local client data folder that stores JSON records and PDF copies. This is separate from Import, which only selects source PDF or JSON files.",
    syncFolder: "Sync data folder",
    folderUnsupported: "Folder selection is not supported by this browser.",
    folderPermissionRequired: "Allow read/write access to the authorized Data folder.",
    folderSelectionCanceled: "The Data folder selection was canceled.",
    folderSecurityError: "The browser blocked folder access. Open the app through secure localhost or HTTPS.",
    folderHttpRequired: "To write to Data, open the app through localhost or HTTPS.",
    folderChosen: "Data folder is ready",
    folderSynced: "Data folder synchronized",
    folderDataStatus: "Data: write access not allowed",
    folderWriteOk: "Saved in the data folder",
    folderWriteError: "The data folder could not be updated",
    folderEmpty: "The selected folder is empty",
    folderName: "Folder",
    pdfLoading: "Processing PDF…", pdfImported: "PDF processed",
    jsonImported: "JSON loaded", pdfSkipped: "Unrelated or duplicate PDF skipped", importProgress: "Import progress",
    sourceStatus: "{count} months | {years} years",
    installApp: "Install app",
    installAppTooltip: "Install this app so browser permissions can persist across visits",
    readmeEyebrow: "Project documentation",
    readmeTitle: "README",
    readmeLoading: "Loading README…",
    readmeError: "The README could not be loaded.",
    openReadmeTooltip: "Open README",
    closeDialog: "Close",
    inflationTab: "Salary vs. inflation", inflationTitle: "Yearly inflation and salary growth",
    inflation: "Inflation", inflationProvisional: "provisional",
    nominalGrossGrowth: "Nominal gross salary growth", realGrossGrowth: "Real gross salary growth",
    realNetGrowth: "Real net salary growth",
    inflationLoading: "Loading inflation data…",
    inflationUnavailable: "Inflation data could not be loaded. Check your internet connection.",
    inflationStale: "Showing cached inflation data (the update failed).",
    inflationSource: "Source: Eurostat – HICP Slovakia (annual average inflation rate), compiled by the Statistical Office of the Slovak Republic. Updated {date}.",
    inflationProvisionalNote: "{year}* = provisional, 12-month moving average to {month}.",
    inflationCumulative: "{from}–{to}: average gross salary {gross}, prices {prices}, real {real}.",
    inflationNoSalaryData: "Import payslips from at least two years to compare salaries with inflation.",
    inflationViewGrowth: "Growth in %", inflationViewMatched: "Salary vs. inflation", inflationViewReal: "Real salary",
    inflationViewLabel: "Inflation comparison view",
    matchedTitle: "Gross salary vs. inflation-matched salary", realTitle: "Real gross salary in {year} prices",
    actualGross: "Actual average gross salary", inflationMatchedGross: "Salary growing with inflation since {year}",
    realGross: "Real average gross salary ({year} prices)", nominalGrossAvg: "Nominal average gross salary",
    matchedSummary: "If your salary had only kept pace with inflation since {base}, in {last} it would be {matched}. It actually is {actual} ({diff}).",
    realSummary: "In {last} prices: {base} {realBase} → {last} {realLast} ({pct} real).",
    inflationChainBroken: "Inflation data is missing for some years, so the comparison is cut short.",
    manualEntryEyebrow: "Manual import",
    manualEntryTitle: "Add monthly record",
    manualYear: "Year",
    manualMonth: "Month",
    attachPdf: "Attach PDF",
    takePhoto: "Take Photo",
    removePdf: "Remove PDF",
    noPdfAttached: "No PDF attached",
    pdfAttached: "Attached PDF",
    cameraProcessing: "Creating PDF from photo…",
    ocrPreparing: "Preparing document",
    ocrLoadingModels: "Loading OCR models",
    ocrRendering: "Preparing page",
    ocrRecognizing: "Recognizing page",
    ocrReviewing: "Preparing review",
    cameraPdfCreated: "Photo converted to PDF",
    cameraPdfError: "The photo could not be converted to PDF.",
    manualPdfParsing: "Reading information from the document…",
    manualPdfParsed: "Document information loaded",
    manualPdfParseError: "Document information could not be read",
    manualSave: "Save",
    manualNext: "Next",
    manualAddField: "Add custom field",
    manualFieldName: "Field name",
    manualFieldValue: "Value",
    manualPeriodInvalid: "Enter a valid year and month.",
    manualRecordSaved: "Monthly record saved",
    manualRecordReplaced: "Monthly record replaced",
    manualReplaceConfirm: "A record already exists for {period}. Replace it?",
    manualSaveCanceled: "Saving was canceled.",
    manualNextSaved: "Record saved. Opening the next month.",
    manualPdfRemoved: "The attached PDF will be removed.",
    employeeSectionManual: "Employee",
    customFieldRemove: "Remove field",
  }
};

const FIELD_LABELS = {
  sk: {
    "salary.gross_hruba_mzda":"Hrubá mzda","salary.net_cista_mzda_before_cuts":"Čistá mzda",
    "salary.net_payment_to_account":"Fin. prevod","salary.total_cost_celkova_cena_prace":"Celková cena",
    "components.project_premium":"Proj. prémia","components.bonus":"Bonusy","components.overtime":"Nadčasy",
    "components.christmas_reward":"Vianočná odmena","components.other_reward":"Iná odmena",
    "deductions.mip_shares":"MIP","deductions.canteen_meal_allowance":"Stravné",
    "deductions.dds_employee":"DDS zamestnanec","deductions.dds_employer":"DDS zamestnávateľ",
    "leave.remaining_days":"Zostávajúca dovolenka","leave.entitlement_days":"Nárok dovolenky",
    "leave.used_days":"Čerpaná dovolenka","leave.carried_over_days":"Dovolenka z minulého roku",
    "leave.adjustment_days":"Dodatočné dni","leave.reduced_days":"Krátky zostatok",
    "leave.total_remaining_days":"Celkový zostatok"
  },
  en: {
    "salary.gross_hruba_mzda":"Gross salary","salary.net_cista_mzda_before_cuts":"Net salary",
    "salary.net_payment_to_account":"Bank transfer","salary.total_cost_celkova_cena_prace":"Total labor cost",
    "components.project_premium":"Project premium","components.bonus":"Bonus","components.overtime":"Overtime",
    "components.christmas_reward":"Christmas reward","components.other_reward":"Other reward",
    "deductions.mip_shares":"MIP","deductions.canteen_meal_allowance":"Meal allowance",
    "deductions.dds_employee":"Employee pension","deductions.dds_employer":"Employer pension",
    "leave.remaining_days":"Leave balance","leave.entitlement_days":"Leave entitlement",
    "leave.used_days":"Used leave","leave.carried_over_days":"Carried-over leave",
    "leave.adjustment_days":"Leave adjustment","leave.reduced_days":"Reduced leave",
    "leave.total_remaining_days":"Total leave balance"
  }
};

const monthNames = {
  sk:["Január","Február","Marec","Apríl","Máj","Jún","Júl","August","September","Október","November","December"],
  en:["January","February","March","April","May","June","July","August","September","October","November","December"]
};

const MANUAL_FIELD_SECTIONS = [
  {
    key:"employee",
    i18n:"employeeSectionManual",
    fields:[
      {key:"personnel_number",type:"text"},
      {key:"name",type:"text"}
    ]
  },
  {
    key:"salary",
    i18n:"salarySection",
    fields:[
      {key:"gross_hruba_mzda",labelKey:"salary.gross_hruba_mzda",type:"number",unit:"euro"},
      {key:"net_cista_mzda_before_cuts",labelKey:"salary.net_cista_mzda_before_cuts",type:"number",unit:"euro"},
      {key:"net_payment_to_account",labelKey:"salary.net_payment_to_account",type:"number",unit:"euro"},
      {key:"total_cost_celkova_cena_prace",labelKey:"salary.total_cost_celkova_cena_prace",type:"number",unit:"euro"}
    ]
  },
  {
    key:"components",
    i18n:"componentsSection",
    fields:[
      {key:"project_premium",labelKey:"components.project_premium",type:"number",unit:"euro"},
      {key:"bonus",labelKey:"components.bonus",type:"number",unit:"euro"},
      {key:"overtime",labelKey:"components.overtime",type:"number",unit:"euro"},
      {key:"christmas_reward",labelKey:"components.christmas_reward",type:"number",unit:"euro"},
      {key:"other_reward",labelKey:"components.other_reward",type:"number",unit:"euro"}
    ]
  },
  {
    key:"deductions",
    i18n:"deductionsSection",
    fields:[
      {key:"mip_shares",labelKey:"deductions.mip_shares",type:"number",unit:"euro"},
      {key:"canteen_meal_allowance",labelKey:"deductions.canteen_meal_allowance",type:"number",unit:"euro"},
      {key:"dds_employee",labelKey:"deductions.dds_employee",type:"number",unit:"euro"},
      {key:"dds_employer",labelKey:"deductions.dds_employer",type:"number",unit:"euro"}
    ]
  },
  {
    key:"leave",
    i18n:"leaveSection",
    fields:[
      {key:"remaining_days",labelKey:"leave.remaining_days",type:"number",unit:"days"},
      {key:"entitlement_days",labelKey:"leave.entitlement_days",type:"number",unit:"days"},
      {key:"used_days",labelKey:"leave.used_days",type:"number",unit:"days"},
      {key:"carried_over_days",labelKey:"leave.carried_over_days",type:"number",unit:"days"},
      {key:"adjustment_days",labelKey:"leave.adjustment_days",type:"number",unit:"days"},
      {key:"reduced_days",labelKey:"leave.reduced_days",type:"number",unit:"days"},
      {key:"total_remaining_days",labelKey:"leave.total_remaining_days",type:"number",unit:"days"}
    ]
  }
];

const OCR_FIELD_PATTERNS = {
  "period.year":["obdobie","za obdobie","ročný","period","pay period","salary month"],
  "period.month":["obdobie","za obdobie","mesačná mzda","mesiac","period","pay period","salary month"],
  "employee.personnel_number":["os. číslo","os. cislo","osobné číslo","osobne cislo","osobné č.","osobne c.","personal number","employee number","employee no.","employee id","personnel number","id:"],
  "employee.name":["meno a priezvisko","zamestnanec","employee name","employee"],
  "salary.gross_hruba_mzda":["hrubá mzda","hruba mzda","gross salary","gross pay","gross earnings","brutto salary"],
  "salary.net_cista_mzda_before_cuts":["čistá mzda","cista mzda","net salary","net pay","net income","netto salary"],
  "salary.net_payment_to_account":["mzda na účet","mzda na ucet","finančný prevod","financny prevod","salary to account","salary on account","payment to account","bank transfer","bank account transfer","bank account","wage supplement to account"],
  "salary.total_cost_celkova_cena_prace":["celková cena práce","celkova cena prace","total labor cost","total labour cost","total cost of labor","total employer cost","total cost employer"],
  "components.project_premium":["projektová prémia","projektova premia","proj. prémia","proj. premia","var. odmena","variabilná odmena","project premium","project bonus","variable reward","variable pay"],
  "components.bonus":["bonus","bonusy"],
  "components.overtime":["nadčasy","nadcasy","nadčas","nadcas"],
  "components.christmas_reward":["vianočná odmena","vianocna odmena","christmas bonus","christmas reward","christmas premium"],
  "components.other_reward":["iná odmena","ina odmena","odmena za cestu","odmena za služ. cestu","business trip allowance","travel allowance","other reward"],
  "deductions.mip_shares":["mip","zrážka mip","zrazka mip","mip deduction","mip shares"],
  "deductions.canteen_meal_allowance":["stravné","stravne","stravná jednotka","stravna jednotka","meal allowance","meal allowance contribution","canteen allowance"],
  "deductions.dds_employee":["dds zamestnanec","dds zc","dds employee","employee pension","employee social contribution","employee dds","pension ee"],
  "deductions.dds_employer":["dds zamestnávateľ","dds zamestnavatel","dds zl","dds employer","employer pension","employer social contribution","employer dds","pension er"],
  "leave.remaining_days":["d-zostat","zostatok dovolenky","ostávajúca dovolenka","ostavajuca dovolenka","leave balance","remaining leave","v-balance"],
  "leave.entitlement_days":["d-nárok","d-narok","nárok dovolenky","narok dovolenky","leave entitlement","annual leave entitlement","v-this y"],
  "leave.used_days":["d-čerpaná","d-cerpana","čerpaná dovolenka","cerpana dovolenka","leave taken","used leave","v-spent"],
  "leave.carried_over_days":["d-min.r.","dovolenka z minulého roku","dovolenka z minuleho roku","carried-over leave","leave from previous year","opening leave balance","v-prev.y"],
  "leave.adjustment_days":["d-dodat.","dodatočné dni","dodatocne dni","leave adjustment","additional leave","v-addit."],
  "leave.reduced_days":["d-krátená","d-kratena","krátky zostatok","kratky zostatok","reduced leave","leave reduction","v-short"],
  "leave.total_remaining_days":["celkový zostatok","celkovy zostatok","d-celk","total leave balance","total remaining leave"]
};

const state = {
  language: localStorage.getItem("salary-client-language") === "en" ? "en" : "sk",
  records: [],
  series: [],
  folderHandle: null,
  folderName: DATA_FOLDER_NAME,
  dataFolderAuthorized: false,
  chartTabOrder: loadChartTabOrder(),
  selectedSeries: loadVisibleSeries() || new Set(),
  mode:getStoredChartMode(),
  periodFrom:Number(localStorage.getItem(PERIOD_FROM_KEY))||null,
  periodTo:Number(localStorage.getItem(PERIOD_TO_KEY))||null,
  inflation:{annual:{},provisional:null,fetchedAt:null,status:"idle"},
  inflationView:INFLATION_VIEWS.includes(localStorage.getItem(INFLATION_VIEW_KEY))?localStorage.getItem(INFLATION_VIEW_KEY):"growth",
  manualPdfBlob:null,
  manualPdfName:"",
  manualPdfRemoved:false,
  manualPdfIsNew:false,
  manualPdfProcessing:false,
  manualPdfProcessingText:"",
  manualOcrReviewCandidates:[]
};

function getStoredChartMode(){
  const mode=localStorage.getItem(CHART_MODE_KEY);
  return CHART_MODES.includes(mode)?mode:"trend";
}

function loadChartTabOrder(){
  const defaultOrder=[...CHART_MODES];
  try{
    const stored=JSON.parse(localStorage.getItem(CHART_TAB_ORDER_KEY)||"[]");
    if(!Array.isArray(stored))return defaultOrder;
    const valid=stored.filter((mode,index,all)=>defaultOrder.includes(mode)&&all.indexOf(mode)===index);
    return [...valid,...defaultOrder.filter(mode=>!valid.includes(mode))];
  }catch(error){
    return defaultOrder;
  }
}

function saveChartTabOrder(){
  localStorage.setItem(CHART_TAB_ORDER_KEY,JSON.stringify(state.chartTabOrder));
}

function loadVisibleSeries(){
  try{
    const stored=JSON.parse(localStorage.getItem(CHART_VISIBLE_SERIES_KEY)||"null");
    return Array.isArray(stored)?new Set(stored):null;
  }catch(error){
    return null;
  }
}

function saveVisibleSeries(){
  localStorage.setItem(CHART_VISIBLE_SERIES_KEY,JSON.stringify([...state.selectedSeries]));
}

function setChartMode(mode){
  if(!CHART_MODES.includes(mode))return;
  state.mode=mode;
  localStorage.setItem(CHART_MODE_KEY,mode);
  renderChartTabs();
  renderChart();
}

let chartDraggedMode=null;

function renderChartTabs(){
  const container=document.querySelector(".chart-mode-tabs");
  if(!container)return;
  container.innerHTML="";
  const meta={
    trend:{i18n:"trend"},
    annual:{i18n:"annualAverage"},
    "yearly-sums":{i18n:"yearlySums"},
    inflation:{i18n:"inflationTab"}
  };
  for(const mode of state.chartTabOrder){
    const tabMeta=meta[mode];
    if(!tabMeta)continue;
    const button=document.createElement("button");
    button.type="button";
    button.className=`mode-button${state.mode===mode?" active":""}`;
    button.dataset.mode=mode;
    button.draggable=true;
    button.title=t("rearrangeChartTabs");
    button.setAttribute("aria-selected",state.mode===mode?"true":"false");
    button.setAttribute("role","tab");
    button.textContent=t(tabMeta.i18n);
    button.addEventListener("click",()=>{
      setChartMode(mode);
    });
    button.addEventListener("dragstart",event=>{
      chartDraggedMode=mode;
      button.classList.add("dragging");
      if(event.dataTransfer){
        event.dataTransfer.effectAllowed="move";
        event.dataTransfer.setData("text/plain",mode);
      }
    });
    button.addEventListener("dragover",event=>{
      event.preventDefault();
      if(event.dataTransfer)event.dataTransfer.dropEffect="move";
      button.classList.add("drag-over");
    });
    button.addEventListener("dragleave",()=>{
      button.classList.remove("drag-over");
    });
    button.addEventListener("drop",event=>{
      event.preventDefault();
      const sourceMode=chartDraggedMode||event.dataTransfer?.getData("text/plain");
      button.classList.remove("drag-over");
      if(!sourceMode||sourceMode===mode)return;
      const order=[...state.chartTabOrder];
      const sourceIndex=order.indexOf(sourceMode);
      const targetIndex=order.indexOf(mode);
      if(sourceIndex<0||targetIndex<0)return;
      order.splice(sourceIndex,1);
      order.splice(targetIndex,0,sourceMode);
      state.chartTabOrder=order;
      saveChartTabOrder();
      chartDraggedMode=null;
      renderChartTabs();
    });
    button.addEventListener("dragend",()=>{
      chartDraggedMode=null;
      container.querySelectorAll(".mode-button").forEach(tab=>tab.classList.remove("dragging","drag-over"));
    });
    button.addEventListener("keydown",event=>{
      if(!event.altKey||(event.key!=="ArrowLeft"&&event.key!=="ArrowRight"))return;
      event.preventDefault();
      const order=[...state.chartTabOrder];
      const sourceIndex=order.indexOf(mode);
      const targetIndex=event.key==="ArrowLeft"?sourceIndex-1:sourceIndex+1;
      if(targetIndex<0||targetIndex>=order.length)return;
      order.splice(sourceIndex,1);
      order.splice(targetIndex,0,mode);
      state.chartTabOrder=order;
      saveChartTabOrder();
      renderChartTabs();
      container.querySelector(`[data-mode="${mode}"]`)?.focus();
    });
    container.appendChild(button);
  }
}

let loadingOperationCount=0;
let loadingLockedElements=new Set();
let loadingListenerActive=false;

function preventLoadingInteraction(event){
  if(loadingOperationCount<=0)return;
  event.preventDefault();
  if(typeof event.stopPropagation==="function")event.stopPropagation();
  if(typeof event.stopImmediatePropagation==="function")event.stopImmediatePropagation();
}

function preventLoadingKeyboard(event){
  if(loadingOperationCount<=0)return;
  preventLoadingInteraction(event);
}

function lockLoadingInteraction(){
  if(loadingListenerActive)return;
  loadingListenerActive=true;
  loadingLockedElements=new Set();
  document.body.classList.add("loading-active");
  document.body.style.overflow="hidden";

  const shell=document.querySelector(".app-shell");
  if(shell&&!shell.inert){
    shell.inert=true;
    shell.setAttribute("aria-busy","true");
    loadingLockedElements.add(shell);
  }
  for(const dialog of document.querySelectorAll("dialog")){
    if(!dialog.inert){
      dialog.inert=true;
      loadingLockedElements.add(dialog);
    }
  }

  const capture={capture:true,passive:false};
  document.addEventListener("pointerdown",preventLoadingInteraction,capture);
  document.addEventListener("mousedown",preventLoadingInteraction,capture);
  document.addEventListener("touchstart",preventLoadingInteraction,capture);
  document.addEventListener("touchmove",preventLoadingInteraction,capture);
  document.addEventListener("wheel",preventLoadingInteraction,capture);
  document.addEventListener("contextmenu",preventLoadingInteraction,capture);
  document.addEventListener("click",preventLoadingInteraction,capture);
  document.addEventListener("submit",preventLoadingInteraction,capture);
  document.addEventListener("dragstart",preventLoadingInteraction,capture);
  document.addEventListener("drop",preventLoadingInteraction,capture);
  document.addEventListener("paste",preventLoadingInteraction,capture);
  document.addEventListener("cut",preventLoadingInteraction,capture);
  document.addEventListener("selectstart",preventLoadingInteraction,capture);
  document.addEventListener("keydown",preventLoadingKeyboard,capture);
  document.addEventListener("keyup",preventLoadingKeyboard,capture);
  document.addEventListener("keypress",preventLoadingKeyboard,capture);
}

function unlockLoadingInteraction(){
  if(!loadingListenerActive)return;
  loadingListenerActive=false;
  document.body.classList.remove("loading-active");
  document.body.style.removeProperty("overflow");

  for(const element of loadingLockedElements){
    if(element instanceof HTMLElement){
      element.inert=false;
      element.removeAttribute("inert");
    }
  }
  const shell=document.querySelector(".app-shell");
  if(shell)shell.removeAttribute("aria-busy");
  loadingLockedElements.clear();

  const capture={capture:true,passive:false};
  document.removeEventListener("pointerdown",preventLoadingInteraction,capture);
  document.removeEventListener("mousedown",preventLoadingInteraction,capture);
  document.removeEventListener("touchstart",preventLoadingInteraction,capture);
  document.removeEventListener("touchmove",preventLoadingInteraction,capture);
  document.removeEventListener("wheel",preventLoadingInteraction,capture);
  document.removeEventListener("contextmenu",preventLoadingInteraction,capture);
  document.removeEventListener("click",preventLoadingInteraction,capture);
  document.removeEventListener("submit",preventLoadingInteraction,capture);
  document.removeEventListener("dragstart",preventLoadingInteraction,capture);
  document.removeEventListener("drop",preventLoadingInteraction,capture);
  document.removeEventListener("paste",preventLoadingInteraction,capture);
  document.removeEventListener("cut",preventLoadingInteraction,capture);
  document.removeEventListener("selectstart",preventLoadingInteraction,capture);
  document.removeEventListener("keydown",preventLoadingKeyboard,capture);
  document.removeEventListener("keyup",preventLoadingKeyboard,capture);
  document.removeEventListener("keypress",preventLoadingKeyboard,capture);
}
window.__fizUnlockLoading=unlockLoadingInteraction;

function setLoadingProgress(completed,total,ariaLabel=t("importProgress")){
  const wrap=document.getElementById("loadingProgressWrap");
  const bar=document.getElementById("loadingProgressBar");
  const text=document.getElementById("loadingPercent");
  const track=document.querySelector(".loading-progress-track");
  if(!wrap||!bar||!text)return;
  if(track)track.setAttribute("aria-label",ariaLabel);
  const safeTotal=Math.max(1,Number(total)||1);
  const safeCompleted=Math.max(0,Math.min(safeTotal,Number(completed)||0));
  const percent=Math.round(safeCompleted/safeTotal*100);
  wrap.hidden=false;
  bar.style.width=`${percent}%`;
  text.textContent=`${percent}%`;
  if(track)track.setAttribute("aria-valuenow",String(percent));
}

function clearLoadingProgress(){
  const wrap=document.getElementById("loadingProgressWrap");
  const bar=document.getElementById("loadingProgressBar");
  const text=document.getElementById("loadingPercent");
  if(wrap)wrap.hidden=true;
  if(bar)bar.style.width="0";
  if(text)text.textContent="0%";
}

function applySidebarCollapsedState(){
  const shell=document.querySelector(".app-shell");
  const button=document.getElementById("sidebarToggleButton");
  if(!shell||!button)return;
  const collapsed=localStorage.getItem(SIDEBAR_COLLAPSED_KEY)==="true";
  shell.classList.toggle("sidebar-collapsed",collapsed);
  button.setAttribute("aria-expanded",collapsed?"false":"true");
  button.setAttribute("aria-label",collapsed?t("expandSidebar"):t("collapseSidebar"));
  button.title=collapsed?t("expandSidebar"):t("collapseSidebar");
}

function toggleSidebar(){
  const shell=document.querySelector(".app-shell");
  const button=document.getElementById("sidebarToggleButton");
  if(!shell||!button)return;
  const collapsed=!shell.classList.contains("sidebar-collapsed");
  localStorage.setItem(SIDEBAR_COLLAPSED_KEY,collapsed?"true":"false");
  applySidebarCollapsedState();
}

function showLoading(text){
  loadingOperationCount+=1;
  const overlay=document.getElementById("loadingOverlay");
  const loadingText=document.getElementById("loadingText");
  if(loadingText)loadingText.textContent=text||t("loading");
  if(overlay)overlay.hidden=false;
  lockLoadingInteraction();
  if(overlay){
    overlay.setAttribute("aria-busy","true");
    try{overlay.focus({preventScroll:true});}catch(error){/* no-op */}
  }
  document.body.setAttribute("aria-busy","true");
}

function hideLoading(){
  loadingOperationCount=Math.max(0,loadingOperationCount-1);
  if(loadingOperationCount===0){
    if(window.__fizStartupWatchdog){
      clearTimeout(window.__fizStartupWatchdog);
      window.__fizStartupWatchdog=null;
    }
    const overlay=document.getElementById("loadingOverlay");
    clearLoadingProgress();
    unlockLoadingInteraction();
    if(overlay)overlay.removeAttribute("aria-busy");
    if(overlay)overlay.hidden=true;
    document.body.removeAttribute("aria-busy");
  }
}
window.__fizHideLoading=hideLoading;

async function withLoading(text,operation){
  showLoading(text);
  try{
    await new Promise(resolve=>requestAnimationFrame(()=>resolve()));
    return await operation();
  }finally{
    hideLoading();
  }
}

function t(key){ return I18N[state.language][key] || I18N.sk[key] || key; }
function fieldLabel(key){ return FIELD_LABELS[state.language][key] || key.split(".").pop(); }
function euro(value){ return typeof value === "number" && Number.isFinite(value) ? new Intl.NumberFormat(state.language==="en"?"en-IE":"sk-SK",{style:"currency",currency:"EUR",maximumFractionDigits:2}).format(value) : "-"; }
function days(value){ return typeof value==="number" && Number.isFinite(value) ? `${new Intl.NumberFormat(state.language==="en"?"en-IE":"sk-SK",{maximumFractionDigits:2}).format(value)} d` : "-"; }
function percent(value,digits=1){ return typeof value==="number"&&Number.isFinite(value) ? `${new Intl.NumberFormat(state.language==="en"?"en-IE":"sk-SK",{minimumFractionDigits:digits,maximumFractionDigits:digits,signDisplay:"exceptZero"}).format(value)} %` : "-"; }
function escapeHtml(value){ return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"); }
function getValue(record,key){ let value=record; for(const part of key.split(".")){ if(value==null || !(part in value)) return null; value=value[part]; } return typeof value==="number"&&Number.isFinite(value)?value:null; }
function sortRecords(records){ return [...records].sort((a,b)=>(a.period?.year||0)-(b.period?.year||0)||(a.period?.month||0)-(b.period?.month||0)); }
function monthLabel(record){ const m=record.period?.month||0; const y=record.period?.year||""; return `${monthNames[state.language][m-1]||""} ${y}`.trim(); }

function openDb(){
  return new Promise((resolve,reject)=>{
    if(typeof indexedDB==="undefined"){
      reject(new Error("IndexedDB is unavailable"));
      return;
    }
    let settled=false;
    let request;
    const timeout=setTimeout(()=>{
      if(settled)return;
      settled=true;
      reject(new Error("IndexedDB startup timed out"));
    },5000);
    try{
      request=indexedDB.open(DB_NAME,2);
    }catch(error){
      clearTimeout(timeout);
      settled=true;
      reject(error);
      return;
    }
    request.onupgradeneeded=()=>{
      const db=request.result;
      if(!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE,{keyPath:"id"});
      if(!db.objectStoreNames.contains(SETTINGS_STORE)) db.createObjectStore(SETTINGS_STORE,{keyPath:"key"});
    };
    request.onsuccess=()=>{
      clearTimeout(timeout);
      if(settled){
        request.result?.close();
        return;
      }
      settled=true;
      const db=request.result;
      db.onversionchange=()=>db.close();
      resolve(db);
    };
    request.onerror=()=>{
      clearTimeout(timeout);
      if(settled)return;
      settled=true;
      reject(request.error||new Error("IndexedDB open failed"));
    };
    request.onblocked=()=>{
      clearTimeout(timeout);
      if(settled)return;
      settled=true;
      reject(new Error("IndexedDB is blocked by another tab"));
    };
  });
}
const fallbackPayslips=new Map();
let fallbackPayslipsLoaded=false;

function readFallbackJson(key,fallback){
  try{
    const value=localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  }catch(error){
    return fallback;
  }
}

function writeFallbackJson(key,value){
  try{
    localStorage.setItem(key,JSON.stringify(value));
  }catch(error){
    console.warn("Browser storage fallback could not persist value",error);
  }
}

function readFallbackPayslips(){
  if(!fallbackPayslipsLoaded){
    fallbackPayslipsLoaded=true;
    const records=readFallbackJson(FALLBACK_PAYSLIPS_KEY,[]);
    if(Array.isArray(records)){
      for(const record of records){
        const key=periodKey(record);
        if(key)fallbackPayslips.set(key,record);
      }
    }
  }
  return [...fallbackPayslips.values()].sort((a,b)=>periodKey(a).localeCompare(periodKey(b)));
}

function writeFallbackPayslip(record){
  const key=periodKey(record)||record.id;
  if(!key)return;
  const copy=JSON.parse(JSON.stringify(record,(property,value)=>property==="pdfBlob"||property==="folderPdfAvailable"?undefined:value));
  copy.id=key;
  fallbackPayslips.set(key,copy);
  writeFallbackJson(FALLBACK_PAYSLIPS_KEY,[...fallbackPayslips.values()]);
}

function clearFallbackPayslips(){
  fallbackPayslips.clear();
  writeFallbackJson(FALLBACK_PAYSLIPS_KEY,[]);
}

function replaceFallbackPayslips(records){
  fallbackPayslipsLoaded=true;
  fallbackPayslips.clear();
  for(const record of records||[]){
    const key=periodKey(record)||record.id;
    if(!key)continue;
    const copy=JSON.parse(JSON.stringify(record,(property,value)=>property==="pdfBlob"||property==="folderPdfAvailable"?undefined:value));
    copy.id=key;
    fallbackPayslips.set(key,copy);
  }
  writeFallbackJson(FALLBACK_PAYSLIPS_KEY,[...fallbackPayslips.values()]);
}

async function dbGetAll(){
  try{
    const db=await openDb();
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction(DB_STORE,"readonly"); const req=tx.objectStore(DB_STORE).getAll();
      req.onsuccess=()=>resolve(req.result||[]);
      req.onerror=()=>reject(req.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB read aborted"));
    });
  }catch(error){
    console.warn("IndexedDB unavailable; using localStorage fallback",error);
    return readFallbackPayslips();
  }
}
async function dbPut(record){
  try{
    const db=await openDb();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(DB_STORE,"readwrite"); tx.objectStore(DB_STORE).put(record);
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB write aborted"));
    });
  }catch(error){
    writeFallbackPayslip(record);
  }
}
async function dbClear(){
  try{
    const db=await openDb();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(DB_STORE,"readwrite"); tx.objectStore(DB_STORE).clear();
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB clear aborted"));
    });
  }catch(error){
    clearFallbackPayslips();
  }
}

async function dbReplaceAll(records){
  try{
    const db=await openDb();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(DB_STORE,"readwrite");
      const store=tx.objectStore(DB_STORE);
      store.clear();
      for(const record of records||[])store.put(record);
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB replacement aborted"));
    });
  }catch(error){
    console.warn("IndexedDB unavailable; replacing localStorage fallback",error);
    replaceFallbackPayslips(records);
  }
}
async function dbGetSetting(key){
  try{
    const db=await openDb();
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction(SETTINGS_STORE,"readonly");
      const req=tx.objectStore(SETTINGS_STORE).get(key);
      req.onsuccess=()=>resolve(req.result?.value ?? null);
      req.onerror=()=>reject(req.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB setting read aborted"));
    });
  }catch(error){
    const settings=readFallbackJson(FALLBACK_SETTINGS_KEY,{});
    return settings[key]??null;
  }
}
async function dbPutSetting(key,value){
  try{
    const db=await openDb();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(SETTINGS_STORE,"readwrite");
      tx.objectStore(SETTINGS_STORE).put({key,value});
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error("IndexedDB setting write aborted"));
    });
  }catch(error){
    const settings=readFallbackJson(FALLBACK_SETTINGS_KEY,{});
    if(key===FOLDER_SETTING_KEY){
      settings[key]={name:value?.name||DATA_FOLDER_NAME};
    }else{
      settings[key]=value;
    }
    writeFallbackJson(FALLBACK_SETTINGS_KEY,settings);
  }
}
function recordId(record){
  const p=record.period||{};
  const year=Number(p.year);
  const month=Number(p.month);
  if(!Number.isInteger(year)||year<1990||year>2100||!Number.isInteger(month)||month<1||month>12)return null;
  return `${year}-${String(month).padStart(2,"0")}`;
}

function periodKey(record){
  return recordId(record);
}

function hasPayslipDocumentType(record){
  if(!record||typeof record!=="object")return false;
  if(record.document_type==="other_document")return false;
  if(record.pdf_layout==="unknown")return false;
  const layout=record.pdf_layout;
  if(["historical","old","new","new-en","new-siemens"].includes(layout))return true;
  if(record.document_type==="monthly_payslip")return true;
  if(record.period?.year && record.period?.month){
    const salary=record.salary||{};
    return Object.values(salary).some(value=>typeof value==="number"&&Number.isFinite(value));
  }
  return false;
}

function isValidMonthlyRecord(record){
  if(!periodKey(record))return false;
  return hasPayslipDocumentType(record);
}

function recordQualityScore(record){
  if(!isValidMonthlyRecord(record))return -1;
  let score=0;
  if(record.document_type==="monthly_payslip")score+=100;
  if(["old","new","new-en","new-siemens"].includes(record.pdf_layout))score+=40;
  if(record.pdf_layout==="historical")score+=30;
  if(record.pdfBlob instanceof Blob)score+=20;
  const recordSalary=record.salary||{};
  for(const value of Object.values(recordSalary))if(typeof value==="number"&&Number.isFinite(value))score+=3;
  for(const value of Object.values(record.components||{}))if(typeof value==="number"&&Number.isFinite(value))score+=2;
  for(const value of Object.values(record.deductions||{}))if(typeof value==="number"&&Number.isFinite(value))score+=2;
  for(const value of Object.values(record.leave||{}))if(typeof value==="number"&&Number.isFinite(value))score+=2;
  if(record.source_pdf)score+=1;
  return score;
}

async function normalizeCacheRecords(records){
  const byPeriod=new Map();
  for(const record of records||[]){
    if(!isValidMonthlyRecord(record))continue;
    const key=periodKey(record);
    record.id=key;
    const current=byPeriod.get(key);
    if(!current||recordQualityScore(record)>recordQualityScore(current))byPeriod.set(key,record);
  }
  return [...byPeriod.values()].sort((a,b)=>periodKey(a).localeCompare(periodKey(b)));
}

async function pruneCacheRecords(){
  const records=await dbGetAll();
  const normalized=await normalizeCacheRecords(records);
  const originalIds=new Set(records.map(record=>record.id));
  const normalizedIds=new Set(normalized.map(record=>record.id));
  const changed=records.length!==normalized.length||[...originalIds].some(id=>!normalizedIds.has(id));
  if(changed){
    await dbReplaceAll(normalized);
  }
  return normalized;
}

function toPortableRecord(record){
  const copy={...record};
  delete copy.pdfBlob;
  delete copy.folderPdfAvailable;
  delete copy.id;
  return copy;
}

async function ensureFolderPermission(requestPermission=false){
  if(!state.folderHandle) return false;
  if(typeof state.folderHandle.queryPermission!=="function") return true;
  let permission=await state.folderHandle.queryPermission({mode:"readwrite"});
  if(permission==="granted") return true;
  if(requestPermission && typeof state.folderHandle.requestPermission==="function"){
    permission=await state.folderHandle.requestPermission({mode:"readwrite"});
  }
  return permission==="granted";
}

async function updateDataFolderButton(){
  const button=document.getElementById("selectDataFolderButton");
  if(!button)return;
  if(typeof window.showDirectoryPicker!=="function"){
    button.hidden=true;
    return;
  }
  if(!state.folderHandle){
    state.dataFolderAuthorized=false;
    button.hidden=false;
    return;
  }
  let authorized=true;
  if(typeof state.folderHandle.queryPermission==="function"){
    try{
      authorized=(await state.folderHandle.queryPermission({mode:"readwrite"}))==="granted";
    }catch(error){
      authorized=false;
    }
  }
  state.dataFolderAuthorized=authorized;
  button.hidden=authorized;
}

async function getFolderDirectory(name,create=true){
  return state.folderHandle.getDirectoryHandle(name,{create});
}

async function writeHandle(handle,contents){
  const writable=await handle.createWritable();
  await writable.write(contents);
  await writable.close();
}

async function writeJsonHandle(directoryHandle,fileName,value){
  const fileHandle=await directoryHandle.getFileHandle(fileName,{create:true});
  await writeHandle(fileHandle,JSON.stringify(value,null,2));
}

async function updateFolderManifest(records){
  if(!await ensureFolderPermission()) return;
  const periods=[...new Set(records.map(periodKey).filter(Boolean))].sort();
  await writeJsonHandle(
    state.folderHandle,
    "manifest.json",
    {
      version:1,
      application:"Salary-Dashboard",
      updated_at:new Date().toISOString(),
      periods
    }
  );
}

async function syncRecordToFolder(record,{persistCache=true,updateManifest=true}={}){
  if(!await ensureFolderPermission()) throw new Error(t("folderPermissionRequired"));
  const recordsDirectory=await getFolderDirectory("records",true);
  const pdfDirectory=await getFolderDirectory("pdfs",true);
  const key=periodKey(record);

  await writeJsonHandle(recordsDirectory,`${key}.json`,toPortableRecord(record));

  let pdfAvailable=false;
  if(record.pdfBlob instanceof Blob){
    if(record.pdfBlob.size===0)throw new Error(`${key}.pdf is empty`);
    const pdfHandle=await pdfDirectory.getFileHandle(`${key}.pdf`,{create:true});
    await writeHandle(pdfHandle,record.pdfBlob);
    pdfAvailable=true;
  }else{
    try{
      await pdfDirectory.getFileHandle(`${key}.pdf`);
      pdfAvailable=true;
    }catch(error){
      if(error?.name!=="NotFoundError") throw error;
    }
  }

  record.folderPdfAvailable=pdfAvailable;
  if(persistCache){
    const cachedRecord={...record};
    if(pdfAvailable)delete cachedRecord.pdfBlob;
    await dbPut(cachedRecord);
  }
  if(updateManifest)await updateFolderManifest(await dbGetAll());
  const jsonHandle=await recordsDirectory.getFileHandle(`${key}.json`);
  const jsonFile=await jsonHandle.getFile();
  if(jsonFile.size===0) throw new Error(`${key}.json is empty`);
  return record;
}

async function syncCacheToFolder(){
  if(!state.folderHandle) return 0;
  if(!await ensureFolderPermission()) throw new Error(t("folderPermissionRequired"));
  const records=await dbGetAll();
  const syncTotalSteps=records.length+1;
  setLoadingProgress(0,syncTotalSteps,t("loadingProgress"));
  for(let index=0;index<records.length;index++){
    await syncRecordToFolder(records[index],{persistCache:false,updateManifest:false});
    setLoadingProgress(index+1,syncTotalSteps,t("loadingProgress"));
  }
  const cachedRecords=records.map(record=>{
    const copy={...record};
    if(record.folderPdfAvailable)delete copy.pdfBlob;
    return copy;
  });
  await dbReplaceAll(cachedRecords);
  await updateFolderManifest(records);
  setLoadingProgress(syncTotalSteps,syncTotalSteps,t("loadingProgress"));
  return records.length;
}

async function syncFolderToCache(){
  setLoadingProgress(0,1,t("loadingProgress"));
  if(!state.folderHandle){
    await dbClear();
    await refreshData();
    setLoadingProgress(1,1,t("loadingProgress"));
    return 0;
  }
  if(!await ensureFolderPermission(true)){
    await dbClear();
    await refreshData();
    state.dataFolderAuthorized=false;
    await updateDataFolderButton();
    setLoadingProgress(1,1,t("loadingProgress"));
    return 0;
  }
  let recordsDirectory;
  let pdfDirectory;
  try{
    recordsDirectory=await getFolderDirectory("records",false);
  }catch(error){
    if(error?.name==="NotFoundError"){
      await dbClear();
      await refreshData();
      setLoadingProgress(1,1,t("loadingProgress"));
      return 0;
    }
    await dbClear();
    await refreshData();
    throw error;
  }
  try{
    pdfDirectory=await getFolderDirectory("pdfs",false);
  }catch(error){
    if(error?.name==="NotFoundError")pdfDirectory=null;
    else{
      await dbClear();
      await refreshData();
      throw error;
    }
  }
  const pdfNames=new Set();
  if(pdfDirectory){
    for await(const [name,handle] of pdfDirectory.entries()){
      if(handle.kind==="file"&&name.toLowerCase().endsWith(".pdf"))pdfNames.add(name);
    }
  }

  const records=[];
  const jsonEntries=[];
  for await(const [name,handle] of recordsDirectory.entries()){
    if(handle.kind==="file"&&name.toLowerCase().endsWith(".json"))jsonEntries.push([name,handle]);
  }
  const syncTotalSteps=jsonEntries.length+1;
  setLoadingProgress(0,syncTotalSteps,t("loadingProgress"));
  let nextIndex=0;
  let completed=0;
  async function readNextJson(){
    while(nextIndex<jsonEntries.length){
      const index=nextIndex++;
      const [,handle]=jsonEntries[index];
      let record=null;
      try{
        const file=await handle.getFile();
        record=JSON.parse(await file.text());
      }catch(error){
        record=null;
      }
      if(record&&isValidMonthlyRecord(record)){
        record.id=periodKey(record);
        if(record.salary&&typeof record.salary==="object"){
          for(const key of ["gross_hruba_mzda","net_cista_mzda_before_cuts","net_payment_to_account","total_cost_celkova_cena_prace"]){
            if(typeof record.salary[key]!=="number"||!Number.isFinite(record.salary[key])){
              record.salary[key]=null;
            }
          }
        }
        record.folderPdfAvailable=pdfNames.has(`${periodKey(record)}.pdf`);
        records.push(record);
      }
      completed++;
      setLoadingProgress(completed,syncTotalSteps,t("loadingProgress"));
    }
  }
  const workers=Array.from({length:Math.min(8,jsonEntries.length)},()=>readNextJson());
  await Promise.all(workers);

  const normalized=await normalizeCacheRecords(records);
  await dbReplaceAll(normalized);
  setLoadingProgress(syncTotalSteps,syncTotalSteps,t("loadingProgress"));
  return normalized.length;
}

async function selectDataFolder(){
  if(!state.folderHandle){
    const saved=await dbGetSetting(FOLDER_SETTING_KEY);
    if(saved?.handle) state.folderHandle=saved.handle;
  }

  if(state.folderHandle){
    state.folderName=DATA_FOLDER_NAME;
    if(!await ensureFolderPermission(true)){
      state.dataFolderAuthorized=false;
      await updateDataFolderButton();
      showStatus(t("folderPermissionRequired"),"error");
      return;
    }
    state.dataFolderAuthorized=true;
    await requestPersistentStorage();
    try{
      const count=await syncFolderToCache();
      await refreshData();
      showStatus(count ? `${t("folderSynced")}: ${count}` : t("folderEmpty"),"success");
    }catch(error){
      console.warn(error);
      showStatus(`${t("folderPermissionRequired")}: ${error?.message||error}`,"error");
    }
    return;
  }

  if(typeof window.showDirectoryPicker!=="function"){
    showStatus(t("folderUnsupported"),"error");
    return;
  }
  let handle;
  try{
    handle=await window.showDirectoryPicker({
      id:DATA_FOLDER_PICKER_ID,
      mode:"readwrite"
    });
  }catch(error){
    if(error?.name==="AbortError"){
      showStatus(t("folderSelectionCanceled"),"success");
      return;
    }
    if(error?.name==="SecurityError"){
      showStatus(t("folderSecurityError"),"error");
      return;
    }
    if(location.protocol==="file:" && navigator.userAgent.includes("Chrome") && !navigator.userAgent.includes("Edg/")){
      showStatus(t("folderHttpRequired"),"error");
      return;
    }
    showStatus(`${t("folderWriteError")}: ${error?.message||error}`,"error");
    return;
  }

  state.folderHandle=handle;
  state.folderName=DATA_FOLDER_NAME;
  if(!await ensureFolderPermission(true)){
    state.dataFolderAuthorized=false;
    await updateDataFolderButton();
    showStatus(t("folderPermissionRequired"),"error");
    return;
  }
  state.dataFolderAuthorized=true;
  await requestPersistentStorage();

  await dbPutSetting(FOLDER_SETTING_KEY,{handle,name:state.folderName});
  await getFolderDirectory("records",true);
  await getFolderDirectory("pdfs",true);

  try{
    const count=await syncFolderToCache();
    await refreshData();
    showStatus(count ? `${t("folderChosen")}: ${state.folderName}` : `${t("folderEmpty")}: ${state.folderName}`,"success");
  }catch(error){
    console.warn(error);
    showStatus(`${t("folderChosen")}: ${error?.message||error}`,"error");
  }
}

async function syncSelectedFolder(){
  if(!state.folderHandle){
    await dbClear();
    await refreshData();
    setLoadingProgress(1,1,t("loadingProgress"));
    showStatus(t("folderEmpty"),"success");
    return;
  }
  try{
    const count=await syncFolderToCache();
    await refreshData();
    showStatus(count ? `${t("folderSynced")}: ${count}` : t("folderEmpty"),"success");
  }catch(error){
    console.warn(error);
    showStatus(`${t("folderSynced")}: ${error?.message||error}`,"error");
  }
}

async function initializeDataFolder(){
  const saved=await dbGetSetting(FOLDER_SETTING_KEY);
  if(!saved?.handle){
    await updateDataFolderButton();
    return;
  }
  state.folderHandle=saved.handle;
  state.folderName=DATA_FOLDER_NAME;
  if(!await ensureFolderPermission(false)){
    state.dataFolderAuthorized=false;
    await updateDataFolderButton();
    showStatus(t("folderPermissionRequired"),"error");
    return;
  }
  state.dataFolderAuthorized=true;
  await updateDataFolderButton();
}

function flattenNumeric(record){
  const out={};
  function visit(value,prefix){
    if(typeof value==="number"&&Number.isFinite(value)) out[prefix]=value;
    else if(value&&typeof value==="object"&&!Array.isArray(value)){ for(const [k,v] of Object.entries(value)) visit(v,prefix?`${prefix}.${k}`:k); }
  }
  visit(record,""); return out;
}
function fieldGroupKey(key){
  if(key.startsWith("salary.")) return "salary";
  if(key.startsWith("components.")) return "components";
  if(key.startsWith("deductions.")) return "deductions";
  if(key.startsWith("leave.")) return "leave";
  return "additional";
}
function fieldGroup(key){
  const group=key.includes(".")?fieldGroupKey(key):key;
  const labels={
    sk:{salary:"Mzdy",components:"Zložky",deductions:"Odpočty",leave:"Dovolenka",additional:"Ďalšie údaje"},
    en:{salary:"Salaries",components:"Components",deductions:"Deductions",leave:"Leave",additional:"Additional data"}
  };
  return labels[state.language][group]||group;
}
function buildSeries(records){
  const preferred=[
    "salary.total_cost_celkova_cena_prace","salary.gross_hruba_mzda","salary.net_payment_to_account","salary.net_cista_mzda_before_cuts",
    "components.project_premium","components.bonus","components.overtime","components.christmas_reward","components.other_reward",
    "deductions.mip_shares","deductions.canteen_meal_allowance","deductions.dds_employee","deductions.dds_employer",
    "leave.remaining_days","leave.entitlement_days","leave.used_days","leave.carried_over_days","leave.adjustment_days","leave.reduced_days","leave.total_remaining_days"
  ];
  const discovered=new Set();
  for(const record of records){
    for(const k of Object.keys(flattenNumeric(record))){
      if(k.startsWith("salary.")||k.startsWith("components.")||k.startsWith("deductions.")||k.startsWith("leave."))discovered.add(k);
    }
  }
  return [...new Set([...preferred,...discovered])].filter(k=>discovered.has(k)).map((key,i)=>({
    key,
    label:fieldLabel(key),
    group:fieldGroupKey(key),
    color:colors[i%colors.length]
  }));
}

function parseDecimal(value){
  let cleaned=String(value).replace(/\u00a0/g,"").replace(/\s/g,"").replace(/[+−-]/g,"");
  const lastComma=cleaned.lastIndexOf(","),lastDot=cleaned.lastIndexOf(".");
  if(lastComma>=0&&lastDot>=0){
    cleaned=lastComma>lastDot?cleaned.replace(/\./g,"").replace(",","."):cleaned.replace(/,/g,"");
  }else if(lastComma>=0){
    const commaParts=cleaned.split(",");
    const right=commaParts.at(-1)||"";
    cleaned=right.length===3&&commaParts.length===2?cleaned.replace(/,/g,""):commaParts.join(".");
  }else if(lastDot>=0){
    const dotParts=cleaned.split(".");
    const right=dotParts.at(-1)||"";
    if(dotParts.length>2||right.length===3&&dotParts.length===2)cleaned=dotParts.join("");
  }
  const number=Number(cleaned);
  return Number.isFinite(number)?Math.round(number*100)/100:null;
}
function decimalValues(text){
  return text.match(/[+-]?\d{1,3}(?:,\d{3})+\.\d{1,4}|[+-]?\d{1,3}(?:[. ]\d{3})*,\d{1,4}|[+-]?\d+,\d{1,4}|[+-]?\d+\.\d{1,4}|[+-]?\d+(?![A-Za-z])/g)||[];
}
function labeledValue(text,labelPattern,takeLast=false){
  for(const line of text.split(/\r?\n/)){
    const match=new RegExp(labelPattern,"i").exec(line);
    if(!match) continue;
    const values=decimalValues(line.slice(match.index+match[0].length));
    if(!values.length) continue;
    const valueText=takeLast?values.at(-1):values[0];
    let value=parseDecimal(valueText);
    if(value!==null && (valueText.includes("-")||new RegExp(`${valueText.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s*-`).test(line))) value=-Math.abs(value);
    return value;
  }
  return null;
}
function crossLineLabeledValue(text,labelPattern,takeLast=false){
  const match=new RegExp(labelPattern,"i").exec(text);
  if(!match)return null;
  const tail=text.slice(match.index+match[0].length,match.index+match[0].length+400);
  const values=decimalValues(tail);
  if(!values.length)return null;
  const valueText=takeLast?values.at(-1):values[0];
  let value=parseDecimal(valueText);
  if(value!==null&&(valueText.includes("-")||new RegExp(`${valueText.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s*-`).test(tail)))value=-Math.abs(value);
  return value;
}
function componentValue(text,labelPattern){
  let total=0,found=false;
  for(const line of text.split(/\r?\n/)){
    const match=new RegExp(labelPattern,"i").exec(line);
    if(!match) continue;
    const values=decimalValues(line.slice(match.index+match[0].length));
    if(!values.length) continue;
    const value=parseDecimal(values[0]);
    if(value!==null){total+=value;found=true;}
  }
  return found?Math.round(total*100)/100:null;
}

const monthMap={
  januar:1,january:1,
  februar:2,february:2,
  marec:3,march:3,
  april:4,
  maj:5,may:5,
  jun:6,june:6,
  jul:7,july:7,
  august:8,
  september:9,
  oktober:10,october:10,
  november:11,
  december:12
};
function normalizeWord(value){ return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(); }
function periodFromText(text,fileName){
  let year=null,month=null;
  const filenamePatterns=[
    /(20\d{2})[_-]?(0[1-9]|1[0-2])/,
    /(0[1-9]|1[0-2])[_-](20\d{2})/,
    /(20\d{2})[_ ](0[1-9]|1[0-2])/,
  ];
  for(const pattern of filenamePatterns){
    const match=(fileName||"").match(pattern);
    if(!match)continue;
    if(match[1]?.startsWith("20")){
      year=Number(match[1]);month=Number(match[2]);
    }else{
      month=Number(match[1]);year=Number(match[2]);
    }
    break;
  }
  const monthMatch=text.match(/\b(január|február|marec|apríl|máj|jún|júl|august|september|október|november|december|january|february|march|april|may|june|july|october)\s*[,-]?\s*(20\d{2})\b/i);
  if(monthMatch){month=monthMap[normalizeWord(monthMatch[1])]||month;year=Number(monthMatch[2]);}
  const periodMatch=text.match(/\b(obdobie|za obdobie|mesačná mzda|period|pay period|for period|salary month)\s*[:\-]?\s*(0?[1-9]|1[0-2])[./ -]+(20\d{2})\b/i);
  if(periodMatch){month=Number(periodMatch[2]);year=Number(periodMatch[3]);}
  const englishPeriodMatch=text.match(/\b(?:period|pay period|for period|salary month)\s*[:\-]?\s*(20\d{2})[./ -]+(0?[1-9]|1[0-2])\b/i);
  if(englishPeriodMatch){year=Number(englishPeriodMatch[1]);month=Number(englishPeriodMatch[2]);}
  return {year,month,month_name:month?monthNames.sk[month-1]:null};
}
function classifyLayout(text){
  const normalized=normalizeWord(text).replace(/\s+/g," ");
  if(normalized.includes("vyplata za obdobie")) return "old";
  const englishCurrentMarkers=[
    "gross salary","gross pay","brutto salary","net salary","net pay","netto salary",
    "total labor cost","total labour cost","total cost employer","total employer cost",
    "salary to account","salary on account","payment to account","bank account transfer",
    "bank transfer","employee pension","pension ee"
  ].filter(marker=>normalized.includes(marker)).length;
  if(englishCurrentMarkers>=2) return "new-en";
  if(normalized.includes("siemens healthcare")&&(
    normalized.includes("druh pp")||normalized.includes("d-zostat")||normalized.includes("celkova cena prace")
  )) return "new-siemens";
  if(normalized.includes("doplatok mzdy")||normalized.includes("cista mzda")||normalized.includes("celkova cena prace")) return "new";
  return "unknown";
}
function extractLeave(text,layout){
  const leave={remaining_days:null,entitlement_days:null,used_days:null,carried_over_days:null,adjustment_days:null,reduced_days:null,total_remaining_days:null};
  if(layout==="new-en"){
    leave.remaining_days=labeledValue(text,"V-balance\\s*:|Leave\\s+balance|Remaining\\s+leave(?:\\s+balance)?|Leave\\s+remaining");
    leave.entitlement_days=labeledValue(text,"V-this\\s+y\\s*:|Leave\\s+entitlement|Annual\\s+leave\\s+entitlement");
    leave.used_days=labeledValue(text,"V-spent\\s*:|Leave\\s+taken|Used\\s+leave");
    leave.carried_over_days=labeledValue(text,"V-prev\\.\\s*y\\s*:|Carried[ -]over\\s+leave|Leave\\s+from\\s+(?:previous|last)\\s+year|Opening\\s+leave\\s+balance");
    leave.adjustment_days=labeledValue(text,"V-addit\\s*\\.:|Leave\\s+adjustment|Additional\\s+leave");
    leave.reduced_days=labeledValue(text,"V-short\\s*:|Reduced\\s+leave|Leave\\s+reduction");
    leave.total_remaining_days=labeledValue(text,"Total\\s+(?:remaining\\s+)?leave(?:\\s+balance)?")??leave.remaining_days;
    return leave;
  }
  if(layout==="new"||layout==="new-siemens"){
    leave.remaining_days=labeledValue(text,"D-zostat.");
    leave.entitlement_days=labeledValue(text,"D-nárok|D-narok");
    leave.used_days=labeledValue(text,"D-čerpaná|D-cerpana");
    leave.carried_over_days=labeledValue(text,"D-min\\.r.");
    leave.adjustment_days=labeledValue(text,"D-dodat.");
    leave.reduced_days=labeledValue(text,"D-krátená|D-kratena");
    leave.total_remaining_days=leave.remaining_days;
    return leave;
  }
  for(const line of text.split(/\r?\n/)){
    const normalized=normalizeWord(line);
    let match;
    if((match=/dovolenka\s*cerp\.\s*bezny\s*mes\.?\s*:?\s*([0-9]+(?:,[0-9]+)?)/.exec(normalized))) leave.used_days=parseDecimal(match[1]);
    if((match=/akt\.\s*zost\.\s*minul\.rok\s*:?\s*([0-9]+(?:,[0-9]+)?)/.exec(normalized))) leave.carried_over_days=parseDecimal(match[1]);
    if((match=/narok\s*\/\s*akt\.\s*zost\.\s*bezny\s*rok\s*:?\s*([0-9]+(?:,[0-9]+)?)/.exec(normalized))) leave.entitlement_days=parseDecimal(match[1]);
    if((match=/disp\.\s*\/\s*celk\.\s*zost\.\s*dovolenky\s*:\s*([0-9]+(?:,[0-9]+)?)[^0-9]*([0-9]+(?:,[0-9]+)?)/.exec(normalized))){
      leave.remaining_days=parseDecimal(match[1]);leave.total_remaining_days=parseDecimal(match[2]);
    }
  }
  return leave;
}
function extractSalary(text,layout){
  if(layout==="old") return {
    gross_hruba_mzda:labeledValue(text,"Hrubá mzda|HRUBA MZDA") ?? crossLineLabeledValue(text,"Hrubá mzda|HRUBA MZDA"),
    net_cista_mzda_before_cuts:labeledValue(text,"Č\\s*ist[aá]\\s+mzda|C\\s*ist[aá]\\s+mzda|CISTA MZDA",true) ?? crossLineLabeledValue(text,"Č\\s*ist[aá]\\s+mzda|C\\s*ist[aá]\\s+mzda|CISTA MZDA",true),
    net_payment_to_account:labeledValue(text,"Finančný prevod",true) ?? crossLineLabeledValue(text,"Finančný prevod|Financny prevod",true),
    total_cost_celkova_cena_prace:labeledValue(text,"Celková\\s+cena\\s+práce\\s*:") ?? crossLineLabeledValue(text,"CELKOVÁ\\s+CENA\\s+PRÁCE|CELKOVA\\s+CENA\\s+PRACE|Celková\\s+cena\\s+práce|Celkova\\s+cena\\s+prace"),
  };
  if(layout==="new-en") return {
    gross_hruba_mzda:labeledValue(text,"^\\s*(?:GROSS|BRUTTO)\\s+(?:SALARY|PAY)\\s*[.]*") ?? crossLineLabeledValue(text,"(?:GROSS|BRUTTO)\\s+(?:SALARY|PAY)"),
    net_cista_mzda_before_cuts:labeledValue(text,"^\\s*NET(?:TO)?\\s+(?:SALARY|PAY|INCOME)\\s*[.]*",true) ?? crossLineLabeledValue(text,"NET(?:TO)?\\s+(?:SALARY|PAY|INCOME)",true),
    net_payment_to_account:labeledValue(text,"BANK\\s+ACCOUNT\\s+TRANSFER|Bank\\s+account\\s*[.]*|Salary\\s+(?:to|on)\\s+account|Payment\\s+to\\s+account|Bank\\s+transfer|WAGE\\s+SUPPLEMENT.*?ACCOUNT",true)
      ?? crossLineLabeledValue(text,"BANK\\s+ACCOUNT\\s+TRANSFER|Bank\\s+account\\s*[.]*|Salary\\s+(?:to|on)\\s+account|Payment\\s+to\\s+account|Bank\\s+transfer|WAGE\\s+SUPPLEMENT.*?ACCOUNT",true),
    total_cost_celkova_cena_prace:labeledValue(text,"TOTAL\\s+COST\\s+EMPLOYER|TOTAL\\s+(?:LABOR|LABOUR)\\s+COST|TOTAL\\s+COST\\s+OF\\s+(?:LABOR|LABOUR)|TOTAL\\s+EMPLOYER\\s+COST",false)
      ?? crossLineLabeledValue(text,"TOTAL\\s+COST\\s+EMPLOYER|TOTAL\\s+(?:LABOR|LABOUR)\\s+COST|TOTAL\\s+COST\\s+OF\\s+(?:LABOR|LABOUR)|TOTAL\\s+EMPLOYER\\s+COST",false),
  };
  let accountValue=labeledValue(text,"Mzda\\s+na\\s+účet|Mzda\\s+na\\s+ucet|DOPLATOK\\s+MZDY.*?ÚČET|Finančný\\s+prevod|Financny\\s+prevod",true)
    ?? crossLineLabeledValue(text,"Mzda\\s+na\\s+účet|Mzda\\s+na\\s+ucet|DOPLATOK\\s+MZDY.*?ÚČET|Finančný\\s+prevod|Financny\\s+prevod",true);
  if(accountValue===null){
    const accountMatch=text.match(/DOPLATOK\s+MZDY[\s\S]{0,120}?ÚČET[\s\S]{0,60}?\/\s*([+-]?\d+(?:[.,]\d{2})?)/i)
      ||text.match(/Mzda\s+na\s+(?:úč[eě]t|ucet)[\s\S]*?\+\s*([+-]?\d+(?:[.,]\d{2})?)/i)
      ||text.match(/Finan[cč]ný\s+prevod[\s\S]*?\+\s*([+-]?\d+(?:[.,]\d{2})?)/i)
      ||text.match(/(?:^|\n)[^\n]*(?:Mzda na účet|Mzda na ucet|Finančný prevod|Financny prevod)[^\n]*\n[^\n]*([+-]?\d+(?:[.,]\d{2})?)/i);
    if(accountMatch)accountValue=parseDecimal(accountMatch[1]);
  }
  let totalCost=labeledValue(text,"CELKOVÁ\\s+CENA\\s+PRÁCE\\s*:|CELKOVA\\s+CENA\\s+PRACE\\s*:|Celková\\s+cena\\s+práce\\s*:|Celkova\\s+cena\\s+prace\\s*:|Celkova cena prace\\s*:",false)
    ?? crossLineLabeledValue(text,"CELKOVÁ\\s+CENA\\s+PRÁCE|CELKOVA\\s+CENA\\s+PRACE|Celková\\s+cena\\s+práce|Celkova\\s+cena\\s+prace|Celkova cena prace",false);
  if(totalCost===null){
    const totalMatch=text.match(/(?:CELKOVÁ\s+CENA\s+PRÁCE|CELKOVA\s+CENA\s+PRACE|Celková\s+cena\s+práce|Celkova\s+cena\s+prace)[\s\S]{0,160}?\:\s*[+-]?\d+(?:[.,]\d{2})?/i);
    if(totalMatch){
      const valueMatch=totalMatch[0].match(/[+-]?\d+(?:[.,]\d{2})?/);
      if(valueMatch)totalCost=parseDecimal(valueMatch[0]);
    }
  }
  return {
    gross_hruba_mzda:labeledValue(text,"^HRUBÁ MZDA\\s*[.]*|^HRUBA MZDA\\s*[.]*") ?? labeledValue(text,"HRUBÁ MZDA|HRUBA MZDA") ?? crossLineLabeledValue(text,"HRUBÁ MZDA|HRUBA MZDA"),
    net_cista_mzda_before_cuts:labeledValue(text,"^Č\\s*IST[AÁ]\\s*MZDA\\s*[.]*|^CISTA MZDA\\s*[.]*|^CIST[AÁ]\\s*MZDA\\s*[.]*") ?? labeledValue(text,"Č\\s*IST[AÁ]\\s*MZDA|C\\s*IST[AÁ]\\s*MZDA|CISTA MZDA") ?? crossLineLabeledValue(text,"Č\\s*IST[AÁ]\\s*MZDA|C\\s*IST[AÁ]\\s*MZDA|CISTA MZDA"),
    net_payment_to_account:accountValue,
    total_cost_celkova_cena_prace:totalCost,
  };
}
function extractComponents(text,layout){
  if(layout==="old") return {
    project_premium:componentValue(text,"Variabilná odmena MR|Mimoriadne odmeny"),
    bonus:componentValue(text,"^(?!.*Daňový bonus).*Bonus"),
    overtime:componentValue(text,"Nadčasy|Nadčasov"),
    christmas_reward:componentValue(text,"Vianočná odmena"),
    other_reward:componentValue(text,"Odmena za cest|Ročná odmena")
  };
  if(layout==="new-en") return {
    project_premium:componentValue(text,"Project\\s+(?:premium|bonus)|Variable\\s+(?:reward|pay|bonus)"),
    bonus:componentValue(text,"^\\s*(?:Bonus(?:es)?|Bonuses)\\b(?!.*tax)"),
    overtime:componentValue(text,"Overtime(?:\\s+pay)?"),
    christmas_reward:componentValue(text,"Christmas\\s+(?:bonus|reward|premium)"),
    other_reward:componentValue(text,"Business\\s+trip\\s+allowance|Travel\\s+allowance|Other\\s+reward")
  };
  return {
    project_premium:componentValue(text,"Var\\. odmena|Variabilná odmena|Proj\\. odmena|Projektová odmena"),
    bonus:componentValue(text,"^(?!.*Daňový bonus).*Bonus"),
    overtime:componentValue(text,"Nadčasy|Nadčasov"),
    christmas_reward:componentValue(text,"Vianočná odmena"),
    other_reward:componentValue(text,"Odmena za služ\\. cestu\\.|Odmena za cest")
  };
}
function extractDeductions(text,layout="new"){
  const mealAllowance=layout==="new-siemens"
    ? labeledValue(text,"Fin\\.prísp\\. na stravu|Fin\\.prisp\\. na stravu",false)
    : layout==="new-en"
      ? labeledValue(text,"^\\s*Meal\\s+allowance\\s*\\.{2,}|Meal\\s+allowance\\s+(?:contribution|payment|amount)|Meal\\s+contribution|Canteen\\s+allowance",true)
      : labeledValue(text,"Stravné(?!\\s+nárok\\s+dni)|Stravne(?!\\s+narok\\s+dni)|Jedál(?:en)?ka|Jedal(?:en)?ka|Stravná\\s+jednotka|Stravna\\s+jednotka",true);
  if(layout==="new-en") return {
    mip_shares:labeledValue(text,"MIP\\s+(?:deduction|shares)|MIP",true),
    canteen_meal_allowance:mealAllowance,
    dds_employee:labeledValue(text,"DDS\\s*(?:-|:)\\s*employee|Employee\\s+(?:pension|social\\s+contribution|DDS)|Pension\\s+EE",true),
    dds_employer:labeledValue(text,"DDS\\s*(?:-|:)\\s*employer|Employer\\s+(?:pension|social\\s+contribution|DDS)|Pension\\s+ER",true)
  };
  return {
    mip_shares:labeledValue(text,"MIP|Zrážka MIP",true),
    canteen_meal_allowance:mealAllowance,
    dds_employee:labeledValue(text,"DDS ZC|DDS - zamestnanec",true),
    dds_employer:labeledValue(text,"DDS - zamestnávateľ|Zvýš\\.zák\\.o DDS ZL",true)
  };
}
function extractRawLabels(text){
  const patterns=[
    "Celková cena práce","HRUBÁ MZDA","ČISTÁ MZDA","Mzda na účet","Vianočná odmena","Zrážka MIP","D-zostat","DDS","Dovolenka",
    "Total labor cost","Total labour cost","Total cost employer","GROSS SALARY","BRUTTO SALARY","NET SALARY","NETTO SALARY",
    "Salary to account","Bank transfer","Bank account transfer","Christmas bonus","Christmas reward","MIP deduction",
    "Pension EE","Pension ER","Leave balance","V-balance"
  ];
  return text.split(/\r?\n/).map(v=>v.trim()).filter(v=>patterns.some(p=>new RegExp(p,"i").test(v)));
}
async function extractPdfText(file){
  const pdfjsLib=await import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs");
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
  const arrayBuffer=await file.arrayBuffer();
  const pdf=await pdfjsLib.getDocument({data:new Uint8Array(arrayBuffer)}).promise;
  const pages=[];
  for(let i=1;i<=pdf.numPages;i++){
    const page=await pdf.getPage(i);
    const content=await page.getTextContent();
    let pageText="";
    for(const item of content.items){
      if(typeof item.str==="string"){
        pageText+=item.str;
        if(item.hasEOL) pageText+="\n";
        else pageText+=" ";
      }
    }
    pages.push(pageText.trim());
  }
  return pages.join("\n");
}

function extractEmployee(text){
  let personnelNumber=null;
  let name=null;
  for(const line of text.split(/\r?\n/)){
    const normalized=line.trim();
    if(!normalized)continue;
    const personnelMatch=normalized.match(/(?:Os\.\s*(?:číslo|cislo)|Osobn[ée]\s*(?:číslo|cislo)|osobn[ée]\s*[čc]\.?|personal\s*(?:number|no\.?)|pers\.\s*[čc]\.?|employee\s*(?:no\.?|id|number)|(?:^|\s)ID|[čc]íslo\s+zamestnanca)\s*[:#\-]?\s*([A-Za-z0-9_-]+)/i);
    if(personnelMatch){
      personnelNumber??=personnelMatch[1];
      if(name===null){
        const trailing=normalized.slice(personnelMatch.index+personnelMatch[0].length).trim();
        const leading=normalized.slice(0,personnelMatch.index).trim();
        const trailingName=trailing.replace(/^(?:stredisko|center|centre|department)\s*[:#]?\s*.*$/i,"").trim();
        const candidate=(trailingName&&/[A-Za-zÁ-ž]{2,}/.test(trailingName)?trailingName:leading)
          .replace(/\s{2,}/g," ").trim();
        if(candidate&&!/siemens|healthcare/i.test(candidate))name=candidate;
      }
    }
    const headerIdentity=normalized.match(/^(.*?)\s+(?:Os\.\s*(?:číslo|cislo)|Osobn[ée]\s*(?:číslo|cislo)|Employee\s*(?:No\.?|ID|Number)|Personnel\s*(?:No\.?|ID|Number))\s*[:#\-]?\s*([A-Za-z0-9_-]+)/i);
    if(headerIdentity){
      const candidate=headerIdentity[1].replace(/\s{2,}/g," ").trim();
      if(candidate&&!/siemens|healthcare/i.test(candidate))name??=candidate;
      personnelNumber??=headerIdentity[2];
    }
    if(name===null){
      const nameMatch=normalized.match(/(?:meno\s+a\s+priezvisko|zamestnanec|employee\s+name)\s*[:\-]\s*(.+)$/i);
      if(nameMatch){
        const candidate=nameMatch[1].replace(/\s{2,}.+$/,"").trim();
        if(candidate)name=candidate;
      }
    }
  }
  return {personnel_number:personnelNumber,name};
}

function parsePayslipText(text,fileName,pdfBlob=null){
  const layout=classifyLayout(text);
  const period=periodFromText(text,fileName);
  if(layout==="unknown"||!period.year||!period.month||period.month<1||period.month>12){
    const error=new Error("NOT_MONTHLY_PAYSLIP");
    error.code="NOT_MONTHLY_PAYSLIP";
    throw error;
  }
  return {
    id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,
    document_type:"monthly_payslip",
    source_pdf:fileName,pdf_layout:layout,period,
    employee:extractEmployee(text),
    salary:extractSalary(text,layout),
    components:extractComponents(text,layout),
    deductions:extractDeductions(text,layout),
    leave:extractLeave(text,layout),
    raw_labels:extractRawLabels(text),
    pdfBlob:pdfBlob||null,
  };
}

async function createTesseractWorker({progressState=null}={}){
  const module=await import("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.esm.min.js");
  const api=module.default||module;
  const createWorker=api.createWorker;
  if(typeof createWorker!=="function")throw new Error("Tesseract createWorker is unavailable");
  const options=progressState?{
    logger(message){
      const fraction=Math.max(0,Math.min(1,Number(message?.progress)||0));
      const start=Number(progressState.start)||0;
      const end=Number(progressState.end)||start;
      progressState.onUpdate?.(start+(end-start)*fraction,progressState.label);
    }
  }:{};
  let lastError=null;
  for(const languages of ["slk+eng","slk","eng"]){
    try{
      return await createWorker(languages,1,options);
    }catch(error){
      lastError=error;
      console.warn(`Tesseract OCR language pack failed: ${languages}`,error);
    }
  }
  throw lastError||new Error("Tesseract OCR languages are unavailable");
}

function numericFieldCount(record){
  let count=0;
  for(const section of ["salary","components","deductions","leave"]){
    for(const value of Object.values(record?.[section]||{})){
      if(typeof value==="number"&&Number.isFinite(value))count++;
    }
  }
  return count;
}

function scoreOcrText(text,fileName,confidence=0){
  let score=Number.isFinite(confidence)?confidence:0;
  const period=periodFromText(text,fileName);
  if(period.year)score+=120;
  if(period.month)score+=120;
  const layout=classifyLayout(text);
  if(layout!=="unknown"){
    score+=240;
    try{
      score+=numericFieldCount(parsePayslipText(text,fileName))*80;
    }catch(error){
      // Confidence and known labels still score partial OCR text.
    }
  }
  score+=extractRawLabels(text).length*24;
  score+=decimalValues(text).length*3;
  return score;
}

function copyReviewBbox(bbox){
  if(!bbox)return null;
  const x0=Number(bbox.x0??bbox.left),y0=Number(bbox.y0??bbox.top);
  const x1=Number(bbox.x1??bbox.right),y1=Number(bbox.y1??bbox.bottom);
  if(![x0,y0,x1,y1].every(Number.isFinite)||x1<=x0||y1<=y0)return null;
  return {x0,y0,x1,y1};
}

function extractTesseractReviewLines(data){
  const directLines=Array.isArray(data?.lines)?data.lines:[];
  const lines=directLines.map(line=>({
    text:String(line?.text||"").trim(),
    confidence:Number(line?.confidence),
    bbox:copyReviewBbox(line?.bbox)
  })).filter(line=>line.text&&line.bbox);
  if(lines.length)return lines;

  const words=(Array.isArray(data?.words)?data.words:[]).map(word=>({
    text:String(word?.text||"").trim(),
    confidence:Number(word?.confidence),
    bbox:copyReviewBbox(word?.bbox)
  })).filter(word=>word.text&&word.bbox).sort((a,b)=>a.bbox.y0-b.bbox.y0||a.bbox.x0-b.bbox.x0);
  const groups=[];
  for(const word of words){
    const current=groups.at(-1);
    const lineHeight=Math.max(8,word.bbox.y1-word.bbox.y0);
    if(current&&Math.abs(current.bbox.y0-word.bbox.y0)<=Math.max(7,lineHeight*.45)){
      current.items.push(word);
      current.bbox.x0=Math.min(current.bbox.x0,word.bbox.x0);
      current.bbox.y0=Math.min(current.bbox.y0,word.bbox.y0);
      current.bbox.x1=Math.max(current.bbox.x1,word.bbox.x1);
      current.bbox.y1=Math.max(current.bbox.y1,word.bbox.y1);
    }else{
      groups.push({items:[word],bbox:{...word.bbox}});
    }
  }
  return groups.map(group=>{
    const confidences=group.items.map(item=>item.confidence).filter(Number.isFinite);
    return {
      text:group.items.sort((a,b)=>a.bbox.x0-b.bbox.x0).map(item=>item.text).join(" "),
      confidence:confidences.length?confidences.reduce((a,b)=>a+b,0)/confidences.length:0,
      bbox:group.bbox
    };
  });
}

async function recognizePdfPage(worker,canvas,fileName,multiPass,{includeReview=false,progressState=null,progressStart=0,progressEnd=100,progressLabel=""}={}){
  const modes=multiPass?[3,6,4]:[6];
  let best={text:"",score:-Infinity,confidence:0,lines:[]};
  for(let passIndex=0;passIndex<modes.length;passIndex++){
    const pageSegMode=modes[passIndex];
    if(progressState){
      progressState.start=progressStart+(progressEnd-progressStart)*passIndex/modes.length;
      progressState.end=progressStart+(progressEnd-progressStart)*(passIndex+1)/modes.length;
      progressState.label=progressLabel||t("ocrRecognizing");
    }
    await worker.setParameters({
      tessedit_pageseg_mode:String(pageSegMode),
      preserve_interword_spaces:"1"
    });
    const result=await worker.recognize(canvas);
    const text=String(result?.data?.text||"").trim();
    const score=scoreOcrText(text,fileName,result?.data?.confidence);
    if(score>best.score){
      best={
        text,
        score,
        confidence:Number(result?.data?.confidence)||0,
        lines:includeReview?extractTesseractReviewLines(result?.data):[]
      };
    }
  }
  return best;
}

async function ocrPdfPages(file,{multiPass=false,includeReview=false,onProgress=null}={}){
  const pdfjsLib=await import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs");
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
  const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
  const progressState=onProgress?{
    start:10,end:25,label:t("ocrLoadingModels"),onUpdate:onProgress
  }:null;
  if(onProgress)onProgress(10,t("ocrLoadingModels"));
  const worker=await createTesseractWorker({progressState});
  const pages=[];
  const reviewPages=[];
  try{
    for(let pageNumber=1;pageNumber<=pdf.numPages;pageNumber++){
      if(onProgress)onProgress(25+(pageNumber-1)/Math.max(1,pdf.numPages)*60,t("ocrRendering"));
      const page=await pdf.getPage(pageNumber);
      const viewport=page.getViewport({scale:2.5});
      const canvas=document.createElement("canvas");
      canvas.width=Math.ceil(viewport.width);
      canvas.height=Math.ceil(viewport.height);
      const context=canvas.getContext("2d",{alpha:false});
      if(!context)throw new Error("Canvas is unavailable");
      context.fillStyle="#ffffff";
      context.fillRect(0,0,canvas.width,canvas.height);
      await page.render({canvasContext:context,viewport}).promise;
      const recognition=await recognizePdfPage(worker,canvas,file.name,multiPass,{
        includeReview,
        progressState,
        progressStart:25+(pageNumber-1)/Math.max(1,pdf.numPages)*60,
        progressEnd:25+pageNumber/Math.max(1,pdf.numPages)*60,
        progressLabel:`${t("ocrRecognizing")} ${pageNumber}/${pdf.numPages}`
      });
      if(recognition.text)pages.push(recognition.text);
      if(includeReview){
        reviewPages.push({pageNumber,canvas,lines:recognition.lines,confidence:recognition.confidence});
      }else{
        canvas.width=0;
        canvas.height=0;
      }
    }
  }catch(error){
    if(includeReview)disposeManualReviewPages(reviewPages);
    throw error;
  }finally{
    await worker.terminate();
  }
  const text=pages.join("\n");
  return includeReview?{text,pages:reviewPages}:text;
}

function multiplyPdfTransforms(left,right){
  return [
    left[0]*right[0]+left[2]*right[1],
    left[1]*right[0]+left[3]*right[1],
    left[0]*right[2]+left[2]*right[3],
    left[1]*right[2]+left[3]*right[3],
    left[0]*right[4]+left[2]*right[5]+left[4],
    left[1]*right[4]+left[3]*right[5]+left[5]
  ];
}

function buildPdfTextReviewLines(items,viewport,pdfjsLib){
  const lines=[];
  for(const item of items){
    if(typeof item?.str!=="string"||!item.str.trim()||!Array.isArray(item.transform))continue;
    const transformed=pdfjsLib.Util?.transform
      ? pdfjsLib.Util.transform(viewport.transform,item.transform)
      : multiplyPdfTransforms(viewport.transform,item.transform);
    const x=Number(transformed[4]),baseline=Number(transformed[5]);
    const height=Math.max(8,Math.hypot(Number(transformed[2])||0,Number(transformed[3])||0));
    const width=Math.max(4,Number(item.width||0)*viewport.scale);
    const bbox={x0:x,y0:baseline-height*.9,x1:x+width,y1:baseline+height*.2};
    const previous=lines.at(-1);
    if(previous&&Math.abs(previous.baseline-baseline)<=Math.max(5,height*.45)){
      previous.text=`${previous.text} ${item.str}`.trim();
      previous.bbox.x0=Math.min(previous.bbox.x0,bbox.x0);
      previous.bbox.y0=Math.min(previous.bbox.y0,bbox.y0);
      previous.bbox.x1=Math.max(previous.bbox.x1,bbox.x1);
      previous.bbox.y1=Math.max(previous.bbox.y1,bbox.y1);
      previous.baseline=Math.max(previous.baseline,baseline);
    }else{
      lines.push({text:item.str.trim(),confidence:100,bbox,baseline});
    }
  }
  return lines.map(({baseline,...line})=>line);
}

async function extractPdfTextReviewPages(file,{onProgress=null}={}){
  const pdfjsLib=await import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs");
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
  const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
  const pages=[];
  try{
    for(let pageNumber=1;pageNumber<=pdf.numPages;pageNumber++){
      onProgress?.(35+(pageNumber-1)/Math.max(1,pdf.numPages)*55,`${t("ocrRendering")} ${pageNumber}/${pdf.numPages}`);
      const page=await pdf.getPage(pageNumber);
      const viewport=page.getViewport({scale:2});
      const canvas=document.createElement("canvas");
      canvas.width=Math.ceil(viewport.width);
      canvas.height=Math.ceil(viewport.height);
      const context=canvas.getContext("2d",{alpha:false});
      if(!context)throw new Error("Canvas is unavailable");
      context.fillStyle="#ffffff";
      context.fillRect(0,0,canvas.width,canvas.height);
      await page.render({canvasContext:context,viewport}).promise;
      const content=await page.getTextContent();
      pages.push({
        pageNumber,
        canvas,
        lines:buildPdfTextReviewLines(content.items||[],viewport,pdfjsLib),
        confidence:100
      });
      onProgress?.(35+pageNumber/Math.max(1,pdf.numPages)*55,`${t("ocrRendering")} ${pageNumber}/${pdf.numPages}`);
    }
    return pages;
  }catch(error){
    for(const page of pages){
      page.canvas.width=0;
      page.canvas.height=0;
    }
    throw error;
  }
}

async function parsePdfForManualReview(file){
  setManualOcrProgress(5,t("ocrPreparing"));
  const text=await extractPdfText(file);
  try{
    const record=parsePayslipText(text,file.name,file);
    const reviewPages=await extractPdfTextReviewPages(file,{onProgress:setManualOcrProgress});
    setManualOcrProgress(92,t("ocrReviewing"));
    return {record,reviewPages};
  }catch(error){
    const ocr=await ocrPdfPages(file,{multiPass:true,includeReview:true,onProgress:setManualOcrProgress});
    try{
      setManualOcrProgress(92,t("ocrReviewing"));
      return {record:parsePayslipText(ocr.text,file.name,file),reviewPages:ocr.pages};
    }catch(ocrError){
      disposeManualReviewPages(ocr.pages);
      throw ocrError;
    }
  }
}

async function parsePdf(file,{ocrMultiPass=false}={}){
  const text=await extractPdfText(file);
  try{
    return parsePayslipText(text,file.name,file);
  }catch(error){
    let ocrText="";
    try{
      ocrText=await ocrPdfPages(file,{multiPass:ocrMultiPass});
      if(ocrText)return parsePayslipText(ocrText,file.name,file);
    }catch(ocrError){
      console.warn("PDF OCR fallback failed",ocrError);
    }
    throw error;
  }
}

function getRangeRecords(){
  const records=sortRecords(state.records);
  const from=Number(state.periodFrom);
  const to=Number(state.periodTo);
  if(!Number.isInteger(from)||!Number.isInteger(to)||from>to)return records;
  return records.filter(record=>Number(record.period?.year)>=from&&Number(record.period?.year)<=to);
}
function getSelectedSeries(){ return state.series.filter(s=>state.selectedSeries.has(s.key)); }
function monthLabelShort(record){
  const m=record.period?.month||0;return `${monthNames[state.language][m-1]?.slice(0,3)||""} ${String(record.period?.year||"").slice(-2)}`.trim();
}
function isMonetaryChartSeriesKey(key){
  return typeof key==="string"&&(
    key.startsWith("salary.")||
    key.startsWith("components.")||
    key.startsWith("deductions.")
  );
}
function annualChartAverage(records,key){
  const values=records.map(record=>getValue(record,key)).filter(value=>typeof value==="number");
  if(!values.length)return null;
  const sum=values.reduce((total,value)=>total+value,0);
  return isMonetaryChartSeriesKey(key)?sum/12:sum/values.length;
}
function niceScale(values){
  let min=Math.min(0,...values),max=Math.max(0,...values);
  if(min===max){min-=1;max+=1;}
  const pad=(max-min)*.08;return{min:min-pad,max:max+pad};
}
function svgEl(name,attrs={}){const el=document.createElementNS(SVG_NS,name);for(const[k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el;}
function chartValue(value,key){
  if(key?.startsWith("pct."))return percent(value);
  return key?.startsWith("leave.")?days(value):euro(value);
}
function positionChartTooltip(event){
  const tooltip=document.getElementById("chartTooltip");
  const wrap=document.getElementById("chartWrap");
  if(!tooltip||!wrap||tooltip.hidden)return;
  const wrapRect=wrap.getBoundingClientRect();
  const tooltipRect=tooltip.getBoundingClientRect();
  let left=(event?.clientX??wrapRect.left+wrapRect.width/2)-wrapRect.left+12;
  let top=(event?.clientY??wrapRect.top+wrapRect.height/2)-wrapRect.top+12;
  left=Math.max(8,Math.min(left,wrapRect.width-tooltipRect.width-8));
  top=Math.max(8,Math.min(top,wrapRect.height-tooltipRect.height-8));
  tooltip.style.left=`${left}px`;
  tooltip.style.top=`${top}px`;
}
function showChartTooltip(title,seriesLabel,value,key,event){
  const tooltip=document.getElementById("chartTooltip");
  if(!tooltip)return;
  tooltip.innerHTML=`<strong>${escapeHtml(title)}</strong><div>${escapeHtml(seriesLabel)}: <strong>${escapeHtml(chartValue(value,key))}</strong></div>`;
  tooltip.hidden=false;
  positionChartTooltip(event);
}
function hideChartTooltip(){
  const tooltip=document.getElementById("chartTooltip");
  if(tooltip)tooltip.hidden=true;
}
function bindChartTooltip(element,title,seriesLabel,value,key){
  element.style.cursor="crosshair";
  element.setAttribute("tabindex","0");
  element.setAttribute("role","img");
  element.setAttribute("aria-label",`${title}, ${seriesLabel}: ${chartValue(value,key)}`);
  element.addEventListener("pointerenter",event=>showChartTooltip(title,seriesLabel,value,key,event));
  element.addEventListener("pointermove",positionChartTooltip);
  element.addEventListener("pointerleave",hideChartTooltip);
  element.addEventListener("focus",()=>{
    const tooltip=document.getElementById("chartTooltip");
    if(!tooltip)return;
    showChartTooltip(title,seriesLabel,value,key);
  });
  element.addEventListener("blur",hideChartTooltip);
}

function renderSeriesControls(){
  const container=document.getElementById("seriesControls");container.innerHTML="";
  const groups=new Map();
  for(const s of state.series){if(!groups.has(s.group))groups.set(s.group,[]);groups.get(s.group).push(s);}
  for(const [group,series] of groups){
    const label=document.createElement("div");label.className="series-group-label";label.textContent=fieldGroup(group);container.appendChild(label);
    for(const s of series){
      const control=document.createElement("label");control.className="series-control";
      control.innerHTML=`<input type="checkbox" value="${escapeHtml(s.key)}" ${state.selectedSeries.has(s.key)?"checked":""}><span class="series-color" style="background:${s.color}"></span><span>${escapeHtml(fieldLabel(s.key))}</span>`;
      control.querySelector("input").addEventListener("change",e=>{
        if(e.target.checked)state.selectedSeries.add(s.key);
        else state.selectedSeries.delete(s.key);
        saveVisibleSeries();
        renderSeriesControls();
        renderChart();
      });
      container.appendChild(control);
    }
  }
  document.getElementById("toggleAllSeries").textContent=state.selectedSeries.size===state.series.length?t("clearAll"):t("selectAll");
}

function renderKpis(){
  const latest=state.records.at(-1);
  if(!latest) return;
  const sorted=sortRecords(state.records);const latestIndex=sorted.indexOf(latest);const previous=latestIndex>0?sorted[latestIndex-1]:null;
  const gross=getValue(latest,"salary.gross_hruba_mzda"),net=getValue(latest,"salary.net_cista_mzda_before_cuts"),transfer=getValue(latest,"salary.net_payment_to_account"),cost=getValue(latest,"salary.total_cost_celkova_cena_prace"),leave=getValue(latest,"leave.remaining_days");
  document.getElementById("kpiLatest").textContent=euro(cost);document.getElementById("kpiLatestDate").textContent=monthLabel(latest);
  document.getElementById("kpiGross").textContent=euro(gross);
  const previousGross=previous?getValue(previous,"salary.gross_hruba_mzda"):null;
  document.getElementById("kpiGrossChange").textContent=typeof gross==="number"&&typeof previousGross==="number"&&previousGross!==0?`${gross>=previousGross?"+":""}${((gross-previousGross)/Math.abs(previousGross)*100).toFixed(1)}%`:"";
  document.getElementById("kpiNet").textContent=euro(net);document.getElementById("kpiTransfer").textContent=euro(transfer);
  document.getElementById("kpiLeaveBalance").textContent=days(leave);document.getElementById("kpiLeaveBalanceDate").textContent=monthLabel(latest);
  const year=latest.period?.year;const yearRecords=sorted.filter(r=>r.period?.year===year);const grossValues=yearRecords.map(r=>getValue(r,"salary.gross_hruba_mzda")).filter(v=>typeof v==="number");
  const avg=grossValues.length?grossValues.reduce((a,b)=>a+b,0)/grossValues.length:null;
  document.getElementById("kpiTransferYear").textContent=avg!==null?`${state.language==="sk"?"Priemerna hruba mzda":"Average gross salary"} ${year}: ${euro(avg)}`:`${year||""}`;
}

function populateRangeOptions(){
  const fromSelect=document.getElementById("periodFromSelect");
  const toSelect=document.getElementById("periodToSelect");
  if(!fromSelect||!toSelect)return;
  const years=[...new Set(state.records.map(record=>Number(record.period?.year)).filter(year=>Number.isInteger(year)))].sort((a,b)=>a-b);

  fromSelect.innerHTML="";
  toSelect.innerHTML="";
  if(!years.length){
    fromSelect.disabled=true;
    toSelect.disabled=true;
    state.periodFrom=null;
    state.periodTo=null;
    localStorage.removeItem(PERIOD_FROM_KEY);
    localStorage.removeItem(PERIOD_TO_KEY);
    return;
  }

  const available=new Set(years);
  let from=Number(state.periodFrom);
  let to=Number(state.periodTo);
  if(!Number.isInteger(from)||!available.has(from))from=years[0];
  if(!Number.isInteger(to)||!available.has(to))to=years.at(-1);
  if(from>to)to=from;

  state.periodFrom=from;
  state.periodTo=to;
  localStorage.setItem(PERIOD_FROM_KEY,String(from));
  localStorage.setItem(PERIOD_TO_KEY,String(to));

  for(const year of years){
    const fromOption=document.createElement("option");
    fromOption.value=String(year);
    fromOption.textContent=String(year);
    fromOption.selected=year===from;
    fromSelect.appendChild(fromOption);

    const toOption=document.createElement("option");
    toOption.value=String(year);
    toOption.textContent=String(year);
    toOption.selected=year===to;
    toSelect.appendChild(toOption);
  }
  fromSelect.disabled=false;
  toSelect.disabled=false;
  fromSelect.setAttribute("aria-label",t("periodFrom"));
  toSelect.setAttribute("aria-label",t("periodTo"));
}

function applyPeriodSelection(changedSelect){
  const fromSelect=document.getElementById("periodFromSelect");
  const toSelect=document.getElementById("periodToSelect");
  if(!fromSelect||!toSelect)return;
  let from=Number(fromSelect.value);
  let to=Number(toSelect.value);
  if(!Number.isInteger(from)||!Number.isInteger(to))return;
  if(from>to){
    if(changedSelect==="from")to=from;
    else from=to;
  }
  state.periodFrom=from;
  state.periodTo=to;
  localStorage.setItem(PERIOD_FROM_KEY,String(from));
  localStorage.setItem(PERIOD_TO_KEY,String(to));
  populateRangeOptions();
  renderChart();
  renderYearList();
}

function drawTrend(records,definitions){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";svg.setAttribute("viewBox","0 0 1000 430");
  const margin={left:74,right:28,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const values=[];for(const r of records)for(const d of definitions){const v=getValue(r,d.key);if(typeof v==="number")values.push(v);}
  const scale=niceScale(values);
  for(let i=0;i<=5;i++){const y=margin.top+plotHeight-i/5*plotHeight;const value=scale.min+i/5*(scale.max-scale.min);svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:y,y2:y,class:"chart-grid-line"}));const label=svgEl("text",{x:margin.left-12,y:y+4,"text-anchor":"end",class:"chart-axis-label"});label.textContent=value>=1000?`${(value/1000).toFixed(1)}k`:value.toFixed(0);svg.appendChild(label);}
  const x=i=>records.length===1?margin.left+plotWidth/2:margin.left+i/(records.length-1)*plotWidth;
  const y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight;
  for(const d of definitions){
    const points=[];
    for(let i=0;i<records.length;i++){
      const v=getValue(records[i],d.key);
      if(typeof v==="number"){
        const px=x(i),py=y(v),title=monthLabel(records[i]);
        points.push([px,py]);
        const c=svgEl("circle",{cx:px,cy:py,r:4,fill:"#fff",stroke:d.color,"stroke-width":2,class:"chart-data-point"});
        bindChartTooltip(c,title,fieldLabel(d.key),v,d.key);
        svg.appendChild(c);
        const hit=svgEl("circle",{cx:px,cy:py,r:12,fill:"transparent",stroke:"none","pointer-events":"all",class:"chart-hit-point"});
        bindChartTooltip(hit,title,fieldLabel(d.key),v,d.key);
        svg.appendChild(hit);
      }
    }
    if(points.length>1)svg.appendChild(svgEl("polyline",{points:points.map(p=>p.join(",")).join(" "),fill:"none",stroke:d.color,"stroke-width":2.5,"pointer-events":"none"}));
  }
  const tickStep=Math.max(1,Math.ceil(records.length/10));for(let i=0;i<records.length;i+=tickStep){const label=svgEl("text",{x:x(i),y:height-18,"text-anchor":"middle",class:"chart-axis-label"});label.textContent=monthLabelShort(records[i]);svg.appendChild(label);}
}
function drawAnnual(records,definitions){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";svg.setAttribute("viewBox","0 0 1000 430");
  const margin={left:74,right:28,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const map=new Map();for(const r of records){const y=r.period?.year;if(y){if(!map.has(y))map.set(y,[]);map.get(y).push(r);}}
  const years=[...map.keys()].sort((a,b)=>a-b),averages=[];
  for(const year of years)for(const d of definitions){const avg=annualChartAverage(map.get(year)||[],d.key);if(typeof avg==="number")averages.push(avg);}
  const scale=niceScale(averages),y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight,baseline=y(0),groupWidth=plotWidth/years.length;
  for(let i=0;i<=5;i++){const yy=margin.top+plotHeight-i/5*plotHeight;const v=scale.min+i/5*(scale.max-scale.min);svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:yy,y2:yy,class:"chart-grid-line"}));const label=svgEl("text",{x:margin.left-12,y:yy+4,"text-anchor":"end",class:"chart-axis-label"});label.textContent=v>=1000?`${(v/1000).toFixed(1)}k`:v.toFixed(0);svg.appendChild(label);}
  for(let yi=0;yi<years.length;yi++){
    const year=years[yi],center=margin.left+groupWidth*yi+groupWidth/2,innerWidth=Math.min(48,groupWidth*.72),barWidth=definitions.length?Math.max(4,innerWidth/definitions.length):innerWidth;
    for(let di=0;di<definitions.length;di++){
      const d=definitions[di];
      const avg=annualChartAverage(map.get(year)||[],d.key);
      if(typeof avg!=="number")continue;
      const top=avg>=0?y(avg):baseline,bottom=avg>=0?baseline:y(avg);
      const rect=svgEl("rect",{x:center-innerWidth/2+di*barWidth,y:top,width:barWidth-2,height:Math.max(1,bottom-top),rx:3,fill:d.color,opacity:.92,class:"chart-bar"});
      bindChartTooltip(rect,String(year),fieldLabel(d.key),avg,d.key);
      svg.appendChild(rect);
    }
    const label=svgEl("text",{x:center,y:height-18,"text-anchor":"middle",class:"chart-axis-label"});label.textContent=String(year);svg.appendChild(label);
  }
}
function drawGrouped(records,definitions,type){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";svg.setAttribute("viewBox","0 0 1000 430");
  const margin={left:74,right:28,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const values=[];for(const r of records)for(const d of definitions){const v=getValue(r,d.key);if(typeof v==="number")values.push(v);}
  const scale=niceScale(values),y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight,baseline=y(0),slot=records.length?plotWidth/records.length:0,inner=Math.min(60,slot*.78),bar=definitions.length?Math.max(4,inner/definitions.length):inner;
  for(let i=0;i<=5;i++){const yy=margin.top+plotHeight-i/5*plotHeight;const v=scale.min+i/5*(scale.max-scale.min);svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:yy,y2:yy,class:"chart-grid-line"}));const label=svgEl("text",{x:margin.left-12,y:yy+4,"text-anchor":"end",class:"chart-axis-label"});label.textContent=v>=1000?`${(v/1000).toFixed(1)}k`:v.toFixed(0);svg.appendChild(label);}
  for(let ri=0;ri<records.length;ri++){
    const r=records[ri],center=margin.left+slot*ri+slot/2,title=monthLabel(r);
    definitions.forEach((d,di)=>{
      const v=getValue(r,d.key);
      if(typeof v!=="number")return;
      const top=v>=0?y(v):baseline,bottom=v>=0?baseline:y(v);
      const rect=svgEl("rect",{x:center-inner/2+di*bar,y:top,width:bar-2,height:Math.max(1,bottom-top),rx:3,fill:d.color,opacity:.92,class:"chart-bar"});
      bindChartTooltip(rect,title,fieldLabel(d.key),v,d.key);
      svg.appendChild(rect);
    });
    const label=svgEl("text",{x:center,y:height-18,"text-anchor":"middle",class:"chart-axis-label"});label.textContent=monthLabelShort(r);svg.appendChild(label);
  }
}

function drawYearlySums(records){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";svg.setAttribute("viewBox","0 0 1000 430");
  const margin={left:74,right:28,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const map=new Map();
  for(const record of records){
    const year=record.period?.year;
    if(!year)continue;
    if(!map.has(year))map.set(year,[]);
    map.get(year).push(record);
  }
  const fixedDefinitions=[
    {key:"salary.total_cost_celkova_cena_prace",label:fieldLabel("salary.total_cost_celkova_cena_prace"),color:"#805ad5"},
    {key:"salary.gross_hruba_mzda",label:fieldLabel("salary.gross_hruba_mzda"),color:"#20a779"},
    {key:"salary.net_payment_to_account",label:fieldLabel("salary.net_payment_to_account"),color:"#ed8a3a"},
    {key:"salary.net_cista_mzda_before_cuts",label:fieldLabel("salary.net_cista_mzda_before_cuts"),color:"#4f7cff"}
  ];
  const fixedKeys=new Set(fixedDefinitions.map(definition=>definition.key));
  const selectedMonetaryDefinitions=getSelectedSeries().filter(definition=>
    isMonetaryChartSeriesKey(definition.key)&&!fixedKeys.has(definition.key)
  );
  const definitions=[...fixedDefinitions,...selectedMonetaryDefinitions];
  const years=[...map.keys()].sort((a,b)=>a-b),sums=[];
  for(const year of years)for(const d of definitions){
    const sum=map.get(year).reduce((total,r)=>{
      const value=getValue(r,d.key);
      return typeof value==="number"?total+value:total;
    },0);
    sums.push(sum);
  }
  const scale=niceScale(sums),y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight,baseline=y(0),groupWidth=plotWidth/years.length;
  for(let i=0;i<=5;i++){
    const yy=margin.top+plotHeight-i/5*plotHeight;
    const value=scale.min+i/5*(scale.max-scale.min);
    svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:yy,y2:yy,class:"chart-grid-line"}));
    const label=svgEl("text",{x:margin.left-12,y:yy+4,"text-anchor":"end",class:"chart-axis-label"});
    label.textContent=value>=1000?`${(value/1000).toFixed(1)}k`:value.toFixed(0);
    svg.appendChild(label);
  }
  for(let yi=0;yi<years.length;yi++){
    const year=years[yi],center=margin.left+groupWidth*yi+groupWidth/2,innerWidth=Math.min(72,groupWidth*.82),barWidth=Math.max(4,innerWidth/definitions.length);
    for(let di=0;di<definitions.length;di++){
      const d=definitions[di];
      const sum=map.get(year).reduce((total,r)=>{
        const value=getValue(r,d.key);
        return typeof value==="number"?total+value:total;
      },0);
      const top=sum>=0?y(sum):baseline,bottom=sum>=0?baseline:y(sum);
      const rect=svgEl("rect",{x:center-innerWidth/2+di*barWidth,y:top,width:barWidth-2,height:Math.max(1,bottom-top),rx:3,fill:d.color,opacity:.92,class:"chart-bar"});
      bindChartTooltip(rect,String(year),d.label,sum,d.key);
      svg.appendChild(rect);
    }
    const label=svgEl("text",{x:center,y:height-18,"text-anchor":"middle",class:"chart-axis-label"});
    label.textContent=String(year);
    svg.appendChild(label);
  }
  renderLegend(definitions);
}

/* ---------- Inflation (Eurostat HICP for Slovakia) ---------- */

function parseJsonStatSeries(data){
  // Single-series JSON-stat 2.0 response: every dimension except time has size 1.
  const timeIndex=data?.dimension?.time?.category?.index;
  if(!timeIndex||!data.value)throw new Error("Unexpected Eurostat response");
  const out={};
  for(const [period,position] of Object.entries(timeIndex)){
    const value=Array.isArray(data.value)?data.value[position]:data.value[String(position)];
    if(typeof value==="number"&&Number.isFinite(value))out[period]=value;
  }
  return out;
}

async function fetchEurostatSeries(dataset,params){
  const query=new URLSearchParams({geo:"SK",lang:"en",...params});
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),INFLATION_FETCH_TIMEOUT_MS);
  try{
    const response=await fetch(`${EUROSTAT_API_BASE}/${dataset}?${query}`,{signal:controller.signal,cache:"no-store"});
    if(!response.ok)throw new Error(`Eurostat ${dataset}: HTTP ${response.status}`);
    return parseJsonStatSeries(await response.json());
  }finally{
    clearTimeout(timer);
  }
}

function applyInflationData(data,status){
  state.inflation={
    annual:data?.annual||{},
    provisional:data?.provisional||null,
    fetchedAt:data?.fetchedAt||null,
    status
  };
}

function readInflationCache(){
  try{
    const cached=JSON.parse(localStorage.getItem(INFLATION_CACHE_KEY)||"null");
    return cached&&cached.annual&&typeof cached.annual==="object"?cached:null;
  }catch(error){
    return null;
  }
}

async function fetchInflationData(){
  const now=new Date();
  const [legacy,current,monthly]=await Promise.allSettled([
    // HICP, ECOICOP ver.1 (1996–2025)
    fetchEurostatSeries("prc_hicp_aind",{coicop:"CP00",unit:"RCH_A_AVG"}),
    // HICP, ECOICOP ver.2 (published from 2026 onward, includes back-cast history)
    fetchEurostatSeries("prc_hicp_ainr",{coicop18:"TOTAL",unit:"RCH_A_AVG"}),
    // Moving 12-month average rate of change, used as a provisional value for the running year
    fetchEurostatSeries("prc_hicp_minr",{coicop18:"TOTAL",unit:"RCH_MV12MAVR",sinceTimePeriod:`${now.getFullYear()-1}-01`})
  ]);
  if(legacy.status!=="fulfilled"&&current.status!=="fulfilled"){
    throw current.reason||legacy.reason;
  }
  const annual={
    ...(legacy.status==="fulfilled"?legacy.value:{}),
    ...(current.status==="fulfilled"?current.value:{})
  };
  let provisional=null;
  if(monthly.status==="fulfilled"){
    const latest=Object.keys(monthly.value).sort().at(-1);
    if(latest){
      const [year,month]=latest.split("-").map(Number);
      if(!(String(year) in annual))provisional={year,month,rate:monthly.value[latest]};
    }
  }
  return {annual,provisional,fetchedAt:new Date().toISOString(),source:"eurostat"};
}

let inflationLoadPromise=null;
function loadInflationData({force=false}={}){
  if(inflationLoadPromise)return inflationLoadPromise;
  inflationLoadPromise=(async()=>{
    const cached=readInflationCache();
    const age=cached?.fetchedAt?Date.now()-new Date(cached.fetchedAt).getTime():Infinity;
    if(cached)applyInflationData(cached,"ok");
    if(cached&&!force&&age<INFLATION_CACHE_MAX_AGE_MS)return;
    if(!cached){state.inflation.status="loading";renderInflationViews();}
    try{
      const data=await fetchInflationData();
      localStorage.setItem(INFLATION_CACHE_KEY,JSON.stringify(data));
      applyInflationData(data,"ok");
    }catch(error){
      console.warn("Inflation data could not be loaded",error);
      if(cached)applyInflationData(cached,"stale");
      else state.inflation.status="error";
    }
  })().finally(()=>{
    inflationLoadPromise=null;
    renderInflationViews();
  });
  return inflationLoadPromise;
}

function renderInflationViews(){
  if(state.mode==="inflation")renderChart();
  if(state.records.length)renderYearList();
}

function inflationForYear(year){
  const rate=state.inflation.annual[String(year)];
  if(typeof rate==="number")return {rate,provisional:false};
  const p=state.inflation.provisional;
  if(p&&p.year===year&&typeof p.rate==="number")return {rate:p.rate,provisional:true,month:p.month};
  return null;
}

function realGrowth(nominalPct,inflationPct){
  if(typeof nominalPct!=="number"||typeof inflationPct!=="number")return null;
  return ((1+nominalPct/100)/(1+inflationPct/100)-1)*100;
}

function yearlySalaryAverages(records){
  const map=new Map();
  for(const record of records){
    const year=record.period?.year;
    if(!year)continue;
    if(!map.has(year))map.set(year,{gross:[],net:[]});
    const entry=map.get(year);
    const gross=getValue(record,"salary.gross_hruba_mzda");
    const net=getValue(record,"salary.net_cista_mzda_before_cuts");
    if(typeof gross==="number")entry.gross.push(gross);
    if(typeof net==="number")entry.net.push(net);
  }
  const avg=values=>values.length?values.reduce((a,b)=>a+b,0)/values.length:null;
  const out=new Map();
  for(const [year,entry] of map)out.set(year,{gross:avg(entry.gross),net:avg(entry.net)});
  return out;
}

function buildInflationRows(records,comparisonRecords=records){
  const averages=yearlySalaryAverages(records);
  const comparisonAverages=yearlySalaryAverages(comparisonRecords);
  const years=[...averages.keys()].sort((a,b)=>a-b);
  if(!years.length)return [];
  const rows=[];
  for(let year=years[0];year<=years.at(-1);year++){
    const current=averages.get(year),previous=comparisonAverages.get(year-1);
    const growth=key=>current?.[key]!=null&&previous?.[key]?(current[key]/previous[key]-1)*100:null;
    const inflation=inflationForYear(year);
    const nominalGross=growth("gross"),nominalNet=growth("net");
    rows.push({
      year,
      inflation:inflation?.rate??null,
      provisional:!!inflation?.provisional,
      provisionalMonth:inflation?.month??null,
      nominalGross,
      nominalNet,
      realGross:realGrowth(nominalGross,inflation?.rate),
      realNet:realGrowth(nominalNet,inflation?.rate)
    });
  }
  return rows;
}

function cumulativeInflationSummary(records){
  const averages=yearlySalaryAverages(records);
  const years=[...averages.keys()].filter(y=>averages.get(y).gross).sort((a,b)=>a-b);
  if(years.length<2)return null;
  const from=years[0],to=years.at(-1);
  let priceFactor=1;
  for(let year=from+1;year<=to;year++){
    const inflation=inflationForYear(year);
    if(!inflation)return null;
    priceFactor*=1+inflation.rate/100;
  }
  const grossFactor=averages.get(to).gross/averages.get(from).gross;
  return {from,to,gross:(grossFactor-1)*100,prices:(priceFactor-1)*100,real:(grossFactor/priceFactor-1)*100};
}

function inflationYearLabel(row){
  return row.provisional?`${row.year}*`:String(row.year);
}

function percentScale(values){
  // Round tick steps (1, 2, 2.5, 5 × 10^n) so that 0 % always lies on a grid line.
  return roundTickScale(values,true);
}

function roundTickScale(values,includeZero){
  let min=includeZero?Math.min(0,...values):Math.min(...values),max=includeZero?Math.max(0,...values):Math.max(...values);
  if(!values.length){min=0;max=1;}
  if(min===max){const pad=Math.abs(min)*.05||1;min-=pad;max+=pad;}
  const rough=(max-min)/6,magnitude=10**Math.floor(Math.log10(rough));
  const step=[1,2,2.5,5,10].map(f=>f*magnitude).find(candidate=>candidate>=rough);
  return {min:Math.floor(min/step)*step,max:Math.ceil(max/step)*step,step};
}

function drawInflation(records){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";svg.setAttribute("viewBox","0 0 1000 430");
  const legend=document.getElementById("chartLegend");
  const hasInflation=Object.keys(state.inflation.annual).length>0||!!state.inflation.provisional;
  if(!hasInflation){
    legend.textContent=state.inflation.status==="error"?t("inflationUnavailable"):t("inflationLoading");
    return;
  }
  if(state.inflationView==="matched"||state.inflationView==="real"){
    const series=salaryInflationSeries(records);
    if(series.rows.length<2){legend.textContent=t("inflationNoSalaryData");return;}
    const matched=state.inflationView==="matched";
    const definitions=matched?[
      {field:"actual",label:t("actualGross"),color:"#20a779"},
      {field:"matched",label:t("inflationMatchedGross").replace("{year}",series.base),color:"#d94f70",dashed:true}
    ]:[
      {field:"real",label:t("realGross").replace("{year}",series.priceYear),color:"#4f7cff"},
      {field:"actual",label:t("nominalGrossAvg"),color:"#9aa6b8",dashed:true}
    ];
    drawYearLines(series.rows,definitions);
    return;
  }
  drawInflationGrowth(records);
}

function drawInflationGrowth(records){
  const svg=document.getElementById("salaryChart");
  const legend=document.getElementById("chartLegend");
  const definitions=[
    {key:"pct.nominalGross",field:"nominalGross",label:t("nominalGrossGrowth"),color:"#20a779"},
    {key:"pct.inflation",field:"inflation",label:t("inflation"),color:"#d94f70"},
    {key:"pct.realGross",field:"realGross",label:t("realGrossGrowth"),color:"#4f7cff"}
  ];
  const rows=buildInflationRows(records,state.records);
  if(!rows.length){
    legend.textContent=t("inflationNoSalaryData");
    return;
  }
  const margin={left:74,right:28,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const values=[];
  for(const row of rows)for(const d of definitions)if(typeof row[d.field]==="number")values.push(row[d.field]);
  const scale=percentScale(values),y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight,baseline=y(0),groupWidth=plotWidth/rows.length;
  for(let value=scale.min;value<=scale.max+scale.step/2;value+=scale.step){
    const yy=y(value);
    svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:yy,y2:yy,class:"chart-grid-line"}));
    const label=svgEl("text",{x:margin.left-12,y:yy+4,"text-anchor":"end",class:"chart-axis-label"});
    label.textContent=`${Number(value.toFixed(2))} %`;
    svg.appendChild(label);
  }
  svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:baseline,y2:baseline,class:"chart-zero-line"}));
  rows.forEach((row,index)=>{
    const center=margin.left+groupWidth*index+groupWidth/2,innerWidth=Math.min(72,groupWidth*.82),barWidth=Math.max(4,innerWidth/definitions.length);
    const title=row.provisional?`${row.year} (${t("inflationProvisional")})`:String(row.year);
    definitions.forEach((d,di)=>{
      const value=row[d.field];
      if(typeof value!=="number")return;
      const top=value>=0?y(value):baseline,bottom=value>=0?baseline:y(value);
      const rect=svgEl("rect",{x:center-innerWidth/2+di*barWidth,y:top,width:barWidth-2,height:Math.max(1,bottom-top),rx:3,fill:d.color,opacity:row.provisional&&d.field!=="nominalGross"?.55:.92,class:"chart-bar"});
      bindChartTooltip(rect,title,d.label,value,d.key);
      svg.appendChild(rect);
    });
    const label=svgEl("text",{x:center,y:height-18,"text-anchor":"middle",class:"chart-axis-label"});
    label.textContent=inflationYearLabel(row);
    svg.appendChild(label);
  });
  legend.innerHTML="";
  for(const d of definitions){
    const item=document.createElement("span");item.className="legend-item";
    item.innerHTML=`<span class="legend-swatch" style="background:${d.color}"></span><span>${escapeHtml(d.label)}</span>`;
    legend.appendChild(item);
  }
}

function salaryInflationSeries(records){
  // Yearly average gross salary next to: the salary that would only have kept pace with
  // inflation since the first year, and the salary expressed in prices of the last year.
  const averages=yearlySalaryAverages(records);
  const years=[...averages.keys()].filter(y=>averages.get(y).gross).sort((a,b)=>a-b);
  if(!years.length)return {rows:[],base:null,priceYear:null,chainBroken:false};
  const base=years[0],last=years.at(-1);
  const level=new Map([[base,1]]);
  let chainBroken=false;
  for(let year=base+1;year<=last;year++){
    const inflation=inflationForYear(year);
    if(!inflation){chainBroken=true;break;}
    level.set(year,level.get(year-1)*(1+inflation.rate/100));
  }
  const priceYear=Math.max(...level.keys());
  const baseGross=averages.get(base).gross;
  const rows=[];
  for(let year=base;year<=priceYear;year++){
    const actual=averages.get(year)?.gross??null;
    rows.push({
      year,
      provisional:!!inflationForYear(year)?.provisional&&year!==base,
      actual,
      matched:baseGross*level.get(year),
      real:actual!=null?actual*level.get(priceYear)/level.get(year):null
    });
  }
  return {rows,base,priceYear,chainBroken};
}

function drawYearLines(rows,definitions){
  const svg=document.getElementById("salaryChart");
  const legend=document.getElementById("chartLegend");
  const margin={left:84,right:36,top:20,bottom:62},width=1000,height=430,plotWidth=width-margin.left-margin.right,plotHeight=height-margin.top-margin.bottom;
  const values=[];
  for(const row of rows)for(const d of definitions)if(typeof row[d.field]==="number")values.push(row[d.field]);
  const scale=roundTickScale(values,false);
  const x=i=>rows.length===1?margin.left+plotWidth/2:margin.left+i/(rows.length-1)*plotWidth;
  const y=v=>margin.top+(scale.max-v)/(scale.max-scale.min)*plotHeight;
  const axisFormat=new Intl.NumberFormat(state.language==="en"?"en-IE":"sk-SK",{style:"currency",currency:"EUR",maximumFractionDigits:0});
  for(let value=scale.min;value<=scale.max+scale.step/2;value+=scale.step){
    const yy=y(value);
    svg.appendChild(svgEl("line",{x1:margin.left,x2:width-margin.right,y1:yy,y2:yy,class:"chart-grid-line"}));
    const label=svgEl("text",{x:margin.left-12,y:yy+4,"text-anchor":"end",class:"chart-axis-label"});
    label.textContent=axisFormat.format(value);
    svg.appendChild(label);
  }
  for(const d of definitions){
    const points=[];
    rows.forEach((row,i)=>{
      const value=row[d.field];
      if(typeof value!=="number")return;
      points.push([x(i),y(value)]);
    });
    if(points.length>1)svg.appendChild(svgEl("polyline",{points:points.map(p=>p.join(",")).join(" "),fill:"none",stroke:d.color,"stroke-width":2.5,"stroke-dasharray":d.dashed?"7 5":"none","pointer-events":"none"}));
    rows.forEach((row,i)=>{
      const value=row[d.field];
      if(typeof value!=="number")return;
      const title=row.provisional?`${row.year} (${t("inflationProvisional")})`:String(row.year);
      const dot=svgEl("circle",{cx:x(i),cy:y(value),r:4,fill:"#fff",stroke:d.color,"stroke-width":2,class:"chart-data-point"});
      bindChartTooltip(dot,title,d.label,value,"salary.yearly");
      svg.appendChild(dot);
      const hit=svgEl("circle",{cx:x(i),cy:y(value),r:12,fill:"transparent",stroke:"none","pointer-events":"all",class:"chart-hit-point"});
      bindChartTooltip(hit,title,d.label,value,"salary.yearly");
      svg.appendChild(hit);
    });
  }
  rows.forEach((row,i)=>{
    const label=svgEl("text",{x:x(i),y:height-18,"text-anchor":"middle",class:"chart-axis-label"});
    label.textContent=inflationYearLabel(row);
    svg.appendChild(label);
  });
  legend.innerHTML="";
  for(const d of definitions){
    const item=document.createElement("span");item.className="legend-item";
    item.innerHTML=`<span class="legend-swatch${d.dashed?" legend-swatch-dashed":""}" style="--swatch:${d.color};background:${d.color}"></span><span>${escapeHtml(d.label)}</span>`;
    legend.appendChild(item);
  }
}

function setInflationView(view){
  if(!INFLATION_VIEWS.includes(view))return;
  state.inflationView=view;
  localStorage.setItem(INFLATION_VIEW_KEY,view);
  renderChart();
}

function renderInflationViewTabs(){
  const container=document.getElementById("inflationViewTabs");
  if(!container)return;
  container.hidden=state.mode!=="inflation";
  if(container.hidden)return;
  container.setAttribute("aria-label",t("inflationViewLabel"));
  const labels={growth:"inflationViewGrowth",matched:"inflationViewMatched",real:"inflationViewReal"};
  container.innerHTML="";
  for(const view of INFLATION_VIEWS){
    const button=document.createElement("button");
    button.type="button";
    button.className=`sub-tab-button${state.inflationView===view?" active":""}`;
    button.setAttribute("aria-pressed",state.inflationView===view?"true":"false");
    button.textContent=t(labels[view]);
    button.addEventListener("click",()=>setInflationView(view));
    container.appendChild(button);
  }
}

function inflationChartTitle(records){
  if(state.inflationView==="matched")return t("matchedTitle");
  if(state.inflationView==="real"){
    const series=salaryInflationSeries(records);
    return t("realTitle").replace("{year}",series.priceYear??"");
  }
  return t("inflationTitle");
}

function signedEuro(value){
  return `${value>=0?"+":"−"}${euro(Math.abs(value))}`;
}

function renderChartNote(){
  const note=document.getElementById("chartNote");
  if(!note)return;
  if(state.mode!=="inflation"){note.hidden=true;note.innerHTML="";return;}
  const parts=[];
  const records=getRangeRecords();
  const series=state.inflationView!=="growth"?salaryInflationSeries(records):null;
  const summary=state.inflationView==="growth"?cumulativeInflationSummary(records):null;
  const lastRow=series?.rows.at(-1),firstRow=series?.rows[0];
  if(state.inflationView==="matched"&&series.rows.length>1&&lastRow.actual!=null){
    parts.push(`<strong>${escapeHtml(t("matchedSummary")
      .replace("{base}",series.base).replace("{last}",inflationYearLabel(lastRow))
      .replace("{matched}",euro(lastRow.matched)).replace("{actual}",euro(lastRow.actual))
      .replace("{diff}",`${signedEuro(lastRow.actual-lastRow.matched)}, ${percent((lastRow.actual/lastRow.matched-1)*100)}`))}</strong>`);
  }
  if(state.inflationView==="real"&&series.rows.length>1&&lastRow.real!=null){
    parts.push(`<strong>${escapeHtml(t("realSummary")
      .replace(/\{last\}/g,inflationYearLabel(lastRow)).replace("{base}",series.base)
      .replace("{realBase}",euro(firstRow.real)).replace("{realLast}",euro(lastRow.real))
      .replace("{pct}",percent((lastRow.real/firstRow.real-1)*100)))}</strong>`);
  }
  if(series?.chainBroken)parts.push(`<span class="chart-note-warning">${escapeHtml(t("inflationChainBroken"))}</span>`);
  if(summary){
    parts.push(`<strong>${escapeHtml(t("inflationCumulative")
      .replace("{from}",summary.from).replace("{to}",summary.to)
      .replace("{gross}",percent(summary.gross)).replace("{prices}",percent(summary.prices)).replace("{real}",percent(summary.real)))}</strong>`);
  }
  const p=state.inflation.provisional;
  if(p)parts.push(escapeHtml(t("inflationProvisionalNote").replace("{year}",p.year).replace("{month}",`${state.language==="sk"?monthNames.sk[p.month-1].toLocaleLowerCase("sk"):monthNames.en[p.month-1]} ${p.year}`)));
  if(state.inflation.status==="stale")parts.push(`<span class="chart-note-warning">${escapeHtml(t("inflationStale"))}</span>`);
  if(state.inflation.fetchedAt){
    const date=new Intl.DateTimeFormat(state.language==="en"?"en-IE":"sk-SK",{dateStyle:"medium"}).format(new Date(state.inflation.fetchedAt));
    parts.push(`<a href="https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_ainr/default/table" target="_blank" rel="noopener">${escapeHtml(t("inflationSource").replace("{date}",date))}</a>`);
  }
  note.innerHTML=parts.map(part=>`<span>${part}</span>`).join("");
  note.hidden=parts.length===0;
}

function renderChart(){
  const svg=document.getElementById("salaryChart");svg.innerHTML="";
  renderChartNote();
  renderInflationViewTabs();
  let records=getRangeRecords(),definitions=getSelectedSeries();
  const title=document.getElementById("chartTitle");
  if(state.mode==="annual"){title.textContent=state.language==="sk"?"Ročné priemery":"Annual averages";drawAnnual(records,definitions);}
  else if(state.mode==="yearly-sums"){title.textContent=state.language==="sk"?"Ročné súčty":"Yearly sums";drawYearlySums(records);return;}
  else if(state.mode==="inflation"){title.textContent=inflationChartTitle(records);drawInflation(records);return;}
  else{title.textContent=state.language==="sk"?"Mesačný vývoj":"Monthly trend";drawTrend(records,definitions);}
  renderLegend(definitions);
}

function renderLegend(definitions){
  const legend=document.getElementById("chartLegend");legend.innerHTML="";
  if(!definitions.length){legend.textContent=state.language==="sk"?"Vyberte aspoň jednu sériu.":"Select at least one series.";return;}
  for(const d of definitions){const item=document.createElement("span");item.className="legend-item";item.innerHTML=`<span class="legend-swatch" style="background:${d.color}"></span><span>${escapeHtml(fieldLabel(d.key))}</span>`;legend.appendChild(item);}
}

function renderYearList(){
  const container=document.getElementById("yearList");container.innerHTML="";
  const periodRecords=getRangeRecords();
  const years=[...new Set(periodRecords.map(r=>r.period?.year).filter(Boolean))].sort((a,b)=>b-a);
  const inflationRows=new Map(buildInflationRows(periodRecords,state.records).map(row=>[row.year,row]));
  for(const year of years){
    const records=periodRecords.filter(r=>r.period?.year===year);
    const inflationRow=inflationRows.get(year);
    const gross=records.map(r=>getValue(r,"salary.gross_hruba_mzda")).filter(v=>typeof v==="number");
    const transfer=records.map(r=>getValue(r,"salary.net_payment_to_account")).filter(v=>typeof v==="number");
    const grossAvg=gross.length?gross.reduce((a,b)=>a+b,0)/gross.length:null;
    const grossSum=gross.length?gross.reduce((a,b)=>a+b,0):null;
    const transferSum=transfer.length?transfer.reduce((a,b)=>a+b,0):null;
    const details=document.createElement("details");details.className="year-card";
    details.open=false;
    details.innerHTML=`
      <summary>
        <span class="year-title">${year}</span>
        <span class="year-description">${records.length} ${t("availableMonths")}</span>
        <span class="year-stat"><span>${t("averageGrossYear")}</span><strong>${euro(grossAvg)}</strong></span>
        <span class="year-stat"><span>${t("grossYearSum")}</span><strong>${euro(grossSum)}</strong></span>
        <span class="year-stat"><span>${t("transferYearSum")}</span><strong>${euro(transferSum)}</strong></span>
        <span class="year-stat"><span>${t("inflation")}${inflationRow?.provisional?"*":""}</span><strong>${percent(inflationRow?.inflation)}</strong></span>
        <span class="year-stat"><span>${t("realGrossGrowth")}</span><strong class="${typeof inflationRow?.realGross==="number"?(inflationRow.realGross>=0?"value-positive":"value-negative"):""}">${percent(inflationRow?.realGross)}</strong></span>
      </summary>
      <div class="year-table-wrap">
        <table class="year-table">
          <thead><tr>
            <th>${t("month")}</th><th>${fieldLabel("salary.total_cost_celkova_cena_prace")}</th>
            <th>${fieldLabel("salary.gross_hruba_mzda")}</th><th>${fieldLabel("salary.net_payment_to_account")}</th>
            <th>${fieldLabel("salary.net_cista_mzda_before_cuts")}</th><th>${fieldLabel("components.project_premium")}</th>
            <th>${fieldLabel("components.bonus")}</th><th>${fieldLabel("components.overtime")}</th>
            <th>${fieldLabel("components.christmas_reward")}</th><th>${fieldLabel("components.other_reward")}</th>
            <th>${t("leaveBalanceColumn")}</th>
          </tr></thead><tbody></tbody>
        </table>
      </div>`;
    const tbody=details.querySelector("tbody");
    for(const record of records){
      const values=[
        monthNames[state.language][(record.period?.month||1)-1],
        getValue(record,"salary.total_cost_celkova_cena_prace"),
        getValue(record,"salary.gross_hruba_mzda"),
        getValue(record,"salary.net_payment_to_account"),
        getValue(record,"salary.net_cista_mzda_before_cuts"),
        getValue(record,"components.project_premium"),
        getValue(record,"components.bonus"),
        getValue(record,"components.overtime"),
        getValue(record,"components.christmas_reward"),
        getValue(record,"components.other_reward"),
        getValue(record,"leave.remaining_days")
      ];
      const row=document.createElement("tr");
      row.innerHTML=values.map((value,index)=>`<td>${index===0?escapeHtml(value):index===10?days(value):euro(value)}</td>`).join("");
      row.addEventListener("click",()=>openMonthDialog(record));
      tbody.appendChild(row);
    }
    container.appendChild(details);
  }
  const cards=[...container.querySelectorAll(".year-card")];
  const collapseAllButton=document.getElementById("collapseAllButton");
  if(collapseAllButton)collapseAllButton.textContent=cards.every(card=>!card.open)?t("expandAll"):t("collapseAll");
}

function detailRow(label,value,unit=null){
  const rendered=typeof value==="number"?unit==="days"?days(value):euro(value):value==null?"-":String(value);
  return `<div class="detail-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(rendered)}</strong></div>`;
}
async function openFolderPdf(record){
  if(!state.folderHandle) return;
  if(!await ensureFolderPermission(true)){
    showStatus(t("folderPermissionRequired"),"error");
    return;
  }
  try{
    const pdfDirectory=await getFolderDirectory("pdfs",false);
    const pdfHandle=await pdfDirectory.getFileHandle(`${periodKey(record)}.pdf`);
    const file=await pdfHandle.getFile();
    window.open(URL.createObjectURL(file),"_blank","noopener,noreferrer");
  }catch(error){
    console.warn(error);
    showStatus(`${t("noPdf")} ${error?.message||error}`,"error");
  }
}

let manualExistingRecord=null;

function manualFieldLabel(sectionKey,field){
  if(field.labelKey)return fieldLabel(field.labelKey);
  if(sectionKey==="employee"){
    return field.key==="personnel_number"
      ? (state.language==="sk"?"Osobné číslo":"Personnel number")
      : (state.language==="sk"?"Meno":"Name");
  }
  return fieldLabel(`${sectionKey}.${field.key}`);
}

function populateManualMonths(selectedMonth){
  const select=document.getElementById("manualMonth");
  if(!select)return;
  select.innerHTML="";
  for(let month=1;month<=12;month++){
    const option=document.createElement("option");
    option.value=String(month);
    option.textContent=monthNames[state.language][month-1];
    option.selected=month===Number(selectedMonth);
    select.appendChild(option);
  }
}

function updateManualPdfAttachment(){
  const name=document.getElementById("manualPdfName");
  const remove=document.getElementById("manualRemovePdf");
  if(!name)return;
  if(state.manualPdfProcessing){
    name.textContent=state.manualPdfProcessingText||t("cameraProcessing");
    name.disabled=true;
    name.removeAttribute("title");
    name.removeAttribute("aria-label");
  }else if(state.manualPdfRemoved){
    name.textContent=t("noPdfAttached");
    name.disabled=true;
    name.removeAttribute("title");
    name.removeAttribute("aria-label");
  }else if(state.manualPdfName){
    name.textContent=`${t("pdfAttached")}: ${state.manualPdfName}`;
    name.disabled=false;
    name.title=t("openPdf");
    name.setAttribute("aria-label",`${t("openPdf")}: ${state.manualPdfName}`);
  }else{
    name.textContent=t("noPdfAttached");
    name.disabled=true;
    name.removeAttribute("title");
    name.removeAttribute("aria-label");
  }
  if(remove)remove.hidden=state.manualPdfProcessing||state.manualPdfRemoved||!state.manualPdfName;
}

function setManualOcrProgress(percent,label){
  const wrap=document.getElementById("manualOcrProgress");
  const progressLabel=document.getElementById("manualOcrProgressLabel");
  const bar=document.getElementById("manualOcrProgressBar");
  const text=document.getElementById("manualOcrProgressPercent");
  const track=document.querySelector(".manual-ocr-progress-track");
  if(!wrap)return;
  const safePercent=Math.max(0,Math.min(100,Math.round(Number(percent)||0)));
  wrap.hidden=false;
  if(progressLabel)progressLabel.textContent=label||t("ocrPreparing");
  if(bar)bar.style.width=`${safePercent}%`;
  if(text)text.textContent=`${safePercent}%`;
  if(track){
    track.setAttribute("aria-valuenow",String(safePercent));
    track.setAttribute("aria-label",progressLabel?.textContent||t("ocrPreparing"));
  }
}

function hideManualOcrProgress(){
  const wrap=document.getElementById("manualOcrProgress");
  if(wrap)wrap.hidden=true;
  const bar=document.getElementById("manualOcrProgressBar");
  if(bar)bar.style.width="0";
  const text=document.getElementById("manualOcrProgressPercent");
  if(text)text.textContent="0%";
}

async function openManualAttachedPdf(){
  let file=state.manualPdfBlob instanceof Blob?state.manualPdfBlob:null;
  if(!file&&state.folderHandle&&state.manualPdfName){
    try{
      if(await ensureFolderPermission(true)){
        const year=Number(document.getElementById("manualYear").value);
        const month=Number(document.getElementById("manualMonth").value);
        if(Number.isInteger(year)&&Number.isInteger(month)){
          const pdfDirectory=await getFolderDirectory("pdfs",false);
          const pdfHandle=await pdfDirectory.getFileHandle(`${year}-${String(month).padStart(2,"0")}.pdf`);
          file=await pdfHandle.getFile();
          state.manualPdfBlob=file;
          state.manualPdfName=file.name||state.manualPdfName;
          updateManualPdfAttachment();
        }
      }
    }catch(error){
      console.warn(error);
      showStatus(`${t("noPdf")} ${error?.message||error}`,"error");
      return;
    }
  }
  if(!(file instanceof Blob)){
    showStatus(t("noPdf"),"error");
    return;
  }
  const url=URL.createObjectURL(file);
  const opened=window.open(url,"_blank");
  if(!opened){
    const link=document.createElement("a");
    link.href=url;
    link.target="_blank";
    link.rel="noopener noreferrer";
    link.hidden=true;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

function addManualCustomRow(sectionKey,name="",value="",inputType=null,fieldListOverride=null){
  const list=fieldListOverride||document.querySelector(`.manual-field-list[data-manual-section="${sectionKey}"]`);
  if(!list)return;
  const row=document.createElement("div");
  row.className="manual-custom-row";
  row.dataset.manualCustomRow="true";

  const nameInput=document.createElement("input");
  nameInput.type="text";
  nameInput.dataset.manualCustomName="true";
  nameInput.placeholder=t("manualFieldName");
  nameInput.value=name;

  const valueInput=document.createElement("input");
  valueInput.dataset.manualCustomValue="true";
  valueInput.placeholder=t("manualFieldValue");
  valueInput.value=typeof value==="number"&&Number.isFinite(value)?String(value):value==null?"":String(value);
  if(inputType==="number"||typeof value==="number"){
    valueInput.type="number";
    valueInput.step="0.01";
  }else{
    valueInput.type="text";
  }

  const removeButton=document.createElement("button");
  removeButton.type="button";
  removeButton.className="manual-custom-remove";
  removeButton.title=t("customFieldRemove");
  removeButton.setAttribute("aria-label",t("customFieldRemove"));
  removeButton.textContent="\u00d7";
  removeButton.addEventListener("click",()=>row.remove());

  row.append(nameInput,valueInput,removeButton);
  list.appendChild(row);
}

function renderManualSections(record){
  const container=document.getElementById("manualSections");
  if(!container)return;
  container.innerHTML="";

  for(const section of MANUAL_FIELD_SECTIONS){
    const sectionElement=document.createElement("section");
    sectionElement.className="manual-section";
    const heading=document.createElement("h4");
    const headingText=document.createElement("span");
    headingText.textContent=t(section.i18n);
    const addButton=document.createElement("button");
    addButton.type="button";
    addButton.className="manual-add-field";
    addButton.textContent=t("manualAddField");
    addButton.addEventListener("click",()=>{
      addManualCustomRow(section.key,"","",["salary","components","deductions","leave"].includes(section.key)?"number":"text",fieldList);
    });
    heading.append(headingText,addButton);

    const fieldList=document.createElement("div");
    fieldList.className="manual-field-list";
    fieldList.dataset.manualSection=section.key;

    for(const field of section.fields){
      const label=document.createElement("label");
      label.className="manual-field";
      const labelText=document.createElement("span");
      labelText.textContent=manualFieldLabel(section.key,field);
      const input=document.createElement("input");
      input.dataset.manualSection=section.key;
      input.dataset.manualKey=field.key;
      if(field.type==="number"){
        input.type="number";
        input.step="0.01";
        input.inputMode="decimal";
      }else{
        input.type="text";
      }
      const existingValue=record?.[section.key]?.[field.key];
      input.value=typeof existingValue==="number"&&Number.isFinite(existingValue)||typeof existingValue==="string"?String(existingValue):"";
      label.append(labelText,input);
      fieldList.appendChild(label);
    }

    const knownKeys=new Set(section.fields.map(field=>field.key));
    for(const [key,value] of Object.entries(record?.[section.key]||{})){
      if(knownKeys.has(key))continue;
      addManualCustomRow(section.key,key,value,["salary","components","deductions","leave"].includes(section.key)&&typeof value==="number"?"number":"text",fieldList);
    }

    sectionElement.append(heading,fieldList);
    container.appendChild(sectionElement);
  }
}

async function openManualDialog(year=null,month=null){
  const records=await dbGetAll();
  hideManualOcrProgress();
  clearManualOcrReview();
  const now=new Date();
  const selectedYear=Number(year||now.getFullYear());
  const selectedMonth=Number(month||now.getMonth()+1);
  const key=`${selectedYear}-${String(selectedMonth).padStart(2,"0")}`;
  const existing=records.find(record=>periodKey(record)===key)||null;
  manualExistingRecord=existing;

  populateManualMonths(selectedMonth);
  document.getElementById("manualYear").value=String(selectedYear);
  document.getElementById("manualYear").setCustomValidity("");

  state.manualPdfBlob=existing?.pdfBlob instanceof Blob?existing.pdfBlob:null;
  state.manualPdfName=existing?.source_pdf||existing?.pdfBlob?.name||"";
  if(!state.manualPdfName&&existing?.folderPdfAvailable)state.manualPdfName=`${key}.pdf`;
  state.manualPdfRemoved=false;
  state.manualPdfIsNew=false;
  state.manualPdfProcessing=false;
  state.manualPdfProcessingText="";
  updateManualPdfAttachment();
  renderManualSections(existing);

  const dialog=document.getElementById("manualDialog");
  if(!dialog.open){
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
  }

  document.getElementById("manualYear").focus();
}

function normalizeOcrSearchText(value){
  return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/\s+/g," ").trim();
}

function manualReviewFieldLabel(candidate){
  if(candidate.sectionKey==="period"){
    return candidate.key==="year"?t("manualYear"):t("manualMonth");
  }
  const section=MANUAL_FIELD_SECTIONS.find(item=>item.key===candidate.sectionKey);
  const field=section?.fields.find(item=>item.key===candidate.key);
  if(field)return manualFieldLabel(candidate.sectionKey,field);
  return fieldLabel(`${candidate.sectionKey}.${candidate.key}`);
}

function parsedReviewCandidates(parsed){
  const candidates=[];
  if(parsed.period?.year)candidates.push({sectionKey:"period",key:"year",value:parsed.period.year,numeric:true});
  if(parsed.period?.month)candidates.push({sectionKey:"period",key:"month",value:parsed.period.month,numeric:true});
  for(const section of MANUAL_FIELD_SECTIONS){
    const values=parsed?.[section.key];
    if(!values||typeof values!=="object")continue;
    for(const field of section.fields){
      const value=values[field.key];
      if(value===null||value===undefined||value==="")continue;
      candidates.push({sectionKey:section.key,key:field.key,value,numeric:field.type==="number"});
    }
  }
  return candidates;
}

function reviewLineMatchesValue(text,candidate){
  const normalized=normalizeOcrSearchText(text);
  if(candidate.sectionKey==="period"&&candidate.key==="month"){
    const month=Number(candidate.value);
    if(!Number.isInteger(month)||month<1||month>12)return false;
    const labels=[monthNames.sk[month-1],monthNames.en[month-1]];
    return labels.some(label=>normalized.includes(normalizeOcrSearchText(label)));
  }
  if(candidate.sectionKey==="period"&&candidate.key==="year"){
    return new RegExp(`(?:^|\\D)${candidate.value}(?:\\D|$)`).test(normalized);
  }
  if(!candidate.numeric)return normalized.includes(normalizeOcrSearchText(candidate.value));
  const values=decimalValues(text).map(parseDecimal).filter(Number.isFinite);
  return values.some(value=>Math.abs(value-Math.abs(Number(candidate.value)))<0.01);
}

function findReviewEvidence(candidate,reviewPages){
  const path=`${candidate.sectionKey}.${candidate.key}`;
  const patterns=(OCR_FIELD_PATTERNS[path]||manualReviewFieldLabel(candidate).split(/\s+/))
    .map(normalizeOcrSearchText)
    .filter(Boolean);
  let best=null;
  for(const page of reviewPages||[]){
    for(const line of page.lines||[]){
      const normalized=normalizeOcrSearchText(line.text);
      const labelHit=patterns.some(pattern=>normalized.includes(pattern));
      const valueHit=reviewLineMatchesValue(line.text,candidate);
      if(!labelHit&&!valueHit)continue;
      const confidence=Number(line.confidence)||0;
      const score=(labelHit?100:0)+(valueHit?140:0)+(labelHit&&valueHit?80:0)+confidence;
      if(!best||score>best.score){
        best={page,line,labelHit,valueHit,score,confidence:Math.max(0,Math.min(100,confidence-(labelHit?0:3)-(valueHit?0:18)))};
      }
    }
  }
  return best;
}

function cropManualReviewEvidence(page,bbox){
  if(!page?.canvas||!bbox)return "";
  const sourceWidth=page.canvas.width,sourceHeight=page.canvas.height;
  const marginX=30,marginY=22;
  const x0=Math.max(0,Math.floor(bbox.x0-marginX));
  const y0=Math.max(0,Math.floor(bbox.y0-marginY));
  const x1=Math.min(sourceWidth,Math.ceil(bbox.x1+marginX));
  const y1=Math.min(sourceHeight,Math.ceil(bbox.y1+marginY));
  const width=Math.max(1,x1-x0),height=Math.max(1,y1-y0);
  const output=document.createElement("canvas");
  const scale=Math.min(1,640/width);
  output.width=Math.max(1,Math.round(width*scale));
  output.height=Math.max(1,Math.round(height*scale));
  const context=output.getContext("2d");
  if(!context)return "";
  context.drawImage(page.canvas,x0,y0,width,height,0,0,output.width,output.height);
  return output.toDataURL("image/png");
}

function disposeManualReviewPages(pages){
  for(const page of pages||[]){
    if(page.canvas){
      page.canvas.width=0;
      page.canvas.height=0;
    }
  }
}

function manualReviewTarget(candidate){
  if(candidate.sectionKey==="period"){
    return document.getElementById(candidate.key==="year"?"manualYear":"manualMonth");
  }
  return document.querySelector(`[data-manual-section="${candidate.sectionKey}"][data-manual-key="${candidate.key}"]`);
}

function parseManualReviewCandidateValue(candidate,rawValue){
  if(candidate.numeric){
    const value=parseManualNumber(rawValue);
    if(value===null)return null;
    if(candidate.sectionKey==="period"&&candidate.key==="month"){
      if(!Number.isInteger(value)||value<1||value>12)return null;
    }
    if(candidate.sectionKey==="period"&&candidate.key==="year"){
      if(!Number.isInteger(value)||value<1990||value>2100)return null;
    }
    return value;
  }
  const value=String(rawValue??"").trim();
  return value||null;
}

function manualValuesEqual(left,right,candidate){
  if(candidate.numeric){
    const a=Number(left),b=Number(right);
    return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<0.0001;
  }
  return String(left??"").trim()===String(right??"").trim();
}

function applyManualReviewCandidate(candidate,value,{remember=true,onlyIfBlank=false}={}){
  const target=manualReviewTarget(candidate);
  if(!target)return false;
  if(onlyIfBlank&&String(target.value??"").trim()!=="")return false;
  if(remember)candidate.previousValue=target.value;
  target.value=String(value);
  candidate.appliedValue=String(value);
  return true;
}

function clearManualOcrReview(){
  state.manualOcrReviewCandidates=[];
  const panel=document.getElementById("manualOcrReview");
  const list=document.getElementById("manualOcrReviewList");
  if(list)list.innerHTML="";
  if(panel)panel.hidden=true;
}

function renderManualOcrReview(){
  const panel=document.getElementById("manualOcrReview");
  const list=document.getElementById("manualOcrReviewList");
  if(!panel||!list)return;
  list.innerHTML="";
  if(!state.manualOcrReviewCandidates.length){
    panel.hidden=true;
    return;
  }
  panel.hidden=false;

  state.manualOcrReviewCandidates.forEach((candidate,index)=>{
    const row=document.createElement("article");
    row.className="manual-ocr-review-row";

    const evidence=document.createElement("div");
    evidence.className="manual-ocr-evidence";
    if(candidate.evidenceCrop){
      const image=document.createElement("img");
      image.className="manual-ocr-evidence-img";
      image.src=candidate.evidenceCrop;
      image.alt=`${t("ocrReviewEvidence")}: ${manualReviewFieldLabel(candidate)}`;
      evidence.appendChild(image);
    }else{
      const empty=document.createElement("span");
      empty.className="manual-ocr-no-evidence";
      empty.textContent=t("ocrReviewNoEvidence");
      evidence.appendChild(empty);
    }
    const confidence=document.createElement("span");
    confidence.className=`manual-ocr-confidence${candidate.confidence>=90?" high":candidate.confidence>=70?" medium":""}`;
    confidence.textContent=`${t("ocrReviewConfidence")}: ${Math.round(candidate.confidence)}%`;
    evidence.appendChild(confidence);

    const editor=document.createElement("div");
    editor.className="manual-ocr-editor";
    const label=document.createElement("span");
    label.className="manual-ocr-field-name";
    label.textContent=manualReviewFieldLabel(candidate);
    const path=document.createElement("span");
    path.className="manual-ocr-field-path";
    path.textContent=`${candidate.sectionKey}.${candidate.key}`;
    const input=document.createElement("input");
    input.className="manual-ocr-value";
    input.type=candidate.numeric?"number":"text";
    if(candidate.numeric)input.step="0.01";
    input.value=String(candidate.value??"");
    input.setAttribute("aria-label",manualReviewFieldLabel(candidate));
    const approval=document.createElement("label");
    approval.className="manual-ocr-approval";
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=candidate.approved===true;
    const approvalText=document.createElement("span");
    approvalText.textContent=t("ocrReviewApprove");
    approval.append(checkbox,approvalText);
    if(candidate.autoApproved){
      const auto=document.createElement("span");
      auto.className="manual-ocr-auto";
      auto.textContent=t("ocrReviewAutoApproved");
      editor.append(label,path,input,approval,auto);
    }else{
      editor.append(label,path,input,approval);
    }

    checkbox.addEventListener("change",()=>{
      const target=manualReviewTarget(candidate);
      if(checkbox.checked){
        const value=parseManualReviewCandidateValue(candidate,input.value);
        if(value===null){
          checkbox.checked=false;
          input.focus();
          return;
        }
        candidate.value=value;
        candidate.approved=true;
        applyManualReviewCandidate(candidate,value,{remember:true});
      }else{
        candidate.approved=false;
        if(target&&candidate.appliedValue!==undefined&&manualValuesEqual(target.value,candidate.appliedValue,candidate)){
          target.value=candidate.previousValue??(candidate.sectionKey==="period"?"":target.value);
        }
      }
    });
    input.addEventListener("change",()=>{
      const value=parseManualReviewCandidateValue(candidate,input.value);
      if(value===null)return;
      candidate.value=value;
      if(candidate.approved)applyManualReviewCandidate(candidate,value,{remember:false});
    });

    row.append(evidence,editor);
    row.dataset.reviewIndex=String(index);
    list.appendChild(row);
  });
}

function buildManualOcrReview(parsed,reviewPages){
  const pages=reviewPages||[];
  const candidates=parsedReviewCandidates(parsed);
  for(const candidate of candidates){
    const evidence=findReviewEvidence(candidate,pages);
    candidate.confidence=evidence?.valueHit?evidence.confidence:0;
    candidate.evidenceCrop=evidence?.line&&evidence?.page
      ? cropManualReviewEvidence(evidence.page,evidence.line.bbox)
      : "";
    candidate.approved=false;
    candidate.autoApproved=false;
    const target=manualReviewTarget(candidate);
    const canAutoApprove= candidate.confidence>=OCR_AUTO_APPROVE_CONFIDENCE
      &&(candidate.sectionKey==="period"||(target&&String(target.value??"").trim()===""));
    if(canAutoApprove){
      candidate.autoApproved=true;
      candidate.approved=true;
      applyManualReviewCandidate(candidate,candidate.value,{remember:true});
    }
  }
  state.manualOcrReviewCandidates=candidates;
  disposeManualReviewPages(pages);
  renderManualOcrReview();
}

async function parseManualPhotoReview(file,pdfBlob){
  if(!(file instanceof Blob))return;
  const decoded=await decodeManualCameraImage(file);
  let worker=null;
  const pages=[];
  let canvas=null;
  const progressState={
    start:15,end:30,label:t("ocrLoadingModels"),onUpdate:setManualOcrProgress
  };
  try{
    setManualOcrProgress(15,t("ocrLoadingModels"));
    worker=await createTesseractWorker({progressState});
    const maxDimension=2400;
    const scale=Math.min(1,maxDimension/Math.max(decoded.width,decoded.height));
    canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(decoded.width*scale));
    canvas.height=Math.max(1,Math.round(decoded.height*scale));
    const context=canvas.getContext("2d",{alpha:false});
    if(!context)throw new Error("Canvas is unavailable");
    context.fillStyle="#ffffff";
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(decoded.source,0,0,canvas.width,canvas.height);
    setManualOcrProgress(35,t("ocrRecognizing"));
    const recognition=await recognizePdfPage(worker,canvas,pdfBlob?.name||file.name,true,{
      includeReview:true,
      progressState,
      progressStart:35,
      progressEnd:92,
      progressLabel:t("ocrRecognizing")
    });
    if(!recognition.text)throw new Error("NO_OCR_TEXT");
    const record=parsePayslipText(recognition.text,pdfBlob?.name||file.name,pdfBlob||null);
    pages.push({pageNumber:1,canvas,lines:recognition.lines,confidence:recognition.confidence});
    setManualOcrProgress(94,t("ocrReviewing"));
    return {record,pages};
  }catch(error){
    if(canvas){canvas.width=0;canvas.height=0;}
    throw error;
  }finally{
    decoded.cleanup();
    if(worker)await worker.terminate();
  }
}

async function applyManualPayslipPdf(file){
  if(!(file instanceof Blob))return;
  clearManualOcrReview();
  state.manualPdfBlob=file;
  state.manualPdfName=file.name||state.manualPdfName;
  state.manualPdfRemoved=false;
  state.manualPdfIsNew=true;
  state.manualPdfProcessing=true;
  state.manualPdfProcessingText=t("manualPdfParsing");
  updateManualPdfAttachment();
  setManualOcrProgress(3,t("ocrPreparing"));

  try{
    const result=await parsePdfForManualReview(file);
    buildManualOcrReview(result.record,result.reviewPages);
    setManualOcrProgress(100,t("ocrReviewing"));
    showStatus(t("manualPdfParsed"),"success");
  }catch(error){
    console.warn(error);
    showStatus(t("ocrReviewParseFailed"),"error");
  }finally{
    state.manualPdfProcessing=false;
    state.manualPdfProcessingText="";
    updateManualPdfAttachment();
    hideManualOcrProgress();
  }
}

function concatPdfBytes(parts){
  const total=parts.reduce((sum,part)=>sum+part.length,0);
  const result=new Uint8Array(total);
  let offset=0;
  for(const part of parts){
    result.set(part,offset);
    offset+=part.length;
  }
  return result;
}

async function decodeManualCameraImage(file){
  if(typeof createImageBitmap==="function"){
    try{
      const bitmap=await createImageBitmap(file,{imageOrientation:"from-image"});
      return {
        source:bitmap,
        width:bitmap.width,
        height:bitmap.height,
        cleanup:()=>bitmap.close?.()
      };
    }catch(error){
      try{
        const bitmap=await createImageBitmap(file);
        return {
          source:bitmap,
          width:bitmap.width,
          height:bitmap.height,
          cleanup:()=>bitmap.close?.()
        };
      }catch(bitmapError){
        console.warn("Camera bitmap decoding failed",bitmapError);
      }
    }
  }

  const objectUrl=URL.createObjectURL(file);
  const image=new Image();
  image.decoding="async";
  try{
    await new Promise((resolve,reject)=>{
      image.onload=resolve;
      image.onerror=()=>reject(new Error("Image could not be decoded"));
      image.src=objectUrl;
    });
    return {
      source:image,
      width:image.naturalWidth||image.width,
      height:image.naturalHeight||image.height,
      cleanup:()=>URL.revokeObjectURL(objectUrl)
    };
  }catch(error){
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

function canvasBlob(canvas){
  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>{
      if(blob)resolve(blob);
      else reject(new Error("JPEG conversion failed"));
    },"image/jpeg",0.92);
  });
}

function createCameraPdf(jpegBytes,imageWidth,imageHeight){
  const encoder=new TextEncoder();
  const parts=[];
  const offsets=new Array(6).fill(0);
  let length=0;

  const append=(bytes)=>{
    parts.push(bytes);
    length+=bytes.length;
  };
  const appendAscii=(text)=>append(encoder.encode(text));
  const addObject=(number,body)=>{
    offsets[number]=length;
    appendAscii(`${number} 0 obj\n`);
    append(body);
    appendAscii("\nendobj\n");
  };
  const formatPoint=(value)=>value.toFixed(2);

  appendAscii("%PDF-1.4\n");

  addObject(1,encoder.encode("<< /Type /Catalog /Pages 2 0 R >>"));

  const landscape=imageWidth>=imageHeight;
  const pageWidth=landscape?841.89:595.28;
  const pageHeight=landscape?595.28:841.89;
  addObject(2,encoder.encode("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));

  addObject(3,encoder.encode(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${formatPoint(pageWidth)} ${formatPoint(pageHeight)}] `+
    `/Resources << /ProcSet [/PDF /ImageC] /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`
  ));

  const imageHeader=encoder.encode(
    `<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} `+
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  addObject(4,concatPdfBytes([imageHeader,jpegBytes,encoder.encode("\nendstream")]));

  const margin=36;
  const scale=Math.min((pageWidth-margin*2)/imageWidth,(pageHeight-margin*2)/imageHeight);
  const drawWidth=imageWidth*scale;
  const drawHeight=imageHeight*scale;
  const x=(pageWidth-drawWidth)/2;
  const y=(pageHeight-drawHeight)/2;
  const content=encoder.encode(
    `q\n${formatPoint(drawWidth)} 0 0 ${formatPoint(drawHeight)} ${formatPoint(x)} ${formatPoint(y)} cm\n/Im0 Do\nQ\n`
  );
  addObject(5,concatPdfBytes([
    encoder.encode(`<< /Length ${content.length} >>\nstream\n`),
    content,
    encoder.encode("\nendstream")
  ]));

  const xrefOffset=length;
  appendAscii("xref\n0 6\n");
  appendAscii("0000000000 65535 f \n");
  for(let objectNumber=1;objectNumber<=5;objectNumber++){
    appendAscii(`${String(offsets[objectNumber]).padStart(10,"0")} 00000 n \n`);
  }
  appendAscii(
    `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  return new Blob([concatPdfBytes(parts)],{type:"application/pdf"});
}

async function cameraImageToPdf(file){
  const decoded=await decodeManualCameraImage(file);
  let canvas;
  try{
    const maxDimension=2400;
    const scale=Math.min(1,maxDimension/Math.max(decoded.width,decoded.height));
    const width=Math.max(1,Math.round(decoded.width*scale));
    const height=Math.max(1,Math.round(decoded.height*scale));
    canvas=document.createElement("canvas");
    canvas.width=width;
    canvas.height=height;
    const context=canvas.getContext("2d",{alpha:false});
    if(!context)throw new Error("Canvas is unavailable");
    context.fillStyle="#ffffff";
    context.fillRect(0,0,width,height);
    context.drawImage(decoded.source,0,0,width,height);
    const jpegBlob=await canvasBlob(canvas);
    const jpegBytes=new Uint8Array(await jpegBlob.arrayBuffer());
    return createCameraPdf(jpegBytes,width,height);
  }finally{
    decoded.cleanup();
  }
}

function parseManualNumber(value){
  const text=String(value??"").trim();
  if(!text)return null;
  const cleaned=text.replace(/\u00a0/g,"").replace(/\s/g,"").replace(",",".");
  const number=Number(cleaned);
  return Number.isFinite(number)?number:null;
}

function normalizeManualCustomKey(name){
  const trimmed=String(name||"").trim();
  if(!trimmed)return null;
  if(/^[A-Za-z_][A-Za-z0-9_]*$/.test(trimmed))return trimmed;
  const normalized=trimmed.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
  if(!normalized)return null;
  return /^[0-9]/.test(normalized)?`field_${normalized}`:normalized;
}

async function findManualExistingRecord(key){
  const records=await dbGetAll();
  const cached=records.find(record=>periodKey(record)===key)||null;
  let folderJsonExists=false;

  if(state.folderHandle){
    try{
      if(await ensureFolderPermission(false)){
        const recordsDirectory=await getFolderDirectory("records",false);
        await recordsDirectory.getFileHandle(`${key}.json`);
        folderJsonExists=true;
      }
    }catch(error){
      if(error?.name!=="NotFoundError")console.warn(error);
    }
  }

  return {cached,folderJsonExists,existing:cached||folderJsonExists};
}

async function removeManualFolderPdf(key){
  if(!state.manualPdfRemoved||!state.folderHandle)return;
  if(!await ensureFolderPermission(false))throw new Error(t("folderPermissionRequired"));
  try{
    const pdfDirectory=await getFolderDirectory("pdfs",false);
    await pdfDirectory.removeEntry(`${key}.pdf`);
  }catch(error){
    if(error?.name!=="NotFoundError")throw error;
  }
}

function downloadManualJson(record){
  const portable=toPortableRecord(record);
  const blob=new Blob([JSON.stringify(portable,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download=`${periodKey(record)}.json`;
  link.hidden=true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function collectManualRecord(){
  const yearInput=document.getElementById("manualYear");
  const monthInput=document.getElementById("manualMonth");
  const year=Number(yearInput.value);
  const month=Number(monthInput.value);
  if(!Number.isInteger(year)||year<1990||year>2100||!Number.isInteger(month)||month<1||month>12){
    yearInput.setCustomValidity(t("manualPeriodInvalid"));
    showStatus(t("manualPeriodInvalid"),"error");
    yearInput.reportValidity();
    return null;
  }
  yearInput.setCustomValidity("");

  const key=`${year}-${String(month).padStart(2,"0")}`;
  const record={
    id:key,
    document_type:"monthly_payslip",
    source_pdf:null,
    pdf_layout:"manual",
    period:{
      year,
      month,
      month_name:monthNames.sk[month-1]
    },
    employee:{},
    salary:{},
    components:{},
    deductions:{},
    leave:{},
    raw_labels:[]
  };

  for(const section of MANUAL_FIELD_SECTIONS){
    for(const field of section.fields){
      const input=document.querySelector(`[data-manual-section="${section.key}"][data-manual-key="${field.key}"]`);
      if(!input)continue;
      const text=String(input.value??"").trim();
      if(!text)continue;
      if(field.type==="number"){
        const number=parseManualNumber(text);
        if(number===null){
          input.focus();
          showStatus(t("manualPeriodInvalid"),"error");
          return null;
        }
        record[section.key][field.key]=number;
      }else{
        record[section.key][field.key]=text;
      }
    }

    const customRows=document.querySelectorAll(`.manual-field-list[data-manual-section="${section.key}"] .manual-custom-row`);
    const seen=new Set();
    for(const row of customRows){
      const nameInput=row.querySelector("[data-manual-custom-name]");
      const valueInput=row.querySelector("[data-manual-custom-value]");
      if(!nameInput||!valueInput)continue;
      const name=String(nameInput.value||"").trim();
      const value=String(valueInput.value??"").trim();
      if(!name&&!value)continue;
      if(!name){
        nameInput.focus();
        showStatus(t("manualFieldName"),"error");
        return null;
      }
      const customKey=normalizeManualCustomKey(name);
      if(!customKey){
        nameInput.focus();
        showStatus(t("manualFieldName"),"error");
        return null;
      }
      if(seen.has(customKey)||section.fields.some(field=>field.key===customKey)){
        nameInput.focus();
        showStatus(t("manualFieldName"),"error");
        return null;
      }
      seen.add(customKey);
      if(!value)continue;

      if(["salary","components","deductions","leave"].includes(section.key)){
        const number=parseManualNumber(value);
        if(number===null){
          valueInput.focus();
          showStatus(t("manualPeriodInvalid"),"error");
          return null;
        }
        record[section.key][customKey]=number;
      }else{
        record[section.key][customKey]=value;
      }
    }
  }

  if(manualExistingRecord&&periodKey(manualExistingRecord)===key&&manualExistingRecord.raw_labels?.length){
    record.raw_labels=[...manualExistingRecord.raw_labels];
  }

  if(!state.manualPdfRemoved&&state.manualPdfIsNew&&state.manualPdfBlob instanceof Blob){
    record.pdfBlob=state.manualPdfBlob;
    record.source_pdf=state.manualPdfName||state.manualPdfBlob.name||null;
  }else if(!state.manualPdfRemoved&&manualExistingRecord&&periodKey(manualExistingRecord)===key){
    if(state.manualPdfBlob instanceof Blob){
      record.pdfBlob=state.manualPdfBlob;
      record.source_pdf=state.manualPdfName||state.manualPdfBlob.name||null;
    }else if(manualExistingRecord.source_pdf){
      record.source_pdf=manualExistingRecord.source_pdf;
    }
  }
  record.folderPdfAvailable=!state.manualPdfRemoved&&Boolean(
    record.pdfBlob instanceof Blob||(
      manualExistingRecord&&periodKey(manualExistingRecord)===key&&manualExistingRecord.folderPdfAvailable
    )
  );

  return record;
}

async function saveManualRecord(closeAfterSave){
  const record=collectManualRecord();
  if(!record)return false;

  const key=periodKey(record);
  const existingInfo=await findManualExistingRecord(key);
  if(existingInfo.existing){
    const period=monthLabel(record);
    if(!window.confirm(t("manualReplaceConfirm").replace("{period}",period))){
      showStatus(t("manualSaveCanceled"),"success");
      return false;
    }
  }

  if(!state.manualPdfRemoved&&existingInfo.cached&&!state.manualPdfIsNew){
    if(existingInfo.cached.raw_labels?.length&&!record.raw_labels?.length){
      record.raw_labels=[...existingInfo.cached.raw_labels];
    }
    if(existingInfo.cached.pdfBlob instanceof Blob&&!record.pdfBlob){
      record.pdfBlob=existingInfo.cached.pdfBlob;
      record.source_pdf=existingInfo.cached.source_pdf||existingInfo.cached.pdfBlob.name||record.source_pdf||null;
    }else if(existingInfo.cached.source_pdf&&!record.source_pdf){
      record.source_pdf=existingInfo.cached.source_pdf;
    }
    if(existingInfo.cached.folderPdfAvailable){
      record.folderPdfAvailable=true;
    }
  }

  try{
    await removeManualFolderPdf(key);
    if(state.folderHandle){
      await syncRecordToFolder(record);
    }else{
      await dbPut(record);
      downloadManualJson(record);
    }
    await refreshData();
  }catch(error){
    console.error(error);
    showStatus(`${t("folderWriteError")}: ${error?.message||error}`,"error");
    return false;
  }

  if(closeAfterSave){
    document.getElementById("manualDialog").close();
  }
  showStatus(existingInfo.existing?t("manualRecordReplaced"):t("manualRecordSaved"),"success");
  return true;
}

function markdownInline(value){
  let html=escapeHtml(value);
  html=html.replace(/`([^`]+)`/g,"<code>$1</code>");
  html=html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(match,label,url)=>{
    const safeUrl=/^(https?:\/\/|mailto:|#|\.\/|\/)/i.test(url)||!/^[a-z][a-z0-9+.-]*:/i.test(url);
    if(!safeUrl)return label;
    const external=/^https?:\/\//i.test(url);
    return `<a href="${escapeHtml(url)}"${external?' target="_blank" rel="noopener noreferrer"':""}>${label}</a>`;
  });
  html=html.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  html=html.replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>");
  return html;
}

function markdownToHtml(markdown){
  const lines=String(markdown).replace(/\r/g,"").split("\n");
  let html="";
  let listType=null;
  let paragraph=[];

  const closeList=()=>{
    if(listType)html+=`</${listType}>`;
    listType=null;
  };
  const flushParagraph=()=>{
    if(!paragraph.length)return;
    html+=`<p>${paragraph.map(markdownInline).join(" ")}</p>`;
    paragraph=[];
  };

  for(let index=0;index<lines.length;index+=1){
    const line=lines[index];
    if(/^```/.test(line.trim())){
      flushParagraph();
      closeList();
      const code=[];
      index+=1;
      while(index<lines.length&&!/^```/.test(lines[index].trim())){
        code.push(lines[index]);
        index+=1;
      }
      html+=`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;
      continue;
    }

    if(!line.trim()){
      flushParagraph();
      closeList();
      continue;
    }

    const heading=line.match(/^(#{1,3})\s+(.+)$/);
    if(heading){
      flushParagraph();
      closeList();
      const level=heading[1].length;
      html+=`<h${level}>${markdownInline(heading[2])}</h${level}>`;
      continue;
    }

    if(/^(-{3,}|\*{3,})$/.test(line.trim())){
      flushParagraph();
      closeList();
      html+="<hr>";
      continue;
    }

    if(/^>\s?/.test(line)){
      flushParagraph();
      closeList();
      html+=`<blockquote>${markdownInline(line.replace(/^>\s?/,""))}</blockquote>`;
      continue;
    }

    const unordered=line.match(/^[-*]\s+(.+)$/);
    if(unordered){
      flushParagraph();
      if(listType!=="ul"){
        closeList();
        listType="ul";
        html+="<ul>";
      }
      html+=`<li>${markdownInline(unordered[1])}</li>`;
      continue;
    }

    const ordered=line.match(/^\d+[.)]\s+(.+)$/);
    if(ordered){
      flushParagraph();
      if(listType!=="ol"){
        closeList();
        listType="ol";
        html+="<ol>";
      }
      html+=`<li>${markdownInline(ordered[1])}</li>`;
      continue;
    }

    flushParagraph();
    closeList();
    paragraph=[line.trim()];
  }

  flushParagraph();
  closeList();
  return html;
}

async function openReadmeDialog(){
  const dialog=document.getElementById("readmeDialog");
  const content=document.getElementById("readmeDialogContent");
  content.innerHTML=`<div class="readme-loading">${escapeHtml(t("readmeLoading"))}</div>`;
  if(!dialog.open){
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
  }

  try{
    const response=await fetch("./README.md",{cache:"no-store"});
    if(!response.ok)throw new Error(`${response.status} ${response.statusText}`.trim());
    const markdown=await response.text();
    content.innerHTML=markdownToHtml(markdown);
  }catch(error){
    content.innerHTML=`<div class="readme-error">${escapeHtml(t("readmeError"))}<br><small>${escapeHtml(error?.message||error)}</small></div>`;
  }
}

function openMonthDialog(record){
  const dialog=document.getElementById("monthDialog");
  document.getElementById("dialogTitle").textContent=monthLabel(record);
  document.getElementById("dialogEyebrow").textContent=record.pdf_layout==="historical"?t("monthFormatHistorical"):record.source_pdf||t("monthDetails");

  const pdfButton=record.pdfBlob
    ? `<button class="pdf-button" id="openPdfButton" type="button">${escapeHtml(t("openPdf"))}</button>`
    : record.folderPdfAvailable && state.folderHandle
      ? `<button class="pdf-button" id="openPdfButton" type="button">${escapeHtml(t("openPdf"))}</button>`
      : `<span class="pdf-unavailable">${escapeHtml(t("noPdf"))}</span>`;

  const salaryRows=Object.entries(record.salary||{}).map(([k,v])=>detailRow(fieldLabel(`salary.${k}`),v)).join("");
  const componentRows=Object.entries(record.components||{}).map(([k,v])=>detailRow(fieldLabel(`components.${k}`),v)).join("");
  const deductionRows=Object.entries(record.deductions||{}).map(([k,v])=>detailRow(fieldLabel(`deductions.${k}`),v)).join("");
  const leaveRows=Object.entries(record.leave||{}).map(([k,v])=>detailRow(fieldLabel(`leave.${k}`),v,"days")).join("");
  const rawLabels=(record.raw_labels||[]).map(v=>`<li>${escapeHtml(v)}</li>`).join("");

  document.getElementById("dialogContent").innerHTML=`
    <div class="dialog-actions">${pdfButton}</div>
    <div class="dialog-grid">
      <section class="dialog-section"><h4>${t("salarySection")}</h4>${salaryRows||`<div class="empty-state">${t("noEntry")}</div>`}</section>
      <section class="dialog-section"><h4>${t("componentsSection")}</h4>${componentRows||`<div class="empty-state">${t("noEntry")}</div>`}</section>
      <section class="dialog-section"><h4>${t("deductionsSection")}</h4>${deductionRows||`<div class="empty-state">${t("noEntry")}</div>`}<h4>${t("leaveSection")}</h4>${leaveRows||`<div class="empty-state">${t("noEntry")}</div>`}</section>
    </div>
    ${rawLabels?`<section class="dialog-section"><h4>${t("rawLabels")}</h4><ul class="raw-labels">${rawLabels}</ul></section>`:""}
    <details class="json-details"><summary>${t("originalJson")}</summary><pre>${escapeHtml(JSON.stringify(toPortableRecord(record),null,2))}</pre></details>`;

  const openPdfButton=document.getElementById("openPdfButton");
  if(openPdfButton&&record.pdfBlob){openPdfButton.addEventListener("click",()=>window.open(URL.createObjectURL(record.pdfBlob),"_blank","noopener,noreferrer")); }
  if(openPdfButton&&!record.pdfBlob&&record.folderPdfAvailable){openPdfButton.addEventListener("click",()=>openFolderPdf(record));}
  dialog.showModal?.();
}

function applyLanguage(){
  document.documentElement.lang=state.language;
  document.title=state.language==="sk"?"Mzdy – browser dashboard":"Salary – browser dashboard";
  for(const el of document.querySelectorAll("[data-i18n]")){const key=el.dataset.i18n;if(I18N[state.language][key])el.textContent=I18N[state.language][key];}
  for(const el of document.querySelectorAll("[data-i18n-title]")){
    const key=el.dataset.i18nTitle;
    if(I18N[state.language][key])el.title=I18N[state.language][key];
  }
  for(const el of document.querySelectorAll("[data-i18n-aria-label]")){
    const key=el.dataset.i18nAriaLabel;
    if(I18N[state.language][key])el.setAttribute("aria-label",I18N[state.language][key]);
  }
  const loadingText=document.getElementById("loadingText");
  if(loadingText)loadingText.textContent=t("loading");
  const periodControl=document.querySelector(".period-control");
  if(periodControl)periodControl.setAttribute("aria-label",t("period"));
  const periodFromSelect=document.getElementById("periodFromSelect");
  const periodToSelect=document.getElementById("periodToSelect");
  if(periodFromSelect)periodFromSelect.setAttribute("aria-label",t("periodFrom"));
  if(periodToSelect)periodToSelect.setAttribute("aria-label",t("periodTo"));
  const cameraButton=document.getElementById("manualTakePhoto");
  if(cameraButton){
    cameraButton.title=t("takePhoto");
    cameraButton.setAttribute("aria-label",t("takePhoto"));
  }
  const manualDialog=document.getElementById("manualDialog");
  if(manualDialog?.open){
    const selectedMonth=document.getElementById("manualMonth").value;
    populateManualMonths(selectedMonth);
    updateManualPdfAttachment();
    const sectionElements=[...document.querySelectorAll("#manualSections .manual-section")];
    sectionElements.forEach((sectionElement,index)=>{
      const section=MANUAL_FIELD_SECTIONS[index];
      if(!section)return;
      const headingText=sectionElement.querySelector("h4>span");
      if(headingText)headingText.textContent=t(section.i18n);
      const addButton=sectionElement.querySelector(".manual-add-field");
      if(addButton)addButton.textContent=t("manualAddField");
      for(const field of section.fields){
        const input=sectionElement.querySelector(`[data-manual-section="${section.key}"][data-manual-key="${field.key}"]`);
        const labelText=input?.closest(".manual-field")?.querySelector("span");
        if(labelText)labelText.textContent=manualFieldLabel(section.key,field);
      }
      for(const nameInput of sectionElement.querySelectorAll("[data-manual-custom-name]")){
        nameInput.placeholder=t("manualFieldName");
      }
      for(const valueInput of sectionElement.querySelectorAll("[data-manual-custom-value]")){
        valueInput.placeholder=t("manualFieldValue");
      }
      for(const removeButton of sectionElement.querySelectorAll(".manual-custom-remove")){
        removeButton.title=t("customFieldRemove");
        removeButton.setAttribute("aria-label",t("customFieldRemove"));
      }
    });
    renderManualOcrReview();
  }
  renderChartTabs();
  applySidebarCollapsedState();
  document.getElementById("langSk").classList.toggle("active",state.language==="sk");
  document.getElementById("langEn").classList.toggle("active",state.language==="en");
  if(state.records.length){
    state.series=buildSeries(state.records);
    renderSeriesControls();
    renderKpis();
    renderChart();
    renderYearList();
    populateRangeOptions();
  }else{
    renderChart();
  }
}

function showStatus(text,type=""){
  const status=document.getElementById("importStatus");
  status.hidden=false;
  status.className=`import-status ${type}`;
  status.textContent=text;
}

async function refreshData({showProgress=false}={}){
  if(showProgress)setLoadingProgress(0,4,t("loadingProgress"));
  const cachedRecords=await dbGetAll();
  if(showProgress)setLoadingProgress(1,4,t("loadingProgress"));
  const normalizedRecords=await normalizeCacheRecords(cachedRecords);
  if(showProgress)setLoadingProgress(2,4,t("loadingProgress"));
  let cacheNeedsReplacement=normalizedRecords.length!==cachedRecords.length
    ||normalizedRecords.some((record,index)=>periodKey(record)!==periodKey(cachedRecords[index]));
  if(state.folderHandle){
    for(const record of normalizedRecords){
      if(record.folderPdfAvailable&&record.pdfBlob instanceof Blob){
        delete record.pdfBlob;
        cacheNeedsReplacement=true;
      }
    }
  }
  if(cacheNeedsReplacement)await dbReplaceAll(normalizedRecords);
  if(showProgress)setLoadingProgress(3,4,t("loadingProgress"));
  state.records=normalizedRecords;
  state.records=sortRecords(state.records);
  await updateDataFolderButton();
  state.series=buildSeries(state.records);
  const validKeys=new Set(state.series.map(s=>s.key));
  if(localStorage.getItem(CHART_VISIBLE_SERIES_KEY)===null){
    if(validKeys.size>0){
      const defaultSalarySeries=new Set(DEFAULT_SALARY_SERIES);
      state.selectedSeries=new Set([...validKeys].filter(key=>defaultSalarySeries.has(key)));
      saveVisibleSeries();
    }
  }else{
    for(const key of [...state.selectedSeries])if(!validKeys.has(key))state.selectedSeries.delete(key);
    saveVisibleSeries();
  }
  if(!state.records.length){
    document.getElementById("sourceStatus").textContent=state.folderHandle
      ? `${t("folderName")}: ${state.folderName} | 0`
      : `${t("folderDataStatus")} | 0`;
  }else{
    const years=new Set(state.records.map(r=>r.period?.year).filter(Boolean));
    const countStatus=t("sourceStatus").replace("{count}",String(state.records.length)).replace("{years}",String(years.size));
    document.getElementById("sourceStatus").textContent=state.folderHandle
      ? `${t("folderName")}: ${state.folderName} | ${countStatus}`
      : `${t("folderDataStatus")} | ${countStatus}`;
  }
  populateRangeOptions();
  renderSeriesControls();
  renderKpis();
  renderChart();
  renderYearList();
  applyLanguage();
  if(showProgress)setLoadingProgress(4,4,t("loadingProgress"));
}

function mergeMissingNumericFields(target,source){
  if(!target||!source)return false;
  let changed=false;
  for(const section of ["salary","components","deductions","leave"]){
    if(!target[section]||typeof target[section]!=="object")target[section]={};
    const sourceSection=source[section];
    if(!sourceSection||typeof sourceSection!=="object")continue;
    for(const [key,value] of Object.entries(sourceSection)){
      if((typeof target[section][key]!=="number"||!Number.isFinite(target[section][key]))&&typeof value==="number"&&Number.isFinite(value)){
        target[section][key]=value;
        changed=true;
      }
    }
  }
  return changed;
}

async function handlePdfFiles(files){
  if(!files.length){
    clearLoadingProgress();
    return;
  }
  showStatus(t("pdfLoading"));
  let success=0;
  let skipped=0;
  const eligibleFiles=[...files].filter(file=>file.name.toLowerCase().endsWith(".pdf"));
  const ocrMultiPass=document.getElementById("pdfOcrMultiPass")?.checked===true;
  setLoadingProgress(0,eligibleFiles.length);
  for(let index=0;index<eligibleFiles.length;index++){
    const file=eligibleFiles[index];
    if(!file.name.toLowerCase().endsWith(".pdf"))continue;
    try{
      const record=await parsePdf(file,{ocrMultiPass});
      record.id=recordId(record);
      if(!record.id||!isValidMonthlyRecord(record)){skipped++;continue;}
      const existing=await dbGetAll();
      const current=existing.find(item=>periodKey(item)===record.id);
      if(current){
        let changed=mergeMissingNumericFields(current,record);
        if(!current.source_pdf&&record.source_pdf){current.source_pdf=record.source_pdf;changed=true;}
        if(!current.pdf_layout&&record.pdf_layout){current.pdf_layout=record.pdf_layout;changed=true;}
        if(!current.pdfBlob&&record.pdfBlob instanceof Blob){current.pdfBlob=record.pdfBlob;changed=true;}
        if(changed){
          if(state.folderHandle)await syncRecordToFolder(current);
          else await dbPut(current);
          success++;
        }else{
          skipped++;
        }
      }else{
        if(state.folderHandle)await syncRecordToFolder(record);
        else await dbPut(record);
        success++;
      }
    }catch(error){
      if(error?.code==="NOT_MONTHLY_PAYSLIP"){skipped++;continue;}
      console.warn(error);
      const prefix=state.folderHandle?t("folderWriteError"):t("pdfImported");
      showStatus(`${prefix}: ${error?.message||error}`,"error");
    }
    setLoadingProgress(index+1,eligibleFiles.length);
  }
  await refreshData();
  if(success===files.length&&skipped===0){
    const folderStatus=state.folderHandle?` | ${t("folderWriteOk")}: ${state.folderName}`:"";
    showStatus(`${t("pdfImported")}: ${success}/${files.length}${folderStatus}`,"success");
  }else{
    const details=skipped?` | ${t("pdfSkipped")}: ${skipped}`:"";
    showStatus(`${t("pdfImported")}: ${success}/${files.length}${details}`,"success");
  }
}

async function handleJsonFiles(files){
  if(!files.length){
    clearLoadingProgress();
    return;
  }
  let success=0;
  let skipped=0;
  const jsonFiles=[...files];
  setLoadingProgress(0,jsonFiles.length);
  for(let index=0;index<jsonFiles.length;index++){
    const file=jsonFiles[index];
    try{
      const data=JSON.parse(await file.text());
      const records=Array.isArray(data)?data:[data];
      for(let recordIndex=0;recordIndex<records.length;recordIndex++){
        const record=records[recordIndex];
        if(!isValidMonthlyRecord(record))continue;
        record.id=periodKey(record);
        const existing=await dbGetAll();
        const current=existing.find(item=>periodKey(item)===record.id);
        if(current){
          mergeMissingNumericFields(record,current);
          if(current.pdfBlob instanceof Blob)record.pdfBlob=current.pdfBlob;
          record.folderPdfAvailable=current.folderPdfAvailable||record.folderPdfAvailable||record.pdfBlob instanceof Blob;
          const before=JSON.stringify(toPortableRecord(current));
          const after=JSON.stringify(toPortableRecord(record));
          if(before===after){
            skipped++;
            continue;
          }
        }
        if(state.folderHandle)await syncRecordToFolder(record);
        else await dbPut(record);
        success++;
      }
    }catch(error){
      console.warn(error);
      const prefix=state.folderHandle?t("folderWriteError"):t("jsonImported");
      showStatus(`${prefix}: ${error?.message||error}`,"error");
    }
    setLoadingProgress(index+1,jsonFiles.length);
  }
  await refreshData();
  if(success||skipped){
    const folderStatus=state.folderHandle?` | ${t("folderWriteOk")}: ${state.folderName}`:"";
    const details=skipped?` | ${t("pdfSkipped")}: ${skipped}`:"";
    showStatus(`${t("jsonImported")}: ${success}${details}${folderStatus}`,"success");
  }
}

document.getElementById("langSk").addEventListener("click",()=>{state.language="sk";localStorage.setItem("salary-client-language","sk");applyLanguage();});
document.getElementById("langEn").addEventListener("click",()=>{state.language="en";localStorage.setItem("salary-client-language","en");applyLanguage();});
document.getElementById("toggleAllSeries").addEventListener("click",()=>{
  if(state.selectedSeries.size===state.series.length){
    state.selectedSeries.clear();
  }else{
    state.selectedSeries=new Set(state.series.map(s=>s.key));
  }
  saveVisibleSeries();
  renderSeriesControls();
  renderChart();
});
document.getElementById("periodFromSelect").addEventListener("change",()=>applyPeriodSelection("from"));
document.getElementById("periodToSelect").addEventListener("change",()=>applyPeriodSelection("to"));
document.getElementById("collapseAllButton").addEventListener("click",event=>{
  const cards=[...document.querySelectorAll(".year-card")],allClosed=cards.every(card=>!card.open);
  cards.forEach(card=>card.open=allClosed);
  event.target.textContent=allClosed?t("collapseAll"):t("expandAll");
});
document.getElementById("dialogClose").addEventListener("click",()=>document.getElementById("monthDialog").close());
document.getElementById("monthDialog").addEventListener("click",event=>{if(event.target===event.currentTarget)event.currentTarget.close();});
document.getElementById("manualDialogClose").addEventListener("click",()=>document.getElementById("manualDialog").close());
document.getElementById("manualDialog").addEventListener("click",event=>{if(event.target===event.currentTarget)event.currentTarget.close();});
document.getElementById("manualDialog").addEventListener("close",()=>{
  clearManualOcrReview();
  hideManualOcrProgress();
});
document.getElementById("brandButton").addEventListener("click",openReadmeDialog);
document.getElementById("readmeDialogClose").addEventListener("click",()=>document.getElementById("readmeDialog").close());
document.getElementById("readmeDialog").addEventListener("click",event=>{if(event.target===event.currentTarget)event.currentTarget.close();});

const pdfInput=document.getElementById("importPdfInput");
const pdfOcrMultiPass=document.getElementById("pdfOcrMultiPass");
pdfOcrMultiPass.checked=localStorage.getItem(PDF_OCR_MULTI_PASS_KEY)==="true";
pdfOcrMultiPass.addEventListener("change",()=>{
  localStorage.setItem(PDF_OCR_MULTI_PASS_KEY,String(pdfOcrMultiPass.checked));
});
pdfInput.addEventListener("change",()=>withLoading(t("pdfLoading"),()=>handlePdfFiles([...pdfInput.files])).finally(()=>pdfInput.value=""));
const jsonInput=document.getElementById("importJsonInput");
jsonInput.addEventListener("change",()=>withLoading(t("jsonImported"),()=>handleJsonFiles([...jsonInput.files])).finally(()=>jsonInput.value=""));
const manualPdfInput=document.getElementById("manualPdfInput");
document.getElementById("manualAttachPdf").addEventListener("click",()=>{
  manualPdfInput.value="";
  manualPdfInput.click();
});
manualPdfInput.addEventListener("change",()=>{
  const file=[...manualPdfInput.files].find(item=>item.type==="application/pdf"||item.name.toLowerCase().endsWith(".pdf"));
  if(file){
    void applyManualPayslipPdf(file);
  }
  manualPdfInput.value="";
});
document.getElementById("manualPdfName").addEventListener("click",()=>openManualAttachedPdf());
const manualCameraInput=document.getElementById("manualCameraInput");
document.getElementById("manualTakePhoto").addEventListener("click",()=>{
  manualCameraInput.value="";
  manualCameraInput.click();
});
manualCameraInput.addEventListener("change",async()=>{
  const file=[...manualCameraInput.files].find(item=>item.type.startsWith("image/")||/\.(jpe?g|png|webp)$/i.test(item.name));
  if(!file){
    manualCameraInput.value="";
    return;
  }
  state.manualPdfRemoved=false;
  state.manualPdfProcessing=true;
  state.manualPdfProcessingText=t("cameraProcessing");
  clearManualOcrReview();
  updateManualPdfAttachment();
  setManualOcrProgress(5,t("cameraProcessing"));
  try{
    const pdfBlob=await cameraImageToPdf(file);
    const year=Number(document.getElementById("manualYear").value)||new Date().getFullYear();
    const month=Number(document.getElementById("manualMonth").value)||new Date().getMonth()+1;
    const key=`${year}-${String(month).padStart(2,"0")}`;
    state.manualPdfBlob=new File([pdfBlob],`camera-${key}-${Date.now()}.pdf`,{type:"application/pdf"});
    state.manualPdfName=state.manualPdfBlob.name;
    state.manualPdfIsNew=true;
    state.manualPdfProcessingText=t("manualPdfParsing");
    updateManualPdfAttachment();
    setManualOcrProgress(15,t("ocrPreparing"));
    try{
      const result=await parseManualPhotoReview(file,state.manualPdfBlob);
      buildManualOcrReview(result.record,result.pages);
      setManualOcrProgress(100,t("ocrReviewing"));
      showStatus(t("manualPdfParsed"),"success");
    }catch(error){
      console.warn(error);
      showStatus(t("ocrReviewParseFailed"),"error");
    }
  }catch(error){
    console.warn(error);
    showStatus(`${t("cameraPdfError")} ${error?.message||error}`,"error");
  }finally{
    state.manualPdfProcessing=false;
    state.manualPdfProcessingText="";
    updateManualPdfAttachment();
    hideManualOcrProgress();
    manualCameraInput.value="";
  }
});
document.getElementById("manualRemovePdf").addEventListener("click",()=>{
  clearManualOcrReview();
  hideManualOcrProgress();
  state.manualPdfBlob=null;
  state.manualPdfName="";
  state.manualPdfRemoved=true;
  state.manualPdfIsNew=false;
  state.manualPdfProcessing=false;
  state.manualPdfProcessingText="";
  updateManualPdfAttachment();
});
document.getElementById("manualYear").addEventListener("change",()=>{
  const year=Number(document.getElementById("manualYear").value);
  const month=Number(document.getElementById("manualMonth").value);
  if(Number.isInteger(year)&&year>=1990&&year<=2100&&Number.isInteger(month)&&month>=1&&month<=12){
    void openManualDialog(year,month);
  }
});
document.getElementById("manualMonth").addEventListener("change",()=>{
  const year=Number(document.getElementById("manualYear").value);
  const month=Number(document.getElementById("manualMonth").value);
  if(Number.isInteger(year)&&year>=1990&&year<=2100&&Number.isInteger(month)&&month>=1&&month<=12){
    void openManualDialog(year,month);
  }
});
document.getElementById("manualForm").addEventListener("submit",async event=>{
  event.preventDefault();
  await saveManualRecord(true);
});
document.getElementById("manualNextButton").addEventListener("click",async()=>{
  const year=Number(document.getElementById("manualYear").value);
  const month=Number(document.getElementById("manualMonth").value);
  if(!await saveManualRecord(false))return;
  let nextMonth=month+1,nextYear=year;
  if(nextMonth>12){nextMonth=1;nextYear+=1;}
  if(nextYear>2100)return;
  await openManualDialog(nextYear,nextMonth);
  showStatus(t("manualNextSaved"),"success");
});
document.getElementById("selectDataFolderButton").addEventListener("click",()=>withLoading(t("syncLoading"),()=>selectDataFolder()));
document.getElementById("syncFolderButton").addEventListener("click",()=>withLoading(t("syncLoading"),()=>syncSelectedFolder()));

const importMenuButton=document.getElementById("importMenuButton");
const importMenu=document.getElementById("importMenu");
function setImportMenu(open){
  importMenu.hidden=!open;
  importMenuButton.setAttribute("aria-expanded",String(open));
}
importMenuButton.addEventListener("click",event=>{
  event.stopPropagation();
  setImportMenu(importMenu.hidden);
});
document.getElementById("importPdfButton").addEventListener("click",()=>{
  setImportMenu(false);
  pdfInput.click();
});
document.getElementById("importJsonButton").addEventListener("click",()=>{
  setImportMenu(false);
  jsonInput.click();
});
document.getElementById("importManualButton").addEventListener("click",()=>{
  setImportMenu(false);
  void openManualDialog();
});
document.addEventListener("click",event=>{
  if(!event.target.closest(".header-import"))setImportMenu(false);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")setImportMenu(false);
});
document.getElementById("sidebarToggleButton").addEventListener("click",toggleSidebar);

function initializeHeaderPosition(){
  const header=document.querySelector(".topbar");
  const updatePosition=()=>{
    header.classList.toggle("topbar-scrolls",header.getBoundingClientRect().height>window.innerHeight*.2);
  };
  new ResizeObserver(updatePosition).observe(header,{box:"border-box"});
  window.addEventListener("resize",updatePosition);
  updatePosition();
}

let installPromptEvent=null;

async function requestPersistentStorage(){
  if(!navigator.storage?.persist)return false;
  try{
    if(await navigator.storage.persisted())return true;
    return await navigator.storage.persist();
  }catch(error){
    console.warn("Persistent storage could not be requested",error);
    return false;
  }
}

function initializeAppInstall(){
  const installButton=document.getElementById("installAppButton");
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js").catch(error=>{
      console.warn("Service worker registration failed",error);
    });
  }
  void requestPersistentStorage();
  window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    installPromptEvent=event;
    installButton.hidden=false;
  });
  installButton.addEventListener("click",async()=>{
    if(!installPromptEvent)return;
    await installPromptEvent.prompt();
    const choice=await installPromptEvent.userChoice;
    installPromptEvent=null;
    installButton.hidden=true;
    if(choice?.outcome==="accepted")await requestPersistentStorage();
  });
  window.addEventListener("appinstalled",()=>{
    installPromptEvent=null;
    installButton.hidden=true;
    void requestPersistentStorage();
  });
}

async function initializeApp(){
  const startupWatchdog=setTimeout(()=>{
    hideLoading();
    showStatus(t("startupTimeout"),"error");
  },15000);
  try{
    await withLoading(t("loadingRecords"),async()=>{
      applyLanguage();
      applySidebarCollapsedState();
      await initializeDataFolder();
      await refreshData({showProgress:true});
    });
    loadInflationData();
    if(location.protocol==="file:"){
      showStatus(t("fileOriginWarning"),"error");
    }
  }catch(error){
    console.error("App startup failed",error);
    hideLoading();
    showStatus(`${t("startupError")}: ${error?.message||error}`,"error");
  }finally{
    clearTimeout(startupWatchdog);
  }
}

initializeAppInstall();
initializeHeaderPosition();
initializeApp();
