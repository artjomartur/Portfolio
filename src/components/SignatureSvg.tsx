export function SignatureSvg() {
  return (
    <svg
      className="signature-svg"
      width="96"
      height="34"
      viewBox="0 0 120 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Artjom Becker signature"
    >
      {/* Pure monochrome, compact handwritten 'A. Becker' monogram */}
      <path
        className="sig-ink"
        d="M9 35 C14 21, 21 9, 26 6 C28 5, 29 9, 28 16 C27 24, 26 30, 27 33 C28 35, 33 25, 42 20 C48 16, 54 12, 56 12 C58 12, 55 23, 53 31 C52 34, 56 26, 61 23 C65 21, 67 24, 65 28 C63 32, 67 31, 72 26 C75 23, 78 24, 77 28 C76 31, 80 30, 84 26 C88 23, 94 21, 108 20"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="sig-ink sig-ink-cross"
        d="M15 24 C23 22, 31 20, 38 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
