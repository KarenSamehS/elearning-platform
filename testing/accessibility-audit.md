# Accessibility Audit

**Target:** WCAG 2.1 Level AA. This audit is a self-check with free tools and manual testing, not a formal conformance certification.

## Tools

- Google Lighthouse (accessibility category)
- WAVE browser extension
- Keyboard-only navigation (Tab, Shift+Tab, Enter, Space)
- Browser developer tools (accessibility tree, computed styles)

## Results

### Lighthouse accessibility scores (live site, Dec 2026)

Home, courses, course details and dashboard scored **93–96** (see the README's testing table).

### Checks, re-run 2026-12-29

| Area | Check | Result |
|---|---|---|
| Page structure | `header`, `nav`, `main`, `section`, `footer` used on all pages | Pass |
| Page titles | Unique `<title>` on all 9 pages | Pass |
| Language | `lang="en"` on `<html>` | Pass |
| Form labels | Every `input`, `select` and `textarea` on all 9 pages has an associated `<label>` or `aria-label` (checked with a script over every page) | Pass (0 unlabelled fields) |
| Form messages | Errors and success messages are in `role="alert"` / `role="status"` areas, so screen readers announce them | Pass |
| Images | Content images have descriptive `alt` text | Pass |
| Keyboard | Menu links, buttons, course cards, filters and testimonial arrows reachable and usable with the keyboard; visible focus outline | Pass |
| Icon-only buttons | Testimonial arrows have `aria-label` ("Previous testimonial", "Next testimonial") | Pass |
| Current page | Navigation marks the current page with `aria-current="page"` | Pass |

## Fixes made

- Course phase 5: added `alt` text to images, labelled the login and register fields, improved button colour contrast.
- Dec 2026: added `<label>` elements for the home and course-list search boxes, the contact form and the enroll form (visually hidden where a placeholder already shows the text); labelled the course filters; made course cards keyboard-usable; added announced error and success messages to all forms.

## Known gaps

- The site logo is an `<h1>` on every page, so the course and instructor pages have two `<h1>` headings.
- Lighthouse scores are 93–96, not 100: the remaining items have not been worked through yet.
- No testing yet with a full screen reader session (NVDA or VoiceOver).
