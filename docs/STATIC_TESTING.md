# Static Testing Report — Home Price App

**Repository:** https://github.com/Eric-Cashman/home-price-app
**Reviewers:** Eric Cashman  
**Date:** December 1, 2026  

---

## 1. Manual Code Review

- **Files Reviewed:** `backend/src/statcan.ts`, `backend/src/fred.ts`
- **Review Focus:** Dead/unreachable code, redundant API calls, error handling, and maintainability.

### Observations
- **Lines 13, 50, 53, 66 (`backend/src/statcan.ts`):** Four endpoint variables (`STATCAN_BASE`, `url`, `apiUrl`, and `obsUrl`) were declared and assigned values but never referenced, while `wdsUrl` and `dataUrl` hardcoded the same base URL. In addition, the `catch` block silently swallowed errors without logging.
- **Lines 120–145 (`backend/src/fred.ts`):** The `history` variable was assigned and never used, `fetchSeries(metro.medianPrice, apiKey, 36)` was called a second time redundantly after `Promise.all`, and `parseValue(domObs)` was called twice with a truthy check that treated `0` days on market as `null`.

### Manual Review Screenshot (Before Fix)
![Manual code review findings before fix](./screenshots/manual-before.png)

---

## 2. Automated Static Analysis

- **Tools Used:**
  - ESLint v10 (`@eslint/js` + `typescript-eslint` via `backend/eslint.config.mjs`)
  - TypeScript Compiler (`npx tsc --noEmit`)
- **Commands Run:**
  ```powershell
  cd backend
  npx tsc --noEmit
  npx eslint src
  ```

### Initial Results (Before Fixes)
- **TypeScript (`npx tsc --noEmit`):** 0 errors
- **ESLint (`npx eslint src`):** 5 problems (5 errors, 0 warnings)

### Automated Scan Screenshots (Before Fixes)
![ESLint output before fixes](./screenshots/eslint-before.png)

![TypeScript compiler check before fixes](./screenshots/tsc-before.png)

---

## 3. Findings, Recommended Corrections, and Final Status

| ID | Source | File & Line | Finding | Recommended Correction | Final Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ST-01 | ESLint | `backend/src/fred.ts:120` | `'history'` is assigned a value but never used (`@typescript-eslint/no-unused-vars`) | Remove unused `history` variable | Fixed |
| ST-02 | ESLint | `backend/src/statcan.ts:13` | `'STATCAN_BASE'` is assigned a value but never used (`@typescript-eslint/no-unused-vars`) | Reuse `STATCAN_BASE` inside `wdsUrl` and `dataUrl` | Fixed |
| ST-03 | ESLint | `backend/src/statcan.ts:50` | `'url'` is assigned a value but never used (`@typescript-eslint/no-unused-vars`) | Remove dead `url` declaration | Fixed |
| ST-04 | ESLint | `backend/src/statcan.ts:53` | `'apiUrl'` is assigned a value but never used (`@typescript-eslint/no-unused-vars`) | Remove dead `apiUrl` declaration | Fixed |
| ST-05 | ESLint | `backend/src/statcan.ts:66` | `'obsUrl'` is assigned a value but never used (`@typescript-eslint/no-unused-vars`) | Remove dead `obsUrl` declaration | Fixed |
| ST-06 | Manual Review | `backend/src/statcan.ts:13–78` | Unused URL variables, hardcoded base URLs, and silent `catch` block | Reuse `STATCAN_BASE`, remove dead URLs, and log fetch errors in `catch` | Fixed |
| ST-07 | Manual Review | `backend/src/fred.ts:120–145` | Duplicate `fetchSeries` API call and falsy check on `daysOnMarket` | Reuse `priceObs` for `orderedHistory` and check `domValue !== null` | Fixed |

---

## 4. Evidence of Corrections

- **Branch:** `docs/static-testing`
- **Pull Request:** [Paste GitHub PR URL]
- **Fix Commit:** [Paste short commit hash]

### Manual Code Fix Screenshot (After)
![Manual code review after fix](./screenshots/manual-after.png)

### Automated Re-Scan Screenshot (After)
```powershell
cd backend
npx eslint src
npx tsc --noEmit
```
![ESLint output after fixes](./screenshots/eslint-after.png)