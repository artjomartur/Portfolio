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

export const PROJECT_SECTIONS: ProjectSection[] = [
  {
    id: 'kinopolis',
    navLabel: 'Kinopolis',
    title: 'Kinopolis',
    subtitle: 'Real-time cinema operations & edge automation.',
    meta: 'Software Engineer · 2026 · Voluntary Initiative',
    icon: '/assets/images/projects/kinopolis_logo.png',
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
    metaLink: { label: 'informatik.tu-darmstadt.de ↗', href: 'https://www.informatik.tu-darmstadt.de/' },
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
    icon: '/assets/images/projects/tuda_logo.png',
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
    subtitle: 'Academic systems, agile leadership, and interactive prototypes.',
    meta: 'TU Darmstadt · Goethe University · Side Projects',
    items: [
      {
        kind: 'image',
        label: 'tpse — agile org framework',
        image: '/assets/images/projects/tpse_agile_framework.jpg',
      },
      {
        kind: 'image',
        label: 'distributed systems — full-stack',
        image: '/assets/images/projects/distributed_systems.jpg',
      },
      {
        kind: 'image',
        label: 'autonomous agent workspace',
        image: '/assets/images/projects/autonomous_agent_view.png',
      },
      {
        kind: 'image',
        label: 'real-time 3D rendering engine',
        image: '/assets/images/projects/realtime_3d_engine.jpg',
      },
      {
        kind: 'image',
        label: 'relational algebra studio',
        image: '/assets/images/projects/relational_algebra_view.png',
      },
      {
        kind: 'image',
        label: 'interactive lab',
        image: '/assets/images/projects/interactive_lab.jpg',
      },
    ],
  },
];

export const EXPERIENCE_GROUPS = [
  {
    category: 'Jobs',
    rows: [
      { company: 'TU Darmstadt (HiWi TPSE)', meta: 'Lead TA & Agile Coordinator / 2026 – 2027' },
      { company: 'Kinopolis', meta: 'Cinema Service & Automation / 2025 – Present' },
      { company: 'Exinpa', meta: 'Working Student / 2025 – 2026' },
      { company: 'Retail & Hospitality (Aramark, Rewe, dm)', meta: 'Service & Logistics / 2019 – 2025' },
    ],
  },
  {
    category: 'Ehrenamt',
    rows: [
      { company: 'Studierendenwohnheim Darmstadt', meta: 'Network Tutor / 2026 – Present' },
      { company: 'SG Bornheim', meta: 'Assistant Gymnastics Coach / 2025 – 2026' },
    ],
  },
];

export const RECOGNITION_ROWS = [
  { title: 'B.Sc. Computer Science — TU Darmstadt', year: '2023 – Present' },
  { title: 'TPSE Practicum Leadership (15+ Team Leads, 100+ Devs)', year: '2026' },
  { title: 'Architect of Mind User Study (98% Positive Feedback)', year: '2026' },
  { title: 'Kinopolis Automation Suite (-35% Hall Turnaround)', year: '2026' },
  { title: 'Computer Science Studies — Goethe University Frankfurt', year: '2021 – 2023' },
  { title: 'Abitur — Allgemeine Hochschulreife (Hessen)', year: '2021' },
];

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  kinopolis: {
    slug: 'kinopolis',
    title: 'Kinopolis Automation Suite',
    company: 'Kinopolis (Voluntary Initiative)',
    year: '2026',
    role: 'Software Engineer · React, Vite, Cloudflare Workers & D1',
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
        heading: 'The Little Fox & Color Psychology',
        body: 'Guided by a small fox wearing a hard hat and carrying a sketchbook, warm terracotta and amber palettes reduce cognitive stress during self-reflection.',
        image: '/assets/images/projects/aom_brandboard.jpg',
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
};
