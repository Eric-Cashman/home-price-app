# Partner Contribution Summary — Home Price App (AD 361 Final Project)

**Repository:** https://github.com/Eric-Cashman/home-price-app  
**Course:** AD 361 — Software Testing  
**Date:** December 2026  
**Team Members:** Eric Cashman & Amde Wubshet 

---

## 1. Role & Responsibility Split

| Team Member | Primary Focus Areas | Key Deliverables |
| :--- | :--- | :--- |
| **Eric Cashman** | Static Testing, Black-Box Testing, UI Functional Testing, Documentation & Repo Coordination | `docs/STATIC_TESTING.md`, `docs/BLACK_BOX_TESTING.md`, `docs/AI_TESTING_LOG.md` (`AI-01`–`AI-03`), before/after screenshots, presentation slides & script |
| **Amde Wubshet** | White-Box Unit Testing, Code Coverage, Defect Management, AI Testing Log Completion | `docs/WHITE_BOX_TESTING.md`, Vitest unit test suite & coverage report, `docs/DEFECT_LOG.md` / defect tracking, `docs/AI_TESTING_LOG.md` (`AI-04`–`AI-06`), presentation slides |

---

## 2. Detailed Contributions

### Eric Cashman
* **Static Testing:** Performed manual code review and automated static analysis (`npx eslint src` and `npx tsc --noEmit`) on the backend codebase, resolved flagged lint/type issues, and documented before-and-after verification evidence.
* **Black-Box Testing:** Designed and executed 9 formal test cases (`BB-01` through `BB-09`) covering:
  * **Equivalence Partitioning (EP):** City search endpoint (`GET /api/cities/search?q=`) across valid US/Canadian cities, non-existent cities, and empty queries.
  * **Boundary Value Analysis (BVA):** Neighborhood pricing endpoint (`GET /api/prices/neighborhood/:id`) across lower bound (`1`), below lower bound (`0`), above upper bound (`999999`), and invalid non-numeric input (`abc`).
  * **UI Functional Testing:** Verified live USD ↔ CAD currency toggle conversion (`1 USD = 1.36 CAD`) on the React/Vite frontend.
* **AI-Assisted Testing Log:** Documented AI usage for environment/workflow setup, static analysis triage, and black-box test matrix design (`AI-01`–`AI-03`), including human verification notes.
* **Repository & Presentation:** Maintained the primary `Eric-Cashman/home-price-app` repository, normalized screenshot assets in `docs/screenshots/`, and prepared presentation slides and speaker scripts for the overview, static, black-box, and AI sections.

### Amde Wubshet (`mikyiu`)
* **White-Box Testing & Coverage:** Built and executed automated white-box unit tests (Vitest) targeting internal backend logic, branches, and edge cases, and generated code coverage reports.
* **Defect Management:** Logged, categorized, and tracked identified defects, reproduction steps, severity/priority, and remediation status.
* **AI-Assisted Testing Log:** Documented AI usage during white-box test generation, debugging, and defect analysis (`AI-04`–`AI-06`) along with reflection notes and prompt screenshots.
* **Collaboration & Presentation:** Managed the `white-box-testing` branch workflow and prepared presentation slides and walkthroughs for white-box testing, defect management, and his AI testing log.

---

## 3. Collaboration Workflow

* **Version Control:** Work was divided into feature/documentation branches (e.g., `docs/ai-testing-log`, `white-box-testing`) and merged into `main` via Pull Requests.
* **Traceability:** All test reports, terminal outputs, and UI screenshots were stored under `docs/` and `docs/screenshots/` for reproducible grading and review.