# Synapse: E-Learning Platform

A responsive e-learning website built with **plain HTML5, CSS3 and JavaScript (ES6)**, with no frameworks or libraries. Students can browse and filter courses, open course and instructor pages, and see a demo dashboard.

**Live demo:** https://karensamehs.github.io/elearning-platform/

![Home page](screenshots/home.png)

---

## What I built

- **9 pages:** home, course list, course details, instructor profile, student dashboard, about, contact, login and register.
- **Course search, filters and pagination** in vanilla JavaScript: search by title, filter by category, level and price, 4 courses per page. A search on the home page opens the course list already filtered (`courses.html?search=...`).
- **Data-driven pages:** the course and instructor pages read the `id` from the URL and render their content from JavaScript data.
- **Form validation** for login, register, contact and course enrolment, built on the browser's `checkValidity()`: email and password rules, required fields, phone format, with error and success messages shown on the page and read out by screen readers.
- **Responsive layout** using CSS Grid and Flexbox: desktop styles first, then `max-width` breakpoints at 1100px, 992px and 768px for tablet and phone.
- **Modular CSS:** separate files for reset, variables, layout, components, page styles and responsive rules.
- **Accessibility:** semantic HTML (`header`, `nav`, `main`, `section`, `footer`), a `<label>` for every form field (visually hidden where a placeholder shows the text), descriptive alt text, keyboard-reachable links and buttons, and a visible focus outline. Known gaps are listed in the [accessibility audit](testing/accessibility-audit.md).
- **Testing:** Lighthouse performance checks, W3C HTML and CSS validation, an accessibility audit and cross-browser checks (reports in [`testing/`](testing/)).

The login, register, enrolment and dashboard are front-end only: there is no back end, so logging in opens a demo dashboard with sample data and enrolling shows a confirmation without saving anything.

## Screenshots

| Course list (search, filters, pagination) | Course details |
|---|---|
| ![Course list](screenshots/courses.png) | ![Course details](screenshots/course-detail.png) |

| Student dashboard | Phone layout |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Phone layout](screenshots/mobile-home.png) |

## How it was made

The project followed a Waterfall process, with a document for each phase:

| Phase | Where |
|---|---|
| Requirements, user stories, architecture, timeline, testing plan | [`planning/`](planning/) |
| Wireframes, mockups and style guide | [`design/`](design/) |
| The website | [`website/`](website/) |
| Test reports | [`testing/`](testing/) |
| Hosting plan, deployment guide, maintenance schedule | [`deployement/`](deployement/) |

## Testing results

| Check | Tool | Result |
|---|---|---|
| Lighthouse on the live site (Dec 2026) | Google Lighthouse 12 | Home, courses, course details and dashboard: performance desktop 91–98, mobile 86–99; accessibility 93–96; best practices 93–96; SEO 100 |
| Performance during the build | Google Lighthouse | Desktop 90–100, mobile 79–99 across the four main pages ([report](testing/performance-testing.md)) |
| HTML and CSS validity | W3C validators | Reports for every page and CSS file ([HTML](testing/html-validation-reports/), [CSS](testing/css-validation-reports/)) |
| Accessibility | WAVE, Lighthouse, keyboard testing | [Audit](testing/accessibility-audit.md) |
| Browsers | Chrome, Firefox, Edge, Safari (course testing); Chromium desktop and phone view (Dec 2026 re-check) | [Results](testing/browser-compatibility.md) |

## Run it locally

```bash
git clone https://github.com/KarenSamehS/elearning-platform.git
cd elearning-platform/website
python -m http.server 8000
```

Then open http://localhost:8000. Opening `website/index.html` directly in a browser also works.

## Project structure

```
elearning-platform/
├── website/                 # The site (this folder is what gets deployed)
│   ├── index.html, courses.html, course-detail.html, instructor.html,
│   │   dashboard.html, about.html, contact.html, login.html, register.html
│   ├── css/                 # reset, variables, layout, components, main, responsive
│   ├── js/                  # main.js (search, filters, pagination, testimonials),
│   │                        # course-detail.js, instructor.js, dashboard.js, form-validation.js
│   └── images/
├── planning/  design/  testing/  deployement/
├── screenshots/             # Images used in this README
└── .github/workflows/       # Deploys website/ to GitHub Pages on every push to main
```

## Deployment

Every push to `main` publishes the `website/` folder to GitHub Pages through a GitHub Actions workflow ([`deploy-pages.yml`](.github/workflows/deploy-pages.yml)).

## Built with

HTML5 · CSS3 (Grid, Flexbox, custom properties) · JavaScript (ES6) · Google Fonts (Poppins) · Lighthouse · W3C validators · GitHub Actions and GitHub Pages

## License

[MIT](LICENSE)
