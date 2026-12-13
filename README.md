# CampusFest 2026 - Responsive College Event Portal

**Live Website:** [https://ananya-ag286.github.io/CampusFest/](https://ananya-ag286.github.io/CampusFest/)  
**GitHub Repository:** [https://github.com/ananya-ag286/CampusFest](https://github.com/ananya-ag286/CampusFest)

## Project Overview

CampusFest 2026 is a responsive multi-page college festival event portal designed for **ABES Engineering College, Ghaziabad**. The festival is scheduled for **December 25–27, 2026**, and the portal helps students explore upcoming competitions, filter events by category, view the three-day schedule, preview campus event visuals, register for events, and view organising committee contact information.

## Features

- **Responsive Homepage (`index.html`)**: Includes a navigation bar, hero section with festival dates and venue details, festival highlights, featured events, and a footer.
- **Countdown Timer**: Counts down days, hours, minutes, and seconds to the festival start on December 25, 2026 at 9:00 AM, and updates status text when the festival is live or concluded.
- **Announcements Section**: Displays five festival updates ordered from newest to oldest, with `Important` badges and action links to relevant pages and sections.
- **Festival Schedule with Day Filters**: Displays all 8 scheduled events across December 25, 26, and 27, 2026 (Friday, Saturday, and Sunday) with date selector cards, an `All Days` toggle, and direct registration links.
- **Event Listings with Category Filters (`events.html`)**: Lists 8 competitions across `Technical`, `Cultural`, `Creative`, and `Fun` categories with JavaScript category filtering and `?event=` registration pre-selection links.
- **Event Registration Form (`register.html`)**: Collects full name, college email, phone number, college name, department, year of study, and event selection with JavaScript validation and inline error messages.
- **Local Registration Storage (`localStorage`)**: Saves valid registrations in the browser's `localStorage` so submitted entries stay visible after refreshing the page, with `Remove` and `Clear All` options.
- **Festival Preview Gallery with Lightbox (`gallery.html`)**: Displays illustrative preview images in a responsive grid with a lightbox viewer supporting previous/next arrows, close button, image counter, backdrop click, background scroll lock, and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Contact Page (`contact.html`)**: Presents organising committee roles, college location details, and a contact form with client-side validation.
- **Mobile Navigation**: Collapsible hamburger menu for smaller screens and active link highlighting across pages and the homepage `#schedule` section.

## Technology Stack

- **HTML5**: Used for semantic page structure across all five pages (`index.html`, `events.html`, `register.html`, `gallery.html`, `contact.html`).
- **CSS3**: Used in `style.css` for the dark navy (`#121735`), coral (`#ff6b4a`), and light background palette, Flexbox and CSS Grid layouts, card hover transitions, lightbox styling, and responsive media queries.
- **Vanilla JavaScript**: Used in `script.js` for DOM manipulation, mobile menu toggling, active navigation highlighting, countdown calculation, event and schedule filtering, form validation, `localStorage` handling, and the gallery lightbox.
- **Browser `localStorage`**: Used to persist event registration entries locally in the user's browser.
- **Git and GitHub**: Used for version control and hosting the repository.
- **GitHub Pages**: Used to deploy and serve the static website.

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

## Local Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/ananya-ag286/CampusFest.git
   ```
2. Open the cloned `CampusFest` folder:
   ```bash
   cd CampusFest
   ```
3. Open `index.html` directly in any modern web browser (double-click `index.html` or run `start index.html` on Windows).

## GitHub Pages Deployment

This project is deployed as a static site using **GitHub Pages** from the `main` branch (`/ (root)` folder) and is accessible at:

[https://ananya-ag286.github.io/CampusFest/](https://ananya-ag286.github.io/CampusFest/)

## Registration Data Note

Event registrations submitted on `register.html` are stored locally using the browser's `localStorage` under the key `campusfest_registrations`. Registration data is saved separately in each visitor's own browser and is **not** sent to a central database or backend server.

## Contact Form Note

The contact form on `contact.html` is a frontend demonstration. It validates all required fields in JavaScript before displaying a confirmation notice, and does **not** send emails or deliver messages to a server.

## Learning Outcomes

Through building CampusFest 2026, this project covers:

- Structuring a multi-page static website with semantic HTML5
- Designing consistent layouts, color themes, and responsive breakpoints with CSS3 Flexbox and Grid
- Handling user interactions through Vanilla JavaScript DOM manipulation
- Implementing client-side form validation with clear error feedback
- Persisting client-side data with `localStorage`
- Managing project history with Git and deploying a static site via GitHub Pages

## Author

**Ananya Agrawal**
