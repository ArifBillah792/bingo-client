"use client";

import { useState } from "react";
import Image from "next/image";

// Next.js makes the image smaller first, but gives up when ImgBB answers slowly.
// In that case the browser loads the original image itself.
export function CategoryImage({ category, sizes, className }) {
  const [failed, setFailed] = useState(false);

  return (
    <Image
      src={category.image}
      alt={category.name}
      fill
      sizes={sizes}
      unoptimized={failed}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
