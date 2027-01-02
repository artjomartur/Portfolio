import type { Lang } from './i18n';

export interface CarouselCaseItem {
  kind: 'case';
  slug: string;
  title: string;
  image: string;
}

export interface CarouselImageItem {
  kind: 'image';
  label: string;
  image: string;
}

export type CarouselItem = CarouselCaseItem | CarouselImageItem;

export interface ProjectSection {
  id: string;
  navLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  metaLink?: { label: string; href: string };
  icon?: string;
  statusNote?: string;
  items: CarouselItem[];
}

export interface CaseStudyDetail {
  slug: string;
  title: string;
  company: string;
  year: string;
  role: string;
  intro: string;
  liveUrl?: { label: string; href: string };
  repoUrl?: string;
  outcomes: { value: string; label: string }[];
  sections: {
    heading: string;
    body: string;
    image?: string;
    video?: string;
  }[];
  nextSlug: string;
  nextTitle: string;
}

export const PROJECT_SECTIONS_BY_LANG: Record<Lang, ProjectSection[]> = {
  en: [
    {
      id: 'kinopolis',
      navLabel: 'Kinopolis',
      title: 'Kinopolis',
      subtitle: 'Real-time cinema operations & edge automation.',
      meta: 'Software Engineer · 2026 · Voluntary Initiative',
      metaLink: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      icon: '/assets/images/projects/kinopolis_oli_icon.jpg',
      items: [
        {
          kind: 'case',
          slug: 'kinopolis',
          title: 'Kinopolis Automation Suite',
          image: '/assets/images/projects/kinopolis_story_hero.jpg',
        },
        {
          kind: 'case',
          slug: 'kinopolis-trailer',
          title: 'Kinopolis Trailer & Scenes',
          image: '/assets/images/projects/kinopolis_story_premiere.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — live seat map',
          image: '/assets/images/projects/kinopolis_story_seatmap.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — foyer peak radar',
          image: '/assets/images/projects/kinopolis_story_concession.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — offline QR admission',
          image: '/assets/images/projects/kinopolis_story_admission.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — edge projection',
          image: '/assets/images/projects/kinopolis_story_projection.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — 1-click shift report',
          image: '/assets/images/projects/kinopolis_story_shiftreport.jpg',
        },
      ],
    },
    {
      id: 'architect',
      navLabel: 'Architect',
      title: 'Architect of Mind',
      subtitle: 'Cognitive restructuring as an interactive 3D game.',
      meta: 'Unity 3D & C# · 2026 · TU Darmstadt',
      metaLink: { label: 'aom.artjombecker.com ↗', href: 'https://aom.artjombecker.com' },
      icon: '/assets/images/projects/aom_fox_architect.jpg',
      items: [
        {
          kind: 'case',
          slug: 'architect-of-mind',
          title: 'Architect of Mind',
          image: '/assets/images/projects/aom_hero_island.jpg',
        },
        {
          kind: 'image',
          label: 'aom — fox architect',
          image: '/assets/images/projects/aom_fox_architect.jpg',
        },
        {
          kind: 'image',
          label: 'aom — thought puzzle',
          image: '/assets/images/projects/aom_thought_puzzle.jpg',
        },
        {
          kind: 'image',
          label: 'aom — color psychology & UI',
          image: '/assets/images/projects/aom_brandboard.jpg',
        },
        {
          kind: 'image',
          label: 'aom — mental statics',
          image: '/assets/images/projects/aom_hero_statik.jpg',
        },
        {
          kind: 'image',
          label: 'aom — GLSL shaders',
          image: '/assets/images/projects/aom_hero_surreal.jpg',
        },
      ],
    },
    {
      id: 'gaze',
      navLabel: 'Gaze',
      title: 'Shared Gaze',
      subtitle: 'Manipulating gaze visualizations in Mixed Reality.',
      meta: 'HCI Research · WS 2026/2027 · TU Darmstadt',
      icon: '/assets/images/projects/tuda_hci_logo.png',
      items: [
        {
          kind: 'case',
          slug: 'shared-gaze',
          title: 'Manipulating Gaze Visualizations',
          image: '/assets/images/projects/gaze_hero.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — spatial offset & lag',
          image: '/assets/images/projects/gaze_offset_lag.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — detection threshold',
          image: '/assets/images/projects/gaze_threshold.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — interpersonal trust',
          image: '/assets/images/projects/gaze_trust_collab.jpg',
        },
      ],
    },
    {
      id: 'other',
      navLabel: 'Other',
      title: 'Other work',
      subtitle: 'Pro bono digital infrastructure, web architecture & SEO for MWTK.',
      meta: 'MWTK (Family Business · Pro Bono) · 2026 – Present',
      items: [
        {
          kind: 'image',
          label: 'mwtk — digital infrastructure & web',
          image: '/assets/images/projects/mwtk_infra.jpg',
        },
        {
          kind: 'image',
          label: 'mwtk — technical SEO & performance',
          image: '/assets/images/projects/mwtk_seo.jpg',
        },
      ],
    },
  ],
  de: [
    {
      id: 'kinopolis',
      navLabel: 'Kinopolis',
      title: 'Kinopolis',
      subtitle: 'Echtzeit-Kinobetrieb & Edge-Automatisierung.',
      meta: 'Software Engineer · 2026 · Eigeninitiative',
      metaLink: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      icon: '/assets/images/projects/kinopolis_oli_icon.jpg',
      items: [
        {
          kind: 'case',
          slug: 'kinopolis',
          title: 'Kinopolis Automation Suite',
          image: '/assets/images/projects/kinopolis_story_hero.jpg',
        },
        {
          kind: 'case',
          slug: 'kinopolis-trailer',
          title: 'Kinopolis Trailer & Szenen',
          image: '/assets/images/projects/kinopolis_story_premiere.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — Live-Saalplan',
          image: '/assets/images/projects/kinopolis_story_seatmap.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — Foyer Peak-Radar',
          image: '/assets/images/projects/kinopolis_story_concession.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — Offline-QR-Einlass',
          image: '/assets/images/projects/kinopolis_story_admission.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — Edge-Projektion',
          image: '/assets/images/projects/kinopolis_story_projection.jpg',
        },
        {
          kind: 'image',
          label: 'kinopolis — 1-Klick-Schichtbericht',
          image: '/assets/images/projects/kinopolis_story_shiftreport.jpg',
        },
      ],
    },
    {
      id: 'architect',
      navLabel: 'Architect',
      title: 'Architect of Mind',
      subtitle: 'Kognitive Umstrukturierung als interaktives 3D-Spiel.',
      meta: 'Unity 3D & C# · 2026 · TU Darmstadt',
      metaLink: { label: 'aom.artjombecker.com ↗', href: 'https://aom.artjombecker.com' },
      icon: '/assets/images/projects/aom_fox_architect.jpg',
      items: [
        {
          kind: 'case',
          slug: 'architect-of-mind',
          title: 'Architect of Mind',
          image: '/assets/images/projects/aom_hero_island.jpg',
        },
        {
          kind: 'image',
          label: 'aom — Fuchs-Architekt',
          image: '/assets/images/projects/aom_fox_architect.jpg',
        },
        {
          kind: 'image',
          label: 'aom — Gedanken-Puzzle',
          image: '/assets/images/projects/aom_thought_puzzle.jpg',
        },
        {
          kind: 'image',
          label: 'aom — Farbpsychologie & UI',
          image: '/assets/images/projects/aom_brandboard.jpg',
        },
        {
          kind: 'image',
          label: 'aom — Mentale Statik',
          image: '/assets/images/projects/aom_hero_statik.jpg',
        },
        {
          kind: 'image',
          label: 'aom — GLSL-Shader',
          image: '/assets/images/projects/aom_hero_surreal.jpg',
        },
      ],
    },
    {
      id: 'gaze',
      navLabel: 'Gaze',
      title: 'Shared Gaze',
      subtitle: 'Manipulation von Blickvisualisierungen in Mixed Reality.',
      meta: 'HCI-Forschung · WS 2026/2027 · TU Darmstadt',
      icon: '/assets/images/projects/tuda_hci_logo.png',
      items: [
        {
          kind: 'case',
          slug: 'shared-gaze',
          title: 'Manipulating Gaze Visualizations',
          image: '/assets/images/projects/gaze_hero.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — Räumlicher Offset & Latenz',
          image: '/assets/images/projects/gaze_offset_lag.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — Erkennungsschwelle',
          image: '/assets/images/projects/gaze_threshold.jpg',
        },
        {
          kind: 'image',
          label: 'shared gaze — Zwischenmenschliches Vertrauen',
          image: '/assets/images/projects/gaze_trust_collab.jpg',
        },
      ],
    },
    {
      id: 'other',
      navLabel: 'Weitere',
      title: 'Weitere Arbeiten',
      subtitle: 'Freiwillige digitale Infrastruktur, Web-Architektur & SEO für MWTK.',
      meta: 'MWTK (Familienbetrieb · Pro Bono) · 2026 – heute',
      items: [
        {
          kind: 'image',
          label: 'mwtk — Digitale Infrastruktur & Web',
          image: '/assets/images/projects/mwtk_infra.jpg',
        },
        {
          kind: 'image',
          label: 'mwtk — Technisches SEO & Performance',
          image: '/assets/images/projects/mwtk_seo.jpg',
        },
      ],
    },
  ],
};

export interface ExperienceRow {
  company: string;
  meta: string;
  spaced?: boolean;
}

export interface ExperienceGroup {
  category: string;
  rows: ExperienceRow[];
}

export const EXPERIENCE_GROUPS_BY_LANG: Record<Lang, ExperienceGroup[]> = {
  en: [
    {
      category: 'Jobs',
      rows: [
        { company: 'TU Darmstadt (HiWi TPSE)', meta: 'Lead TA & Agile Coordinator / Oct 2025 – Mar 2026, Dec 2026 – Jun 2027' },
        { company: 'Kinopolis', meta: 'Cinema Service & Automation / 2025 – Present' },
        { company: 'Exinpa', meta: 'Working Student / 2025 – 2026' },
        { company: 'Retail & Hospitality (Aramark, Rewe, dm)', meta: 'Service & Logistics / 2019 – 2025' },
      ],
    },
    {
      category: 'Volunteering & Pro Bono',
      rows: [
        { company: 'Studierendenwohnheim Darmstadt', meta: 'Network Tutor / 2026 – Present' },
        { company: 'SG Bornheim', meta: 'Assistant Gymnastics Coach / 2025 – 2026' },
        { company: 'MWTK', meta: 'Digital Infrastructure & SEO (Pro Bono · Family Business) / 2026 – Present', spaced: true },
      ],
    },
  ],
  de: [
    {
      category: 'Berufserfahrung',
      rows: [
        { company: 'TU Darmstadt (HiWi TPSE)', meta: 'Lead TA & Agile Coordinator / Okt 2025 – März 2026, Dez 2026 – Juni 2027' },
        { company: 'Kinopolis', meta: 'Kinoservice & Automatisierung / 2025 – heute' },
        { company: 'Exinpa', meta: 'Werkstudent / 2025 – 2026' },
        { company: 'Handel & Gastronomie (Aramark, Rewe, dm)', meta: 'Service & Logistik / 2019 – 2025' },
      ],
    },
    {
      category: 'Ehrenamt & Pro Bono',
      rows: [
        { company: 'Studierendenwohnheim Darmstadt', meta: 'Netzwerktutor / 2026 – heute' },
        { company: 'SG Bornheim', meta: 'Co-Trainer Turnen / 2025 – 2026' },
        { company: 'MWTK', meta: 'Digitale Infrastruktur & SEO (Pro Bono · Familienbetrieb) / 2026 – heute', spaced: true },
      ],
    },
  ],
};

export const RECOGNITION_ROWS_BY_LANG = {
  en: [
    { title: 'B.Sc. Computer Science — TU Darmstadt', year: '2023 – Present' },
    { title: 'Computer Science Studies — Goethe University Frankfurt', year: '2021 – 2023' },
    { title: 'Abitur — General Higher Education Entrance (Frankfurt am Main)', year: '2021' },
  ],
  de: [
    { title: 'B.Sc. Informatik — TU Darmstadt', year: '2023 – heute' },
    { title: 'Informatik-Studium — Goethe-Universität Frankfurt', year: '2021 – 2023' },
    { title: 'Abitur — Allgemeine Hochschulreife (Frankfurt am Main)', year: '2021' },
  ],
};

export const CASE_STUDIES_BY_LANG: Record<Lang, Record<string, CaseStudyDetail>> = {
  en: {
    kinopolis: {
      slug: 'kinopolis',
      title: 'Kinopolis Automation Suite',
      company: 'Kinopolis (Voluntary Initiative)',
      year: '2026',
      role: 'Software Engineer · React, Vite, Cloudflare Workers & D1',
      liveUrl: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      intro:
        'Conceived and engineered on my own initiative from practical cinema service experience: across 8 parallel screening halls, real-time visibility over occupancy, concession peaks, and offline-first admission eliminates queues and manual end-of-shift spreadsheets.',
      outcomes: [
        { value: '-35%', label: 'Hall inspection & turnover time' },
        { value: '<100ms', label: 'Offline-capable QR admission' },
        { value: '45 min', label: 'Saved per shift report' },
      ],
      sections: [
        {
          heading: 'Live Hall Monitoring & Dynamic Seat Maps',
          body: 'Visualizes seat occupancy, VIP boxes, and cleaning readiness across all 8 halls in real time so service staff immediately know which auditorium is ready for admission.',
          image: '/assets/images/projects/kinopolis_story_seatmap.jpg',
        },
        {
          heading: 'Foyer Peak Radar & Offline QR Admission',
          body: 'Predicts concession rushes in 15-minute intervals from advance ticket sales while verifying QR tickets locally via edge cache in under 100 ms—even when lobby Wi-Fi fluctuates.',
          image: '/assets/images/projects/kinopolis_story_concession.jpg',
        },
        {
          heading: 'Central Control Room & 1-Click Shift Reports',
          body: 'Built on React, Vite, Cloudflare Workers, and D1 SQL to unify screening timers, youth-protection (FSK) checks, and automated end-of-shift handover reports.',
          image: '/assets/images/projects/kinopolis_story_shiftreport.jpg',
        },
      ],
      nextSlug: 'kinopolis-trailer',
      nextTitle: 'Kinopolis Trailer & Scenes',
    },
    'kinopolis-trailer': {
      slug: 'kinopolis-trailer',
      title: 'Kinopolis Trailer & Scenes',
      company: 'Kinopolis Automation Suite',
      year: '2026',
      role: '3D Visual Direction · German Voiceover & Score',
      liveUrl: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      intro:
        'A 60-second 16:9 German product trailer combining 7 custom 3D animated bear scenes, synchronized voiceover, and orchestral scoring to explain every operational module.',
      outcomes: [
        { value: '60s', label: '1080p 16:9 German trailer' },
        { value: '7', label: 'Animated bear story scenes' },
        { value: '0', label: 'Downtime at midnight premieres' },
      ],
      sections: [
        {
          heading: 'Full 60s Product Trailer (German)',
          body: 'Walks through live 8-hall monitoring, the concession peak radar, sub-100ms offline QR check-in, edge control room, and 1-click shift reports.',
          video: '/assets/videos/kinopolis_trailer.mp4',
        },
        {
          heading: 'Midnight Premiere Stress-Test',
          body: 'Decentralized edge caching keeps multi-client team synchronization responsive even during blockbuster midnight premieres.',
          image: '/assets/images/projects/kinopolis_story_premiere.jpg',
        },
      ],
      nextSlug: 'architect-of-mind',
      nextTitle: 'Architect of Mind',
    },
    'architect-of-mind': {
      slug: 'architect-of-mind',
      title: 'Architect of Mind',
      company: 'TU Darmstadt',
      year: '2026',
      role: 'Unity 3D, C#, Blender & GLSL Shaders',
      liveUrl: { label: 'aom.artjombecker.com ↗', href: 'https://aom.artjombecker.com' },
      repoUrl: 'https://github.com/artjomartur',
      intro:
        'An interactive 3D serious game developed at TU Darmstadt that translates evidence-based Cognitive Behavioral Therapy (CBT) into tactile bridge-building puzzles.',
      outcomes: [
        { value: '98%', label: 'Positive participant feedback' },
        { value: '4.9 ★', label: 'Empirical user study rating' },
        { value: '3D', label: 'Custom GLSL & Unity pipeline' },
      ],
      sections: [
        {
          heading: 'Cognitive Restructuring as Architecture',
          body: 'Thoughts become physical structures: automatic negative patterns appear as unstable pillars, while balanced alternative perspectives form load-bearing bridges.',
          image: '/assets/images/projects/aom_thought_puzzle.jpg',
        },
        {
          heading: 'Mental Bridge Statics & Stress-Testing',
          body: 'Players identify cognitive distortions such as catastrophizing, place balanced counter-arguments as structural keystones, and test whether their bridge holds under load.',
          image: '/assets/images/projects/aom_hero_statik.jpg',
        },
        {
          heading: 'The Little Fox & Color Psychology',
          body: 'Guided by a small fox wearing a hard hat and carrying a sketchbook, warm terracotta and amber palettes reduce cognitive stress during self-reflection.',
          image: '/assets/images/projects/aom_brandboard.jpg',
        },
        {
          heading: 'Custom GLSL Shaders & Dreamlike Atmosphere',
          body: 'Procedural GLSL shaders and Blender assets deliver calm volumetric depth-of-field and smooth frame rates across desktop and mobile.',
          image: '/assets/images/projects/aom_hero_surreal.jpg',
        },
      ],
      nextSlug: 'shared-gaze',
      nextTitle: 'Manipulating Gaze Visualizations',
    },
    'shared-gaze': {
      slug: 'shared-gaze',
      title: 'Manipulating Gaze Visualizations',
      company: 'TU Darmstadt · Mixed Reality HCI',
      year: 'WS 2026/2027',
      role: 'HCI Researcher · Experimental Design',
      repoUrl: 'https://github.com/artjomartur',
      intro:
        'Hands-On HCI Research Plan #9 investigating how spatial offsets and temporal lags in Mixed Reality shared-gaze visualizations affect collaborative performance, detection thresholds, and mutual trust.',
      outcomes: [
        { value: 'MR', label: 'Shared-gaze collaboration' },
        { value: 'Δx / Δt', label: 'Spatial offset & temporal lag' },
        { value: 'HCI', label: 'Trust & detection thresholds' },
      ],
      sections: [
        {
          heading: 'Spatial Offsets & Temporal Lags',
          body: 'Systematically perturbs shared eye-tracking cursors in space and time to measure when collaborators notice non-veridical gaze cues.',
          image: '/assets/images/projects/gaze_offset_lag.jpg',
        },
        {
          heading: 'Detection Thresholds & Interpersonal Trust',
          body: 'Evaluates task completion efficiency alongside subjective trust metrics when gaze visualizations subtly diverge from physical eye direction.',
          image: '/assets/images/projects/gaze_trust_collab.jpg',
        },
      ],
      nextSlug: 'kinopolis',
      nextTitle: 'Kinopolis Automation Suite',
    },
  },
  de: {
    kinopolis: {
      slug: 'kinopolis',
      title: 'Kinopolis Automation Suite',
      company: 'Kinopolis (Eigeninitiative)',
      year: '2026',
      role: 'Software Engineer · React, Vite, Cloudflare Workers & D1',
      liveUrl: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      intro:
        'Aus eigener Praxiserfahrung im Kinoservice konzipiert und entwickelt: Über 8 parallel bespielte Säle hinweg beseitigt Echtzeit-Transparenz über Auslastung, Theken-Stoßzeiten und Offline-First-Einlass Warteschlangen sowie manuelle Schicht-Tabellen.',
      outcomes: [
        { value: '-35%', label: 'Saal-Check & Durchlaufzeit' },
        { value: '<100ms', label: 'Offline-fähiger QR-Einlass' },
        { value: '45 min', label: 'Ersparnis pro Schichtbericht' },
      ],
      sections: [
        {
          heading: 'Live-Saalmonitoring & Dynamische Sitzpläne',
          body: 'Visualisiert Sitzplatzbelegung, VIP-Logen und Reinigungsstatus aller 8 Säle in Echtzeit, damit das Serviceteam sofort sieht, welcher Saal einlassbereit ist.',
          image: '/assets/images/projects/kinopolis_story_seatmap.jpg',
        },
        {
          heading: 'Foyer Peak-Radar & Offline-QR-Einlass',
          body: 'Prognostiziert Theken-Stoßzeiten im 15-Minuten-Takt aus Vorverkaufsdaten und prüft QR-Tickets lokal über den Edge-Cache in unter 100 ms — selbst bei schwankendem Foyer-WLAN.',
          image: '/assets/images/projects/kinopolis_story_concession.jpg',
        },
        {
          heading: 'Zentraler Leitstand & 1-Klick-Schichtbericht',
          body: 'Gebaut auf React, Vite, Cloudflare Workers und D1 SQL für Spielzeit-Timer, FSK-Freigaben und automatisierte Schichtübergabe-Berichte.',
          image: '/assets/images/projects/kinopolis_story_shiftreport.jpg',
        },
      ],
      nextSlug: 'kinopolis-trailer',
      nextTitle: 'Kinopolis Trailer & Szenen',
    },
    'kinopolis-trailer': {
      slug: 'kinopolis-trailer',
      title: 'Kinopolis Trailer & Szenen',
      company: 'Kinopolis Automation Suite',
      year: '2026',
      role: '3D Visual Direction · Deutscher Voiceover & Score',
      liveUrl: { label: 'kinopolis.artjombecker.com ↗', href: 'https://kinopolis.artjombecker.com' },
      intro:
        'Ein 60-sekündiger deutscher 16:9-Produkttrailer mit 7 animierten 3D-Bären-Szenen, synchronisiertem Voiceover und orchestraler Vertonung zur Erklärung aller Betriebsmodule.',
      outcomes: [
        { value: '60s', label: '1080p 16:9 Trailer (DE)' },
        { value: '7', label: 'Animierte 3D-Story-Szenen' },
        { value: '0', label: 'Ausfälle bei Mitternachtspremieren' },
      ],
      sections: [
        {
          heading: 'Kompletter 60s-Produkttrailer (Deutsch)',
          body: 'Führt durch das 8-Saal-Monitoring, den Concession-Peak-Radar, Sub-100ms-Offline-QR-Check-in, Edge-Leitstand und 1-Klick-Schichtbericht.',
          video: '/assets/videos/kinopolis_trailer.mp4',
        },
        {
          heading: 'Mitternachtspremieren-Stresstest',
          body: 'Dezentrales Edge-Caching hält die Multi-Client-Teamsynchronisation auch bei Blockbuster-Mitternachtspremieren reaktionsschnell.',
          image: '/assets/images/projects/kinopolis_story_premiere.jpg',
        },
      ],
      nextSlug: 'architect-of-mind',
      nextTitle: 'Architect of Mind',
    },
    'architect-of-mind': {
      slug: 'architect-of-mind',
      title: 'Architect of Mind',
      company: 'TU Darmstadt',
      year: '2026',
      role: 'Unity 3D, C#, Blender & GLSL-Shader',
      liveUrl: { label: 'aom.artjombecker.com ↗', href: 'https://aom.artjombecker.com' },
      repoUrl: 'https://github.com/artjomartur',
      intro:
        'Ein an der TU Darmstadt entwickeltes interaktives 3D Serious Game, das evidenzbasierte Kognitive Verhaltenstherapie (KVT) in greifbare Brückenbau-Rätsel übersetzt.',
      outcomes: [
        { value: '98%', label: 'Positive Teilnehmer-Resonanz' },
        { value: '4.9 ★', label: 'Empirische Nutzerstudie' },
        { value: '3D', label: 'Custom GLSL & Unity Pipeline' },
      ],
      sections: [
        {
          heading: 'Kognitive Umstrukturierung als Architektur',
          body: 'Gedanken werden zu physischen Bauwerken: Automatische negative Denkmuster erscheinen als brüchige Pfeiler, ausgewogene Gegenargumente als tragfähige Brücken.',
          image: '/assets/images/projects/aom_thought_puzzle.jpg',
        },
        {
          heading: 'Gedankenbrücken & Statik-Belastungstest',
          body: 'Spielende erkennen Denkverzerrungen wie Katastrophisieren, setzen ausgewogene Gegenargumente als tragende Bausteine ein und testen die Brücke unter Last.',
          image: '/assets/images/projects/aom_hero_statik.jpg',
        },
        {
          heading: 'Der kleine Fuchs & Farbpsychologie',
          body: 'Begleitet von einem kleinen Fuchs mit Bauhelm und Skizzenbuch reduzieren warme Terrakotta- und Bernsteintöne kognitiven Stress bei der Selbstreflexion.',
          image: '/assets/images/projects/aom_brandboard.jpg',
        },
        {
          heading: 'Custom GLSL-Shader & Ruhige Atmosphäre',
          body: 'Prozedurale GLSL-Shader und Blender-Assets sorgen für sanfte Tiefenunschärfe und flüssige Frameraten auf Desktop und Mobilgeräten.',
          image: '/assets/images/projects/aom_hero_surreal.jpg',
        },
      ],
      nextSlug: 'shared-gaze',
      nextTitle: 'Manipulating Gaze Visualizations',
    },
    'shared-gaze': {
      slug: 'shared-gaze',
      title: 'Manipulating Gaze Visualizations',
      company: 'TU Darmstadt · Mixed Reality HCI',
      year: 'WS 2026/2027',
      role: 'HCI-Forschung · Experimentelles Design',
      repoUrl: 'https://github.com/artjomartur',
      intro:
        'Hands-On HCI Research Plan #9: Untersuchung, wie räumliche Offsets und zeitliche Latenzen bei Shared-Gaze-Visualisierungen in Mixed Reality die Zusammenarbeit, Erkennungsschwellen und das gegenseitige Vertrauen beeinflussen.',
      outcomes: [
        { value: 'MR', label: 'Shared-Gaze-Kollaboration' },
        { value: 'Δx / Δt', label: 'Räumlicher Offset & Latenz' },
        { value: 'HCI', label: 'Vertrauen & Erkennungsschwellen' },
      ],
      sections: [
        {
          heading: 'Räumliche Offsets & Zeitliche Latenzen',
          body: 'Verändert geteilte Eye-Tracking-Cursor systematisch in Raum und Zeit, um zu messen, ab wann Teammitglieder manipulierte Blickhinweise bemerken.',
          image: '/assets/images/projects/gaze_offset_lag.jpg',
        },
        {
          heading: 'Erkennungsschwellen & Zwischenmenschliches Vertrauen',
          body: 'Bewertet Aufgabeneffizienz zusammen mit subjektiven Vertrauensmetriken, wenn Blickvisualisierungen subtil von der physischen Blickrichtung abweichen.',
          image: '/assets/images/projects/gaze_trust_collab.jpg',
        },
      ],
      nextSlug: 'kinopolis',
      nextTitle: 'Kinopolis Automation Suite',
    },
  },
};

export const PROJECT_SECTIONS = PROJECT_SECTIONS_BY_LANG.en;
export const EXPERIENCE_GROUPS = EXPERIENCE_GROUPS_BY_LANG.en;
export const RECOGNITION_ROWS = RECOGNITION_ROWS_BY_LANG.en;
export const CASE_STUDIES = CASE_STUDIES_BY_LANG.en;
