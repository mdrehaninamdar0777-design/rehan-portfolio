# 🌐 Rehan.dev — Personal Portfolio Website

A fully responsive personal portfolio website built to showcase my projects, skills, and development journey. Features a clean dark developer aesthetic, tab-based SPA navigation, and optimized performance.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-264DE4?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📸 Preview

> Open `index.html` in your browser to view the site locally.

---

## ✨ Features

- **Tab-based SPA Navigation** — clicking navbar items shows only the selected section; no page scrolling
- **Responsive Design** — fully optimized for desktop, tablet, and mobile
- **Smooth Reveal Animations** — elements animate in as sections become active
- **Animated Hero Section** — gradient name, blinking cursor, floating badge, and orb effects
- **Skills Section** — animated progress bars per technology
- **Projects Section** — project cards with image previews, tech stack tags, and action buttons
- **Working Contact Form** — client-side validation with toast notification feedback
- **Favicon & Logo** — custom Rehan.Dev branding in navbar and browser tab
- **Dark Developer Theme** — `#080c12` base with cyber blue (`#3b82f6`) accent

---

## 🗂️ Project Structure

```
portfolio_project/
│
├── index.html              # Main HTML — all sections and tab panels
├── style.css               # All styles — variables, layout, components
├── script.js               # Tab navigation, animations, form, LocalStorage apps
│
├── assets/
│   └── images/
│       ├── portfolio.png   # Portfolio project screenshot
│       ├── SpendWise.png   # SpendWise project screenshot
│       └── Task.png        # Task Manager project screenshot
│
├── images/
│   ├── logo-full.png       # Full navbar logo (Rehan.Dev)
│   ├── logo-icon.png       # Icon-only logo (used for favicon)
│   └── profile.jpg         # Profile photo
│
├── favicon.ico             # Browser tab icon
├── favicon.png             # Fallback favicon
├── favicon-32.png          # 32×32 favicon
└── resume.pdf              # Downloadable resume
```

---

## 🚀 Getting Started

### View Locally

No build tools or dependencies required.

1. **Download or clone** this repository:
   ```bash
   git clone https://github.com/mdrehaninamdar0777-design/portfolio.git
   ```

2. **Open** `index.html` in any modern browser:
   ```bash
   # Using VS Code Live Server (recommended)
   # Right-click index.html → "Open with Live Server"

   # Or simply double-click index.html
   ```

That's it — no npm install, no build step.

---

## 🧭 Navigation Sections

| Tab | Content |
|-----|---------|
| **Home** | Hero section with name, tagline, CTA buttons, and social links |
| **About** | Personal info cards, bio, and stats (projects, skills, year) |
| **Skills** | Skill cards with animated progress bars |
| **Projects** | Project cards with screenshots, descriptions, and links |
| **Contact** | Contact info + message form with validation |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Semantic structure and tab panel layout |
| CSS3 | Custom properties, grid/flexbox, animations |
| JavaScript (ES6+) | Tab switching, reveal animations, form validation |
| LocalStorage | Data persistence for embedded apps |
| Google Fonts | Poppins · Inter · Fira Code |
| Remix Icons | Icon library via CDN |

---

## 📁 Projects Showcased

### 🌐 Rehan.dev — Personal Portfolio *(this site)*
> A fully responsive portfolio with tab-based navigation, skill animations, and project showcases.
- **Tech:** HTML5, CSS3, JavaScript

### 💰 SpendWise — Expense Tracker
> Log income and expenses, track real-time balance, filter transactions. Data saved with LocalStorage.
- **Tech:** HTML5, CSS3, JavaScript, LocalStorage

### 📋 Task Manager with Dashboard
> Add, edit, delete, and complete tasks with priority levels. Live dashboard shows total/completed/pending counts.
- **Tech:** HTML5, CSS3, JavaScript, LocalStorage

---

## 🖼️ Adding Project Screenshots

Place your own screenshots inside `assets/images/` with these exact filenames:

```
assets/images/portfolio.png    ← screenshot of your portfolio
assets/images/SpendWise.png    ← screenshot of SpendWise
assets/images/Task.png         ← screenshot of Task Manager
```

**Recommended size:** `1280×800px` (PNG format preferred for dark backgrounds)

> If an image file is missing, the card falls back to its CSS-illustrated preview automatically.

---

## 🎨 Customization

All design tokens are defined as CSS variables in `style.css`:

```css
:root {
  --bg-primary:    #080c12;   /* Main background */
  --bg-secondary:  #0d1421;   /* Section alt background */
  --accent:        #3b82f6;   /* Primary blue accent */
  --text-primary:  #f1f5f9;   /* Main text */
  --text-secondary:#94a3b8;   /* Muted text */
  --font-heading:  'Poppins', sans-serif;
  --font-body:     'Inter', sans-serif;
  --font-mono:     'Fira Code', monospace;
}
```

To change the accent color across the entire site, update `--accent` only.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|-----------|-----------|
| `> 1024px` | Full two-column hero, side-by-side grids |
| `≤ 1024px` | Single column hero, stacked about/contact grids |
| `≤ 768px` | Hamburger menu, single column projects |
| `≤ 480px` | Stacked buttons, full-width form inputs |

---

## 📬 Contact

**Mohammed Rehan Inamdar**

- 📧 Email: [md.rehaninamdar0777@gmail.com](mailto:md.rehaninamdar0777@gmail.com)
- 💼 LinkedIn: [Mohammed Rehan Inamdar](https://www.linkedin.com/in/mohammed-rehan-inamdar-867485394/)
- 🐙 GitHub: [mdrehaninamdar0777-design](https://github.com/mdrehaninamdar0777-design)

---

## 📄 License

This project is open source and available for personal and educational use.

---

<p align="center">Built with ❤️ & code by <strong>Mohammed Rehan Inamdar</strong></p>
