// A wheelie bin, 48 x 66. Used in the street scene and the step pictures.
export function BinShape({ color, symbol = "#FFFFFF" }) {
  return (
    <g>
      <rect x="1" y="4" width="46" height="8" rx="4" fill={color} />
      <rect x="16" y="0" width="16" height="6" rx="3" fill={color} />
      <path d="M5 15h38l-4 43a5 5 0 0 1-5 4H14a5 5 0 0 1-5-4Z" fill={color} />
      <circle cx="13" cy="61" r="5" fill="#14251C" />
      <circle cx="35" cy="61" r="5" fill="#14251C" />
      <path d="M17 38h14m-6-6 6 6-6 6" stroke={symbol} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
