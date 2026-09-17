/* ==========================================================================
   Joshua — Portfolio interactions
   All features are progressive enhancements: if any element is missing or the
   browser lacks support, the page still works.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /**
   * Runs `update` on scroll (at most once per frame), on resize, and once now.
   *
   * Scroll fires far more often than once per frame, and every update here
   * reads layout — so an unthrottled listener means several forced reflows per
   * frame while scrolling.
   */
  function onScrollFrame(update) {
    var ticking = false;

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        update();
      });
    }, { passive: true });

    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Mobile navigation ---------- */

  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  function closeMenu() {
    if (!links || !toggle) return;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function openMenu() {
    links.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      if (links.classList.contains("open")) closeMenu();
      else openMenu();
    });

    // Close after tapping any link inside the menu
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close when clicking outside the panel (but not the theme toggle,
    // which now sits beside the panel rather than inside it)
    document.addEventListener("click", function (e) {
      if (!links.classList.contains("open")) return;
      if (links.contains(e.target) || toggle.contains(e.target)) return;
      if (e.target.closest && e.target.closest(".theme-toggle")) return;
      closeMenu();
    });

    // Reset state if the viewport grows back to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */

  var revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Scroll progress bar + back-to-top ---------- */

  var progressBar = document.getElementById("progressBar");
  var toTop = document.getElementById("toTop");

  function updateScrollIndicators() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
      progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
    if (toTop) {
      toTop.classList.toggle("show", y > 600);
    }
  }

  onScrollFrame(updateScrollIndicators);

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Scroll-spy: highlight the section you're reading ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[data-nav]"));
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute("data-nav")); })
    .filter(Boolean);

  if (sections.length) {
    function updateActiveNavLink() {
      var offset = window.innerHeight * 0.3;
      var current = null;

      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= offset) current = section.id;
      });

      // Past the last section's start but near the bottom → keep the last one lit
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }

      navLinks.forEach(function (a) {
        var isActive = a.getAttribute("data-nav") === current;
        a.classList.toggle("active", isActive);
        if (isActive) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    onScrollFrame(updateActiveNavLink);
  }

  /* ---------- Copy email (works on file:// too) ---------- */

  var copyBtn = document.getElementById("copyEmail");
  var copied = document.getElementById("copied");
  var EMAIL = "ppoliku11@gmail.com";

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn && copied) {
    copyBtn.addEventListener("click", function () {
      var done = function () {
        copied.hidden = false;
        window.clearTimeout(copied._timer);
        copied._timer = window.setTimeout(function () { copied.hidden = true; }, 2600);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(done, function () {
          if (legacyCopy(EMAIL)) done();
        });
      } else if (legacyCopy(EMAIL)) {
        done();
      }
    });
  }

  /* ---------- Theme toggle ---------- */

  var themeBtn = document.getElementById("themeToggle");

  if (themeBtn) {
    var themeIcon = themeBtn.querySelector(".theme-icon");

    var syncThemeBtn = function () {
      var isDark = root.dataset.theme === "dark";
      var label = isDark ? "Switch to light theme" : "Switch to dark theme";
      // Update only the icon span — replacing textContent would remove it.
      if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    };

    syncThemeBtn();

    themeBtn.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      syncThemeBtn();
    });
  }

  /* ---------- Screenshot lightbox ---------- */

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastFocused = null;

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("show");
    window.setTimeout(function () { lightbox.hidden = true; }, 200);
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () { lightbox.classList.add("show"); });
    if (lightboxClose) lightboxClose.focus();
  }

  var zoomables = document.querySelectorAll(".zoomable");

  zoomables.forEach(function (img) {
    // Make screenshots reachable and operable by keyboard
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge screenshot: " + (img.alt || "project screenshot"));

    var activate = function () {
      openLightbox(img.getAttribute("data-full") || img.currentSrc || img.src, img.alt);
    };

    img.addEventListener("click", activate);
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  if (lightbox) {
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* ---------- Footer year ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
