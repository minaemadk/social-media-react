import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Search, UserCheck, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import { followUser, getSuggestions } from "../serives/UserServies";
import { getApiError } from "../serives/api";
import type { ISuggestion } from "../types/postsType";
import { cn } from "../utils/format";
import Avatar from "./Avatar";

export default function SuggestionsSidebar() {
  const [people, setPeople] = useState<ISuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [following, setFollowing] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let alive = true;

    getSuggestions(8)
      .then((list) => {
        if (alive) setPeople(list);
      })
      .catch(() => {
        if (alive) setPeople([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return people;

    return people.filter(
      (person) =>
        person.name?.toLowerCase().includes(term) ||
        person.username?.toLowerCase().includes(term),
    );
  }, [people, query]);

  async function toggleFollow(person: ISuggestion) {
    try {
      setPendingId(person._id);
      const result = await followUser(person._id);
      setFollowing((state) => ({ ...state, [person._id]: result.following }));
      toast.success(
        result.following ? `You follow ${person.name}` : `Unfollowed ${person.name}`,
      );
    } catch (error) {
      toast.error(getApiError(error, "Could not update this follow."));
    } finally {
      setPendingId(null);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-xl bg-ember-50 text-ember-600 ring-1 ring-ember-200/70">
          <UserCheck size={15} />
        </span>
        <h2 className="flex-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
          Suggested builders
        </h2>
        <span className="rounded-full bg-moss-50 px-2 py-0.5 text-[11px] font-bold text-moss-700 ring-1 ring-moss-100">
          {people.length}
        </span>
      </div>

      <div className="relative mb-4">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
        />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search people..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pr-3 pl-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ember-400 focus:bg-white focus:ring-4 focus:ring-ember-100"
        />
      </div>

      {loading && (
        <div className="space-y-2.5">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-3"
            >
              <div className="skeleton h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-24 rounded-full" />
                <div className="skeleton h-2.5 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && visible.length === 0 && (
        <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-3 py-6 text-center text-sm text-slate-500">
          No suggestions right now.
        </p>
      )}

      <div className="space-y-2">
        {visible.map((person) => {
          const isFollowing = Boolean(following[person._id]);

          return (
            <div
              key={person._id}
              className="flex items-center gap-2.5 rounded-2xl border border-slate-100 p-2.5 transition hover:border-ember-200/80 hover:bg-ember-50/30"
            >
              <Link to={`/profile/${person._id}`} className="shrink-0">
                <Avatar src={person.photo} name={person.name} size={36} />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  to={`/profile/${person._id}`}
                  className="block truncate text-sm font-bold text-slate-900 hover:text-ember-600"
                >
                  {person.name}
                </Link>
                <p className="truncate text-[11px] text-slate-500">
                  @{person.username}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleFollow(person)}
                disabled={pendingId === person._id}
                aria-label={
                  isFollowing ? `Unfollow ${person.name}` : `Follow ${person.name}`
                }
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition disabled:opacity-60",
                  isFollowing
                    ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    : "bg-ink text-white hover:bg-ember-600",
                )}
              >
                {pendingId === person._id ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : isFollowing ? (
                  <>
                    <UserCheck size={13} />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus size={13} />
                    <span>Follow</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}