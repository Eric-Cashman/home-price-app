# Defect Reports — Home Price App

**Repository:** https://github.com/Eric-Cashman/home-price-app
**Team Members:** Amde Wubshet 

| ID   | Title | Related Test | Environment | Repro Steps/Code Location | Expected vs. Actual Results | Severity | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| DEF-001   | Initial Getting Started setup fails |  N/A   | local development environment | (i) Clone the repository and follow the initial Getting Started steps without running database seeding. (ii) Start the backend server and query the city search endpoint (e.g., GET /api/cities/search?q=Seattle) or load the UI search flow.   | **Expected**: Following the Getting Started instructions sets up a populated SQLite database so city search and pricing endpoints return seeded data out of the box.  **Actual**: Because the SQLite database was not seeded during initial setup, search/lookup queries had no seeded records to return, breaking the expected initial Getting Started flow  | Low Severity | Medium Priority  |  Open   |
|  DEF-002  | Non-numeric neighborhood ID (:id = abc) returns 404 Not Found instead of 400 Bad Request | BB-08 | local dev/test server |  (i) Start the backend server and send a GET request to /api/prices/neighborhood/abc (or inspect the neighborhood price route handler in backend/src/). (ii) Observe the route query/lookup behavior when :id is not a valid positive integer.   |  **Expected**: invalid/non-numeric IDs are rejected with 400 Bad Request **Actual**: Request returns 404 Not Found | Low severity | Low priority  | Open |