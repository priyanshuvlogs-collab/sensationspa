/* Sensation Spa — LUMINA NOIR interactions */
(function () {
  "use strict";

  /* Fade-up on scroll */
  var faders = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window && faders.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-inview");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    faders.forEach(function (el) { io.observe(el); });
  } else {
    faders.forEach(function (el) { el.classList.add("is-inview"); });
  }

  /* Slide-up deposit prompt: 20s on screen, once per session */
  var slideup = document.getElementById("slideup");
  if (slideup && !sessionStorage.getItem("ss_slideup_seen")) {
    var show = function () {
      slideup.classList.add("is-visible");
      sessionStorage.setItem("ss_slideup_seen", "1");
    };
    var timer = setTimeout(show, 20000);
    /* Exit intent on desktop */
    document.addEventListener("mouseout", function (e) {
      if (!e.relatedTarget && e.clientY <= 0 && !sessionStorage.getItem("ss_slideup_seen")) {
        clearTimeout(timer);
        show();
      }
    });
    slideup.querySelector(".slideup__close").addEventListener("click", function () {
      slideup.classList.remove("is-visible");
    });
  }

  /* Treatment filters */
  var chips = document.querySelectorAll(".filter-chip");
  if (chips.length) {
    var cards = document.querySelectorAll("[data-category]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        var filter = chip.dataset.filter;
        cards.forEach(function (card) {
          var match = filter === "all" || card.dataset.category === filter;
          card.hidden = !match;
        });
        /* Collapse sections left empty by the filter */
        document.querySelectorAll("main .section").forEach(function (section) {
          var inSection = section.querySelectorAll("[data-category]");
          if (!inSection.length) return;
          var anyVisible = Array.prototype.some.call(inSection, function (el) { return !el.hidden; });
          section.hidden = !anyVisible;
        });
      });
    });
  }

  /* Book-click KPI beacon (wire to analytics of choice) */
  document.querySelectorAll("a[href*='setmore.com']").forEach(function (a) {
    a.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "book_now_click", { link_text: a.textContent.trim(), page: location.pathname });
      }
    });
  });
})();
