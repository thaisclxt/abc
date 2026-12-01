(function () {
  var c = window.ABC_CONFIG || {};
  var mailWaitlist = "mailto:" + (c.email || "contact@abcdreaming.com") +
    "?subject=" + encodeURIComponent("Add me to the ABC dreaming waitlist");

  function external(a, url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  }

  // Waitlist buttons
  document.querySelectorAll("[data-waitlist]").forEach(function (a) {
    if (c.waitlistUrl) external(a, c.waitlistUrl);
    else a.href = mailWaitlist;
  });

  // Pre-order buttons: fall back to the waitlist when no payment link is set
  document.querySelectorAll("[data-preorder]").forEach(function (a) {
    if (c.preorderUrl) {
      external(a, c.preorderUrl);
    } else {
      a.textContent = "Join the waitlist";
      if (c.waitlistUrl) external(a, c.waitlistUrl);
      else a.href = mailWaitlist;
    }
  });

  // Extra waitlist links only make sense once pre-orders are open
  if (!c.preorderUrl) {
    document.querySelectorAll("[data-needs-preorder]").forEach(function (el) { el.hidden = true; });
  }

  // Simple text fields
  document.querySelectorAll("[data-field]").forEach(function (el) {
    var key = el.getAttribute("data-field");
    var val = c[key];
    if (key === "price" && !val) val = "Price coming soon";
    if (val) el.textContent = val;
    else el.hidden = true;
  });

  // Contact links
  document.querySelectorAll("[data-email]").forEach(function (a) {
    if (c.email) { a.href = "mailto:" + c.email; a.textContent = c.email; }
  });
  document.querySelectorAll("[data-phone]").forEach(function (a) {
    if (c.phone) { a.href = "tel:+1" + c.phone.replace(/\D/g, ""); a.textContent = c.phone; }
  });
  document.querySelectorAll("[data-instagram]").forEach(function (a) {
    if (c.instagram) a.href = c.instagram;
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      });
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
