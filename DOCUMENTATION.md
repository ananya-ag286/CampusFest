# CampusFest 2026 - Project Documentation

## 1. Purpose

CampusFest 2026 is a beginner-level frontend web development project built for the annual college festival of **ABES Engineering College, Ghaziabad** (December 25–27, 2026). The goal of the portal is to provide students with one clear website where they can discover festival dates, browse competitions, plan their schedule, register for events, view campus photos, and access coordinator contact details.

## 2. Core Features

1. **Multi-Page Navigation**: Consistent header and footer across five HTML pages (`index.html`, `events.html`, `register.html`, `gallery.html`, `contact.html`) with a mobile hamburger menu toggle.
2. **Live Countdown Timer & Announcements**: Calculates the remaining days, hours, minutes, and seconds until the festival opening on December 25, 2026 at 9:00 AM, handles live-festival and post-festival states, and highlights key festival updates in a dedicated homepage announcements section.
3. **Interactive Event Filtering**: Allows visitors on `events.html` to filter the 8 events by category (`All Events`, `Technical`, `Cultural`, `Creative`, `Fun`) and filter the schedule cards on `index.html` by festival day.
4. **Client-Side Registration & Persistence**: Validates participant details on `register.html`, shows clear field-level error messages for invalid or empty inputs, pre-selects an event when opened from an event card (`?event=...`), and stores entries in `localStorage` under the key `campusfest_registrations`.
5. **Interactive Photo Lightbox**: Lets visitors click any image on `gallery.html` to open an enlarged preview with previous, next, and close controls.
6. **Contact Form Validation**: Validates name, email, subject, and message length on `contact.html` before showing a confirmation banner.

## 3. Implementation Overview

- **HTML (`*.html`)**: Each page uses semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and relative asset paths so the project works both when opening `index.html` directly and when deployed to GitHub Pages.
- **CSS (`style.css`)**: Uses a dark navy (`#121735`) and warm coral (`#ff6b4a`) color palette paired with clean light content sections. Responsive breakpoints at `992px` and `768px` adjust multi-column grids to single-column layouts, enable the collapsible mobile menu, and stack schedule cards cleanly on small screens.
- **JavaScript (`script.js`)**: Organised into straightforward helper functions (`setupMobileMenu`, `setupActiveNav`, `setupCountdown`, `setupEventFilters`, `setupScheduleFilters`, `setupRegistrationForm`, `setupGalleryLightbox`, and `setupContactForm`) that check for page elements before attaching event listeners so one shared script runs cleanly across all five pages without console errors.
