import { useCallback, useEffect, useState } from "react";
import { Flame, RotateCw, UserCheck } from "lucide-react";
import toast from "react-hot-toast";
import PostCard from "../components/PostCard";
import Sidebar from "../components/Sidebar";
import SuggestionsSidebar from "../components/SuggestionsSidebar";
import AddPost from "./AddPost";
import PostSkeleton from "../Skealton/postskalton";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import allPosts, { feedPosts } from "../serives/PostServies";
import { getApiError } from "../serives/api";
import type { IPost } from "../types/postsType";
import { useAuth } from "../context/AuthContext";
import { cn } from "../utils/format";

type Tab = "for-you" | "following";

export default function Feed() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("for-you");
  const [posts, setPosts] = useState<IPost[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(
    async (nextPage: number, activeTab: Tab) => {
      try {
        if (nextPage === 1) setLoading(true);
        else setLoadingMore(true);

        setError("");
        const result =
          activeTab === "following"
            ? await feedPosts("following", nextPage, 10)
            : await allPosts(nextPage, 10);

        setPosts((current) =>
          nextPage === 1 ? result.posts : [...current, ...result.posts],
        );
        setPage(nextPage);
        setTotalPages(result.pagination?.numberOfPages || 1);
      } catch (err) {
        const message = getApiError(err, "Could not load the feed.");
        setError(message);
        if (nextPage > 1) toast.error(message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [],
  );

  useEffect(() => {
    void load(1, tab);
  }, [load, tab]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24">
          <Sidebar />
        </div>
      </aside>

      <main className="space-y-5 lg:col-span-6">
        <section className="rounded-3xl border border-slate-200/80 bg-linear-to-br from-white via-white to-ember-50/50 p-5 shadow-soft">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-50 px-2.5 py-1 text-[11px] font-bold tracking-wider text-moss-700 uppercase ring-1 ring-moss-100">
              <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
              {new Date().toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
            <span className="text-xs font-medium text-slate-400">
              Builder Feed
            </span>
          </div>
          <h1 className="font-display mt-3 text-[1.65rem] leading-tight font-bold text-ink">
            Good to see you, {user?.name?.split(" ")[0] || "Mina"}
          </h1>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-2xl border border-slate-200/80 bg-white p-1 shadow-soft">
            <button
              type="button"
              onClick={() => setTab("for-you")}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition sm:px-4 sm:text-sm",
                tab === "for-you"
                  ? "bg-ink text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-ink",
              )}
            >
              <Flame size={16} />
              For you
            </button>

            <button
              type="button"
              onClick={() => setTab("following")}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition sm:px-4 sm:text-sm",
                tab === "following"
                  ? "bg-ink text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-ink",
              )}
            >
              <UserCheck size={16} />
              Following
            </button>
          </div>

          <button
            type="button"
            onClick={() => void load(1, tab)}
            className="ml-auto inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 shadow-soft transition hover:border-ember-300 hover:text-ember-600"
          >
            <RotateCw size={15} className={cn(loading && "animate-spin")} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        <AddPost
          onCreated={(post) => {
            setPosts((current) => [post, ...current]);
          }}
        />

        {loading && (
          <>
            <PostSkeleton />
            <PostSkeleton />
          </>
        )}

        {!loading && error && (
          <EmptyState
            icon={RotateCw}
            title="We could not load the feed"
            description={error}
            action={
              <button
                type="button"
                onClick={() => void load(1, tab)}
                className="rounded-xl bg-ember-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-ember-700"
              >
                Try again
              </button>
            }
          />
        )}

        {!loading && !error && posts.length === 0 && (
          <EmptyState
            icon={Flame}
            title={
              tab === "following"
                ? "Nothing from people you follow yet"
                : "No posts yet"
            }
            description={
              tab === "following"
                ? "Follow a few classmates from the suggestions and their posts will show up here."
                : "Be the first one to share something with the community."
            }
          />
        )}

        {!loading &&
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              currentUserId={user?._id}
              onDeleted={(id) =>
                setPosts((current) => current.filter((item) => item._id !== id))
              }
              onUpdated={(updated) =>
                setPosts((current) =>
                  current.map((item) =>
                    item._id === updated._id ? { ...item, ...updated } : item,
                  ),
                )
              }
            />
          ))}

        {!loading && page < totalPages && (
          <button
            type="button"
            onClick={() => void load(page + 1, tab)}
            disabled={loadingMore}
            className="w-full rounded-2xl border border-slate-200/80 bg-white py-3 text-sm font-semibold text-slate-700 shadow-soft transition hover:border-ember-300 hover:text-ember-600 disabled:opacity-60"
          >
            {loadingMore ? (
              <Loader label="Loading more posts..." />
            ) : (
              "Load more posts"
            )}
          </button>
        )}
      </main>

      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24">
          <SuggestionsSidebar />
        </div>
      </aside>
    </div>
  );
}