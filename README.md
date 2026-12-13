<div align="center">

<h1>CampusFest 2026</h1>

<p><strong>Responsive College Event Portal for ABES Engineering College, Ghaziabad</strong></p>

<p>
  <a href="https://ananya-ag286.github.io/CampusFest/">
    <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-ff6b4a?style=flat-square" alt="Live Demo on GitHub Pages">
  </a>
  <a href="#technology-stack">
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  </a>
  <a href="#technology-stack">
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  </a>
  <a href="#technology-stack">
    <img src="https://img.shields.io/badge/JavaScript-Vanilla-121735?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="Vanilla JavaScript">
  </a>
  <a href="#github-pages-deployment">
    <img src="https://img.shields.io/badge/Hosted_on-GitHub_Pages-121735?style=flat-square&logo=github" alt="Hosted on GitHub Pages">
  </a>
</p>

<p>
  <a href="https://ananya-ag286.github.io/CampusFest/">Live Website</a> &middot;
  <a href="https://github.com/ananya-ag286/CampusFest">Repository</a> &middot;
  <a href="DOCUMENTATION.md">Project Documentation</a> &middot;
  <a href="#getting-started">Getting Started</a>
</p>

<img src="assets/images/hero-fest.jpg" alt="CampusFest 2026 outdoor festival stage preview" width="760">

</div>

---

## Project Overview

**CampusFest 2026** is a responsive multi-page college festival portal built for **ABES Engineering College, Ghaziabad** for the annual three-day festival scheduled on **December 25–27, 2026** (Friday–Sunday).

Built entirely with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** without external frameworks or libraries, the portal enables students to explore festival updates, filter 8 competitions across four categories, plan their three-day schedule, preview event visuals, submit validated event registrations persisted locally in the browser, and view organising committee contact information.

---

## Live Demo & Repository Links

| Resource | URL |
| --- | --- |
| Live Website | [https://ananya-ag286.github.io/CampusFest/](https://ananya-ag286.github.io/CampusFest/) |
| GitHub Repository | [https://github.com/ananya-ag286/CampusFest](https://github.com/ananya-ag286/CampusFest) |
| Technical Notes | [DOCUMENTATION.md](DOCUMENTATION.md) |

---

## Features

- **Responsive Multi-Page Layout**: Consistent header navigation bar, dark navy (`#121735`) and coral (`#ff6b4a`) theme, light content sections, and footer across all five pages.
- **Mobile Navigation & Active State Tracking**: Collapsible hamburger menu for smaller screens and automatic active link highlighting across pages and when scrolling into `#schedule`.
- **Live Festival Countdown Timer**: Counts down days, hours, minutes, and seconds to the opening on **December 25, 2026 at 9:00 AM**, and updates the status message during the live festival window (through December 27, 2026 at 9:00 PM) and after conclusion.
- **Festival Announcements**: Displays 5 festival notices in descending chronological order (`Dec 11` to `Dec 05, 2026`), featuring a full-width lead card, `Important` badges, category tags, and direct action links.
- **Event Listings & Category Filtering**: Showcases 8 events across `Technical`, `Cultural`, `Creative`, and `Fun` categories with JavaScript filter buttons and `?event=` query links that pre-select the chosen event on the registration page.
- **Three-Day Schedule Itinerary**: Organises all 8 events across Day 01 (Friday, Dec 25), Day 02 (Saturday, Dec 26), and Day 03 (Sunday, Dec 27) with date selector cards and an `All Days` toggle.
- **Validated Registration Form & `localStorage` Persistence**: Validates full name, email format, 10–13 digit phone number, college name, department, year of study, and event selection before storing entries under `campusfest_registrations`, with per-item `Remove` and `Clear All` controls.
- **Preview Gallery & Lightbox Modal**: Responsive photo grid with hover overlays and an interactive lightbox supporting previous/next circular arrows, close button, image counter (`X / 8`), backdrop click, background scroll lock, and `Escape` / `ArrowLeft` / `ArrowRight` keyboard navigation.
- **Contact Page**: Lists organising committee roles, college location details, and a validated frontend contact form.

---

## Visual Preview

The portal uses dedicated illustrative visuals stored in `assets/images/` across its event cards, homepage hero, and preview gallery. You can explore the full rendered pages on the [Live Website](https://ananya-ag286.github.io/CampusFest/).

| Technical (`CodeSprint Hackathon`) | Cultural (`Battle of Bands`) | Creative (`Canvas Splash`) | Fun (`Campus Esports Arena`) |
| :---: | :---: | :---: | :---: |
| <img src="assets/images/event-hackathon.jpg" alt="CodeSprint Hackathon preview" width="190"> | <img src="assets/images/event-music.jpg" alt="Battle of Bands preview" width="190"> | <img src="assets/images/event-art.jpg" alt="Canvas Splash preview" width="190"> | <img src="assets/images/event-gaming.jpg" alt="Campus Esports Arena preview" width="190"> |

---

## Technology Stack

| Technology | Role in Project |
| --- | --- |
| **HTML5** | Semantic structure across `index.html`, `events.html`, `register.html`, `gallery.html`, and `contact.html` |
| **CSS3** | Dark navy/coral theme, Flexbox and CSS Grid layouts, card transitions, lightbox UI, and responsive breakpoints (`992px`, `768px`) in `style.css` |
| **Vanilla JavaScript** | DOM manipulation, active nav tracking, countdown timer, event/schedule filters, form validation, `localStorage` persistence, and lightbox controls in `script.js` |
| **Browser `localStorage`** | Client-side persistence for saved event registrations across page refreshes |
| **Git & GitHub** | Version control and source hosting |
| **GitHub Pages** | Static site hosting directly from the `main` branch |

---

## Project Structure

```text
CampusFest/
├── .gitignore
├── DOCUMENTATION.md
├── README.md
├── index.html
├── events.html
├── register.html
├── gallery.html
├── contact.html
├── style.css
├── script.js
└── assets/
    └── images/
        ├── hero-fest.jpg
        ├── event-art.jpg
        ├── event-dance.jpg
        ├── event-gaming.jpg
        ├── event-hackathon.jpg
        ├── event-music.jpg
        ├── event-photo.jpg
        ├── event-quiz.jpg
        └── event-treasure.jpg
```

---

## Pages & Functionality

| Page | Purpose | Live Link |
| --- | --- | --- |
| `index.html` | Hero banner, festival countdown, highlights, announcements, featured events, and 3-day schedule | [Home](https://ananya-ag286.github.io/CampusFest/index.html) |
| `events.html` | Full list of 8 events with category filter buttons (`All`, `Technical`, `Cultural`, `Creative`, `Fun`) | [Events](https://ananya-ag286.github.io/CampusFest/events.html) |
| `register.html` | Validated student registration form with `?event=` auto-selection and `localStorage` summary list | [Register](https://ananya-ag286.github.io/CampusFest/register.html) |
| `gallery.html` | 8-image festival preview grid with accessible lightbox modal and keyboard navigation | [Gallery](https://ananya-ag286.github.io/CampusFest/gallery.html) |
| `contact.html` | Organising committee roles, ABES Engineering College location details, and frontend demo contact form | [Contact](https://ananya-ag286.github.io/CampusFest/contact.html) |

---

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Edge, Firefox, or Safari)
- [Git](https://git-scm.com/) (optional, if cloning from the command line)

### Clone Repository

```bash
git clone https://github.com/ananya-ag286/CampusFest.git
cd CampusFest
```

### Run Locally

No build tools or dependencies are required. All assets and pages use relative paths:

- **Direct Browser Open:** Double-click `index.html` in your file explorer, or run:
  ```powershell
  start index.html
  ```
- **Optional Local Server:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

---

## GitHub Pages Deployment

The project is deployed as a static site on **GitHub Pages** from the root directory (`/`) of the `main` branch.

- **Live URL:** [https://ananya-ag286.github.io/CampusFest/](https://ananya-ag286.github.io/CampusFest/)

---

## Important Implementation Notes

### Registration Data Storage

Event registrations submitted through `register.html` are stored locally in the visitor's browser using `localStorage` under the key `campusfest_registrations`. Each browser maintains its own local entries; data is **not** transmitted to a backend server or central database.

### Contact Form Behaviour

The contact form on `contact.html` is a **frontend demonstration**. JavaScript validates all required fields and displays an inline confirmation notice upon valid input, without sending emails or storing submissions on a server.

---

## Learning Outcomes

- Structuring a cohesive multi-page web portal using semantic HTML5
- Building responsive layouts and reusable UI components with CSS3 Flexbox, CSS Grid, and media queries
- Implementing interactive filtering, timers, modal controls, and navigation state using Vanilla JavaScript
- Performing client-side form validation with clear per-field error messages
- Persisting and managing structured browser data using `localStorage`
- Managing project milestones with Git and deploying static websites on GitHub Pages

---

## Future Improvements

- Connect registration and contact forms to a backend API and database for centralized event management
- Add team member fields for multi-participant events such as `CodeSprint Hackathon` and `Battle of Bands`
- Provide downloadable PDF rulebooks for individual competitions

---

## Author

**Ananya Agrawal**  
GitHub: [@ananya-ag286](https://github.com/ananya-ag286)
