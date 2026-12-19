# Romi — Portfolio (Pure HTML5 & CSS3)

Standalone static version of the portfolio, migrated from React / Vite / TanStack / Tailwind CSS into pure **HTML5**, **CSS3**, and local assets.

No JavaScript, Node.js, build tools, or local server are required.

---

## How to Open

Double-click `index.html` to open it directly in any modern browser (`file://`), or open the folder in Visual Studio Code and open `index.html` / `es/index.html`.

---

## Folder Structure

```text
portfolio-html-css/
├── index.html                  # Home (English)
├── pages/
│   ├── work.html               # Selected work (English)
│   ├── about.html              # About (English)
│   ├── contact.html            # Contact (English)
│   ├── ecolors.html            # eColors case study (English)
│   ├── rainbow.html            # Rainbow case study (English)
│   └── golden-cookies.html     # Golden Cookies case study (English)
├── es/
│   ├── index.html              # Inicio (Español)
│   └── pages/
│       ├── work.html           # Proyectos (Español)
│       ├── about.html          # Sobre mí (Español)
│       ├── contact.html        # Contacto (Español)
│       ├── ecolors.html        # Caso de estudio eColors (Español)
│       ├── rainbow.html        # Caso de estudio Rainbow (Español)
│       └── golden-cookies.html # Caso de estudio Golden Cookies (Español)
├── css/
│   └── styles.css              # Complete design system & responsive styles
├── assets/
│   ├── images/                 # Project cover images (.jpg)
│   ├── icons/                  # favicon.ico
│   └── fonts/                  # Local .woff2 fonts + fonts.css
└── README.md
```

---

## Where to Edit

- **Text & content (English):** Edit `index.html` and the files inside `pages/`.
- **Text & content (Spanish):** Edit `es/index.html` and the files inside `es/pages/`.
- **Profile placeholders:** Replace `[ADD EMAIL ADDRESS]`, `[ADD LINKEDIN URL]`, `[ADD GITHUB URL]`, `[ADD BEHANCE URL]`, and `[ADD YEAR]` / case-study placeholders in the HTML files.
- **Colors, typography, spacing, layout & animations:** Edit `css/styles.css`. All design tokens are defined at the top inside `:root`.
- **Images:** Replace or add images inside `assets/images/` and update the `src` attributes in the HTML files (for example, to replace the Hero or About portrait placeholder, replace `<div class="image-placeholder">...</div>` with `<img src="assets/images/your-photo.jpg" alt="...">`).

---

## Fonts & Offline Use

The original fonts (**Instrument Serif**, **DM Sans**, and **JetBrains Mono**) are downloaded locally inside `assets/fonts/` and loaded through `assets/fonts/fonts.css` (imported by `css/styles.css`). No external CDN is required.

---

## Pure HTML/CSS Alternatives & Limitations

Because this version contains **zero JavaScript**:

1. **Theme toggle (Light / Dark):** Works using a pure CSS checkbox (`#theme-toggle`) and `:has()`. Modern browsers support it immediately, but the selected theme resets to Light when navigating to another HTML page because there is no `localStorage`.
2. **Mobile navigation menu:** Works using a pure CSS checkbox (`#menu-toggle`). No JavaScript required.
3. **Language switcher (EN / ES):** Implemented as standard HTML links between English pages (`index.html`, `pages/*.html`) and Spanish pages (`es/index.html`, `es/pages/*.html`).
4. **Custom cursor:** Omitted (tracking mouse coordinates requires JavaScript). The native cursor is used everywhere; project card hover circles (`VIEW PROJECT` / `VER PROYECTO`) still animate cleanly with pure CSS.
5. **Scroll-hide navbar:** The header remains cleanly fixed at the top with a subtle backdrop blur instead of hiding on scroll-down / showing on scroll-up.
6. **Scroll-reveal animations:** Content is always visible immediately (no hidden elements waiting for `IntersectionObserver`). The page-entrance animation and all hover/focus transitions remain active.
7. **Reading progress bar (Case Studies):** Uses pure CSS scroll-driven animation (`animation-timeline: scroll()`). Browsers that support it show a live progress bar below the header; older browsers omit it gracefully.
8. **Active section highlight in Case Studies:** All sticky section anchor links work smoothly with `#id` scrolling, but automatic scroll-spy highlighting requires JavaScript and is omitted.
9. **Scroll-to-top button:** Always visible as a standard smooth-scrolling `<a href="#top">` button in the bottom-right corner.
10. **Contact form:** Uses native HTML `action="mailto:..."` submission instead of a JS handler and status message. Replace `[ADD EMAIL ADDRESS]` with your real email address before publishing.
11. **Copyright year:** Hardcoded as `2026` in the footer HTML (update manually if needed).
