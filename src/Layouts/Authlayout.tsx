import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Authlayout() {
  return (
    <div className="relative min-h-screen bg-paper text-ink pb-20 md:pb-6">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-ember-100/50 via-moss-50/30 to-transparent" />

      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 animate-fade-in">
        <div className="rounded-3xl border border-slate-200/60 bg-white/60 p-4 shadow-soft backdrop-blur-sm sm:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}