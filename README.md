# Manas Moon — Personal Website

## Project

A minimal, editorial personal website for **Manas Moon**. It is designed to feel like a clean personal introduction rather than a traditional corporate portfolio or resume site.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Vercel Web Analytics (cookieless page view tracking)
- Vercel Speed Insights (performance monitoring)

No frameworks, build steps, package managers, or external UI libraries are required.

## Structure

```text
manasvmoon.com/
│
├── index.html          # Main personal homepage (all editable text, links, books, and ventures)
├── style.css           # Typography, spacing, theme colors, icon interactions, and bookshelf styling
├── script.js           # Theme toggle, session persistence, icon labels, and bookshelf behavior
├── README.md           # Documentation
│
├── images/
│   ├── profile/        # Profile photo (1:1) & cropped profile favicon (favicon.png)
│   ├── logos/          # Current work, Substack, and social platform logos (1:1 aspect ratio)
│   ├── books/          # Book cover images (2:3 vertical cover ratio)
│   └── past-ventures/  # Past venture logos (1:1 aspect ratio)
│
└── cv/
    └── index.html      # Temporary "CV coming soon!" page
```

## How to Edit Content

All content is kept directly in `index.html` with clear `<!-- EDITABLE: ... -->` comments:

- **Name & Introduction**: Edit inside `<!-- EDITABLE: INTRODUCTION -->` in `index.html`.
- **Current Work**: Update project names (`data-label`, `aria-label`, `alt`) and `href` URLs inside `<!-- EDITABLE: CURRENT WORK & NEWSLETTER -->`.
- **Substack**: Update the newsletter `href` inside `<!-- EDITABLE: NEWSLETTER -->`.
- **Social Links**: Add, remove, or update `href` URLs inside `<!-- EDITABLE: SOCIAL LINKS -->`.
- **CV**: Update the link target inside `<!-- EDITABLE: CV -->` (currently points to `cv/index.html`).
- **Past Ventures**: Add, remove, or rename `<button class="icon-item icon-item--static">` items inside `<!-- EDITABLE: PAST VENTURES -->`.
- **Books**: Add or remove `<button class="book">` elements inside `<!-- EDITABLE: BOOKS -->`, updating `data-title`, optional `data-author`, `aria-label`, and `<img src="...">`.
- **Email & Location**: Update the `mailto:` address and location text inside `<!-- EDITABLE: CONTACT -->`.

If you update your canonical domain, name, or social URLs, also update the metadata and JSON-LD `<script type="application/ld+json">` block in `<head>` of `index.html`.

## How to Replace Images

Replace the placeholder files directly inside `images/` (or point the `src` attributes in `index.html` to your new filenames):

- `images/profile/profile-placeholder.jpg` — **1:1 square** (e.g., `400×400` or `500×500`).
- `images/logos/*` — **1:1 square** (e.g., `320×320`).
- `images/past-ventures/*` — **1:1 square** (e.g., `320×320`).
- `images/books/*` — **2:3 vertical book cover** (e.g., `360×540` or `400×600`).

## Theme

- **Dark mode** is the default for every new visitor.
- Visitors can toggle between Dark and Light mode using the subtle sun/moon icon in the top-right corner.
- The preference is stored in `sessionStorage` (never `localStorage`), so refreshing keeps the chosen theme during the current tab session, and closing/reopening the tab resets back to Dark mode.

## Local Development

Because this is a plain static website, you can preview it locally with any simple static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## Analytics & Performance Monitoring

This website includes:

- **Vercel Web Analytics** — Cookieless tracking of page views, device/browser type, approximate location, and referral source. Must be enabled in your Vercel project dashboard for the script to function.
- **Vercel Speed Insights** — Monitors and reports on page performance metrics.

Both are configured using vanilla JavaScript (no npm packages required) and load asynchronously to minimize performance impact.

## Deployment

Upload the entire folder as-is to any static hosting provider:

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel (Static) — **Recommended** to take advantage of the integrated Analytics and Speed Insights

No build command is needed; the publish/output directory is the repository root (`.`).

**For Vercel deployments:** After deploying, enable Web Analytics in your project's Analytics tab in the Vercel dashboard to activate tracking.

## Future CV

The `cv/index.html` file is a temporary placeholder displaying **CV coming soon!**. Later, you can either:

1. Replace `cv/index.html` with your full CV page, or
2. Host your CV on a subdomain such as `cv.yourdomain.com` and update the `href` in `<!-- EDITABLE: CV -->` inside `index.html`.
