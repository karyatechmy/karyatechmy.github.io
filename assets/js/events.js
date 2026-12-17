/**
 * KaryaTech Community — Events Directory (JSON-driven, Search, 5/page Pagination, YouTube/Image & 5-Slide Carousel)
 */
(function () {
  "use strict";

  const PAGE_SIZE = 5;
  const DEFAULT_DRIVE_IMAGE_ID = "1pD4SvZN63p3b7tkpPE0ZZQSzuKNNUpxx";
  let allEvents = [];
  let filteredEvents = [];
  let rsvpData = { updated_at: null, summary: null, events: [], attendees: [] };
  let localMediaMap = {};
  let currentPage = 1;
  let slideTimer = null;

  const UI_TEXT = {
    my: {
      kicker: "02 // KALENDAR & DEMO DAY",
      heading: "Senarai Acara KaryaTech",
      subtitle: "Terokai sesi Vibe Sprint, Tech Hardening, Demo Day Tertutup, dan pemadanan penyelidik industri-universiti.",
      searchPlaceholder: "Cari nama acara, lokasi, atau speaker / industri...",
      count: (shown, total) => `Menunjukkan ${shown} daripada ${total} acara`,
      empty: "Tiada acara ditemui untuk carian ini.",
      loadError: "Gagal memuatkan data acara. Pastikan laman dibuka melalui pelayan web (HTTP/GitHub Pages).",
      lblLocation: "Lokasi",
      lblDate: "Tarikh",
      lblTime: "Masa",
      lblAttendance: "Kehadiran",
      mapLink: "Pin Lokasi (Google Maps) ↗",
      btnDetail: "Butiran Penuh & Galeri",
      btnRsvp: "RSVP Sekarang ↗",
      speakersTitle: "Barisan Speaker / Panel",
      slidesTitle: "Galeri Acara",
      slidesPending: "Akan Datang Selepas Selesai",
      prev: "Sebelum",
      next: "Seterusnya",
      videoBadge: "VIDEO YOUTUBE",
      photoBadge: "GALERI FOTO",
      activeBadge: "AKTIF",
      rsvpTitle: "Senarai RSVP",
      rsvpConfirmed: "Hadir",
      rsvpMaybe: "Mungkin",
      rsvpEmpty: "Belum ada RSVP direkodkan buat masa ini.",
      rsvpUpdated: "Dikemaskini",
    },
    en: {
      kicker: "02 // CALENDAR & DEMO DAY",
      heading: "KaryaTech Events Directory",
      subtitle: "Explore Vibe Sprints, Tech Hardening workshops, Closed Demo Days, and industry-university matching sessions.",
      searchPlaceholder: "Search event name, location, or speaker / industry...",
      count: (shown, total) => `Showing ${shown} of ${total} events`,
      empty: "No events matched your search.",
      loadError: "Unable to load events JSON. Please serve the site over HTTP or GitHub Pages.",
      lblLocation: "Location",
      lblDate: "Date",
      lblTime: "Time",
      lblAttendance: "Attendance",
      mapLink: "Map Pin (Google Maps) ↗",
      btnDetail: "Full Details & Gallery",
      btnRsvp: "RSVP Now ↗",
      speakersTitle: "Speakers / Panelists",
      slidesTitle: "Event Gallery",
      slidesPending: "Coming Soon After Event Completion",
      prev: "Prev",
      next: "Next",
      videoBadge: "YOUTUBE VIDEO",
      photoBadge: "PHOTO GALLERY",
      activeBadge: "ACTIVE",
      rsvpTitle: "RSVP Attendees",
      rsvpConfirmed: "Confirmed",
      rsvpMaybe: "Maybe",
      rsvpEmpty: "No RSVPs recorded yet.",
      rsvpUpdated: "Updated",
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

  function extractYouTubeId(url) {
    if (!url) return null;
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) {
        return u.pathname.replace("/", "").split("/")[0] || null;
      }
      if (u.searchParams.get("v")) {
        return u.searchParams.get("v");
      }
      const parts = u.pathname.split("/").filter(Boolean);
      const embedIdx = parts.indexOf("embed");
      if (embedIdx !== -1 && parts[embedIdx + 1]) {
        return parts[embedIdx + 1];
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function driveImageUrl(idOrUrl) {
    const val = String(idOrUrl || "").trim();
    if (!val) {
      return `https://drive.google.com/thumbnail?id=${DEFAULT_DRIVE_IMAGE_ID}&sz=w1000`;
    }
    if (/^https?:\/\//i.test(val) || val.includes("/")) {
      return val;
    }
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(val)}&sz=w1000`;
  }

  function isActiveEvent(evt) {
    return String(evt && evt.status ? evt.status : "").trim().toLowerCase() === "active";
  }

  function normalizeEvent(raw) {
    const id = raw && (raw.id || raw.event_id || "");
    const localMedia = (id && localMediaMap[id]) || {};
    const rawMedia = localMedia.media || raw.media || null;

    let resolvedMedia = null;
    if (rawMedia && rawMedia.type === "youtube") {
      resolvedMedia = rawMedia;
    } else {
      const mediaSource = rawMedia ? rawMedia.id || rawMedia.url : "";
      resolvedMedia = {
        type: "image",
        url: driveImageUrl(mediaSource || DEFAULT_DRIVE_IMAGE_ID),
      };
    }

    const rawSlides = Array.isArray(localMedia.slides)
      ? localMedia.slides
      : Array.isArray(raw.slides)
        ? raw.slides
        : [];

    return {
      ...raw,
      id,
      status: raw.status || "",
      nama_event: raw.nama_event || raw.title || raw.name || "-",
      nama_lokasi: raw.nama_lokasi || raw.location || "-",
      pin_lokasi: raw.pin_lokasi || raw.map_url || raw.pin_url || "",
      tarikh: raw.tarikh || raw.date || "-",
      masa: raw.masa || raw.time || "-",
      kehadiran: raw.kehadiran || raw.attendance || "-",
      ringkasan: raw.ringkasan || raw.description || raw.summary || "",
      banner: raw.banner || driveImageUrl(DEFAULT_DRIVE_IMAGE_ID),
      link_rsvp: raw.link_rsvp || raw.rsvp_url || "",
      speakers: Array.isArray(raw.speakers) ? raw.speakers : [],
      media: resolvedMedia,
      slides: rawSlides.filter(Boolean).map(driveImageUrl),
    };
  }

  function getEventRsvp(eventId) {
    const id = String(eventId || "").trim().toLowerCase();
    const list = Array.isArray(rsvpData && rsvpData.attendees) ? rsvpData.attendees : [];
    const matched = id
      ? list.filter((item) => String(item.event_id || "").trim().toLowerCase() === id)
      : [];

    let confirmed = 0;
    let maybe = 0;
    let notGoing = 0;
    const visible = [];

    matched.forEach((item) => {
      const status = String(item.rsvp_status || "").trim().toLowerCase();
      if (status === "confirmed") {
        confirmed += 1;
        visible.push(item);
      } else if (status === "maybe") {
        maybe += 1;
        visible.push(item);
      } else if (status === "not_going") {
        notGoing += 1;
      }
    });

    return {
      confirmed,
      maybe,
      notGoing,
      total: matched.length,
      attendees: visible,
    };
  }

  function formatUpdatedAt(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function applyStaticLabels() {
    const labels = t();
    const kicker = document.getElementById("evt-kicker");
    const heading = document.getElementById("evt-heading");
    const subtitle = document.getElementById("evt-subtitle");
    const searchInput = document.getElementById("event-search");
    if (kicker) kicker.textContent = labels.kicker;
    if (heading) heading.textContent = labels.heading;
    if (subtitle) subtitle.textContent = labels.subtitle;
    if (searchInput) searchInput.placeholder = labels.searchPlaceholder;
  }

  function filterEvents(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      filteredEvents = allEvents.slice();
    } else {
      filteredEvents = allEvents.filter((item) => {
        const speakerNames = Array.isArray(item.speakers)
          ? item.speakers.map((s) => `${s.name || ""} ${s.title || ""}`).join(" ")
          : "";
        const hay = [
          item.nama_event,
          item.nama_lokasi,
          item.kehadiran,
          item.tarikh,
          speakerNames,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
    }
    currentPage = 1;
    renderList();
  }

  function buildSpeakersBlock(speakers, isCompact) {
    const valid = Array.isArray(speakers)
      ? speakers.filter((s) => s && (s.name || s.title))
      : [];
    if (valid.length === 0) return null;

    const wrap = el("div", isCompact ? "event-speakers-row" : "modal-speakers-grid");
    valid.forEach((sp) => {
      const card = el("div", isCompact ? "speaker-chip" : "speaker-card");
      const img = document.createElement("img");
      img.className = "speaker-avatar";
      img.src = sp.image_url || "assets/img/logo.png";
      img.alt = sp.name || "Speaker";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = "assets/img/logo.png";
        }
      });
      card.appendChild(img);

      const info = el("div", "speaker-info");
      info.appendChild(el("span", "speaker-name", sp.name || "-"));
      if (sp.title) {
        info.appendChild(el("span", "speaker-title", sp.title));
      }
      card.appendChild(info);
      wrap.appendChild(card);
    });
    return wrap;
  }

  function renderList() {
    const labels = t();
    const listEl = document.getElementById("events-list");
    const countEl = document.getElementById("event-count");
    const pagEl = document.getElementById("events-pagination");
    if (!listEl || !countEl || !pagEl) return;

    listEl.innerHTML = "";
    pagEl.innerHTML = "";

    const total = filteredEvents.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = filteredEvents.slice(start, start + PAGE_SIZE);

    countEl.textContent = labels.count(pageItems.length, total);

    if (pageItems.length === 0) {
      listEl.appendChild(el("div", "empty-state", labels.empty));
      return;
    }

    pageItems.forEach((evt) => {
      const card = el("article", "event-card");

      // Card Media (from events-media.json, fallback to default Drive image)
      const bannerWrap = el("div", "event-banner");
      const img = document.createElement("img");
      img.src = (evt.media && evt.media.url) || driveImageUrl(DEFAULT_DRIVE_IMAGE_ID);
      img.alt = evt.nama_event || "Media Acara";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = driveImageUrl(DEFAULT_DRIVE_IMAGE_ID);
        }
      });
      bannerWrap.appendChild(img);

      const hasYouTube = evt.media && evt.media.type === "youtube" && extractYouTubeId(evt.media.url);
      bannerWrap.appendChild(
        el("span", "event-media-badge mono", hasYouTube ? labels.videoBadge : labels.photoBadge)
      );

      // Body
      const body = el("div", "event-body");
      const titleRow = el("div", "event-title-row");
      titleRow.appendChild(el("h2", "", evt.nama_event));
      titleRow.appendChild(el("span", "event-status-badge mono", labels.activeBadge));
      body.appendChild(titleRow);

      const meta = el("dl", "event-meta-grid");

      const locDiv = el("div");
      locDiv.appendChild(el("dt", "", labels.lblLocation));
      const locDd = el("dd");
      locDd.appendChild(document.createTextNode(evt.nama_lokasi || "-"));
      if (evt.pin_lokasi) {
        locDd.appendChild(document.createElement("br"));
        const pin = el("a", "map-pin-link", labels.mapLink);
        pin.href = evt.pin_lokasi;
        pin.target = "_blank";
        pin.rel = "noopener noreferrer";
        locDd.appendChild(pin);
      }
      locDiv.appendChild(locDd);
      meta.appendChild(locDiv);

      const dateDiv = el("div");
      dateDiv.appendChild(el("dt", "", labels.lblDate));
      dateDiv.appendChild(el("dd", "", evt.tarikh || "-"));
      meta.appendChild(dateDiv);

      const timeDiv = el("div");
      timeDiv.appendChild(el("dt", "", labels.lblTime));
      timeDiv.appendChild(el("dd", "", evt.masa || "-"));
      meta.appendChild(timeDiv);

      const attDiv = el("div");
      attDiv.appendChild(el("dt", "", labels.lblAttendance));
      attDiv.appendChild(el("dd", "", evt.kehadiran || "-"));
      meta.appendChild(attDiv);

      body.appendChild(meta);

      const speakersBlock = buildSpeakersBlock(evt.speakers, true);
      if (speakersBlock) {
        body.appendChild(speakersBlock);
      }

      const rsvp = getEventRsvp(evt.id);
      const actions = el("div", "event-actions");
      const detailBtn = el("button", "btn btn-primary btn-sm", labels.btnDetail);
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openModal(evt));
      actions.appendChild(detailBtn);

      if (evt.link_rsvp) {
        const rsvpLink = el("a", "btn btn-outline btn-sm", labels.btnRsvp);
        rsvpLink.href = evt.link_rsvp;
        rsvpLink.target = "_blank";
        rsvpLink.rel = "noopener noreferrer";
        actions.appendChild(rsvpLink);
      }

      const rsvpPills = el("div", "rsvp-summary-pills mono");
      rsvpPills.appendChild(el("span", "rsvp-pill is-confirmed", `${labels.rsvpConfirmed}: ${rsvp.confirmed}`));
      rsvpPills.appendChild(el("span", "rsvp-pill is-maybe", `${labels.rsvpMaybe}: ${rsvp.maybe}`));
      actions.appendChild(rsvpPills);

      body.appendChild(actions);

      card.appendChild(bannerWrap);
      card.appendChild(body);
      listEl.appendChild(card);
    });

    // Pagination controls
    if (totalPages > 1) {
      const prevBtn = el("button", "page-btn", labels.prev);
      prevBtn.type = "button";
      prevBtn.disabled = currentPage === 1;
      prevBtn.addEventListener("click", () => {
        currentPage -= 1;
        renderList();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      pagEl.appendChild(prevBtn);

      for (let p = 1; p <= totalPages; p++) {
        const pBtn = el("button", p === currentPage ? "page-btn is-active" : "page-btn", String(p));
        pBtn.type = "button";
        pBtn.addEventListener("click", () => {
          currentPage = p;
          renderList();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        pagEl.appendChild(pBtn);
      }

      const nextBtn = el("button", "page-btn", labels.next);
      nextBtn.type = "button";
      nextBtn.disabled = currentPage === totalPages;
      nextBtn.addEventListener("click", () => {
        currentPage += 1;
        renderList();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      pagEl.appendChild(nextBtn);
    }
  }

  function openModal(evt) {
    const labels = t();
    const modal = document.getElementById("event-modal");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    stopCarouselTimer();
    titleEl.textContent = evt.nama_event || "Detail Acara";
    bodyEl.innerHTML = "";

    // 1. Main Media: Compatible with YouTube Video OR Image
    const ytId = evt.media && evt.media.type === "youtube" ? extractYouTubeId(evt.media.url) : null;
    if (ytId) {
      const ytWrap = el("div", "youtube-embed");
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${ytId}`;
      iframe.title = evt.nama_event || "YouTube Video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      ytWrap.appendChild(iframe);
      bodyEl.appendChild(ytWrap);
    } else {
      const mainImg = el("img", "modal-main-img");
      mainImg.src = evt.banner || driveImageUrl(DEFAULT_DRIVE_IMAGE_ID);
      mainImg.alt = evt.nama_event || "Banner Utama Acara";
      mainImg.addEventListener("error", () => {
        if (!mainImg.dataset.fallback) {
          mainImg.dataset.fallback = "1";
          mainImg.src = driveImageUrl(DEFAULT_DRIVE_IMAGE_ID);
        }
      });
      bodyEl.appendChild(mainImg);
    }

    // 2. Event Info Summary
    if (evt.ringkasan) {
      bodyEl.appendChild(el("p", "", evt.ringkasan));
    }

    const meta = el("dl", "event-meta-grid");
    const rows = [
      [labels.lblLocation, evt.nama_lokasi],
      [labels.lblDate, evt.tarikh],
      [labels.lblTime, evt.masa],
      [labels.lblAttendance, evt.kehadiran],
    ];
    rows.forEach(([k, v]) => {
      const d = el("div");
      d.appendChild(el("dt", "", k));
      const dd = el("dd", "", v || "-");
      if (k === labels.lblLocation && evt.pin_lokasi) {
        dd.appendChild(document.createElement("br"));
        const pin = el("a", "map-pin-link", labels.mapLink);
        pin.href = evt.pin_lokasi;
        pin.target = "_blank";
        pin.rel = "noopener noreferrer";
        dd.appendChild(pin);
      }
      d.appendChild(dd);
      meta.appendChild(d);
    });
    bodyEl.appendChild(meta);

    if (evt.link_rsvp) {
      const modalCtaWrap = el("div", "modal-rsvp-cta");
      const rsvpLink = el("a", "btn btn-primary btn-sm", labels.btnRsvp);
      rsvpLink.href = evt.link_rsvp;
      rsvpLink.target = "_blank";
      rsvpLink.rel = "noopener noreferrer";
      modalCtaWrap.appendChild(rsvpLink);
      bodyEl.appendChild(modalCtaWrap);
    }

    const modalSpeakers = buildSpeakersBlock(evt.speakers, false);
    if (modalSpeakers) {
      bodyEl.appendChild(el("h3", "mono", labels.speakersTitle));
      bodyEl.appendChild(modalSpeakers);
    }

    // 2b. RSVP Summary & Attendees List
    const rsvp = getEventRsvp(evt.id);
    const rsvpHeader = el("div", "rsvp-section-header");
    rsvpHeader.appendChild(el("h3", "mono", labels.rsvpTitle));
    if (rsvpData && rsvpData.updated_at) {
      rsvpHeader.appendChild(
        el("span", "rsvp-updated mono", `${labels.rsvpUpdated}: ${formatUpdatedAt(rsvpData.updated_at)}`)
      );
    }
    bodyEl.appendChild(rsvpHeader);

    const modalRsvpPills = el("div", "rsvp-summary-pills mono");
    modalRsvpPills.appendChild(el("span", "rsvp-pill is-confirmed", `${labels.rsvpConfirmed}: ${rsvp.confirmed}`));
    modalRsvpPills.appendChild(el("span", "rsvp-pill is-maybe", `${labels.rsvpMaybe}: ${rsvp.maybe}`));
    bodyEl.appendChild(modalRsvpPills);

    if (rsvp.attendees.length === 0) {
      bodyEl.appendChild(el("div", "empty-state", labels.rsvpEmpty));
    } else {
      const attList = el("ul", "rsvp-attendee-list");
      rsvp.attendees.forEach((att) => {
        const li = el("li", "rsvp-attendee-item");
        const info = el("div", "rsvp-attendee-info");
        info.appendChild(el("strong", "", att.attendee_name || "-"));
        if (att.organization) {
          info.appendChild(el("span", "rsvp-attendee-org", att.organization));
        }
        li.appendChild(info);
        const statusKey = String(att.rsvp_status || "").trim().toLowerCase();
        const badgeLabel = statusKey === "confirmed" ? labels.rsvpConfirmed : labels.rsvpMaybe;
        li.appendChild(
          el("span", `rsvp-pill mono ${statusKey === "confirmed" ? "is-confirmed" : "is-maybe"}`, badgeLabel)
        );
        attList.appendChild(li);
      });
      bodyEl.appendChild(attList);
    }

    // 3. 5-Image Moving Carousel (or "Akan Datang Selepas Selesai" if no slides yet)
    const slides = Array.isArray(evt.slides) ? evt.slides.filter(Boolean).slice(0, 5) : [];
    bodyEl.appendChild(el("h3", "mono", labels.slidesTitle));

    if (slides.length === 0) {
      bodyEl.appendChild(el("div", "empty-state", labels.slidesPending));
    } else {
      const carousel = el("div", "carousel");
      const track = el("div", "carousel-track");
      const dotsWrap = el("div", "carousel-dots");
      let slideIdx = 0;

      slides.forEach((src, i) => {
        const slide = el("div", "carousel-slide");
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${evt.nama_event} - Slide ${i + 1}`;
        img.loading = "lazy";
        slide.appendChild(img);
        track.appendChild(slide);

        const dot = el("button", i === 0 ? "carousel-dot is-active" : "carousel-dot");
        dot.type = "button";
        dot.setAttribute("aria-label", `Slide ${i + 1}`);
        dot.addEventListener("click", () => goToSlide(i));
        dotsWrap.appendChild(dot);
      });

      function goToSlide(next) {
        slideIdx = (next + slides.length) % slides.length;
        track.style.transform = `translateX(-${slideIdx * 100}%)`;
        dotsWrap.querySelectorAll(".carousel-dot").forEach((d, idx) => {
          d.classList.toggle("is-active", idx === slideIdx);
        });
      }

      const prevSlideBtn = el("button", "carousel-btn prev", "‹");
      prevSlideBtn.type = "button";
      prevSlideBtn.setAttribute("aria-label", labels.prev);
      prevSlideBtn.addEventListener("click", () => goToSlide(slideIdx - 1));

      const nextSlideBtn = el("button", "carousel-btn next", "›");
      nextSlideBtn.type = "button";
      nextSlideBtn.setAttribute("aria-label", labels.next);
      nextSlideBtn.addEventListener("click", () => goToSlide(slideIdx + 1));

      carousel.appendChild(track);
      if (slides.length > 1) {
        carousel.appendChild(prevSlideBtn);
        carousel.appendChild(nextSlideBtn);
        carousel.appendChild(dotsWrap);
        slideTimer = setInterval(() => goToSlide(slideIdx + 1), 3500);
        carousel.addEventListener("mouseenter", stopCarouselTimer);
        carousel.addEventListener("mouseleave", () => {
          stopCarouselTimer();
          slideTimer = setInterval(() => goToSlide(slideIdx + 1), 3500);
        });
      }

      bodyEl.appendChild(carousel);
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function stopCarouselTimer() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function closeModal() {
    const modal = document.getElementById("event-modal");
    const bodyEl = document.getElementById("modal-body");
    stopCarouselTimer();
    if (bodyEl) bodyEl.innerHTML = "";
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  async function loadEvents() {
    applyStaticLabels();
    const lang = window.KaryaTech ? window.KaryaTech.getLang() : "my";
    const url = `data/events-${lang}.json`;
    const listEl = document.getElementById("events-list");
    const countEl = document.getElementById("event-count");

    try {
      const [evtResult, rsvpResult, mediaResult] = await Promise.allSettled([
        fetch(url, { cache: "no-store" }),
        fetch("data/rsvp-public.json", { cache: "no-store" }),
        fetch("data/events-media.json", { cache: "no-store" }),
      ]);

      localMediaMap = {};
      if (mediaResult.status === "fulfilled" && mediaResult.value.ok) {
        const parsedMedia = await mediaResult.value.json();
        if (parsedMedia && typeof parsedMedia === "object") {
          localMediaMap = parsedMedia;
        }
      }

      if (rsvpResult.status === "fulfilled" && rsvpResult.value.ok) {
        const parsedRsvp = await rsvpResult.value.json();
        if (parsedRsvp && typeof parsedRsvp === "object") {
          rsvpData = {
            updated_at: parsedRsvp.updated_at || null,
            summary: parsedRsvp.summary || null,
            events: Array.isArray(parsedRsvp.events) ? parsedRsvp.events : [],
            attendees: Array.isArray(parsedRsvp.attendees) ? parsedRsvp.attendees : [],
          };
        }
      }

      let rawEvents = [];
      if (rsvpData.events.length > 0) {
        rawEvents = rsvpData.events;
      } else if (evtResult.status === "fulfilled" && evtResult.value.ok) {
        rawEvents = await evtResult.value.json();
      } else {
        const status = evtResult.status === "fulfilled" ? evtResult.value.status : "NETWORK";
        throw new Error(`HTTP ${status}`);
      }

      allEvents = Array.isArray(rawEvents)
        ? rawEvents.map(normalizeEvent).filter(isActiveEvent)
        : [];

      const searchVal = document.getElementById("event-search")?.value || "";
      filterEvents(searchVal);
    } catch (_) {
      if (listEl) listEl.innerHTML = "";
      if (listEl) listEl.appendChild(el("div", "empty-state", t().loadError));
      if (countEl) countEl.textContent = "0";
    }
  }

  // Bind events
  const searchInput = document.getElementById("event-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => filterEvents(e.target.value));
  }

  const closeBtn = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("event-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  window.addEventListener("kt:langchange", loadEvents);
  loadEvents();
})();
