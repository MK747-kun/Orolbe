# Orolbe Group of Schools — Multi-Page Official Website (v2)

A responsive, animated multi-page school portal for **Orolbe Group of Schools** (`3833 Ngoni, Norton, Zimbabwe`), retaining the exact visual identity, forest-green and gold color palette, Open Day notice (`5 December 2026 from 09:00 AM`), `2027 Enrollment (Infant to Grade 3)` announcement, and official crest from the promotional flyer.

## Multi-Page Architecture & Dashboard Dropdowns

Every segment on the top navigation bar provides both an interactive dropdown menu (hover on desktop, tap/click on mobile, Escape/outside-click dismissal) and its own dedicated HTML sub-page:

```text
orolbe-school-website/
├── index.html                          # Main Home page retaining the Open Day poster design + portal hub
├── open-day.html                       # Sub-page: 5 December 2026 Open Day timetable & downloadable flyer
├── enrollment.html                     # Sub-page: 2027 Enrollment steps, document checklist & uniform guide
├── academics.html                      # Sub-page: Infant (ECD A & B) to Grade 3 curriculum & co-curriculars
├── standards.html                      # Sub-page: School crest symbolism, safety standards & parent ethos
├── admissions.html                     # Sub-page: Interactive Open Day RSVP & 2027 Admissions inquiry form
├── css/
│   └── styles.css                      # Multi-page layout, animated dropdown menus, and scroll-reveal styles
├── js/
│   └── main.js                         # Dropdown controller, IntersectionObserver reveal animations & countdown
├── assets/
│   └── images/
│       ├── orolbe-crest.png            # Retained official Orolbe Group of Schools crest
│       ├── orolbe-student-hero.png     # Student uniform showcase photo
│       └── orolbe-open-day-flyer.png   # Complete Open Day invitation flyer
└── README.md                           # Setup & deployment instructions
```

## Quick Start & Deployment

1. **Local Preview:** Extract `orolbe-group-of-schools-website-v2.zip` and double-click `index.html` to browse all pages and dropdown menus offline or online with zero build tools required.
2. **Static Hosting:** Upload the contents of `orolbe-school-website/` to your web host (`public_html`), Netlify, Vercel, or GitHub Pages.
