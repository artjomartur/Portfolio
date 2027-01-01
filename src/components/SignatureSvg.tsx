export function SignatureSvg() {
  return (
    <svg
      className="signature-svg"
      width="152"
      height="48"
      viewBox="0 0 185 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Artjom signature"
    >
      {/* Legible handwritten 'Artjom' */}
      <path
        className="sig-ink"
        d="M10 41 L24 8 L33 39 M33 39 C36 33, 39 23, 41 21 C43 20, 46 21, 49 23 C51 24, 52 29, 53 32 C56 26, 61 13, 63 8 C64 14, 60 28, 61 34 C62 37, 66 35, 70 30 C73 25, 77 21, 78 21 C79 25, 76 39, 72 47 C69 52, 65 52, 66 47 C67 42, 74 35, 83 28 C87 22, 95 21, 97 26 C99 31, 93 36, 87 35 C83 34, 83 27, 89 24 C94 22, 99 24, 102 29 C104 23, 108 21, 110 24 C112 27, 110 34, 110 34 C112 27, 117 21, 120 24 C122 27, 120 34, 120 34 C122 27, 128 21, 131 24 C133 27, 131 34, 133 35 C137 36, 149 30, 165 26"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 'A' and 't' crossbars */}
      <path
        className="sig-ink sig-ink-cross"
        d="M14 28 C22 25, 31 23, 39 22 M55 18 C61 17, 68 16, 73 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Subtle underline */}
      <path
        className="sig-ink sig-ink-swash"
        d="M22 50 C64 44, 118 40, 168 39"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* 'j' dot */}
      <circle className="sig-ink-dot" cx="79" cy="14" r="1.55" fill="currentColor" />
    </svg>
  );
}
