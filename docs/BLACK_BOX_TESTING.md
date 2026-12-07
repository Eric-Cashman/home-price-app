# Black-Box Testing Report — Home Price App

**Repository:** https://github.com/mikyiu/Home-Price-Testing-AD361-FINAL  
**Tester:** Eric Cashman  
**Date:** December 2, 2026  
**Environment:** Local Node.js v22 (`http://localhost:3001`), React/Vite (`http://localhost:5173`), Seeded SQLite Database  

---

## 1. Test Techniques & Design Artifacts

Two formal black-box test design techniques were applied to the backend REST API, supplemented by a UI verification test on the currency toggle.

### Technique A: Equivalence Partitioning (EP) — City Search (`GET /api/cities/search?q=`)
Inputs were divided into valid and invalid equivalence classes to verify that one representative value from each partition behaves as expected.

| Partition ID | Input Class | Validity | Representative Input | Expected Behavior |
| :--- | :--- | :--- | :--- | :--- |
| EP-1 | Existing US city | Valid | `Seattle` | `200 OK` with matching US city record |
| EP-2 | Existing Canadian city | Valid | `Toronto` | `200 OK` with matching Canadian city record |
| EP-3 | Non-existent city name | Invalid | `Atlantis` | `200 OK` with empty JSON array `[]` |
| EP-4 | Empty query string | Invalid | `""` | `200 OK` with empty JSON array `[]` (no server error) |

### Technique B: Boundary Value Analysis (BVA) — Neighborhood Pricing (`GET /api/prices/neighborhood/:id`)
Inputs were selected at, below, and above the valid numeric ID boundaries, plus an invalid non-numeric type.

| Boundary ID | Boundary Condition | Input (`:id`) | Expected Behavior |
| :--- | :--- | :--- | :--- |
| BVA-1 | Minimum valid ID (lower bound) | `1` | `200 OK` with full neighborhood pricing, history, and predictions JSON |
| BVA-2 | Just below lower bound | `0` | `404 Not Found` with clean JSON error (no `500` crash) |
| BVA-3 | Above upper bound | `999999` | `404 Not Found` with clean JSON error |
| BVA-4 | Invalid data type (non-numeric) | `abc` | `400 Bad Request` or `404 Not Found` with clean JSON error (no `500` crash) |

---

## 2. Executed Test Cases

| Test ID | Technique | Target | Input / Action | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BB-01 | EP | `GET /api/cities/search` | `q=Seattle` | `200 OK`, returns Seattle, WA | `200 OK`, `[{"id":1,"name":"Seattle","state":"Washington","state_code":"WA"}]` | Pass |
| BB-02 | EP | `GET /api/cities/search` | `q=Toronto` | `200 OK`, returns Toronto, ON | `200 OK`, `[{"id":54,"name":"Toronto","state":"Ontario","state_code":"ON"}]` | Pass |
| BB-03 | EP | `GET /api/cities/search` | `q=Atlantis` | `200 OK`, returns `[]` | `200 OK`, `[]` | Pass |
| BB-04 | EP | `GET /api/cities/search` | `q=` (empty) | `200 OK`, returns `[]` | `200 OK`, `[]` | Pass |
| BB-05 | BVA | `GET /api/prices/neighborhood/:id` | `:id = 1` | `200 OK` with current price, 36-month history, 12-month forecast, and property types | `200 OK`, `median_price: 1141303`, 36 history records, 12 predictions, and `by_property_type` | Pass |
| BB-06 | BVA | `GET /api/prices/neighborhood/:id` | `:id = 0` | `404 Not Found`, JSON error | `404 Not Found`, `{"error":"No price data found"}` | Pass |
| BB-07 | BVA | `GET /api/prices/neighborhood/:id` | `:id = 999999` | `404 Not Found`, JSON error | `404 Not Found`, `{"error":"No price data found"}` | Pass |
| BB-08 | BVA | `GET /api/prices/neighborhood/:id` | `:id = abc` | `400` or `404` JSON error without crashing | `404 Not Found`, `{"error":"No price data found"}` | Pass |
| BB-09 | Functional (UI) | Frontend Currency Toggle | Select Seattle in USD, then click USD/CAD toggle | Displayed prices convert cleanly from USD to CAD (`1 USD = 1.36 CAD`) | UI updated currency labels and converted displayed prices to CAD accurately | Pass |

---

## 3. Observations & Notes

- **Graceful Error Handling:** All invalid boundary and type inputs (`0`, `999999`, `abc`) returned `404 Not Found` with a consistent JSON payload (`{"error":"No price data found"}`) rather than an unhandled `500 Internal Server Error`.
- **Minor Improvement Opportunity:** For `BB-08` (`:id = abc`), validating that `:id` is a positive integer before querying SQLite and returning `400 Bad Request` would make the API contract even stricter.

---

## 4. Test Execution Evidence

### Equivalence Partitioning — City Search (`BB-01` to `BB-04`)
![Equivalence Partitioning search results](./screenshots/bb-ep-search.png)

### Boundary Value Analysis — Neighborhood IDs (`BB-05` to `BB-08`)
![Boundary Value Analysis ID results](./screenshots/bb-bva-ids.png)

### UI Currency Conversion — USD vs. CAD (`BB-09`)
![Seattle pricing in USD](./screenshots/currency1.png)

![Seattle pricing in CAD](./screenshots/currency2.png)