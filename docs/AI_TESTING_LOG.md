# AI-Assisted Testing Log — Home Price App

**Repository:** https://github.com/Eric-Cashman/home-price-app
**Team Members:** Amde Wubshet, Eric Cashman  
**AI Tools Used:** Gemini (Eric), Gemini (Amde).  

---

## 1. AI Usage Log

| Entry ID | Owner | Testing Phase | Task / Prompt Summary | AI Output | Human Verification & Adjustments |
| :--- | :--- | :--- | :--- | :--- | :--- |
| AI-01 | Eric | Environment / Setup | Troubleshoot `better-sqlite3` native build failure on Node.js v22 and resolve `package-lock.json` conflicts | Recommended upgrading `better-sqlite3` to `v13.2.0` and regenerating the lockfile via `npm install` | Ran `npm install` locally, verified backend compiled and started cleanly on `http://localhost:3001` |
| AI-02 | Eric | Static Testing | Review ESLint unused-variable errors in `backend/src/statcan.ts` and `backend/src/fred.ts` | Suggested refactoring patterns to remove 5 unused variables and dead code paths without disabling lint rules | Applied edits in VS Code, re-ran `npx eslint src` and `npx tsc --noEmit` to confirm 0 errors/warnings, and captured Before/After screenshots |
| AI-03 | Eric | Black-Box Testing | Design Equivalence Partitioning (EP) and Boundary Value Analysis (BVA) test cases for REST endpoints | Generated 4 EP search partitions (`Seattle`, `Toronto`, `Atlantis`, `""`) and 4 BVA neighborhood ID cases (`1`, `0`, `999999`, `abc`) plus `curl.exe` commands | Executed all 8 `curl.exe` requests locally; caught an initial `404` on ID `1` caused by an unseeded local SQLite DB, ran `npm run seed`, and re-verified all responses |
| AI-04 | Amde | Black-Box Testing (UI) | Requested 3 concise manual UI test cases for http://localhost:5173 to verify the USD ↔ CAD (1.36) toggle and Single Family / Townhome / Condo property breakdown for Seattle | Provided 3 structured manual UI test cases (TC-UI-01 to TC-UI-03) with preconditions, step-by-step actions, and expected visual results | [Manually tested on `http://localhost:5173` and verified results] |
| AI-05 | Amde | White-Box Unit Testing (Backend)| equested Vitest unit tests for fred.ts / fetchFredData targeting high statement, branch, and function coverage (unknown cities, '.' filtering, empty/NaN series, HTTP/network errors) plus a branch-to-test map | Generated a Vitest test suite stubbing global fetch and spying on console.error, paired with a branch-to-test verification guide | [How tests were run, debugged, or adjusted to pass and hit coverage targets] |
| AI-06 | Amde | Defect Management | Requested a formal defect report for GET /api/prices/neighborhood/:id returning 404 Not Found instead of 400 Bad Request on non-numeric input abc | Produced a structured defect report (DEF-002) with severity, priority, reproduction steps, expected vs. actual results, and root-cause analysis | [How the bug was reproduced and verified manually] |

---

## 2. Reflection: AI Strengths & Limitations

### What AI Did Well
- **Test Design Speed:** Quickly structured formal Equivalence Partitioning and Boundary Value Analysis tables so we could focus on executing and verifying edge cases.
- **Debugging Boilerplate & Tooling:** Accelerated troubleshooting for Node 22 native module errors, ESLint cleanup, and Git fork/merge workflows.
- **Documentation Formatting:** Helped organize test matrices, Markdown reports, and presentation slides cleanly.

### Where Human Oversight Was Required
- **Local Environment State:** AI could not see our local filesystem or unseeded SQLite database; manual execution was required to catch why `/api/prices/neighborhood/1` initially returned `404`.
- **Verification of Actual Results:** Every HTTP status code, JSON payload, and UI currency conversion had to be executed and verified manually to ensure the reports reflected real system behavior rather than assumed outputs.
- **Amde's Takeaway:** AI-generated test cases and reports gave a fast starting point, but manual verification was still needed to confirm real browser UI behavior, check actual Vitest/V8 coverage execution in the local environment, and ensure app exports, jsdom/setupTests.ts config, and defect details matched the merged codebase.

---

## 3. Prompt & Verification Evidence

### AI-01 — Node 22 / `better-sqlite3` Setup (Eric)
![AI-01 Prompt and Response](./screenshots/ai-01-setup.png)

### AI-02 — ESLint & TypeScript Static Cleanup (Eric)
![AI-02 Prompt and Response](./screenshots/ai-02-static.png)

### AI-03 — EP & BVA Black-Box Test Design (Eric)
![AI-03 Prompt and Response](./screenshots/ai-03-blackbox.png)

### AI-04 - Blackbox UI Testing (Amde)
![AI-04 Prompt and Response](./screenshots/AI-04.PNG)

### AI-05 - Whitebox Unit Testing (Amde)
![AI-05 Prompt and Response](./screenshots/AI-05.PNG)

### AI-06 - Defect Testing (Amde)
![AI-06 Prompt and Response](./screenshots/AI-06.PNG)