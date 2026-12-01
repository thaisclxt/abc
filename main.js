(function () {
  var c = window.ABC_CONFIG || {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    var val = c[el.getAttribute("data-field")];
    if (val) { el.textContent = val; el.hidden = false; }
    else el.hidden = true;
  });

  // Contact links
  document.querySelectorAll("[data-email]").forEach(function (a) {
    if (c.email) { a.href = "mailto:" + c.email; a.textContent = c.email; }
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

  // Secret mission cards: tap to peek
  document.querySelectorAll(".secret").forEach(function (card) {
    card.addEventListener("click", function () {
      card.classList.toggle("peek");
    });
  });

  // Count-up numbers
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduceMotion || !target) return;
    var start = null, dur = 1200;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0%";
    requestAnimationFrame(step);
  }

  // Reveal on scroll
  var items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(siblings, 6) * 80 + "ms";
        el.classList.add("in");
        var num = el.querySelector("[data-count]");
        if (num) countUp(num);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
