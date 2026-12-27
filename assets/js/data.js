/* =============================================================================
   PORTFOLIO CONTENT: edit THIS file to update your site
   =============================================================================

   You do NOT need to touch any HTML/CSS/JS to add experiences or images.
   Everything on the page is generated from the data below.

   After editing, run   node tools/build.mjs   from the project folder. It
   copies this content into index.html and fr/index.html (what visitors see
   first, and what search engines and link previews read) and updates the
   sitemap. Without it the page still works, but opens on the old text for a
   moment; a GitHub check flags it if you forget.

   ---------------------------------------------------------------------------
   HOW TO ADD A NEW TIMELINE ENTRY
   ---------------------------------------------------------------------------
   Copy one of the { ... } blocks inside the `timeline` array, paste it, and
   edit the fields. Only `title`, `start`, and `categories` are required.

   Field reference:
     title        (string)  Main line, e.g. "R&D Intern, Robotics".
     org          (string)  Company / school / organisation.
     location     (string)  "City, Country".
     start        (string)  "YYYY-MM"  (month is optional: "2025" also works),
                            or "upcoming" for something that hasn't started yet
                            (it gets its own group above the dated years).
     end          (string)  "YYYY-MM" or "present" (omit for a one-off event).
     kind         (string)  Picks the icon. One of:
                            "experience" | "education" | "project" | "research" |
                            "leadership" | "honor" | "certification" | "fitness"
                            It also picks the entry's lane on the "At a glance"
                            map: experience/research → Work & research,
                            education → Education, project → Projects,
                            leadership → Leadership, honor/certification →
                            Awards & certificates; anything in the "personal"
                            category goes to the Personal lane.
     importance   (number)  1 to 5, 5 = most important. The timeline is sorted
                            by importance by default (ties: newest first), in
                            three groups: Key work (5), Also notable (3 and 4)
                            and Other activities (1 and 2). Only Key work shows
                            at first: the rest waits behind one "Show more"
                            button, so keep 5 for about ten entries. Visitors
                            can switch to date order. Missing = 3. Change the
                            numbers freely; nothing else needs editing.
     categories   (array)   Which filters this entry belongs to. Use any of the
                            ids listed in the `categories` array further down,
                            e.g. ["research","technical"]. An entry shows up
                            whenever AT LEAST ONE of its categories is enabled.
     result       (string)  The outcome in one line, always visible under the
                            organisation (optional; meant for the Key work cards).
     cv           (array)   Which highlights the printed CV keeps, by number:
                            cv: [3, 1] (optional; the first two if missing).
                            Importance 5 only: the others print none.
     summary      (string)  One sentence, shown in the hover preview and when
                            the card is opened.
     highlights   (array)   Bullet points (optional). The first two also appear
                            in the hover preview; all of them when opened.
     tags         (array)   Small skill/keyword chips (optional).
     links        (array)   [{ label:"GitHub", url:"https://..." }] (optional).
                            Web links open in a new tab with rel="noopener";
                            add rel:"noopener noreferrer" to a link to change
                            that for it alone.
     image        (string)  "assets/images/yourphoto.jpg" (optional). Drop the
                            file in assets/images/. If it's missing, the card
                            simply shows no image and nothing breaks.
     logo         (string or array)  The organisation's logo(s), shown on a
                            white tile at the top of the opened card, e.g.
                            "assets/images/logos/usek.webp" or a list of two or
                            three for a joint lab (optional). Logos belong to
                            their organisations (see LICENSE).
     cover        (string)  A picture for the band on top of a card, beside
                            its logo(s); lower outside Key work, e.g.
                            "assets/images/covers/slam.svg" or a photo
                            (optional). Without one, only a Key work card
                            (importance 5) with a logo gets a band.
     figures      (array)   Figures shown in the opened card, as thumbnails
                            that open full size (optional), each
                            { src:"assets/images/figures/…", caption:"…", alt:"…" }
                            (+ caption_fr / alt_fr). `alt` describes the image
                            for screen readers; `caption` is the short line
                            under it. For a short animation, add
                            video:"assets/images/figures/….mp4" (H.264, no
                            sound): `src` is then its still (poster), and the
                            viewer plays the video, looping, with controls.
     featured     (boolean) true stars the entry AND shows it as a tile in the
                            Highlights row at the top of the page. Keep it to
                            about 6: the row is only useful if it's selective.
                            Featured entries should also get importance 5.
     id           (string)  Optional. Pins the entry's deep-link address
                            (#entry-<id>). Without it, one is made from the
                            title + start date, so editing the title's words
                            changes the link (punctuation changes don't).

   Each card has three levels of detail: compact (dates, title, organisation, result),
   a preview (summary, tags, first two bullets) on hover or keyboard focus,
   and everything once opened.

   ---------------------------------------------------------------------------
   FRENCH TRANSLATION (the EN / FR button)
   ---------------------------------------------------------------------------
   Any text field can have a French twin by adding the same name + "_fr":
     title  / title_fr        summary / summary_fr
     org    / org_fr          highlights / highlights_fr   (array)
     role   / role_fr         tags / tags_fr               (array)
     label  / label_fr        items / items_fr             (array, same order)
     result / result_fr       tagline / tagline_fr
     caption / caption_fr     alt / alt_fr                 (figures)
     location / location_fr   group / group_fr
     position / position_fr   abbr / abbr_fr
     value  / value_fr        pageTitle / pageDescription (+ _fr)
   If a `*_fr` field is missing, the site simply falls back to the English text,
   so nothing breaks if you only translate part of an entry.

   ---------------------------------------------------------------------------
   THE HERO: PLAYER CARD AND KEY FIGURES
   ---------------------------------------------------------------------------
   Next to your name, the hero shows a "player card" (in the spirit of FIFA
   Ultimate Team cards and NBA 2K ratings): your photo (`profile.photoCard`, or
   `profile.photo` without it), name, `profile.position`, and one rated row per
   `skills` group that has a `rating` (0 to 99) and an `abbr`. Its overall
   (OVR) is the rounded average of those ratings. Leave `rating` out of a group
   to keep it off the card.
   The ratings are a self-assessment, and the card says so.
   Under it (before it on phones), `profile.stats` are the key figures (6 fit
   the layout best).

   ---------------------------------------------------------------------------
   HOW TO ADD AN IMAGE TO AN ENTRY
   ---------------------------------------------------------------------------
   1. Put the image file in  assets/images/   (e.g. wro2025.jpg)
   2. Add  image: "assets/images/wro2025.jpg"  to that entry.
   That's it.

   ---------------------------------------------------------------------------
   THE LISTEN BUTTONS (spoken narration)
   ---------------------------------------------------------------------------
   Every card, and the intro, the player card, the rover and each section,
   has a small listen button that reads it aloud, in English or French, with
   captions. The audio is in assets/audio/ and its captions in
   assets/js/narration.js, both made with tools/narration/ (see the README).
   A card without a clip simply has no button. If you change a card's text,
   `node tools/build.mjs` reminds you that its narration is out of date.

   Style note: the site avoids em dashes. Use a comma, a colon, parentheses
   or " · " instead.
   ============================================================================= */

window.PORTFOLIO = {

  /* ------------------------------------------------------------------ */
  /*  PROFILE: the hero / header section                                 */
  /* ------------------------------------------------------------------ */
  profile: {
    name: "Elias Charbel SALAMEH",
    initials: "ecs",                       // shown (in capitals) on the player card only if the photo can't load
    photo: "assets/images/profile.jpg",   // square photo, the full size (search engines use this one)
    photoCard: "assets/images/profile-card.webp",   // the same at 204x204, for the player card in the hero (3 KB instead of 33)
    role: "CIFRE PhD Candidate at Stellantis",
    role_fr: "Doctorant CIFRE chez Stellantis",
    tagline: "Combining model-based control and AI to build smart automotive algorithms that use little energy and can be certified.",
    tagline_fr: "Alliant commande à base de modèles et IA pour concevoir des algorithmes automobiles intelligents, économes en énergie et certifiables.",
    // One sentence under the tagline. The role and tagline already say where you
    // work and what on, so this shows the hands-on breadth, with real projects.
    summary: "Hands-on experience with adaptive cruise control (MPC, safe reinforcement learning), SLAM on a quadruped robot and computer vision for car assembly lines.",
    summary_fr: "Expérience pratique : régulateur de vitesse adaptatif (MPC, apprentissage par renforcement sûr), SLAM sur robot quadrupède, vision par ordinateur pour lignes d'assemblage automobile.",
    // Short "position" line on the player card in the hero, under your name.
    position: "PhD candidate · control & AI",
    position_fr: "Doctorant · automatique & IA",
    location: "Bordeaux, France",
    // Browser-tab title and search-engine description (change them with your
    // role). `node tools/build.mjs` copies the English pair into index.html and
    // the French pair into fr/index.html.
    pageTitle: "Elias Charbel Salameh · CIFRE PhD Candidate at Stellantis",
    pageTitle_fr: "Elias Charbel Salameh · Doctorant CIFRE chez Stellantis",
    pageDescription: "CIFRE PhD candidate at Stellantis, working on robotics, control and AI for certifiable, low-consumption automotive algorithms.",
    pageDescription_fr: "Doctorant CIFRE chez Stellantis : robotique, automatique et IA pour des algorithmes automobiles certifiables et à faible consommation.",
    updated: "2026-12-27",   // "last updated on" date in the footer and the home page's sitemap <lastmod>; bump it when you edit the site
    // Contacts: edit freely. Set any to "" to hide it.
    email: "esalameh@proton.me",
    phone: "+33 7 83 75 76 69",
    github: "https://github.com/eliascharbelsalameh",
    linkedin: "https://www.linkedin.com/in/eliascharbelsalameh",
    orcid: "https://orcid.org/0009-0000-3506-9225",   // footer, printed CV and terminal, not the hero
    // IEEE membership: same places (the printed CV and the terminal use the short
    // names). Valid to December 2027: check the grade and the societies at each
    // renewal, and set `ieee` to null to hide it.
    ieee: {
      grade: "IEEE Graduate Student Member",   // the official name, in English on the French page too
      number: "98688735",
      societies: [
        { name: "Robotics & Automation", abbr: "RAS", full: "IEEE Robotics and Automation Society", url: "https://www.ieee-ras.org/" },
        { name: "Control Systems", abbr: "CSS", full: "IEEE Control Systems Society", url: "https://ieeecss.org/" },
        { name: "Vehicular Technology", abbr: "VTS", full: "IEEE Vehicular Technology Society", url: "https://vtsociety.org/" }
      ]
    },
    // CV / résumé. Drop the PDF in assets/ and point here (e.g. "assets/cv-elias-charbel-salameh.pdf")
    // to get a "Download CV" button in the hero and the footer. Leave "" to hide it.
    cv: "",
    // Key figures shown under the hero, three per row (two on phones), so a
    // multiple of 3 (and of 2) keeps the rows full: 6 is ideal. `value_fr`
    // is optional, for French number formatting (5,0 instead of 5.0).
    // Labels are in sentence case.
    stats: [
      { value: "990/990", label: "TOEIC English (C1)", label_fr: "TOEIC anglais (C1)" },
      { value: "5.0/5.0", value_fr: "5,0/5,0", label: "Master's GPA (excellent)", label_fr: "Moyenne de master (excellent)" },
      { value: "NVIDIA Certified", label: "AI Model & Application Development" },   // the official name stays in English
      { value: "42", label: "Judges led at WRO 2025", label_fr: "Juges encadrés à la WRO 2025" },
      { value: "3", label: "Languages: English C1, French C1 (professional), Arabic (native)", label_fr: "Langues : anglais C1, français C1 (professionnel), arabe (langue maternelle)" },
      { value: "166 kg", label: "Squat, one-rep max", label_fr: "Squat, record sur une répétition" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /*  CATEGORIES: the filter buttons (id, label, colour)                 */
  /*  Add a new category here, then use its `id` in any entry.           */
  /*  Colours are drawn as icons, dots and map bars on both the white    */
  /*  (light) and the navy (dark) card, so each one is a mid-tone that   */
  /*  keeps 3:1 contrast on both. They also avoid the site's link blue   */
  /*  (#2563eb), the "Ongoing" green and the Highlights gold, so a       */
  /*  category never looks like a button or a status. Keep that in mind  */
  /*  if you change one.                                                 */
  /* ------------------------------------------------------------------ */
  categories: [
    { id: "research",            label: "Research",        label_fr: "Recherche",          color: "#9333ea" },
    { id: "technical",           label: "Technical",       label_fr: "Technique",          color: "#0891b2" },
    { id: "academic",            label: "Academic",        label_fr: "Académique",         color: "#0f766e" },
    { id: "project-management",  label: "Project Mgmt",    label_fr: "Gestion de projet",  color: "#d946ef" },
    { id: "leadership",          label: "Leadership",      label_fr: "Leadership",         color: "#ea580c" },
    { id: "volunteering",        label: "Volunteering",    label_fr: "Bénévolat",          color: "#4d7c0f" },
    { id: "community",           label: "Community",       label_fr: "Communauté",         color: "#ef4444" },
    { id: "award",               label: "Awards & Honors", label_fr: "Prix & distinctions", color: "#a16207" },
    { id: "personal",            label: "Personal",        label_fr: "Personnel",          color: "#db2777" }
  ],

  /* ------------------------------------------------------------------ */
  /*  TIMELINE: your efforts (any order; the site sorts them)            */
  /* ------------------------------------------------------------------ */
  timeline: [

    /* ---- Current / 2026 ------------------------------------------- */
    {
      cover: "assets/images/covers/nvidia-badge.webp",
      title: "NVIDIA-Certified Associate: AI Model & Application Development",
      title_fr: "NVIDIA-Certified Associate: AI Model & Application Development",   // official name, kept in English
      org: "NVIDIA",
      logo: "assets/images/logos/nvidia.webp",
      start: "2026-12",
      kind: "certification",
      importance: 5,
      categories: ["technical"],
      result: "Agentic AI, LLM inference, RAG, physical AI",
      result_fr: "IA agentique, inférence de LLM, RAG, IA physique",
      cv: [2, 3],
      summary: "NVIDIA certification in building, customizing and deploying AI applications, from agentic AI and LLM inference to infrastructure sizing and physical AI.",
      summary_fr: "Certification NVIDIA en création, personnalisation et déploiement d'applications d'IA, de l'IA agentique et l'inférence de LLM au dimensionnement d'infrastructure et à l'IA physique.",
      highlights: [
        "Associate-level NVIDIA certification focused on how modern AI applications are built, customized and deployed.",
        "Topics: agentic AI, LLM inference optimization, data preparation and data flywheels, retrieval-augmented generation (RAG), model customization, AI models, NVIDIA AI Enterprise and Blueprints, infrastructure sizing, and physical AI.",
        "Exam NCA-AMAD, certification ID 205125438. Issued December 23, 2026, valid through December 23, 2028."
      ],
      highlights_fr: [
        "Certification NVIDIA de niveau Associate, centrée sur la création, la personnalisation et le déploiement des applications d'IA modernes.",
        "Thèmes : IA agentique, optimisation de l'inférence des LLM, préparation des données et data flywheels, génération augmentée par récupération (RAG), personnalisation de modèles, modèles d'IA, NVIDIA AI Enterprise et Blueprints, dimensionnement d'infrastructure et IA physique.",
        "Examen NCA-AMAD, identifiant de certification 205125438. Délivrée le 23 décembre 2026, valable jusqu'au 23 décembre 2028."
      ],
      tags: ["Agentic AI", "LLM Inference", "RAG", "Fine-tuning", "Data Flywheel", "NVIDIA AI Enterprise", "Physical AI"],
      tags_fr: ["IA agentique", "Inférence de LLM", "RAG", "Fine-tuning", "Data flywheel", "NVIDIA AI Enterprise", "IA physique"],
      figures: [
        { src: "assets/images/figures/nvidia-certification/certificate.webp",
          caption: "The certificate, issued December 23, 2026",
          caption_fr: "Le certificat, délivré le 23 décembre 2026",
          alt: "NVIDIA-Certified Associate certificate in AI Model & Application Development, awarded to Elias Charbel Salameh",
          alt_fr: "Certificat NVIDIA-Certified Associate en AI Model & Application Development, décerné à Elias Charbel Salameh" }
      ],
      links: [
        { label: "Verify the certification", label_fr: "Vérifier la certification",
          url: "https://credential.nvidia.com/9b1b6489-0292-4138-8218-f55897ad243e",
          rel: "noopener noreferrer" }
      ]
    },
    {
      cover: "assets/images/covers/startup.svg",
      title: "IEEE RAS IAB Startups & Entrepreneurship (volunteer)",
      title_fr: "IEEE RAS IAB Startups & Entrepreneurship (volontariat)",
      org: "IEEE Robotics and Automation Society",
      org_fr: "IEEE Robotics and Automation Society",
      logo: "assets/images/logos/ieee-ras.webp",
      location: "Remote",
      location_fr: "À distance",
      start: "2026-07", end: "present",
      kind: "leadership",
      importance: 3,
      categories: ["leadership", "project-management", "volunteering", "community"],
      featured: false,
      summary:
        "The Industrial Activities board is responsible for all industrial related matters and the growth of the industrial community within RAS, both by promoting the participation of industrial partners in current activities and thus creating more links with academics, and by proposing new actions beneficial to this community.",
      summary_fr:
        "Le comité des Activités Industrielles est responsable de toutes les questions liées à l'industrie et du développement de la communauté industrielle au sein de RAS, à la fois en favorisant la participation des partenaires industriels aux activités en cours, créant ainsi davantage de liens avec le monde académique, et en proposant de nouvelles actions bénéfiques pour cette communauté.",
      tags: ["Leadership", "Entrepreneurship", "Partnerships", "Events"],
      tags_fr: ["Leadership", "Entrepreneuriat", "Partenariats", "Événements"]
    },
    {
      cover: "assets/images/covers/lead.svg",
      title: "IEEE Young Professionals R8 LEAD 2.0 Program",
      title_fr: "Programme IEEE Young Professionals R8 LEAD 2.0",
      org: "IEEE Region 8",
      org_fr: "IEEE Région 8",
      logo: "assets/images/logos/ieee-region-8.webp",
      location: "Remote",
      location_fr: "À distance",
      start: "2026-05", end: "2026-07",
      kind: "leadership",
      importance: 2,
      categories: ["leadership", "volunteering", "community"],
      featured: false,
      summary:
        "Leadership development and networking program for IEEE Young Professionals in Region 8.",
      summary_fr:
        "Programme de développement du leadership et de réseautage pour les Young Professionals IEEE de la Région 8.",
      highlights: [
        "IEEE R8 YP Member Activities.",
        "IEEE MGA YP Opportunities.",
        "IEEE vTools","IEEE Collabratec.",
        "IEEE Volunteer Ethics.",
        "Leadership sessions."
      ],
      highlights_fr: [
        "Activités pour les membres IEEE R8 YP.",
        "Opportunités IEEE MGA YP.",
        "IEEE vTools", "IEEE Collabratec.",
        "Éthique du bénévolat IEEE.",
        "Sessions de leadership."
      ],
      tags: ["Leadership", "Community", "Partnerships", "Events"],
      tags_fr: ["Leadership", "Communauté", "Partenariats", "Événements"]
    }
    ,{
      cover: "assets/images/covers/phd.svg",
      title: "CIFRE PhD: Mixed AI / Control for Embedded Automotive Algorithms",
      title_fr: "Doctorat CIFRE : approches hybrides IA / automatique pour l'embarqué automobile",
      org: "Stellantis / IMS Bordeaux",
      logo: ["assets/images/logos/stellantis.svg", "assets/images/logos/ims-bordeaux.webp"],
      location: "Talence, France",
      start: "2026-12", end: "present",
      kind: "research",
      importance: 5,
      categories: ["research", "academic", "technical"],
      featured: true,
      result: "Industry-funded doctorate on low-consumption, certifiable algorithms",
      result_fr: "Thèse financée par l'industrie, sur des algorithmes certifiables et à faible consommation",
      summary:
        "Industry-funded (CIFRE) doctorate with Stellantis and the IMS laboratory, on mixed " +
        "AI / model-based approaches for low-consumption, certifiable embedded smart " +
        "automotive algorithms.",
      summary_fr:
        "Doctorat CIFRE avec Stellantis et le laboratoire IMS, portant sur des approches " +
        "hybrides IA / automatique pour des algorithmes embarqués intelligents, certifiables " +
        "et à faible consommation pour l'automobile.",
      tags: ["CIFRE", "Embedded AI", "Certifiability", "Automotive", "Control Systems"],
      tags_fr: ["CIFRE", "IA embarquée", "Certifiabilité", "Automobile", "Automatique"],
      links: [
        { label: "IMS, integration lab (CNRS / Univ. Bordeaux / Bordeaux INP)",
          label_fr: "IMS, laboratoire de l'Intégration du Matériau au Système (CNRS / Univ. Bordeaux / Bordeaux INP)",
          url: "https://www.ims-bordeaux.fr/" },
        { label: "Stellantis, global automotive manufacturer",
          label_fr: "Stellantis, constructeur automobile mondial",
          url: "https://www.stellantis.com/" },
        // the work address: only on this card (the site's contact e-mail stays the personal one)
        { label: "Work e-mail: eliascharbel.salameh@stellantis.com",
          label_fr: "E-mail professionnel : eliascharbel.salameh@stellantis.com",
          url: "mailto:eliascharbel.salameh@stellantis.com" }
      ]
    }
    ,{
      cover: "assets/images/covers/chip.svg",
      title: "R&D Engineer, Embedded AI & Control (CDD)",
      title_fr: "Ingénieur R&D, IA embarquée & automatique (CDD)",
      org: "ADERA",
      logo: "assets/images/logos/adera.webp",
      location: "Bordeaux, France",
      start: "2026-09", end: "2026-11",
      kind: "experience",
      importance: 4,   // the PhD card tells the same story (same supervisors, same project)
      categories: ["research", "technical"],
      featured: false,
      summary:
        "Mixed AI / model-based approaches for low-consumption, certifiable embedded " +
        "smart automotive algorithms.",
      summary_fr:
        "Approches hybrides IA / automatique pour la synthèse d'algorithmes embarqués " +
        "intelligents, certifiables et à faible consommation pour l'automobile.",
      highlights: [
        "Same supervisors and same research project as the CIFRE doctorate with Stellantis and IMS that followed it: the thesis work, started ahead of time."
      ],
      highlights_fr: [
        "Mêmes encadrants et même projet de recherche que le doctorat CIFRE avec Stellantis et l'IMS qui a suivi : les travaux de thèse, engagés en amont."
      ],
      tags: ["Embedded AI", "Certifiability", "Automotive", "Energy Efficiency", "Control Systems"],
      tags_fr: ["IA embarquée", "Certifiabilité", "Automobile", "Efficacité énergétique", "Automatique"]
    }
    ,{
      cover: "assets/images/covers/linear.svg",
      title: "Teaching Assistant (vacataire), Linear Systems Dynamics (TP)",
      title_fr: "Chargé de TP (vacataire), dynamique des systèmes linéaires",
      org: "Université de Bordeaux",
      logo: "assets/images/logos/universite-de-bordeaux.webp",
      location: "Talence, France",
      start: "2026-09", end: "present",
      kind: "experience",
      importance: 5,
      categories: ["academic", "technical", "leadership"],
      result: "75 students in 3 groups, 27 hours of labs",
      result_fr: "75 étudiants en 3 groupes, 27 heures de TP",
      cv: [3, 1],
      summary:
        "Leading hands-on lab sessions (TP) for the course “Dynamique des Systèmes Linéaires”.",
      summary_fr:
        "Encadrement de séances de travaux pratiques (TP) du cours « Dynamique des Systèmes Linéaires ».",
      highlights: [
        "Guide students through modelling, time- and frequency-domain analysis and stability of linear systems.",
        "Run the lab sessions in simulation with MATLAB/Simulink.",
        "27 hours of lab teaching across 3 groups of 25 students (75 students in total)."
      ],
      highlights_fr: [
        "Accompagnement des étudiants sur la modélisation, l'analyse temporelle et fréquentielle et la stabilité des systèmes linéaires.",
        "Animation des séances de TP en simulation sous MATLAB/Simulink.",
        "27 heures de TP réparties sur 3 groupes de 25 étudiants (75 étudiants au total)."
      ],
      tags: ["Teaching", "Linear Systems", "Control", "MATLAB/Simulink", "Mentoring"],
      tags_fr: ["Enseignement", "Systèmes linéaires", "Automatique", "MATLAB/Simulink", "Mentorat"]
    }
    ,{
      cover: "assets/images/covers/judo.svg",
      title: "Judo",
      title_fr: "Judo",
      org: "Arts Martiaux Pessac Madran",
      start: "2026-10", end: "present",
      kind: "fitness",
      importance: 2,
      categories: ["personal"],
      tags: ["Judo", "Martial arts", "Discipline"],
      tags_fr: ["Judo", "Arts martiaux", "Discipline"]
    }
    ,{
      cover: "assets/images/covers/acc.svg",
      title: "R&D Intern, Robotics & Intelligent Systems",
      title_fr: "Stagiaire R&D, robotique & systèmes intelligents",
      org: "OpenLab Stellantis–IMS–SANPSY",
      logo: ["assets/images/logos/stellantis.svg", "assets/images/logos/ims-bordeaux.webp", "assets/images/logos/sanpsy.webp"],
      location: "Bordeaux, France",
      start: "2026-02", end: "2026-07",
      kind: "experience",
      importance: 5,
      categories: ["research", "technical","academic"],
      featured: true,
      result: "Adaptive cruise control, in simulation: robust MPC and reinforcement learning compared, then a Safe-RL controller",
      result_fr: "Régulateur de vitesse adaptatif, en simulation\u00a0: MPC robuste et apprentissage par renforcement comparés, puis un contrôleur Safe-RL",
      cv: [2, 3, 4],
      summary:
        "Improvement of Adaptive Cruise Control (ACC) under uncertainty for connected " +
        "automated vehicles, blending robust control with learning.",
      summary_fr:
        "Amélioration du régulateur de vitesse adaptatif (ACC) sous incertitude pour les " +
        "véhicules connectés et automatisés, en combinant commande robuste et apprentissage.",
      highlights: [
        "Researched a mixed control approach, combining AI and model-based methods, for ACC under uncertainty within ADAS for connected automated vehicles (CAV).",
        "Implemented and benchmarked robust MPC, soft-constrained MPC and reinforcement learning across varied speed profiles (MATLAB/Simulink, Python, SCANeR studio, C).",
        "Developed a mixed Safe-RL ACC with Control Barrier Functions (SFRL-ACC + CBF).",
        "Validated each approach in simulation on common speed profiles with cruise speeds, speed changes in wide ranges, and sudden braking."
      ],
      highlights_fr: [
        "Recherche d'une approche de commande mixte, entre IA et méthodes à base de modèles, pour l'ACC sous incertitude dans les ADAS des véhicules connectés et automatisés (CAV).",
        "Implémentation et évaluation comparative de MPC robuste, MPC à contraintes souples et apprentissage par renforcement sur divers profils de vitesse (MATLAB/Simulink, Python, SCANeR studio, C).",
        "Développement d'un ACC mixte Safe-RL avec fonctions barrières de contrôle (SFRL-ACC + CBF).",
        "Validation de chaque approche en simulation sur les mêmes profils de vitesse (croisière, fortes variations, freinage brusque)."
      ],
      tags: ["MPC", "Reinforcement Learning", "Control Barrier Functions", "ADAS", "SCANeR studio", "MATLAB/Simulink"],
      tags_fr: ["MPC", "Apprentissage par renforcement", "Fonctions barrières de contrôle", "ADAS", "SCANeR studio", "MATLAB/Simulink"]
    },
    {
      cover: "assets/images/covers/rendezvous.svg",
      title: "Cooperative Control of 6 Robots in Rendezvous",
      title_fr: "Commande coopérative de 6 robots en rendez-vous",
      org: "UTC, Control of Autonomous Cooperative Robots",
      org_fr: "UTC, Commande de robots coopératifs autonomes",
      logo: "assets/images/logos/utc.svg",
      location: "Compiègne, France",
      start: "2025-11", end: "2026-01",
      kind: "project",
      importance: 4,
      categories: ["research", "technical", "academic"],
      summary: "Designed a distributed control scheme driving six robots to a common rendezvous.",
      summary_fr: "Conception d'une commande distribuée amenant six robots à un rendez-vous commun.",
      highlights: [
        "Multi-agent control design for consensus / rendezvous of six mobile robots.",
        "Studied stability and convergence of cooperative control laws."
      ],
      highlights_fr: [
        "Conception d'une commande multi-agents pour le consensus / rendez-vous de six robots mobiles.",
        "Étude de la stabilité et de la convergence des lois de commande coopérative."
      ],
      tags: ["Multi-agent control", "Consensus", "Cooperative robotics"],
      tags_fr: ["Commande multi-agents", "Consensus", "Robotique coopérative"]
    },
    {
      cover: "assets/images/covers/quad.svg",
      title: "Quadcopter Trajectory Tracking with Backstepping Control",
      title_fr: "Suivi de trajectoire d'un quadricoptère par commande backstepping",
      org: "UTC, Control of Autonomous Cooperative Robots",
      org_fr: "UTC, Commande de robots coopératifs autonomes",
      logo: "assets/images/logos/utc.svg",
      location: "Compiègne, France",
      start: "2025-11", end: "2026-01",
      kind: "project",
      importance: 5,
      categories: ["research", "technical", "academic"],
      result: "In simulation: joins its 3D path in about 5\u00a0s from 10\u00a0m away on each axis, then three drones fly in formation",
      result_fr: "En simulation : trajectoire 3D rejointe en 5\u00a0s environ depuis 10\u00a0m sur chaque axe, puis trois drones en formation",
      summary: "Modelled a quadcopter with quaternions and flew it along 3D paths with a backstepping controller, alone and in a three-drone formation.",
      summary_fr: "Modélisation d'un quadricoptère par quaternions et suivi de trajectoires 3D par commande backstepping, seul puis en formation de trois drones.",
      highlights: [
        "Quaternion model of the quadcopter (no gimbal-lock singularities) and a backstepping control law with a Lyapunov stability proof, simulated in MATLAB.",
        "Tracked a fixed point, a cylinder, a rising spiral and a rising figure-eight (lemniscate), from near and far starts, with different gains and with noise on the states.",
        "Leader-follower formation of three quadcopters, based on consensus, with offsets that keep a safe distance.",
        "Team project with Stefano Musso Piantelli."
      ],
      highlights_fr: [
        "Modèle du quadricoptère par quaternions (sans singularités de blocage de cardan) et loi de commande backstepping avec preuve de stabilité de Lyapunov, simulés sous MATLAB.",
        "Suivi d'un point fixe, d'un cylindre, d'une spirale ascendante et d'un huit ascendant (lemniscate), depuis des départs proches et lointains, avec différents gains et du bruit sur les états.",
        "Formation meneur-suiveurs de trois quadricoptères, fondée sur le consensus, avec des décalages qui maintiennent une distance de sécurité.",
        "Projet en binôme avec Stefano Musso Piantelli."
      ],
      tags: ["Backstepping", "Quadcopter", "Quaternions", "Lyapunov", "Multi-agent control", "MATLAB"],
      tags_fr: ["Backstepping", "Quadricoptère", "Quaternions", "Lyapunov", "Commande multi-agents", "MATLAB"],
      figures: [
        { src: "assets/images/figures/quadcopter-backstepping/lemniscate-flight.webp",
          video: "assets/images/figures/quadcopter-backstepping/lemniscate-flight.mp4",
          caption: "Animation: the drone (blue) joins the rising figure-eight (green dashes) and follows it; its flown path is in red",
          caption_fr: "Animation : le drone (en bleu) rejoint le huit ascendant (tirets verts) et le suit ; sa trajectoire réelle est en rouge",
          alt: "MATLAB 3D animation, 13 seconds: a blue dot leaves a point off to the side, joins a dashed green figure-eight that climbs about 6 metres, and traces it in red.",
          alt_fr: "Animation 3D MATLAB, 13 secondes : un point bleu part d'un point à l'écart, rejoint un huit en tirets verts qui monte d'environ 6 mètres, et le trace en rouge." },
        { src: "assets/images/figures/quadcopter-backstepping/lemniscate-tracking.webp",
          caption: "Starting 10 m away on every axis, the drone (red) is on its path (green dashes) within about 5 s",
          caption_fr: "Parti à 10 m sur chaque axe, le drone (en rouge) est sur sa trajectoire (tirets verts) en 5 s environ",
          alt: "Three plots of x, y and z against time over 40 seconds: the red simulated position starts at 10 metres on each axis, drops onto the dashed green desired path within about 5 seconds, then follows it closely.",
          alt_fr: "Trois courbes de x, y et z en fonction du temps sur 40 secondes : la position simulée, en rouge, part de 10 mètres sur chaque axe, rejoint la consigne en tirets verts en 5 secondes environ, puis la suit de près." },
        { src: "assets/images/figures/quadcopter-backstepping/formation-flight.webp",
          caption: "Three quadcopters in a leader-follower formation, flying the same figure-eight side by side",
          caption_fr: "Trois quadricoptères en formation meneur-suiveurs, sur le même huit, côte à côte",
          alt: "MATLAB 3D plot after 40 seconds: a red leader and blue and green followers each trace the same climbing figure-eight, offset from one another, after converging from separate starts.",
          alt_fr: "Graphique 3D MATLAB après 40 secondes : un meneur rouge et deux suiveurs, bleu et vert, tracent chacun le même huit ascendant, décalés les uns des autres, après avoir convergé depuis des départs séparés." }
      ],
      links: [{ label: "GitHub", url: "https://github.com/eliascharbelsalameh/Quadcopter_Backstepping_Control" }]
    },
    {
      cover: "assets/images/covers/rise.svg",
      title: "RISE for Collaboration: Research Program",
      title_fr: "RISE for Collaboration : programme de recherche",
      org: "RISE",
      location: "Remote",
      location_fr: "À distance",
      start: "2026-04",
      end: "2026-05",
      kind: "certification",
      importance: 2,
      categories: ["research"],
      summary: "Completed the RISE for Collaboration research program.",
      summary_fr: "Programme de recherche RISE for Collaboration validé."
    },

    /* ---- 2025 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/arm.svg",
      title: "M.Sc. · Complex Systems Eng.: Automation & Robotics of Intelligent Systems",
      title_fr: "M2 · Ingénierie des systèmes complexes : Automatique & Robotique des Systèmes Intelligents",
      org: "Université de Technologie de Compiègne (UTC)",
      logo: "assets/images/logos/utc.svg",
      location: "Compiègne, France",
      start: "2025-09", end: "2026-09",
      kind: "education",
      importance: 5,
      categories: ["academic", "research"],
      featured: true,
      result: "GPA 5.0/5.0, highest honors, double degree with USEK",
      result_fr: "Moyenne 5,0/5,0, félicitations du jury, double diplôme avec l'USEK",
      summary: "Double-degree M2 with USEK, GPA 5.0/5.0, highest honors. Research-project lead.",
      summary_fr: "Double diplôme M2 avec l'USEK, moyenne 5,0/5,0, félicitations du jury. Responsable de projet de recherche.",
      highlights: [
        "Led a research project on hyperdimensional computing applied to neuromorphic vision.",
        "Coursework: advanced control of dynamic systems, control of cooperative autonomous robots, estimation for robotic navigation, robotic vision, systems-of-systems, modeling & propagation of uncertainty, optimization, biomimicry."
      ],
      highlights_fr: [
        "Pilotage d'un projet de recherche sur le calcul hyperdimensionnel appliqué à la vision neuromorphique.",
        "Cours : commande avancée des systèmes dynamiques, commande de robots coopératifs autonomes, estimation pour la navigation robotique, vision robotique, systèmes de systèmes, modélisation & propagation de l'incertitude, optimisation, biomimétisme."
      ],
      tags: ["Robotics", "Control", "Estimation", "Optimization", "Robotic Vision"],
      tags_fr: ["Robotique", "Commande", "Estimation", "Optimisation", "Vision robotique"]
    },
    {
      cover: "assets/images/covers/hdc.svg",
      title: "Hyperdimensional Computing for Neuromorphic Vision",
      title_fr: "Calcul hyperdimensionnel pour la vision neuromorphique",
      org: "UTC, Research Project (lead)",
      org_fr: "UTC, projet de recherche (responsable)",
      logo: "assets/images/logos/utc.svg",
      location: "Compiègne, France",
      start: "2025-09", end: "2026-01",
      kind: "research",
      importance: 4,
      categories: ["research", "academic"],
      featured: false,
      summary: "Led research into hyperdimensional computing applied to event-based / neuromorphic vision.",
      summary_fr: "Pilotage d'une recherche sur le calcul hyperdimensionnel appliqué à la vision évènementielle / neuromorphique.",
      highlights: [
        "Investigated HDC representations for spatio-temporal, event-based vision.",
        "Project lead: scoping, literature, and experimental direction."
      ],
      highlights_fr: [
        "Étude des représentations HDC pour la vision évènementielle spatio-temporelle.",
        "Responsable du projet : cadrage, état de l'art et orientation expérimentale."
      ],
      tags: ["Hyperdimensional Computing", "Neuromorphic Vision", "Event-based Vision"],
      tags_fr: ["Calcul hyperdimensionnel", "Vision neuromorphique", "Vision évènementielle"]
    },
    {
      cover: "assets/images/covers/scholarship.svg",
      logo: "assets/images/logos/french-flag.svg",
      title: "FORSA: French Government Excellence Scholarship",
      title_fr: "FORSA : bourse d'excellence du gouvernement français",
      org: "French Government",
      org_fr: "Gouvernement français",
      location: "France",
      start: "2025-08", end: "2026-08",
      kind: "honor",
      importance: 5,
      categories: ["award", "academic"],
      featured: false,
      result: "Competitive scholarship for graduate study in France",
      result_fr: "Bourse sélective pour des études supérieures en France",
      summary: "Awarded the competitive FORSA excellence scholarship for graduate study in France.",
      summary_fr: "Lauréat de la bourse d'excellence FORSA, attribuée sur sélection, pour des études supérieures en France."
    },
    {
      cover: "assets/images/covers/wro.svg",
      title: "Head of Judges, World Robot Olympiad (WRO) Lebanon 2025",
      title_fr: "Responsable des juges, World Robot Olympiad (WRO) Liban 2025",
      org: "World Robot Olympiad Lebanon",
      org_fr: "World Robot Olympiad Liban",
      logo: "assets/images/logos/wro.webp",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2025-07",
      kind: "leadership",
      importance: 5,
      categories: ["leadership", "volunteering", "community"],
      featured: true,
      result: "42 judges led across every category, third year in a row as a judge",
      result_fr: "42 juges encadrés dans toutes les catégories, troisième année consécutive comme juge",
      summary: "Led and coordinated 42 judges across all categories of the national robotics olympiad.",
      summary_fr: "Encadrement et coordination de 42 juges dans toutes les catégories de l'olympiade nationale de robotique.",
      highlights: [
        "Managed 42 judges across every competition category.",
        "Capped three consecutive years judging the WRO national competition."
      ],
      highlights_fr: [
        "Gestion de 42 juges dans toutes les catégories de la compétition.",
        "Troisième année consécutive comme juge de la compétition nationale WRO."
      ],
      tags: ["Judging", "Event leadership", "Robotics"],
      tags_fr: ["Arbitrage", "Direction d'événement", "Robotique"]
    },
    {
      cover: "assets/images/covers/slam.svg",
      title: "Final Year Project: SLAM on Unitree AlienGo",
      title_fr: "Projet de fin d'études : SLAM sur Unitree AlienGo",
      org: "USEK, Robotics Department",
      org_fr: "USEK, Département de robotique",
      logo: "assets/images/logos/usek.webp",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2025-02", end: "2025-05",
      kind: "project",
      importance: 5,
      categories: ["research", "technical", "academic"],
      featured: true,
      result: "Preliminary SLAM on a quadruped robot, fusing 3D LiDAR, IMU and a depth camera (ROS1)",
      result_fr: "SLAM sur robot quadrupède, implémentation préliminaire\u00a0: fusion LiDAR 3D, centrale inertielle et caméra de profondeur (ROS1)",
      summary: "Studied and implemented a SLAM pipeline for autonomous navigation of a quadruped robot.",
      summary_fr: "Étude et implémentation d'une chaîne SLAM pour la navigation autonome d'un robot quadrupède.",
      highlights: [
        "Study and preliminary implementation of a SLAM algorithm (ROS1) on the Unitree AlienGo quadruped.",
        "Fused 3D LiDAR, IMU and an Intel RealSense D435i depth camera to improve navigation robustness and performance."
      ],
      highlights_fr: [
        "Étude et implémentation préliminaire d'un algorithme SLAM (ROS1) sur le quadrupède Unitree AlienGo.",
        "Fusion d'un LiDAR 3D, d'une centrale inertielle (IMU) et d'une caméra de profondeur Intel RealSense D435i pour améliorer la robustesse et les performances de navigation."
      ],
      tags: ["SLAM", "ROS1", "3D LiDAR", "RealSense D435i", "Quadruped"],
      tags_fr: ["SLAM", "ROS1", "LiDAR 3D", "RealSense D435i", "Quadrupède"]
    },
    {
      cover: "assets/images/covers/detect.svg",
      title: "Machine Learning & Computer Vision Intern",
      title_fr: "Stagiaire en apprentissage automatique & vision par ordinateur",
      org: "inmind.ai academy",
      logo: "assets/images/logos/inmind-ai.svg",
      location: "Mkalles, Lebanon",
      location_fr: "Mkalles, Liban",
      start: "2025-02", end: "2025-03",
      kind: "experience",
      importance: 5,
      categories: ["technical", "research"],
      featured: true,
      result: "98.4% mAP detecting BMW assembly-line items (YOLOv5)",
      result_fr: "98,4 % de mAP en détection de pièces sur lignes d'assemblage BMW (YOLOv5)",
      cv: [1, 3],
      summary: "Built an end-to-end computer-vision pipeline that detects BMW assembly-line items (98.4% mAP).",
      summary_fr: "Conception d'une chaîne de vision de bout en bout qui détecte des pièces sur lignes d'assemblage BMW (98,4 % de mAP).",
      highlights: [
        "Designed an end-to-end CV pipeline for BMW assembly-line item detection with YOLOv5 (mAP[0.5–0.95] = 98.4%).",
        "Across the track, worked the modern AI stack: Transformers/BERT, RAG, CNNs, point clouds and Vision Transformers.",
        "Stack: PyTorch, Python, Docker / Docker-Compose, Git, NVIDIA Omniverse; synthetic data, CI/CD, FastAPI, containerization.",
        "Was offered an interview with the BMW technical team based on performance in the program, but chose the Robotics/Control Systems specialization at UTC because the timelines conflicted."
      ],
      highlights_fr: [
        "Conception d'une chaîne de vision de bout en bout pour la détection de pièces sur ligne d'assemblage BMW avec YOLOv5 (mAP[0,5–0,95] = 98,4 %).",
        "Tout au long du parcours, utilisation de la pile IA moderne : Transformers/BERT, RAG, CNN, nuages de points et Vision Transformers.",
        "Outils : PyTorch, Python, Docker / Docker-Compose, Git, NVIDIA Omniverse ; données synthétiques, CI/CD, FastAPI, conteneurisation.",
        "Entretien proposé avec l'équipe technique BMW grâce aux résultats du programme, mais choix de poursuivre une spécialisation Robotique/Systèmes de commande à l'UTC en raison de calendriers incompatibles."
      ],
      tags: ["YOLOv5", "Computer Vision", "PyTorch", "Transformers / BERT", "RAG", "Vision Transformers", "Docker", "Synthetic Data", "FastAPI"],
      tags_fr: ["YOLOv5", "Vision par ordinateur", "PyTorch", "Transformers / BERT", "RAG", "Vision Transformers", "Docker", "Données synthétiques", "FastAPI"],
      links: [{ label: "Source code on request", label_fr: "Code source sur demande", url: "#contact" }]
    },
    {
      cover: "assets/images/covers/ros.svg",
      title: "ROS2 Workshop (IC2AI'25)",
      title_fr: "Atelier ROS2 (IC2AI'25)",
      org: "IEEE Lebanon, Joint Chapter RA/IM/CS",
      org_fr: "IEEE Liban, Chapitre conjoint RA/IM/CS",
      logo: "assets/images/logos/ieee.svg",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2025-02",
      kind: "certification",
      importance: 2,
      categories: ["technical"],
      summary: "Hands-on ROS2 training at the IC2AI'25 workshop.",
      summary_fr: "Formation pratique ROS2 lors de l'atelier IC2AI'25."
    },
    {
      cover: "assets/images/covers/insights.svg",
      title: "AI for Research and Insights - Gemini",
      title_fr: "L'IA pour la recherche et l'analyse - Gemini",
      org: "Coursera",
      logo: "assets/images/logos/coursera.webp",
      location: "Online",
      location_fr: "En ligne",
      start: "2025",            // approximate date: set the real month here if you have it
      kind: "certification",
      importance: 1,
      categories: ["research", "technical"],
      summary: "Applying AI to research workflows and insight generation.",
      summary_fr: "Application de l'IA aux workflows de recherche et à la production d'analyses."
    },
    {
      cover: "assets/images/covers/neuron.svg",
      title: "AI Fundamentals - Gemini",
      title_fr: "Fondamentaux de l'IA - Gemini",
      org: "Coursera",
      logo: "assets/images/logos/coursera.webp",
      location: "Online",
      location_fr: "En ligne",
      start: "2025",            // approximate date: set the real month here if you have it
      kind: "certification",
      importance: 1,
      categories: ["technical"],
      summary: "Foundations of artificial intelligence and core ML concepts.",
      summary_fr: "Bases de l'intelligence artificielle et concepts clés du machine learning."
    },

    /* ---- 2024 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/textile.svg",
      title: "Co-founder, Byssus (textile-waste recycling)",
      title_fr: "Cofondateur, Byssus (recyclage de déchets textiles)",
      org: "Byssus",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2024-06", end: "present",
      kind: "experience",
      importance: 4,
      categories: ["project-management", "leadership", "technical"],
      featured: false,
      summary: "Co-founded a textile-waste recycling startup; won a $1,500 prototyping grant.",
      summary_fr: "Cofondation d'une startup de recyclage de déchets textiles ; lauréate d'une subvention de prototypage de 1 500 $.",
      highlights: [
        "Co-created a startup tackling textile-waste recycling; winners of a $1,500 grant at ACIE USEK IdeaLab #3.",
        "Contributed to the design of automated systems and prototyping of innovative solutions."
      ],
      highlights_fr: [
        "Cocréation d'une startup dédiée au recyclage des déchets textiles ; lauréats d'une subvention de 1 500 $ à l'ACIE USEK IdeaLab #3.",
        "Contribution à la conception de systèmes automatisés et au prototypage de solutions innovantes."
      ],
      tags: ["Entrepreneurship", "Automation", "Prototyping", "Sustainability"],
      tags_fr: ["Entrepreneuriat", "Automatisation", "Prototypage", "Développement durable"]
    },
    {
      cover: "assets/images/covers/podium.svg",
      title: "Huawei ICT Innovation Competition: 3rd place, MECA region",
      title_fr: "Huawei ICT Innovation Competition : 3e place, région MECA",
      org: "Huawei",
      logo: "assets/images/logos/huawei.webp",
      location: "MECA Region",
      location_fr: "Région MECA",
      start: "2024-09", end: "2024-12",
      kind: "honor",
      importance: 4,
      categories: ["award", "technical", "research"],
      featured: false,
      summary: "Placed 3rd in the MECA region of the Huawei ICT Innovation Competition.",
      summary_fr: "3e place dans la région MECA du concours Huawei ICT Innovation.",
      tags: ["Innovation", "Competition"],
      tags_fr: ["Innovation", "Concours"]
    },
    {
      cover: "assets/images/covers/seedling.svg",
      title: "Seeds for the Future: MECA Program",
      title_fr: "Seeds for the Future : programme MECA",
      org: "Huawei",
      logo: "assets/images/logos/huawei.webp",
      location: "Uzbekistan / MECA",
      location_fr: "Ouzbékistan / MECA",
      start: "2024-08",
      kind: "certification",
      importance: 3,
      categories: ["community", "technical", "leadership"],
      summary: "Selected for Huawei's flagship MECA talent program; Tech4Good pitch team.",
      summary_fr: "Sélectionné pour le programme phare de talents MECA de Huawei ; équipe de pitch Tech4Good.",
      tags: ["ICT", "Tech4Good", "Leadership"],
      tags_fr: ["TIC", "Tech4Good", "Leadership"]
    },
    {
      cover: "assets/images/covers/bootcamp.svg",
      title: "AI Bootcamp",
      title_fr: "Bootcamp IA",
      org: "ZAKA AI",
      logo: "assets/images/logos/zaka.webp",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2024-06",end: "2024-07",
      kind: "certification",
      importance: 2,
      categories: ["technical"],
      summary: "Intensive bootcamp in AI, machine learning and deep learning.",
      summary_fr: "Bootcamp intensif en IA, apprentissage automatique et apprentissage profond.",
      tags: ["AI", "Machine Learning", "Deep Learning"],
      tags_fr: ["IA", "Apprentissage automatique", "Apprentissage profond"]
    },
    {
      cover: "assets/images/covers/antenna.svg",
      title: "Telecommunications Intern, RAN Capacity",
      title_fr: "Stagiaire télécommunications, capacité RAN",
      org: "Alfa Telecommunications",
      logo: "assets/images/logos/alfa.webp",
      location: "Dekwaneh, Lebanon",
      location_fr: "Dekwaneh, Liban",
      start: "2024-07", end: "2024-08",
      kind: "experience",
      importance: 3,
      categories: ["technical"],
      summary: "Optimised and managed Radio Access Network (RAN) capacity for a national telecom operator.",
      summary_fr: "Optimisation et gestion de la capacité du réseau d'accès radio (RAN) pour un opérateur télécom national.",
      highlights: [
        "Analysed network-performance data and helped plan and deploy network resources.",
        "Identified efficiency improvements using advanced analytical tools and strategic capacity planning."
      ],
      highlights_fr: [
        "Analyse des données de performance réseau et participation à la planification et au déploiement des ressources réseau.",
        "Identification de gains d'efficacité grâce à des outils analytiques avancés et à une planification stratégique de la capacité."
      ],
      tags: ["RAN", "Telecom", "Network Optimization", "Data Analysis"],
      tags_fr: ["RAN", "Télécom", "Optimisation réseau", "Analyse de données"]
    },
    {
      cover: "assets/images/covers/balance.svg",
      title: "Self-Balancing Robot",
      title_fr: "Robot auto-équilibré",
      org: "Personal Project",
      org_fr: "Projet personnel",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2024-03",
      kind: "project",
      importance: 3,
      categories: ["technical"],
      summary: "Built a two-wheeled self-balancing robot as a base for humanoid / rover work.",
      summary_fr: "Construction d'un robot auto-équilibré à deux roues comme base pour des travaux humanoïdes / rover.",
      highlights: [
        "Designed and built a two-wheel self-balancing robot, a foundation for more advanced platforms (humanoid, rover)."
      ],
      highlights_fr: [
        "Conception et construction d'un robot auto-équilibré à deux roues, base pour des plateformes plus avancées (humanoïde, rover)."
      ],
      tags: ["Control", "Embedded", "Robotics"],
      tags_fr: ["Commande", "Embarqué", "Robotique"],
      figures: [
        { src: "assets/images/figures/self-balancing-robot/prototype.webp",
          caption: "The finished prototype",
          caption_fr: "Le prototype terminé",
          alt: "Photo of the two-wheeled self-balancing robot: stacked plates on threaded rods, with the Arduino and the motor driver on the lower deck.",
          alt_fr: "Photo du robot auto-équilibré à deux roues : des plateaux empilés sur des tiges filetées, avec l'Arduino et le pilote moteur sur l'étage du bas." },
        { src: "assets/images/figures/self-balancing-robot/simscape-model.webp",
          caption: "The Simscape model used to tune the PID controller",
          caption_fr: "Le modèle Simscape utilisé pour régler le correcteur PID",
          alt: "3D Simscape model of the robot: two yellow wheels under a chassis of plates and pillars.",
          alt_fr: "Modèle 3D Simscape du robot : deux roues jaunes sous un châssis de plateaux et de piliers." },
        { src: "assets/images/figures/self-balancing-robot/wiring.webp",
          caption: "Wiring: Arduino Uno, motion sensor, motor driver and two DC motors",
          caption_fr: "Câblage : Arduino Uno, capteur de mouvement, pilote moteur et deux moteurs à courant continu",
          alt: "Wiring diagram connecting an Arduino Uno to a motion sensor on a breadboard, a motor driver board and two DC motors.",
          alt_fr: "Schéma de câblage reliant un Arduino Uno à un capteur de mouvement sur une platine d'essai, une carte de pilotage moteur et deux moteurs à courant continu." }
      ],
      links: [{ label: "GitHub", url: "https://github.com/eliascharbelsalameh/self-balancing-robot" }]
    },
    {
      cover: "assets/images/covers/hri.svg",
      title: "Martial-Arts Assistant on Pepper (HRI)",
      title_fr: "Assistant d'arts martiaux sur Pepper (IHR)",
      org: "USEK (GIN456)",
      logo: "assets/images/logos/usek.webp",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2024-09", end: "2025-01",
      kind: "project",
      importance: 3,
      categories: ["technical", "research", "academic"],
      summary: "Built a martial-arts assistant on the Pepper social robot, focused on human-robot interaction.",
      summary_fr: "Développement d'un assistant d'arts martiaux sur le robot social Pepper, axé sur l'interaction homme-robot.",
      highlights: [
        "Built the stance lesson (use case 4): Pepper demonstrates a stance on video, then photographs the student.",
        "Wrote the vision side: YOLOv8 pose estimation scores the stance from the photo, exchanged with the robot over SFTP.",
        "Applied human-robot interaction (HRI) principles."
      ],
      highlights_fr: [
        "Conception de la leçon de postures (cas d'usage 4) : Pepper montre une posture en vidéo, puis photographie l'élève.",
        "Développement de la partie vision : l'estimation de pose YOLOv8 évalue la posture à partir de la photo, échangée avec le robot par SFTP.",
        "Application des principes d'interaction homme-robot (IHR)."
      ],
      tags: ["HRI", "Social Robotics", "Pepper", "Pose Estimation", "YOLOv8"],
      tags_fr: ["IHR", "Robotique sociale", "Pepper", "Estimation de pose", "YOLOv8"],
      figures: [
        { src: "assets/images/figures/pepper-martial-arts/system-flowchart.webp",
          caption: "How it works: Pepper takes a picture, a pose-estimation script judges the stance, and the result goes back to the robot",
          caption_fr: "Le principe : Pepper prend une photo, un script d'estimation de pose juge la posture, et le résultat revient au robot",
          alt: "Flowchart: a Choregraphe behaviour on Pepper triggers a picture, a Python listener fetches it over SFTP, and a pose-estimation script evaluates the stance and writes the result back.",
          alt_fr: "Organigramme : un comportement Choregraphe sur Pepper déclenche une photo, un script Python la récupère par SFTP, et un script d'estimation de pose évalue la posture et renvoie le résultat." },
        { src: "assets/images/figures/pepper-martial-arts/choregraphe-behaviour.webp",
          caption: "The Choregraphe behaviour of the first two use cases",
          caption_fr: "Le comportement Choregraphe des deux premiers cas d'usage",
          alt: "Choregraphe behaviour diagram: a greeting, a skill-level assessment, then boxes for animated speech, images and a web view.",
          alt_fr: "Diagramme de comportement Choregraphe : un accueil, une évaluation du niveau, puis des boîtes de parole animée, d'images et de vue web." }
      ],
      links: [
        { label: "GitHub · Pepper app", label_fr: "GitHub · application Pepper",
          url: "https://github.com/eliascharbelsalameh/GIN456-Martial_Arts" },
        { label: "GitHub · pose estimation", label_fr: "GitHub · estimation de pose",
          url: "https://github.com/eliascharbelsalameh/GIN456-Martial_Arts-AI" }
      ]
    },
    {
      cover: "assets/images/covers/rag.svg",
      title: "Retrieval-Augmented Generation Chatbot (Web App)",
      title_fr: "Chatbot à génération augmentée par récupération (application web)",
      org: "Personal Project",
      org_fr: "Projet personnel",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2024-08",
      kind: "project",
      importance: 3,
      categories: ["technical"],
      summary: "Led development of a RAG chatbot web app built with Streamlit.",
      summary_fr: "Pilotage du développement d'une application web de chatbot RAG construite avec Streamlit.",
      tags: ["RAG", "LLM", "NLP", "Streamlit"],
      tags_fr: ["RAG", "LLM", "TALN", "Streamlit"],
      figures: [
        { src: "assets/images/figures/rag-chatbot/web-crawl-answer.webp",
          caption: "An answer drawn from crawled web pages",
          caption_fr: "Une réponse tirée de pages web explorées",
          alt: "Screenshot of the Streamlit chat app, Amanda, listing the opportunities of USEK's international affairs office, beside a menu for the chat, logs, feedback, chunks and web crawl.",
          alt_fr: "Capture de l'application de chat Streamlit, Amanda, qui liste les opportunités du bureau des relations internationales de l'USEK, à côté d'un menu pour le chat, les journaux, les retours, les fragments et l'exploration web." },
        { src: "assets/images/figures/rag-chatbot/sourced-answers.webp",
          caption: "Each answer cites its source document, with the tokens used and their cost",
          caption_fr: "Chaque réponse cite son document source, avec les jetons utilisés et leur coût",
          alt: "Dark-theme screenshot of the chat: each answer shows its source file, the tokens used and the cost, with feedback buttons.",
          alt_fr: "Capture du chat en thème sombre : chaque réponse indique son fichier source, les jetons utilisés et le coût, avec des boutons de retour." }
      ],
      links: [{ label: "GitHub", url: "https://github.com/eliascharbelsalameh/Chatbot_RAG_Webapp" }]
    },
    {
      cover: "assets/images/covers/emotion.svg",
      title: "Emotion Analysis: NLP Classifier",
      title_fr: "Analyse des émotions : classifieur TALN",
      org: "Personal Project",
      org_fr: "Projet personnel",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2025-03",
      kind: "project",
      importance: 2,
      categories: ["technical"],
      summary: "Built an NLP classifier for categorical emotion prediction.",
      summary_fr: "Développement d'un classifieur TALN pour la prédiction d'émotions catégorielles.",
      tags: ["NLP", "Classification", "Deep Learning"],
      tags_fr: ["TALN", "Classification", "Apprentissage profond"],
      figures: [
        { src: "assets/images/figures/emotion-analysis/lstm-training.webp",
          caption: "Loss and accuracy of the best LSTM over 30 epochs",
          caption_fr: "Perte et précision du meilleur LSTM sur 30 époques",
          alt: "Two line charts over 30 epochs: training and test loss falling, and training and test accuracy rising.",
          alt_fr: "Deux courbes sur 30 époques : la perte d'entraînement et de test qui baisse, et la précision d'entraînement et de test qui monte." },
        { src: "assets/images/figures/emotion-analysis/confusion-matrix.webp",
          caption: "Confusion matrix over the six emotions",
          caption_fr: "Matrice de confusion sur les six émotions",
          alt: "Confusion matrix of the LSTM over anger, fear, joy, love, sadness and surprise, with most predictions on the diagonal.",
          alt_fr: "Matrice de confusion du LSTM sur la colère, la peur, la joie, l'amour, la tristesse et la surprise, avec la plupart des prédictions sur la diagonale." }
      ],
      links: [{ label: "GitHub", url: "https://github.com/eliascharbelsalameh/emotion_analysis" }]
    },
    {
      cover: "assets/images/covers/models.svg",
      title: "AI Model Portfolio: Vision & Regression",
      title_fr: "Portfolio de modèles IA : vision & régression",
      org: "Academic USEK Projects",
      org_fr: "Projets académiques USEK",
      logo: "assets/images/logos/usek.webp",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2024-09", end: "2025-05",
      kind: "project",
      importance: 3,
      categories: ["technical"],
      summary: "A set of from-scratch ML models: image classification, regression and medical diagnosis. All the projects below are part of my Machine Learning and Deep Learning coursework at USEK, where I implemented each model from scratch (no pre-trained weights or transfer learning) to deepen my understanding of the underlying algorithms and architectures. The datasets are either public or in the GitHub repositories.",
      summary_fr: "Un ensemble de modèles de ML développés de zéro : classification d'images, régression et diagnostic médical. Tous ces projets s'inscrivent dans mes cours d'apprentissage automatique et profond à l'USEK, où j'ai implémenté chaque modèle de zéro (sans poids pré-entraînés ni apprentissage par transfert) afin d'approfondir ma compréhension des algorithmes et architectures sous-jacents. Les jeux de données sont publics ou disponibles dans les dépôts GitHub.",
      highlights: [
        "Fashion-MNIST: MLP/CNN/ANN implemented from scratch (99.61%).",
        "Animals-10: multi-class image classifier (92%).",
        "Cats vs Dogs: binary image classifier (95%).",
        "Breast-cancer diagnosis: classifier up to 99% accuracy.",
        "Function approximation: regression with MSE 0.0006."
      ],
      highlights_fr: [
        "Fashion-MNIST : MLP/CNN/ANN implémentés de zéro (99,61 %).",
        "Animals-10 : classifieur d'images multi-classes (92 %).",
        "Chats contre chiens : classifieur d'images binaire (95 %).",
        "Diagnostic du cancer du sein : classifieur jusqu'à 99 % de précision.",
        "Approximation de fonction : régression avec MSE 0,0006."
      ],
      tags: ["CNN", "Classification", "Regression", "Keras"],
      tags_fr: ["CNN", "Classification", "Régression", "Keras"],
      figures: [
        { src: "assets/images/figures/ai-model-portfolio/fashion-mnist-predictions.webp",
          caption: "Fashion-MNIST: true (T) and predicted (P) classes",
          caption_fr: "Fashion-MNIST : classes réelles (T) et prédites (P)",
          alt: "Sixteen Fashion-MNIST clothing images, each labelled with its true and its predicted class.",
          alt_fr: "Seize images de vêtements Fashion-MNIST, chacune avec sa classe réelle et sa classe prédite." },
        { src: "assets/images/figures/ai-model-portfolio/animals-10-confusion-matrix.webp",
          caption: "Animals-10: the validation confusion matrix",
          caption_fr: "Animals-10 : la matrice de confusion en validation",
          alt: "Confusion matrix over the ten Animals-10 classes, with most predictions on the diagonal.",
          alt_fr: "Matrice de confusion sur les dix classes d'Animals-10, avec la plupart des prédictions sur la diagonale." },
        { src: "assets/images/figures/ai-model-portfolio/cats-dogs-training.webp",
          caption: "Cats vs dogs: loss and accuracy over 50 epochs",
          caption_fr: "Chats contre chiens : perte et précision sur 50 époques",
          alt: "Line chart over 50 epochs: training and validation loss falling while accuracy rises.",
          alt_fr: "Courbes sur 50 époques : la perte d'entraînement et de validation baisse pendant que la précision monte." },
        { src: "assets/images/figures/ai-model-portfolio/function-approximation.webp",
          caption: "Function approximation: the network's output (orange) over the target (blue)",
          caption_fr: "Approximation de fonction : la sortie du réseau (orange) sur la cible (bleu)",
          alt: "Line chart where the network's output curve almost exactly overlaps the target function.",
          alt_fr: "Courbe où la sortie du réseau se superpose presque exactement à la fonction cible." }
      ],
      links: [
        { label: "Fashion-MNIST", url: "https://github.com/eliascharbelsalameh/Fashion_MNIST-AI" },
        { label: "Animals-10", url: "https://github.com/eliascharbelsalameh/animals-10_AI" },
        { label: "Cats vs Dogs", url: "https://github.com/eliascharbelsalameh/cats_and_dogs-AI" },
        { label: "Breast Cancer", url: "https://github.com/eliascharbelsalameh/WISC_BCancer_diagnonsis_AI" },
        { label: "Function Approx.", url: "https://github.com/eliascharbelsalameh/Function_Approximation-AI" }
      ]
    },{
      cover: "assets/images/covers/chair.svg",
      title: "Chair, IEEE USEK Student Branch",
      title_fr: "Président, IEEE USEK Student Branch",
      org: "IEEE",
      logo: "assets/images/logos/ieee.svg",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2024-12", end: "2025-07",
      kind: "leadership",
      importance: 4,
      categories: ["leadership", "volunteering", "community"],
      featured: false,
      summary: "Led the branch to an IEEE Regional Exemplary Student Branch Award (2025).",
      summary_fr: "Antenne menée à un Prix régional IEEE d'antenne étudiante exemplaire (2025).",
      highlights: [
        "Led a multidisciplinary team; built industry–academia links with IEEE Lebanon, Zaka AI, Semicolon, LebThree and EXEO.",
        "Branch won the IEEE Regional Exemplary Student Branch Award for the third consecutive year (2025).",
        "Technical Ambassador at Zaka AI, delivering AI sessions."
      ],
      highlights_fr: [
        "Direction d'une équipe pluridisciplinaire ; création de liens industrie–université avec IEEE Liban, Zaka AI, Semicolon, LebThree et EXEO.",
        "L'antenne a remporté le Prix régional IEEE d'antenne étudiante exemplaire pour la troisième année consécutive (2025).",
        "Ambassadeur technique chez Zaka AI, animation de sessions IA."
      ],
      tags: ["Leadership", "Community", "Partnerships", "Events"],
      tags_fr: ["Leadership", "Communauté", "Partenariats", "Événements"]
    },

    /* ---- 2023 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/grading.svg",
      title: "Teaching & Research Assistant",
      title_fr: "Assistant d'enseignement et de recherche",
      org: "USEK, Electrical & Electronics Eng.",
      org_fr: "USEK, Génie électrique & électronique",
      logo: "assets/images/logos/usek.webp",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2023-09", end: "2025-06",
      kind: "experience",
      importance: 4,
      categories: ["academic", "technical", "leadership"],
      summary: "Supported labs and built automated grading workflows for 40+ students each semester.",
      summary_fr: "Encadrement de TP et mise en place de workflows de notation automatisés pour plus de 40 étudiants par semestre.",
      highlights: [
        "Ran lab sessions and departmental academic support for 40+ students per semester.",
        "Introduced automated methods for evaluating and grading submissions (incl. power-systems courses).",
        "Entrusted with class management and development; fostered new collaboration opportunities with faculty leaders."
      ],
      highlights_fr: [
        "Animation de séances de TP et soutien académique pour plus de 40 étudiants par semestre.",
        "Introduction de méthodes automatisées d'évaluation et de notation des rendus (y compris cours de réseaux électriques).",
        "Responsabilité de la gestion et du développement de la classe ; nouvelles collaborations avec les responsables pédagogiques."
      ],
      tags: ["Teaching", "Automation", "Mentoring"],
      tags_fr: ["Enseignement", "Automatisation", "Mentorat"]
    },
    {
      cover: "assets/images/covers/solar.svg",
      title: "Installing Solar PV Systems for Residential Use",
      title_fr: "Installation de systèmes photovoltaïques résidentiels",
      org: "Apave",
      logo: "assets/images/logos/apave.webp",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2023-06",
      kind: "certification",
      importance: 2,
      categories: ["technical"],
      summary: "Certified in the design and installation of residential solar photovoltaic systems.",
      summary_fr: "Certifié pour la conception et l'installation de systèmes photovoltaïques solaires résidentiels.",
      tags: ["Solar PV", "Power Systems"],
      tags_fr: ["Photovoltaïque", "Réseaux électriques"]
    },
    {
      cover: "assets/images/covers/water.svg",
      title: "Electrical Engineering Intern",
      title_fr: "Stagiaire en génie électrique",
      org: "EMCO Group",
      location: "Hazmieh, Lebanon",
      location_fr: "Hazmieh, Liban",
      start: "2023-08",
      kind: "experience",
      importance: 3,
      categories: ["technical"],
      summary: "Helped design the electrical system for a water-treatment plant (Cabinda Angola Refinery).",
      summary_fr: "Participation à la conception du système électrique d'une station de traitement des eaux (raffinerie de Cabinda, Angola).",
      highlights: [
        "EPB design: wiring diagrams and layouts from P&ID; cable-tray routing and schedules.",
        "Prepared work orders, instrumentation and PLC I/O lists; exposure to power electrical, automation (PLC) and panel-board design."
      ],
      highlights_fr: [
        "Conception EPB : schémas de câblage et implantations à partir des P&ID ; cheminement et nomenclatures des chemins de câbles.",
        "Préparation des ordres de travail, des listes d'instrumentation et d'E/S d'automate ; découverte de l'électricité de puissance, de l'automatisation (API) et de la conception d'armoires."
      ],
      tags: ["Electrical Design", "PLC", "Automation", "P&ID"],
      tags_fr: ["Conception électrique", "API", "Automatisation", "P&ID"]
    },
    {
      cover: "assets/images/covers/levelup.svg",
      title: "Level Up Leadership Program 2023",
      title_fr: "Programme Level Up Leadership 2023",
      org: "Level Up",
      location: "Lebanon",
      location_fr: "Liban",
      start: "2023-10", end: "2023-12",
      kind: "certification",
      importance: 2,
      categories: ["leadership", "community"],
      summary: "Completed a structured leadership-development program.",
      summary_fr: "Programme structuré de développement du leadership validé."
    },
    {
      cover: "assets/images/covers/organise.svg",
      title: "Vice Chair, IEEE USEK Student Branch",
      title_fr: "Vice-président, IEEE USEK Student Branch",
      org: "IEEE",
      logo: "assets/images/logos/ieee.svg",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2023-12", end: "2024-12",
      kind: "leadership",
      importance: 3,
      categories: ["leadership", "volunteering", "community"],
      featured: false,
      summary: "Participated in the organization of the IEEE Student Branch.",
      summary_fr: "Participation à l'organisation de l'antenne étudiante IEEE.",
      highlights: [
        "Co-led a multidisciplinary team; built industry–academia links with IEEE Lebanon, Zaka AI, Semicolon, LebThree and EXEO.",
        "Branch won the IEEE Regional Exemplary Student Branch Award of 2024.",
        "Ambassador for IEEE Day 2024 and IEEEXtreme 17.0: coordinated 50 students and a $745 budget across a two-day event.",
        "Technical Ambassador at Zaka AI, delivering AI sessions."
      ],
      highlights_fr: [
        "Codirection d'une équipe pluridisciplinaire ; création de liens industrie–université avec IEEE Liban, Zaka AI, Semicolon, LebThree et EXEO.",
        "L'antenne a remporté le Prix régional IEEE d'antenne étudiante exemplaire 2024.",
        "Ambassadeur pour l'IEEE Day 2024 et IEEEXtreme 17.0 : coordination de 50 étudiants et d'un budget de 745 $ sur un événement de deux jours.",
        "Ambassadeur technique chez Zaka AI, animation de sessions IA."
      ],
      tags: ["Leadership", "Community", "Partnerships", "Events"],
      tags_fr: ["Leadership", "Communauté", "Partenariats", "Événements"]
    },

    /* ---- 2022 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/treasurer.svg",
      title: "Treasurer, IEEE USEK Student Branch",
      title_fr: "Trésorier, IEEE USEK Student Branch",
      org: "IEEE",
      logo: "assets/images/logos/ieee.svg",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2022-12", end: "2023-12",
      kind: "leadership",
      importance: 3,
      categories: ["leadership", "volunteering", "community"],
      featured: false,
      summary: "Helped the branch win the IEEE Regional Exemplary Student Branch Award of 2023.",
      summary_fr: "Contribution à l'obtention par l'antenne du Prix régional IEEE d'antenne étudiante exemplaire 2023.",
      highlights: [
        "Branch won the IEEE Regional Exemplary Student Branch Award of 2023.",
        "Kept the books for the IEEE USEK SB.",
        "Developed a new method to register members to the IEEE Membership, making their experience smoother and more efficient.",
        "Increased the membership of the branch by 74% in one year.",
        "IEEE SYPLC'23 Treasury Team Member."
      ],
      highlights_fr: [
        "L'antenne a remporté le Prix régional IEEE d'antenne étudiante exemplaire 2023.",
        "Tenue de la comptabilité de l'antenne IEEE USEK.",
        "Développement d'une nouvelle méthode d'adhésion des membres à l'IEEE, rendant l'expérience plus fluide et efficace.",
        "Augmentation de 74 % du nombre de membres de l'antenne en un an.",
        "Membre de l'équipe trésorerie IEEE SYPLC'23."
      ],
      tags: ["Leadership", "Community", "Partnerships", "Events","Reporting","Treasury Management"],
      tags_fr: ["Leadership", "Communauté", "Partenariats", "Événements", "Reporting", "Gestion de trésorerie"]
    },

    /* ---- 2021 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/circuit.svg",
      title: "B.E., Electrical & Electronics Engineering",
      title_fr: "Diplôme d'ingénieur, génie électrique & électronique",
      org: "Holy Spirit University of Kaslik (USEK)",
      org_fr: "Université Saint-Esprit de Kaslik (USEK)",
      logo: "assets/images/logos/usek.webp",
      location: "Jounieh, Lebanon",
      location_fr: "Jounieh, Liban",
      start: "2021-09", end: "2026-08",
      featured: false,
      kind: "education",
      importance: 5,
      categories: ["academic"],
      result: "GPA 93.34/100, High Distinction, merit scholarship for the full program",
      result_fr: "Moyenne 93,34/100, mention très bien, bourse au mérite sur tout le cursus",
      cv: [3, 2],
      summary: "Bachelor of Engineering, double degree with UTC (GPA 93.34/100, High Distinction).",
      summary_fr: "Diplôme d'ingénieur, double diplôme avec l'UTC (moyenne 93,34/100, mention très bien).",
      highlights: [
        "GPA 93.34/100, High Distinction (≈ 18.7/20).",
        "Coursework in control, automation, AI, plus project management, agile methodology and innovation & entrepreneurship.",
        "USEK Merit Scholarship across the full program (2021–2026)."
      ],
      highlights_fr: [
        "Moyenne 93,34/100, mention très bien (≈ 18,7/20).",
        "Cours en commande, automatisation, IA, ainsi que gestion de projet, méthode agile et innovation & entrepreneuriat.",
        "Bourse au mérite USEK sur l'ensemble du cursus (2021–2026)."
      ],
      tags: ["Electrical Eng.", "Control", "Automation"],
      tags_fr: ["Génie électrique", "Commande", "Automatisation"]
    },

    /* ---- 2006 ------------------------------------------------------ */
    {
      cover: "assets/images/covers/bac.svg",
      title: "French & Lebanese Double Baccalaureate: General Sciences",
      title_fr: "Double baccalauréat franco-libanais : sciences générales",
      org: "Collège Saint Joseph Antoura (CSJA), AEFE",
      logo: "assets/images/logos/aefe.webp",
      location: "Antoura, Lebanon",
      location_fr: "Antoura, Liban",
      start: "2006-09", end: "2021-06",
      kind: "education",
      importance: 2,
      categories: ["academic"],
      summary: "AEFE double baccalaureate in general sciences: 16.23/20, highest honors.",
      summary_fr: "Double baccalauréat AEFE en sciences générales : 16,23/20, mention très bien."
    },

    /* ---- Personal / Athletics ---- */
    {
      cover: "assets/images/covers/squat.svg",
      title: "Back Squat: 166 kg (1-rep-max PR)",
      title_fr: "Squat arrière : 166 kg (record max sur 1 rép.)",
      org: "Strength training",
      org_fr: "Musculation",
      start: "2023-11",
      kind: "fitness",
      importance: 2,
      categories: ["personal"],
      summary: "Hit a 166 kg back-squat, a one-rep-max personal record.",
      summary_fr: "Squat arrière à 166 kg, record personnel sur une répétition.",
      tags: ["Strength", "Powerlifting", "166 kg"],
      tags_fr: ["Force", "Powerlifting", "166 kg"]
    },
    {
      cover: "assets/images/covers/squat-reps.svg",
      title: "Back Squat: 140 kg x 5",
      title_fr: "Squat arrière : 140 kg × 5",
      org: "Strength training",
      org_fr: "Musculation",
      start: "2024-02",
      kind: "fitness",
      importance: 1,
      categories: ["personal"],
      summary: "Hit a 140 kg back-squat, a five-rep-max personal record.",
      summary_fr: "Squat arrière à 140 kg, record personnel sur cinq répétitions.",
      tags: ["Strength", "Powerlifting", "140 kg"],
      tags_fr: ["Force", "Powerlifting", "140 kg"]
    },
    {
      cover: "assets/images/covers/deadlift.svg",
      title: "Deadlift: 180 kg (1-rep-max PR)",
      title_fr: "Soulevé de terre : 180 kg (record max sur 1 rép.)",
      org: "Strength training",
      org_fr: "Musculation",
      start: "2025-06",
      kind: "fitness",
      importance: 1,
      categories: ["personal"],
      summary: "Hit a 180 kg deadlift, a one-rep-max personal record.",
      summary_fr: "Soulevé de terre à 180 kg, record personnel sur une répétition.",
      tags: ["Strength", "Powerlifting", "180 kg"],
      tags_fr: ["Force", "Powerlifting", "180 kg"]
    },
    {
      cover: "assets/images/covers/bench.svg",
      title: "Bench Press: 120 kg × 2",
      title_fr: "Développé couché : 120 kg × 2",
      org: "Strength training",
      org_fr: "Musculation",
      start: "2023-09",
      kind: "fitness",
      importance: 1,
      categories: ["personal"],
      summary: "Benched 120 kg for 2 reps.",
      summary_fr: "Développé couché à 120 kg sur 2 répétitions.",
      tags: ["Strength", "Bench Press", "120 kg"],
      tags_fr: ["Force", "Développé couché", "120 kg"]
    },
    {
      cover: "assets/images/covers/run.svg",
      title: "Completed an 8K run",
      title_fr: "Course de 8 km terminée",
      org: "Running",
      org_fr: "Course à pied",
      start: "2021-11",
      kind: "fitness",
      importance: 1,
      categories: ["personal"],
      summary: "Finished an 8K road run: endurance goal completed.",
      summary_fr: "Course sur route de 8 km terminée : objectif d'endurance atteint.",
      tags: ["Running", "Endurance", "8K"],
      tags_fr: ["Course à pied", "Endurance", "8 km"]
    },
    {
      cover: "assets/images/covers/book-money.svg",
      title: "Reading: \"Rich Dad Poor Dad\" by Robert Kiyosaki",
      title_fr: "Lecture : « Rich Dad Poor Dad » de Robert Kiyosaki",
      org: "Reading",
      org_fr: "Lecture",
      start: "2026-03",end: "2026-04",
      kind: "education",
      importance: 1,
      categories: ["personal"],
      summary: "Finished reading Rich Dad Poor Dad: personal finance and investing mindset.",
      summary_fr: "Lecture terminée de « Rich Dad Poor Dad » : état d'esprit finance personnelle et investissement.",
      tags: ["Reading", "Personal Finance"],
      tags_fr: ["Lecture", "Finance personnelle"]
    },
    {
      cover: "assets/images/covers/book-mastery.svg",
      title: "Reading: \"Mastery\" by Robert Greene",
      title_fr: "Lecture : « Mastery » de Robert Greene",
      org: "Reading",
      org_fr: "Lecture",
      start: "2026-04", end: "present",
      kind: "education",
      importance: 1,
      categories: ["personal"],
      summary: "Better understanding the level of \"Mastery\", on the path from apprenticeship to expertise.",
      summary_fr: "Mieux comprendre le niveau de « maîtrise », sur le chemin de l'apprenti à l'expert.",
      tags: ["Reading", "Self-development"],
      tags_fr: ["Lecture", "Développement personnel"]
    },
    {
      id: "reading-the-prince-by-nicolo-mac-2026-06",
      cover: "assets/images/covers/book-prince.svg",
      title: "Reading: \"The Prince\" by Niccolò Machiavelli",
      title_fr: "Lecture : « Le Prince » de Machiavel",
      org: "Reading",
      org_fr: "Lecture",
      start: "2026-06", end: "present",
      kind: "education",
      importance: 1,
      categories: ["personal"],
      summary: "The Prince by Machiavelli, a classic on power, strategy and leadership.",
      summary_fr: "« Le Prince » de Machiavel, un classique sur le pouvoir, la stratégie et le leadership.",
      tags: ["Reading", "Self-development"],
      tags_fr: ["Lecture", "Développement personnel"]
    },
    {
      cover: "assets/images/covers/chess.svg",
      title: "Started playing chess",
      title_fr: "Début de la pratique des échecs",
      org: "Chess",
      org_fr: "Échecs",
      start: "2025-06",
      kind: "project",
      importance: 1,
      categories: ["personal"],
      summary: "Took up chess: strategy, pattern recognition and endgame practice.",
      summary_fr: "Initiation aux échecs : stratégie, reconnaissance de schémas et pratique des finales.",
      tags: ["Chess", "Strategy"],
      tags_fr: ["Échecs", "Stratégie"]
    }
  ],

  /* ------------------------------------------------------------------ */
  /*  SKILLS: grouped chips shown in the Skills section                  */
  /*                                                                     */
  /*  `rating` (0 to 99) and `abbr` also put a group on the player card  */
  /*  in the hero: one row per rated group, with the abbreviation, the   */
  /*  group name, the rating and a segmented bar. The card's overall     */
  /*  (OVR) is the rounded average of the ratings. A group without a     */
  /*  `rating` stays in the Skills section only (as Languages does).     */
  /*  `abbr` is 2 or 3 capital letters, FIFA style; `abbr_fr` is its     */
  /*  French twin when the French word differs.                          */
  /*                                                                     */
  /*  The ratings below are the site owner's own self-assessed ratings   */
  /*  (0 to 99). The card says they are self-assessed. Change a number   */
  /*  here and the card and its overall (OVR) update by themselves.      */
  /* ------------------------------------------------------------------ */
  skills: [
    { group: "Programming", group_fr: "Programmation", abbr: "PRG", rating: 90, items: ["Python", "C / C++", "MATLAB / Simulink", "Java", "Assembly", "Bash", "LaTeX"], items_fr: ["Python", "C / C++", "MATLAB / Simulink", "Java", "Assembleur", "Bash", "LaTeX"] },
    { group: "Robotics & Simulation", group_fr: "Robotique & simulation", abbr: "ROB", rating: 91, items: ["ROS / ROS2", "SLAM", "NVIDIA Isaac Sim / Omniverse", "Webots", "SCANeR studio", "Docker", "Git", "Linux / Unix", "NI LabVIEW"] },
    { group: "AI & Machine Learning", group_fr: "IA & apprentissage automatique", abbr: "AI", abbr_fr: "IA", rating: 97, items: ["PyTorch", "Keras", "TensorFlow", "OpenCV", "Deep Learning", "Reinforcement Learning", "Computer Vision", "NLP", "Transformers / BERT", "RAG", "Vision Transformers", "YOLO", "Feature Engineering"], items_fr: ["PyTorch", "Keras", "TensorFlow", "OpenCV", "Apprentissage profond", "Apprentissage par renforcement", "Vision par ordinateur", "NLP (TALN)", "Transformers / BERT", "RAG", "Vision Transformers", "YOLO", "Feature Engineering"] },
    { group: "Control & Systems", group_fr: "Commande & systèmes", abbr: "CTL", abbr_fr: "CMD", rating: 94, items: ["MPC", "Kalman Filtering", "Control under Uncertainty", "Control Barrier Functions", "Fuzzy Logic", "Optimization", "Microcontrollers", "PLC", "Power Electronics"], items_fr: ["MPC", "Filtrage de Kalman", "Commande sous incertitude", "Fonctions barrières de contrôle", "Logique floue", "Optimisation", "Microcontrôleurs", "Automates programmables (PLC)", "Électronique de puissance"] },
    { group: "Management & Soft Skills", group_fr: "Management & savoir-être", abbr: "MGT", rating: 96, items: ["Project Management", "Agile", "Innovation & Entrepreneurship", "Market Research", "Business Impact Analysis", "Leadership", "Strategic Planning", "Technical Communication", "Teamwork"], items_fr: ["Gestion de projet", "Agile", "Innovation & entrepreneuriat", "Étude de marché", "Analyse d'impact métier", "Leadership", "Planification stratégique", "Communication technique", "Travail d'équipe"] },
    { group: "Languages", group_fr: "Langues", link: false, items: ["English (C1, TOEIC 990/990)", "French (professional, C1)", "Arabic (native)"], items_fr: ["Anglais (C1, TOEIC 990/990)", "Français (professionnel, C1)", "Arabe (langue maternelle)"] }
  ]
};
