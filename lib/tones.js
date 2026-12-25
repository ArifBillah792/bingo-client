import { BottleWine, Leaf, Magnet, Milk, Newspaper, Recycle, Smartphone } from "lucide-react";

// The six color classes. The colors themselves are in globals.css.
// A tone class only sets variables, so bg-tone, bg-tone-soft and text-tone-foreground
// inside that element use its color.
export const tones = ["tone-blue", "tone-orange", "tone-violet", "tone-yellow", "tone-green", "tone-pink"];

const categoryLooks = {
  glass: { tone: "tone-green", icon: BottleWine },
  organic: { tone: "tone-yellow", icon: Leaf },
  plastic: { tone: "tone-blue", icon: Milk },
  "paper & cardboard": { tone: "tone-orange", icon: Newspaper },
  metal: { tone: "tone-violet", icon: Magnet },
  "e-waste": { tone: "tone-pink", icon: Smartphone },
};

// Color and icon of a category. One the admin adds later gets its color from its id.
// The id never changes, so the color stays the same too.
export function getCategoryLook(category) {
  const known = categoryLooks[category.name.trim().toLowerCase()];
  if (known) return known;

  const number = parseInt(category._id.slice(-4), 16); // the id is hexadecimal text
  return { tone: tones[number % tones.length], icon: Recycle };
}
