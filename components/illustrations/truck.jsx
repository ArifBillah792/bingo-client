// Original BinGo artwork. TruckShape is 300 x 164 and can be placed inside another svg.
// "animated" adds the class names that the animations in globals.css use.
export function TruckShape({ animated = false }) {
  return (
    <g>
      <g className={animated ? "scene-truck-body" : undefined}>
        {/* Container */}
        <path d="M34 22h144a10 10 0 0 1 10 10v92H10V56Z" fill="#15803D" />
        <path d="M34 22h12L22 124H10V56Z" fill="#0F6530" />
        <path d="M52 34h126M52 112h126" stroke="#0F6530" strokeWidth="4" strokeLinecap="round" />
        <circle cx="116" cy="73" r="29" fill="#FFC93C" />
        {/* Bin with the go arrow, as in the logo */}
        <rect x="100" y="56" width="32" height="6" rx="3" fill="#15803D" />
        <path d="M103 65h26l-2 22a4 4 0 0 1-4 4h-14a4 4 0 0 1-4-4Z" fill="#15803D" />
        <path d="M110 78h12m-5-5 5 5-5 5" stroke="#FFC93C" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Cab */}
        <path d="M194 46h44c7 0 12 3 15 9l19 32 12 7c4 2 6 5 6 9v21h-96Z" fill="#FFFFFF" />
        <path d="M206 57h29c4 0 7 2 9 5l14 26h-52Z" fill="#BFE0CB" />
        <path d="M194 104h96v20h-96Z" fill="#DDE5DA" />
        <path d="M212 96h12" stroke="#14251C" strokeWidth="4" strokeLinecap="round" />
        <rect x="279" y="103" width="11" height="10" rx="3" fill="#FFC93C" />
      </g>
      {/* Frame and wheels */}
      <rect x="6" y="122" width="288" height="10" rx="5" fill="#14251C" />
      {[58, 104, 240].map((x) => (
        <g key={x} className={animated ? "scene-wheel" : undefined}>
          <circle cx={x} cy="140" r="22" fill="#14251C" />
          <circle cx={x} cy="140" r="10" fill="#DDE5DA" />
          {/* Without spokes, nobody could see a round wheel turning */}
          {animated && (
            <path className="scene-spokes" d={`M${x - 9} 140h18M${x} 131v18`} stroke="#14251C" strokeWidth="2.5" />
          )}
          <circle cx={x} cy="140" r="3.5" fill="#14251C" />
        </g>
      ))}
    </g>
  );
}

export function Truck({ className, animated }) {
  return (
    <svg viewBox="0 0 300 164" aria-hidden="true" className={className}>
      <TruckShape animated={animated} />
    </svg>
  );
}

// The same truck from above, driving down. Used on the road that goes down the page on phones.
export function TruckFromAbove({ className }) {
  return (
    <svg viewBox="0 0 36 64" aria-hidden="true" className={className}>
      <rect x="1" y="9" width="34" height="9" rx="3" fill="#0B1510" />
      <rect x="1" y="46" width="34" height="9" rx="3" fill="#0B1510" />
      <rect x="4" y="1" width="28" height="42" rx="4" fill="#15803D" />
      <path d="M9 7h18M9 37h18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="22" r="8" fill="#FFC93C" />
      <rect x="4" y="44" width="28" height="19" rx="6" fill="#FFFFFF" />
      <path d="M8 53h20l-2 5H10Z" fill="#BFE0CB" />
    </svg>
  );
}
