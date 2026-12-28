# Requirements Analysis

Synapse is a front-end-only e-learning website (HTML, CSS and JavaScript, no back end). Each requirement below shows how the current site meets it, so the scope is clear.

Status key: **Done**, **Demo** (works in the browser with sample data; nothing is saved), **Not built**.

## Functional requirements

| ID | Requirement | Status | How it is met |
|---|---|---|---|
| FR-1 | Users can register | Demo | `register.html`: name, email and password checked with `checkValidity()` and the pattern rules in `js/form-validation.js`; a valid form opens the demo dashboard |
| FR-2 | Users can log in | Demo | `login.html`: same validation; a valid form opens the demo dashboard |
| FR-3 | Users can browse and filter courses | Done | `courses.html` + `js/main.js`: title search, category, level and price filters, 4 courses per page, `?search=` from the home page search box |
| FR-4 | Users can view a page for each course | Done | `course-detail.html?id=<n>` + `js/course-detail.js`: title, description, instructor, price, curriculum, reviews and related courses rendered from JavaScript data |
| FR-5 | Users can enroll in a course | Demo | Enroll form on the course page: name and email are checked, then a confirmation is shown; nothing is stored |
| FR-6 | Users can see a dashboard of their enrolled courses | Demo | `dashboard.html` + `js/dashboard.js`, filled with sample courses |
| FR-7 | Users can track their progress | Demo | Progress bars on the dashboard, from sample data |
| FR-8 | Users can view instructor profiles and course reviews | Done | `instructor.html?id=<n>` + `js/instructor.js`; reviews on each course page |
| FR-9 | Users can contact the team | Demo | `contact.html`: validated form with a success message; no message is sent |

## Non-functional requirements

| ID | Requirement | How it is met / checked |
|---|---|---|
| NFR-1 | Responsive on phone, tablet and desktop | CSS Grid and Flexbox; desktop-first styles with `max-width` breakpoints at 1100px, 992px and 768px (`css/responsive.css`, `css/polish.css`) |
| NFR-2 | Performance | Compressed images, no frameworks; Lighthouse results in [`testing/performance-testing.md`](../testing/performance-testing.md) and the README |
| NFR-3 | Cross-browser | See [`testing/browser-compatibility.md`](../testing/browser-compatibility.md) |
| NFR-4 | Accessibility (target: WCAG 2.1 AA) | Semantic HTML, labelled fields, alt text, keyboard access; see [`testing/accessibility-audit.md`](../testing/accessibility-audit.md) for checks and known gaps |
| NFR-5 | Search-engine basics | Unique `<title>` and `<meta name="description">` on all 9 pages |
| NFR-6 | Maintainable code | CSS split into reset, variables, layout, components, main, polish and responsive files; one JavaScript file per page feature |

## Out of scope

- A back end, database or real accounts
- Payments
- Video lessons
