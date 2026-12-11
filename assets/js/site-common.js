/**
 * KaryaTech Community — Shared Navigation & Bilingual State Controller
 */
(function () {
  "use strict";

  const STORAGE_KEY = "kt_lang";

  const SHARED_I18N = {
    my: {
      "nav-pipeline": "Pipeline 4 Fasa",
      "nav-tracks": "Trek Industri & R&D",
      "nav-events": "Events",
      "nav-stories": "Stories",
      "footer-home": "Utama",
      "footer-tagline": "— Vibe-to-Value Pipeline",
    },
    en: {
      "nav-pipeline": "4-Phase Pipeline",
      "nav-tracks": "Industry & R&D Tracks",
      "nav-events": "Events",
      "nav-stories": "Stories",
      "footer-home": "Home",
      "footer-tagline": "— Vibe-to-Value Pipeline",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "my";
  }

  function applySharedLabels(lang) {
    const dict = SHARED_I18N[lang] || SHARED_I18N.my;
    document.querySelectorAll("[data-shared-i18n]").forEach((el) => {
      const key = el.getAttribute("data-shared-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function setLang(lang) {
    const next = lang === "en" ? "en" : "my";
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next === "en" ? "en" : "ms";
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === next);
    });
    applySharedLabels(next);
    window.dispatchEvent(new CustomEvent("kt:langchange", { detail: { lang: next } }));
  }

  window.KaryaTech = {
    getLang,
    setLang,
  };

  // Init language buttons & shared labels
  const currentLang = getLang();
  document.documentElement.lang = currentLang === "en" ? "en" : "ms";
  applySharedLabels(currentLang);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  // Mobile Menu Toggle
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }
})();
