import { useId } from "react";
import { Link } from "react-router-dom";
import { cn } from "../utils/format";

interface LogoProps {
  to?: string;
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md";
}

/** The Root Posts mark: a root-node tree emblem inside a slate tile. */
export default function Logo({
  to = "/",
  className,
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const tile =
    size === "sm" ? "h-9 w-9 rounded-xl" : "h-10 w-10 rounded-xl";
  const gradientId = useId().replace(/:/g, "");

  return (
    <Link
      to={to}
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center bg-ink ring-1 ring-slate-800/80 shadow-soft transition group-hover:ring-ember-500/50",
          tile,
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className={size === "sm" ? "h-5 w-5" : "h-5.5 w-5.5"}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          {/* Root node */}
          <rect
            x="11.5"
            y="4.5"
            width="9"
            height="9"
            rx="2.6"
            fill={`url(#${gradientId})`}
          />
          {/* Branches */}
          <path
            d="M16 13.5v4.5m0 0-7 6m7-6 7 6"
            stroke="#94a3b8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Child nodes */}
          <circle cx="9" cy="25" r="3" fill="#22d3ee" />
          <circle cx="16" cy="25" r="2.6" fill="#f8fafc" />
          <circle cx="23" cy="25" r="3" fill="#818cf8" />
        </svg>
      </span>

      {showWordmark && (
        <span className="font-display text-xl leading-none font-bold tracking-tight text-ink">
          Root Posts
        </span>
      )}
    </Link>
  );
}