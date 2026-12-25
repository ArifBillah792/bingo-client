import { cn } from "@/lib/utils";

// A small bin with a "go" arrow. The bin uses the current text color.
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-8", className)}>
      <path d="M12.5 5.5V4a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 19.5 4v1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="5.5" width="24" height="4.5" rx="2" fill="currentColor" />
      <path d="M6 12h20l-1.5 15a3 3 0 0 1-3 2.7h-11a3 3 0 0 1-3-2.7L6 12Z" fill="currentColor" />
      <path d="M11 20.5h9.5M16.8 16.5l4 4-4 4" stroke="#FFC93C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The same bin with a friendly face, for the AI assistant
export function LogoFace({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-8", className)}>
      <path d="M12.5 5.5V4a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 19.5 4v1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="5.5" width="24" height="4.5" rx="2" fill="currentColor" />
      <path d="M6 12h20l-1.5 15a3 3 0 0 1-3 2.7h-11a3 3 0 0 1-3-2.7L6 12Z" fill="currentColor" />
      <circle cx="12.3" cy="18" r="1.9" fill="#14251C" />
      <circle cx="19.7" cy="18" r="1.9" fill="#14251C" />
      <path d="M12 22.3c2 2.9 6 2.9 8 0" stroke="#14251C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-primary", className)}>
      <LogoMark />
      <span className="font-heading text-2xl font-bold tracking-tight">BinGo</span>
    </span>
  );
}
