// Blues & Pinks - site behaviour
// 1. Mobile menu  2. Product filter  3. Contact form demo validation  4. Footer year

document.addEventListener("DOMContentLoaded", function () {

  // Footer year
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Product category filter
  var filterBar = document.getElementById("filterBar");
  var productGrid = document.getElementById("productGrid");
  if (filterBar && productGrid) {
    var buttons = filterBar.querySelectorAll(".filter-btn");
    var cards = productGrid.querySelectorAll(".product-card");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");

        var filter = btn.getAttribute("data-filter");
        cards.forEach(function (card) {
          var show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  // Contact form (front-end demo only, no backend yet)
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("name");
      var phone = document.getElementById("phone");
      var message = document.getElementById("message");
      var valid = true;

      valid = checkField(name, "nameError", function (v) {
        return v.trim().length >= 2 || "Please enter your name.";
      }) && valid;

      valid = checkField(phone, "phoneError", function (v) {
        return /^[0-9+\-\s]{10,15}$/.test(v.trim()) || "Enter a valid 10-digit phone number.";
      }) && valid;

      valid = checkField(message, "messageError", function (v) {
        return v.trim().length >= 10 || "A line or two helps us help you (10+ characters).";
      }) && valid;

      if (valid) {
        var success = document.getElementById("formSuccess");
        if (success) { success.hidden = false; }
        form.reset();
      }
    });
  }

  function checkField(input, errorId, rule) {
    var errorEl = document.getElementById(errorId);
    var result = rule(input.value);
    if (result !== true) {
      if (errorEl) { errorEl.textContent = result; }
      return false;
    }
    if (errorEl) { errorEl.textContent = ""; }
    return true;
  }

});
