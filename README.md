# Shah Ahmad Raza - Profile Card

[![CI](https://github.com/ahmad2techmaestro/profile-card/actions/workflows/ci.yml/badge.svg)](https://github.com/ahmad2techmaestro/profile-card/actions/workflows/ci.yml)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A lightweight, responsive personal profile card: a tilt-effect card over an animated particle-wave background, with social links and a validated contact form. Pure static files, no build step.

> Live demo: enable GitHub Pages (Settings > Pages > Source: GitHub Actions) and it will be served at `https://ahmad2techmaestro.github.io/profile-card/`.
> Screenshot: _add `docs/screenshot.png` and link it here._

## Features

- 3D tilt card (vanilla-tilt) over a Three.js particle wave; the animation is skipped when the visitor prefers reduced motion
- Responsive layout for phones and desktops, accessible labels and focus styles
- SEO and social meta tags (Open Graph, Twitter card, JSON-LD `Person`)
- Contact form with client-side validation, spam honeypot and a mailto delivery that works on static hosting (optional Formspree-style endpoint)
- Optional PHP + MySQL handler (`contact.php`) with prepared statements and env-based configuration
- CI (HTML validation, JS/PHP syntax checks) and one-click GitHub Pages deploy workflow

## Tech stack

| Area | Tools |
| --- | --- |
| Markup / styling | HTML5, CSS3, Bootstrap 5 (grid utilities), Font Awesome, Boxicons |
| Scripting | JavaScript, jQuery, Three.js (CanvasRenderer), vanilla-tilt |
| Optional backend | PHP 8 + MySQL (`contact.php`) |
| Tooling | html-validate, GitHub Actions |

## Folder structure

```
.
├── index.html          # profile card
├── contact.html        # contact page
├── style.css           # card + layout styles
├── contact.css         # contact form styles
├── contact.php         # optional server-side handler (not used on GitHub Pages)
├── js/
│   ├── main.js         # preloader + particle animation
│   └── contact.js      # validation + mailto / endpoint submission
├── assets/             # images, font, vendor libraries
└── .github/workflows/  # ci.yml, pages.yml
```

## Run locally

```bash
python3 -m http.server 8000   # or: npx serve .
# open http://localhost:8000
```

## Contact form: how it works and hosting notes

GitHub Pages cannot execute PHP, so the default flow is static-friendly: `js/contact.js` validates the form and opens the visitor's email client with a pre-filled message (recipient taken from the form's `mailto:` action).

To receive messages without opening an email client, create a free Formspree (or Getform) form and put its URL in `data-endpoint` on `<form id="contact-form">`; the page will then submit with `fetch`.

To use `contact.php` instead, host on PHP + MySQL, create a `contact` table (`firstname`, `lastname`, `email`, `message`), set `CONTACT_DB_HOST`, `CONTACT_DB_USER`, `CONTACT_DB_PASS`, `CONTACT_DB_NAME` as environment variables, and point the form `action` to `contact.php`. No credentials are stored in the repository.

## Deploy

Push to `master`; `.github/workflows/pages.yml` publishes the static files to GitHub Pages (enable Pages with "GitHub Actions" as the source once).

## Roadmap

- [ ] Projects section pulling featured repositories
- [ ] Dark/light theme toggle
- [ ] Downloadable resume (PDF) link
- [ ] Lighthouse CI budget

## Credits

Based on an open-source "profile card" template (neumorphic card with vanilla-tilt and a Three.js particle wave, built on the BootstrapMade-style vendor bundle in `assets/vendor/`). The original author is not identified in this repository, so no upstream link is given; all third-party libraries keep their own licenses. Improvements in this version: removed autoplay audio and right-click/shortcut blocking, fixed case-sensitive asset paths and broken markup, compressed the avatar (1.2 MB to 36 KB), added SEO/accessibility, a validated contact form, hardened `contact.php` (no hardcoded DB credentials, prepared statements, validation), CI and Pages deploy.
