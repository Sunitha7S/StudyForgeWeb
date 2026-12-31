# StudyForge

A small multi-page website for an online learning platform. It has a home
page, an about page, a course catalogue and a contact page, built with plain
HTML, CSS and JavaScript — no build step and no framework.

## Pages

- `index.html` — hero, course categories, popular courses, FAQs and student
  testimonials in a slider.
- `courses.html` — the full course list, with a search box that filters
  courses by title as you type.
- `about.html` — what the platform offers and the team behind it.
- `contact.html` — contact details and a message form.

## Running it locally

Any static file server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly in a browser also works, although serving it
over HTTP is closer to how it behaves once deployed.

## How it works

Styling is split by page (`styles.css`, `about.css`, `contact.css`) on top of
shared variables for colour and spacing. `main.js` handles the sticky nav
shadow, the FAQ accordion and the mobile menu. Course search lives in
`course-search.js` and only touches the course cards, so the catalogue still
renders fully if JavaScript is off. Icons come from Unicons, the testimonial
slider from Swiper, and the typeface is Montserrat from Google Fonts.

## Tests

```bash
node --test tests/site.test.mjs
```

The tests check that every page exists, that local links and images point at
real files, that no page still contains placeholder copy or dead `#` links,
and that the search filter matches titles case-insensitively.

## Notes and limits

This is a front-end only site. The contact form posts to a Formspree
endpoint, so messages go there rather than to a backend of its own. Course
data is written directly in the HTML, so adding a course means adding a card
to `courses.html`. The course catalogue, team names, testimonials and the
achievement figures on the about page are sample content for the layout, not
real enrolments or results.
