# Browser Compatibility Testing

## Features tested

- Navigation menu and header search
- Course search, filters and pagination
- Opening a course page from a course card
- Testimonial slider
- Login, register, contact and enroll forms (errors and success messages)
- Layout at desktop and phone widths

## Course testing (phase 5)

Recorded during the original course project. Browser versions were not noted.

| Browser | Result |
|---|---|
| Chrome | Fully functional |
| Firefox | Fully functional |
| Edge | Fully functional |
| Safari | Layout checked |

## Re-check, 2026-12-29

| Browser | Width | What was checked | Result |
|---|---|---|---|
| Chromium-based browser (Claude desktop app browser pane) | Desktop | All 9 pages load, Poppins font applied, home search opens a filtered course list, enroll form errors and confirmation, every form field labelled | Pass |
| Same | 375 × 812 (phone view) | Course page and enroll form layout | Pass |

Firefox and Safari were not re-tested after the Dec 2026 changes.

## Issues found and fixed

- A broken font variable (`--font-family` had nested quotes) was replaced with `'Poppins', sans-serif`.
- Buttons used the browser's default font; `font-family: inherit` now applies to buttons as well as inputs.
- The enroll form had no script, so submitting it reloaded the page; it now validates and shows a confirmation.

## Compatibility notes

- Uses only widely supported features: CSS Grid, Flexbox, custom properties, `URLSearchParams`, `checkValidity()`.
- No vendor prefixes or polyfills are needed for current Chrome, Edge, Firefox and Safari.
