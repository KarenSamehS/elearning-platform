# Synapse - E-Learning Platform

![Performance](https://img.shields.io/badge/Performance-90%25-green)
![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1-blue)
![SEO](https://img.shields.io/badge/SEO-Optimized-yellow)
![License](https://img.shields.io/badge/License-MIT-blue)

## Project Overview

**Synapse** is a modern, responsive e-learning platform designed to provide students with high-quality courses, interactive learning experiences, and personalized dashboards. The platform supports course browsing, detailed course pages, enrollment tracking, student dashboards, and accessibility-compliant features.

---

## Features

### Core Features

* Responsive design (desktop & mobile)
* Course browsing with search, filters, and pagination
* Individual course detail pages with instructor info and course content preview
* Dashboard for enrolled courses and recent activity
* Quick access cards for learning, assignments, and support
* User authentication (Login/Register)
* Testimonials section for social proof

### Technical Features

* Clean, semantic HTML5 markup
* Modular CSS (Reset, Variables, Layout, Components, Main, Responsive)
* JavaScript for interactivity, filtering, pagination, and form handling
* Performance optimizations for fast page load
* Cross-browser compatible and accessible
* Mobile-first responsive design
* SEO-friendly structure

---

## Project Structure

```
synapse/
│
├── index.html                 # Home page
├── courses.html               # Courses listing page
├── course-detail.html         # Individual course page
├── dashboard.html             # Student dashboard page
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   ├── main.css
│   └── responsive.css
│
├── js/
│   ├── main.js                # Main JS (search, filtering, testimonials, course click)
│   └── dashboard.js           # Dashboard JS
│
├── images/
│   ├── courses/
│   ├── backgrounds/
│   └── logo.png
│
├── documentation/
│   ├── testing/
│   │   ├── html-validation-reports/
│   │   ├── css-validation-reports/
│   │   ├── accessibility-audit.md
│   │   ├── browser-compatibility.md
│   │   └── performance-testing.md
│   └── deployment/
│       ├── hosting-plan.md
│       ├── deployment-guide.md
│       └── maintenance-schedule.md
│
└── README.md                  # Project documentation (this file)
```

---

## Installation & Setup

### Requirements

* Web browser (Chrome, Firefox, Edge, Safari)
* Local server


### Steps

1. Clone the repository:

```bash
git clone https://github.com/KarenSamehS/elearning-platform

2. Open the project in your preferred code editor (VS Code recommended).
3. Launch a local server or open `index.html` in your browser.
4. Navigate between pages:

   * `index.html` → Home
   * `courses.html` → Courses listing
   * `course-detail.html` → Individual course page
   * `dashboard.html` → Student dashboard

### Optional Setup

* If using a backend, configure API endpoints and database connection.
* Adjust `js/main.js` for dynamic data handling if backend is implemented.

---

## Testing & Quality Assurance

Testing was performed for HTML, CSS, accessibility, performance, and browser compatibility.

### Performance

* **Tool:** Google Lighthouse
* **Results:**
  * Desktop: Performance 90–100
  * Mobile: Performance 79–99
  * Optimizations: Image compression, modular CSS, minimal JS, font optimization
* Refer to `documentation/testing/performance-testing.md`

### HTML & CSS Validation

* Validated using [W3C Validators](https://validator.w3.org/)
* Reports stored in `documentation/testing/html-validation-reports/` and `css-validation-reports/`

### Accessibility

* WCAG 2.1 compliance tested with Lighthouse and screen reader simulation
* See `documentation/testing/accessibility-audit.md`

### Browser Compatibility

* Tested on latest Chrome, Firefox, Edge, and Safari
* Reports in `documentation/testing/browser-compatibility.md`

---

## Deployment

* Hosting plan, deployment steps, and maintenance schedule documented in `documentation/deployment/`
* HTTPS enabled with SSL
* Static site ready for hosting on any standard web server or cloud provider

---

## Technologies Used

* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **Styling:** Modular CSS with reset, variables, layout, components, main, responsive
* **Fonts:** Google Fonts (Poppins)
* **Testing & Optimization:** Lighthouse, Chrome Developer Tools, W3C Validators

---

## Contribution

1. Fork the repository
2. Create a feature branch:

```bash
git checkout -b feature/YourFeature
```

3. Commit changes:

```bash
git commit -m "Add feature description"
```

4. Push branch and create a Pull Request

---

## License

MIT License

---

## Contact

* Email: [hello@synapse.com](mailto:hello@synapse.com)
* Website: [www.synapse.com](http://www.synapse.com)