document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupActiveNav();
  setupCountdown();
  setupEventFilters();
  setupScheduleFilters();
  setupRegistrationForm();
  setupGalleryLightbox();
  setupContactForm();
});

function setupActiveNav() {
  var navLinks = document.querySelectorAll("#nav-links a[data-nav]");
  if (navLinks.length === 0) {
    return;
  }

  var path = window.location.pathname;
  var pageName = path.substring(path.lastIndexOf("/") + 1).toLowerCase();
  if (!pageName) {
    pageName = "index.html";
  }

  function setActiveNav(navKey) {
    for (var i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute("data-nav") === navKey) {
        navLinks[i].classList.add("active");
      } else {
        navLinks[i].classList.remove("active");
      }
    }
  }

  function updateIndexActiveNav(preferHash) {
    var scheduleSection = document.getElementById("schedule");
    if (preferHash && window.location.hash === "#schedule") {
      setActiveNav("schedule");
      return;
    }
    if (scheduleSection) {
      var rect = scheduleSection.getBoundingClientRect();
      if (rect.top <= 180 && rect.bottom > 180) {
        setActiveNav("schedule");
        return;
      }
    }
    setActiveNav("home");
  }

  if (pageName === "events.html") {
    setActiveNav("events");
  } else if (pageName === "gallery.html") {
    setActiveNav("gallery");
  } else if (pageName === "contact.html") {
    setActiveNav("contact");
  } else if (pageName === "register.html") {
    setActiveNav("");
  } else {
    updateIndexActiveNav(true);

    window.addEventListener("hashchange", function () {
      updateIndexActiveNav(true);
    });
    window.addEventListener("scroll", function () {
      updateIndexActiveNav(false);
    });

    var navList = document.getElementById("nav-links");
    var menuButton = document.getElementById("menu-toggle");
    var scheduleLink = document.querySelector('#nav-links a[data-nav="schedule"]');
    var homeLink = document.querySelector('#nav-links a[data-nav="home"]');

    if (scheduleLink) {
      scheduleLink.addEventListener("click", function () {
        setActiveNav("schedule");
        if (navList && menuButton) {
          navList.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (homeLink) {
      homeLink.addEventListener("click", function () {
        setActiveNav("home");
      });
    }
  }
}

function setupMobileMenu() {
  var menuButton = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");

  if (!menuButton || !navLinks) {
    return;
  }

  menuButton.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupCountdown() {
  var daysEl = document.getElementById("days");
  var hoursEl = document.getElementById("hours");
  var minutesEl = document.getElementById("minutes");
  var secondsEl = document.getElementById("seconds");
  var statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
    return;
  }

  var festivalStart = new Date("December 25, 2026 09:00:00").getTime();
  var festivalEnd = new Date("December 27, 2026 21:00:00").getTime();

  function updateTimer() {
    var now = new Date().getTime();

    if (now >= festivalEnd) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "CampusFest 2026 has concluded. Thank you for joining us at ABES Engineering College, Ghaziabad!";
      }
      return;
    }

    if (now >= festivalStart) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "CampusFest 2026 is live now! (December 25 - 27, 2026)";
      }
      return;
    }

    var distance = festivalStart - now;
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days < 10 ? "0" + days : String(days);
    hoursEl.textContent = hours < 10 ? "0" + hours : String(hours);
    minutesEl.textContent = minutes < 10 ? "0" + minutes : String(minutes);
    secondsEl.textContent = seconds < 10 ? "0" + seconds : String(seconds);
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

function setupEventFilters() {
  var filterButtons = document.querySelectorAll(".event-filter-btn");
  var eventCards = document.querySelectorAll(".event-card[data-category]");

  if (filterButtons.length === 0 || eventCards.length === 0) {
    return;
  }

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      var selectedCategory = this.getAttribute("data-filter");

      for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
      }
      this.classList.add("active");

      for (var k = 0; k < eventCards.length; k++) {
        var cardCategory = eventCards[k].getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          eventCards[k].classList.remove("hidden");
        } else {
          eventCards[k].classList.add("hidden");
        }
      }
    });
  }
}

function setupScheduleFilters() {
  var dayButtons = document.querySelectorAll(".day-filter-btn");
  var scheduleRows = document.querySelectorAll(".schedule-row");

  if (dayButtons.length === 0 || scheduleRows.length === 0) {
    return;
  }

  for (var i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener("click", function () {
      var selectedDay = this.getAttribute("data-day");

      for (var j = 0; j < dayButtons.length; j++) {
        dayButtons[j].classList.remove("active");
      }
      this.classList.add("active");

      for (var k = 0; k < scheduleRows.length; k++) {
        var rowDay = scheduleRows[k].getAttribute("data-day");
        if (selectedDay === "all" || rowDay === selectedDay) {
          scheduleRows[k].classList.remove("hidden");
        } else {
          scheduleRows[k].classList.add("hidden");
        }
      }
    });
  }
}

function showFieldError(inputEl, errorEl, message) {
  if (inputEl) {
    inputEl.classList.add("input-error");
  }
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearFieldError(inputEl, errorEl) {
  if (inputEl) {
    inputEl.classList.remove("input-error");
  }
  if (errorEl) {
    errorEl.textContent = "";
  }
}

function isValidEmail(email) {
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function isValidPhone(phone) {
  var digitsOnly = phone.replace(/[\s\-()]/g, "");
  return /^\+?\d{10,13}$/.test(digitsOnly);
}

function setupRegistrationForm() {
  var form = document.getElementById("registration-form");
  if (!form) {
    return;
  }

  var fullNameInput = document.getElementById("full-name");
  var emailInput = document.getElementById("college-email");
  var phoneInput = document.getElementById("phone-number");
  var collegeInput = document.getElementById("college-name");
  var departmentInput = document.getElementById("department");
  var yearSelect = document.getElementById("year-of-study");
  var eventSelect = document.getElementById("event-select");
  var successBanner = document.getElementById("register-success");
  var savedList = document.getElementById("saved-registrations");
  var clearBtn = document.getElementById("clear-registrations");

  var storageKey = "campusfest_registrations";

  var params = new URLSearchParams(window.location.search);
  var eventFromUrl = params.get("event");
  if (eventFromUrl && eventSelect) {
    for (var i = 0; i < eventSelect.options.length; i++) {
      if (eventSelect.options[i].value === eventFromUrl) {
        eventSelect.value = eventFromUrl;
        break;
      }
    }
  }

  function getSavedRegistrations() {
    var raw = localStorage.getItem(storageKey);
    if (!raw) {
      return [];
    }
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveRegistrations(list) {
    localStorage.setItem(storageKey, JSON.stringify(list));
  }

  function renderRegistrations() {
    if (!savedList) {
      return;
    }

    var registrations = getSavedRegistrations();
    savedList.innerHTML = "";

    if (clearBtn) {
      clearBtn.style.display = registrations.length > 0 ? "inline-block" : "none";
    }

    if (registrations.length === 0) {
      var emptyBox = document.createElement("p");
      emptyBox.className = "empty-state";
      emptyBox.textContent = "No registrations saved yet. Submit the form to save your entry in this browser.";
      savedList.appendChild(emptyBox);
      return;
    }

    for (var i = registrations.length - 1; i >= 0; i--) {
      var entry = registrations[i];
      var item = document.createElement("div");
      item.className = "saved-item";

      var topRow = document.createElement("div");
      topRow.className = "saved-item-top";

      var title = document.createElement("h3");
      title.textContent = entry.event;

      var removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("data-index", String(i));
      removeBtn.addEventListener("click", function () {
        var indexToRemove = Number(this.getAttribute("data-index"));
        var current = getSavedRegistrations();
        current.splice(indexToRemove, 1);
        saveRegistrations(current);
        renderRegistrations();
      });

      topRow.appendChild(title);
      topRow.appendChild(removeBtn);

      var details = document.createElement("p");
      details.textContent = entry.fullName + " • " + entry.department + " (" + entry.year + ")";

      var contactInfo = document.createElement("p");
      contactInfo.textContent = entry.college + " • " + entry.email + " • " + entry.phone;

      item.appendChild(topRow);
      item.appendChild(details);
      item.appendChild(contactInfo);
      savedList.appendChild(item);
    }
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      localStorage.removeItem(storageKey);
      renderRegistrations();
    });
  }

  renderRegistrations();

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (successBanner) {
      successBanner.classList.remove("show");
    }

    var isValid = true;

    var fullName = fullNameInput.value.trim();
    var email = emailInput.value.trim();
    var phone = phoneInput.value.trim();
    var college = collegeInput.value.trim();
    var department = departmentInput.value.trim();
    var year = yearSelect.value;
    var selectedEvent = eventSelect.value;

    var nameErr = document.getElementById("err-full-name");
    var emailErr = document.getElementById("err-college-email");
    var phoneErr = document.getElementById("err-phone-number");
    var collegeErr = document.getElementById("err-college-name");
    var deptErr = document.getElementById("err-department");
    var yearErr = document.getElementById("err-year-of-study");
    var eventErr = document.getElementById("err-event-select");

    clearFieldError(fullNameInput, nameErr);
    clearFieldError(emailInput, emailErr);
    clearFieldError(phoneInput, phoneErr);
    clearFieldError(collegeInput, collegeErr);
    clearFieldError(departmentInput, deptErr);
    clearFieldError(yearSelect, yearErr);
    clearFieldError(eventSelect, eventErr);

    if (fullName.length < 2) {
      showFieldError(fullNameInput, nameErr, "Please enter your full name.");
      isValid = false;
    }

    if (!isValidEmail(email)) {
      showFieldError(emailInput, emailErr, "Please enter a valid college email address.");
      isValid = false;
    }

    if (!isValidPhone(phone)) {
      showFieldError(phoneInput, phoneErr, "Please enter a valid 10-digit phone number.");
      isValid = false;
    }

    if (college.length < 2) {
      showFieldError(collegeInput, collegeErr, "Please enter your college name.");
      isValid = false;
    }

    if (department.length < 2) {
      showFieldError(departmentInput, deptErr, "Please enter your department.");
      isValid = false;
    }

    if (!year) {
      showFieldError(yearSelect, yearErr, "Please select your year of study.");
      isValid = false;
    }

    if (!selectedEvent) {
      showFieldError(eventSelect, eventErr, "Please select an event.");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    var existing = getSavedRegistrations();
    existing.push({
      fullName: fullName,
      email: email,
      phone: phone,
      college: college,
      department: department,
      year: year,
      event: selectedEvent,
      savedAt: new Date().toLocaleString()
    });
    saveRegistrations(existing);
    renderRegistrations();

    if (successBanner) {
      successBanner.textContent = "Registration saved for " + fullName + " in " + selectedEvent + "! Your entry is stored in this browser.";
      successBanner.classList.add("show");
    }

    form.reset();
  });
}

function setupGalleryLightbox() {
  var galleryCards = document.querySelectorAll(".gallery-card");
  var lightbox = document.getElementById("lightbox");
  var lightboxStage = document.querySelector(".lightbox-stage");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxCounter = document.getElementById("lightbox-counter");
  var closeBtn = document.getElementById("lightbox-close");
  var prevBtn = document.getElementById("lightbox-prev");
  var nextBtn = document.getElementById("lightbox-next");

  if (galleryCards.length === 0 || !lightbox || !lightboxImg || !lightboxCaption) {
    return;
  }

  var currentIndex = 0;

  function renderPhoto(index, animate) {
    currentIndex = index;
    var card = galleryCards[currentIndex];
    var img = card.querySelector("img");
    var caption = card.getAttribute("data-caption") || img.alt;

    function applyDetails() {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption;
      if (lightboxCounter) {
        lightboxCounter.textContent = (currentIndex + 1) + " / " + galleryCards.length;
      }
      lightboxImg.classList.remove("is-switching");
    }

    if (animate) {
      lightboxImg.classList.add("is-switching");
      setTimeout(applyDetails, 120);
    } else {
      applyDetails();
    }
  }

  function openPhoto(index) {
    renderPhoto(index, false);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function showPrevious() {
    var prevIndex = (currentIndex - 1 + galleryCards.length) % galleryCards.length;
    renderPhoto(prevIndex, true);
  }

  function showNext() {
    var nextIndex = (currentIndex + 1) % galleryCards.length;
    renderPhoto(nextIndex, true);
  }

  for (var i = 0; i < galleryCards.length; i++) {
    (function (index) {
      galleryCards[index].addEventListener("click", function () {
        openPhoto(index);
      });
      galleryCards[index].addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPhoto(index);
        }
      });
    })(i);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", showPrevious);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", showNext);
  }

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox || event.target === lightboxStage) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPrevious();
    } else if (event.key === "ArrowRight") {
      showNext();
    }
  });
}

function setupContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  var nameInput = document.getElementById("contact-name");
  var emailInput = document.getElementById("contact-email");
  var subjectInput = document.getElementById("contact-subject");
  var messageInput = document.getElementById("contact-message");
  var successBanner = document.getElementById("contact-success");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (successBanner) {
      successBanner.classList.remove("show");
    }

    var isValid = true;
    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var subject = subjectInput.value.trim();
    var message = messageInput.value.trim();

    var nameErr = document.getElementById("err-contact-name");
    var emailErr = document.getElementById("err-contact-email");
    var subjectErr = document.getElementById("err-contact-subject");
    var messageErr = document.getElementById("err-contact-message");

    clearFieldError(nameInput, nameErr);
    clearFieldError(emailInput, emailErr);
    clearFieldError(subjectInput, subjectErr);
    clearFieldError(messageInput, messageErr);

    if (name.length < 2) {
      showFieldError(nameInput, nameErr, "Please enter your name.");
      isValid = false;
    }

    if (!isValidEmail(email)) {
      showFieldError(emailInput, emailErr, "Please enter a valid email address.");
      isValid = false;
    }

    if (subject.length < 3) {
      showFieldError(subjectInput, subjectErr, "Please enter a subject.");
      isValid = false;
    }

    if (message.length < 10) {
      showFieldError(messageInput, messageErr, "Please enter a message of at least 10 characters.");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    if (successBanner) {
      successBanner.textContent = "Form validated for " + name + ". This is a frontend demonstration form and does not send messages to a server or email inbox.";
      successBanner.classList.add("show");
    }

    form.reset();
  });
}
