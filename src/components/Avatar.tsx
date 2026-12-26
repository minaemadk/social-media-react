import { useState } from "react";
import { cn, initials } from "../utils/format";

interface AvatarProps {
  src?: string;
  name?: string;
  size?: number;
  className?: string;
  ring?: boolean;
}

/** Profile picture with a slate/cobalt squircle initials fallback. */
export default function Avatar({
  src,
  name,
  size = 44,
  className,
  ring = false,
}: AvatarProps) {
  const [broken, setBroken] = useState(false);
  const showImage = Boolean(src) && !broken;

  return (
    <span
      className={cn(
        "font-display inline-flex shrink-0 items-center justify-center overflow-hidden bg-linear-to-br from-ember-600 via-ember-500 to-moss-500 font-bold tracking-tight text-white select-none shadow-sm",
        size >= 40 ? "rounded-2xl" : "rounded-xl",
        ring && "ring-2 ring-white ring-offset-2 ring-offset-paper",
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size / 2.6) }}
    >
      {showImage ? (
        <img
          src={src}
          alt={name || "avatar"}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}