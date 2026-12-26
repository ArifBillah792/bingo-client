"use client";

import { useState } from "react";
import Image from "next/image";

// The profile photo, or the first letter of the name when there is no photo or it cannot load.
// It is always next to the name, so screen readers skip it.
export function UserAvatar({ user }) {
  const [failedImage, setFailedImage] = useState(null);
  const { name, image } = user;

  return (
    <span
      aria-hidden="true"
      className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-primary font-bold text-primary-foreground uppercase"
    >
      {name.charAt(0)}
      {image && image !== failedImage && (
        // Next.js only makes ImgBB photos smaller. A Google photo is loaded as it is, and
        // Google can refuse it when the browser says which website asks for it.
        <Image
          src={image}
          alt=""
          fill
          sizes="32px"
          unoptimized={!image.startsWith("https://i.ibb.co/")}
          referrerPolicy="no-referrer"
          onError={() => setFailedImage(image)}
          className="bg-card object-cover"
        />
      )}
    </span>
  );
}
