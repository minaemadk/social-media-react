import { MessageSquareHeart, Rocket, UsersRound } from "lucide-react";

const points = [
  {
    icon: Rocket,
    title: "Post what you are building",
    text: "An update, a screenshot, a small win. No dashboards, no noise.",
  },
  {
    icon: MessageSquareHeart,
    title: "Comment like a person",
    text: "Threads with replies, edits and likes that actually reach someone.",
  },
  {
    icon: UsersRound,
    title: "Follow the right people",
    text: "A feed of the builders you chose, not an algorithm guessing.",
  },
];

/** Brand panel shown next to the sign-in / sign-up forms. */
export default function Authstatic() {
  return (
    <div className="max-w-md">
      <span className="inline-flex items-center gap-2 rounded-full border border-moss-500/30 bg-moss-500/15 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-moss-100 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
        Root Posts Community
      </span>

      <h1 className="font-display mt-5 text-[2.35rem] leading-[1.08] font-bold tracking-tight text-white">
        A calmer place to share what you build.
      </h1>

      <p className="mt-4 text-sm leading-6 text-slate-300">
        Root Posts is a small social space for people who make things. Post an
        update, get a real reply, keep the good threads.
      </p>

      <div className="mt-7 space-y-3">
        {points.map((point) => {
          const Icon = point.icon;
          return (
            <div
              key={point.title}
              className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/4 p-3.5 transition hover:border-ember-400/40 hover:bg-white/[0.07]"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ember-500/20 text-ember-200 ring-1 ring-ember-400/30">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{point.title}</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-400">
                  {point.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}