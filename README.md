# Rehan.dev — Personal Portfolio Website

A responsive personal developer portfolio built with vanilla HTML5, CSS3, and JavaScript to showcase my projects, technical skills, and academic journey.

- **Production URL:** [https://rehan-portfolio-brown.vercel.app](https://rehan-portfolio-brown.vercel.app)
- **GitHub Repository:** [https://github.com/mdrehaninamdar0777-design/rehan-portfolio](https://github.com/mdrehaninamdar0777-design/rehan-portfolio)

---

## Features

- **Tab-Based SPA Navigation** — Instant switching across Home, About, Skills, Projects, and Contact panels without page reloads.
- **Responsive Design** — Optimized for desktop, tablet, and mobile screens (`320px`, `375px`, `768px`, `1024px`, and wide desktop).
- **Dark Developer Theme** — `#080c12` base background with `#3b82f6` cyber blue accents, `Poppins`, `Inter`, and `Fira Code` typography.
- **24 Categorized Skills** — Organized into 7 filterable categories (`All`, `Programming`, `Frontend`, `Backend`, `Database`, `Authentication`, `Tools`, `CS Fundamentals`) with locally stored authentic SVG brand logos and Remix Icons.
- **Showcased Projects** — Featured BuildStack card and grid cards for SpendWise and Rehan.dev with verified repository and live demo links.
- **Accessible & SEO-Ready** — Canonical URL, Open Graph/Twitter metadata, keyboard focus indicators, `prefers-reduced-motion` support, and accessible mobile menu states.
- **Resume Download** — Direct download of `resume.pdf` as `Mohammed_Rehan_Inamdar_Resume.pdf` from the desktop navbar, mobile menu, and hero section.
- **Web3Forms Contact Form & Direct Gmail Links** — Client-side validation, spam honeypot, and async Web3Forms submission, paired with direct Gmail compose links across the Hero, Contact, and Footer sections.

---

## Project Structure

```text
rehan-portfolio/
├── index.html              # Main HTML — navbar, 5 tab panels, footer, toast
├── style.css               # Design tokens, layout, components, responsive rules
├── script.js               # Tab navigation, reveal animations, mobile menu, form & toast
├── README.md               # Project documentation
├── resume.pdf              # Professional resume PDF (downloaded as Mohammed_Rehan_Inamdar_Resume.pdf)
├── favicon.ico             # Browser tab icon
├── favicon.png             # 64x64 favicon
├── favicon-32.png          # 32x32 favicon
└── images/
    ├── logo-full.png       # Navbar brand logo
    ├── logo-icon.png       # Icon-only brand logo
    ├── profile.jpg         # Profile photograph
    ├── buildstack.png      # BuildStack featured project screenshot
    ├── portfolio.png       # Rehan.dev portfolio screenshot
    ├── spendwise.png       # SpendWise screenshot
    └── icons/              # Local SVG brand logos for the Skills section
```

---

## Getting Started (VS Code Live Server)

No build tools or package installations are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mdrehaninamdar0777-design/rehan-portfolio.git
   cd rehan-portfolio
   ```
2. **Open in VS Code** and right-click `index.html` → **"Open with Live Server"** (or use the **Go Live** button in the VS Code status bar).

---

## Projects Showcased

1. **BuildStack — Developer Learning Platform (Featured)**
   - Full-stack learning platform with structured career roadmaps, curated video/doc resources, original study notes, server-scored quizzes, practice challenges, personal notes, bookmarks, and progress tracking.
   - **Tech:** Next.js, React, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, Firebase Auth
   - **Repo:** [github.com/mdrehaninamdar0777-design/buildstack](https://github.com/mdrehaninamdar0777-design/buildstack)
   - **Live:** [buildstack-alpha.vercel.app](https://buildstack-alpha.vercel.app/)
2. **SpendWise — Personal Expense Tracker**
   - Personal finance management app with Firebase Authentication (email/password, Google sign-in, password reset), user-specific local records, summaries, transaction history, CSV import/export, and JSON backup.
   - **Tech:** HTML5, CSS3, JavaScript, Firebase Authentication, LocalStorage
   - **Repo:** [github.com/mdrehaninamdar0777-design/SpendWise-Aoo](https://github.com/mdrehaninamdar0777-design/SpendWise-Aoo)
   - **Live:** [spend-wise-aoo.vercel.app](https://spend-wise-aoo.vercel.app/)
3. **Rehan.dev — Personal Portfolio**
   - Personal developer portfolio with tab-based navigation, categorized skills, and responsive layouts.
   - **Tech:** HTML5, CSS3, JavaScript
   - **Repo:** [github.com/mdrehaninamdar0777-design/rehan-portfolio](https://github.com/mdrehaninamdar0777-design/rehan-portfolio)
   - **Live:** [rehan-portfolio-brown.vercel.app](https://rehan-portfolio-brown.vercel.app/)

---

## Contact Integration

- **Contact Form:** Uses the Web3Forms API (`POST https://api.web3forms.com/submit`) with client-side field validation, loading states, duplicate-submission prevention, a 15-second request timeout, and a hidden honeypot field.
- **Direct Email Links:** Hero, Contact, and Footer email links open Gmail compose (`https://mail.google.com/mail/?view=cm&fs=1&to=md.rehaninamdar0777%40gmail.com`) in a new tab with `rel="noopener noreferrer"`.

---

## Icon Asset Sources

- **Devicon** (`jsdelivr` CDN, MIT License) — Local SVGs in `images/icons/` for C, Java, JavaScript, HTML5, CSS3, React, Next.js, Tailwind CSS, Node.js, Express, MongoDB, Mongoose, Firebase, Git, GitHub, and VS Code.
- **Simple Icons** (`cdn.simpleicons.org`, CC0 1.0) — Local SVGs in `images/icons/` for MongoDB Atlas, JWT, npm, and Vercel.
- **Remix Icon v4.2.0** (`jsdelivr` CDN, Apache-2.0) — UI icons and conceptual CS/storage/API skill icons.

---

## Contact

**Mohammed Rehan Inamdar** — Web Developer

- Email: [md.rehaninamdar0777@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=md.rehaninamdar0777%40gmail.com)
- LinkedIn: [linkedin.com/in/md-rehan-inamdar](https://www.linkedin.com/in/md-rehan-inamdar/)
- GitHub: [github.com/mdrehaninamdar0777-design](https://github.com/mdrehaninamdar0777-design)
