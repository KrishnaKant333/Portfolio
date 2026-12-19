/**
 * Personal Developer Portfolio — Progressive Enhancement Script
 * Keeps JavaScript minimal: mobile menu toggle, configurable project links,
 * active section highlighting, and current footer year.
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. Configurable Project Links
   *    Verified GitHub repository and live demo URLs.
   * -------------------------------------------------------------------------- */
  const PROJECT_LINKS = {
    "shelflife-ed": {
      repo: "https://github.com/KrishnaKant333/ShelfLife",
      demo: "https://shelflife-kks.vercel.app/"
    },
    "gesturebot": {
      repo: "https://github.com/KrishnaKant333/GestureBot",
      demo: ""
    },
    "pulsenote": {
      repo: "https://github.com/KrishnaKant333/PulseNote",
      demo: "https://pulsenote-kks.vercel.app/"
    },
    "nexttask": {
      repo: "https://github.com/KrishnaKant333/NextTask",
      demo: "https://next-task-sandy-five.vercel.app/"
    }
  };

  function renderProjectLinks() {
    const containers = document.querySelectorAll("[data-project-links]");

    containers.forEach((container) => {
      const key = container.getAttribute("data-project-links");
      const config = PROJECT_LINKS[key];
      if (!config) return;

      const links = [];
      if (config.repo) {
        links.push({ label: "Source Code", href: config.repo });
      }
      if (config.demo) {
        links.push({ label: "Live Demo", href: config.demo });
      }

      if (links.length === 0) return;

      container.innerHTML = "";
      links.forEach(({ label, href }) => {
        const anchor = document.createElement("a");
        anchor.className = "project-link";
        anchor.href = href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = label + " \u2197";
        container.appendChild(anchor);
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 2. Mobile Navigation Toggle
   * -------------------------------------------------------------------------- */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-navigation");
    if (!toggle || !nav) return;

    const closeNav = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      nav.classList.toggle("is-open", !isExpanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 3. Active Section Highlighting
   * -------------------------------------------------------------------------- */
  function initActiveSectionObserver() {
    if (!("IntersectionObserver" in window)) return;

    const navLinks = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (sections.length === 0) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* --------------------------------------------------------------------------
   * 4. Dynamic Footer Year
   * -------------------------------------------------------------------------- */
  function initCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  renderProjectLinks();
  initMobileNav();
  initActiveSectionObserver();
  initCurrentYear();
})();
