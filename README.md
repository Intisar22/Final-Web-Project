# TANJIM · NeighbourNest

Events, RSVPs, community issues, and administrator issue updates

## Run the demo

1. Extract the ZIP.
2. Open a terminal in the extracted project folder (the folder containing `index.html`).
3. Run `python -m http.server 8000` (Windows: `py -m http.server 8000`).
4. Open http://localhost:8000 in your browser.

Use the same browser tab as you move between pages. The demo uses sample
records and saves changes for that tab's session. Login and password changes
are simulations. There is no backend or installation step.

## Try this module

Join an event, report an issue, then use Issue management to update it. The update appears in the resident issue timeline.

Use the complete project ZIP to demonstrate workflows that cross into another
member's pages.

| Screen | HTML | CSS | JavaScript |
| --- | --- | --- | --- |
| Community events | `events.html` | `tanjim.css` | `events.js` |
| Event details | `event.html` | `tanjim.css` | `event.js` |
| Community Pulse | `issues.html` | `tanjim.css` | `issues.js` |
| Issue details | `issue.html` | `tanjim.css` | `issue.js` |
| Report an issue | `issue-form.html` | `tanjim.css` | `issue-form.js` |
| Issue management | `admin-issues.html` | `tanjim.css` | `admin-issues.js` |
| Update issue | `issue-edit.html` | `tanjim.css` | `issue-edit.js` |

## Code layout

All pages in this module use `tanjim.css`.

Each screen has its own `.html` and `.js` with the same base name.
HTML contains the page and its templates for rows or cards. JavaScript handles
clicks, form validation and updates. `shared/` contains demo data and helpers.

Form validation follows the practice sheet: `novalidate`, a submit listener,
`event.preventDefault()`, a `valid` flag, field-level error messages and red
or green borders. Try submitting a blank form, then filling it in.
