document.addEventListener("DOMContentLoaded", function () {
  setupEventFilters();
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

