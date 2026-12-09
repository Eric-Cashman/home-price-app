# White-Box Testing Report — Home Price App

**Repository:** https://github.com/mikyiu/Home-Price-Testing-AD361-FINAL  
**Tester:** Amde Wubshet  
**Date:** December 8, 2026  
**Environment:** Local Node.js v22 (`http://localhost:3001`), React/Vite (`http://localhost:5173`), Seeded SQLite Database  

---

## 1. Test Techniques & Coverage Targets 
White-box testing was applied to internal logic, conditional branches, loops, and UI state transitions across the backend and frontend.

### Technique A: City Search (`GET /api/cities/search?q=`) (Statement Testing) 
Internal conditional paths were targeted to verify configuration guards, metro lookups, external fetch handling, and observation filtering.
| Branch ID |	Condition / Code Path |	Target | Expected Behavior |
| :--- | :--- | :--- | :--- |
| BR-1 | Missing or placeholder FRED_API_KEY | GET /api/fred/:cityName | 503 Service Unavailable with API key error without calling fetch | 
| BR-2 | City not in FRED_METRO_MAP or CANADIAN_CITIES | GET /api/fred/:cityName | 404 Not Found with mapping error | 
| BR-3 | Valid US city + API key + 200 FRED observations (including '.' entries) | fetchFredData / GET /api/fred/:cityName | "200 OK with '.' filtered out, history reversed chronologically, and rounded metrics" | 
| BR-4 | External fetch rejects or returns non-OK HTTP status | fetchFredData / GET /api/fred/:cityName | Caught cleanly; fetchFredData returns null and route returns 404 | 

### Technique B: Price History & Forecast Iteration (Loop & Boundary Testing) 
| Loop ID |	Iteration / Boundary Condition |	Input | Expected Behavior |
| :--- | :--- | :--- | :--- |
| LP-1 | Zero iterations (empty series)   | 0 items | Safe zero/empty defaults with no division by zero or crash | 
| LP-2 | Single iteration (one data point) | 1 item | Handles minimum series without out-of-bounds prior-index access | 
| LP-3 | Full series iteration + 12-month forecast loop | 36 items | Accumulates full series accurately and generates a 12-month forecast array | 

### Technique C: Financial Logic & UI State Branches (Branch & Financial Logic Testing)
| Logic/UI ID |	Branch / State Condition |	Input | Expected Behavior |
| :--- | :--- | :--- | :--- |
| FN-1 | Currency branch (USD vs. CAD at 1.36) | Base price in USD vs. CAD | Unchanged for USD; multiplied by 1.36 and rounded for CAD | 
| FN-2 | 3x income calculation & non-positive input guard | Home price (> 0, 0, or < 0) | Computes 3x income relationship accurately; returns 0 for <= 0 | 
| UI-1 | Search result, empty result, and error state branches | Search action with mock resolved list, [], or rejection | Renders matching items, empty state message, or error alert accordingly | 

---

## 2. Planned / Executed White-Box Test Cases
| Test ID |	Technique |	Target | Input / Action | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| WB-01 |	Statement & Branch |	GET /api/fred/:cityName	| Missing/placeholder FRED_API_KEY with valid US city |	503, API key error, fetch not called | returns 503 when FRED_API_KEY is missing | Pass | 
| WB-02 |	Statement & Branch |	GET /api/fred/:cityName	| Unmapped city name |	404, mapping error | returns 404 for an unknown city | Pass |  
| WB-03 |	Statement & Branch |	GET /api/fred/:cityName & fetchFredData	| Mocked 200 FRED series with '.' and reversed dates |	200, filtered/ordered history and formatted fields | returns 200 when FRED responds with valid data | Pass |  
| WB-04 |	Statement & Branch |	fetchFredData	| Mocked rejected fetch or 500 response |	Returns null without unhandled exception | returns null from fetchFredData when fetch fails | Pass |  
| WB-05 |	Loop |	History & forecast loop helper	| [] (0 iterations) |	Zero/empty defaults, no crash | handles 0 loop iterations when price history is empty | Pass |  
| WB-06 |	Loop |	History & forecast loop helper	| Single item (1 iteration) |	Safe single-point metrics and forecast | Handles 1 loop iteration when price history has a single month  | Pass |  
| WB-07 |	Loop |	History & forecast loop helper	| 36-month array (36 iterations + 12-step forecast) |	Accurate aggregate and 12 forecast points | iterates through all 36 months and generates a 12-month forecast  | Pass |  
| WB-08 |	Branch |	Currency (1.36) & 3x income helper	| USD, CAD, and zero/negative inputs |	1.36 conversion, 3x calculation, 0 guard | Converts price using 1.36 rate and rounds cleanly in CAD branch, returns 0 income for zero or negative home prices | Pass |  
| WB-09 |	Branch |	Search component UI	| Mocked results, [], and error rejection |	Renders items, empty message, or alert | Shows matching items, empty and error messages | Pass |   


---

## 3. Observations & Notes

- **Test Coverage:** I only managed to get a coverage report for the city search white box testing, currently pondering if I can do better than that to get more meaningful results for the other tests. 
- **Supertest libraries for backend**: I never have done backend testing before with Jest, so getting familiar with Supertest was awkward. 

---
## 4. Test Execution Evidence
![City Search](./screenshots/fred-whitebox-ev.PNG)

![Price History & Forecast Iteration](./screenshots/finance-whitebox-ev.PNG)

![History & Forecast Loop](./screenshots/loop-whitebox-ev.PNG)

![UI State City Search](./screenshots/Citysearch-whitebox-ev.PNG)


