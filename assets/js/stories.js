/**
 * KaryaTech Community — Stories Page (Loads story-my.json / story-en.json)
 */
(function () {
  "use strict";

  let allStories = [];

  const UI_TEXT = {
    my: {
      kicker: "03 // KISAH & KAJIAN KES",
      heading: "Stories & Insights KaryaTech",
      subtitle: "Sorotan projek kohort, tadbir urus IP MOSC, dan perkembangan pemadanan industri serta R&D.",
      searchPlaceholder: "Cari tajuk, kategori, atau penulis...",
      count: (n) => `${n} artikel tersedia`,
      readMore: "Baca Penuh →",
      empty: "Tiada cerita ditemui untuk carian ini.",
      loadError: "Gagal memuatkan data cerita. Pastikan laman dibuka melalui pelayan web (HTTP/GitHub Pages).",
    },
    en: {
      kicker: "03 // STORIES & CASE STUDIES",
      heading: "KaryaTech Stories & Insights",
      subtitle: "Cohort project highlights, MOSC IP governance notes, and industry/R&D matching updates.",
      searchPlaceholder: "Search title, category, or author...",
      count: (n) => `${n} stories available`,
      readMore: "Read Full Story →",
      empty: "No stories matched your search.",
      loadError: "Unable to load stories JSON. Please serve the site over HTTP or GitHub Pages.",
    },
  };

  function t() {
    const lang = window.KaryaTech ? window.KaryaTech.getLang() : "my";
    return UI_TEXT[lang] || UI_TEXT.my;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function applyStaticLabels() {
    const labels = t();
    const kicker = document.getElementById("str-kicker");
    const heading = document.getElementById("str-heading");
    const subtitle = document.getElementById("str-subtitle");
    const searchInput = document.getElementById("story-search");
    if (kicker) kicker.textContent = labels.kicker;
    if (heading) heading.textContent = labels.heading;
    if (subtitle) subtitle.textContent = labels.subtitle;
    if (searchInput) searchInput.placeholder = labels.searchPlaceholder;
  }

  function renderStories(query) {
    const labels = t();
    const grid = document.getElementById("stories-grid");
    const countEl = document.getElementById("story-count");
    if (!grid || !countEl) return;

    const q = (query || "").trim().toLowerCase();
    const items = !q
      ? allStories
      : allStories.filter((s) =>
          [s.tajuk, s.kategori, s.penulis, s.ringkasan].join(" ").toLowerCase().includes(q)
        );

    grid.innerHTML = "";
    countEl.textContent = labels.count(items.length);

    if (items.length === 0) {
      grid.appendChild(el("div", "empty-state", labels.empty));
      return;
    }

    items.forEach((story) => {
      const card = el("article", "story-card");

      const thumb = el("div", "story-thumb");
      const img = document.createElement("img");
      img.src = story.gambar || "assets/img/logo-with-text.jpg";
      img.alt = story.tajuk || "Gambar Cerita";
      img.loading = "lazy";
      thumb.appendChild(img);

      const content = el("div", "story-content");
      content.appendChild(el("span", "story-tag mono", story.kategori || ""));
      content.appendChild(el("h2", "", story.tajuk || ""));
      content.appendChild(el("p", "", story.ringkasan || ""));

      const footer = el("div", "story-footer");
      footer.appendChild(el("span", "mono", `${story.tarikh || ""} • ${story.penulis || ""}`));
      const readBtn = el("button", "btn btn-outline btn-sm", labels.readMore);
      readBtn.type = "button";
      readBtn.addEventListener("click", () => openStoryModal(story));
      footer.appendChild(readBtn);

      content.appendChild(footer);
      card.appendChild(thumb);
      card.appendChild(content);
      grid.appendChild(card);
    });
  }

  function openStoryModal(story) {
    const modal = document.getElementById("story-modal");
    const titleEl = document.getElementById("story-modal-title");
    const bodyEl = document.getElementById("story-modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = story.tajuk || "";
    bodyEl.innerHTML = "";

    const img = el("img", "modal-main-img");
    img.src = story.gambar || "assets/img/logo-with-text.jpg";
    img.alt = story.tajuk || "";
    bodyEl.appendChild(img);

    bodyEl.appendChild(
      el("span", "story-tag mono", `${story.kategori || ""} • ${story.tarikh || ""} • ${story.penulis || ""}`)
    );
    bodyEl.appendChild(el("p", "", story.ringkasan || ""));
    bodyEl.appendChild(el("p", "", story.kandungan || ""));

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeStoryModal() {
    const modal = document.getElementById("story-modal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  async function loadStories() {
    applyStaticLabels();
    const lang = window.KaryaTech ? window.KaryaTech.getLang() : "my";
    const url = `data/story-${lang}.json`;
    const grid = document.getElementById("stories-grid");
    const countEl = document.getElementById("story-count");

    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      allStories = await res.json();
      const q = document.getElementById("story-search")?.value || "";
      renderStories(q);
    } catch (_) {
      if (grid) {
        grid.innerHTML = "";
        grid.appendChild(el("div", "empty-state", t().loadError));
      }
      if (countEl) countEl.textContent = "0";
    }
  }

  const searchInput = document.getElementById("story-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderStories(e.target.value));
  }

  const closeBtn = document.getElementById("story-modal-close");
  const modalBackdrop = document.getElementById("story-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeStoryModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeStoryModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeStoryModal();
  });

  window.addEventListener("kt:langchange", loadStories);
  loadStories();
})();
