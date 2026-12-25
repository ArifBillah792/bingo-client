// Clear hover, focus and pressed states. Used on all public pages.
const shared =
  "transition-calm focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]";

export const primaryButton = `${shared} hover:bg-primary-hover active:bg-primary-hover motion-safe:hover:[&_svg]:translate-x-1 [&_svg]:transition-calm`;

// Always dark text, also inside a panel with white text.
// Its border uses the color of the card around it, or green when there is none
export const outlineButton = `${shared} text-foreground hover:border-tone hover:bg-card active:bg-tone-soft`;
