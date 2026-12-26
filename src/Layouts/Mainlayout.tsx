import { Outlet, NavLink } from "react-router-dom";
import { cn } from "../utils/format";
import Authstatic from "../components/Authstatic";

function BrandMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle cx="23" cy="25" r="3" fill="#818cf8" />
      <circle cx="16" cy="25" r="2.6" fill="#f8fafc" />
      <circle cx="9" cy="25" r="3" fill="#22d3ee" />
      <path
        d="M16 13.5v4.5m0 0-7 6m7-6 7 6"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="11.5" y="4.5" width="9" height="9" rx="2.6" fill="#22d3ee" />
    </svg>
  );
}

export default function Mainlayout() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1fr_1.06fr]">
      <aside className="relative hidden overflow-hidden border-l border-slate-800 bg-ink p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-96 w-96 rounded-full bg-moss-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-ember-500/25 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <span className="mt-1 block text-[11px] font-medium uppercase tracking-widest text-moss-100/70">
                Builder Workspace
              </span>
              <span className="block font-display text-2xl font-bold leading-none text-white">
                Root Posts
              </span>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5">
              <BrandMark className="h-6 w-6" />
            </span>
          </div>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/4 p-7 backdrop-blur-sm">
          <Authstatic />
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
          <span className="font-mono text-[11px] text-slate-500">v1.0</span>
          <span>Root Posts · Mina Emad edition</span>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="mb-6 flex w-full max-w-md rounded-xl border border-slate-200/80 bg-slate-100/90 p-1">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              cn(
                "flex-1 rounded-lg py-2 text-center text-sm font-semibold transition",
                isActive
                  ? "bg-white text-ember-600 shadow-sm ring-1 ring-slate-200/70"
                  : "text-slate-600 hover:text-ink",
              )
            }
          >
            Register
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              cn(
                "flex-1 rounded-lg py-2 text-center text-sm font-semibold transition",
                isActive
                  ? "bg-white text-ember-600 shadow-sm ring-1 ring-slate-200/70"
                  : "text-slate-600 hover:text-ink",
              )
            }
          >
            Sign in
          </NavLink>
        </div>

        <div className="mb-7 flex items-center gap-2.5 lg:hidden">
          <span className="font-display text-2xl font-bold tracking-tight text-ink">
            Root Posts
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink shadow-soft">
            <BrandMark className="h-5 w-5" />
          </span>
        </div>

        <Outlet />
      </main>
    </div>
  );
}