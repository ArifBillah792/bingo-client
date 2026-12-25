import { BottleWine, Leaf, Magnet, Milk, Newspaper, Recycle, Smartphone } from "lucide-react";

const icons = {
  glass: BottleWine,
  organic: Leaf,
  plastic: Milk,
  "paper & cardboard": Newspaper,
  metal: Magnet,
  "e-waste": Smartphone,
};

// The icon of a category. One the admin adds later gets the recycling icon.
export function CategoryIcon({ name, ...props }) {
  const Icon = icons[name.trim().toLowerCase()] ?? Recycle;
  return <Icon aria-hidden="true" {...props} />;
}
