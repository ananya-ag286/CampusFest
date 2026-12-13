document.addEventListener("DOMContentLoaded", function () {
  setupEventFilters();
  setupScheduleFilters();
  setupRegistrationForm();
});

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

