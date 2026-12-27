/* =============================================================================
   Portfolio renderer + filtering.
   Reads window.PORTFOLIO (assets/js/data.js) and builds the page.
   You normally never need to edit this file: change content in data.js.
   ============================================================================= */
(function () {
  "use strict";
  var DATA = window.PORTFOLIO;
  if (!DATA) { console.error("PORTFOLIO data not found: check assets/js/data.js"); return; }

  /* ------------------------------- i18n ----------------------------------- */
  /* UI strings. Content (timeline / profile / skills) is translated in data.js
     via parallel `*_fr` fields (see tf() below). */
  var I18N = {
    en: {
      nav_about: "About", nav_highlights: "Highlights", nav_timeline: "Timeline", nav_skills: "Skills", nav_blog: "Blog", blog_tag: "", blog_note: "",
      feed: "Atom feed",
      nav_label: "Sections", menu: "Menu", contact_btn: "Contact", skip: "Skip to timeline",
      lang_switch: "FR, switch to French",
      email_me: "Email me", explore: "Explore the timeline", cv: "Download CV", stats_label: "Key figures",
      card_ovr: "OVR",
      card_overall: function (n) { return "Overall rating: " + n + " out of 99"; },
      card_attr: function (name, n) { return name + ": " + n + " out of 99"; },
      card_attrs_label: "Skill ratings",
      card_note: "Self-assessed ratings, out of 99",
      card_photo_alt: function (name) { return "Portrait of " + name; },
      hl_h: "Highlights",
      hl_sub: "The work I'd show first.",
      hl_open: "View in timeline", hl_star: "In Highlights",
      map_h: "At a glance",
      map_hint: "Each bar is an entry. Select one to open it.",
      map_today: "Today",
      mirror_since: function (y) { return "since " + y; },
      mirror_before: function (y) { return "before " + y; },
      lanes: { work: "Work & research", education: "Education", projects: "Projects",
               leadership: "Leadership", awards: "Awards & certificates", personal: "Personal" },
      more: "Details", less: "Close", full: "Full details",
      expand_all: "Expand all", collapse_all: "Collapse all",
      fold_show: function (n) { return "Show " + n + " more"; },
      fold_hide: "Show less",
      skill_chip: function (s) { return "Skill: " + s; },
      skill_clear: "clear the filter", skill_clear_title: "Clear the skill filter",
      skill_show: function (n, s) { return n === 1 ? "Show the entry that uses " + s : "Show the " + n + " entries that use " + s; },
      skills_word: "skills",
      timeline_h: "Timeline of efforts",
      timeline_sub: "Every role, project and award, most important first. Open a card for its details.",
      controls_label: "Filter the timeline",
      search_label: "Search the timeline (roles, tech, organisations)", search_ph: "Search",
      filters: "Filters", filters_active: "active",
      sort_label: "Sort by", sort_importance: "Importance", sort_date: "Date",
      view_label: "View", view_grid: "Grid view", view_list: "List view",
      quick_label: "Quick filters", cats_label: "Categories",
      tiers: { key: "Key work", notable: "Also notable", other: "Other activities" },
      all: "All", none: "None", reset: "Reset",
      featured_only: "Highlights", present_only: "Ongoing",
      filters_hint: "Select a category to show or hide it",
      skills_h: "Skills & toolbox",
      skills_sub: "Select a highlighted skill to see the work that used it.",
      contact_h: "Contact",
      empty: "No entries match your filters.", empty_reset: "Reset filters", empty_skills: function (x) { return "Listed under Skills: " + x; },
      since: function (d) { return d + " – Present"; }, now: "Ongoing",
      upcoming: "Upcoming",
      to_top: "Back to top",
      theme_toggle: "Toggle dark / light",
      footer_built: "Built as a living timeline, last updated on",
      contact_sub: "Steady state reached. Let's talk.",
      ieee_no: function (n) { return "IEEE member no. " + n; }, ieee: { no: " no. ", before: "", and: " and ", after: " Societies" },
      copy_email: "Copy the e-mail address", copied: "Copied", copied_long: "E-mail address copied",
      map_live: function (n) { return n + " active"; },
      term_open: "Terminal", term_close: "Close the terminal", term_label: "Command", term_out: "Terminal output",
      listen: "Listen",
      listen_entry: function (t) { return "Listen to this entry: " + t; },
      listen_section: function (t) { return "Listen to this section: " + t; },
      listen_intro: "Listen to the introduction",
      listen_card: "About this card", listen_rover: "About the robot", listen_card_s: "This card", listen_rover_s: "The robot",
      np_label: "Narration", np_play: "Play", np_pause: "Pause", np_stop: "Stop the narration",
      np_voice: "AI voice", np_by: "ElevenLabs", np_intro: "Introduction",
      figs_label: "Figures", fig_enlarge: "Enlarge the figure:", fig_play: "Play the animation:", fig_close: "Close",
      fig_prev: "Previous figure", fig_next: "Next figure",
      months: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      shown: function (a, b) { return a + " of " + b + " shown"; }
    },
    fr: {
      nav_about: "Profil", nav_highlights: "Points forts", nav_timeline: "Parcours", nav_skills: "Compétences", nav_blog: "Blog", blog_tag: "EN", blog_note: " (en anglais)",
      feed: "Flux Atom",
      nav_label: "Sections", menu: "Menu", contact_btn: "Contact", skip: "Aller au parcours",
      lang_switch: "EN, passer en anglais",
      email_me: "M'écrire", explore: "Explorer le parcours", cv: "Télécharger le CV", stats_label: "Chiffres clés",
      card_ovr: "GÉN",
      card_overall: function (n) { return "Note générale : " + n + " sur 99"; },
      card_attr: function (name, n) { return name + " : " + n + " sur 99"; },
      card_attrs_label: "Notes par compétence",
      card_note: "Notes auto-évaluées, sur 99",
      card_photo_alt: function (name) { return "Portrait " + (/^[aeiouyàâéèêîôh]/i.test(name) ? "d'" : "de ") + name; },
      hl_h: "Points forts",
      hl_sub: "Les travaux à voir en premier.",
      hl_open: "Voir dans le parcours", hl_star: "Dans les points forts",
      map_h: "En un coup d'œil",
      map_hint: "Chaque barre est une entrée. Sélectionnez-en une pour l'ouvrir.",
      map_today: "Aujourd'hui",
      mirror_since: function (y) { return "depuis " + y; },
      mirror_before: function (y) { return "avant " + y; },
      lanes: { work: "Travail & recherche", education: "Formation", projects: "Projets",
               leadership: "Leadership", awards: "Prix & certificats", personal: "Personnel" },
      more: "Détails", less: "Fermer", full: "Tout le détail",
      expand_all: "Tout déplier", collapse_all: "Tout replier",
      fold_show: function (n) { return "Afficher les " + n + " autres"; },
      fold_hide: "Afficher moins",
      skill_chip: function (s) { return "Compétence : " + s; },
      skill_clear: "retirer le filtre", skill_clear_title: "Retirer le filtre de compétence",
      skill_show: function (n, s) { return n === 1 ? "Voir l'entrée qui utilise «\u00a0" + s + "\u00a0»" : "Voir les " + n + " entrées qui utilisent «\u00a0" + s + "\u00a0»"; },
      skills_word: "compétences",
      timeline_h: "Parcours et réalisations",
      timeline_sub: "Tous les postes, projets et distinctions, les plus importants d'abord. Ouvrez une carte pour le détail.",
      controls_label: "Filtrer le parcours",
      search_label: "Rechercher dans le parcours (postes, technologies, organisations)", search_ph: "Rechercher",
      filters: "Filtres", filters_active: "actifs",
      sort_label: "Trier par", sort_importance: "Importance", sort_date: "Date",
      view_label: "Affichage", view_grid: "Vue grille", view_list: "Vue liste",
      quick_label: "Filtres rapides", cats_label: "Catégories",
      tiers: { key: "Travaux clés", notable: "Également notables", other: "Autres activités" },
      all: "Tout", none: "Aucun", reset: "Réinitialiser",
      featured_only: "Points forts", present_only: "En cours",
      filters_hint: "Sélectionnez une catégorie pour l'afficher ou la masquer",
      skills_h: "Compétences & outils",
      skills_sub: "Sélectionnez une compétence mise en évidence pour voir les travaux où elle a servi.",
      contact_h: "Contact",
      empty: "Aucune entrée ne correspond à vos filtres.", empty_reset: "Réinitialiser les filtres", empty_skills: function (x) { return "Dans les compétences : " + x; },
      since: function (d) { return "depuis " + d; }, now: "En cours",
      upcoming: "À venir",
      to_top: "Haut de page",
      theme_toggle: "Basculer clair / sombre",
      footer_built: "Conçu comme une frise vivante, dernière mise à jour le",
      contact_sub: "Régime permanent atteint. Parlons-en.",
      ieee_no: function (n) { return "N° de membre IEEE : " + n; }, ieee: { no: " n° ", before: "sociétés ", and: " et ", after: "" },
      copy_email: "Copier l'adresse e-mail", copied: "Copié", copied_long: "Adresse e-mail copiée",
      map_live: function (n) { return n + " en cours"; },
      term_open: "Terminal", term_close: "Fermer le terminal", term_label: "Commande", term_out: "Sortie du terminal",
      listen: "Écouter",
      listen_entry: function (t) { return "Écouter cette entrée : " + t; },
      listen_section: function (t) { return "Écouter cette section : " + t; },
      listen_intro: "Écouter l'introduction",
      listen_card: "À propos de cette carte", listen_rover: "À propos du robot", listen_card_s: "Cette carte", listen_rover_s: "Robot",
      np_label: "Narration", np_play: "Lecture", np_pause: "Pause", np_stop: "Arrêter la narration",
      np_voice: "Voix IA", np_by: "ElevenLabs", np_intro: "Introduction",
      figs_label: "Figures", fig_enlarge: "Agrandir la figure :", fig_play: "Lire l'animation :", fig_close: "Fermer",
      fig_prev: "Figure précédente", fig_next: "Figure suivante",
      months: ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],
      shown: function (a, b) { return a + " sur " + b + " affichées"; }
    }
  };

  /* URL query state: lets a filtered view be bookmarked and shared.
     Read once here because `lang` in the URL wins over the saved preference. */
  var URLQ = (function () {
    var out = {}, s = location.search.replace(/^\?/, "");
    if (!s) return out;
    s.split("&").forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf("="), k = i < 0 ? kv : kv.slice(0, i);
      var v = i < 0 ? "" : kv.slice(i + 1);
      try { out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e) {}
    });
    return out;
  })();

  /* The site's root ("/" on the live site), from this script's own address. The
     page has two addresses, / and /fr/ (its French copy, tools/build.mjs), and
     the language button moves between them without a reload, so no path here may
     count on the page's own folder: at("assets/x.png"). */
  var ROOT = new URL("../../", document.currentScript.src).pathname;
  function at(p) { return /^([a-z]+:|\/|#)/i.test(p) ? p : ROOT + p; }

  var LANG = (function () {
    if (URLQ.lang === "fr" || URLQ.lang === "en") return URLQ.lang;   // links from before /fr/ existed
    if (document.documentElement.lang === "fr") return "fr";          // the page at /fr/
    try { return localStorage.getItem("lang") === "fr" ? "fr" : "en"; } catch (e) { return "en"; }
  })();
  /* the blog is in English only; its links home lead back to the language this tab was reading (site.js) */
  function noteLang() { try { sessionStorage.setItem("lang", LANG); } catch (e) {} }
  noteLang();
  var T = I18N[LANG];

  /* Return a content field, preferring its French variant when LANG === "fr". */
  function tf(obj, field) {
    if (!obj) return "";
    if (LANG === "fr" && obj[field + "_fr"] != null) return obj[field + "_fr"];
    return obj[field];
  }

  /* ----------------------------- tiny helpers ----------------------------- */
  function h(tag, attrs) {
    var e = document.createElement(tag), i, k, v;
    attrs = attrs || {};
    for (k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
      v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.appendChild(markup(v));
      else if (k === "dataset") { for (var dk in v) e.dataset[dk] = v[dk]; }
      else if (k.slice(0, 2) === "on" && typeof v === "function") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  /* `html` is only ever one of this file's icons: each is parsed once, then
     copied, which costs a fraction of parsing it again for every card */
  var PARSED = {};
  function markup(html) {
    var t = PARSED[html];
    if (!t) { t = PARSED[html] = document.createElement("template"); t.innerHTML = html; }
    return document.importNode(t.content, true);
  }
  function append(e, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(e, k); }); return; }
    e.appendChild(kid.nodeType ? kid : document.createTextNode(kid));
  }
  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function empty(el) { while (el && el.firstChild) el.removeChild(el.firstChild); }
  /* Fill `box` with `kids`, unless it already shows exactly that: index.html
     holds the first screen as this file draws it (tools/build.mjs), so nothing
     a visitor is already reading is redrawn. If data.js was edited without a
     build, it differs, and the new content goes in. */
  function plain(el) { return el.innerHTML.replace(/<!--[\s\S]*?-->/g, "").replace(/ (src|href)="[^"]*(?=assets\/)/g, ' $1="').replace(/>\s+</g, "><").trim(); }
  function fill(box, kids) {
    var made = box.cloneNode(false);
    append(made, kids);
    if (plain(made) === plain(box)) return;
    empty(box);
    while (made.firstChild) box.appendChild(made.firstChild);
  }
  /* read at the moment of each animation, so a change of the setting applies at once */
  function reduceMotion() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  /* crawlers and link previews get the finished page at once (every card filled
     in, the plain name), as they get no intro (same test as the intro's, in index.html) */
  var BOT = /bot|crawl|spider|slurp|preview|lighthouse|pagespeed|headless/i.test(navigator.userAgent || "");

  /* lowercase + strip accents, so "compiegne" finds "Compiègne" */
  function norm(s) {
    s = String(s == null ? "" : s).toLowerCase().replace(/\u00a0/g, " ");
    return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s;
  }

  function fmt(d) {
    if (!d) return "";
    if (d === "upcoming") return T.upcoming;
    var p = String(d).split("-");
    return p[1] ? T.months[+p[1] - 1] + " " + p[0] : p[0];
  }
  function key(d) {
    if (d === "upcoming") return 1000000;   // sorts above "present"
    if (d === "present") return 999999;
    if (!d) return 0;
    var p = String(d).split("-");
    return (+p[0]) * 12 + (p[1] ? +p[1] : 6);
  }
  /* Group key for the year heading: "upcoming" gets its own group instead of a year. */
  function startYear(it) {
    if (it.start === "upcoming") return "upcoming";
    return parseInt(String(it.start || "0").split("-")[0], 10);
  }
  function dateRange(it) {
    return it.end === "present" ? T.since(fmt(it.start)) : it.end ? fmt(it.start) + " – " + fmt(it.end) : fmt(it.start);
  }
  /* months since year 0; a bare year sits mid-year, as in key() */
  function monthIdx(d) { var p = String(d).split("-"); return (+p[0]) * 12 + (p[1] ? +p[1] - 1 : 5); }
  /* a featured card's title: the star goes with the last word, so it never sits alone on a line */
  function starred(title) {
    var i = title.lastIndexOf(" ") + 1;
    return [title.slice(0, i), h("span", { class: "tl-last" }, title.slice(i),
      h("span", { class: "tl-star", role: "img", "aria-label": T.hl_star, title: T.hl_star, html: STAR }))];
  }
  /* newest first; for the same start, the one that ends later first */
  function byDateIt(a, b) {
    return (key(b.start) - key(a.start)) || (key(b.end || b.start) - key(a.end || a.start));
  }
  /* `importance` 1..5 from data.js (5 = most important); missing or invalid = 3 */
  function imp(it) { var v = +it.importance; return v >= 1 && v <= 5 ? Math.round(v) : 3; }
  function tierOf(it) { var v = imp(it); return v >= 5 ? "key" : v >= 3 ? "notable" : "other"; }

  /* Stable id per entry for #entry-… deep links. Derived from the English title
     and start date so it survives a language switch; an entry can pin its own
     with `id:` in data.js. Index-aligned with DATA.timeline. */
  var ENTRY_IDS = (function () {
    var seen = {};
    return (DATA.timeline || []).map(function (it) {
      var slug = it.id || norm(it.title).replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 32).replace(/-+$/, "") + "-" + it.start;
      var id = "entry-" + slug, n = 2;
      while (seen[id]) id = "entry-" + slug + "-" + n++;
      seen[id] = true;
      return id;
    });
  })();

  /* category lookup */
  var CATS = {};
  (DATA.categories || []).forEach(function (c) { CATS[c.id] = c; });
  function catColor(id) { return (CATS[id] && CATS[id].color) || "#64748b"; }
  function catLabel(id) { return CATS[id] ? tf(CATS[id], "label") : id; }

  /* kind → inline SVG icon */
  var ICONS = {
    experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/>',
    education:  '<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M7 10.5V15c0 1.2 2.4 2.4 5 2.4s5-1.2 5-2.4v-4.5"/>',
    project:    '<path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/>',
    leadership: '<circle cx="9" cy="8" r="3.1"/><path d="M3.6 19a5.4 5.4 0 0 1 10.8 0"/><path d="M16 6.4a3 3 0 0 1 0 5.5"/><path d="M18.4 19a5 5 0 0 0-3-4.6"/>',
    honor:      '<path d="M7 4h10v3a5 5 0 0 1-10 0V4z"/><path d="M7 5H4v1a3 3 0 0 0 3 3"/><path d="M17 5h3v1a3 3 0 0 1-3 3"/><path d="M12 12v3"/><path d="M9 19h6l-1-3h-4z"/>',
    certification: '<circle cx="12" cy="10" r="5.5"/><path d="M9.7 10l1.7 1.7L15 8.4"/><path d="M8.5 14.5l-1 6 4.5-2 4.5 2-1-6"/>',
    research:   '<path d="M9 3h6"/><path d="M10 3v5.5L5.6 16.5a2 2 0 0 0 1.8 3h9.2a2 2 0 0 0 1.8-3L14 8.5V3"/><path d="M7.6 14.5h8.8"/>',
    fitness:    '<path d="M3.5 9v6M6.5 7v10M17.5 7v10M20.5 9v6M6.5 12h11"/>'
  };
  function icon(kind) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[kind] || ICONS.project) + "</svg>";
  }
  var SOCIAL = {
    github:   '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.300-4.6-1.1-4.6-5a4 4 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7a4 4 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" stroke="currentColor"/></svg>',
    orcid:    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.4 10.6v5.6M8.4 7.8v.01M11.5 7.9h1.6a4.15 4.15 0 0 1 0 8.3h-1.6z"/></svg>',
    mail:     '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    phone:    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5V18a2 2 0 0 1-2.2 2A15 15 0 0 1 4 6.2 2 2 0 0 1 5 4z"/></svg>',
    cv:       '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 16h6"/></svg>',
    arrow:    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    link:     '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7l-1.4 1.4"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0L5 13.3a4 4 0 0 0 5.7 5.7l1.4-1.4"/></svg>',
    doc:      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
    video:    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.2l4.5 2.8-4.5 2.8z"/></svg>',
    pin:      '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    copy:     '<svg class="ico-copy" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/></svg>',
    done:     '<svg class="ico-done" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4"/></svg>'
  };
  /* pick an icon from the destination rather than always showing GitHub's */
  function linkIcon(l) {
    var u = String((l && l.url) || "").toLowerCase();
    if (u.charAt(0) === "#") return SOCIAL.mail;   // in-page jump, e.g. "#contact"
    if (u.indexOf("github.com") !== -1) return SOCIAL.github;
    if (u.indexOf("linkedin.com") !== -1) return SOCIAL.linkedin;
    if (u.indexOf("youtube.com") !== -1 || u.indexOf("youtu.be") !== -1 || u.indexOf("vimeo.com") !== -1) return SOCIAL.video;
    if (u.indexOf("mailto:") === 0) return SOCIAL.mail;
    if (/\.pdf($|[?#])/.test(u) || u.indexOf("doi.org") !== -1 || u.indexOf("arxiv.org") !== -1 ||
        u.indexOf("ieee.org") !== -1 || u.indexOf("researchgate") !== -1) return SOCIAL.doc;
    return SOCIAL.link;
  }
  var CHEVRON = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
  // the narration controls (listen buttons, the player) and the figure viewer
  var GLYPH = {
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.4h3.1L12 5.6v12.8l-4.9-3.8H4z" stroke-linejoin="round"/><path d="M15.6 9.2a3.9 3.9 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8" stroke-linecap="round"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6.5v11M15 6.5v11" stroke-linecap="round" stroke-width="2.7"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.5 6v12l9.5-6z" stroke-linejoin="round" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.5 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5" stroke-linecap="round"/></svg>'
  };

  /* ------------------------------ THEME ----------------------------------- */
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var m = $("#meta-theme-color");
    if (m) m.setAttribute("content", theme === "dark" ? "#0d1220" : "#f5f6f9");
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(saved || (mq && mq.matches ? "dark" : "light"));

    var t = $("#theme-toggle");
    if (t) t.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      switchTheme(next, t);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });

    // follow the OS only while the visitor hasn't made an explicit choice
    if (mq && mq.addEventListener) mq.addEventListener("change", function (e) {
      var explicit = null;
      try { explicit = localStorage.getItem("theme"); } catch (err) {}
      if (!explicit) setTheme(e.matches ? "dark" : "light");
    });
  }
  /* A click on the toggle: the new theme spreads from the button in a circle
     (a view transition, styles.css "Theme switch") while the button's icon
     turns in. Without view transitions, or under reduced motion, the theme
     simply switches. site.js does the same on the blog pages. */
  function switchTheme(next, btn) {
    var d = document.documentElement;
    if (reduceMotion()) { setTheme(next); return; }
    btn.classList.remove("is-turning");
    void btn.offsetWidth;                          // restart the turn on a quick second click
    btn.classList.add("is-turning");
    clearTimeout(btn.turnTimer);
    btn.turnTimer = setTimeout(function () { btn.classList.remove("is-turning"); }, 700);
    if (!document.startViewTransition) { setTheme(next); return; }
    // measure everything first: reading innerWidth after writing the variables
    // would restyle the whole page once more, since every element inherits them
    var b = btn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    var r = Math.ceil(Math.sqrt(Math.pow(Math.max(x, innerWidth - x), 2) + Math.pow(Math.max(y, innerHeight - y), 2)));
    d.style.setProperty("--vt-x", x.toFixed(0) + "px");
    d.style.setProperty("--vt-y", y.toFixed(0) + "px");
    d.style.setProperty("--vt-r", r + "px");
    d.classList.add("vt-theme");
    var vt = document.startViewTransition(function () {
      setTheme(next);
      // cards, buttons and chips would now fade their colours (their hover
      // transitions), restyling hundreds of elements on every frame of the
      // reveal; the circle already shows the change, so end those fades here
      if (document.getAnimations) document.getAnimations().forEach(function (a) { if (a.transitionProperty) a.finish(); });
    });
    function done() { d.classList.remove("vt-theme"); }
    vt.finished.then(done, done);
  }

  /* ------------------------------ LANGUAGE -------------------------------- */
  /* Static UI strings: data-i18n = textContent, -ph = placeholder,
     -aria = aria-label, -title = title. */
  function applyStaticStrings() {
    document.documentElement.setAttribute("lang", LANG);
    var map = { "data-i18n": null, "data-i18n-ph": "placeholder", "data-i18n-aria": "aria-label", "data-i18n-title": "title" };
    Object.keys(map).forEach(function (attr) {
      $$("[" + attr + "]").forEach(function (el) {
        var k = el.getAttribute(attr);
        if (T[k] == null) return;
        if (map[attr]) el.setAttribute(map[attr], T[k]);
        else el.textContent = T[k];
      });
    });
    // the button shows the language you'd switch TO; its name starts with that text
    var label = $("#lang-label"), btn = $("#lang-toggle");
    if (label) label.textContent = LANG === "fr" ? "EN" : "FR";
    if (btn) { btn.href = at(LANG === "fr" ? "?lang=en" : "fr/"); btn.hreflang = LANG === "fr" ? "en" : "fr"; }
    // the blog is in English: the French page says so to browsers too
    $$("a[data-en-only]").forEach(function (a) {
      if (LANG === "fr") a.setAttribute("hreflang", "en"); else a.removeAttribute("hreflang");
    });
    // with very large text a section title is as big as its longest word allows
    $$(".section-head h2, .footer-cta h2").forEach(function (el) {
      el.style.setProperty("--word", Math.max.apply(null, el.textContent.trim().split(/\s+/).map(function (w) { return w.length; })));
    });
    applyMeta();
  }

  /* Tab title, meta description and the canonical address (the one phones share)
     follow the language; syncUrl does the same for the address bar. */
  var META = (function () {
    var d = $('meta[name="description"]');
    return { title: document.title, desc: d ? d.getAttribute("content") : "" };
  })();
  function applyMeta() {
    var p = DATA.profile || {};
    document.title = tf(p, "pageTitle") || META.title;
    var d = $('meta[name="description"]');
    if (d) d.setAttribute("content", tf(p, "pageDescription") || META.desc);
    var canon = $('link[rel="canonical"]'), here = $('link[hreflang="' + LANG + '"]');
    if (canon && here) canon.href = here.href;
  }

  /* Swap language in place (no reload), so scroll position, the current
     filter selection, the view, the sort and the opened cards survive. */
  function setLang(next) {
    if (next === LANG) return;
    if (window.ecsIntroEnd) window.ecsIntroEnd(true);   // the player card is drawn again: no letters over it
    LANG = next;
    T = I18N[LANG];
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    noteLang();

    var saved = readState();
    var levels = {};
    records.forEach(function (r) { if (r.level) levels[r.id] = r.level; });
    stopListen();                 // the narration is in the other language now
    if (fv.el) { if (fv.el.open) fv.el.close(); fv.el.remove(); fv.el = null; }   // rebuilt with the new labels
    hidePeek();
    hideTip();
    closeMenu();
    applyStaticStrings();
    [$("#hero-cta"), $("#hero-stats"), $("#player-card"), $("#footer-links"), $("#filters"), $("#timeline-list"),
     $("#highlights-grid"), $("#map-inner"), $("#skills-grid")].forEach(empty);
    records = [];
    groupEls = [];
    ordered = [];
    recordById = {};
    renderAll();
    writeState(saved);
    Object.keys(levels).forEach(function (id) { setLevel(recordById[id], levels[id]); });
    applyFilters();
    labelListens();
    settleMap();
    placeInk(true);   // the section links changed width with their labels
  }
  function initLang() {
    // the address moves between / and /fr/ without a reload: pin the links written relative to it
    $$('a[href], link[rel*="icon"]').forEach(function (a) { if (a.getAttribute("href").charAt(0) !== "#") a.href = a.href; });
    applyStaticStrings();
    var btn = $("#lang-toggle");
    // the page cross-fades into the other language (a view transition) rather than flashing
    if (btn) btn.addEventListener("click", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;   // a new tab: the other page itself
      ev.preventDefault();
      var next = LANG === "fr" ? "en" : "fr";
      if (document.startViewTransition && !reduceMotion()) document.startViewTransition(function () { setLang(next); });
      else setLang(next);
    });
  }

  /* ------------------------------- HEADER --------------------------------- */
  /* On phones the section links live in a drop-down behind #menu-toggle. */
  function closeMenu() {
    var hd = $(".site-header"), b = $("#menu-toggle");
    if (hd) hd.classList.remove("menu-open");
    if (b) b.setAttribute("aria-expanded", "false");
  }
  function menuOpen() { var hd = $(".site-header"); return !!hd && hd.classList.contains("menu-open"); }
  function initMenu() {
    var b = $("#menu-toggle"), hd = $(".site-header"), nav = $("#site-nav");
    if (!b || !hd || !nav) return;
    b.addEventListener("click", function () {
      var open = !menuOpen();
      hd.classList.toggle("menu-open", open);
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
    });
    nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) closeMenu(); });
    document.addEventListener("click", function (ev) {
      if (menuOpen() && !ev.target.closest("#site-nav") && !ev.target.closest("#menu-toggle")) closeMenu();
    });
  }

  /* ------------------------------- HERO ----------------------------------- */
  /* icon + label link, built as nodes so label text is never parsed as HTML */
  function iconLink(cls, href, ico, label, external) {
    var at1 = String(label).indexOf("@");   // where an e-mail address may wrap (large text, narrow screen)
    var a = h("a", { class: cls, href: at(href), html: ico },
      at1 > 0 ? h("span", {}, label.slice(0, at1), h("wbr"), label.slice(at1)) : h("span", {}, label));
    if (external) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
    return a;
  }

  /* "IEEE … Member no. N · A, B and C Societies", each society a link
     (tools/build.mjs ieeeLine writes the same) */
  function ieeeParts(m) {
    var w = T.ieee, list = m.societies || [], out = [m.grade + w.no + m.number];
    list.forEach(function (s, i) {
      out.push(!i ? " · " + w.before : i === list.length - 1 ? w.and : ", ",
        h("a", { href: s.url, target: "_blank", rel: "noopener" }, s.name));
    });
    return list.length ? out.concat(w.after) : out;
  }
  /* the short form, on paper and in the terminal: "IEEE member no. N (RAS, CSS)" */
  function ieeeShort(m) {
    var a = (m.societies || []).map(function (s) { return s.abbr; }).join(", ");
    return T.ieee_no(m.number) + (a ? " (" + a + ")" : "");
  }

  var firstHero = true;   // the first render, not a language switch
  function renderHero() {
    var p = DATA.profile || {};
    $("#hero-role").textContent = tf(p, "role") || "";
    setName($("#hero-name"), p.name || "");
    $("#hero-tagline").textContent = tf(p, "tagline") || "";
    $("#hero-summary").textContent = tf(p, "summary") || "";

    // where they're based (skipped entirely when profile.location is empty)
    var locEl = $("#hero-loc"), loc = tf(p, "location");
    empty(locEl);
    locEl.hidden = !loc;
    if (loc) { locEl.innerHTML = SOCIAL.pin; locEl.appendChild(h("span", {}, loc)); }

    // calls to action: get in touch first, the timeline second
    var cta = [];
    if (p.email)    cta.push(iconLink("btn btn-primary", "mailto:" + p.email, SOCIAL.mail, T.email_me));
    if (p.linkedin) cta.push(iconLink("btn btn-ghost", p.linkedin, SOCIAL.linkedin, "LinkedIn", true));
    if (p.github)   cta.push(iconLink("btn btn-ghost", p.github, SOCIAL.github, "GitHub", true));
    if (p.cv)       cta.push(iconLink("btn btn-ghost", p.cv, SOCIAL.cv, T.cv, true));
    // the introduction, read aloud (the narration, initNarration)
    var intro = listenButton("section-intro", T.np_intro, T.listen_intro, "btn btn-ghost listen-text", T.listen);
    if (intro) cta.push(intro);
    cta.push(h("a", { class: "hero-explore", href: "#timeline" },
      T.explore, h("span", { class: "hero-explore-ico", html: SOCIAL.arrow })));
    fill($("#hero-cta"), cta);

    // key figures
    fill($("#hero-stats"), (p.stats || []).map(function (s) {
      return h("li", {}, h("span", { class: "stat-value" }, tf(s, "value")), " ", h("span", { class: "stat-label" }, tf(s, "label")));
    }));
    if (firstHero) { firstHero = false; initFlap(); }

    // footer
    var fl = $("#footer-links");
    empty(fl);
    if (p.email)    fl.appendChild(h("span", { class: "mail-pair" },
                      iconLink("btn btn-ghost", "mailto:" + p.email, SOCIAL.mail, p.email), copyButton(p.email)));
    if (p.linkedin) fl.appendChild(iconLink("btn btn-ghost", p.linkedin, SOCIAL.linkedin, "LinkedIn", true));
    if (p.github)   fl.appendChild(iconLink("btn btn-ghost", p.github, SOCIAL.github, "GitHub", true));
    if (p.orcid)    fl.appendChild(iconLink("btn btn-ghost", p.orcid, SOCIAL.orcid, "ORCID", true));
    if (p.phone)    fl.appendChild(iconLink("btn btn-ghost", "tel:" + p.phone.replace(/\s+/g, ""), SOCIAL.phone, p.phone));
    if (p.cv)       fl.appendChild(iconLink("btn btn-ghost", p.cv, SOCIAL.cv, T.cv, true));
    if (p.ieee)     fl.appendChild(h("p", { class: "footer-id" }, ieeeParts(p.ieee)));

    var now = new Date();
    function pad2(n) { return (n < 10 ? "0" : "") + n; }
    var updated = String(p.updated || now.getFullYear() + "-" + pad2(now.getMonth() + 1) + "-" + pad2(now.getDate())).split("-");
    if (LANG === "fr") updated.reverse();   // 24/12/2026
    $("#footer-copy").textContent = "© " + now.getFullYear() + " " + (p.name || "");
    $("#footer-built").textContent = T.footer_built;
    $("#footer-date").textContent = updated.join("/");
  }

  /* The name turns over like a split-flap departure board, letter by letter,
     left to right; it is always the right letter that turns, so the name can be
     read all along. Once per page load
     (as the intro hands over, if it plays), and again, quicker, when a mouse
     comes onto it. Assistive tech reads the real name from an sr-only copy
     (the letters are aria-hidden), and Roboto Mono gives every glyph the
     same width, so nothing on the line moves while they flip. Not under
     reduced motion, nor for crawlers. styles.css .flap-ch. */
  function setName(el, name) {
    if (BOT) { el.textContent = name; return; }   // one copy: a crawler reads both
    empty(el);
    el.appendChild(h("span", { class: "sr-only" }, name));
    var vis = h("span", { class: "flap", "aria-hidden": "true" });
    name.split(" ").forEach(function (word, i) {
      if (i) vis.appendChild(document.createTextNode(" "));
      vis.appendChild(h("span", { class: "flap-word" }, word.split("").map(function (ch) {
        return h("span", { class: "flap-ch", "data-ch": ch }, ch);
      })));
    });
    el.appendChild(vis);
  }
  var flapping = false, flappedAt = 0;
  function flapName(quick) {
    var el = $("#hero-name");
    if (!el || flapping || reduceMotion() || BOT || !el.animate) return;
    var turns = Array.prototype.map.call(el.querySelectorAll(".flap-ch"), function (c, i) {
      return c.animate([{ transform: "perspective(300px) rotateX(-85deg)", opacity: .35 }, { transform: "none", opacity: 1 }],
        { duration: quick ? 170 : 230, delay: i * (quick ? 18 : 32), easing: "cubic-bezier(.2, .7, .3, 1)" }).finished;
    });
    function over() { flapping = false; flappedAt = Date.now(); }
    flapping = true;
    Promise.all(turns).then(over, over);
  }
  function initFlap() {
    var cl = document.documentElement.classList;
    if (cl.contains("splash-on") && !cl.contains("splash-out")) {
      document.addEventListener("ecs:intro-end", function (ev) {
        setTimeout(function () { flapName(false); }, ev.detail && ev.detail.flying ? 260 : 60);
      }, { once: true });
    } else {
      setTimeout(function () { flapName(false); }, 150);
    }
    var el = $("#hero-name");
    if (el) el.addEventListener("pointerenter", function (ev) {
      if (ev.pointerType === "mouse" && Date.now() - flappedAt > 900) flapName(true);
    });
  }

  /* Beside the footer's e-mail address: copy it in one click. The icon turns
     into a tick and "Copied" floats up for a moment; the status region
     tells assistive tech. Falls back to a hidden textarea where the
     Clipboard API isn't available (e.g. plain http). */
  function copyButton(text) {
    var b = h("button", { class: "btn btn-ghost copy-btn", type: "button", "aria-label": T.copy_email, title: T.copy_email,
                          "data-done": T.copied, html: SOCIAL.copy + SOCIAL.done });
    function ok() {
      b.classList.add("is-done");
      var st = $("#copy-status");
      if (st) { st.textContent = ""; setTimeout(function () { st.textContent = T.copied_long; }, 30); }
      clearTimeout(b.doneTimer);
      b.doneTimer = setTimeout(function () { b.classList.remove("is-done"); }, 1800);
    }
    function fallback() {
      var ta = h("textarea", { readonly: "", "aria-hidden": "true", style: "position:fixed;top:0;left:-9999px;opacity:0" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { if (document.execCommand("copy")) ok(); } catch (e) {}
      document.body.removeChild(ta);
      b.focus();
    }
    b.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
      else fallback();
    });
    return b;
  }

  /* ----------------------------- PLAYER CARD ------------------------------ */
  /* The hero's "player card", after FIFA Ultimate Team cards, NBA 2K ratings
     and GTA V stat bars: photo, name, position, and one row per `skills` group
     that has a `rating` (0 to 99) in data.js. OVR is the rounded average.
     Assistive tech reads each row as "Programming: 84 out of 99"; the
     abbreviations, numbers and segmented bars are the visual layer. */
  var cardPhoto = null;      // kept across language switches, so it never reloads or flashes
  var cardDealt = false;     // the card makes its entrance once, on the page load
  var CARD_SEGS = 10;        // bar segments; each one is 10 points
  function ratingOf(g) {
    if (!g || g.rating == null || g.rating === "") return null;
    var v = +g.rating;
    return isFinite(v) ? Math.max(0, Math.min(99, Math.round(v))) : null;
  }
  function cardBar(v) {
    var segs = [];
    for (var k = 0; k < CARD_SEGS; k++) {
      var f = Math.max(0, Math.min(1, v / (100 / CARD_SEGS) - k));
      segs.push(h("span", { class: "pa-seg" + (f > 0 ? " is-on" : "") },
        f > 0 ? h("i", { style: "--f:" + f.toFixed(2) + ";--k:" + k }) : null));
    }
    return h("span", { class: "pa-bar", "aria-hidden": "true" }, segs);
  }
  function renderCard() {
    var card = $("#player-card");
    if (!card) return;
    var made = [], p = DATA.profile || {};
    var rated = (DATA.skills || []).filter(function (g) { return ratingOf(g) !== null; });
    card.hidden = !rated.length && !p.photo;
    if (card.hidden) return;

    // photo: a real <img>; the capital initials only appear if it fails to load
    var initials = h("span", { class: "pcard-initials", "aria-hidden": "true" }, String(p.initials || "").toUpperCase());
    var photo = h("div", { class: "pcard-photo" });
    if (p.photo && !cardPhoto) {
      cardPhoto = document.createElement("img");
      cardPhoto.className = "pcard-img";
      cardPhoto.width = 160;
      cardPhoto.height = 160;
      cardPhoto.decoding = "async";
      cardPhoto.src = at(p.photoCard || p.photo);
    }
    if (cardPhoto) { cardPhoto.alt = T.card_photo_alt(p.name || ""); photo.appendChild(cardPhoto); }
    initials.hidden = !!(cardPhoto && !cardPhoto.hidden);
    photo.appendChild(initials);

    var top = h("div", { class: "pcard-top" });
    if (rated.length) {
      var ovr = Math.round(rated.reduce(function (a, g) { return a + ratingOf(g); }, 0) / rated.length);
      top.appendChild(h("p", { class: "pcard-ovr" },
        h("span", { class: "pcard-ovr-num", "aria-hidden": "true" }, String(ovr)),
        h("span", { class: "pcard-ovr-lbl", "aria-hidden": "true" }, T.card_ovr),
        h("span", { class: "sr-only" }, T.card_overall(ovr))));
    }
    top.appendChild(h("div", { class: "pcard-id" },
      h("p", { class: "pcard-name" }, p.name || ""),
      tf(p, "position") ? h("p", { class: "pcard-pos" }, tf(p, "position")) : null));
    top.appendChild(photo);
    made.push(top);

    if (rated.length) {
      made.push(h("ul", { class: "pcard-attrs", "aria-label": T.card_attrs_label }, rated.map(function (g, i) {
        var v = ratingOf(g), name = tf(g, "group");
        return h("li", { class: "pcard-attr", style: "--i:" + i },
          h("span", { class: "pa-abbr", "aria-hidden": "true" }, tf(g, "abbr") || ""),
          h("span", { class: "pa-name", "aria-hidden": "true" }, name),
          h("span", { class: "pa-val", "aria-hidden": "true" }, String(v)),
          h("span", { class: "sr-only" }, T.card_attr(name, v)),
          cardBar(v));
      })));
      made.push(h("figcaption", { class: "pcard-note" }, T.card_note));
    }
    // the light on the card (shade and glare for the tilt, the reveal's sweep):
    // decorative layers above the content, in the card's clipped shape
    ["shade", "glare", "sweep"].forEach(function (n) { made.push(h("span", { class: "pcard-" + n, "aria-hidden": "true" })); });
    fill(card, made);
    cardPhoto = card.querySelector(".pcard-img");   // the one in the page, whoever drew it
    if (cardPhoto && !cardPhoto.onerror) {
      cardPhoto.onerror = function () {
        cardPhoto.hidden = true;
        var ini = $("#player-card .pcard-initials");
        if (ini) ini.hidden = false;
      };
      if (cardPhoto.complete && !cardPhoto.naturalWidth && cardPhoto.src) cardPhoto.onerror();   // it failed before this file came
    }

    // the entrance (styles.css, html.deal) belongs to the page load, not to a language switch
    var d = document.documentElement;
    if (cardDealt) { d.classList.remove("deal", "deal-late"); return; }
    cardDealt = true;
    function dealt() { d.classList.remove("deal", "deal-late"); }   // over: the tilt may start
    if (card.getAnimations) Promise.all(card.getAnimations({ subtree: true }).map(function (an) { return an.finished; })).then(dealt, dealt);
    else dealt();
  }

  /* The card in the hand: with a mouse over it, it tilts toward the pointer and
     the light moves with it. One rAF-throttled update of four CSS variables per
     frame; only the card's transform and its light layers repaint. Not on
     touch screens, not under reduced motion, not during the reveal. Set up
     once: the card element survives re-renders. */
  function initCardTilt() {
    var card = $("#player-card");
    if (!card || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var box = null, x = 0.5, y = 0.5, raf = 0;
    function canTilt(ev) { return ev.pointerType === "mouse" && !reduceMotion() && !document.documentElement.classList.contains("deal"); }
    function start() { box = card.getBoundingClientRect(); card.classList.add("is-tilting"); }
    function paint() {
      raf = 0;
      if (!box) return;
      card.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 13).toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    }
    card.addEventListener("pointerenter", function (ev) { if (canTilt(ev)) start(); });
    card.addEventListener("pointermove", function (ev) {
      if (!box) { if (!canTilt(ev)) return; start(); }   // e.g. the reveal ended under the pointer
      x = Math.max(0, Math.min(1, (ev.clientX - box.left) / box.width));
      y = Math.max(0, Math.min(1, (ev.clientY - box.top) / box.height));
      if (!raf) raf = requestAnimationFrame(paint);
    });
    card.addEventListener("pointerleave", function () {
      box = null;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      card.classList.remove("is-tilting");   // back to flat on the slow settle in styles.css
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
    window.addEventListener("scroll", function () { if (box) box = card.getBoundingClientRect(); }, { passive: true });
  }

  /* ------------------------------ FILTERS --------------------------------- */
  /* how many timeline entries each category holds, shown on the chip */
  var CAT_COUNTS = (function () {
    var n = {};
    (DATA.timeline || []).forEach(function (it) {
      (it.categories || []).forEach(function (id) { n[id] = (n[id] || 0) + 1; });
    });
    return n;
  })();

  function renderFilters() {
    var box = $("#filters");
    (DATA.categories || []).forEach(function (c) {
      box.appendChild(h("button", {
        class: "chip", type: "button", "aria-pressed": "true",
        dataset: { cat: c.id }, style: "--cat:" + c.color,
        onclick: function (ev) {
          var chip = this, isolate = ev.metaKey || ev.ctrlKey;
          animateLayout(function () {
            // plain click toggles; ⌘/Ctrl-click isolates this one category
            if (isolate) {
              $$("#filters .chip").forEach(function (ch) {
                ch.setAttribute("aria-pressed", ch.dataset.cat === chip.dataset.cat ? "true" : "false");
              });
            } else {
              chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
            }
            applyFilters();
          });
        }
      },
        h("span", { class: "dot" }),
        h("span", { class: "label" }, tf(c, "label")),
        h("span", { class: "count" }, String(CAT_COUNTS[c.id] || 0))));
    });
  }
  function setPanel(open) {
    var p = $("#filters-panel"), b = $("#filters-toggle");
    if (!p || !b) return;
    p.hidden = !open;
    b.setAttribute("aria-expanded", open ? "true" : "false");
    syncJumpOffset();
  }
  /* the number on the Filters button: categories switched off + quick filters on */
  function updateFilterCount() {
    var b = $("#filters-count");
    if (!b) return;
    var n = $$("#filters .chip").filter(function (c) { return c.getAttribute("aria-pressed") !== "true"; }).length +
            (pressed("#only-featured") ? 1 : 0) + (pressed("#only-present") ? 1 : 0);
    empty(b);
    b.hidden = !n;
    if (n) { append(b, String(n)); b.appendChild(h("span", { class: "sr-only" }, " " + T.filters_active)); }
  }

  /* ------------------------------ TIMELINE -------------------------------- */
  /* records is the hub: one per entry (in date order, newest first), holding
     its card element, its level of detail, its map mark and its search text.
     `ordered` is the same records in the order currently shown. */
  var records = [];
  var groupEls = [];    // { section, items:[el,...], body, pill }
  var ordered = [];
  var recordById = {};  // entry id → record
  var VIEW = "grid";    // "grid" | "list"
  var SORT = "importance";   // "importance" | "date"
  /* The default view shows only the "Key work" tier (importance 5); the
     other two wait behind one "Show more" button under it, so a first read
     is about ten entries. Any filter, search, skill or the date order shows
     everything that matches. */
  var FOLD = true;
  var PREVIEW_BULLETS = 2;   // bullets shown in the preview; the rest only when opened
  var PEEK_DELAY = 320;      // ms of hovering before the preview appears

  function searchText(it) {
    var parts = [tf(it, "title"), tf(it, "org"), tf(it, "location"), tf(it, "result"), tf(it, "summary")]
      .concat(tf(it, "highlights") || []).concat(tf(it, "tags") || []).concat(it.tags || [])
      .concat((it.categories || []).map(catLabel));
    return norm(parts.join(" "));
  }

  /* Three levels per card: 0 compact (dates, title, organisation, result), 1 preview
     (summary, tags, the first bullets), 2 full (everything). The preview also
     shows, laid over the cards below, while a mouse rests on a compact card
     or the keyboard focuses its "Details" button (see initPeek). */
  function buildCard(it, rec) {
    // its place in the list; tabindex lets a jump from a highlight tile or the
    // map move keyboard focus here. What's in it is built when it first shows
    // (dressCard), so the folded entries cost next to nothing until then
    rec.el = h("li", { class: "tl-item lvl-0" + (hasCover(it) ? " has-cover" + (tierOf(it) === "key" ? "" : " is-small") : ""), id: rec.id, tabindex: "-1", style: "--cat:" + catColor((it.categories || [])[0]) });
    if (BOT) { dressCard(rec); fillDetails(rec); }   // crawlers get every entry's full text at once
    return rec.el;
  }
  /* The band on top of a card (lower outside Key work): the logo(s) of its
     organisation and a picture of the work (data.js `cover`). The text under it
     says the same, so it is hidden from assistive tech. styles.css "Covers"
     says where it shows. */
  function hasCover(it) { return !!(it.cover || (tierOf(it) === "key" && it.logo)); }
  function coverImg(src) {
    var img = h("img", { src: at(src), alt: "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", function () { img.remove(); });
    return img;
  }
  function logoPlate(it) {
    return it.logo ? h("span", { class: "logo-plate", "aria-hidden": "true" }, [].concat(it.logo).map(coverImg)) : null;
  }
  function buildCover(it) {
    if (!hasCover(it)) return null;
    return h("div", { class: "tl-cover" + (/\.svg$/.test(it.cover || "") ? " is-drawing" : ""), "aria-hidden": "true" },
      it.cover ? coverImg(it.cover) : null, logoPlate(it));
  }
  function dressCard(rec) {
    if (rec.toggle) return;
    var it = rec.it;
    var ongoing = it.end === "present";

    var loc = tf(it, "location");
    var summary = tf(it, "summary");
    var highlights = tf(it, "highlights") || [];
    var tags = tf(it, "tags") || [];
    var detailsId = rec.id + "-details";

    // the small icon (kind of entry, tinted with its first category's colour)
    // carries the category at a glance on compact cards; the spine's round
    // marker takes over in the date-ordered list
    var head = h("div", { class: "tl-head" }, buildCover(it),
      h("span", { class: "tl-date" }, h("span", { class: "tl-kind", html: icon(it.kind) }),
        dateRange(it), ongoing ? h("span", { class: "tl-now" }, T.now) : null),
      h("div", { class: "tl-main" },
        h("h4", { class: "tl-title" }, it.featured ? starred(tf(it, "title")) : tf(it, "title")),
        h("div", { class: "tl-org" },
          tf(it, "org") || "",
          loc ? [h("span", { class: "sep" }, " · "), h("span", { class: "tl-loc" }, loc)] : null),
        tf(it, "result") ? h("p", { class: "tl-key" }, tf(it, "result")) : null));

    rec.toggle = h("button", { class: "tl-more", type: "button", "aria-expanded": "false", "aria-controls": detailsId },
      h("span", { class: "tl-more-label" }, T.more), h("span", { class: "tl-more-ico", html: CHEVRON }));
    rec.listen = listenButton(rec.id, tf(it, "title"), T.listen_entry(tf(it, "title")), "tl-listen");
    rec.details = h("div", { class: "tl-details", id: detailsId });   // empty until needed: fillDetails

    rec.compactText = norm([tf(it, "title"), tf(it, "org"), loc, tf(it, "result")].join(" "));
    rec.detailText = norm([summary].concat(highlights, tags, (it.categories || []).map(catLabel),
      (it.links || []).map(function (l) { return tf(l, "label"); })).join(" "));

    var card = h("div", { class: "tl-card" + (rec.listen ? " has-listen" : "") }, head, rec.listen, rec.toggle, rec.details);
    append(rec.el, [h("div", { class: "tl-marker", html: icon(it.kind) }), card]);
  }
  /* What a card holds beyond its head, built the first time it's opened,
     previewed or printed: a visitor opens a few of the 48 cards, and each has
     dozens of elements in here */
  function fillDetails(rec) {
    if (rec.details.firstChild) return;
    var it = rec.it, summary = tf(it, "summary"), highlights = tf(it, "highlights") || [], tags = tf(it, "tags") || [];
    var bullets = highlights.length
      ? h("ul", { class: "tl-highlights" }, highlights.map(function (x, i) {
          return h("li", { class: i >= PREVIEW_BULLETS ? "tl-x" : null }, x);
        }))
      : null;
    var im = null;
    if (it.image) {
      im = h("img", { class: "tl-img tl-x", src: at(it.image), alt: tf(it, "title") || "", loading: "lazy" });
      im.addEventListener("error", function () { im.remove(); }); // missing image → just hide it
    }
    /* the organisation's logo(s), on white tiles at the top of the opened card
       (the organisation is already named in the head, so they're decorative) */
    var logos = [].concat(it.logo || []);
    var logoBand = logos.length
      ? h("div", { class: "tl-logos tl-x", "aria-hidden": "true" }, logos.map(function (src) {
          var tile = h("span", { class: "tl-logo" });
          var img = h("img", { src: at(src), alt: "", loading: "lazy", decoding: "async" });
          img.addEventListener("error", function () { tile.remove(); });
          tile.appendChild(img);
          return tile;
        }))
      : null;
    // figures: thumbnails that open full size in the figure viewer (openFigure);
    // an animation shows its still here, with a play badge, and plays there
    var figs = (it.figures || []).filter(function (f) { return f && f.src; });
    var figList = figs.length
      ? h("ul", { class: "tl-figs tl-x", "aria-label": T.figs_label }, figs.map(function (f, i) {
          var cap = tf(f, "caption") || "";
          var img = h("img", { src: at(f.src), alt: tf(f, "alt") || cap, loading: "lazy", decoding: "async" });
          var li = h("li", { class: "tl-fig" },
            h("button", { class: "tl-fig-btn" + (f.video ? " is-video" : ""), type: "button", "data-fig": String(i) },
              h("span", { class: "sr-only" }, (f.video ? T.fig_play : T.fig_enlarge) + " "), img,
              h("span", { class: "tl-fig-zoom", html: f.video ? GLYPH.play : GLYPH.zoom })),
            cap ? h("span", { class: "tl-fig-cap", "aria-hidden": "true" }, cap) : null);
          img.addEventListener("error", function () { li.remove(); });
          return li;
        }))
      : null;
    var cats = (it.categories || []).length
      ? h("div", { class: "tl-cats tl-x" }, it.categories.map(function (cid) {
          return h("span", { class: "tl-cat", style: "--c:" + catColor(cid) }, h("span", { class: "d" }), catLabel(cid));
        }))
      : null;
    var links = (it.links || []).length
      ? h("div", { class: "tl-links tl-x" }, it.links.map(function (l) {
          // "#…" links jump within the page and "mailto:" opens the mail app, so both stay in this tab
          var a = iconLink("tl-link", l.url, linkIcon(l), tf(l, "label") || l.url, !/^(#|mailto:)/.test(String(l.url)));
          if (l.rel) a.setAttribute("rel", l.rel);
          return a;
        }))
      : null;
    rec.full = h("button", { class: "tl-full", type: "button" }, T.full);
    append(rec.details, [
      logoBand,
      summary ? h("p", { class: "tl-summary" }, summary) : null,
      bullets,
      figList,
      tags.length ? h("div", { class: "tl-tags" }, tags.map(function (t) { return h("span", { class: "tl-tag" }, t); })) : null,
      im, cats, links, rec.full]);
  }

  function setLevel(r, level) {
    if (!r || !r.el) return;
    dressCard(r);
    if (r.anim) { r.anim.cancel(); r.anim = null; r.details.style.overflow = ""; }   // e.g. Expand all during a card's close
    r.closing = false;
    level = Math.max(0, Math.min(2, level | 0));
    if (level > 0) fillDetails(r);
    r.level = level;
    r.el.classList.remove("lvl-0", "lvl-1", "lvl-2");
    r.el.classList.add("lvl-" + level);
    r.toggle.setAttribute("aria-expanded", level > 0 ? "true" : "false");
    r.toggle.querySelector(".tl-more-label").textContent = level > 0 ? T.less : T.more;
    if (level > 0 && peekRec === r) hidePeek();
  }
  /* "Details" / a click on the card head: mouse and keyboard go straight to full
     details; a touch tap opens the preview first, with "Full details" inside. */
  function toggleCard(r, touch) {
    hidePeek();
    var closing = r.level > 0 && !r.closing;   // a card already folding away counts as closed
    // closed by hand: no preview popping back up under a pointer that hasn't moved off it
    if (closing) peekDismissed = r;
    morphLevel(r, closing ? 0 : (touch ? 1 : 2));
    updateExpandAll();
  }
  /* setLevel, animated, for one card a visitor opens or closes (bulk changes
     such as Expand all stay instant). Opening, the details unfold from the
     card's edge: hinged at the top, tipped back in 3D, while their height
     grows so the cards below slide rather than jump. Closing folds them away,
     faster, and only then drops the level. Preview → full grows smoothly.
     Reduced motion keeps the change as a short fade. */
  function morphLevel(r, level) {
    var el = r.details, cur = null;
    if (r.anim) {   // interrupted mid-way: carry on from where it had got to
      var cs = window.getComputedStyle(el);
      cur = { h: parseFloat(cs.height) || 0, o: parseFloat(cs.opacity), m: cs.marginTop };
      r.anim.cancel();
      r.anim = null;
      el.style.overflow = "";
    }
    r.closing = false;
    if (!el.animate || r.el.hidden) { setLevel(r, level); return; }
    var reduce = reduceMotion();
    var from = cur ? cur.h : (r.level > 0 ? el.offsetHeight : 0);
    /* finish/cancel events arrive asynchronously: an animation only tidies up
       if it is still the card's current one, never after its successor */
    function track(anim, done) {
      r.anim = anim;
      function end(finished) {
        if (r.anim !== anim) return;
        el.style.overflow = ""; r.anim = null; r.closing = false;
        if (finished && done) done();
      }
      anim.onfinish = function () { end(true); };
      anim.oncancel = function () { end(false); };
    }
    if (level === 0) {
      if (!from || !r.level) { setLevel(r, 0); return; }
      var m0 = cur ? cur.m : window.getComputedStyle(el).marginTop, o0 = cur ? cur.o : 1;
      el.style.overflow = "hidden";
      r.closing = true;
      r.toggle.setAttribute("aria-expanded", "false");          // the control answers at once
      r.toggle.querySelector(".tl-more-label").textContent = T.more;
      track(el.animate(reduce
        ? [{ opacity: o0 }, { opacity: 0 }]
        : [{ height: from + "px", marginTop: m0, opacity: o0, transform: "none" },
           { height: "0px", marginTop: "0px", opacity: 0, transform: "perspective(900px) rotateX(-14deg)" }],
        { duration: reduce ? 120 : 240, easing: "cubic-bezier(.4, 0, 1, 1)" }),
        function () { setLevel(r, 0); updateExpandAll(); });
      return;
    }
    setLevel(r, level);
    var to = el.offsetHeight;
    if (to === from && !cur) return;
    var m1 = window.getComputedStyle(el).marginTop;
    el.style.overflow = "hidden";
    var frames = from === 0
      ? (reduce
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ height: "0px", marginTop: "0px", opacity: 0, transform: "perspective(900px) rotateX(-18deg)" },
             { height: to + "px", marginTop: m1, opacity: 1, transform: "none" }])
      : [{ height: from + "px", marginTop: cur ? cur.m : m1, opacity: cur ? cur.o : 1 },
         { height: to + "px", marginTop: m1, opacity: 1 }];
    track(el.animate(frames, { duration: reduce ? 150 : (from === 0 ? 440 : 300), easing: "cubic-bezier(.16, 1, .3, 1)" }));
  }
  /* "Expand all" acts on the cards currently visible, and flips to "Collapse all"
     once they're all fully open. */
  function updateExpandAll() {
    var b = $("#expand-all");
    if (!b) return;
    var vis = records.filter(function (r) { return !r.el.hidden; });
    var allOpen = vis.length > 0 && vis.every(function (r) { return r.level === 2; });
    b.hidden = !vis.length;
    b.dataset.mode = allOpen ? "collapse" : "expand";
    b.textContent = allOpen ? T.collapse_all : T.expand_all;
  }

  function renderTimeline() {
    var list = (DATA.timeline || []).map(function (it, idx) { return { it: it, idx: idx }; });
    list.sort(function (a, b) { return byDateIt(a.it, b.it); });
    list.forEach(function (o) {
      var it = o.it;
      var rec = {
        it: it, id: ENTRY_IDS[o.idx], el: null,
        cats: it.categories || [], featured: !!it.featured, present: it.end === "present",
        text: searchText(it),        // current language: what the search box matches
        textAll: FULLTEXT[o.idx],    // both languages: what skill links match
        details: null, toggle: null, full: null, level: 0,
        compactText: "", detailText: "",
        mark: null                   // its bar on the career map
      };
      buildCard(it, rec);
      records.push(rec);
      recordById[rec.id] = rec;
    });
    arrangeTimeline();
    setView(VIEW);
  }

  /* Order and group the cards for the current SORT: by date in year groups
     (with the spine in list view), or by importance in three tiers. Cards are
     moved, not rebuilt, so their open state and listeners survive. */
  function sortRecords() {
    var list = records.slice();
    list.sort(SORT === "date"
      ? function (a, b) { return byDateIt(a.it, b.it); }
      : function (a, b) { return (imp(b.it) - imp(a.it)) || byDateIt(a.it, b.it); });
    return list;
  }
  function arrangeTimeline() {
    var list = $("#timeline-list");
    if (!list) return;
    hidePeek();
    empty(list);
    groupEls = [];
    ordered = sortRecords();
    var cur = null, g = null;
    ordered.forEach(function (r) {
      var gk = SORT === "date" ? startYear(r.it) : tierOf(r.it);
      if (gk !== cur) {
        cur = gk;
        // each group: an h3 (year or tier, under the section's h2) over a
        // list of cards whose titles are h4s
        var label, pill = null;
        if (SORT === "date") {
          pill = h("span", { class: gk === "upcoming" ? "pill upcoming" : "pill" }, gk === "upcoming" ? T.upcoming : String(gk));
          label = h("h3", { class: "tl-year" }, pill);
        } else {
          label = h("h3", { class: "tl-tier" }, T.tiers[gk]);
        }
        // role="list" because Safari drops list semantics from unstyled lists
        var body = h("ul", { class: "tl-items", role: "list" });
        // the fold sits under the key work and shows (or hides) the tiers after it
        var fold = SORT !== "date" && gk === "key" ? buildFold() : null;
        g = { key: String(gk), section: h("div", { class: "tl-group", "data-group": String(gk),
                id: SORT !== "date" ? "tl-tier-" + gk : null }, label, body, fold),
              items: [], body: body, pill: pill, fold: fold };
        groupEls.push(g);
        list.appendChild(g.section);
      }
      g.items.push(r.el);
      g.body.appendChild(r.el);
      // mark the year pill "ongoing" if this group has a present item
      if (g.pill && r.present) g.pill.classList.add("ongoing");
    });
    list.classList.toggle("by-date", SORT === "date");
    list.classList.toggle("by-importance", SORT !== "date");
    // the fold's button controls the tiers it hides
    var fb = list.querySelector(".tl-fold-btn");
    if (fb) fb.setAttribute("aria-controls", groupEls.filter(function (g) { return !g.fold; })
      .map(function (g) { return g.section.id; }).join(" "));
  }
  function folds(r) { return tierOf(r.it) !== "key"; }   // what the fold hides
  /* The fold under the key work: one button, and a hint at what's behind it
     (the hidden entries' most common categories). */
  function buildFold() {
    var counts = {};
    records.forEach(function (r) {
      if (!folds(r)) return;
      (r.it.categories || []).forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
    });
    var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 3).map(catLabel);
    var btn = h("button", { class: "tl-fold-btn", type: "button", "aria-expanded": "false" },
      h("span", { class: "tl-fold-label" }), h("span", { class: "tl-more-ico", html: CHEVRON }));
    btn.addEventListener("click", function () { setFold(!FOLD); });
    return h("div", { class: "tl-fold" }, btn, top.length ? h("p", { class: "tl-fold-hint" }, top.join(" · ")) : null);
  }
  function setFold(fold) {
    animateLayout(function () { FOLD = fold; applyFilters(); });   // unfolding deals the new cards in
    if (!fold) return;
    // folding from further down: bring the button back into view
    var f = $("#timeline-list .tl-fold");
    if (f && f.getBoundingClientRect().top < jumpOffset()) scrollToEl(f);
  }

  /* A filter, the sort, the fold or clearing the search changes which cards
     show and in what order. animateLayout(change) runs the change and
     animates it, so the eye can follow what happened (FLIP: measure, change,
     measure, animate the difference):
     - cards that stay glide from where they were to where they land, and so
       do the group headings and the fold;
     - cards that appear are dealt in one after another;
     - cards that go fade out where they stood (a short-lived, inert copy,
       since the real card is gone at once).
     Only what's on screen (or about to be) moves, at most FLIP_MAX things;
     everything else just takes its place. Measuring includes any move still
     in flight, so a quick second change carries on from where the first had
     got to. The cards themselves (li) move, never their .tl-card, which the
     scroll-linked rise owns. Reduced motion: nothing moves; appearing cards
     fade in. */
  var flips = [], FLIP_MAX = 40;
  function onScreen(b, vh) { return b.width > 0 && b.bottom > -60 && b.top < vh + 60; }
  function movers() {
    return records.filter(function (r) { return !r.el.hidden; }).map(function (r) { return r.el; })
      .concat($$("#timeline-list .tl-tier, #timeline-list .tl-year, #timeline-list .tl-fold:not([hidden])"));
  }
  /* an instant change (typing, a new view, a jump to an entry) first ends any
     move still in flight, so nothing glides toward a place that's gone */
  function stopFlips() { flips.slice().forEach(function (a) { a.cancel(); }); }
  function track(a, after) {
    flips.push(a);
    a.onfinish = a.oncancel = function () {
      var i = flips.indexOf(a);
      if (i !== -1) flips.splice(i, 1);
      if (after) after();
    };
    return a;
  }
  function animateLayout(change) {
    var list = $("#timeline-list");
    hidePeek();
    if (!list || !list.animate) { change(); return; }
    var reduce = reduceMotion(), vh = window.innerHeight, before = new Map();
    movers().forEach(function (el) { var b = el.getBoundingClientRect(); if (onScreen(b, vh)) before.set(el, b); });
    stopFlips();   // after measuring: moves in flight carry on from where they had got to
    change();
    var n = 0, dealt = 0, lb = list.getBoundingClientRect();
    // where everything is now (a heading whose group was filtered out counts
    // as gone), top to bottom, so arrivals are dealt in reading order
    var now = movers().map(function (el) { return { el: el, b: el.getBoundingClientRect() }; })
      .filter(function (o) { return o.b.width > 0; })
      .sort(function (p, q) { return (p.b.top - q.b.top) || (p.b.left - q.b.left); });
    var stay = new Set(now.map(function (o) { return o.el; }));
    if (!reduce) before.forEach(function (b, el) {
      if (!stay.has(el) && n++ < FLIP_MAX) ghost(el, b, list, lb);   // a card, or a heading the new order replaced
    });
    now.forEach(function (o) {
      var el = o.el, b = o.b, was = before.get(el);
      if (was) {
        var dx = was.left - b.left, dy = was.top - b.top;
        if (reduce || (Math.abs(dx) < 1 && Math.abs(dy) < 1) || n++ >= FLIP_MAX) return;
        // a card landing below the screen would already be faded out by its
        // scroll-linked rise (it reads the new place): keep it there as it goes
        var away = el.classList.contains("tl-item") && b.top >= vh;
        if (away) el.classList.add("is-flying");
        // a card just let go of by the projection is still easing back to
        // size; transitions outrank animations, so end that first
        if (el.getAnimations) el.getAnimations().forEach(function (a) { if (a.transitionProperty === "transform") a.finish(); });
        track(el.animate([{ transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)" }, { transform: "none" }],
          { duration: 460, easing: "cubic-bezier(.2, .8, .2, 1)" }), away ? function () { el.classList.remove("is-flying"); } : null);
      } else if (onScreen(b, vh) && n++ < FLIP_MAX) {
        // the bottom band of the screen belongs to the scroll-linked rise
        var card = el.classList.contains("tl-item") && b.top < vh - 200;
        track(el.animate(reduce || !card
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: "perspective(1000px) translateY(26px) rotateX(14deg) scale(.97)" }, { opacity: 1, transform: "none" }],
          { duration: reduce ? 180 : card ? 480 : 320, delay: reduce ? 0 : 80 + Math.min(dealt++, 10) * 40,
            easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" }));
      }
    });
  }
  /* a card (or heading) that went, fading where it stood: a copy of it, inert
     and hidden from assistive tech, with no ids, removed once it has faded */
  function ghost(el, b, list, lb) {
    var g = el.cloneNode(true);
    ["id", "hidden", "tabindex"].forEach(function (a) { g.removeAttribute(a); });
    Array.prototype.forEach.call(g.querySelectorAll("[id], [aria-controls]"), function (x) {
      x.removeAttribute("id"); x.removeAttribute("aria-controls");
    });
    g.classList.remove("is-peek", "peek-up", "is-flash", "is-flying");
    g.classList.add("tl-ghost");
    g.setAttribute("aria-hidden", "true");
    g.inert = true;
    var s = g.style;   // keeps the card's --cat
    s.position = "absolute"; s.margin = "0"; s.pointerEvents = "none";
    s.left = (b.left - lb.left).toFixed(1) + "px"; s.top = (b.top - lb.top).toFixed(1) + "px";
    s.width = b.width.toFixed(1) + "px"; s.height = b.height.toFixed(1) + "px";
    list.appendChild(g);
    track(g.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.95)" }],
      { duration: 240, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" }), function () { g.remove(); });
  }

  /* Cards dealt onto the table one after another, when a list appears as a
     whole in a new layout (switching between the grid and the list view):
     only those on screen, at most ten, 45ms apart. Nothing is hidden
     beforehand. Cards in the band at the bottom of the screen are left to
     the scroll-linked rise (styles.css "Card motion"), which owns them there;
     dealing them too would end on a jump back to that half-risen state. */
  function dealIn(recs) {
    if (reduceMotion() || !document.body.animate) return;
    var vh = window.innerHeight, n = 0;
    recs.forEach(function (r) {
      if (n >= 10 || r.el.hidden) return;
      var b = r.el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > vh - 240) return;
      r.el.querySelector(".tl-card").animate([
        { opacity: 0, transform: "perspective(1000px) translateY(28px) rotateX(16deg) scale(.97)" },
        { opacity: 1, transform: "none" }
      ], { duration: 480, delay: n++ * 45, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" });
    });
  }
  function setPressedPair(a, b, firstOn) {
    var x = $(a), y = $(b);
    if (x) x.setAttribute("aria-pressed", firstOn ? "true" : "false");
    if (y) y.setAttribute("aria-pressed", firstOn ? "false" : "true");
  }
  function setView(v) {
    stopFlips();
    VIEW = v === "list" ? "list" : "grid";
    var list = $("#timeline-list");
    if (list) {
      list.classList.toggle("view-grid", VIEW === "grid");
      list.classList.toggle("view-list", VIEW === "list");
    }
    setPressedPair("#view-grid", "#view-list", VIEW === "grid");
    hidePeek();
  }
  function setSort(v) {
    v = v === "date" ? "date" : "importance";
    var changed = v !== SORT;
    SORT = v;
    setPressedPair("#sort-importance", "#sort-date", SORT === "importance");
    if (changed || !groupEls.length) arrangeTimeline();
  }

  /* ------------------------ HOVER PREVIEW: PROJECTION ---------------------- */
  /* Resting the mouse on a compact card (PEEK_DELAY), or reaching its Details
     button with the keyboard, projects the card: it lifts out of the timeline
     with its preview unfolded, the rest of the timeline recedes behind a
     blurred veil, and its bar on the map lights up (styles.css "The
     projection"). While one card is projected, or its veil is still fading,
     resting on the next card takes over after only WARM_DELAY, and the veil
     stays up in between, so moving across the timeline never flashes.
     WCAG 1.4.13: the preview stays while the pointer is over the card or the
     preview itself, and Escape dismisses it without moving the pointer or
     focus. It's a visual aid (aria-hidden): the same content is reachable
     through Details, which opens the card in place. A preview the pointer
     opened closes when the pointer leaves; one opened from the keyboard
     closes when focus leaves the card. */
  var peekRec = null, pendingRec = null, peekTimer = 0, peekDismissed = null, lastPointer = "mouse", peekBy = "";
  var focusRec = null, focusTimer = 0;
  var WARM_DELAY = 90;      // ms of resting on the next card while one is projected
  var FOCUS_LINGER = 260;   // ms the veil waits for the next card after the pointer leaves one
  var PEEK_MARGIN = 8;      // px kept clear of the screen's edges and of the sticky bars
  /* the entry an element belongs to: a card's own, or, for the mirror shown
     beside a card, that card's */
  function recOf(el) {
    var item = el && el.closest ? el.closest(".tl-item") : null;
    if (item) return recordById[item.id];
    return mirror && el && el.closest && el.closest(".mirror") ? mirror.lit : null;
  }
  /* where the pointer may rest without ending r's projection: the card, or the
     mirror shown for it */
  function holds(r, node) {
    return !!node && (r.el.contains(node) || (!!mirror && mirror.lit === r && mirror.el.contains(node)));
  }
  function hovered(r) {
    return r.el.matches(":hover") || (!!mirror && mirror.lit === r && mirror.el.matches(":hover"));
  }
  function showPeek(r, by) {
    pendingRec = null;
    clearTimeout(peekTimer);
    if (!r || r.level > 0 || r.el.hidden) return;
    if (peekRec && peekRec !== r) hidePeek();
    peekRec = r;
    fillDetails(r);
    peekBy = by || "pointer";
    r.el.classList.add("is-peek");
    r.details.setAttribute("aria-hidden", "true");
    project(r);   // the veil, the map bar and the mirror (placed below, once the preview's size is known)
    placePeek(r);
    // projected while still gliding after a filter or sort change: place
    // again once it has landed, or the mirror would stay where it was mid-flight
    var moving = r.el.getAnimations ? r.el.getAnimations().filter(function (a) { return a.playState === "running"; }) : [];
    if (moving.length && window.Promise) Promise.all(moving.map(function (a) { return a.finished.catch(function () {}); }))
      .then(function () { if (peekRec === r) placePeek(r); });
  }
  function placePeek(r) {
    // the preview opens downward, or upward when it would run off the bottom
    // of the screen and fits whole between the card and the header / filter
    // bar (which counts only where it sticks). If it fits neither way it opens
    // downward: what's cut off is then its last tags, never its summary. A
    // mirror docked to the preview adds its own height to the preview's. (All
    // the measuring comes first, so the page lays out once; then the changes.)
    var card = r.el.querySelector(".tl-card").getBoundingClientRect();
    var hd = $(".site-header"), ctl = $(".controls");
    var stuck = ctl && window.getComputedStyle(ctl).position === "sticky";
    var ceiling = Math.max(hd ? hd.getBoundingClientRect().bottom : 0, stuck ? ctl.getBoundingClientRect().bottom : 0) + PEEK_MARGIN;
    var below = window.innerHeight - card.bottom, above = card.top - ceiling, need = r.details.offsetHeight + 12;
    var shown = !!mirror && mirror.lit === r && !!mirror.el.parentNode, g = null, plan = null, up, over = false;
    if (shown) {
      mirror.h = mirror.el.offsetHeight;
      g = peekGeometry(r, ceiling);
      plan = mirrorPlan(g);
    }
    if (plan && plan.at === "dock") {
      // preview and mirror stack, in this order of preference: both below the
      // card; both above it; the preview below and the mirror above; the
      // preview above and the mirror below. If there's room for only one, the
      // preview keeps its place and the mirror is left out.
      var mh = g.S.dock + mirror.h;
      if (need + mh <= below) { up = false; over = false; }
      else if (need + mh <= above) { up = true; over = true; }
      else if (need <= below && mh <= above) { up = false; over = true; }
      else if (need <= above && mh <= below) { up = true; over = false; }
      else { up = need > below && need <= above; plan = null; }
    } else {
      up = need > below && need <= above;
    }
    r.el.classList.toggle("peek-up", up);
    if (plan) mirrorPlace(plan, up, over, g);
    else if (shown) mirrorHide(true);
  }
  /* linger: the pointer left for another card, maybe; let the veil wait for it */
  function hidePeek(linger) {
    clearTimeout(peekTimer);
    pendingRec = null;
    if (peekRec) {
      peekRec.el.classList.remove("is-peek", "peek-up");
      peekRec.details.removeAttribute("aria-hidden");
      peekRec = null;
      peekBy = "";
    }
    unproject(linger);
  }
  /* the veil over the rest of the timeline, the card's bar on the map, and its
     place in the mirror beside the card (which lingers with the veil) */
  function project(r) {
    clearTimeout(focusTimer);
    if (focusRec && focusRec !== r && focusRec.mark) focusRec.mark.classList.remove("is-focus");
    focusRec = r;
    var list = $("#timeline-list"), map = $("#career-map");
    if (list) list.classList.add("is-focus");
    if (map) map.classList.add("has-focus");
    if (r.mark) r.mark.classList.add("is-focus");
    mirrorShow(r);
  }
  function unproject(linger) {
    clearTimeout(focusTimer);
    if (!focusRec) return;
    if (linger) { focusTimer = setTimeout(function () { unproject(); }, FOCUS_LINGER); return; }
    var list = $("#timeline-list"), map = $("#career-map");
    if (list) list.classList.remove("is-focus");
    if (map) map.classList.remove("has-focus");
    if (focusRec.mark) focusRec.mark.classList.remove("is-focus");
    mirrorHide();
    focusRec = null;
  }
  function initPeek() {
    var list = $("#timeline-list");
    if (!list) return;
    document.addEventListener("pointerdown", function (ev) { lastPointer = ev.pointerType || "mouse"; }, true);
    document.addEventListener("keydown", function () { lastPointer = "keyboard"; }, true);
    list.addEventListener("pointerover", function (ev) {
      if (ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;   // touch: no hover
      var r = recOf(ev.target);
      if (!r || r === peekRec || r === pendingRec || r.level > 0 || r === peekDismissed) return;
      clearTimeout(peekTimer);
      pendingRec = r;
      peekTimer = setTimeout(function () { showPeek(r, "pointer"); }, focusRec ? WARM_DELAY : PEEK_DELAY);
    });
    list.addEventListener("pointerout", function (ev) {
      var r = recOf(ev.target);
      if (!r || holds(r, ev.relatedTarget)) return;   // still on the card, its preview or its mirror
      if (pendingRec === r) { clearTimeout(peekTimer); pendingRec = null; }
      if (peekDismissed === r) peekDismissed = null;
      if (peekRec === r && (peekBy !== "keyboard" || !r.el.contains(document.activeElement))) hidePeek(true);
    });
    list.addEventListener("focusin", function (ev) {
      var r = recOf(ev.target);
      if (peekRec && peekRec !== r) hidePeek();
      if (r && ev.target === r.toggle && lastPointer === "keyboard" && r.level === 0 && peekDismissed !== r) showPeek(r, "keyboard");
    });
    list.addEventListener("focusout", function (ev) {
      var r = recOf(ev.target);
      if (!r || (ev.relatedTarget && r.el.contains(ev.relatedTarget))) return;
      if (peekDismissed === r) peekDismissed = null;
      if (peekRec === r && (peekBy === "keyboard" || !hovered(r))) hidePeek();
    });
    // a window resized under a projection (a rotated tablet, say) lays it out again
    window.addEventListener("resize", function () { if (peekRec) showPeek(peekRec, peekBy); }, { passive: true });
    // the card controls, delegated so a language re-render needs no re-wiring
    list.addEventListener("click", function (ev) {
      var t = ev.target, r = recOf(t);
      if (!r) return;
      var touch = ev.detail !== 0 && lastPointer === "touch";
      var fig = t.closest(".tl-fig-btn");
      if (fig) { openFigure(r, +fig.getAttribute("data-fig"), fig); return; }
      if (t.closest(".listen")) return;   // the narration (initNarration) handles it
      if (t.closest(".tl-full")) { hidePeek(); morphLevel(r, 2); updateExpandAll(); return; }
      if (t.closest(".tl-more")) { toggleCard(r, touch); return; }
      if (t.closest(".tl-head") && !t.closest("a, button")) {
        if (window.getSelection && String(window.getSelection())) return;   // selecting text, not toggling
        toggleCard(r, touch);
      }
    });
  }

  /* --------------------------- FILTER ENGINE ------------------------------ */
  function activeSet() {
    var s = {};
    var chips = $("#filters").querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      if (chips[i].getAttribute("aria-pressed") === "true") s[chips[i].dataset.cat] = true;
    }
    return s;
  }
  function pressed(sel) { var b = $(sel); return b && b.getAttribute("aria-pressed") === "true"; }
  /* Does q start a word of text? "ros" must find ROS, not "across" (the skill links
     follow the same rule, see SKILL_INDEX). Both are already through norm(). */
  function hits(text, q) {
    for (var i = text.indexOf(q); i !== -1; i = text.indexOf(q, i + 1)) {
      if (!i || !/[a-z0-9]/.test(text.charAt(i - 1))) return true;
    }
    return false;
  }

  /* nothing narrows the list: no search, skill or quick filter, every category on */
  function filtersAtDefault() {
    if (($("#search").value || "").trim() || activeSkill || pressed("#only-featured") || pressed("#only-present")) return false;
    return $$("#filters .chip").every(function (c) { return c.getAttribute("aria-pressed") === "true"; });
  }
  function applyFilters() {
    stopFlips();
    var active = activeSet();
    var q = norm(($("#search").value || "").trim());
    var onlyFeatured = pressed("#only-featured");
    var onlyPresent = pressed("#only-present");
    var skill = activeSkill && SKILL_INDEX[activeSkill];
    var foldable = SORT !== "date" && filtersAtDefault();
    var folding = FOLD && foldable;
    var shown = 0, i, r;
    for (i = 0; i < records.length; i++) {
      r = records[i];
      var okCat = r.cats.some(function (c) { return active[c]; });
      var okQ = !q || hits(r.text, q);
      var okFeatured = !onlyFeatured || r.featured;
      var okPresent = !onlyPresent || r.present;
      var okSkill = !skill || skill.re.test(r.textAll);
      var vis = okCat && okQ && okFeatured && okPresent && okSkill;
      var folded = vis && folding && folds(r);
      r.el.hidden = !vis || folded;
      if (!r.el.hidden) dressCard(r);
      if (r.mark) r.mark.classList.toggle("is-dim", !vis);   // folded isn't filtered out: its bar stays lit
      if (r.mini) r.mini.classList.toggle("is-dim", !vis);   // and so does its mark in the mirror
      if (r.el.hidden && peekRec === r) hidePeek();
      // a search hit in text a compact card doesn't show shouldn't need a click to find
      if (vis && q && r.level < 2 && !hits(r.compactText, q) && hits(r.detailText, q)) setLevel(r, 2);
      if (!r.el.hidden) shown++;
    }
    for (i = 0; i < groupEls.length; i++) {
      var g = groupEls[i];
      var any = g.items.some(function (el) { return !el.hidden; });
      g.section.hidden = !any;
      if (g.fold) {
        g.fold.hidden = !foldable || !records.some(folds);
        var fb = g.fold.querySelector(".tl-fold-btn");
        fb.setAttribute("aria-expanded", FOLD ? "false" : "true");
        fb.querySelector(".tl-fold-label").textContent = FOLD ? T.fold_show(records.filter(folds).length) : T.fold_hide;
      }
    }
    $("#result-count").textContent = T.shown(shown, records.length);
    $("#empty-state").hidden = shown !== 0;
    // no entry, but the skills list has it ("Kalman", "English"): say so and lead there
    var inSkills = shown || !q ? [] : (DATA.skills || []).reduce(function (a, g) { return a.concat(tf(g, "items") || []); }, [])
      .filter(function (x) { return hits(norm(x), q); });
    var es = $("#empty-skills");   // (right after an update a browser can still hold the page from before, which has no such line)
    if (es) { es.hidden = !inSkills.length; es.textContent = inSkills.length ? T.empty_skills(inSkills[0]) : ""; }
    updateFilterCount();
    updateExpandAll();
    syncUrl();
  }

  /* ------------------------- SHAREABLE URL STATE -------------------------- */
  /* Current selection as a plain object, also used to carry state across a
     language switch, which re-renders the chips from scratch. */
  function readState() {
    var on = [];
    $$("#filters .chip").forEach(function (c) {
      if (c.getAttribute("aria-pressed") === "true") on.push(c.dataset.cat);
    });
    return {
      q: ($("#search").value || "").trim(),
      cats: on,
      featured: pressed("#only-featured"),
      present: pressed("#only-present"),
      skill: activeSkill,
      view: VIEW,
      sort: SORT
    };
  }
  function writeState(s) {
    if (!s) return;
    $("#search").value = s.q || "";
    $$("#filters .chip").forEach(function (c) {
      c.setAttribute("aria-pressed", s.cats.indexOf(c.dataset.cat) !== -1 ? "true" : "false");
    });
    var f = $("#only-featured"), p = $("#only-present");
    if (f) f.setAttribute("aria-pressed", s.featured ? "true" : "false");
    if (p) p.setAttribute("aria-pressed", s.present ? "true" : "false");
    setSkill(s.skill && SKILL_INDEX[s.skill] ? s.skill : "");
    setView(s.view);
    setSort(s.sort);
  }

  function syncUrl() {
    var s = readState();
    var all = (DATA.categories || []).length;
    var parts = [];
    if (s.q) parts.push("q=" + encodeURIComponent(s.q));
    // only serialise categories when it isn't the default "everything on"
    if (s.cats.length !== all) parts.push("cat=" + (s.cats.length ? s.cats.join(",") : "none"));
    if (s.featured) parts.push("featured=1");
    if (s.present) parts.push("present=1");
    if (s.skill) parts.push("skill=" + encodeURIComponent(s.skill));
    if (s.view !== "grid") parts.push("view=" + s.view);
    if (s.sort !== "importance") parts.push("sort=" + s.sort);
    var url = at(LANG === "fr" ? "fr/" : "") + (parts.length ? "?" + parts.join("&") : "") + location.hash;
    if (url === location.pathname + location.search + location.hash) return;   // (replaceState would lay the whole page out for nothing)
    try { history.replaceState(null, "", url); } catch (e) {}   // throws on file://
  }
  /* Seed the controls from ?q=…&cat=…&view=…&sort=… on first load. */
  function applyUrlState() {
    var all = (DATA.categories || []).map(function (c) { return c.id; });
    var cats = all;
    if (URLQ.cat === "none") cats = [];
    else if (URLQ.cat) cats = URLQ.cat.split(",").filter(function (id) { return all.indexOf(id) !== -1; });
    writeState({
      q: URLQ.q || "",
      cats: cats,
      featured: URLQ.featured === "1",
      present: URLQ.present === "1",
      skill: URLQ.skill || "",
      view: URLQ.view === "list" ? "list" : "grid",
      sort: URLQ.sort === "date" ? "date" : "importance"
    });
  }
  function setAllChips(on) {
    var chips = $("#filters").querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-pressed", on ? "true" : "false");
  }
  function wireToggle(sel) {
    var b = $(sel);
    if (b) b.addEventListener("click", function () {
      animateLayout(function () {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        applyFilters();
      });
    });
  }
  function clearToggles() {
    var b1 = $("#only-featured"), b2 = $("#only-present");
    if (b1) b1.setAttribute("aria-pressed", "false");
    if (b2) b2.setAttribute("aria-pressed", "false");
  }
  /* resets the filters only: the view and the sort are the visitor's choice */
  function resetAll() { setAllChips(true); clearToggles(); setSkill(""); $("#search").value = ""; applyFilters(); }
  function wireControls() {
    // every deliberate change to what's shown is animated (animateLayout): the
    // cards glide, arrive and leave. Typing isn't: each letter can open or
    // close a dozen cards, and the list simply keeps up with the keyboard.
    $("#search").addEventListener("input", applyFilters);
    $("#select-all").addEventListener("click", function () { animateLayout(function () { setAllChips(true); applyFilters(); }); });
    $("#clear-all").addEventListener("click", function () { animateLayout(function () { setAllChips(false); applyFilters(); }); });
    $("#reset").addEventListener("click", function () { animateLayout(resetAll); });
    $("#empty-reset").addEventListener("click", function () { animateLayout(resetAll); });
    wireToggle("#only-featured");
    wireToggle("#only-present");
    $("#filters-toggle").addEventListener("click", function () { setPanel($("#filters-panel").hidden); });
    // a new view re-deals the cards on screen; a new order slides each card to its new place
    function viewTo(v) { var ch = v !== VIEW; setView(v); syncUrl(); if (ch) dealIn(ordered); }
    function sortTo(v) { if (v === SORT) return; animateLayout(function () { setSort(v); applyFilters(); }); }
    $("#view-grid").addEventListener("click", function () { viewTo("grid"); });
    $("#view-list").addEventListener("click", function () { viewTo("list"); });
    $("#sort-importance").addEventListener("click", function () { sortTo("importance"); });
    $("#sort-date").addEventListener("click", function () { sortTo("date"); });

    var ex = $("#expand-all");
    if (ex) ex.addEventListener("click", function () {
      var open = ex.dataset.mode !== "collapse";
      hidePeek();
      records.forEach(function (r) { if (!r.el.hidden) setLevel(r, open ? 2 : 0); });
      updateExpandAll();
    });
    var sk = $("#skill-active");
    if (sk) sk.addEventListener("click", function () { animateLayout(function () { setSkill(""); applyFilters(); }); });
    var ms = $(".map-scroll");
    if (ms) ms.addEventListener("scroll", function () { hideTip(); updateMapEdges(); }, { passive: true });

    // "/" jumps to the search box; Escape closes the preview, then the menu,
    // then clears the search box
    document.addEventListener("keydown", function (ev) {
      var el = document.activeElement;
      var typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if (ev.key === "Escape") {
        if (peekRec) { peekDismissed = peekRec; hidePeek(); return; }
        if (menuOpen()) { closeMenu(); $("#menu-toggle").focus(); return; }
        if (el === $("#search")) {
          if ($("#search").value) animateLayout(function () { $("#search").value = ""; applyFilters(); });
          else el.blur();
        }
      } else if (ev.key === "/" && !typing && !ev.metaKey && !ev.ctrlKey) {
        ev.preventDefault();
        $("#search").focus();
        $("#search").select();
      }
    });
  }

  /* ----------------------- BACK TO TOP + ACTIVE NAV ----------------------- */
  function initChrome() {
    var top = $("#to-top");
    if (top) {
      top.addEventListener("click", function () {
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      });
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          top.hidden = window.pageYOffset < 600;
          ticking = false;
        });
      }, { passive: true });
    }

    // highlight the nav link for whichever section is crossing mid-viewport
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    $$('.site-nav a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          $$('.site-nav a[href^="#"]').forEach(function (x) { x.removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
          placeInk();
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
    window.addEventListener("resize", function () { placeInk(true); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placeInk(true); });
  }
  /* One underline slides to whichever section you're reading, instead of the
     current link's own underline jumping (styles.css .nav-ink). It's added
     here, so the blog pages and visitors without JavaScript keep the plain
     underline. instant: move without sliding (first placement, a resize, the
     labels changing language). */
  var ink = null;
  function placeInk(instant) {
    var nav = $("#site-nav");
    if (!nav) return;
    if (!ink) {
      ink = h("span", { class: "nav-ink", "aria-hidden": "true" });
      nav.appendChild(ink);
      nav.classList.add("has-ink");
    }
    var a = nav.querySelector('a[aria-current="true"]');
    if (!a || !a.offsetWidth) { ink.style.opacity = "0"; return; }
    var still = instant || ink.style.opacity !== "1";
    if (still) ink.style.transition = "none";
    ink.style.transform = "translateX(" + a.offsetLeft + "px) scaleX(" + (a.offsetWidth / 100).toFixed(3) + ")";
    ink.style.opacity = "1";
    if (still) { void ink.offsetWidth; ink.style.transition = ""; }
  }

  /* ------------------------- JUMPING TO AN ENTRY -------------------------- */
  /* Shared by highlight tiles, map bars and #entry-… links: un-filter the card if
     it's hidden, open it fully, scroll it clear of the sticky header and filter
     bar, and pulse it so the eye lands on it. Works in either sort order. */
  function pageTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
  function stickyHeights() {
    var hd = $(".site-header"), ctl = $(".controls");
    return {
      header: hd ? hd.offsetHeight : 0,
      controls: ctl && window.getComputedStyle(ctl).position === "sticky" ? ctl.offsetHeight : 0
    };
  }
  /* how far below the viewport top a card must land to clear the sticky header
     and, where it sticks, the filter bar */
  function jumpOffset() { var s = stickyHeights(); return s.header + s.controls + 12; }
  /* mirrored into CSS: html's scroll-padding-top, the filter bar's sticky top,
     and --ctl-h for the cards' scroll-margin-top, so the browser's own anchor
     jumps and keyboard-focus scrolling land in the same place. Set where they
     are used, and only when they change: as variables on <html> they would be
     inherited, so each write would restyle every element of the page */
  var synced = { header: 0, controls: 0 };
  function syncJumpOffset() {
    var s = stickyHeights(), ctl = $(".controls"), list = $("#timeline-list");
    if (s.header !== synced.header) {
      document.documentElement.style.scrollPaddingTop = (s.header + 6) + "px";
      if (ctl) ctl.style.top = s.header + "px";
    }
    if (s.controls !== synced.controls && list) list.style.setProperty("--ctl-h", s.controls + "px");
    synced = s;
  }
  /* Parts that have never been near the screen stand in at an estimated height
     (styles.css "Off the screen"), and a jump past them would land off its
     mark. So everything takes its real height as a jump starts; two frames
     later the browser has noted those heights and can skip the parts again. */
  /* upTo: the jump's target, when we know it. Only what comes before it in the
     page decides where it sits, so the rest can stay skipped (on a slow phone
     laying out every card takes most of the wait). */
  var holdUntil = 0;   // (while a link to one card settles, they keep it)
  function realHeights(upTo) {
    var d = document.documentElement;
    if (upTo) $$(".highlights-section, .map-frame, .tl-item, .skills-section, .site-footer").forEach(function (el) {
      if (el === upTo || el.compareDocumentPosition(upTo) & Node.DOCUMENT_POSITION_FOLLOWING) el.classList.add("is-real");
    });
    else d.classList.add("is-jumping");
    clearTimeout(realHeights.timer);
    realHeights.timer = setTimeout(function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          d.classList.remove("is-jumping");
          $$(".is-real").forEach(function (el) { el.classList.remove("is-real"); });
        });
      });
    }, Math.max(0, holdUntil - Date.now()));
  }
  function scrollToEl(el, instant) {
    realHeights(el);
    var top = Math.max(0, pageTop(el) - jumpOffset());
    // near the end of the page, what comes after counts too: a page still too
    // short (estimated heights) would stop the scroll early
    if (top > document.documentElement.scrollHeight - window.innerHeight) {
      realHeights();
      top = Math.max(0, pageTop(el) - jumpOffset());
    }
    if (instant) {
      // behavior "auto" would defer to the page's CSS smooth scrolling
      var html = document.documentElement, prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, top);
      html.style.scrollBehavior = prev;
    } else {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
    }
  }
  function focusEntry(id, instant) {
    var r = recordById[id];
    if (!r) return;
    if (r.el.hidden) { FOLD = false; resetAll(); }   // filtered out, or in the folded tier
    hidePeek();
    setLevel(r, 2);
    updateExpandAll();
    try { history.replaceState(null, "", location.pathname + location.search + "#" + id); } catch (e) {}
    scrollToEl(r.el, instant);
    r.el.focus({ preventScroll: true });
    r.el.classList.remove("is-flash");
    void r.el.offsetWidth;                         // restart the pulse if it's already running
    r.el.classList.add("is-flash");
    clearTimeout(r.flashTimer);
    r.flashTimer = setTimeout(function () { r.el.classList.remove("is-flash"); }, 1800);
  }
  /* Opening a card and finding its place takes a slow phone most of a second:
     first show that the tile or bar was pressed, let that be painted, then do
     the work. The timeout is for when no frame comes (a hidden tab). */
  var jumping = null;
  function jumpAfterPaint(link, id) {
    if (jumping) return;   // already on its way: don't do it twice
    jumping = link;
    link.classList.add("is-pressed");
    var late = setTimeout(go, 250);
    requestAnimationFrame(function () { setTimeout(go, 0); });
    function go() {
      if (jumping !== link) return;
      jumping = null;
      clearTimeout(late);
      link.classList.remove("is-pressed");
      focusEntry(id);
    }
  }
  /* a plain click jumps in-page; modified clicks keep the browser's own behaviour */
  function jumpHandler(id) {
    return function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      hideTip();
      jumpAfterPaint(ev.currentTarget, id);
    };
  }
  function openFromHash(instant) {
    var id = location.hash.slice(1);
    if (/^entry-/.test(id) && recordById[id]) focusEntry(id, instant);
  }

  /* ----------------------------- HIGHLIGHTS ------------------------------- */
  /* `featured` entries as large tiles above the timeline, newest first. */
  function renderHighlights() {
    var grid = $("#highlights-grid");
    if (!grid) return;
    var feat = records.filter(function (r) { return r.featured; });   // records are in date order
    $("#highlights").hidden = !feat.length;
    feat.forEach(function (r) {
      var it = r.it, result = tf(it, "result"), line = result || tf(it, "summary"), org = tf(it, "org");
      grid.appendChild(h("a", {
        class: "hl-tile", href: "#" + r.id, style: "--cat:" + catColor((it.categories || [])[0]),
        onclick: jumpHandler(r.id), onfocus: showTile
      },
        h("div", { class: "hl-top" },
          h("span", { class: "hl-ico", html: icon(it.kind) }),
          h("span", { class: "hl-date" }, dateRange(it)),
          it.end === "present" ? h("span", { class: "tl-now" }, T.now) : null),
        h("h3", { class: "hl-title" }, tf(it, "title")),
        org ? h("p", { class: "hl-org" }, org) : null,
        line ? h("p", { class: "hl-sum" + (result ? " tl-key" : "") }, line) : null,
        h("div", { class: "hl-foot" },
          h("span", { class: "hl-go" }, T.hl_open, h("span", { class: "hl-go-ico", html: SOCIAL.arrow })), logoPlate(it))));
    });
  }

  /* On phones the tiles are a swipeable row that snaps: a tile reached with the
     keyboard can have most of itself off the screen, so bring it to the start.
     Not for a tap or a click (:focus-visible), nothing to do in the wide grid. */
  function showTile(ev) {
    var t = ev.currentTarget, row = t.parentNode;
    try { if (!t.matches(":focus-visible")) return; } catch (e) { return; }
    if (row.scrollWidth <= row.clientWidth + 1) return;
    t.scrollIntoView({ block: "nearest", inline: "start", behavior: reduceMotion() ? "auto" : "smooth" });
  }

  /* With a mouse, a soft light follows the pointer across a Highlights tile
     (styles.css .hl-tile::before), a brighter one runs round its border
     (::after), and the tile tips toward the pointer a few degrees, like the
     player card (not under reduced motion). One listener on the grid, one
     update per frame; the tilt is the `rotate` property, so it never fights
     the scroll-linked rise, which owns `transform`. The grid survives
     re-renders. */
  function initSpotlight() {
    var grid = $("#highlights-grid");
    if (!grid || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var raf = 0, tile = null, x = 0, y = 0;
    grid.addEventListener("pointermove", function (ev) {
      var t = ev.target.closest && ev.target.closest(".hl-tile");
      if (!t || ev.pointerType === "touch") return;
      if (tile && tile !== t) settle(tile);
      tile = t; x = ev.clientX; y = ev.clientY;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        if (!tile) return;
        var b = tile.getBoundingClientRect(), u = (x - b.left) / b.width - 0.5, v = (y - b.top) / b.height - 0.5;
        tile.style.setProperty("--mx", (x - b.left).toFixed(0) + "px");
        tile.style.setProperty("--my", (y - b.top).toFixed(0) + "px");
        if (reduceMotion()) return;
        // rotateX(-v·k) and rotateY(u·k) as one rotation about the axis (-v, u)
        var ax = -v * 9, ay = u * 11, ang = Math.sqrt(ax * ax + ay * ay);
        tile.classList.add("is-tilting");
        tile.style.rotate = ang > 0.05 ? (ax / ang).toFixed(3) + " " + (ay / ang).toFixed(3) + " 0 " + ang.toFixed(2) + "deg" : "";
      });
    });
    function settle(t) { t.classList.remove("is-tilting"); t.style.rotate = ""; }
    grid.addEventListener("pointerout", function (ev) {
      var t = ev.target.closest && ev.target.closest(".hl-tile");
      if (t && !(ev.relatedTarget && t.contains(ev.relatedTarget))) { settle(t); if (tile === t) tile = null; }
    });
  }

  /* The grid paper's light (styles.css "Grid paper"): the dots around the
     mouse pointer light up. One fixed element, moved with a transform, its
     dots kept on the page's grid by shifting its background the other way.
     Mouse only; nothing moves unless the pointer does. */
  function initGridGlow() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var g = h("div", { class: "grid-glow", "aria-hidden": "true" }), half = 190, x = 0, y = 0, raf = 0;
    document.body.appendChild(g);
    document.addEventListener("pointermove", function (ev) {
      if (ev.pointerType !== "mouse") return;
      x = ev.clientX; y = ev.clientY;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        g.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        g.style.backgroundPosition = (half - x) + "px " + (half - y) + "px";
        g.classList.add("is-on");
      });
    }, { passive: true });
    document.addEventListener("mouseout", function (ev) { if (!ev.relatedTarget) g.classList.remove("is-on"); });
  }

  /* ------------------------------ CAREER MAP ------------------------------ */
  /* Every entry as a bar (or a dot, for one-off events) on a shared time axis,
     one lane per kind of activity: a compressed view of what ran in parallel.
     Bars that overlap inside a lane are packed onto extra rows. It stays the
     time overview whatever order the cards below are sorted in. */
  var LANES = ["work", "education", "projects", "leadership", "awards", "personal"];
  var MAP_ROW = "var(--map-row, 16px)";   // one packed row (styles.css widens it for touch)
  function laneOf(it) {
    if ((it.categories || []).indexOf("personal") !== -1) return "personal";
    return { experience: "work", research: "work", education: "education", project: "projects",
             leadership: "leadership", honor: "awards", certification: "awards" }[it.kind] || "projects";
  }
  /* The map's arithmetic, worked out once per render and shared by the big map
     and the mirror (see "THE MIRROR"): the time axis (months since year 0),
     each entry's span on it, and the lanes with their packed rows. */
  function mapModel() {
    var now = new Date();
    var NOW = now.getFullYear() * 12 + now.getMonth() + (now.getDate() - 1) / 31;
    var years = records.filter(function (r) { return r.it.start !== "upcoming"; })
                       .map(function (r) { return parseInt(r.it.start, 10); });
    // anything older than ~5 years is clipped at the left edge rather than
    // squashing the recent, busy part of the axis
    var fromY = Math.max(Math.min.apply(null, years), now.getFullYear() - 5);
    var FROM = fromY * 12, TO = Math.floor(NOW) + 7;   // room after today for upcoming entries
    function pct(m) { return (Math.max(FROM, Math.min(TO, m)) - FROM) / (TO - FROM) * 100; }

    var lanes = {};
    records.forEach(function (r) {
      var it = r.it, sp = { r: r, kind: "bar" };
      r.span = sp;   // its place in time, for the map's scrubber
      if (it.start === "upcoming") { sp.s = Math.floor(NOW) + 1; sp.e = TO; sp.kind = "upcoming"; }
      else {
        sp.s = monthIdx(it.start);
        if (it.end === "present") sp.e = NOW;
        else if (it.end) sp.e = monthIdx(it.end) + 1;
        else { sp.kind = "point"; sp.s += 0.5; sp.e = sp.s; }
        // an ongoing entry whose start month hasn't come yet: drawn as upcoming
        if (it.end === "present" && sp.s > NOW) { sp.e = TO; sp.kind = "upcoming"; }
      }
      var name = laneOf(it);
      (lanes[name] = lanes[name] || []).push(sp);
    });

    var used = LANES.filter(function (n) { return lanes[n]; });
    used.forEach(function (name) {
      var rowEnds = [];
      lanes[name].sort(function (a, b) { return a.s - b.s; }).forEach(function (sp) {
        var a = sp.kind === "point" ? sp.s - 1 : sp.s, b = sp.kind === "point" ? sp.s + 1 : sp.e;
        var row = 0;
        while (row < rowEnds.length && rowEnds[row] + 0.4 > a) row++;
        rowEnds[row] = b;
        sp.row = row;
      });
      lanes[name].rows = rowEnds.length;
    });
    return { NOW: NOW, FROM: FROM, TO: TO, fromY: fromY, pct: pct, lanes: lanes, used: used };
  }
  /* one span's place on the axis, in % of its width (a one-off point has no width) */
  function spanBox(M, sp) {
    var l = M.pct(sp.s);
    return { l: l, w: sp.kind === "point" ? 0 : M.pct(sp.e) - l };
  }
  /* each year on the axis, with the part of it that falls inside the axis (months) */
  function mapYears(M, fn) {
    for (var y = M.fromY; y * 12 < M.TO; y++) fn(y, Math.max(M.FROM, y * 12), Math.min(M.TO, (y + 1) * 12));
  }

  function renderMap() {
    var inner = $("#map-inner");
    if (!inner || !records.length) return;
    var M = mapModel(), pct = M.pct, used = M.used, lanes = M.lanes, FROM = M.FROM;

    // axis: each year's label centred in its span, a line where each new one starts
    var axis = h("div", { class: "map-axis" });
    var lines = h("div", { class: "map-lines", style: "grid-row:2 / span " + used.length });
    mapYears(M, function (y, a, b) {
      if (b - a >= 3) axis.appendChild(h("span", { style: "left:" + pct((a + b) / 2) + "%" }, String(y)));
      if (y > M.fromY) lines.appendChild(h("span", { class: "map-yr", style: "left:" + pct(y * 12) + "%" }));
    });
    lines.appendChild(h("span", { class: "map-now", style: "left:" + pct(M.NOW) + "%" }));
    // blank corners keep the sticky label column opaque above and below the lanes,
    // so year labels don't show through it when the map scrolls sideways
    inner.appendChild(h("div", { class: "map-corner", style: "grid-row:1" }));
    inner.appendChild(h("div", { class: "map-corner", style: "grid-row:" + (used.length + 2) }));
    inner.appendChild(axis);
    inner.appendChild(lines);

    used.forEach(function (name, i) {
      var row = "grid-row:" + (i + 2);
      inner.appendChild(h("div", { class: "map-label", style: row }, T.lanes[name]));
      var track = h("div", { class: "map-track", style: row + ";height:calc(" + lanes[name].rows + " * " + MAP_ROW + " + var(--map-pad, 8px))" });
      lanes[name].forEach(function (sp) {
        var r = sp.r, it = r.it, box = spanBox(M, sp);
        var style = "--c:" + catColor((it.categories || [])[0]) + ";top:calc(var(--map-top, 4px) + " + sp.row + " * " + MAP_ROW + ");left:" + box.l + "%" +
                    ";--d:" + Math.round(box.l * 4 + i * 25) + "ms";   // draw-in delay: earlier starts first
        if (sp.kind !== "point") style += ";width:" + box.w + "%";
        var m = h("a", {
          class: "map-mark is-" + sp.kind + (sp.s < FROM ? " is-clipped" : ""),
          href: "#" + r.id, tabindex: "-1", style: style,
          onclick: jumpHandler(r.id),
          onmouseenter: function () { showTip(m, r); },
          onmouseleave: hideTip
        });
        r.mark = m;
        track.appendChild(m);
      });
      inner.appendChild(track);
    });
    inner.appendChild(h("div", { class: "map-foot", style: "grid-row:" + (used.length + 2) },
      h("span", { style: "left:" + pct(M.NOW) + "%" }, T.map_today)));
    inner.appendChild(h("div", { class: "map-scrub", style: "grid-row:1 / span " + (used.length + 2) },
      h("span", { class: "map-scrub-line" }), h("span", { class: "map-scrub-tag" })));
    mapM = M;
    initScrub();
    dropMirror();   // built again, from this model, by the next projection (mirrorShow)
  }
  /* What needs the map's size: run once the page is built and showing, so the
     browser lays it out once (not with all the folded cards still in it) */
  function settleMap() {
    var sc = $(".map-scroll");
    // where the map has to scroll (phones), start at the recent end, not in 2021
    if (sc) sc.scrollLeft = sc.scrollWidth;
    updateMapEdges();
    drawMapOnce();
  }
  /* The first time the map comes into view, its bars draw along the time axis
     (styles.css, .map.is-drawing). They wait drawn-in-reverse (.is-pending)
     only while the map is still below the fold; it is decorative, and hidden
     from assistive tech, so nothing is withheld. Once per page load. */
  var mapDrawn = false, mapIO = null;
  function drawMapOnce() {
    var map = $("#career-map");
    if (!map || mapDrawn || mapIO || reduceMotion() || !("IntersectionObserver" in window)) return;
    var b = map.getBoundingClientRect();
    if (b.top < window.innerHeight * 0.8) { mapDrawn = true; return; }   // already in view: no replay of what's seen
    map.classList.add("is-pending");
    mapIO = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      mapIO.disconnect();
      mapDrawn = true;
      map.classList.remove("is-pending");
      map.classList.add("is-drawing");
      setTimeout(function () { map.classList.remove("is-drawing"); }, 1600);
    }, { threshold: 0.3 });
    mapIO.observe(map);
  }
  /* The time scrubber (styles.css .map-scrub): with a mouse over the map, a
     playhead follows the pointer along the time axis, naming the month and
     how many entries were running then, which light up while the rest dim.
     Mouse only (on phones the map scrolls sideways under a finger). Set up
     once; the map is rebuilt by a language switch, so it reads mapM. */
  var mapM = null, scrubOn = false;
  function initScrub() {
    var inner = $("#map-inner"), map = $("#career-map");
    if (scrubOn || !inner || !map || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    scrubOn = true;
    var raf = 0, px = 0, lit = [];
    function end() {
      map.classList.remove("is-scrub");
      lit.forEach(function (m) { m.classList.remove("is-live"); });
      lit = [];
    }
    function paint() {
      raf = 0;
      var axis = inner.querySelector(".map-axis"), scrub = inner.querySelector(".map-scrub");
      if (!axis || !scrub || !mapM) return;
      var b = axis.getBoundingClientRect(), f = (px - b.left) / b.width;
      if (f < 0 || f > 1) { end(); return; }
      var m = mapM.FROM + f * (mapM.TO - mapM.FROM), live = 0, now = [];
      records.forEach(function (r) {
        var sp = r.span;
        if (!sp || !r.mark) return;
        if (sp.kind === "point" ? Math.abs(sp.s - m) <= 1 : sp.s <= m && m <= sp.e) { now.push(r.mark); if (!r.mark.classList.contains("is-dim")) live++; }
      });
      lit.forEach(function (x) { if (now.indexOf(x) === -1) x.classList.remove("is-live"); });
      now.forEach(function (x) { x.classList.add("is-live"); });
      lit = now;
      var mi = Math.floor(m);
      scrub.style.setProperty("--sx", (f * 100).toFixed(2) + "%");
      scrub.style.setProperty("--tx", f < 0.07 ? "0%" : f > 0.93 ? "-100%" : "-50%");
      scrub.querySelector(".map-scrub-tag").textContent = T.months[mi % 12] + " " + Math.floor(mi / 12) + " · " + T.map_live(live);
      map.classList.add("is-scrub");
    }
    inner.addEventListener("pointermove", function (ev) {
      if (ev.pointerType !== "mouse") return;
      px = ev.clientX;
      if (!raf) raf = requestAnimationFrame(paint);
    });
    inner.addEventListener("pointerleave", function () { if (raf) { cancelAnimationFrame(raf); raf = 0; } end(); });
  }
  /* fade the side(s) of the map that have more to scroll to */
  function updateMapEdges() {
    var sc = $(".map-scroll"), l = $("#map-edge-left"), r = $("#map-edge-right");
    if (!sc || !l || !r) return;
    var max = sc.scrollWidth - sc.clientWidth;
    l.hidden = !(max > 2 && sc.scrollLeft > 2);
    r.hidden = !(max > 2 && sc.scrollLeft < max - 2);
  }
  function showTip(mark, r) {
    var tip = $("#map-tip"), box = $("#career-map");
    if (!tip || !box) return;
    empty(tip);
    tip.appendChild(h("strong", {}, tf(r.it, "title")));
    tip.appendChild(h("span", {}, [dateRange(r.it), tf(r.it, "org")].filter(Boolean).join(" · ")));
    tip.hidden = false;
    var b = box.getBoundingClientRect(), m = mark.getBoundingClientRect();
    var half = tip.offsetWidth / 2;
    var x = Math.max(half + 4, Math.min(b.width - half - 4, m.left - b.left + m.width / 2));
    tip.style.left = x + "px";
    tip.style.top = (m.top - b.top - tip.offsetHeight - 8) + "px";
  }
  function hideTip() { var t = $("#map-tip"); if (t) t.hidden = true; }

  /* ------------------------------ THE MIRROR ------------------------------ */
  /* A small copy of the "At a glance" map that appears next to the projected
     card with that entry lit, so a visitor sees where it sits in time even
     when the real map is far above (a lower tier, an older entry in date
     order). It is the same chart in miniature: the same lanes, colours, time
     axis and packing, drawn from the same model (mapModel), with the year
     labels, the Today line and, across all lanes, a band over the entry's
     dates to show what ran in parallel.
     It is built on the first projection, one mark per entry. There is a single
     element. It lives in #timeline-list, beside the cards and not in one of
     them: a card that has let go of its lift drops under the veil and under
     the next card, and the mirror must stay put and sharp while the
     projection is handed on. project() (via mirrorShow) lights the entry's
     mark and brings the element in; showPeek() places it once the preview's
     size is known (mirrorPlace). What changes per card is only its place, its
     colour (--cat), two CSS variables and which mark is lit, never the chart.
     For the pointer it counts as part of the card it shows (recOf, holds).
     It is decorative and hidden from assistive tech (the card says its
     dates); styles.css "The mirror" draws and animates it. The list is
     emptied by a language switch, so renderMirror drops the old element and
     builds a new one. */
  var MIRROR_W = 300, MIRROR_MIN = 250;   // px: how wide it is drawn, and the least it is drawn at
  var MIRROR_LABEL_MIN = 6;               // months of a year that must be on the axis for it to get a label
  /* one small icon per lane in place of its name (the same icons the cards carry) */
  var LANE_ICON = { work: "experience", education: "education", projects: "project",
                    leadership: "leadership", awards: "honor", personal: "fitness" };
  var mirror = null;   // { el, h (its height), timer, leaving, leftAt, from (where it was, for the glide), lit (the record shown) }

  /* The projection's measurements are defined in styles.css (:root --peek-scale,
     --peek-lap, --mirror-gap, --mirror-dock) so the CSS and the placement code
     below can't drift apart; read once, on first use. */
  var peekSizes = null;
  function cssNumber(name) { return parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue(name)) || 0; }
  function sizes() {
    if (!peekSizes) peekSizes = { scale: cssNumber("--peek-scale") || 1, lap: cssNumber("--peek-lap"),
                                  gap: cssNumber("--mirror-gap"), dock: cssNumber("--mirror-dock") };
    return peekSizes;
  }

  function dropMirror() {
    if (!mirror) return;
    clearTimeout(mirror.timer);
    if (mirror.el.parentNode) mirror.el.parentNode.removeChild(mirror.el);
    mirror = null;
  }
  function renderMirror(M) {
    dropMirror();
    var n = M.used.length, pct = M.pct;
    var axis = h("div", { class: "mirror-axis" });
    var lines = h("div", { class: "mirror-lines", style: "grid-row:2 / span " + n });
    mapYears(M, function (y, a, b) {
      if (b - a >= MIRROR_LABEL_MIN) axis.appendChild(h("span", { style: "left:" + pct((a + b) / 2) + "%" }, String(y)));
      if (y > M.fromY) lines.appendChild(h("span", { class: "mirror-yr", style: "left:" + pct(y * 12) + "%" }));
    });
    lines.appendChild(h("span", { class: "mirror-band" }));   // placed per card by mirrorShow
    lines.appendChild(h("span", { class: "mirror-now", style: "left:" + pct(M.NOW) + "%" }));
    var foot = h("div", { class: "mirror-foot", style: "grid-row:" + (n + 2) });
    var grid = h("div", { class: "mirror-grid" }, axis, lines);

    M.used.forEach(function (name, i) {
      var row = "grid-row:" + (i + 2);
      grid.appendChild(h("span", { class: "mirror-ico", style: row, html: icon(LANE_ICON[name]) }));
      var track = h("div", { class: "mirror-track", style: row + ";--rows:" + M.lanes[name].rows });
      M.lanes[name].forEach(function (sp) {
        var r = sp.r, it = r.it, box = spanBox(M, sp), color = catColor((it.categories || [])[0]);
        var clipped = sp.s < M.FROM;
        var style = "--c:" + color + ";--row:" + sp.row + ";left:" + box.l + "%";
        if (sp.kind !== "point") style += ";width:" + box.w + "%";
        var dim = r.mark && r.mark.classList.contains("is-dim");   // filtered out, like its bar on the big map
        r.mini = h("span", { class: "mirror-mark is-" + sp.kind + (clipped ? " is-clipped" : "") + (dim ? " is-dim" : ""), style: style });
        track.appendChild(r.mini);
        // the band across all lanes: the entry's own dates (a one-off point: its month)
        var half = sp.kind === "point" ? 0.5 : 0, bl = pct(sp.s - half);
        r.band = { l: bl, w: pct(sp.e + half) - bl };
        // an entry that starts before the axis does is cut off at its left edge:
        // a note under the chart says where it really begins
        r.cue = null;
        if (clipped) {
          r.cue = h("span", { class: "mirror-cue", style: "--c:" + color },
            sp.e <= M.FROM ? T.mirror_before(M.fromY) : T.mirror_since(parseInt(it.start, 10)));
          foot.appendChild(r.cue);
        }
      });
      grid.appendChild(track);
    });
    foot.appendChild(h("span", { class: "mirror-today" }, T.map_today));
    grid.appendChild(foot);
    mirror = { el: h("div", { class: "mirror", "aria-hidden": "true" }, grid), h: 0, timer: 0, leaving: false, leftAt: 0, from: null, lit: null };
  }

  /* an entry's mark (and its "since …" note) lit, or not */
  function mirrorLight(r, on) {
    if (r.mini) r.mini.classList.toggle("is-focus", on);
    if (r.cue) r.cue.classList.toggle("is-on", on);
  }
  /* Into the timeline, lit for r. From nothing, it fades up beside the card (the
     CSS animation starts as it enters the page); handed on from another card,
     it stays at full strength and glides across (mirrorPlace), so switching
     between cards never blinks. */
  function mirrorShow(r) {
    if (!mirror && mapM) renderMirror(mapM);
    var m = mirror, el = m && m.el, list = $("#timeline-list");
    if (!m || !list || !r.band) return;
    clearTimeout(m.timer);
    // (one that only just started to leave, e.g. Tab from one card to the next, counts as still there)
    var warm = !!el.parentNode && (!m.leaving || Date.now() - m.leftAt < 50);
    m.from = warm && m.lit !== r ? el.getBoundingClientRect() : null;
    m.leaving = false;
    el.classList.remove("is-leaving");
    el.classList.toggle("is-in", !warm);
    if (m.lit && m.lit !== r) mirrorLight(m.lit, false);
    mirrorLight(r, true);
    m.lit = r;
    el.style.setProperty("--cat", r.el.style.getPropertyValue("--cat"));
    el.style.setProperty("--bl", r.band.l + "%");
    el.style.setProperty("--bw", r.band.w + "%");
    if (el.parentNode !== list) list.appendChild(el);
  }
  /* fades out, then leaves the page and the entry is unlit (so its mark stays
     lit while the mirror fades); now: at once, no fade */
  function mirrorHide(now) {
    var m = mirror;
    if (!m || !m.el.parentNode) return;
    function gone() {
      if (m.el.parentNode) m.el.parentNode.removeChild(m.el);
      m.el.classList.remove("is-leaving");
      m.leaving = false;
      if (m.lit) mirrorLight(m.lit, false);
      m.lit = null;
    }
    if (now) { clearTimeout(m.timer); gone(); return; }
    if (m.leaving) return;
    m.leaving = true;
    m.leftAt = Date.now();
    m.el.classList.add("is-leaving");
    clearTimeout(m.timer);
    m.timer = setTimeout(gone, 140);
  }
  /* Where r's card stands, measured by showPeek and worked out for the lift: a
     projected card scales about its own centre, so any point (x, y) of it,
     counted from its top-left corner, ends up at liftX(x), liftY(y), in the
     timeline's own coordinates (which the mirror is placed in). It's taken
     from the layout (offsets), not from where the card is drawn, so a card
     still gliding to its place counts where it will be. */
  function offsetIn(el, root) {
    var x = 0, y = 0;
    while (el && el !== root) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    return { x: x, y: y };
  }
  function peekGeometry(r, ceiling) {
    var list = $("#timeline-list"), lr = list.getBoundingClientRect(), at = offsetIn(r.el, list), card = r.el.querySelector(".tl-card");
    var S = sizes(), g = { S: S, K: reduceMotion() ? 1 : S.scale,
      lw: r.el.offsetWidth, hc: r.el.offsetHeight, flap: r.details.offsetHeight,   // the entry's box, and its preview's height
      cardL: card.offsetLeft, cardW: card.offsetWidth, listW: list.offsetWidth,
      listLeft: lr.left, listTop: lr.top, ceil: ceiling,                           // the timeline on the screen, and the lowest the mirror may go up to
      vw: document.documentElement.clientWidth, vh: window.innerHeight };
    g.cx = at.x + g.lw / 2;
    g.cy = at.y + g.hc / 2;
    return g;
  }
  function liftX(g, x) { return g.cx + (x - g.lw / 2) * g.K; }
  function liftY(g, y) { return g.cy + (y - g.hc / 2) * g.K; }

  /* Where it goes: beside the card, over the neighbouring column toward the
     middle of the page, when the grid has two columns and the room is there
     (counted as it will be once the card has lifted); otherwise docked to the
     preview (see showPeek and mirrorPlace). null: too narrow a screen to be
     legible. */
  function mirrorPlan(g) {
    var w;
    if (g.cardW < g.listW * 0.7) {   // two columns, not a full-width row
      var leftColumn = g.cx < g.listW / 2;
      w = leftColumn ? g.vw - PEEK_MARGIN - (g.listLeft + liftX(g, g.lw)) - g.S.gap
                     : g.listLeft + liftX(g, 0) - g.S.gap - PEEK_MARGIN;
      w = Math.min(MIRROR_W, w);
      if (w >= MIRROR_MIN) return { at: leftColumn ? "right" : "left", w: w };
    }
    w = Math.min(MIRROR_W, g.cardW);
    return w >= MIRROR_MIN ? { at: "dock", w: w } : null;
  }
  /* Beside: level with the card's top edge. Docked: hung off the preview's far
     edge (the preview overlaps the card a little, --peek-lap) or, where the
     preview and the mirror go on opposite sides of the card, off the card's
     own edge. over: it sits above what it hangs off. Either way kept on
     screen, and below the header and the filter bar, whatever the card's own
     place. Then, if it came from another card, it glides from there
     (transform only). */
  function mirrorPlace(plan, up, over, g) {
    var m = mirror, el = m.el, S = g.S, x, y;
    if (plan.at === "dock") {
      var onPreview = up === over;
      var edge = over ? (onPreview ? S.lap - g.flap : 0)                 // the top of the preview, or of the card
                      : (onPreview ? g.hc - S.lap + g.flap : g.hc);      // the bottom of the preview, or of the card
      y = over ? liftY(g, edge) - S.dock - m.h : liftY(g, edge) + S.dock;
      x = liftX(g, g.cardL);
    } else {
      y = liftY(g, 0);
      x = plan.at === "right" ? liftX(g, g.lw) + S.gap : liftX(g, 0) - S.gap - plan.w;
    }
    y = Math.max(g.ceil - g.listTop, Math.min(y, g.vh - PEEK_MARGIN - m.h - g.listTop));
    el.setAttribute("data-at", plan.at);
    el.setAttribute("data-up", over ? "1" : "0");
    el.style.setProperty("--mw", plan.w + "px");
    el.style.left = x.toFixed(1) + "px";
    el.style.top = y.toFixed(1) + "px";
    if (!m.from) return;
    var to = el.getBoundingClientRect(), dx = m.from.left - to.left, dy = m.from.top - to.top;
    m.from = null;
    if ((Math.abs(dx) > 1 || Math.abs(dy) > 1) && el.animate && !reduceMotion()) {
      el.animate([{ transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)" }, { transform: "none" }],
        { duration: 240, easing: "cubic-bezier(.16, 1, .3, 1)" });
    }
  }

  /* Structured data (schema.org Person, WebSite, ProfilePage) is written into
     index.html by tools/build.mjs from data.js, so crawlers that don't run
     JavaScript get it too. */

  /* ------------------------------- SKILLS --------------------------------- */
  /* Each entry's text in both languages, so a skill links to the same entries
     whichever language is showing. Index-aligned with DATA.timeline. */
  var FULLTEXT = (DATA.timeline || []).map(function (it) {
    function flat(v) { return Array.isArray(v) ? v.join(" ") : (v || ""); }
    return norm(["title", "org", "summary", "highlights", "tags"].map(function (k) {
      return flat(it[k]) + " " + flat(it[k + "_fr"]);
    }).join(" "));
  });

  /* A skill becomes a filter when it matches at least one entry. Matching is
     whole-word ("RAG" must not hit "average", "Assembly" must not hit
     "assembly-line"), tries every "/"-separated alias in both languages, and
     allows a version suffix ("YOLO" finds "YOLOv5"). A label written as
     "Name (detail)" matches on "Name" only. Groups marked `link: false` in
     data.js are never linked. Keyed by the English label. */
  var SKILL_INDEX = (function () {
    var idx = {}, B = "[^a-z0-9+#-]";
    function aliases(s) {
      return String(s || "").split("(")[0].split("/")
        .map(function (a) { return norm(a.trim()); }).filter(Boolean);
    }
    function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
    (DATA.skills || []).forEach(function (g) {
      if (g.link === false) return;
      (g.items || []).forEach(function (key, i) {
        var al = aliases(key).concat(g.items_fr ? aliases(g.items_fr[i]) : []);
        var re = new RegExp("(^|" + B + ")(?:" + al.map(function (a) {
          return esc(a) + (a.length >= 3 ? "(?:v?\\d[\\d.]*)?" : "");
        }).join("|") + ")(?=" + B + "|$)");
        var count = FULLTEXT.filter(function (t) { return re.test(t); }).length;
        if (count) idx[key] = { re: re, count: count, group: g, i: i };
      });
    });
    return idx;
  })();

  var activeSkill = "";   // English label of the skill filtering the timeline, or ""
  function skillLabel(key) {
    var s = SKILL_INDEX[key];
    return s ? (tf(s.group, "items") || [])[s.i] || key : key;
  }
  function setSkill(key) {
    activeSkill = key || "";
    var chip = $("#skill-active");
    if (chip) {
      chip.hidden = !activeSkill;
      var text = activeSkill ? T.skill_chip(skillLabel(activeSkill)) : "";
      $("#skill-active-label").textContent = text;
      // the accessible name starts with the visible text
      chip.setAttribute("aria-label", activeSkill ? text + ", " + T.skill_clear : T.skill_clear_title);
      chip.title = T.skill_clear_title;
    }
    $$(".skill-link").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.skill === activeSkill ? "true" : "false");
    });
  }
  /* Clicking a skill shows exactly the entries that use it: other filters are
     cleared, the matches open, and the view moves to the first one shown.
     Clicking the active skill again clears it. */
  function pickSkill(key) {
    if (activeSkill === key) { setSkill(""); applyFilters(); return; }
    setAllChips(true);
    clearToggles();
    $("#search").value = "";
    setSkill(key);
    applyFilters();
    var shown = ordered.filter(function (r) { return !r.el.hidden; });
    shown.forEach(function (r) { setLevel(r, 2); });
    updateExpandAll();
    if (shown.length) scrollToEl(shown[0].el.closest(".tl-group") || shown[0].el);   // its group, so the heading shows
  }

  function renderSkills() {
    var grid = $("#skills-grid");
    empty(grid);   // drops the static copy from index.html
    (DATA.skills || []).forEach(function (g) {
      var n = (g.items || []).length, order = 0;
      grid.appendChild(h("div", { class: "skill-group" },
        h("h3", {},
          h("span", {}, tf(g, "group")),
          h("span", { class: "skill-count" }, String(n), h("span", { class: "sr-only" }, " " + T.skills_word))),
        h("ul", {}, (tf(g, "items") || []).map(function (label, i) {
          var key = (g.items || [])[i], s = g.link !== false && SKILL_INDEX[key], at = "--i:" + order++;
          if (!s) return h("li", { style: at }, label);
          return h("li", { class: "is-link", style: at }, h("button", {
            class: "skill-link", type: "button", dataset: { skill: key },
            "aria-pressed": activeSkill === key ? "true" : "false",
            title: T.skill_show(s.count, label),
            onclick: function () { pickSkill(key); }
          }, label));
        }))));
    });
  }

  /* ------------------------------- TERMINAL ------------------------------- */
  /* A small shell over the page, for the curious (index.html #term), opened
     from the footer's ">_ Terminal" button or the ` key. Its commands read
     the same data.js as the page (whoami, ls, grep, skills, stats…) and can
     drive it: open jumps to an entry, theme and lang switch them. A native
     modal dialog: focus stays inside, Esc closes it, and focus goes back to
     where it was. The output is a polite live region; every line is built
     as text nodes, so nothing from data.js is ever parsed as markup. */
  var TERM = {
    en: {
      boot: ["ecs-os 1.0 (tty1)", "Welcome, visitor. Type 'help' to see what this can do."],
      help: "Commands:",
      cmds: [["whoami", "who I am"], ["about", "the short version"], ["ls [all]", "key work, numbered (all: every entry)"],
             ["open <n>", "jump to entry n of the last list"], ["grep <word>", "search the timeline"], ["skills", "the ratings, as bars"],
             ["stats", "key figures"], ["contact", "how to reach me"], ["rover", "what the robot up top is doing"],
             ["theme [light|dark]", "switch the theme"], ["lang [en|fr]", "switch the language"], ["blog", "go to the blog"],
             ["clear", "clear the screen"], ["exit", "close the terminal"]],
      tip: "Tab completes a command; the arrow keys go through your history.",
      nf: function (c) { return "command not found: " + c + ". Type 'help'."; },
      noList: "No list yet: run 'ls' or 'grep <word>' first.",
      noEntry: function (n) { return "There's no entry " + n + " in the last list."; },
      opening: function (t) { return "Opening " + t + "…"; },
      grepNone: function (q) { return "No entry mentions '" + q + "'."; },
      grepUsage: "usage: grep <word>", openUsage: "usage: open <n>",
      listKey: "Key work ('open <n>' to see one, 'ls all' for everything):",
      listAll: "Every entry, most important first:",
      found: function (n, q) { return n + (n === 1 ? " entry mentions '" : " entries mention '") + q + "':"; },
      theme: function (t) { return "Theme: " + t + "."; },
      lang: "Language: English.",
      rover: ["The rover behind the hero runs a small navigation stack:",
              "  · A* plans a path on an occupancy grid (the dashed line);",
              "  · a sampling MPC tracks it: 55 predicted paths over a 1.1 s",
              "    horizon, colliding ones dropped, the best one driven (the dots);",
              "  · a 2D lidar maps the obstacles it can't otherwise see.",
              "Point anywhere in the hero to give it a goal."],
      sudo: ["visitor is not in the sudoers file. This incident will be reported…", "…to Elias, who'd be glad to hear from you:"],
      self: "Self-assessed, out of 99.", bye: "Bye."
    },
    fr: {
      boot: ["ecs-os 1.0 (tty1)", "Bienvenue. Tapez 'help' pour voir ce que ce terminal sait faire."],
      help: "Commandes :",
      cmds: [["whoami", "qui je suis"], ["about", "la version courte"], ["ls [all]", "travaux clés, numérotés (all : toutes les entrées)"],
             ["open <n>", "aller à l'entrée n de la dernière liste"], ["grep <mot>", "chercher dans le parcours"], ["skills", "les notes, en barres"],
             ["stats", "chiffres clés"], ["contact", "me joindre"], ["rover", "ce que fait le robot en haut de page"],
             ["theme [light|dark]", "changer de thème"], ["lang [en|fr]", "changer de langue"], ["blog", "aller au blog"],
             ["clear", "effacer l'écran"], ["exit", "fermer le terminal"]],
      tip: "Tab complète une commande ; les flèches parcourent l'historique.",
      nf: function (c) { return "commande introuvable : " + c + ". Tapez 'help'."; },
      noList: "Pas encore de liste : lancez d'abord 'ls' ou 'grep <mot>'.",
      noEntry: function (n) { return "Pas d'entrée " + n + " dans la dernière liste."; },
      opening: function (t) { return "Ouverture de « " + t + " »…"; },
      grepNone: function (q) { return "Aucune entrée ne mentionne « " + q + " »."; },
      grepUsage: "usage : grep <mot>", openUsage: "usage : open <n>",
      listKey: "Travaux clés ('open <n>' pour en voir un, 'ls all' pour tout) :",
      listAll: "Toutes les entrées, les plus importantes d'abord :",
      found: function (n, q) { return n + (n === 1 ? " entrée mentionne « " : " entrées mentionnent « ") + q + " » :"; },
      theme: function (t) { return "Thème : " + (t === "dark" ? "sombre" : "clair") + "."; },
      lang: "Langue : français.",
      rover: ["Le rover derrière l'en-tête fait tourner une petite pile de navigation :",
              "  · A* planifie un chemin sur une grille d'occupation (les pointillés) ;",
              "  · une MPC par échantillonnage le suit : 55 trajectoires prédites sur",
              "    1,1 s, celles qui heurtent un obstacle écartées, la meilleure suivie ;",
              "  · un lidar 2D cartographie les obstacles qu'il ne voit pas autrement.",
              "Pointez n'importe où dans l'en-tête pour lui donner un but."],
      sudo: ["visitor n'est pas dans le fichier sudoers. Cet incident sera signalé…", "…à Elias, qui serait ravi d'avoir de vos nouvelles :"],
      self: "Auto-évaluées, sur 99.", bye: "À bientôt."
    }
  };
  function initTerm() {
    var dlg = $("#term"), out = $("#term-out"), inp = $("#term-in"), form = $("#term-form"), wrap = $(".term-open-wrap");
    if (!dlg || !out || !inp || !form || typeof dlg.showModal !== "function") return;
    if (wrap) wrap.hidden = false;
    var hist = [], hpos = 0, booted = false, opener = null, lastList = [], pendingEntry = null;
    var NAMES = ["help", "whoami", "about", "ls", "open", "grep", "skills", "stats", "contact", "rover", "theme", "lang",
                 "blog", "clear", "exit", "date", "echo", "pwd", "history", "sudo"];
    function S() { return TERM[LANG] || TERM.en; }
    function line(kids, cls) {
      var p = h("p", { class: "term-l is-in" + (cls ? " " + cls : "") }, kids);
      out.appendChild(p);
      out.scrollTop = out.scrollHeight;
      return p;
    }
    function span(cls, text) { return h("span", { class: cls }, text); }
    function link(href, text, ext) {
      var a = h("a", { href: href }, text);
      if (ext) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
      return a;
    }
    function pad(s, n) { s = String(s); while (s.length < n) s += " "; return s; }
    function widest(list, field) { return Math.max.apply(null, list.map(function (x) { return String(tf(x, field)).length; })) + 2; }
    function list(recs, title) {
      lastList = recs;
      line(title, "term-dim");
      recs.forEach(function (r, i) {
        line([span("term-dim", pad("[" + (i + 1) + "]", 5)), span("term-acc", dateRange(r.it)), "  ", tf(r.it, "title"),
              tf(r.it, "org") ? span("term-dim", " · " + tf(r.it, "org")) : null]);
      });
    }
    var RUN = {
      help: function () {
        line(S().help, "term-dim");
        S().cmds.forEach(function (c) { line([span("term-acc", pad(c[0], 20)), c[1]]); });
        line(S().tip, "term-dim");
      },
      whoami: function () {
        var p = DATA.profile || {};
        line(span("term-ok", p.name || ""));
        line(tf(p, "role") || "");
        if (tf(p, "location")) line(tf(p, "location"), "term-dim");
      },
      about: function () { var p = DATA.profile || {}; line(tf(p, "tagline") || ""); line(tf(p, "summary") || "", "term-dim"); },
      ls: function (a) {
        if (a[0] === "all" || a[0] === "-a") list(sortRecords(), S().listAll);
        else list(sortRecords().filter(function (r) { return tierOf(r.it) === "key"; }), S().listKey);
      },
      open: function (a) {
        var n = parseInt(a[0], 10);
        if (!a.length || !isFinite(n)) { line(S().openUsage, "term-err"); return; }
        if (!lastList.length) { line(S().noList, "term-err"); return; }
        var r = lastList[n - 1];
        if (!r) { line(S().noEntry(n), "term-err"); return; }
        line(S().opening(tf(r.it, "title")), "term-ok");
        pendingEntry = r.id;
        setTimeout(function () { dlg.close(); }, 260);
      },
      grep: function (a) {
        var q = a.join(" ").trim();
        if (!q) { line(S().grepUsage, "term-err"); return; }
        var nq = norm(q), found = sortRecords().filter(function (r) { return hits(r.text, nq); });
        if (!found.length) { line(S().grepNone(q), "term-warn"); return; }
        list(found, S().found(found.length, q));
      },
      skills: function () {
        var rated = (DATA.skills || []).filter(function (g) { return ratingOf(g) !== null; }), w = widest(rated, "group");
        rated.forEach(function (g) {
          var v = ratingOf(g);
          line([span("term-acc", pad(tf(g, "abbr") || "", 4)), pad(tf(g, "group"), w),
                h("span", { class: "term-meter", "aria-hidden": "true", style: "--v:" + v }), " " + v]);
        });
        line(S().self, "term-dim");
      },
      stats: function () {
        var st = (DATA.profile || {}).stats || [], w = widest(st, "value");
        st.forEach(function (s) { line([span("term-acc", pad(tf(s, "value"), w)), tf(s, "label")]); });
      },
      contact: function () {
        var p = DATA.profile || {};
        if (p.email) line([span("term-dim", pad("email", 10)), link("mailto:" + p.email, p.email)]);
        if (p.linkedin) line([span("term-dim", pad("linkedin", 10)), link(p.linkedin, p.linkedin.replace(/^https?:\/\/(www\.)?/, ""), true)]);
        if (p.github) line([span("term-dim", pad("github", 10)), link(p.github, p.github.replace(/^https?:\/\//, ""), true)]);
        if (p.orcid) line([span("term-dim", pad("orcid", 10)), link(p.orcid, p.orcid.replace(/^https?:\/\//, ""), true)]);
        if (p.ieee) line([span("term-dim", pad("ieee", 10)), ieeeShort(p.ieee)]);
      },
      rover: function () { S().rover.forEach(function (t, i) { line(t, i ? "" : "term-ok"); }); },
      theme: function (a) {
        var cur = document.documentElement.getAttribute("data-theme"), next = a[0] === "light" || a[0] === "dark" ? a[0] : (cur === "dark" ? "light" : "dark");
        if (next !== cur) { switchTheme(next, $("#theme-toggle")); try { localStorage.setItem("theme", next); } catch (e) {} }
        line(S().theme(next), "term-ok");
      },
      lang: function (a) {
        var next = a[0] === "en" || a[0] === "fr" ? a[0] : (LANG === "fr" ? "en" : "fr");
        if (next !== LANG) setLang(next);
        line(S().lang, "term-ok");
      },
      blog: function () { location.href = at("blog/"); },
      clear: function () { empty(out); },
      exit: function () { line(S().bye, "term-dim"); setTimeout(function () { dlg.close(); }, 200); },
      date: function () { line(new Date().toLocaleString(LANG === "fr" ? "fr-FR" : "en-GB")); },
      echo: function (a, raw) { line(raw.replace(/^\s*echo\s?/, "")); },
      pwd: function () { line("/home/visitor"); },
      history: function () { hist.forEach(function (c, i) { line([span("term-dim", pad(i + 1, 5)), c]); }); },
      sudo: function () {
        var p = DATA.profile || {};
        line(S().sudo[0], "term-warn");
        line(S().sudo[1]);
        if (p.email) line(link("mailto:" + p.email, p.email));
      }
    };
    function run(raw) {
      var text = raw.trim();
      line([span("term-ps", "visitor@ecs:~$ "), text], "term-cmd");
      if (!text) return;
      hist.push(text); hpos = hist.length;
      var parts = text.split(/\s+/), cmd = parts[0].toLowerCase();
      if (cmd === "hire" || cmd === "hire-me") cmd = "sudo";
      if (cmd === "cls") cmd = "clear";
      if (cmd === "quit" || cmd === "q") cmd = "exit";
      if (cmd === "man" || cmd === "?") cmd = "help";
      if (RUN[cmd]) RUN[cmd](parts.slice(1), text);
      else line(S().nf(parts[0]), "term-err");
    }
    function open() {
      opener = document.activeElement;
      hidePeek();
      if (!dlg.open) dlg.showModal();
      if (!booted) { booted = true; line(S().boot[0], "term-dim"); line(S().boot[1]); }
      inp.focus();
    }
    dlg.addEventListener("close", function () {
      if (pendingEntry) {   // "open <n>": go to that entry instead of back to where we came from
        var id = pendingEntry;
        pendingEntry = null;
        setTimeout(function () { focusEntry(id); }, 30);
      } else if (opener && opener.focus && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    });
    $("#term-x").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });   // the backdrop
    form.addEventListener("submit", function (ev) { ev.preventDefault(); run(inp.value); inp.value = ""; });
    inp.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
        if (!hist.length) return;
        ev.preventDefault();
        hpos = Math.max(0, Math.min(hist.length, hpos + (ev.key === "ArrowUp" ? -1 : 1)));
        inp.value = hist[hpos] || "";
      } else if (ev.key === "Tab" && inp.value && inp.value.indexOf(" ") === -1) {
        // complete the command (an empty line lets Tab move focus as usual)
        ev.preventDefault();
        var v = inp.value.toLowerCase(), m = NAMES.filter(function (n) { return n.indexOf(v) === 0; });
        if (m.length === 1) inp.value = m[0] + " ";
        else if (m.length > 1) line(m.join("  "), "term-dim");
      }
    });
    $("#term-open").addEventListener("click", open);
    document.addEventListener("keydown", function (ev) {
      if ((ev.key !== "`" && ev.key !== "~") || ev.ctrlKey || ev.metaKey || ev.altKey || dlg.open) return;
      var el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      ev.preventDefault();
      open();
    });
    try { console.log("%c>_ Hello, fellow developer. Press ` (or click Terminal in the footer) for a shell.", "font: 600 12px ui-monospace, monospace; color: #6f9bff"); } catch (e) {}
  }

  /* -------------------------------- INIT ---------------------------------- */
  /* Motion, in one place: the intro hands over to the header mark (index.html);
     the player card is dealt into place, its ratings slide in as their bars
     fill, then it tilts under the mouse (renderCard, initCardTilt);
     cards rise in 3D as they scroll in (pure CSS, styles.css "Card motion");
     resting on a card projects it, blurring the rest (showPeek, project); a
     card's details unfold when opened (morphLevel); filtering,
     sorting and the fold glide the cards to their new places (animateLayout);
     a new view deals them in (dealIn); the map draws itself once
     (drawMapOnce); the theme spreads from its button and the language
     cross-fades (switchTheme, initLang); the header's underline follows the
     section you're in (placeInk) and a hairline under it shows how far down
     the page you are (CSS); a light follows the mouse over the Highlights,
     which tip toward it (initSpotlight). Added on top: the name settles like
     a split-flap board (flapName); the dot grid lights up around the mouse
     (initGridGlow); section headings type on, skills pop in and the footer's
     step response draws as they scroll in (pure CSS); a playhead scrubs the
     map (initScrub); the e-mail copies in a click (copyButton); a terminal
     waits behind the ` key (initTerm); and the hero's rover (rover.js, a
     separate file) plans, drives and maps where you point. Every piece has a
     reduced-motion path. */
  /* ------------------------------ NARRATION ------------------------------- */
  /* Every card, the introduction, the player card, the rover and each section
     can be read aloud. A listen button plays its clip (assets/audio, voiced
     with ElevenLabs; tools/narration) in the page's language, and a small
     player at the foot of the screen shows what is playing, with captions
     whose words light up as they are said. The captions come from
     assets/js/narration.js: each clip's cues [start, end, text], timed on the
     pauses of the recording; inside a cue the words are timed by their length.
     One clip plays at a time. The buttons, the speaking card and the player
     follow the audio element's own events (syncListen), and a frame loop
     moves the progress and the captions only while something plays. */
  var NARR = null;   // narration.js, fetched once the page works (initLater), or by a first press on a listen button
  var RING = '<svg class="listen-ring" viewBox="0 0 36 36" focusable="false"><circle class="listen-track" cx="18" cy="18" r="16"/><circle class="listen-prog" cx="18" cy="18" r="16" pathLength="100"/></svg>';
  var np = { audio: null, key: "", lang: "", title: "", clip: null, el: null, btns: [], cue: -1, said: -1, words: [], raf: 0, origin: null, speaking: null };
  var sectionListens = [];   // the buttons made once (sections, player card, rover), relabelled on a language change

  function clipFor(key) { var c = NARR && NARR[key]; return c && c[LANG] ? c[LANG] : null; }
  // v: a fingerprint of the file, so a clip recorded again has a new address
  // and no browser plays the old one from its cache
  function clipSrc(key, lang) {
    var c = NARR && NARR[key] && NARR[key][lang];
    return at("assets/audio/") + key.replace(/^entry-/, "") + "." + lang + ".mp3" + (c && c.v ? "?v=" + c.v : "");
  }
  function listenButton(key, title, label, cls, text) {
    if (NARR && !clipFor(key)) return null;   // until the list is here, every button is drawn (needNarration takes back any without a clip)
    return h("button", {
      class: "listen" + (cls ? " " + cls : ""), type: "button", "data-clip": key, "data-title": title || "",
      "aria-pressed": "false", "aria-label": label, title: text ? null : T.listen
    },
      h("span", { class: "listen-dot", "aria-hidden": "true",
        html: RING + '<span class="listen-ico is-say">' + GLYPH.speaker + '</span><span class="listen-ico is-hold">' + GLYPH.pause + "</span>" }),
      text ? h("span", { class: "listen-txt" }, text) : null);
  }
  function playing() { return !!(np.audio && np.key && !np.audio.paused && !np.audio.ended); }
  function syncListen() {
    var on = playing();
    $$(".listen").forEach(function (b) {
      var mine = !!np.key && b.getAttribute("data-clip") === np.key && np.lang === LANG;
      b.classList.toggle("is-on", mine);
      b.classList.toggle("is-playing", mine && on);
      b.setAttribute("aria-pressed", mine && on ? "true" : "false");
      if (!mine) b.style.removeProperty("--p");
    });
    np.btns = np.key ? $$('.listen[data-clip="' + np.key + '"]') : [];
    var r = np.key ? recordById[np.key] : null;
    if (np.speaking && np.speaking !== (r && r.el)) np.speaking.classList.remove("is-speaking");
    np.speaking = r && on ? r.el : null;
    if (np.speaking) np.speaking.classList.add("is-speaking");
    if (np.el) {
      np.el.classList.toggle("is-paused", !on);
      var tg = np.el.querySelector(".np-toggle");
      tg.setAttribute("aria-label", on ? T.np_pause : T.np_play);
      tg.title = on ? T.np_pause : T.np_play;
    }
    if ("mediaSession" in navigator) { try { navigator.mediaSession.playbackState = on ? "playing" : (np.key ? "paused" : "none"); } catch (e) {} }
  }
  var narrThen;   // what to do once it is here: the last press only
  function needNarration(then) {
    if (NARR) { if (then) then(); return; }
    var asked = narrThen !== undefined;
    narrThen = then || narrThen || null;
    if (asked) return;
    loadScript("assets/js/narration.js", function () {
      if (!NARR) {
        NARR = (window.NARRATION && window.NARRATION.clips) || {};
        $$(".listen[data-clip]").forEach(function (b) {
          if (clipFor(b.getAttribute("data-clip"))) return;
          var c = b.closest(".tl-card");
          if (c) c.classList.remove("has-listen");
          b.remove();
        });
      }
      if (narrThen) narrThen();
    });
  }
  function toggleListen(btn) {
    if (!NARR) {
      // Safari lets a sound start only from the tap itself, or on a player a tap has loaded: so that happens now, with nothing in it yet
      if (!np.audio) { np.audio = makeAudio(); np.audio.load(); }
      needNarration(function () { if (btn.isConnected) toggleListen(btn); });
      return;
    }
    var key = btn.getAttribute("data-clip");
    if (np.key === key && np.lang === LANG && np.audio) {
      if (np.audio.paused || np.audio.ended) resumeListen(); else np.audio.pause();
      return;
    }
    startListen(key, btn.getAttribute("data-title"), btn);
  }
  function resumeListen() {
    if (!np.audio || !np.key) return;
    if (np.audio.ended) np.audio.currentTime = 0;
    var p = np.audio.play();
    if (p && p.catch) p.catch(function (e) {
      if (e.name === "AbortError") return;                           // paused, or another clip chosen, before this one had loaded
      if (e.name === "NotAllowedError") syncListen(); else stopListen();   // not allowed without a tap: the player stays open, paused
    });
  }
  function startListen(key, title, origin) {
    var clip = clipFor(key);
    if (!clip) return;
    var a = np.audio || (np.audio = makeAudio());
    a.pause();
    np.key = key; np.lang = LANG; np.title = title || ""; np.clip = clip; np.origin = origin || null;
    np.cue = -1; np.said = -1;
    a.src = clipSrc(key, LANG);
    showPlayer();
    renderCue(clip.c[0] || null);
    mediaSession();
    resumeListen();
    syncListen();
  }
  function stopListen() {
    var had = !!np.key, back = np.el && np.el.contains(document.activeElement) ? np.origin : null;
    np.key = ""; np.clip = null;
    cancelAnimationFrame(np.raf);
    if (np.audio) { np.audio.pause(); np.audio.removeAttribute("src"); try { np.audio.load(); } catch (e) {} }
    hidePlayer();
    syncListen();
    // closed from the player: give the keyboard back to the button that started it
    if (had && back && document.contains(back) && back.offsetParent) back.focus();
  }
  function makeAudio() {
    var a = window.ecsSound || new Audio();   // (made in index.html when Listen was tapped before this file was here)
    a.preload = "auto";
    a.addEventListener("play", function () { syncListen(); loop(); });
    a.addEventListener("pause", syncListen);
    a.addEventListener("ended", function () {
      syncListen();
      tick();
      setTimeout(function () { if (np.key && np.audio.ended) stopListen(); }, 1400);   // let the last line be read
    });
    a.addEventListener("error", function () { if (np.key && a.getAttribute("src")) stopListen(); });
    return a;
  }
  function loop() {
    cancelAnimationFrame(np.raf);
    (function frame() {
      if (!playing()) return;
      tick();
      np.raf = requestAnimationFrame(frame);
    })();
  }
  /* progress of the buttons and the player, the current caption and how far
     into it the voice has got */
  function tick() {
    if (!np.key || !np.clip) return;
    var a = np.audio, d = (isFinite(a.duration) && a.duration) || np.clip.d || 1;
    var t = a.ended ? d : a.currentTime, p = Math.max(0, Math.min(1, t / d)).toFixed(4);
    np.btns.forEach(function (b) { b.style.setProperty("--p", p); });
    if (np.el) np.el.style.setProperty("--p", p);
    var cues = np.clip.c, i = 0;
    while (i + 1 < cues.length && cues[i + 1][0] <= t + 0.04) i++;
    if (i !== np.cue) { np.cue = i; renderCue(cues[i]); }
    var c = cues[i];
    if (!c || !np.words.length) return;
    var f = a.ended ? 1 : Math.max(0, Math.min(1, (t - c[0]) / Math.max(0.2, c[1] - c[0])));
    var chars = f * np.chars, n = 0;
    while (n < np.words.length && np.words[n].end <= chars + 1) n++;
    if (n !== np.said) {
      np.said = n;
      np.words.forEach(function (w, k) { w.el.classList.toggle("is-said", k < n); });
    }
  }
  function renderCue(c) {
    if (!np.el) return;
    var cap = np.el.querySelector(".np-cap");
    empty(cap);
    np.words = []; np.chars = 0; np.said = -1;
    if (!c) return;
    var acc = 0;
    String(c[2]).split(/\s+/).forEach(function (w, k) {
      if (!w) return;
      if (k) cap.appendChild(document.createTextNode(" "));
      acc += w.length + (k ? 1 : 0);
      var s = h("span", { class: "np-w" }, w);
      cap.appendChild(s);
      np.words.push({ el: s, end: acc });
    });
    np.chars = acc;
    cap.classList.remove("is-new");
    void cap.offsetWidth;   // restart the entrance of the new line
    cap.classList.add("is-new");
  }
  function buildPlayer() {
    var el = h("div", { class: "np", role: "region", "aria-label": T.np_label, hidden: "" },
      h("button", { class: "np-toggle", type: "button",
        html: '<span class="np-i is-hold">' + GLYPH.pause + '</span><span class="np-i is-go">' + GLYPH.play + "</span>" }),
      h("div", { class: "np-body" },
        h("div", { class: "np-top" },
          h("span", { class: "np-eq", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i")),
          h("span", { class: "np-title" }),
          h("span", { class: "np-voice" })),
        h("p", { class: "np-cap", "aria-hidden": "true" })),
      h("button", { class: "np-close", type: "button", html: GLYPH.close }),
      h("span", { class: "np-bar", "aria-hidden": "true" }));
    el.querySelector(".np-toggle").addEventListener("click", function () {
      if (playing()) np.audio.pause(); else resumeListen();
    });
    el.querySelector(".np-close").addEventListener("click", stopListen);
    document.body.appendChild(el);
    return el;
  }
  function labelPlayer() {
    if (!np.el) return;
    np.el.setAttribute("aria-label", T.np_label);
    var v = np.el.querySelector(".np-voice");
    empty(v);
    v.appendChild(document.createTextNode(T.np_voice));
    v.appendChild(h("span", { class: "np-by" }, " · " + T.np_by));
    var c = np.el.querySelector(".np-close");
    c.setAttribute("aria-label", T.np_stop); c.title = T.np_stop;
  }
  function showPlayer() {
    var el = np.el || (np.el = buildPlayer());
    labelPlayer();
    el.querySelector(".np-title").textContent = np.title;
    clearTimeout(el.hideTimer);
    if (el.hidden) {
      el.hidden = false;
      void el.offsetWidth;
    }
    el.classList.add("is-in");
    document.documentElement.classList.add("np-open");
    // its height, for the one thing that has to stay clear of it on a phone
    // (styles.css .to-top). Not on <html>: a variable there is inherited by
    // every element, so the whole page would be restyled
    var top = $("#to-top"), high = el.offsetHeight;
    if (top) top.style.setProperty("--np-h", high + "px");
    // what the keyboard reaches must clear it too: on a phone the back-to-top
    // button stands on top of it, elsewhere it has the corner to itself. That
    // can wait until the player is on screen, so the tap answers sooner
    cancelPad();
    np.padFrame = requestAnimationFrame(function () {
      np.padTimer = setTimeout(function () {
        if (!el.classList.contains("is-in")) return;
        document.documentElement.style.scrollPaddingBottom = "min(45vh, " + high + "px + " +
          (window.matchMedia("(max-width: 30em)").matches ? "4.5rem" : "clamp(1rem, 3vw, 2rem) + .5rem") + ")";
      }, 0);
    });
  }
  function cancelPad() { cancelAnimationFrame(np.padFrame); clearTimeout(np.padTimer); }
  function hidePlayer() {
    var el = np.el;
    if (!el || el.hidden) return;
    el.classList.remove("is-in");
    document.documentElement.classList.remove("np-open");
    cancelPad();
    document.documentElement.style.scrollPaddingBottom = "";
    clearTimeout(el.hideTimer);
    el.hideTimer = setTimeout(function () { if (!np.key) el.hidden = true; }, reduceMotion() ? 0 : 260);
  }
  // the operating system's media controls (lock screen, headset buttons)
  function mediaSession() {
    if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: np.title, artist: (DATA.profile || {}).name || "", album: T.np_label });
      navigator.mediaSession.setActionHandler("play", resumeListen);
      navigator.mediaSession.setActionHandler("pause", function () { if (np.audio) np.audio.pause(); });
      navigator.mediaSession.setActionHandler("stop", stopListen);
    } catch (e) {}
  }
  /* the buttons outside the timeline: one per section heading, and two under
     the player card (the card itself, the rover behind the hero). The hero's
     "Listen" (the introduction) is made with the call to action, renderHero. */
  function initNarration() {
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest(".listen");
      if (!b) return;
      ev.preventDefault();
      toggleListen(b);
    });
    [["highlights", "#highlights"], ["timeline", "#timeline"], ["skills", "#skills"]].forEach(function (s) {
      var h2 = $(s[1] + " .section-head h2");
      var b = h2 && listenButton("section-" + s[0], h2.textContent, "", "section-listen");
      if (!b) return;
      var row = h("div", { class: "section-title" });
      h2.parentNode.insertBefore(row, h2);
      row.appendChild(h2);
      row.appendChild(b);
      sectionListens.push({ btn: b, heading: h2 });
    });
    var vis = $(".hero-visual");
    if (vis) {
      var card = listenButton("section-card", T.listen_card, T.listen_card, "btn btn-ghost btn-sm listen-text", T.listen_card_s);
      var rover = $("#hero-fx") && listenButton("section-rover", T.listen_rover, T.listen_rover, "btn btn-ghost btn-sm listen-text", T.listen_rover_s);
      var row2 = vis.querySelector(".hero-listens") || vis.appendChild(h("div", { class: "hero-listens" }));
      fill(row2, [card, rover]);
      [["section-card", "listen_card"], ["section-rover", "listen_rover"]].forEach(function (s) {
        var b = row2.querySelector('[data-clip="' + s[0] + '"]');
        if (b) sectionListens.push({ btn: b, text: s[1] });
      });
    }
    labelListens();
    // a background tab keeps playing, as any audio player would; leaving the page stops it
    window.addEventListener("pagehide", function () { if (np.key) stopListen(); });
  }
  function labelListens() {
    sectionListens.forEach(function (s) {
      var b = s.btn, title, label;
      if (s.heading) { title = s.heading.textContent; label = T.listen_section(title); b.title = T.listen; }
      else { title = label = T[s.text]; var tx = b.querySelector(".listen-txt"); if (tx) tx.textContent = T[s.text + "_s"]; }
      b.setAttribute("data-title", title);
      b.setAttribute("aria-label", label);
    });
    labelPlayer();
  }

  /* ---------------------------- FIGURE VIEWER ----------------------------- */
  /* A card's figure thumbnails open here, full size, with the caption and
     the entry it belongs to; the arrows (and the arrow keys) step through
     that card's figures. A modal <dialog>: Escape or the backdrop closes it,
     and focus goes back to the thumbnail. A figure with a `video` plays it,
     muted and looping, with the browser's controls to pause it; under
     reduced motion it waits on its still for the play button. */
  var fv = { el: null, figs: [], i: 0, title: "" };
  function openFigure(r, i, origin) {
    var figs = (r.it.figures || []).filter(function (f) { return f && f.src; });
    if (!figs.length) return;
    var el = fv.el || (fv.el = buildViewer());
    fv.figs = figs; fv.title = tf(r.it, "title"); fv.origin = origin;
    showFigure(i, 0);
    if (!el.open) el.showModal();
  }
  function buildViewer() {
    var el = h("dialog", { class: "figv", "aria-labelledby": "figv-text" },
      h("button", { class: "figv-close", type: "button", "aria-label": T.fig_close, title: T.fig_close, html: GLYPH.close }),
      h("figure", { class: "figv-fig" },
        h("div", { class: "figv-stage" }, h("img", { class: "figv-img", alt: "" }),
          h("video", { class: "figv-vid", controls: "", loop: "", playsinline: "", preload: "none", hidden: "" })),
        h("figcaption", { class: "figv-cap" },
          h("span", { class: "figv-entry" }), h("span", { class: "figv-text", id: "figv-text" }))),
      h("div", { class: "figv-nav" },
        h("button", { class: "figv-prev", type: "button", "aria-label": T.fig_prev, title: T.fig_prev, html: GLYPH.prev }),
        h("span", { class: "figv-count" }),
        h("button", { class: "figv-next", type: "button", "aria-label": T.fig_next, title: T.fig_next, html: GLYPH.next })));
    el.querySelector(".figv-close").addEventListener("click", function () { el.close(); });
    el.querySelector(".figv-prev").addEventListener("click", function () { showFigure(fv.i - 1, -1); });
    el.querySelector(".figv-next").addEventListener("click", function () { showFigure(fv.i + 1, 1); });
    el.querySelector(".figv-vid").muted = true;   // no sound track; the attribute alone wouldn't mute a scripted element
    el.addEventListener("keydown", function (ev) {
      if (fv.figs.length < 2) return;
      if (ev.target.tagName === "VIDEO") return;   // there the arrow keys seek
      if (ev.key === "ArrowLeft") { ev.preventDefault(); showFigure(fv.i - 1, -1); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); showFigure(fv.i + 1, 1); }
    });
    // a click on the backdrop (the dialog box itself, outside its content) closes it
    el.addEventListener("click", function (ev) { if (ev.target === el) el.close(); });
    el.addEventListener("close", function () {
      stopFigureVideo();
      var o = fv.origin;
      if (o && document.contains(o)) o.focus();
    });
    document.body.appendChild(el);
    return el;
  }
  function showFigure(i, dir) {
    var n = fv.figs.length, el = fv.el;
    i = ((i % n) + n) % n;
    fv.i = i;
    var f = fv.figs[i], img = el.querySelector(".figv-img"), vid = el.querySelector(".figv-vid");
    var alt = tf(f, "alt") || tf(f, "caption") || "";
    stopFigureVideo();
    img.hidden = !!f.video;
    vid.hidden = !f.video;
    if (f.video) {
      vid.poster = at(f.src);
      vid.src = at(f.video);
      vid.setAttribute("aria-label", alt);
      if (!reduceMotion()) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    } else {
      img.src = at(f.src);
      img.alt = alt;
    }
    el.querySelector(".figv-entry").textContent = fv.title;
    el.querySelector(".figv-text").textContent = tf(f, "caption") || "";
    el.querySelector(".figv-count").textContent = (i + 1) + " / " + n;
    el.querySelector(".figv-nav").hidden = n < 2;
    var stage = el.querySelector(".figv-stage");
    stage.style.setProperty("--dir", dir || 0);
    stage.classList.remove("is-new");
    void stage.offsetWidth;
    stage.classList.add("is-new");
  }
  // pause it and let go of the file (no download carries on behind a still)
  function stopFigureVideo() {
    var vid = fv.el && fv.el.querySelector(".figv-vid");
    if (!vid || !vid.getAttribute("src")) return;
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
  }

  /* ------------------------------ AFTERWARDS ------------------------------ */
  /* What the page can do without at first is fetched once it works and the
     browser has nothing better to do: the rover, then the narration's captions. */
  function loadScript(src, then) {
    var s = document.createElement("script");
    s.src = at(src);
    if (then) ["load", "error"].forEach(function (ev) { s.addEventListener(ev, then, { once: true }); });
    document.body.appendChild(s);
  }
  function initLater() {
    function go() { loadScript("assets/js/rover.js"); needNarration(); }
    function idle() { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 300); }
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
  }

  /* ------------------------------- PRINT ---------------------------------- */
  /* Printing the home page, or saving it as a PDF, gives a two-page CV rather
     than a picture of the page: the contact details, the entries lane by lane
     (the map's lanes) with the newest first, then the skills, in the language
     on screen. It is built from data.js when the browser is about to print, so
     it costs nothing until then and can't go out of date; styles.css "Print"
     shows it in place of the page. An entry gets room by its `importance`:
     5 its summary, links and two bullets (the first two, or those its `cv` names),
     4 its summary, 3 one line.
     Importance 1 and 2 and the "personal" lane stay on the page only. */
  function renderCv() {
    var p = DATA.profile || {}, old = $("#cv"), home = $('link[rel="canonical"]'), lanes = {};
    if (old) old.remove();
    function link(u, text) { return h("a", { href: u }, text || u.replace(/^(mailto:|https?:\/\/(www\.)?)/, "").replace(/\/$/, "")); }
    function dots(parts) {   // "a · b · c", without the missing ones
      return parts.filter(Boolean).reduce(function (out, x) { return out.concat(out.length ? [" · ", x] : [x]); }, []);
    }
    (DATA.timeline || []).slice().sort(byDateIt).forEach(function (it) {
      var v = imp(it), lane = laneOf(it);
      if (v < 3 || lane === "personal") return;
      var urls = v < 5 ? [] : (it.links || []).map(function (l) { return l.url; }).filter(function (u) { return /^https?:/.test(u); });
      var all = tf(it, "highlights") || [], bullets = v < 5 ? [] : (it.cv || [1, 2]).map(function (n) { return all[n - 1]; }).filter(Boolean);
      (lanes[lane] = lanes[lane] || []).push(h("div", { class: "cv-item cv-item-" + v },
        h("div", { class: "cv-top" },
          h("div", {}, h("h3", {}, tf(it, "title")), " ",
            h("p", {}, dots([tf(it, "org"), tf(it, "location")].concat(urls.map(function (u) { return link(u); }))))),
          h("p", {}, dateRange(it))),
        v > 3 && tf(it, "summary") ? h("p", {}, tf(it, "summary")) : null,
        bullets.length ? h("ul", {}, bullets.map(function (x) { return h("li", {}, x); })) : null));
    });
    document.body.appendChild(h("div", { class: "cv", id: "cv" },
      h("div", { class: "cv-head" },
        h("div", {}, h("h1", {}, p.name || ""), h("p", { class: "cv-role" }, tf(p, "role") || "")),
        h("div", {},
          h("p", {}, dots([tf(p, "location"), p.phone && link("tel:" + p.phone.replace(/\s+/g, ""), p.phone)])),
          h("p", {}, dots([p.email && link("mailto:" + p.email), home && link(home.href)])),
          h("p", {}, dots([p.linkedin && link(p.linkedin), p.github && link(p.github)])),
          h("p", {}, dots([p.orcid && link(p.orcid), p.ieee && ieeeShort(p.ieee)])))),
      h("p", {}, [tf(p, "tagline"), tf(p, "summary")].filter(Boolean).join(" ")),
      LANES.map(function (n) { return lanes[n] ? [h("h2", {}, T.lanes[n]), lanes[n]] : null; }),
      h("h2", {}, T.skills_h),
      (DATA.skills || []).map(function (g) { return h("p", { class: "cv-skill" }, h("b", {}, tf(g, "group")), " " + (tf(g, "items") || []).join(", ")); })));
    document.documentElement.classList.add("has-cv");
  }
  window.addEventListener("beforeprint", renderCv);

  /* Everything that reads content out of data.js, re-run on a language swap.
     Anything rendered into a container here must also be in setLang()'s
     list of containers to empty. */
  function renderAll() {
    renderHero();
    renderCard();
    renderFilters();
    renderTimeline();
    renderHighlights();   // these two read the records renderTimeline builds
    renderMap();
    renderSkills();
  }

  initTheme();
  initLang();
  initMenu();
  renderAll();
  applyUrlState();
  wireControls();
  initPeek();
  applyFilters();
  if (activeSkill) {      // a shared ?skill= link opens its matches, like a click would
    records.forEach(function (r) { if (!r.el.hidden) setLevel(r, 2); });
    updateExpandAll();
  }
  initCardTilt();
  initSpotlight();
  initGridGlow();
  initTerm();
  initNarration();
  // what is below the first screen was left out until now (html.app-pending in
  // styles.css): it appears already rendered, with no static-to-interactive swap or layout shift.
  // Whatever measures the page comes after this line, so it is laid out only once
  window.ecsApp = true;   // (index.html shows the static copy if this file never gets here)
  document.documentElement.classList.remove("app-pending");
  settleMap();
  initChrome();
  if (window.ecsEarly && window.ecsEarly.isConnected) window.ecsEarly.click();   // tapped before this file was here (index.html)

  // #entry-… deep links: the cards don't exist when the browser first looks for
  // the anchor, so jump by hand, and again once web fonts have reflowed the page
  syncJumpOffset();
  window.addEventListener("resize", function () { syncJumpOffset(); updateMapEdges(); }, { passive: true });
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(syncJumpOffset);
    [$(".site-header"), $(".controls")].forEach(function (el) { if (el) ro.observe(el); });
  }
  openFromHash(true);
  settleOnEntry(location.hash.slice(1));
  initLater();
  window.addEventListener("hashchange", function () { openFromHash(false); });
  // the section links jump on their own (the browser scrolls): same need
  // (tiles and map bars see to it themselves, after they've shown the press)
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (a && !a.matches(".hl-tile, .map-mark")) realHeights();
  }, true);
  // and so is a link to a section from another page: it's followed once this one has loaded
  if (location.hash) {
    document.documentElement.classList.add("is-jumping");
    window.addEventListener("load", function () { realHeights(); }, { once: true });
  }

  /* Web fonts and late layout keep shifting the page for a moment after load,
     so keep a deep-linked card pinned under the filter bar while the page
     settles, until the visitor scrolls, taps or types themselves. */
  function settleOnEntry(id) {
    var r = recordById[id];
    if (!r) return;
    var done = false, tries = 0;
    holdUntil = Date.now() + 2500;
    realHeights();
    function stop() { done = true; }
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (t) {
      window.addEventListener(t, stop, { once: true, passive: true });
    });
    function again() { if (!done && tries++ < 12) scrollToEl(r.el, true); }
    if ("ResizeObserver" in window) {
      var ro2 = new ResizeObserver(again);
      ro2.observe(document.body);
      setTimeout(function () { ro2.disconnect(); done = true; }, 2500);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    window.addEventListener("load", again, { once: true });
  }
})();
