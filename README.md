<div align="center">

<img src="assets/img/logo.png" alt="KaryaTech Community Logo" width="88" />

# KARYATECH COMMUNITY

**Vibe-to-Value Pipeline — From Rapid AI & IoT Prototypes to Industry Assets & R&D Grants**

[![Website](https://img.shields.io/badge/Website-karyatech.my-003399?style=for-the-badge)](https://karyatech.my)
[![Hosting](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-111111?style=for-the-badge&logo=github)](https://pages.github.com/)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-CC0000?style=for-the-badge)](#tech-stack--architecture)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-FFCC00?style=for-the-badge)](LICENSE)

[Live Site](https://karyatech.my) • [Events](https://karyatech.my/events.html) • [Stories](https://karyatech.my/stories.html) • [GitHub](https://github.com/karyatechmy)

</div>

---

## The KaryaTech Story

Modern builders can ship working AI and IoT prototypes faster than ever—combining AI-assisted coding (*Vibe Coding* with Cursor, Claude, and Windsurf) with accessible hardware like ESP32 and Raspberry Pi. Yet most promising community prototypes stall right after the weekend hackathon: codebases remain fragile, dependency licenses are unclear, hardware Bills of Materials (BOM) aren't optimized, and there is no structured bridge to real buyers or research labs.

**KaryaTech Community** exists to close that gap.

Backed by **MOSC (Malaysia Open Source Community)** technical governance and industry-academic partners, KaryaTech transforms fast community prototypes into hardened, IP-clean technology assets (**TRL 3–4 → TRL 6–7**) ready for **corporate acquisition (M&A / white-label licensing)** or **pre-commercialization R&D grants**.

---

## The 4-Phase Vibe-to-Value Pipeline

Every cohort project moves through four disciplined gates designed to protect both builders and downstream funders:

| Phase | Timeline | Focus | Key Deliverable |
| :--- | :--- | :--- | :--- |
| **01 // Vibe Sprint** | Weeks 1–4 | Weekend build-a-thons, AI code-along sessions, and IoT hardware integration with MOSC open-source boilerplates (MIT / Apache 2.0). | Working **MVP v0.1** & structured GitHub repository |
| **02 // Tech Hardening** | Month 2 | Code security audits, hardware BOM cost optimization, community UAT, and server/lab sandboxing with the MOSC technical panel. | Stable **MVP v1.0**, technical docs & 3-minute demo video |
| **03 // Ecosystem Matching** | Month 3 | Routing verified graduates into **Track A (Industry)** or **Track B (R&D)** based on market fit and technical depth. | Live CTO Demo Day pitch or joint University PI concept paper |
| **04 // Value Realization** | Month 4+ | Closing commercial deals or scaling scientific validation through certified labs and national grant schemes. | IP Buyout, Royalties, Acqui-hire, or **TRL 6–7** Grant |

### Dual-Track Commercialization & R&D

- **Track A — Industry Route (M&A, Procurement & Licensing):** Built for CTOs, corporates, SMEs, and system integrators seeking plug-and-play SaaS, automation, and IoT solutions with measurable ROI via **Closed Demo Days** (IP Buyout, White-Label Licensing, Acqui-hire).
- **Track B — R&D Route (Universities, Grants & Deep Tech):** Built for deep tech, medtech, smart agriculture, and novel hardware requiring **Principal Investigator (PI)** matching with local universities, grant agencies (CRADLE, MDEC, MOSTI), and lab/SIRIM certification.

### 3 Minimum Gatekeeping Criteria

Before any project advances to Phase 3, it must pass three non-negotiable checks:
1. **Real Problem Solving** — Solves tangible operational, productivity, or cost problems (no thin API wrappers).
2. **Clear IP & License Ownership** — AI-generated code audited for clean open-source compliance (MIT / Apache 2.0) with zero third-party copyright conflicts.
3. **Working Proof of Concept** — Demonstrated live end-to-end, never just slide decks or UI mockups.

---

## Tech Stack & Architecture

This website is engineered as a **zero-dependency, static-first web application** hosted on **GitHub Pages** at **[https://karyatech.my](https://karyatech.my)**.

No frameworks, no bundlers, no build step—just fast, resilient web standards that load instantaneously.

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Markup** | Semantic **HTML5** | Accessible landmarks, skip links, ARIA live regions, and clean multi-page routing (`index.html`, `events.html`, `stories.html`). |
| **Styling** | Modern **CSS3** | Custom properties (`:root` design tokens), responsive Grid & Flexbox, light-mode corporate HUD aesthetic (`#003399` Royal Blue, `#CC0000` Vibrant Red, `#FFCC00` Golden Yellow, `#111111` Deep Black). |
| **Typography** | **Google Fonts** | `Plus Jakarta Sans` for crisp geometric UI copy + `JetBrains Mono` for HUD telemetry and technical labels. |
| **Interactivity** | **Vanilla JavaScript (ES6+)** | Lightweight modular IIFEs (`defer`), custom 3D orbital wireframe `<canvas>` HUD (`jarvis-hud.js`), live phase inspector, track switcher, search, pagination, and modals. |
| **Localization** | Client-side **BM / EN i18n** | Bilingual Bahasa Melayu & English switching persisted in `localStorage` (`kt_lang`) via `site-common.js`. |
| **Data Layer** | Static **JSON** | Decoupled bilingual content feeds (`data/events-my.json`, `data/events-en.json`, `data/story-my.json`, `data/story-en.json`) fetched dynamically at runtime. |
| **Hosting** | **GitHub Pages** | Direct static deployment from the repository with custom domain `https://karyatech.my`. |

---

## Project Structure

```text
karyatechmy.github.io/
├── index.html                 # Landing page: 3D HUD, 4-Phase Pipeline, Dual Tracks, Gatekeeping & CTA
├── events.html                # JSON-driven Events Directory with search, pagination & media modal
├── stories.html               # JSON-driven Stories & Case Studies with search & reader modal
├── LICENSE                    # GNU General Public License v3.0
├── README.md                  # You are here
├── assets/
│   ├── css/
│   │   └── style.css          # Corporate Light-Mode & J.A.R.V.I.S. HUD stylesheet
│   ├── js/
│   │   ├── site-common.js     # Shared navigation, mobile drawer & BM/EN language controller
│   │   ├── jarvis-hud.js      # Interactive 3D orbital canvas, phase inspector & track filter
│   │   ├── events.js          # Events loader, live search, 5-per-page pagination & gallery modal
│   │   └── stories.js         # Stories loader, search & article reader modal
│   └── img/                   # Logos, brand guides, WhatsApp QR & event banners
└── data/
    ├── events-my.json         # Events dataset (Bahasa Melayu)
    ├── events-en.json         # Events dataset (English)
    ├── story-my.json          # Stories dataset (Bahasa Melayu)
    └── story-en.json          # Stories dataset (English)
```

---

## Local Preview

Because `events.html` and `stories.html` fetch JSON files via `fetch()`, serve the repository over a local HTTP server rather than opening files with `file://`:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Connect & Partner

- **Website:** [https://karyatech.my](https://karyatech.my)
- **GitHub:** [https://github.com/karyatechmy](https://github.com/karyatechmy)
- **Email:** [karyatech.my@gmail.com](mailto:karyatech.my@gmail.com)

---

## License

This project is licensed under the **GNU General Public License v3.0** — see the [LICENSE](LICENSE) file for details.
