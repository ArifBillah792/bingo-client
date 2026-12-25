// Original BinGo artwork: the six things of the sorting game. Each one is 80 x 80.
function Item({ children }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className="pointer-events-none h-full w-full">
      {children}
    </svg>
  );
}

export function BottlePicture() {
  return (
    <Item>
      <rect x="33" y="4" width="14" height="9" rx="2.5" fill="#15803D" />
      <path d="M34 15h12v7c0 5 10 8 10 18v30a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V40c0-10 10-13 10-18Z" fill="#BFE0CB" />
      <path d="M24 42h32v17H24Z" fill="#FFFFFF" />
      <path d="M40 45c4 5 5 6 5 8a5 5 0 0 1-10 0c0-2 1-3 5-8Z" fill="#15803D" />
      <path d="M30 66v4" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </Item>
  );
}

export function BoxPicture() {
  return (
    <Item>
      <path d="M10 28h60v42a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4Z" fill="#FFC93C" />
      <path d="M10 28 20 12h40l10 16Z" fill="#F2B51D" />
      <path d="M34 12h12l2 16v14H32V28Z" fill="#FFF4D1" />
      <path d="M52 64V54m-4 4 4-4 4 4M62 64V54" stroke="#14251C" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Item>
  );
}

export function CanPicture() {
  return (
    <Item>
      <path d="M22 12h36l4 8v44l-4 8H22l-4-8V20Z" fill="#DDE5DA" />
      <path d="M18 24h44v36H18Z" fill="#15803D" />
      <path d="M18 48c14-14 28 8 44-10v12c-16 16-30-6-44 8Z" fill="#FFFFFF" />
      <ellipse cx="40" cy="12" rx="18" ry="4" fill="#EEF3E9" />
      <path d="M36 11h9" stroke="#55655B" strokeWidth="2.5" strokeLinecap="round" />
    </Item>
  );
}

export function JarPicture() {
  return (
    <Item>
      <rect x="20" y="8" width="40" height="12" rx="4" fill="#0F6530" />
      <path d="M23 22h34c0 5 6 6 6 13v32a7 7 0 0 1-7 7H24a7 7 0 0 1-7-7V35c0-7 6-8 6-13Z" fill="#BFE0CB" />
      <rect x="17" y="39" width="46" height="21" fill="#FFFFFF" />
      <circle cx="36" cy="50" r="5" fill="#FFC93C" />
      <circle cx="45" cy="52" r="5" fill="#FFC93C" />
      <path d="M36 45q3-5 8-3" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M24 32v3" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </Item>
  );
}

export function BananaPicture() {
  return (
    <Item>
      <path d="M36 12c-2 14-6 22-14 30S8 58 8 66c10 2 20-4 27-16Z" fill="#FFC93C" />
      <path d="M44 12c2 14 6 22 14 30s14 16 14 24c-10 2-20-4-27-16Z" fill="#FFC93C" />
      <path d="M35 12h10c1 20 5 36 0 60-2 4-8 4-10 0-5-24-1-40 0-60Z" fill="#F2B51D" />
      <rect x="35" y="5" width="10" height="11" rx="3" fill="#14251C" />
      <path d="M40 40v16M22 52l-5 6M58 52l5 6" stroke="#14251C" strokeWidth="2.5" strokeLinecap="round" />
    </Item>
  );
}

export function PhonePicture() {
  return (
    <Item>
      <rect x="22" y="14" width="36" height="62" rx="7" fill="#14251C" />
      <rect x="50" y="4" width="6" height="14" rx="3" fill="#14251C" />
      <rect x="27" y="21" width="26" height="20" rx="2" fill="#BFE0CB" />
      <path d="m38 21-4 8 7 3-5 9" stroke="#14251C" strokeWidth="2" fill="none" strokeLinejoin="round" />
      {[48, 56, 64].map((y) =>
        [28, 37, 46].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="5" rx="1.5" fill="#FFFFFF" />)
      )}
    </Item>
  );
}
