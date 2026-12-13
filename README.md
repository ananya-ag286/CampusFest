# CampusFest 2026 - College Event Portal

CampusFest 2026 is a responsive multi-page college festival website for **ABES Engineering College, Ghaziabad**, built with HTML5, CSS3, and Vanilla JavaScript. It allows students to explore upcoming festival events (December 25–27, 2026), filter competitions by category, view the three-day schedule, register for events with browser-based `localStorage` persistence, browse a photo gallery with a lightbox viewer, and view  contact details for the organising team.

## Features

- **Homepage (`index.html`)**: Navigation bar, festival hero banner with date (December 25–27, 2026) and venue details (ABES Engineering College, Ghaziabad), live countdown timer to December 25, 2026, festival highlights, announcements section, featured events, and a date-filterable three-day event schedule.
- **Event Listings (`events.html`)**: 8 events across Technical, Cultural, Creative, and Fun categories with JavaScript category filtering and direct event-specific registration links.
- **Event Registration (`register.html`)**: Form validation for full name, email, phone number, college, department, year of study, and event selection. Valid submissions are saved in browser `localStorage` so registrations remain visible after refreshing the page.
- **Festival Gallery (`gallery.html`)**: Responsive photo grid with a JavaScript lightbox modal supporting next/previous navigation and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Contact Page (`contact.html`)**: Organising team directory with  contact placeholders, college location (ABES Engineering College, Ghaziabad, Uttar Pradesh, India), and a contact form with frontend validation.
- **Responsive Layout**: Mobile-friendly hamburger navigation menu, adaptive grids, and stacked schedule cards on small screens with no horizontal scrolling.

## Technologies Used

- HTML5 (semantic page structure)
- CSS3 (Flexbox, CSS Grid, and responsive media queries)
- Vanilla JavaScript (DOM manipulation, form validation, countdown timer, lightbox, and `localStorage`)

## Folder Structure

```text
CampusFest/
├── index.html
├── events.html
├── register.html
├── gallery.html
├── contact.html
├── style.css
├── script.js
├── assets/
│   └── images/
│       ├── hero-fest.jpg
│       ├── event-hackathon.jpg
│       ├── event-music.jpg
│       ├── event-dance.jpg
│       ├── event-art.jpg
│       ├── event-quiz.jpg
│       ├── event-photo.jpg
│       ├── event-gaming.jpg
│       └── event-treasure.jpg
├── README.md
└── DOCUMENTATION.md
```

## How to Run the Project

### Option 1: Open Locally in a Browser
1. Download or clone this repository.
2. Open the `CampusFest` folder.
3. Double-click `index.html` to open it directly in any modern web browser.

### Option 2: Host on GitHub Pages
1. Push the contents of the `CampusFest` folder to a GitHub repository.
2. Go to **Settings > Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.
