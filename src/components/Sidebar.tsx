import { NavLink } from "react-router-dom";
import {
  BookmarkCheck,
  Compass,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../utils/format";
import Avatar from "./Avatar";

const items = [
  { label: "Feed", to: "/", icon: Compass, end: true },
  { label: "My Posts", to: "/profile", icon: Layers, end: true },
  { label: "Saved", to: "/profile?tab=saved", icon: BookmarkCheck, end: false },
  {
    label: "Settings",
    to: "/profile?tab=settings",
    icon: SlidersHorizontal,
    end: false,
  },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft">
        <div className="h-20 bg-linear-to-r from-ink via-ember-700 to-moss-600" />

        <div className="-mt-8 px-4 pb-4">
          <Avatar
            src={user?.photo}
            name={user?.name}
            size={64}
            ring
            className="ring-4"
          />

          <p className="mt-2.5 truncate text-base font-bold text-slate-900">
            {user?.name || "Root Posts member"}
          </p>
          <p className="truncate text-sm text-slate-500">
            @{user?.username || "username"}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 py-2.5">
              <p className="font-display text-sm font-bold text-slate-900">
                {user?.followingCount ?? 0}
              </p>
              <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                Following
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 py-2.5">
              <p className="font-display text-sm font-bold text-slate-900">
                {user?.followersCount ?? 0}
              </p>
              <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                Followers
              </p>
            </div>
          </div>
        </div>
      </div>

      <nav className="space-y-1 rounded-3xl border border-slate-200/80 bg-white p-2 shadow-soft">
        {items.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition",
                isActive
                  ? "bg-ink text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-ink",
              )
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-soft">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-moss-500" />
            <p className="font-display text-base font-bold text-ink">root posts</p>
          </div>
          <span className="rounded-full bg-ember-50 px-2 py-0.5 text-[10px] font-bold text-ember-700">
            Slate UI
          </span>
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          A calm place to share what you are building, comment on other people&apos;s
          work and follow the ones you learn from.
        </p>
      </div>
    </div>
  );
}