import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  BellRing,
  BookmarkCheck,
  ChevronDown,
  CircleUserRound,
  Compass,
  LogOut,
  SlidersHorizontal,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getUnreadCount } from "../serives/NotificationServies";
import { cn } from "../utils/format";
import Avatar from "./Avatar";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Feed", icon: Compass },
  { to: "/profile", label: "Profile", icon: CircleUserRound },
  { to: "/Notifications", label: "Notifications", icon: BellRing },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let alive = true;

    getUnreadCount()
      .then((count) => {
        if (alive) setUnread(count);
      })
      .catch(() => {
        if (alive) setUnread(0);
      });

    return () => {
      alive = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }

    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 shadow-soft backdrop-blur-xl">
          <Logo className="hidden sm:flex" />
          <Logo showWordmark={false} className="sm:hidden" />

          <nav className="mx-auto hidden items-center gap-1 rounded-xl bg-slate-100 p-1 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition",
                    isActive
                      ? "bg-ink text-white shadow-sm"
                      : "text-slate-600 hover:bg-white/70 hover:text-ink",
                  )
                }
              >
                <link.icon size={17} />
                {link.label}
                {link.label === "Notifications" && unread > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-moss-600 px-1 text-[11px] font-bold text-white">
                    {unread > 9 ? "9+" : unread}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="relative ml-auto md:ml-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 py-1 pr-2.5 pl-1 transition hover:border-ember-300 hover:bg-white"
            >
              <Avatar src={user?.photo} name={user?.name} size={34} />
              <span className="hidden max-w-28 truncate text-sm font-semibold text-slate-800 lg:block">
                {user?.name?.split(" ")[0] || "Account"}
              </span>
              <ChevronDown
                size={15}
                className={cn(
                  "text-slate-500 transition",
                  menuOpen && "rotate-180",
                )}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2.5 w-64 animate-pop overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-pop">
                <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                  <Avatar src={user?.photo} name={user?.name} size={42} />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {user?.name || "Root Posts member"}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @{user?.username || "username"}
                    </p>
                  </div>
                </div>

                <div className="space-y-0.5 p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-ember-50 hover:text-ember-700"
                  >
                    <CircleUserRound size={17} className="text-slate-400" />
                    My profile
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile?tab=saved");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-ember-50 hover:text-ember-700"
                  >
                    <BookmarkCheck size={17} className="text-slate-400" />
                    Saved posts
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile?tab=settings");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-ember-50 hover:text-ember-700"
                  >
                    <SlidersHorizontal size={17} className="text-slate-400" />
                    Settings
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut size={17} />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-slate-200/90 bg-white/95 shadow-card backdrop-blur-xl md:hidden">
        <div className="flex items-stretch justify-around px-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2.5 text-[11px] font-bold transition",
                  isActive
                    ? "bg-ember-50 text-ember-600"
                    : "text-slate-500 hover:text-slate-800",
                )
              }
            >
              <link.icon size={19} />
              {link.label === "Notifications" && unread > 0 && (
                <span className="absolute top-1.5 right-1/2 grid h-4 min-w-4 translate-x-4 place-items-center rounded-full bg-moss-600 px-1 text-[10px] text-white">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}