/* ThoughtSpot.com in Radiant Prism: the shared runtime.

   What it does, after Radiant 4.0 Prism (lab/system/js/prism.js, light.js, scene.js):
   - SCENE   (Expressive look) a fixed layer behind the page: a daylight wall (pure black in the
             dark), light coming in from beyond the top right, and thin planes of crystal whose
             brightest edges part the light into a widening band of the spectrum. It drifts,
             leans a few pixels toward the pointer, and brightens while the prompt has the focus
             and with every key typed.
   - LIGHT   the stone buttons (main action, AI) light from within under the pointer, and the
             light follows it. Nothing shows outside the button. Light page only.
   - PRESS   every closed surface answers a press with a bright point that runs to the nearer
             end and is taken in by the edge: a stone most, a card least ("felt, not seen").
   - PROMPT  the Spotter bar keeps its light (rim shines drifting round), fuller with focus,
             faster while thinking; an answer arrives by rising into place.
   - plus the controls every page shares: segments, toggles, accordions, reveal, count-up,
     toasts, charts, the navigation and footer, and the Test UI (look and theme). */
(function () {
  "use strict";
  const TS = (window.TS = window.TS || {});
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "ts-prism:v1";
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(store.get(), v))); } catch (e) { /* storage off */ } }
  };
  const dark = () => root.dataset.theme === "dark";
  const expressive = () => root.dataset.look === "expressive";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ============================== icons ============================== */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0Z"/><path d="M12 17v5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    board: '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2a5 5 0 0 1 5.5 5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    model: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.2 7.2 10.8 16M15.8 7.2 13.2 16M8.5 6h7"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    doc: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v5h5M8 13h8M8 17h5"/>',
    play: '<path d="M7 4v16l13-8Z"/>',
    slack: '<rect x="3" y="10" width="8" height="3" rx="1.5"/><rect x="13" y="11" width="8" height="3" rx="1.5"/><rect x="10" y="3" width="3" height="8" rx="1.5"/><rect x="11" y="13" width="3" height="8" rx="1.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    minus: '<path d="M5 12h14"/>'
  };
  TS.icon = (n, cls = "") => '<svg class="ic ' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || "") + "</svg>";
  TS.mark = () => '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--pz-ink)"/><path d="M8 9.5h16M16 9.5v13" stroke="var(--pz-on-ink)" stroke-width="3.2" stroke-linecap="round"/><circle cx="22.5" cy="20.5" r="2.4" fill="var(--pz-on-ink)"/></svg>';
  // fill <i data-icon="name"> placeholders
  TS.icons = (scope = document) => $$("i[data-icon]", scope).forEach((i) => {
    const st = i.getAttribute("style");
    i.outerHTML = st ? TS.icon(i.dataset.icon, i.className).replace("<svg ", '<svg style="' + st + '" ') : TS.icon(i.dataset.icon, i.className);
  });

  /* ============================== theme & look ============================== */
  function applySystem(v) {
    if (v.look) { root.dataset.look = v.look; root.dataset.rnLook = v.look; }
    store.set(v);
    if (window.RN) { RN.state.look = root.dataset.look; if (RN.light) RN.light.refresh(); if (TS.tend) TS.tend(); }
    TS.scene && TS.scene.refresh();
    document.dispatchEvent(new CustomEvent("ts:system"));
  }
  TS.setSystem = applySystem;

  /* ============================== navigation & footer ============================== */
  const IC = { "AgentSpot": "spark", "Spotter: AI Analyst": "gem", "SpotterModel": "model", "SpotterViz": "board", "SpotterCode": "code",
    "BI Agents": "gem", "Semantic Layer": "db", "AI Dashboards": "board", "Agentic Analytics": "layers", "Connectors": "plug", "Spreadsheets": "board",
    "Enterprise Analytics": "chart", "Embedded Analytics": "code", "Analyst Studio": "chart",
    "Business Leader": "users", "Data Leader": "db", "Data Analyst": "chart", "Product Leader": "target", "Developer": "code", "Sales Operations": "trend",
    "Startup": "bolt", "Enterprise": "layers", "Data Trends Blog": "doc", "Analyst Reports": "doc", "Case Studies": "doc", "Ebooks": "doc", "Compare": "layers",
    "Glossary": "doc", "Product Videos": "play", "Webinars": "play", "Documentation": "doc", "ThoughtSpot University": "users",
    "Community": "users", "Events": "target", "The Data & AI Chief": "play", "Meet the Team": "users", "Careers": "bolt", "Trust Center": "shield",
    "Contact Us": "users", "Support Center": "shield", "Press Releases": "doc", "In the News": "doc", "Blog": "doc" };
  // the site's own menus, word for word
  const NAV = [
    { label: "Agents", key: "agents", href: "agents.html", cols: [
      { items: ["AgentSpot", "Spotter: AI Analyst", "SpotterModel", "SpotterViz", "SpotterCode"] },
      { h: "Top AI Resources", watch: true, items: ["AI-Assisted Coding with SpotterCode", "Automated Semantic Modeling with ThoughtSpot", "Data to Dashboards Instantly with SpotterViz"] }
    ], feature: ["Your Guide for Agentic Analytics", "Read analyst insights on how to use AI across the data-to-insights workflow.", "Download now"] },
    { label: "Product", key: "product", cols: [
      { h: "Platform", items: ["BI Agents", "Semantic Layer", "AI Dashboards", "Agentic Analytics", "Connectors", "Spreadsheets"] },
      { h: "Product", items: ["Enterprise Analytics", "Embedded Analytics", "Analyst Studio"], more: "See our newest features" },
      { h: "ThoughtSpot Integrations", items: ["ThoughtSpot in Slack", "ThoughtSpot in OpenAI", "ThoughtSpot in Claude", "ThoughtSpot on Mobile", "ThoughtSpot in Google Slides", "ThoughtSpot in Salesforce"] }
    ] },
    { label: "Solutions", key: "solutions", cols: [
      { h: "Role", items: ["Business Leader", "Data Leader", "Data Analyst", "Product Leader", "Developer", "Sales Operations"] },
      { h: "Industry", items: ["Financial Services", "Retail & CPG", "Healthcare & Life Science", "Technology & Software", "Supply Chain", "Media & Telecom"] },
      { h: "Size", items: ["Startup", "Enterprise"] }
    ], feature: ["Escaping the Analytics Ownership Trap", "See how EverHealth’s Sr. Director of Product stopped owning analytics infrastructure to get his roadmap back, and how you can too.", "Watch now"] },
    { label: "Customers", key: "customers" },
    { label: "Pricing", key: "pricing", href: "pricing.html" },
    { label: "Resources", key: "resources", cols: [
      { h: "Read", items: ["Data Trends Blog", "Analyst Reports", "Case Studies", "Ebooks", "Compare"] },
      { h: "Learn", items: ["Glossary", "Product Videos", "Webinars", "Documentation", "ThoughtSpot University"] },
      { h: "Connect", items: ["Community", "Developer", "Events", "The Data & AI Chief"] }
    ], feature: ["The Top 10 Data and AI Trends to Act on in 2027", "In this report, four industry experts share what's coming in data and AI: from trust and token cost to how your whole team can work with shared agents. It's the cheat sheet you'll want before your next planning meeting.", "Read"] },
    { label: "Company", key: "company", cols: [
      { h: "About Us", items: ["Meet the Team", "Careers", "Trust Center"] },
      { h: "Help", items: ["Contact Us", "Support Center"] },
      { h: "Announcements", items: ["Press Releases", "In the News", "Blog"] }
    ] }
  ];
  const hrefOf = (t) => /Spotter|AgentSpot|BI Agents/.test(t) && !/Coding|Modeling|Dashboards Instantly/.test(t) ? "agents.html" : "#";
  function navHTML(page) {
    const links = NAV.map((n) => {
      const cur = n.key === page ? ' aria-current="page"' : "";
      const menu = n.cols ? '<div class="mm" role="menu"><div class="menu-cols">' + n.cols.map((c) =>
        '<div class="menu-col">' + (c.h ? '<div class="mono menu-h">' + c.h + "</div>" : "") +
        c.items.map((t) => '<a class="mm-item" role="menuitem" href="' + hrefOf(t) + '">' + (c.watch ? '<span class="mm-ic">' + TS.icon("play") + "</span><span><span class=\"menu-tag\">Watch</span><b>" + t + "</b></span>" : '<span class="mm-ic">' + TS.icon(IC[t] || (/ThoughtSpot (in|on)/.test(t) ? "plug" : "layers")) + "</span><b>" + t + "</b>") + "</a>").join("") +
        (c.more ? '<a class="menu-more" href="#">' + c.more + TS.icon("arrow") + "</a>" : "") + "</div>").join("") + "</div>" +
        (n.feature ? '<a class="menu-feature foil-card" href="#"><b>' + n.feature[0] + "</b><span>" + n.feature[1] + '</span><em>' + n.feature[2] + " " + TS.icon("arrow") + "</em></a>" : "") + "</div>" : "";
      return '<div class="nav-item"><a class="nav-link" href="' + (n.href || "#") + '"' + cur + ">" + n.label + (n.cols ? TS.icon("chev", "chev") : "") + "</a>" + menu + "</div>";
    }).join("");
    return '<div class="wrap"><div class="topbar-inner">' +
      '<a class="brand" href="index.html" aria-label="ThoughtSpot logo">' + TS.mark() + "ThoughtSpot</a>" +
      '<nav class="nav-links" aria-label="Main">' + links + "</nav>" +
      '<div class="nav-right">' +
        '<div class="nav-item lang"><button class="btn btn-tertiary btn-m btn-icon" type="button" aria-label="Choose language">' + TS.icon("globe") + '</button><div class="mm mm-sm" role="menu"><a class="mm-item" href="#"><b>English</b></a><a class="mm-item" href="#"><b>Deutsch</b></a><a class="mm-item" href="#"><b>日本語</b></a><a class="mm-item" href="#"><b>French</b></a></div></div>' +
        '<button class="btn btn-tertiary btn-m btn-icon" type="button" aria-label="Search">' + TS.icon("search") + "</button>" +
        '<a class="btn btn-secondary btn-m hide-sm" href="#demo">Get Demo</a>' +
        '<a class="btn btn-primary btn-m" href="#trial">Free Trial</a>' +
        '<button class="btn btn-tertiary btn-m btn-icon burger" type="button" aria-label="Toggle" aria-expanded="false">' + TS.icon("menu") + "</button>" +
      "</div></div>" +
      '<div class="mobile-menu" id="mobile-menu">' + NAV.map((n) => '<a href="' + (n.href || "#") + '">' + n.label + "</a>").join("") + "</div></div>";
  }
  function footerHTML() {
    const col = (h, items) => '<div><h4 class="mono">' + h + "</h4><ul>" + items.map((i) => '<li><a href="' + (i === "AI Agents" ? "agents.html" : i === "Pricing" ? "pricing.html" : "#") + '">' + i + "</a></li>").join("") + "</ul></div>";
    const ai = ["ChatGPT", "Grok", "Perplexity", "Gemini", "Claude"];
    return '<div class="wrap"><div class="glass footer-card">' +
      '<div class="footer-top"><div class="footer-ai"><span>Ask AI for a summary about<br><b>ThoughtSpot</b></span><div class="ai-row">' + ai.map((a) => '<a class="btn btn-secondary btn-m btn-icon ai-logo" href="#" aria-label="' + a + ' Logo" title="' + a + '">' + a[0] + "</a>").join("") + "</div></div>" +
      '<div class="footer-follow"><span>Follow us</span><div class="ai-row"><a class="btn btn-secondary btn-m btn-icon" href="#" aria-label="Twitter logo"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z"/></svg></a><a class="btn btn-secondary btn-m btn-icon" href="#" aria-label="LinkedIn logo"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3Zm6 0h2.9v1.7c.4-.8 1.4-1.9 3.4-1.9 3.6 0 4.2 2.3 4.2 5.3V21h-3v-6.1c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21H9Z"/></svg></a><a class="btn btn-secondary btn-m btn-icon" href="#" aria-label="Youtube logo"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3Z"/></svg></a></div></div></div>' +
      '<div class="footer-grid">' +
      col("PRODUCT", ["AI Agents", "AI Dashboards", "Analyst Studio", "Embedded Analytics", "Agentic Analytics", "Connectors", "Spreadsheets", "Agentic Analytics", "Ecosystem", "What's New", "Pricing"]) +
      col("SOLUTIONS", ["Business Leader", "Product Leader", "Data Leader", "Data Analyst", "Developer", "Sales Operations"]) +
      col("INDUSTRY", ["Financial Services", "Retail & CPG", "Healthcare & Life Sciences", "Technology & Software", "Supply Chain", "Media & Telecom", "Procurement", "All Industries"]) +
      col("RESOURCES", ["Glossary", "Data Trends", "The Data & AI Chief", "Analyst Reports", "SQL Tutorial", "Case Studies", "Ebooks", "Demo Videos", "Training", "Webinars", "Documentation", "Community", "Developer", "Events", "Brand", "FAQs"]) +
      col("HOW WE COMPARE", ["Why ThoughtSpot", "ThoughtSpot vs Sigma", "ThoughtSpot vs Domo", "ThoughtSpot vs Omni", "ThoughtSpot vs Power BI", "ThoughtSpot vs Tableau", "ThoughtSpot vs Sisense"]) +
      col("COMPANY", ["Our Team", "Press Releases", "Customers", "Support Center", "Partners", "Blog", "In The News", "Careers", "Legal", "Trust"]) +
      '</div><div class="footer-stay"><div><h4 class="mono">STAY IN TOUCH</h4><p>Get the latest from ThoughtSpot</p></div>' +
      '<form class="newsletter" onsubmit="event.preventDefault()"><input type="email" aria-label="Email" required><button class="btn btn-primary btn-m btn-icon" aria-label="Submit">' + TS.icon("arrow") + "</button></form></div>" +
      '<div class="footer-base"><span>©2026 ThoughtSpot Inc. All Rights Reserved</span><nav><a href="#">Terms of Use</a><a href="#">Privacy Statement</a><a href="#">Cookie Policy</a></nav></div></div></div>';
  }
  function mountShell() {
    const page = document.body.dataset.page;
    const top = $("#topbar"); if (top) top.innerHTML = navHTML(page);
    const foot = $("#footer"); if (foot) foot.innerHTML = footerHTML();
    const burger = $(".burger");
    if (burger) burger.addEventListener("click", () => {
      const m = $("#mobile-menu"), open = !m.classList.contains("open");
      m.classList.toggle("open", open); burger.setAttribute("aria-expanded", open);
    });
    // the look switcher: Expressive Prism or Prism Light (dark only)
    const t = document.createElement("div");
    t.className = "testui";
    t.innerHTML = '<div class="seg seg-l look-switch" aria-label="Design look"><span class="seg-hl"></span>' +
      '<button class="seg-item" data-value="expressive" aria-selected="' + expressive() + '">' + TS.icon("gem") + "Expressive Prism</button>" +
      '<button class="seg-item" data-value="light" aria-selected="' + !expressive() + '">Prism Light</button></div>';
    document.body.appendChild(t);
    $(".look-switch", t).addEventListener("change", (e) => applySystem({ look: e.detail }));
  }

  /* ============================== toast ============================== */
  let host;
  TS.toast = function (msg) {
    if (!host) { host = document.createElement("div"); host.className = "toast-host"; host.setAttribute("role", "status"); document.body.appendChild(host); }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = TS.icon("check") + "<span>" + msg + "</span>";
    host.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 450); }, 2600);
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-toast]");
    if (!a) return;
    e.preventDefault();
    TS.toast(a.dataset.toast);
  });

  /* ============================== light: Radiant Prism's own ==============================
     Ported from Radiant 4.0 lab/system/js/prism.js (sections 1 and 2) and driven by its
     light.js, unchanged (assets/radiant/light.js):
     - the buttons that matter (main action, AI, the send arrow) light from within under the
       pointer, and the light follows it; never outside the button. Light page only;
     - every closed surface answers a press with a bright point that runs to the nearer end and
       is taken in by the edge, each at its own strength (a button most, a card least);
     - the AI prompt (.sp-bar) is a pane of glass that keeps its light: slow at rest, fuller
       with the focus, faster while .is-thinking. */
  const RNL = () => window.RN && window.RN.light;
  const STONE = ".btn-primary, .btn-ai, .ai-send, .sp-send, .send";
  const ALWAYS = ".ai-send, .sp-send, .send";
  const usable = (el) => el && !el.disabled && !el.classList.contains("is-disabled") && !el.classList.contains("is-loading") && !el.closest(".oncolor");
  // Radiant's strengths; this site's own surfaces are slotted in beside the Radiant ones they resemble
  const SURFACES = [
    [".btn", 0.24],
    [".chip, .qa, .ai-pill, .seg-item, .switcher-opt, .pchip, .nav-link, .hx-dot, .tq-dot, .col-pick, .kbd", 0.2],
    [".cb-box, .rb-dot, .tg-track", 0.36],
    [".menu-item, .mm-item, .mm-more, .fq-head, .xp-tab, .step-tab, .quote-pick, .cmp-ghead", 0.14],
    [".card.is-interactive, .plan-card, .menu-feature, .sg-tile", 0.1]
  ];
  const ANY = STONE + ", " + SURFACES.map((x) => x[0]).join(", ");
  const MARKED = ".cb, .rb, .tg";
  const strength = (el) => { for (const x of SURFACES) if (el.matches(x[0])) return x[1]; return 0.2; };
  const lightness = (el) => {
    const m = /^rgba?\(([^)]+)\)/.exec(getComputedStyle(el).backgroundColor || "");
    if (!m) return null;
    const v = m[1].split(/[\s,\/]+/).map(parseFloat);
    if (v.length > 3 && v[3] < 0.5) return null;
    return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255;
  };
  const tone = (el) => {
    const dk = dark();
    if (el.matches(STONE)) return { pale: dk, gain: dk ? 0.28 : 1 };
    const mark = el.matches(".cb-box, .rb-dot, .tg-track") ? el.closest(MARKED) : null;
    if (mark) { const filled = mark.matches(".is-checked, .is-mixed, .is-on"), p = filled ? dk : !dk; return { pale: p, gain: strength(el) * (p ? 1 : 1.25) }; }
    const l = lightness(el), pale = l == null ? !dk : l > 0.45;
    return { pale: pale, gain: strength(el) * (pale ? 1 : 1.25) };
  };
  const surfaceOf = (target) => {
    if (!target || !target.closest) return null;
    let el = target.closest(ANY);
    const mark = target.closest(MARKED);
    if (mark && (!el || !mark.contains(el) || el === mark)) el = mark.querySelector(".cb-box, .rb-dot, .tg-track") || el;
    if (!el) return null;
    if (!el.matches(ALWAYS) && (el.disabled || el.classList.contains("is-disabled") || el.closest(".is-disabled, [disabled]"))) return null;
    return el;
  };
  let over = null, last = null, waiting = 0;
  function place() {
    waiting = 0;
    const e = last, L = RNL();
    if (!e || !L) return;
    const hit = e.target && e.target.closest && !dark() ? e.target.closest(STONE) : null, el = usable(hit) ? hit : null;
    if (over && over !== el) L.outside(over);
    over = el;
    if (el) L.inside(el, e.clientX, e.clientY, tone(el));
  }
  document.addEventListener("pointermove", (e) => { last = e; if (!waiting) waiting = requestAnimationFrame(place); }, { passive: true });
  document.addEventListener("pointerleave", () => { if (over && RNL()) { RNL().outside(over); over = null; } });
  document.addEventListener("pointerdown", (e) => {
    if (!RNL() || e.button) return;
    const x = e.clientX, y = e.clientY, hit = surfaceOf(e.target);
    if (!hit) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const now = surfaceOf(document.elementFromPoint(x, y));
      const el = now || (hit.isConnected ? hit : null);
      if (!el) return;
      const r = el.getBoundingClientRect(), inside = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      RNL().press(el, inside ? x : r.left + r.width / 2, inside ? y : r.top + r.height / 2, tone(el));
    }));
  }, true);
  TS.press = (el, x, y) => { const r = el.getBoundingClientRect(); if (RNL()) RNL().press(el, x == null ? r.left + r.width / 2 : x, y == null ? r.top + r.height / 2 : y, tone(el)); };

  // panes that keep their light: the prompt bar
  const running = new Set();
  function tend() {
    const L = RNL(); if (!L) return;
    $$(".sp-bar").forEach((el) => {
      const x = expressive(), look = x ? "x" : "l";
      if (!L.has(el) || el.dataset.pzLook !== look) { el.dataset.pzLook = look; L.attach(el, x ? { rest: 0.62, rimOnly: true, spin: 5, rimK: 1.7, rimW: 1.35, rimMode: 1 } : { rest: 0.62 }); }
    });
    $$(".btn-ai.is-running").forEach((el) => { if (!running.has(el)) { running.add(el); L.inside(el, null, null, tone(el)); } });
    running.forEach((el) => { if (!el.isConnected || !el.classList.contains("is-running")) { L.outside(el); running.delete(el); } });
    L.kick();
  }
  let tendT = 0;
  const soon = () => { clearTimeout(tendT); tendT = setTimeout(tend, 50); };
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  TS.tend = tend;

  /* ============================== segments: Radiant's .seg with its sliding highlight ============================== */
  function placeThumb(seg) {
    const items = $$(".seg-item", seg), i = items.findIndex((x) => x.classList.contains("is-selected")), hl = $(".seg-hl", seg);
    if (hl) { hl.style.setProperty("--i", Math.max(i, 0)); hl.style.setProperty("--n", items.length); }
  }
  TS.segs = function (scope = document) {
    $$(".seg", scope).forEach((seg) => {
      if (seg.dataset.ready) return;
      seg.dataset.ready = 1;
      seg.setAttribute("role", "tablist");
      if (!$(".seg-hl", seg)) { const hl = document.createElement("span"); hl.className = "seg-hl"; seg.prepend(hl); }
      $$(".seg-item", seg).forEach((b) => {
        b.setAttribute("role", "tab"); b.type = "button";
        if (b.getAttribute("aria-selected") === "true") b.classList.add("is-selected");
        b.addEventListener("click", () => {
          $$(".seg-item", seg).forEach((x) => { x.classList.toggle("is-selected", x === b); x.setAttribute("aria-selected", x === b); });
          placeThumb(seg);
          seg.dispatchEvent(new CustomEvent("change", { detail: b.dataset.value }));
        });
      });
      placeThumb(seg);
    });
  };

  /* ============================== toggles (Radiant .tg), the FAQ ============================== */
  document.addEventListener("click", (e) => {
    const tg = e.target.closest(".tg");
    if (tg) {
      e.preventDefault();
      const on = !tg.classList.contains("is-on");
      tg.classList.toggle("is-on", on);
      const tr = $(".tg-track", tg); if (tr) tr.setAttribute("aria-checked", on);
      const row = tg.closest(".tg-row");
      if (row) $$(".tg-label", row).forEach((l, k) => l.classList.toggle("is-on", k === (on ? 1 : 0)));
      tg.dispatchEvent(new CustomEvent("change", { detail: on, bubbles: true }));
    }
    const head = e.target.closest(".fq-head");
    if (head) {
      const item = head.closest(".fq-item"), open = !item.classList.contains("open");
      item.classList.toggle("open", open); head.setAttribute("aria-expanded", open);
    }
  });

  /* ============================== reveal & count ============================== */
  TS.count = function (el, to, opt = {}) {
    const from = parseFloat(el.dataset.now || "0"), dur = reduce ? 1 : (opt.dur || 1200), t0 = performance.now();
    const dec = opt.dec != null ? opt.dec : (String(to).split(".")[1] || "").length;
    const pre = opt.prefix != null ? opt.prefix : (el.dataset.prefix || ""), suf = opt.suffix != null ? opt.suffix : (el.dataset.suffix || "");
    el.dataset.now = to;
    const step = (t) => {
      const p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + (from + (to - from) * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.dataset.count != null) TS.count(en.target, parseFloat(en.target.dataset.count));
    $$("[data-count]", en.target).forEach((c) => { if (!c.dataset.now) TS.count(c, parseFloat(c.dataset.count)); });
    io.unobserve(en.target);
  }), { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }) : null;
  TS.reveal = (scope = document) => $$("[data-reveal], [data-count]", scope).forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  /* ============================== charts: black and white, one run of light ============================== */
  let gid = 0;
  TS.lineChart = function (svg, series, o = {}) {
    const W = o.w || 520, H = o.h || 200, pad = o.pad || [16, 8, 24, 8], id = "run" + (++gid);
    const all = series.flatMap((s) => s.data), max = (o.max || Math.max(...all)) * 1.08, min = o.min != null ? o.min : Math.min(0, ...all);
    const n = series[0].data.length;
    const X = (i) => pad[3] + (i / (n - 1)) * (W - pad[1] - pad[3]);
    const Y = (v) => pad[0] + (1 - (v - min) / (max - min)) * (H - pad[0] - pad[2]);
    const path = (d) => d.map((v, i) => {
      if (!i) return "M" + X(i) + " " + Y(v);
      const x0 = X(i - 1), y0 = Y(d[i - 1]), x1 = X(i), y1 = Y(v), cx = (x0 + x1) / 2;
      return "C" + cx + " " + y0 + " " + cx + " " + y1 + " " + x1 + " " + y1;
    }).join("");
    let g = '<defs><linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset=".17" stop-color="var(--s2)"/><stop offset=".34" stop-color="var(--s3)"/><stop offset=".5" stop-color="var(--s4)"/><stop offset=".67" stop-color="var(--s5)"/><stop offset=".84" stop-color="var(--s6)"/><stop offset="1" stop-color="var(--s7)"/></linearGradient>' +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s2)" stop-opacity=".22"/><stop offset="1" stop-color="var(--s2)" stop-opacity="0"/></linearGradient></defs>';
    for (let i = 0; i <= 3; i++) { const y = pad[0] + i * (H - pad[0] - pad[2]) / 3; g += '<line class="chart-grid" x1="' + pad[3] + '" x2="' + (W - pad[1]) + '" y1="' + y + '" y2="' + y + '"/>'; }
    series.slice(1).forEach((s) => { g += '<path class="chart-grey" d="' + path(s.data) + '"' + (s.dash ? ' stroke-dasharray="4 5"' : "") + "/>"; });
    const lead = series[0].data;
    if (o.area !== false) g += '<path d="' + path(lead) + "L" + X(n - 1) + " " + (H - pad[2]) + "L" + X(0) + " " + (H - pad[2]) + 'Z" fill="url(#' + id + 'a)"/>';
    g += '<path class="chart-lead" d="' + path(lead) + '" stroke="url(#' + id + ')" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)"/>';
    if (o.labels) o.labels.forEach((l, i) => { if (l) g += '<text x="' + X(i) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="10" fill="var(--pz-text-3)" font-family="var(--pz-mono)">' + l + "</text>"; });
    g += '<g class="chart-hover" style="opacity:0;transition:opacity .2s"><line class="chart-grid" y1="' + pad[0] + '" y2="' + (H - pad[2]) + '" stroke-dasharray="2 3"/><path d="M0 -6 5 0 0 6 -5 0Z" fill="var(--pz-ink)" stroke="var(--pz-surface)" stroke-width="2"/></g>';
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = g;
    requestAnimationFrame(() => requestAnimationFrame(() => { const p = svg.querySelector(".chart-lead"); if (p) p.style.strokeDashoffset = 0; }));
    // the point under the pointer is a facet
    const hov = svg.querySelector(".chart-hover"), tip = o.tip;
    svg.addEventListener("pointermove", (e) => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W;
      const i = clamp(Math.round((x - pad[3]) / (W - pad[1] - pad[3]) * (n - 1)), 0, n - 1);
      hov.style.opacity = 1;
      hov.querySelector("line").setAttribute("x1", X(i)); hov.querySelector("line").setAttribute("x2", X(i));
      hov.querySelector("path").setAttribute("transform", "translate(" + X(i) + " " + Y(lead[i]) + ")");
      if (tip) { tip.style.opacity = 1; tip.style.left = (X(i) / W * 100) + "%"; tip.style.top = (Y(lead[i]) / H * 100) + "%"; tip.innerHTML = o.fmt ? o.fmt(i, lead[i]) : lead[i]; }
    });
    svg.addEventListener("pointerleave", () => { hov.style.opacity = 0; if (tip) tip.style.opacity = 0; });
  };
  TS.barChart = function (svg, data, o = {}) {
    const vals = data.map((d) => d.v), hi = Math.max(...vals), lo = Math.min(...vals);
    const base = o.base != null ? o.base : (lo > hi * 0.6 ? lo - (hi - lo) * 0.8 : 0);
    const W = o.w || 320, H = o.h || 150, n = data.length, gap = 10, bw = (W - gap * (n - 1)) / n, max = (hi - base) * 1.08, id = "bar" + (++gid);
    let g = '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--s2)"/><stop offset=".5" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s7)"/></linearGradient></defs>';
    data.forEach((d, i) => {
      const h = ((d.v - base) / max) * (H - 22), x = i * (bw + gap), y = H - 18 - h;
      g += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="5" ' + (d.lead ? 'fill="url(#' + id + ')"' : 'class="chart-bar"') + ' style="transform-origin:' + (x + bw / 2) + "px " + (H - 18) + "px;transform:scaleY(0);transition:transform .9s cubic-bezier(.3,1.16,.4,1) " + (i * 0.06) + 's"/>' +
        '<text x="' + (x + bw / 2) + '" y="' + (H - 3) + '" text-anchor="middle" font-size="10" fill="var(--pz-text-3)" font-family="var(--pz-mono)">' + d.k + "</text>";
    });
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = g;
    requestAnimationFrame(() => requestAnimationFrame(() => $$("rect", svg).forEach((r) => { r.style.transform = "scaleY(1)"; })));
  };

  /* ============================== Spotter: the prompt and its answers ============================== */
  TS.prompt = function (el, opt = {}) {
    const input = $(".prompt-input", el), form = el.closest("form") || el, out = opt.out ? $(opt.out) : null;
    const answers = opt.answers || [];
    input.addEventListener("focus", () => { el.classList.add("is-focus"); TS.scene && TS.scene.energy(0.6); });
    input.addEventListener("blur", () => el.classList.remove("is-focus"));
    let typeT;
    input.addEventListener("input", () => {
      el.classList.add("is-type"); clearTimeout(typeT); typeT = setTimeout(() => el.classList.remove("is-type"), 220);
      TS.scene && TS.scene.energy(0.35);
      if (input.tagName === "TEXTAREA") { input.style.height = "auto"; input.style.height = input.scrollHeight + "px"; }
    });
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } });
    form.addEventListener("submit", (e) => { e.preventDefault(); ask(); });
    $$("[data-ask]", opt.chips ? $(opt.chips) : el.parentElement).forEach((c) => c.addEventListener("click", () => { typeInto(c.dataset.ask, ask); }));
    function typeInto(text, then) {
      input.value = ""; input.focus();
      let i = 0;
      const tick = () => { input.value = text.slice(0, ++i); input.dispatchEvent(new Event("input")); if (i < text.length) setTimeout(tick, reduce ? 0 : 18 + Math.random() * 22); else setTimeout(then, 260); };
      tick();
    }
    el.typeInto = typeInto;
    function pick(q) {
      const l = q.toLowerCase();
      return answers.find((a) => a.match.some((m) => l.includes(m))) || answers[answers.length - 1];
    }
    function ask() {
      const q = input.value.trim();
      if (!q || !out) return;
      const a = pick(q);
      el.classList.add("is-thinking");
      TS.scene && TS.scene.energy(1);
      out.hidden = false;
      out.innerHTML = '<div class="x-ans glass dense arrive"><div class="answer-q"><span class="mono">You asked</span><div>' + q.replace(/</g, "&lt;") + '</div></div>' +
        '<div class="answer-think"><div class="think-head">' + TS.icon("gem", "gem") + '<span class="thinking-word">Finding what changed</span></div><div class="ai-line" style="width:92%"></div><div class="ai-line" style="width:76%"></div><div class="ai-line" style="width:54%"></div></div></div>';
      const steps = ["Reading the model", "Checking definitions", "Finding what changed"];
      let s = 0;
      const word = $(".thinking-word", out);
      const iv = setInterval(() => { word.textContent = steps[++s % steps.length]; }, 650);
      setTimeout(() => {
        clearInterval(iv);
        el.classList.remove("is-thinking");
        const box = $(".x-ans", out);
        box.innerHTML = '<div class="answer-q"><span class="mono">You asked</span><div>' + q.replace(/</g, "&lt;") + "</div></div>" +
          '<div class="answer-body arrive"><div class="answer-head">' + TS.icon("gem", "gem") + "<span>" + a.title + "</span></div>" +
          '<p class="answer-text">' + a.text + "</p>" +
          '<div class="answer-viz"><div class="answer-kpi"><span class="mono">' + a.kpiLabel + '</span><b>' + a.kpi + '</b><span class="delta ' + (a.down ? "down" : "up") + '">' + a.delta + "</span></div>" +
          '<div class="answer-chart"><svg class="ans-svg" preserveAspectRatio="none"></svg></div></div>' +
          '<div class="answer-foot"><span class="faint">' + TS.icon("shield") + "Grounded in certified definitions · " + a.source + "</span>" +
          '<span class="answer-actions"><button class="pchip" data-toast="Pinned to your Liveboard">Pin</button><button class="pchip" data-toast="Spotter is going deeper">Why?</button></span></div></div>';
        if (a.bars) TS.barChart($(".ans-svg", out), a.bars, { w: 360, h: 150 });
        else TS.lineChart($(".ans-svg", out), a.series, { w: 360, h: 150, area: true, labels: a.labels });
      }, reduce ? 50 : 2300);
    }
    return { ask, typeInto };
  };

  /* ============================== the scene (Expressive look) ============================== */
  function Scene(canvas) {
    const ctx = canvas.getContext("2d");
    const mode = document.body.dataset.scene || "page";
    let W = 0, H = 0, dpr = 1, raf = 0, last = 0, t = 0, energy = 0, en = 0;
    const ptr = { x: 0.5, y: 0.4, sx: 0.5, sy: 0.4 };
    const hasFilter = "filter" in ctx;
    // spectrum, red at the edge to violet beyond it
    const SPEC_L = ["#e88a8f", "#f0a66e", "#e9cf6a", "#8fcf8f", "#6fc3d6", "#8b9cf0", "#b294f2"];
    const SPEC_D = ["#ff7a80", "#ff9a5a", "#f2d052", "#5fd47a", "#4fd0ea", "#7d92ff", "#b38aff"];

    /* Formations, in units of the window's height from a corner.
       Home: a large one rising from the bottom right and a smaller one hanging from the top left.
       Other pages: the same, smaller and further out, so the light is the same everywhere. */
    const BIG = mode === "home" ? 1 : 0.72;
    const forms = [
      { corner: "br", k: BIG, phase: 0, planes: [
        { p: [[-0.58, 0.06], [-0.36, -0.80], [-0.31, -0.77], [-0.50, 0.06]], lit: 1 },
        { p: [[-0.42, 0.06], [-0.24, -0.62], [-0.17, -0.58], [-0.32, 0.06]], lit: 1 },
        { p: [[-0.28, 0.06], [-0.06, -0.94], [0.01, -0.91], [-0.17, 0.06]], lit: 1, spec: true },
        { p: [[-0.14, 0.06], [0.04, -0.48], [0.09, -0.45], [-0.05, 0.06]], lit: 2 }
      ] },
      { corner: "tl", k: BIG * 0.7, phase: 2.1, planes: [
        { p: [[0.22, -0.06], [0.42, 0.56], [0.47, 0.53], [0.31, -0.06]], lit: 1, spec: true },
        { p: [[0.36, -0.06], [0.54, 0.38], [0.59, 0.35], [0.45, -0.06]], lit: 1 },
        { p: [[0.10, -0.06], [0.22, 0.28], [0.26, 0.27], [0.17, -0.06]], lit: 2 }
      ] }
    ];

    function size() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(true);
    }
    function pt(f, q, off) {
      const s = Math.min(H, W * 0.9) * f.k;
      const ox = f.corner === "br" ? W : Math.min(W * 0.06, 90);
      const oy = f.corner === "br" ? H : 0;
      return [ox + q[0] * s + off[0], oy + q[1] * s + off[1]];
    }
    function glow(x, y, r, color, a) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color.replace("A", a)); g.addColorStop(1, color.replace("A", 0));
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    function wall() {
      if (dark()) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); return; }
      const g = ctx.createRadialGradient(W * 0.6, H * 0.3, 0, W * 0.6, H * 0.3, Math.max(W, H) * 1.1);
      g.addColorStop(0, "#efefee"); g.addColorStop(0.6, "#e8e8e7"); g.addColorStop(1, "#e0e0df");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    // the light from beyond the top right: still, soft and rounded, mostly white, one flare where it comes in
    function topLight(e) {
      const x = W * 1.02, y = -H * 0.06, D = dark();
      ctx.globalCompositeOperation = D ? "lighter" : "source-over";
      glow(x, y, H * (0.95 + 0.15 * e), D ? "rgba(255,255,255,A)" : "rgba(255,255,255,A)", D ? 0.12 + 0.06 * e : 0.75);
      // patches of colour, combed, landing beside the light: arcs and smears, never a band parallel to anything
      const spec = D ? SPEC_D : SPEC_L;
      for (let i = 0; i < 5; i++) {
        const a = -2.35 + i * 0.16 + Math.sin(t * 0.07 + i) * 0.03;
        const r = H * (0.42 + i * 0.07);
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 1.1;
        glow(px, py, H * (0.16 + 0.05 * e), hexA(spec[(i * 2 + 1) % 7]), D ? 0.07 + 0.05 * e : 0.11 + 0.05 * e);
      }
      // the flare: a fine streak where the light comes in
      ctx.save();
      ctx.translate(W - H * 0.18, H * 0.1);
      ctx.rotate(-0.62 + Math.sin(t * 0.05) * 0.02);
      const lg = ctx.createLinearGradient(-H * 0.5, 0, H * 0.3, 0);
      lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.7, D ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.85)"); lg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = lg; ctx.fillRect(-H * 0.5, -1.2, H * 0.8, 2.4);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
    }
    const hexA = (h) => "rgba(" + parseInt(h.slice(1, 3), 16) + "," + parseInt(h.slice(3, 5), 16) + "," + parseInt(h.slice(5, 7), 16) + ",A)";
    function plane(f, pl, off, e, idx) {
      const D = dark();
      const pts = pl.p.map((q) => pt(f, q, off));
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
      // the face: on a light page a pale grey shade with white sheen where it catches the light
      const [a, b] = [pts[1], pts[3]];
      const fg = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      if (D) { fg.addColorStop(0, "rgba(255,255,255,.07)"); fg.addColorStop(1, "rgba(255,255,255,.012)"); }
      else { fg.addColorStop(0, "rgba(255,255,255,.42)"); fg.addColorStop(0.5, "rgba(200,202,208,.07)"); fg.addColorStop(1, "rgba(160,164,172,.1)"); }
      ctx.fillStyle = fg; ctx.fill();
      // a slow sheen crossing the face, now and then
      const sw = ((t * 0.09 + f.phase + idx * 0.37) % 3) / 3;
      if (sw < 0.5) {
        ctx.save(); ctx.clip();
        const sx = pts[0][0] + (pts[2][0] - pts[0][0]) * sw * 2, sy = pts[0][1] + (pts[2][1] - pts[0][1]) * sw * 2;
        glow(sx, sy, H * 0.12, "rgba(255,255,255,A)", D ? 0.12 : 0.5);
        ctx.restore();
      }
      // edges: fine graphite lines with white on the side facing the light (light page); bright lines with a glow (dark)
      for (let i = 0; i < pts.length; i++) {
        const p0 = pts[i], p1 = pts[(i + 1) % pts.length];
        const isLit = i === pl.lit;
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
        if (D) {
          ctx.strokeStyle = "rgba(255,255,255," + (isLit ? 0.75 + 0.2 * e : 0.22) + ")";
          ctx.lineWidth = isLit ? 1.3 : 0.8;
          ctx.shadowColor = "rgba(255,255,255,.7)"; ctx.shadowBlur = isLit ? 10 + 8 * e : 0;
        } else {
          ctx.strokeStyle = "rgba(48,52,62," + (isLit ? 0.34 : 0.18) + ")"; ctx.lineWidth = 0.9; ctx.shadowBlur = 0;
        }
        ctx.stroke(); ctx.shadowBlur = 0;
        if (!D && isLit) {
          ctx.beginPath(); ctx.moveTo(p0[0] + 1.2, p0[1] - 0.6); ctx.lineTo(p1[0] + 1.2, p1[1] - 0.6);
          ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1.6; ctx.stroke();
        }
        if (isLit) {
          // a light travelling along the edge
          const u = (t * 0.06 + idx * 0.29 + f.phase) % 1;
          const gx = p0[0] + (p1[0] - p0[0]) * u, gy = p0[1] + (p1[1] - p0[1]) * u;
          ctx.globalCompositeOperation = D ? "lighter" : "source-over";
          glow(gx, gy, 26 + 20 * e, "rgba(255,255,255,A)", D ? 0.55 : 0.95);
          ctx.globalCompositeOperation = "source-over";
          if (pl.spec) spectrum(p0, p1, e, D);
        }
      }
    }
    // along an edge that parts the light: a band of the spectrum that widens as it goes
    function spectrum(p0, p1, e, D) {
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy);
      let nx = -dy / L, ny = dx / L;
      if (nx < 0) { nx = -nx; ny = -ny; }        // away from the light, toward the page
      const spec = D ? SPEC_D : SPEC_L;
      const w0 = 2, w1 = 9 + 6 * e, gap0 = 1, gap1 = 6;
      ctx.save();
      if (hasFilter) ctx.filter = "blur(" + (D ? 5 : 6) + "px)";
      ctx.globalCompositeOperation = D ? "lighter" : "multiply";
      for (let k = 0; k < 7; k++) {
        const o0 = k * (w0 + gap0) + 3, o1 = k * (w1 + gap1) + 8;
        ctx.beginPath();
        ctx.moveTo(p0[0] + nx * o0, p0[1] + ny * o0);
        ctx.lineTo(p1[0] + nx * o1, p1[1] + ny * o1);
        ctx.lineTo(p1[0] + nx * (o1 + w1), p1[1] + ny * (o1 + w1));
        ctx.lineTo(p0[0] + nx * (o0 + w0), p0[1] + ny * (o0 + w0));
        ctx.closePath();
        const g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
        const c = hexA(spec[k]), a = D ? 0.34 + 0.2 * e : 0.42 + 0.2 * e;
        g.addColorStop(0, c.replace("A", 0)); g.addColorStop(0.35, c.replace("A", a)); g.addColorStop(0.75, c.replace("A", a * 0.8)); g.addColorStop(1, c.replace("A", 0));
        ctx.fillStyle = g; ctx.fill();
      }
      ctx.restore();
    }
    function draw(still) {
      if (!expressive()) { ctx.clearRect(0, 0, W, H); return; }
      en += (energy - en) * 0.06; energy *= 0.985;
      ptr.sx += (ptr.x - ptr.sx) * 0.04; ptr.sy += (ptr.y - ptr.sy) * 0.04;
      wall();
      topLight(en);
      forms.forEach((f, fi) => {
        const fl = Math.sin(t * 0.35 + f.phase) * 5;
        const off = [(ptr.sx - 0.5) * (fi ? 10 : 16), (ptr.sy - 0.5) * 8 + fl];
        // a soft light behind each formation
        const c = pt(f, f.corner === "br" ? [-0.25, -0.35] : [0.4, 0.2], off);
        ctx.globalCompositeOperation = dark() ? "lighter" : "source-over";
        glow(c[0], c[1], H * 0.5 * f.k, "rgba(255,255,255,A)", dark() ? 0.05 + 0.05 * en : 0.35);
        ctx.globalCompositeOperation = "source-over";
        f.planes.forEach((pl, i) => plane(f, pl, off, en, i + fi * 4));
      });
    }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return;           // about 30 frames a second is plenty for light this slow
      t += Math.min(now - last, 100) / 1000; last = now;
      draw();
    }
    addEventListener("resize", size);
    addEventListener("pointermove", (e) => { ptr.x = e.clientX / W; ptr.y = e.clientY / H; }, { passive: true });
    document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(loop); });
    size();
    if (!reduce) raf = requestAnimationFrame(loop);
    return {
      energy(v) { energy = Math.max(energy, v); },
      refresh() { draw(true); }
    };
  }

  /* ============================== boot ============================== */
  function boot() {
    const s = store.get();
    if (!root.dataset.look) root.dataset.look = s.look || "expressive";
    root.dataset.theme = "dark";             // dark only
    mountShell();
    TS.icons();
    const sc = document.createElement("div"); sc.className = "scene"; sc.innerHTML = "<canvas></canvas>";
    document.body.prepend(sc);
    TS.scene = Scene($("canvas", sc));
    TS.segs();
    TS.reveal();
    document.dispatchEvent(new CustomEvent("ts:ready"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
