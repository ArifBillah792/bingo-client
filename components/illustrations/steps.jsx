import { BinShape } from "@/components/illustrations/bin";
import { TruckShape } from "@/components/illustrations/truck";

// Original BinGo artwork: one picture for each step of "How it works"
function Picture({ children }) {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" className="h-full w-full">
      {children}
    </svg>
  );
}

export function RequestPicture() {
  return (
    <Picture>
      <rect x="66" y="12" width="68" height="126" rx="12" fill="#14251C" />
      <rect x="72" y="22" width="56" height="106" rx="6" fill="#FFFFFF" />
      <g transform="translate(84 28) scale(.66)">
        <BinShape color="#15803D" symbol="#FFC93C" />
      </g>
      <path d="M80 82h40M80 93h28" stroke="#DDE5DA" strokeWidth="6" strokeLinecap="round" />
      <rect x="79" y="104" width="42" height="16" rx="6" fill="#FFC93C" />
      <path d="M92 112h15m-5-4 5 4-5 4" stroke="#14251C" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Picture>
  );
}

export function ApprovePicture() {
  return (
    <Picture>
      <rect x="54" y="20" width="84" height="114" rx="8" fill="#15803D" />
      <rect x="62" y="32" width="68" height="94" rx="4" fill="#FFFFFF" />
      <rect x="78" y="13" width="36" height="16" rx="6" fill="#14251C" />
      {[50, 70, 90].map((y) => (
        <g key={y}>
          <rect x="70" y={y - 5} width="10" height="10" rx="3" fill="#15803D" />
          <path d={`M88 ${y}h32`} stroke="#DDE5DA" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="136" cy="108" r="26" fill="#FFC93C" />
      <path d="m124 108 9 9 16-18" stroke="#14251C" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Picture>
  );
}

export function CollectPicture() {
  return (
    <Picture>
      <path d="M8 132h184" stroke="#14251C" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(12 54) scale(.47)">
        <TruckShape />
      </g>
      <g transform="translate(155 91) scale(.6)">
        <BinShape color="#FFC93C" symbol="#14251C" />
      </g>
    </Picture>
  );
}

export function PayPicture() {
  return (
    <Picture>
      <path d="M50 14h70v104l-10-7-8 7-9-7-8 7-8-7-9 7-8-7-10 7Z" fill="#FFFFFF" />
      <path d="M62 32h30M62 46h22M62 60h26" stroke="#DDE5DA" strokeWidth="6" strokeLinecap="round" />
      <path d="M102 32h8M102 46h8M102 60h8" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 76h48" stroke="#14251C" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M62 90h18" stroke="#14251C" strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(-8 128 104)">
        <rect x="86" y="80" width="82" height="52" rx="8" fill="#15803D" />
        <rect x="86" y="91" width="82" height="10" fill="#14251C" />
        <rect x="95" y="110" width="18" height="13" rx="3" fill="#FFC93C" />
      </g>
    </Picture>
  );
}

export function RecyclePicture() {
  return (
    <Picture>
      {[["#15803D", "#FFFFFF"], ["#FFC93C", "#14251C"], ["#14251C", "#FFC93C"]].map(([color, symbol], index) => (
        <g key={color} transform={`translate(${20 + index * 56} 70)`}>
          <BinShape color={color} symbol={symbol} />
        </g>
      ))}
      <path d="M44 56c12-44 98-50 112-6" stroke="#15803D" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="m142 45 15 7 5-16" stroke="#15803D" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy="46" r="8" fill="#FFC93C" />
    </Picture>
  );
}
