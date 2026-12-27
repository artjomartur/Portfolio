import { Lang, UI_COPY } from '../data/i18n';

export function ThemeToggle({
  dark,
  onToggle,
  lang,
  onToggleLang,
}: {
  dark: boolean;
  onToggle: () => void;
  lang: Lang;
  onToggleLang: () => void;
}) {
  return (
    <div className="top-controls">
      <button
        type="button"
        className="lang-toggle"
        aria-label={UI_COPY[lang].toggle.switchToLang}
        onClick={onToggleLang}
      >
        <span className={lang === 'de' ? 'active-lang' : undefined}>DE</span>
        <span aria-hidden="true">/</span>
        <span className={lang === 'en' ? 'active-lang' : undefined}>EN</span>
      </button>

      <button
        type="button"
        className="theme-toggle"
        aria-label={UI_COPY[lang].toggle.switchToTheme(dark)}
        onClick={onToggle}
      >
        {dark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>
    </div>
  );
}
