import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Globe,
  Heart,
  Link2,
  Loader2,
  Lock,
  MessageSquareText,
  MoreHorizontal,
  Pencil,
  Repeat2,
  Trash2,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  bookmarkPost,
  deletePost,
  likePost,
  sharePost,
} from "../serives/PostServies";
import { getApiError } from "../serives/api";
import type { IPost } from "../types/postsType";
import { cn, plural, timeAgo } from "../utils/format";
import Avatar from "./Avatar";
import ConfirmDialog from "./ConfirmDialog";
import EditPostModal from "./EditPostModal";
import ImageLightbox from "./ImageLightbox";
import Modal from "./Modal";

const privacyMeta: Record<string, { label: string; icon: typeof Globe }> = {
  public: { label: "Public", icon: Globe },
  following: { label: "Followers", icon: Users },
  only_me: { label: "Only me", icon: Lock },
};

/** Highlights @mentions inside a post body. */
function PostBody({ text }: { text: string }) {
  const parts = text.split(/(@[a-zA-Z0-9_.]+)/g);

  return (
    <p className="text-[15px] leading-7 whitespace-pre-line text-slate-800">
      {parts.map((part, index) =>
        part.startsWith("@") ? (
          <span
            key={index}
            className="rounded-md bg-ember-50 px-1 py-0.5 font-semibold text-ember-700"
          >
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

interface PostCardProps {
  post: IPost;
  currentUserId?: string;
  onDeleted?: (id: string) => void;
  onUpdated?: (post: IPost) => void;
  compact?: boolean;
}

export default function PostCard({
  post,
  currentUserId,
  onDeleted,
  onUpdated,
  compact = false,
}: PostCardProps) {
  const [data, setData] = useState<IPost>(post);
  const [menuOpen, setMenuOpen] = useState(false);
  const [busyLike, setBusyLike] = useState(false);
  const [busyBookmark, setBusyBookmark] = useState(false);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareText, setShareText] = useState("");
  const [sharing, setSharing] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => setData(post), [post]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }

    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const isOwner = Boolean(currentUserId && data.user?._id === currentUserId);
  const liked = Boolean(currentUserId && data.likes?.includes(currentUserId));
  const privacy = privacyMeta[data.privacy] || privacyMeta.public;
  const PrivacyIcon = privacy.icon;
  const profileLink = isOwner ? "/profile" : `/profile/${data.user?._id}`;

  async function toggleLike() {
    if (busyLike) return;

    const previous = { likes: data.likes || [], likesCount: data.likesCount };
    const optimisticLiked = !liked;

    setData((current) => ({
      ...current,
      likes: optimisticLiked
        ? [...(current.likes || []), currentUserId || ""]
        : (current.likes || []).filter((id) => id !== currentUserId),
      likesCount: Math.max(0, current.likesCount + (optimisticLiked ? 1 : -1)),
    }));

    try {
      setBusyLike(true);
      const result = await likePost(data._id);
      setData((current) => ({
        ...current,
        likesCount: result.likesCount,
        likes: result.liked
          ? [
              ...(previous.likes || []).filter((id) => id !== currentUserId),
              currentUserId || "",
            ]
          : (previous.likes || []).filter((id) => id !== currentUserId),
      }));
    } catch (error) {
      setData((current) => ({ ...current, ...previous }));
      toast.error(getApiError(error, "Could not update the like."));
    } finally {
      setBusyLike(false);
    }
  }

  async function toggleBookmark() {
    if (busyBookmark) return;

    try {
      setBusyBookmark(true);
      const result = await bookmarkPost(data._id);
      setData((current) => ({ ...current, bookmarked: result.bookmarked }));
      toast.success(
        result.bookmarked ? "Saved to your bookmarks" : "Removed from bookmarks",
      );
    } catch (error) {
      toast.error(getApiError(error, "Could not update the bookmark."));
    } finally {
      setBusyBookmark(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/postDetails/${data.id}`,
      );
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy the link.");
    }

    setMenuOpen(false);
  }

  async function confirmShare() {
    try {
      setSharing(true);
      await sharePost(data._id, shareText.trim() || undefined);
      setData((current) => ({
        ...current,
        sharesCount: current.sharesCount + 1,
      }));
      toast.success("Post shared on your profile");
      setShareOpen(false);
      setShareText("");
    } catch (error) {
      const message = getApiError(error, "Could not share this post.");
      toast.error(
        message.toLowerCase().includes("already")
          ? "You already shared this post."
          : message,
      );
    } finally {
      setSharing(false);
    }
  }

  async function removePost() {
    try {
      setDeleting(true);
      await deletePost(data._id);
      toast.success("Post deleted");
      setConfirmDelete(false);
      onDeleted?.(data._id);
    } catch (error) {
      toast.error(getApiError(error, "Could not delete this post."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article
      className={cn(
        "animate-fade-up overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft transition duration-300 hover:border-ember-200/80 hover:shadow-card",
        compact && "rounded-2xl",
      )}
    >
      <header className="flex items-start gap-3 p-4 pb-3">
        <Link to={profileLink}>
          <Avatar src={data.user?.photo} name={data.user?.name} size={44} ring />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={profileLink}
            className="block truncate text-sm font-bold text-slate-900 hover:text-ember-600"
          >
            {data.user?.name}
          </Link>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
            <span className="truncate font-medium text-slate-600">
              @{data.user?.username}
            </span>
            <span>·</span>
            <span>{timeAgo(data.createdAt)}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              <PrivacyIcon size={11} />
              {privacy.label}
            </span>
          </div>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label="Post menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <MoreHorizontal size={20} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-20 mt-1.5 w-52 animate-pop overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-pop">
              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setEditing(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <Pencil size={15} className="text-slate-400" />
                  Edit post
                </button>
              )}

              <button
                type="button"
                onClick={copyLink}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Link2 size={15} className="text-slate-400" />
                Copy link
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void toggleBookmark();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Bookmark size={15} className="text-slate-400" />
                {data.bookmarked ? "Remove bookmark" : "Save post"}
              </button>

              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setConfirmDelete(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <Trash2 size={15} />
                  Delete post
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {data.body && (
        <div className="px-4 pb-3.5">
          <PostBody text={data.body} />
        </div>
      )}

      {data.image && (
        <button
          type="button"
          onClick={() => setLightbox(data.image || null)}
          className="block w-full cursor-zoom-in border-y border-slate-100 bg-slate-50"
          aria-label="Open photo"
        >
          <img
            src={data.image}
            alt="Post"
            loading="lazy"
            className="max-h-135 w-full object-cover"
          />
        </button>
      )}

      {data.sharedPost && (
        <div className="mx-4 mb-3 overflow-hidden rounded-2xl border border-slate-200/90 border-l-4 border-l-ember-500 bg-slate-50/70">
          <div className="flex items-center gap-2.5 p-3">
            <Avatar
              src={data.sharedPost.user?.photo}
              name={data.sharedPost.user?.name}
              size={34}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                {data.sharedPost.user?.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                @{data.sharedPost.user?.username}
              </p>
            </div>
          </div>

          {data.sharedPost.body && (
            <p className="px-3 pb-3 text-sm leading-6 whitespace-pre-line text-slate-700">
              {data.sharedPost.body}
            </p>
          )}

          {data.sharedPost.image && (
            <img
              src={data.sharedPost.image}
              alt="Shared post"
              loading="lazy"
              className="max-h-80 w-full object-cover"
            />
          )}
        </div>
      )}

      <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-linear-to-br from-ember-600 to-moss-500">
            <Heart size={10} className="text-white" fill="white" />
          </span>
          {plural(data.likesCount, "like")}
        </span>

        <span className="flex gap-3">
          <Link
            to={`/postDetails/${data.id}`}
            className="hover:text-ember-600"
          >
            {plural(data.commentsCount, "comment")}
          </Link>
          <span>{plural(data.sharesCount, "share")}</span>
        </span>
      </div>

      <div className="mx-4 border-t border-slate-100" />

      <div className="grid grid-cols-[1fr_1fr_1fr_auto] items-center gap-1 p-1.5">
        <button
          type="button"
          onClick={toggleLike}
          className={cn(
            "flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition",
            liked
              ? "bg-ember-50 text-ember-600"
              : "text-slate-600 hover:bg-slate-50 hover:text-ink",
          )}
        >
          <Heart size={17} fill={liked ? "currentColor" : "none"} />
          {liked ? "Liked" : "Like"}
        </button>

        <Link
          to={`/postDetails/${data.id}`}
          className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-ink"
        >
          <MessageSquareText size={17} />
          Comment
        </Link>

        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-ink"
        >
          <Repeat2 size={17} />
          Share
        </button>

        <button
          type="button"
          onClick={toggleBookmark}
          aria-label="Save post"
          className={cn(
            "grid h-10 w-10 place-items-center rounded-xl transition",
            data.bookmarked
              ? "bg-moss-50 text-moss-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-ink",
          )}
        >
          {busyBookmark ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <Bookmark
              size={17}
              fill={data.bookmarked ? "currentColor" : "none"}
            />
          )}
        </button>
      </div>

      {data.topComment && (
        <div className="border-t border-slate-100 bg-slate-50/40 px-4 py-3">
          <div className="flex gap-2.5">
            <Avatar
              src={data.topComment.commentCreator?.photo}
              name={data.topComment.commentCreator?.name}
              size={32}
            />

            <div className="min-w-0 flex-1">
              <div className="rounded-2xl border border-slate-200/70 bg-white px-3 py-2">
                <p className="text-xs font-bold text-slate-900">
                  {data.topComment.commentCreator?.name}
                </p>
                <p className="mt-0.5 text-sm leading-6 text-slate-700">
                  {data.topComment.content}
                </p>
              </div>
            </div>
          </div>

          <Link
            to={`/postDetails/${data.id}`}
            className="mt-2 inline-block text-xs font-bold text-slate-500 hover:text-ember-600"
          >
            View all {plural(data.commentsCount, "comment")}
          </Link>
        </div>
      )}

      <ImageLightbox src={lightbox} onClose={() => setLightbox(null)} />

      <EditPostModal
        post={data}
        open={editing}
        onClose={() => setEditing(false)}
        onSaved={(updated) => {
          setData(updated);
          onUpdated?.(updated);
        }}
      />

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this post?"
        message="This cannot be undone. The post, its comments and its likes will be removed."
        loading={deleting}
        onConfirm={removePost}
        onClose={() => setConfirmDelete(false)}
      />

      <Modal
        open={shareOpen}
        title="Share this post"
        description="It will appear on your profile as a shared post."
        onClose={() => setShareOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setShareOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={confirmShare}
              disabled={sharing}
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-ember-600 disabled:opacity-60"
            >
              {sharing && <Loader2 size={16} className="animate-spin" />}
              Share now
            </button>
          </>
        }
      >
        <textarea
          value={shareText}
          onChange={(event) => setShareText(event.target.value)}
          rows={3}
          placeholder="Say something about this post (optional)"
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ember-400 focus:bg-white focus:ring-4 focus:ring-ember-100"
        />
      </Modal>
    </article>
  );
}