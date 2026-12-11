/**
 * KaryaTech Community — Lightweight J.A.R.V.I.S. Light-Mode 3D HUD & Pipeline Controller
 * Zero external dependencies for instant corporate load performance.
 */
(function () {
  "use strict";

  const PHASE_META = {
    1: { accent: "#003399", speed: 0.0055 },
    2: { accent: "#003399", speed: 0.0075 },
    3: { accent: "#CC0000", speed: 0.0095 },
    4: { accent: "#CC0000", speed: 0.011 },
  };

  const PHASES_I18N = {
    my: {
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
      },
    },
    en: {
      1: {
        badge: "PHASE 01 // VIBE SPRINT",
        title: "Rapid Incubation & Validation (Weeks 1 to 4)",
        shortTitle: "01 // Vibe Sprint (Weeks 1–4)",
        shortDesc: "Working prototype (MVP v0.1) with MOSC boilerplate & licensing.",
        gate: "STATUS: MVP v0.1",
        activity:
          "Weekend build-a-thons, AI code-along sessions (Cursor, Claude, Windsurf, etc.), and hardware/IoT integration workshops (ESP32, Raspberry Pi).",
        mosc:
          "Provides open-source boilerplate repositories, software licensing guidelines (MIT, Apache 2.0), and foundational architecture reviews so AI-assisted code stays resilient.",
        deliverable:
          "A live-demonstrable working prototype (MVP v0.1) and a well-structured GitHub repository.",
      },
      2: {
        badge: "PHASE 02 // TECH HARDENING",
        title: "Tech Hardening & Assessment (Month 2)",
        shortTitle: "02 // Tech Hardening (Month 2)",
        shortDesc: "Security audit, BOM cost optimization & sandboxing with MOSC technical panel.",
        gate: "STATUS: MVP v1.0",
        activity:
          "Code security audits, BOM (Bill of Materials) cost optimization for IoT/hardware products, and community user acceptance testing (UAT).",
        mosc:
          "MOSC & industry mentors screen high-potential projects via a technical panel and provide sandboxing (server testbeds or hardware labs).",
        deliverable:
          "A stable MVP v1.0, complete technical documentation, and a 3-minute demo video.",
      },
      3: {
        badge: "PHASE 03 // ECOSYSTEM MATCHING",
        title: "Market Alignment & Matching (Month 3)",
        shortTitle: "03 // Ecosystem Matching (Month 3)",
        shortDesc: "Matching to Track A (CTO Demo Day) or Track B (University PI Researchers).",
        gate: "STATUS: GATEKEEPING PASSED",
        activity:
          "Routing Phase 2 graduates into Track A (Industry: SaaS/automation/IoT) or Track B (R&D: deep tech/medtech/smart agriculture).",
        mosc:
          "Organizes Closed Demo Days with CTOs & corporate procurement teams, plus Principal Investigator (PI) matching sessions with universities & grant agencies (CRADLE, MDEC, MOSTI).",
        deliverable:
          "Live demo presentation to industry buyers or a joint concept paper with a university PI.",
      },
      4: {
        badge: "PHASE 04 // COMMERCIALIZATION",
        title: "Realization & Commercialization (Month 4 Onwards)",
        shortTitle: "04 // Realization & Commercialization (Month 4+)",
        shortDesc: "IP Buyout, white-label licensing, acqui-hire, or TRL 6–7 grants.",
        gate: "STATUS: COMMERCIAL / TRL 6–7",
        activity:
          "Closing IP acquisition deals, white-label licensing, talent absorption (acqui-hire), or pre-commercialization grant applications.",
        mosc:
          "Ensures transparent IP & license compliance during corporate handover or certification lab access (SIRIM testing, PCB fabrication, testbeds).",
        deliverable:
          "Financial returns (IP Buyout / Royalties) or progression from TRL 3–4 to TRL 6–7 with grant backing.",
      },
    },
  };

  const HOME_I18N = {
    my: {
      text: {
        "hero-cta-1": "Teroka Pipeline 4 Fasa",
        "hero-cta-2": "Akses Demo Day Tertutup",
        "tel-1-k": "STRUKTUR",
        "tel-1-v": "4 Fasa Terkawal",
        "tel-2-k": "LALUAN KOMERSIAL",
        "tel-2-v": "2 Trek (Industri & R&D)",
        "tel-3-k": "TAHAP KESEDIAAN",
        "tel-4-k": "TADBIR URUS",
        "tel-4-v": "Audit IP & Lesen MOSC",
        "hud-active-label": "FASA AKTIF",
        "hud-btn-4": "04. Komersial",
        "sec1-title": "Rangka Kerja Pemerkasaan Produk 4 Fasa",
        "sec1-desc":
          "Setiap projek dibimbing secara sistematik daripada kod berbantukan AI kepada aset teknologi yang melepasi semakan teknikal, keselamatan, dan pemilikan IP.",
        "p1-num": "FASA 01",
        "p1-time": "Minggu 1–4",
        "p1-title": "Inkubasi & Validasi Pantas",
        "p1-desc":
          "Pembangunan pantas menggunakan AI (Cursor, Claude, Windsurf) dan integrasi IoT (ESP32, Raspberry Pi) bagi membuktikan kebolehgunaan sebenar.",
        "p2-num": "FASA 02",
        "p2-time": "Bulan 2",
        "p2-title": "Pematangan & Penilaian Teknikal",
        "p3-num": "FASA 03",
        "p3-time": "Bulan 3",
        "p3-title": "Penjajaran Pasaran & Pemadanan",
        "p4-num": "FASA 04",
        "p4-time": "Bulan 4+",
        "p4-title": "Realisasi & Komersialisasi",
        "ins-col-1": "AKTIVITI UTAMA",
        "ins-col-2": "PERANAN MOSC & INDUSTRI",
        "ins-col-3": "HASIL (DELIVERABLE)",
        "sec2-title": "Dua Trek Laluan Berimpak Tinggi",
        "sec2-desc":
          "Projek yang lulus saringan teknikal Fasa 2 disalurkan mengikut kesesuaian pasaran—sama ada terus ke perolehan industri atau pematangan R&D berteraskan geran.",
        "trk-btn-all": "Bandingkan Kedua-dua Trek",
        "trk-btn-a": "Fokus Trek A: Industri (M&A)",
        "trk-btn-b": "Fokus Trek B: R&D & Geran",
        "ta-tag": "TREK A // LALUAN INDUSTRI",
        "ta-title": "M&A, Perolehan & Pelesenan",
        "spec-type": "Jenis Projek",
        "spec-req": "Keperluan Utama",
        "spec-partner": "Rakan Strategik",
        "spec-mech": "Mekanisme",
        "ta-req": "Model perniagaan jelas, penjimatan kos/masa yang boleh diukur oleh syarikat.",
        "outcomes-title": "HASIL REALISASI (FASA 4)",
        "tb-tag": "TREK B // LALUAN R&D",
        "tb-title": "Universiti, Agensi Geran & Deep Tech",
        "tb-desc":
          "Direka untuk inovasi teknologi mendalam yang memerlukan pengesahan saintifik, fasiliti makmal, pensijilan, dan geran pra-pengkomersialan.",
        "tb-req": "Kertas konsep saintifik, pernyataan masalah nasional, potensi paten/IP.",
        "tb-partner":
          "Fakulti kejuruteraan/komputer universiti tempatan, agensi geran (cth: CRADLE, MDEC, MOSTI).",
        "sec3-title": "3 Syarat Minimum Saringan Kualiti",
        "sec3-desc":
          "Untuk melindungi keyakinan pelabur industri dan institusi penyelidikan, setiap projek wajib melepasi tiga kriteria teras sebelum layak ke Fasa 3.",
        "g1-badge": "KRITERIA 01",
        "g1-title": "Penyelesaian Masalah Sebenar",
        "g2-badge": "KRITERIA 02",
        "g2-title": "Kejelasan Hak Milik (IP & Lesen)",
        "g3-badge": "KRITERIA 03",
        "g3-title": "Bukti Konsep Fizikal / Digital",
        "sec4-title": "Identiti Rasmi KaryaTech Community",
        "cta-title": "Berminat Menyertai Demo Day Tertutup atau Pemadanan R&D?",
        "cta-desc":
          "Kami mengalu-alukan CTO, pasukan perolehan korporat, agensi geran, dan penyelidik universiti untuk meninjau kohort projek KaryaTech yang telah disaring oleh MOSC.",
        "cta-btn-1": "Hubungi Melalui E-mel",
        "cta-btn-2": "Repositori GitHub",
      },
      html: {
        "hero-title":
          'Dari <span class="text-royal">Vibe Coding</span> ke <span class="text-underline">Aset Industri</span> &amp; Geran R&amp;D.',
        "hero-lead":
          "<strong>KaryaTech</strong> menstrukturkan projek AI, SaaS, dan perkakasan IoT komuniti melalui rangka kerja <strong>4 Fasa berdisiplin</strong>—mengubah prototaip pantas menjadi produk teruji untuk <strong>pengambilalihan industri (M&amp;A)</strong> atau <strong>geran pra-pengkomersialan universiti &amp; kerajaan</strong>.",
        "p1-deliv": '<span class="mono">HASIL:</span> MVP v0.1 &amp; Repo GitHub Tersusun',
        "p2-desc":
          "Audit keselamatan kod, pengoptimuman kos BOM perkakasan, UAT komuniti, dan <em>sandboxing</em> bersama panel teknikal MOSC &amp; mentor industri.",
        "p2-deliv": '<span class="mono">HASIL:</span> MVP v1.0 Stabil, Dokumentasi &amp; Video Demo 3 Minit',
        "p3-desc":
          "Projek yang lulus Fasa 2 disalurkan ke <strong>Trek A (Industri)</strong> untuk Demo Day Tertutup atau <strong>Trek B (R&amp;D)</strong> untuk pemadanan penyelidik.",
        "p3-deliv": '<span class="mono">HASIL:</span> Pemadanan CTO Industri atau PI Universiti',
        "p4-desc":
          "Penukaran nilai projek kepada pengambilalihan IP, pelesenan <em>white-label</em>, <em>acqui-hire</em>, atau geran pra-pengkomersialan &amp; pensijilan makmal.",
        "p4-deliv": '<span class="mono">HASIL:</span> IP Buyout, Royalti, atau Geran TRL 6–7',
        "ta-desc":
          "Direka untuk CTO, syarikat korporat, PKS, dan <em>system integrators</em> yang mencari penyelesaian siap guna dengan pulangan ROI yang pantas.",
        "ta-type": "Aplikasi SaaS, automasi perniagaan, sistem IoT sedia guna (<em>plug-and-play</em>).",
        "ta-partner": "Syarikat korporat, PKS (<em>SME</em>), pembangun sistem (<em>system integrators</em>).",
        "ta-mech":
          "<strong>Demo Day Tertutup</strong> bersama Ketua Pegawai Teknologi (CTO) dan pasukan perolehan industri.",
        "ta-outcomes":
          "<li><strong>Pengambilalihan IP (<em>IP Buyout</em>):</strong> Pembelian hak milik penuh kod atau reka bentuk <em>hardware</em> secara <em>lump sum</em>.</li><li><strong>Pelesenan &amp; Royalti:</strong> Penggunaan sistem secara <em>white-label</em> dengan bayaran yuran pelesenan.</li><li><strong>Pengambilan Bakat (<em>Acqui-hire</em>):</strong> Pembangun diserap masuk menerajui unit inovasi produk syarikat.</li>",
        "tb-type":
          "Teknologi mendalam (<em>deep tech</em>), peranti perubatan/pertanian pintar, inovasi perkakasan baharu.",
        "tb-mech":
          "<strong>Sesi Pemadanan Penyelidik</strong> untuk melantik pensyarah sebagai <em>Principal Investigator</em> (PI) bersama.",
        "tb-outcomes":
          "<li><strong>Geran Pra-Pengkomersialan:</strong> Permohonan dana seperti CIP Spark/Sprint (Cradle) atau geran padanan industri-universiti.</li><li><strong>Akses Makmal &amp; Pensijilan:</strong> Fasiliti universiti (ujian SIRIM, fabrikasi PCB, ladang ujian) untuk menaik taraf <strong>TRL 3–4 ke TRL 6–7</strong>.</li>",
        "g1-desc":
          "Bukan sekadar pembungkus API (<em>API wrapper</em>) biasa, tetapi menyelesaikan masalah operasi, produktiviti, atau kos yang ketara dalam industri.",
        "g2-desc":
          "Kod yang dijana AI telah disemak dan mematuhi lesen sumber terbuka yang ditetapkan oleh <strong>MOSC</strong> (MIT / Apache 2.0) tanpa melanggar hak cipta pihak ketiga.",
        "g3-desc":
          "Berfungsi secara <em>end-to-end</em> semasa sesi demo langsung (<em>live demo</em>), bukan sekadar slaid pembentangan atau reka bentuk UI (<em>mockup</em>).",
        "sec4-desc":
          "Direka berteraskan motif <em>Wau Bulan Tech</em> dengan palet warna rasmi yang mencerminkan ketepatan kejuruteraan, keberanian inovasi, dan kejelasan korporat.",
      },
    },
    en: {
      text: {
        "hero-cta-1": "Explore 4-Phase Pipeline",
        "hero-cta-2": "Closed Demo Day Access",
        "tel-1-k": "STRUCTURE",
        "tel-1-v": "4 Governed Phases",
        "tel-2-k": "COMMERCIAL PATHWAYS",
        "tel-2-v": "2 Tracks (Industry & R&D)",
        "tel-3-k": "READINESS LEVEL",
        "tel-4-k": "GOVERNANCE",
        "tel-4-v": "MOSC IP & License Audit",
        "hud-active-label": "ACTIVE PHASE",
        "hud-btn-4": "04. Commercial",
        "sec1-title": "4-Phase Product Empowerment Framework",
        "sec1-desc":
          "Every project is systematically guided from AI-assisted code into a technology asset that passes technical, security, and IP ownership reviews.",
        "p1-num": "PHASE 01",
        "p1-time": "Weeks 1–4",
        "p1-title": "Rapid Incubation & Validation",
        "p1-desc":
          "Rapid building with AI tools (Cursor, Claude, Windsurf) and IoT hardware integration (ESP32, Raspberry Pi) to prove real-world usability.",
        "p2-num": "PHASE 02",
        "p2-time": "Month 2",
        "p2-title": "Tech Hardening & Assessment",
        "p3-num": "PHASE 03",
        "p3-time": "Month 3",
        "p3-title": "Market Alignment & Matching",
        "p4-num": "PHASE 04",
        "p4-time": "Month 4+",
        "p4-title": "Realization & Commercialization",
        "ins-col-1": "KEY ACTIVITIES",
        "ins-col-2": "MOSC & INDUSTRY ROLE",
        "ins-col-3": "DELIVERABLE",
        "sec2-title": "Two High-Impact Pathways",
        "sec2-desc":
          "Projects passing Phase 2 technical screening are routed by market fit—either directly into industry procurement or grant-backed R&D maturation.",
        "trk-btn-all": "Compare Both Tracks",
        "trk-btn-a": "Focus Track A: Industry (M&A)",
        "trk-btn-b": "Focus Track B: R&D & Grants",
        "ta-tag": "TRACK A // INDUSTRY PATHWAY",
        "ta-title": "M&A, Procurement & Licensing",
        "spec-type": "Project Type",
        "spec-req": "Key Requirements",
        "spec-partner": "Strategic Partners",
        "spec-mech": "Mechanism",
        "ta-req": "Clear business model with measurable cost or time savings for enterprises.",
        "outcomes-title": "REALIZATION OUTCOMES (PHASE 4)",
        "tb-tag": "TRACK B // R&D PATHWAY",
        "tb-title": "Universities, Grant Agencies & Deep Tech",
        "tb-desc":
          "Designed for deep-tech innovations requiring scientific validation, laboratory facilities, certification, and pre-commercialization grants.",
        "tb-req": "Scientific concept paper, national problem statement, and patent/IP potential.",
        "tb-partner":
          "Local university engineering/computing faculties and grant agencies (e.g., CRADLE, MDEC, MOSTI).",
        "sec3-title": "3 Minimum Quality Gatekeeping Criteria",
        "sec3-desc":
          "To protect the confidence of industry buyers and research institutions, every project must pass three core criteria before advancing to Phase 3.",
        "g1-badge": "CRITERION 01",
        "g1-title": "Real Problem Solving",
        "g2-badge": "CRITERION 02",
        "g2-title": "Clear Ownership (IP & Licensing)",
        "g3-badge": "CRITERION 03",
        "g3-title": "Physical / Digital Proof of Concept",
        "sec4-title": "Official KaryaTech Community Identity",
        "cta-title": "Interested in Joining Closed Demo Day or R&D Matching?",
        "cta-desc":
          "We welcome CTOs, corporate procurement teams, grant agencies, and university researchers to review KaryaTech project cohorts vetted by MOSC.",
        "cta-btn-1": "Contact via Email",
        "cta-btn-2": "GitHub Repository",
      },
      html: {
        "hero-title":
          'From <span class="text-royal">Vibe Coding</span> to <span class="text-underline">Industry Assets</span> &amp; R&amp;D Grants.',
        "hero-lead":
          "<strong>KaryaTech</strong> structures community AI, SaaS, and IoT hardware projects through a <strong>disciplined 4-Phase framework</strong>—turning rapid prototypes into battle-tested products for <strong>industry acquisition (M&amp;A)</strong> or <strong>university &amp; government pre-commercialization grants</strong>.",
        "p1-deliv": '<span class="mono">OUTPUT:</span> MVP v0.1 &amp; Structured GitHub Repo',
        "p2-desc":
          "Code security audits, hardware BOM cost optimization, community UAT, and <em>sandboxing</em> with MOSC technical panels &amp; industry mentors.",
        "p2-deliv": '<span class="mono">OUTPUT:</span> Stable MVP v1.0, Docs &amp; 3-Min Demo Video',
        "p3-desc":
          "Projects passing Phase 2 are routed to <strong>Track A (Industry)</strong> for Closed Demo Day or <strong>Track B (R&amp;D)</strong> for researcher matching.",
        "p3-deliv": '<span class="mono">OUTPUT:</span> Industry CTO or University PI Matching',
        "p4-desc":
          "Converting project value into IP buyouts, <em>white-label</em> licensing, <em>acqui-hire</em>, or pre-commercialization grants &amp; lab certification.",
        "p4-deliv": '<span class="mono">OUTPUT:</span> IP Buyout, Royalties, or TRL 6–7 Grants',
        "ta-desc":
          "Built for CTOs, corporates, SMEs, and <em>system integrators</em> seeking ready-to-deploy solutions with rapid ROI.",
        "ta-type": "SaaS applications, business automation, and <em>plug-and-play</em> IoT systems.",
        "ta-partner": "Corporates, SMEs, and <em>system integrators</em>.",
        "ta-mech":
          "<strong>Closed Demo Day</strong> with Chief Technology Officers (CTOs) and industry procurement teams.",
        "ta-outcomes":
          "<li><strong>IP Buyout:</strong> Lump-sum acquisition of full code or <em>hardware</em> design ownership.</li><li><strong>Licensing &amp; Royalties:</strong> <em>White-label</em> system deployment with recurring licensing fees.</li><li><strong>Acqui-hire:</strong> Builders absorbed into the company to lead product innovation units.</li>",
        "tb-type": "<em>Deep tech</em>, smart medical/agri-tech devices, and novel hardware innovations.",
        "tb-mech":
          "<strong>Researcher Matching Sessions</strong> to appoint faculty members as joint <em>Principal Investigators</em> (PIs).",
        "tb-outcomes":
          "<li><strong>Pre-Commercialization Grants:</strong> Funding applications such as CIP Spark/Sprint (Cradle) or industry-university matching grants.</li><li><strong>Lab Access &amp; Certification:</strong> University facilities (SIRIM testing, PCB fabrication, testbeds) to advance from <strong>TRL 3–4 to TRL 6–7</strong>.</li>",
        "g1-desc":
          "Not just a generic <em>API wrapper</em>—it must solve a tangible operational, productivity, or cost problem in the industry.",
        "g2-desc":
          "AI-generated code is audited and complies with open-source licenses set by <strong>MOSC</strong> (MIT / Apache 2.0) without infringing third-party copyrights.",
        "g3-desc":
          "Works <em>end-to-end</em> during a <em>live demo</em> session—not merely slide decks or static UI <em>mockups</em>.",
        "sec4-desc":
          "Crafted around the <em>Wau Bulan Tech</em> motif with an official color palette reflecting engineering precision, bold innovation, and corporate clarity.",
      },
    },
  };

  let currentLang = window.KaryaTech ? window.KaryaTech.getLang() : "my";
  let activePhase = 1;

  function setPhase(phaseNum) {
    const langPhases = PHASES_I18N[currentLang] || PHASES_I18N.my;
    const data = langPhases[phaseNum];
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

  function applyHomeI18n(lang) {
    currentLang = lang === "en" ? "en" : "my";
    const dict = HOME_I18N[currentLang] || HOME_I18N.my;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict.text[key] !== undefined) {
        el.textContent = dict.text[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict.html[key] !== undefined) {
        el.innerHTML = dict.html[key];
      }
    });

    setPhase(activePhase);
  }

  // Apply initial language & listen for toggle changes
  applyHomeI18n(currentLang);
  window.addEventListener("kt:langchange", (e) => {
    applyHomeI18n(e.detail && e.detail.lang ? e.detail.lang : "my");
  });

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

  // Mobile menu is handled by site-common.js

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
    const phaseInfo = PHASE_META[activePhase] || PHASE_META[1];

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
