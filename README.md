# JM PRIME — Digital Innovation Studio Website

A static, frontend-only Digital Innovation Studio website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Project Structure

```text
digital-studio/
├── index.html          # Homepage (Hero, Featured Products, Categories, Intro, Services, CTA)
├── products.html       # Full Product Catalog with live category filtering & search
├── projects.html       # Selected Studio Projects showcase
├── about.html          # Studio philosophy, vision, mission, core expertise & policies
├── contact.html        # Direct contact details, social channels & external-compatible form
├── assets/
│   ├── css/
│   │   └── style.css   # Complete responsive design system (strict 5-color palette)
│   ├── js/
│   │   ├── data.js     # Centralized product catalog, services, projects & studio config
│   │   ├── products.js # Dynamic product grid rendering, filtering, search & redirection
│   │   └── main.js     # Marquee, navigation, dynamic sections & scroll reveal
│   ├── images/
│   │   ├── branding/
│   │   ├── products/
│   │   ├── projects/
│   │   └── services/
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Design System & Palette

Strictly adheres to the 5-color dark editorial theme:
- **Background:** `#0b0d10` (with subtle radial `#151921` + sky-blue glow)
- **Primary Surface / Cards:** `#151921`
- **Primary Accent / Buttons:** `#38bdf8` (`#0b0d10` text on accent surfaces)
- **Borders / Muted Elements:** `#2a3241`
- **Primary Text & Headings:** `#f4f6fa`

## Managing Products & Content

All products, courses, external redirect URLs, services, projects, and studio details are managed in `assets/js/data.js`:
- Set `published: true` or `false` to control visibility.
- Set `featured: true` to highlight items on the homepage (2 rows x 4 columns on desktop).
- Update `url` on any product object to configure its external enrollment or purchase destination.

## Deployment

This project requires zero build steps or server dependencies and can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
