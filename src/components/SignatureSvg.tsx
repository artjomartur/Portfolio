export function SignatureSvg() {
  return (
    <svg
      className="signature-svg"
      width="46"
      height="23"
      viewBox="0 0 46 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Artjom Becker signature"
    >
      {/* Minimal hand-drawn 'ab*' signature matching aritro.xyz stroke weight */}
      <path
        d="M3.5 18.5C4.5 11.5 8.5 5 11.5 5C14 5 13.5 18.5 14 18.5C11.5 14 6.5 13.5 4.5 14.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 3.5C19.5 9.5 18.5 15.5 19 18.5C21 19 26 17.5 26 13.5C26 10.5 22.5 10.5 19.5 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 4.5V12.5M31.5 8.5H38.5M32.5 6L37.5 11M37.5 6L32.5 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
