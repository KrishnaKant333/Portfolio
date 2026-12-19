# Krishnakant Sharma — Personal Developer Portfolio

InternCircle Fullstack Web Development — Project 01.

A responsive, editorial-style personal developer portfolio built with semantic HTML5, modern CSS3 (Flexbox, Grid, and custom properties), and minimal vanilla JavaScript.

## Project Structure

```text
project-1/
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
- **Responsive Layout:** Mobile-first CSS Flexbox and Grid layouts tested across 360px, 768px, 1280px, and larger screens.
- **Accessibility:** Visible `:focus-visible` outlines, accessible mobile menu (`aria-expanded` and `Escape` key support), sufficient contrast, and `prefers-reduced-motion` support.
- **Configurable Project Links:** Project repository and live demo URLs can be configured in `script.js` inside `PROJECT_LINKS`.

## Before Publishing — Placeholders to Update

1. **LinkedIn & Email (`index.html`):**
   Search for `TODO-REPLACE` in `index.html` (in both the Contact section and Footer) and replace the placeholder LinkedIn URL and email address with your real details.
2. **Project Links (`script.js`):**
   Update `PROJECT_LINKS` in `script.js` with repository or live demo URLs when available.

## Running Locally

Because this is a static site with no build step, you can run it in any of the following ways:

- **Option 1 — VS Code Live Server:**
  1. Open this folder in VS Code.
  2. Install/use the **Live Server** extension and click **Go Live** on `index.html`.
- **Option 2 — Python HTTP Server:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.
- **Option 3 — Direct File:**
  Open `index.html` directly in Chrome, Edge, or Firefox.

## Deploying to GitHub Pages

1. Create a new public repository on GitHub (for example, `portfolio` or `<username>.github.io`).
2. Initialize Git in this folder (if not already initialized), commit your files, and push to `main`:
   ```bash
   git init
   git add index.html style.css script.js assets README.md
   git commit -m "Add personal developer portfolio"
   git branch -M main
   git remote add origin https://github.com/KrishnaKant333/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait 1–2 minutes and open the published GitHub Pages URL.
