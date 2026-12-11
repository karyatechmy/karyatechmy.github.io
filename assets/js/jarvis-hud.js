/**
 * KaryaTech Community — Lightweight J.A.R.V.I.S. Light-Mode 3D HUD & Pipeline Controller
 * Zero external dependencies for instant corporate load performance.
 */
(function () {
  "use strict";

  const PHASES = {
    1: {
      badge: "FASA 01 // VIBE SPRINT",
      title: "Inkubasi & Validasi Pantas (Minggu 1 hingga 4)",
      shortTitle: "01 // Vibe Sprint (Minggu 1–4)",
      shortDesc: "Prototaip berfungsi (MVP v0.1) dengan boilerplate & pelesenan MOSC.",
      gate: "STATUS: MVP v0.1",
      activity:
        "Build-a-thon hujung minggu, sesi code-along AI (Cursor, Claude, Windsurf, dsb.), dan bengkel integrasi perkakasan/IoT (ESP32, Raspberry Pi).",
      mosc:
        "Menyediakan repositori kod sumber terbuka (open-source boilerplate), garis panduan pelesenan perisian (MIT, Apache 2.0), dan semakan seni bina asas agar kod AI tidak rapuh.",
      deliverable:
        "Prototaip berfungsi (MVP v0.1) yang boleh didemonstrasikan secara langsung dan repositori GitHub yang tersusun.",
      accent: "#003399",
      speed: 0.0055,
    },
    2: {
      badge: "FASA 02 // TECH HARDENING",
      title: "Pematangan & Penilaian Teknikal (Bulan 2)",
      shortTitle: "02 // Tech Hardening (Bulan 2)",
      shortDesc: "Audit keselamatan, kos BOM & sandboxing bersama panel teknikal MOSC.",
      gate: "STATUS: MVP v1.0",
      activity:
        "Audit keselamatan kod, pengoptimuman kos BOM (Bill of Materials) untuk produk IoT/hardware, dan ujian pengguna (UAT) dalam komuniti.",
      mosc:
        "MOSC & mentor industri menyaring projek berpotensi tinggi melalui panel teknikal dan menyediakan sandboxing (persekitaran ujian pelayan atau makmal perkakasan).",
      deliverable:
        "MVP v1.0 yang stabil, dokumentasi teknikal lengkap, dan video demo berdurasi 3 minit.",
      accent: "#003399",
      speed: 0.0075,
    },
    3: {
      badge: "FASA 03 // ECOSYSTEM MATCHING",
      title: "Penjajaran Pasaran & Pemadanan (Bulan 3)",
      shortTitle: "03 // Ecosystem Matching (Bulan 3)",
      shortDesc: "Pemadanan Trek A (Demo Day CTO) atau Trek B (Penyelidik PI Universiti).",
      gate: "STATUS: GATEKEEPING LULUS",
      activity:
        "Pengasingan projek yang lulus Fasa 2 kepada Trek A (Industri: SaaS/automasi/IoT) atau Trek B (R&D: deep tech/perubatan/pertanian pintar).",
      mosc:
        "Menguruskan Demo Day Tertutup bersama CTO & pasukan perolehan industri, serta Sesi Pemadanan Penyelidik (Principal Investigator) bersama universiti & agensi geran (CRADLE, MDEC, MOSTI).",
      deliverable:
        "Pembentangan langsung (live demo) kepada pembeli industri atau kertas konsep bersama PI universiti.",
      accent: "#CC0000",
      speed: 0.0095,
    },
    4: {
      badge: "FASA 04 // KOMERSIALISASI",
      title: "Realisasi & Komersialisasi (Bulan 4 dan Seterusnya)",
      shortTitle: "04 // Realisasi & Komersialisasi (Bulan 4+)",
      shortDesc: "IP Buyout, pelesenan white-label, acqui-hire, atau geran TRL 6–7.",
      gate: "STATUS: KOMERSIAL / TRL 6–7",
      activity:
        "Penutupan perjanjian pengambilalihan IP, pelesenan white-label, penyerapan bakat (acqui-hire), atau permohonan geran pra-pengkomersialan.",
      mosc:
        "Memastikan pematuhan IP & lesen kekal telus semasa peralihan kepada syarikat korporat atau akses makmal pensijilan (SIRIM, fabrikasi PCB, ladang ujian).",
      deliverable:
        "Pulangan kewangan (IP Buyout / Royalti) atau kenaikan tahap TRL 3–4 ke TRL 6–7 dengan sokongan geran.",
      accent: "#CC0000",
      speed: 0.011,
    },
  };

  let activePhase = 1;

  function setPhase(phaseNum) {
    const data = PHASES[phaseNum];
    if (!data) return;
    activePhase = Number(phaseNum);

    // Update Hero HUD buttons & readout
    document.querySelectorAll(".hud-step-btn").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.phase) === activePhase);
    });

    const heroTitle = document.getElementById("hero-phase-title");
    const heroDesc = document.getElementById("hero-phase-desc");
    if (heroTitle) heroTitle.textContent = data.shortTitle;
    if (heroDesc) heroDesc.textContent = data.shortDesc;

    // Update Pipeline Cards & Inspector
    document.querySelectorAll("[data-phase-card]").forEach((card) => {
      const match = Number(card.dataset.phaseCard) === activePhase;
      card.classList.toggle("is-active", match);
      card.setAttribute("aria-selected", match ? "true" : "false");
    });

    const map = {
      "ins-badge": data.badge,
      "ins-title": data.title,
      "ins-gate": data.gate,
      "ins-activity": data.activity,
      "ins-mosc": data.mosc,
      "ins-deliverable": data.deliverable,
    };
    Object.entries(map).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });
  }

  // Bind phase controls
  document.querySelectorAll(".hud-step-btn").forEach((btn) => {
    btn.addEventListener("click", () => setPhase(btn.dataset.phase));
  });

  document.querySelectorAll("[data-phase-card]").forEach((card) => {
    card.addEventListener("click", () => setPhase(card.dataset.phaseCard));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setPhase(card.dataset.phaseCard);
      }
    });
  });

  // Track Filter (Trek A vs Trek B)
  document.querySelectorAll("[data-track-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.trackFilter;
      document.querySelectorAll("[data-track-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      document.querySelectorAll("[data-track]").forEach((card) => {
        const show = filter === "all" || card.dataset.track === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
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

  // Lightweight 3D Perspective-Projected Orbital HUD Canvas
  const canvas = document.getElementById("jarvis-core");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 520;
  let height = 330;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(280, rect.width);
    height = Math.max(260, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Generate Fibonacci Sphere Nodes (38 points for crisp 60fps geometry)
  const NODE_COUNT = 38;
  const nodes = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    nodes.push({
      x: Math.cos(theta) * radiusAtY,
      y: y,
      z: Math.sin(theta) * radiusAtY,
    });
  }

  let angleY = 0.4;
  let angleX = 0.25;
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let isVisible = true;
  let rafId = null;

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerTiltY = nx * 0.45;
    pointerTiltX = -ny * 0.35;
  });

  canvas.addEventListener("pointerleave", () => {
    pointerTiltX = 0;
    pointerTiltY = 0;
  });

  function project(p, radius, cx, cy) {
    const cosY = Math.cos(angleY + pointerTiltY);
    const sinY = Math.sin(angleY + pointerTiltY);
    const cosX = Math.cos(angleX + pointerTiltX);
    const sinX = Math.sin(angleX + pointerTiltX);

    // Rotate Y
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;
    // Rotate X
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    const fov = 3.2;
    const scale = fov / (fov + z2);
    return {
      sx: cx + x1 * radius * scale,
      sy: cy + y2 * radius * scale,
      z: z2,
      scale,
    };
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.44;
    const radius = Math.min(width, height) * 0.31;
    const phaseInfo = PHASES[activePhase] || PHASES[1];

    // Outer HUD Orbital Rings
    ctx.save();
    ctx.translate(cx, cy);

    ctx.strokeStyle = "rgba(0, 51, 153, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(0, 51, 153, 0.28)";
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.15, angleY, angleY + Math.PI * 1.45);
    ctx.stroke();

    ctx.strokeStyle = "rgba(204, 0, 0, 0.35)";
    ctx.setLineDash([3, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.38, -angleY * 1.3, -angleY * 1.3 + Math.PI * 0.85);
    ctx.stroke();
    ctx.restore();

    // Project 3D nodes
    const projected = nodes.map((n) => project(n, radius, cx, cy));

    // Draw mesh connections
    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const dx = projected[i].sx - projected[j].sx;
        const dy = projected[i].sy - projected[j].sy;
        const dist = Math.hypot(dx, dy);
        if (dist < radius * 0.72) {
          const alpha = (1 - dist / (radius * 0.72)) * 0.28;
          ctx.strokeStyle =
            activePhase >= 3
              ? `rgba(204, 0, 0, ${alpha.toFixed(3)})`
              : `rgba(0, 51, 153, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(projected[i].sx, projected[i].sy);
          ctx.lineTo(projected[j].sx, projected[j].sy);
          ctx.stroke();
        }
      }
    }

    // Draw nodes sorted back-to-front
    projected
      .slice()
      .sort((a, b) => b.z - a.z)
      .forEach((pt, idx) => {
        const size = Math.max(1.8, pt.scale * 3.1);
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, size, 0, Math.PI * 2);
        if (idx % 9 === 0) {
          ctx.fillStyle = "#FFCC00";
        } else if (idx % 7 === 0) {
          ctx.fillStyle = "#CC0000";
        } else {
          ctx.fillStyle = phaseInfo.accent;
        }
        ctx.fill();
      });

    if (!prefersReducedMotion && isVisible) {
      angleY += phaseInfo.speed;
      angleX += phaseInfo.speed * 0.35;
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  // Pause animation when scrolled off-screen to preserve battery & CPU
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(drawFrame);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(canvas);
  }

  drawFrame();
})();
