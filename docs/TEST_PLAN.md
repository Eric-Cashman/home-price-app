# Test Plan — Home Price App (AD361 Final Project)

**Repository:** https://github.com/Eric-Cashman/home-price-app 
**Partners:** Amde Wubshet, Eric Cashman  
**Target Completion:** December 16, 2026  

## 1. Application Overview
Home Price App is a full-stack housing market tracker built with React 18, TypeScript, Vite, and Recharts on the frontend, and Node.js, Express, TypeScript, and SQLite (`better-sqlite3`) on the backend. It displays historical pricing, 12-month forecasts, neighborhood comparisons, and USD/CAD currency conversions across 72+ US and Canadian cities using seeded SQLite data alongside live FRED and Statistics Canada APIs.

## 2. Test Objectives
- Verify core API endpoints return accurate HTTP status codes and JSON payloads.
- Validate financial calculations (3x estimated annual income, USD/CAD conversion at 1.36, MoM/YoY trends, and 12-month linear regression forecasts).
- Confirm graceful fallback to seeded SQLite data when FRED or Statistics Canada APIs are unavailable.
- Identify code quality issues and defects through static, black-box, and white-box testing, then document and retest fixes.

## 3. Scope
### In-Scope
- **Backend API:** `/api/cities/search`, `/api/neighborhoods`, `/api/prices/neighborhood/:id`, `/api/prices/city/:cityId`, and `/api/fred/:cityName`.
- **Business Logic:** Price history aggregation, best-month-to-buy logic, property type breakdowns, currency conversion, and forecasting.
- **Frontend UI:** City search autocomplete, regional quick-pick buttons, currency toggle (USD/CAD), dashboard metrics, and neighborhood comparison sorting.

### Out-of-Scope
- Uptime, rate limits, or data accuracy of external FRED and Statistics Canada servers.
- Performance, load, and security penetration testing.
- Unimplemented roadmap features (user accounts, Zillow/Redfin integration, CSV/PDF export).

## 4. Test Environment and Tools
- **OS & Runtime:** [e.g., Windows 11 / macOS, Node.js v20.x]
- **Backend Server:** Express + TypeScript + SQLite on `http://localhost:3001`
- **Frontend Server:** React 18 + Vite on `http://localhost:5173`
- **Browsers:** [e.g., Chrome / Edge latest]
- **Static Analysis:** TypeScript Compiler (`tsc --noEmit`) + ESLint
- **Automated Testing & Coverage:** Vitest (or Jest) + Supertest + V8/Istanbul coverage
- **Manual/API Testing:** Browser DevTools + `curl` / Postman
- **Defect Tracking & Version Control:** GitHub Issues, branches, and Pull Requests

## 5. Test Approach
- **Static Testing:** Conduct a manual peer code review of at least one core backend or frontend `.ts`/`.tsx` file and run ESLint + `tsc --noEmit` across the codebase. Log findings, fixes, and final status.
- **Black-Box Testing:** Design and execute at least 6 test cases using **Equivalence Partitioning** (e.g., city search inputs: US city, CA city, empty query, non-existent city) and **Boundary Value Analysis** (e.g., invalid/boundary `cityId` and `neighborhoodId` values, extreme price/income inputs).
- **White-Box Testing:** Write at least 4 automated unit/integration tests targeting internal code paths—covering **statement**, **branch** (e.g., FRED live data vs. fallback branch, currency toggle branch), and **loop** testing (e.g., iterating through 36 months of price history or neighborhood rankings)—and generate a code coverage report.
- **Defect Management:** Log at least 2 discovered defects with ID, title, related test, environment, repro steps/code location, expected vs. actual results, severity, priority, and status. Fix and run confirmation tests.
- **AI-Assisted Testing:** Document 3 focused AI prompts (e.g., edge-case generation for API inputs, white-box branch test design, static code review) along with what was accepted, revised, or rejected.

## 6. Risks and Mitigations
| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| FRED API key missing or rate-limited | Live US data endpoint fails | Test both with a valid key and intentionally missing key to verify seeded SQLite fallback. |
| Floating-point rounding in USD/CAD conversion | Mismatched UI vs. expected values | Define acceptable rounding tolerance (e.g., nearest dollar) in test cases. |
| Forked repo lacks existing test framework | Delays white-box testing | Install and configure Vitest/ESLint on Day 1 in a dedicated setup PR. |
| Tight timeline (due Dec 16) | Incomplete deliverables or uneven Git history | Split backend/frontend ownership early and open small PRs per deliverable. |

## 7. Entry and Exit Criteria
### Entry Criteria
- Both partners can run `backend` (`:3001`) and `frontend` (`:5173`) locally without startup errors.
- Seeded SQLite database initializes cleanly.
- Linting and unit test runner execute cleanly on a sample test.

### Exit Criteria
- Static review and automated static scan completed with findings documented.
- Minimum 6 black-box test cases and 4 automated white-box test cases executed with results and coverage report saved in the repo.
- At least 2 defect reports logged, with at least 1 fixed and retested for the live demo.
- 3 AI-assisted testing logs completed.
- All work merged via Pull Requests with visible commits from both partners.

## 8. Test Deliverables
- `docs/TEST_PLAN.md` (this document) - Amde & Eric 
- `docs/STATIC_TESTING.md` (manual review + automated tool output) - Eric
- `docs/BLACK_BOX_TESTING.md` (design artifacts + 6+ test cases with results) - Eric
- `docs/WHITE_BOX_TESTING.md` + automated test files + coverage report -Amde
- `docs/DEFECT_REPORTS.md` (2+ defect reports + retest evidence) - Amde
- `docs/AI_TESTING_LOG.md` (3 focused prompts + evaluations) - Amde & Eric
- Presentation slides + Partner contribution summary - Amde & Eric