export type Lang = 'de' | 'en';

export const UI_COPY: Record<
  Lang,
  {
    hero: {
      headline: string;
      role1Prefix: string;
      role1Link: string;
      role2Prefix: string;
      role2Suffix: string;
      bio1: string;
      bio2: string;
      bio3: string;
      reachPrefix: string;
      reachMid: string;
      viewWork: string;
      resume: string;
    };
    carousel: {
      caseBadge: string;
      readCase: string;
    };
    experience: {
      heading: string;
      recognition: string;
    };
    caseStudy: {
      backAll: string;
      next: string;
    };
    resume: {
      back: string;
      subtitle: string;
      experience: string;
      education: string;
      skillsHeading: string;
      languagesLabel: string;
      stackLabel: string;
      spokenLabel: string;
      spokenValue: string;
      location: string;
    };
    toggle: {
      switchToTheme: (dark: boolean) => string;
      switchToLang: string;
    };
  }
> = {
  en: {
    hero: {
      headline: 'Engineering Systems that feel effortless.',
      role1Prefix: 'Currently CS Student & Lead TA at ',
      role1Link: 'TU Darmstadt',
      role2Prefix: 'Previously at ',
      role2Suffix: ', Exinpa, and Goethe University.',
      bio1: 'I like making complex products feel simple. Mostly working across distributed backends, edge architectures, and interactive 3D right now, where reliability matters most.',
      bio2: "Full-stack engineer & researcher. I build production tools when spreadsheets won't cut it — from offline-first cinema operations to serious games and Mixed Reality HCI.",
      bio3: 'Fluent in German & Russian (native), English (C1), and French (B1). Based in Frankfurt, Germany.',
      reachPrefix: 'Reach me at ',
      reachMid: ' or code on ',
      viewWork: 'View work',
      resume: 'Resume',
    },
    carousel: {
      caseBadge: 'Case study',
      readCase: 'Read case study ›',
    },
    experience: {
      heading: 'Experience',
      recognition: 'Education',
    },
    caseStudy: {
      backAll: '< All work',
      next: 'Next',
    },
    resume: {
      back: '< Back',
      subtitle: 'Software Engineer & CS Student at TU Darmstadt · Last updated Dec 2026',
      experience: 'Experience',
      education: 'Education',
      skillsHeading: 'Skills & Languages',
      languagesLabel: 'Languages',
      stackLabel: 'Stack',
      spokenLabel: 'Spoken',
      spokenValue: 'German (Native), Russian (Native), English (C1), French (B1)',
      location: 'Frankfurt, Germany',
    },
    toggle: {
      switchToTheme: (dark) => (dark ? 'Switch to light mode' : 'Switch to dark mode'),
      switchToLang: 'Auf Deutsch wechseln',
    },
  },
  de: {
    hero: {
      headline: 'Systeme entwickeln, die sich mühelos anfühlen.',
      role1Prefix: 'Aktuell Informatik-Student & Lead TA an der ',
      role1Link: 'TU Darmstadt',
      role2Prefix: 'Zuvor bei ',
      role2Suffix: ', Exinpa und an der Goethe-Universität.',
      bio1: 'Ich mache komplexe Systeme einfach bedienbar. Aktuell arbeite ich vor allem an verteilten Backends, Edge-Architekturen und interaktivem 3D — dort, wo Zuverlässigkeit zählt.',
      bio2: 'Full-Stack-Entwickler & Forscher. Ich baue produktive Tools, wenn Tabellen nicht mehr reichen — von Offline-First-Kinobetrieb bis zu Serious Games und Mixed-Reality-HCI.',
      bio3: 'Fließend in Deutsch & Russisch (Muttersprache), Englisch (C1) und Französisch (B1). Standort: Frankfurt am Main.',
      reachPrefix: 'Kontakt per ',
      reachMid: ' oder Code auf ',
      viewWork: 'Projekte',
      resume: 'Lebenslauf',
    },
    carousel: {
      caseBadge: 'Case Study',
      readCase: 'Case Study lesen ›',
    },
    experience: {
      heading: 'Erfahrung',
      recognition: 'Ausbildung',
    },
    caseStudy: {
      backAll: '< Alle Projekte',
      next: 'Nächstes Projekt',
    },
    resume: {
      back: '< Zurück',
      subtitle: 'Software Engineer & Informatik-Student an der TU Darmstadt · Stand Dez 2026',
      experience: 'Erfahrung',
      education: 'Ausbildung',
      skillsHeading: 'Skills & Sprachen',
      languagesLabel: 'Programmiersprachen',
      stackLabel: 'Stack',
      spokenLabel: 'Sprachen',
      spokenValue: 'Deutsch (Muttersprache), Russisch (Muttersprache), Englisch (C1), Französisch (B1)',
      location: 'Frankfurt am Main, Deutschland',
    },
    toggle: {
      switchToTheme: (dark) => (dark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'),
      switchToLang: 'Switch to English',
    },
  },
};
