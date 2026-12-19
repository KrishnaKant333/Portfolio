# Krishnakant Sharma — Personal Developer Portfolio

InternCircle Fullstack Web Development — Project 01.

A responsive, editorial-style personal developer portfolio built with semantic HTML5, modern CSS3 (Flexbox, Grid, and custom properties), and minimal vanilla JavaScript.

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   └── images/
│       └── favicon.svg
└── README.md
```

## Features

- **Semantic HTML5:** Structured with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`, plus a keyboard skip-to-content link.
- **Responsive Layout:** Mobile-first CSS Flexbox and Grid layouts designed for mobile (`360px`), tablet (`768px`), and desktop (`1280px+`) screens.
- **Accessibility:** Visible `:focus-visible` outlines, accessible mobile menu (`aria-expanded` and `Escape` key support), high-contrast typography, and `prefers-reduced-motion` support.
- **Sections Included:** Hero, About (Education & Current Focus), Skills, Featured Projects (ShelfLife, GestureBot, PulseNote, NextTask), Experience (Vyonex), Certifications, and Contact.

## Running Locally

Because this is a static site with no build step, you can run it in any of the following ways:

- **Option 1 — VS Code Live Server:**
  1. Open this folder in VS Code.
  2. Use the **Live Server** extension and click **Go Live** on `index.html`.
- **Option 2 — Python HTTP Server:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.
- **Option 3 — Direct File:**
  Open `index.html` directly in Chrome, Edge, or Firefox.

## GitHub Pages Deployment

1. Push changes to the `main` branch of `https://github.com/KrishnaKant333/portfolio`.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Open the published site at `https://krishnakant333.github.io/portfolio/`.
