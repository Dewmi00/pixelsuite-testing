# PixelsSuite — Crop Feature Playwright Automation

**Assignment:** Web Application Testing — Manual & Playwright Automation  
**System Under Test:** PixelsSuite Web Application (https://www.pixelssuite.com/)  
**Feature Tested:** Image Crop Tool (Crop PNG / Crop JPG / Crop WEBP)  
**Designed By:** Prasadi Dewmini  
**Date:** 29 May 2026  

---

## Project Structure

```
pixelsuite-testing/
│
├── playwright.config.js          # Playwright configuration (browsers, baseURL, reporters)
├── package.json                  # Project dependencies
├── README.md                     # This file
│
├── tests/
│   ├── PW-001_PW-002_PW-003_navigation.spec.js       # Navigation & UI control tests
│   ├── PW-004_PW-005_PW-006_valid_upload.spec.js      # Valid image upload tests
│   ├── PW-007_PW-008_PW-009_crop_and_download.spec.js # Crop action & download tests
│   ├── PW-010_PW-011_PW-012_PW-013_validation.spec.js # Validation / negative tests
│   └── PW-014_cross_browser_firefox.spec.js           # Firefox cross-browser test
│
├── test-data/
│   ├── valid-image.jpg           # Valid JPG — approx. 2MB
│   ├── valid-image.png           # Valid PNG — approx. 1.5MB
│   ├── valid-image.webp          # Valid WEBP — approx. 1MB
│   ├── invalid-file.txt          # Unsupported format — plain text
│   ├── invalid-file.pdf          # Unsupported format — PDF
│   ├── invalid-file.gif          # Unsupported format — GIF
│   ├── large-image.jpg           # Near-limit — approx. 18.5MB
│   ├── large-image.png           # Near-limit — approx. 18.7MB
│   └── large-image.webp          # Near-limit — approx. 18.5MB
│
├── playwright-report/            # HTML report (generated after test run)
└── test-results/                 # Screenshots, videos and traces
```

---

## Test Cases Covered

| Test Case ID | Description                                              | Type          |
|-------------|----------------------------------------------------------|---------------|
| PW-001      | Navigate to Crop PNG page and verify UI controls         | Functional    |
| PW-002      | Navigate to Crop JPG page and verify UI controls         | Functional    |
| PW-003      | Navigate to Crop WEBP page and verify UI controls        | Functional    |
| PW-004      | Upload valid PNG and assert crop editor loads            | Functional    |
| PW-005      | Upload valid JPG and assert crop editor loads            | Functional    |
| PW-006      | Upload valid WEBP and assert crop editor loads           | Functional    |
| PW-007      | Upload PNG, apply crop, assert download button appears   | Functional    |
| PW-008      | Upload JPG, apply crop, assert download button appears   | Functional    |
| PW-009      | Upload WEBP, apply crop, assert download button appears  | Functional    |
| PW-010      | Upload .txt file — assert error feedback                 | Validation    |
| PW-011      | Upload .pdf file — assert error feedback                 | Validation    |
| PW-012      | No image uploaded — assert crop action blocked           | Validation    |
| PW-013      | Upload .gif file — assert rejection                      | Validation    |
| PW-014      | Cross-browser Firefox — navigate and upload PNG          | Compatibility |

---

## Setup Instructions

### Prerequisites
- Node.js v20.x LTS or higher installed
- VS Code (recommended)
- Internet connection (tests run against the live website)

### Step 1 — Install dependencies
Open a terminal in the `pixelsuite-testing/` folder and run:
```bash
npm install
```

### Step 2 — Install Playwright browsers
```bash
npx playwright install
```

### Step 3 — Add test data files
Place the following image files inside the `test-data/` folder:
- `valid-image.jpg`
- `valid-image.png`
- `valid-image.webp`
- `invalid-file.txt`
- `invalid-file.pdf`
- `invalid-file.gif`

---

## Running the Tests

### Run all tests (Chrome + Firefox)
```bash
npx playwright test
```

### Run on Chrome only
```bash
npx playwright test --project=chromium
```

### Run on Firefox only
```bash
npx playwright test --project=firefox
```

### Run a specific test file
```bash
npx playwright test tests/PW-001_PW-002_PW-003_navigation.spec.js
```

### Run in headed mode (see the browser)
```bash
npx playwright test --headed
```

### View HTML report after test run
```bash
npx playwright show-report
```

---

## Evidence Collected

After running tests, the following evidence is saved automatically:

- **playwright-report/index.html** — Full HTML test execution report
- **test-results/** — Screenshots for each test (on failure or always)
- **test-results/** — Video recordings (retained on failure)
- **test-results/** — Trace files (on first retry)

---

## Notes

- All tests run against the **live** PixelsSuite website.
- Testing is **non-destructive** — no data is modified on the server.
- The **Transliteration** feature is excluded from all test scope.
- If a test fails due to the live site being temporarily unavailable, record it as **BLOCKED**.
- Selector comments in each spec file explain the locator strategy used.
