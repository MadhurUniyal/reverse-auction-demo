"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import {
  MessageCircle,
  MessageSquareText,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

/* ================= TYPES ================= */

type Profile = {
  fname: string;
};

type Discussion = {
  id: string;
  content: string;
  parent_id: string | null;
  user_id: string;
  created_at: string;
  profiles: Profile | null;
  reactions_count: Record<string, number>;
  my_reaction: string | null;
  replies: Discussion[];
};

/* ================= CONSTANTS ================= */

const EMOJIS = [
  { key: "fire", icon: "🔥" },
  { key: "heart", icon: "❤️" },
  { key: "thumbs_up", icon: "👍" },
  { key: "laugh", icon: "😂" },
];

const AVATAR_COLORS = [
  "bg-indigo-600",
  "bg-blue-600",
  "bg-emerald-600",
  "bg-purple-600",
  "bg-pink-600",
  "bg-orange-600",
  "bg-teal-600",
];

const formatTime = (d: string) =>
  new Date(d).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

/* ================= HELPERS ================= */

function avatarColor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function displayName(profile: Profile | null) {
  return profile?.fname?.trim() || "User";
}

function initialsFromName(name: string) {
  if (!name) return "U";
  const parts = name.split(/\s|-/).filter(Boolean);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (
    parts[0][0].toUpperCase() +
    parts[parts.length - 1][0].toUpperCase()
  );
}

/* ================= COMMENT ================= */

type CommentProps = {
  d: Discussion;
  user: { id: string } | null;
  replyTo: string | null;
  setReplyTo: (v: string | null) => void;
  replyDrafts: Record<string, string>;
  setReplyDrafts: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
  openThreads: Record<string, boolean>;
  setOpenThreads: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  react: (id: string, reaction: string) => void;
  postReply: (id: string) => void;
  depth?: number;
};

function Comment({
  d,
  user,
  replyTo,
  setReplyTo,
  replyDrafts,
  setReplyDrafts,
  openThreads,
  setOpenThreads,
  react,
  postReply,
  depth = 0,
}: CommentProps) {
  const name = displayName(d.profiles);
  const initials = initialsFromName(name);
  const color = avatarColor(d.user_id);
  const isMine = user?.id === d.user_id;
  const open = openThreads[d.id] ?? true;

  return (
    <div
      className={clsx(
        "bg-white dark:bg-[#1C252E] border dark:border-[#2D3748] rounded-xl p-4",
        depth > 0 && "ml-10 border-l-4 border-indigo-300 dark:border-indigo-500"
      )}
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <div
          className={clsx(
            "w-10 h-10 rounded-full text-white flex items-center justify-center font-bold text-sm",
            color
          )}
        >
          {initials}
        </div>

        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold dark:text-[#FFFFFF]">
              {name}
            </span>
            {isMine && (
              <span className="text-xs text-indigo-600 dark:text-indigo-400">
                (You)
              </span>
            )}
            <span className="text-xs text-slate-400 dark:text-[#A0AEC0]">
              {formatTime(d.created_at)}
            </span>
          </div>

          {/* Content */}
          <p className="mt-1 text-sm text-slate-700 dark:text-[#A0AEC0]">
            {d.content}
          </p>

          {/* Reactions */}
          <div className="flex gap-2 mt-2 flex-wrap">
            {EMOJIS.map((e) => (
              <button
                key={e.key}
                onClick={() => {
                  if (!user) {
                    alert("Please login to react.");
                    return;
                  }
                  react(d.id, e.key);
                }}
                className={clsx(
                  "px-2 py-1 rounded-full text-sm",
                  d.my_reaction === e.key
                    ? "bg-indigo-100 dark:bg-indigo-900/40"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-[#2D3748] dark:hover:bg-[#384459] dark:text-[#A0AEC0]"
                )}
              >
                {e.icon} {d.reactions_count[e.key] || ""}
              </button>
            ))}

            {user ? (
              <button
                onClick={() =>
                  setReplyTo(replyTo === d.id ? null : d.id)
                }
                className="ml-2 flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400"
              >
                <MessageCircle className="w-4 h-4" />
                Reply
              </button>
            ) : (
              <span className="ml-2 text-xs text-slate-400 dark:text-[#A0AEC0]">
                Login to reply
              </span>
            )}
          </div>

          {/* Reply box */}
          {replyTo === d.id && user && (
            <div className="mt-3 border dark:border-[#2D3748] rounded-lg p-3 bg-white dark:bg-[#1C252E]">
              <textarea
                value={replyDrafts[d.id] || ""}
                onChange={(e) =>
                  setReplyDrafts((prev) => ({
                    ...prev,
                    [d.id]: e.target.value,
                  }))
                }
                className="w-full bg-white dark:bg-[#2D3748] border border-slate-200 dark:border-[#2D3748] dark:text-[#FFFFFF] rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Write a reply…"
              />

              <div className="flex justify-end gap-2 mt-2">
                <Button
                  size="sm"
                  onClick={() => postReply(d.id)}
                >
                  Reply
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setReplyTo(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Replies toggle */}
          {d.replies.length > 0 && (
            <button
              onClick={() =>
                setOpenThreads((prev) => ({
                  ...prev,
                  [d.id]: !open,
                }))
              }
              className="mt-3 flex gap-1 items-center text-xs text-indigo-600 dark:text-indigo-400"
            >
              {open ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Hide replies
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  View {d.replies.length} replies
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {open &&
        d.replies.map((r) => (
          <div key={r.id} className="mt-4">
            <Comment
              d={r}
              user={user}
              replyTo={replyTo}
              setReplyTo={setReplyTo}
              replyDrafts={replyDrafts}
              setReplyDrafts={setReplyDrafts}
              openThreads={openThreads}
              setOpenThreads={setOpenThreads}
              react={react}
              postReply={postReply}
              depth={depth + 1}
            />
          </div>
        ))}
    </div>
  );
}

/* ================= MAIN ================= */

export default function AuctionDiscussion({
  auctionId,
}: {
  auctionId: string;
}) {
  const { user } = useAuth();
  const router = useRouter();

  const [items, setItems] = useState<Discussion[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyDrafts, setReplyDrafts] =
    useState<Record<string, string>>({});
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [openThreads, setOpenThreads] =
    useState<Record<string, boolean>>({});

  const load = async () => {
    const res = await fetch(
      `/api/auctions/${auctionId}/discussions`,
      {
        headers: user
          ? { "x-user-id": user.id }
          : undefined,
      }
    );
    const json = await res.json();
    if (json.success) setItems(json.data);
  };

  useEffect(() => {
    load();
  }, [auctionId, user]);

  const postComment = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!newComment.trim()) return;

    await fetch(`/api/auctions/${auctionId}/discussions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        content: newComment,
        parent_id: null,
      }),
    });

    setNewComment("");
    load();
  };

  const postReply = async (parentId: string) => {
    if (!user) return;
    const text = replyDrafts[parentId];
    if (!text?.trim()) return;

    await fetch(`/api/auctions/${auctionId}/discussions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        content: text,
        parent_id: parentId,
      }),
    });

    setReplyDrafts((prev) => ({
      ...prev,
      [parentId]: "",
    }));
    setReplyTo(null);
    load();
  };

  const react = async (id: string, reaction: string) => {
    if (!user) {
      alert("Please login to react.");
      return;
    }

    await fetch(`/api/discussions/${id}/reaction`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        reaction,
      }),
    });

    load();
  };

  return (
    
    <Card className="mt-16 p-6 bg-indigo-50 dark:bg-[#1C252E] dark:border-[#2D3748]">
      <div className="flex items-center gap-2 mb-2">
        <MessageSquareText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-xl font-bold dark:text-[#FFFFFF]">
          Discussion Board
        </h3>
      </div>
      <p className="text-sm text-slate-600 dark:text-[#ffffff] mb-2">
        💬 Ask questions, clarify requirements, or share
        insights related to this auction.
      </p>

      {!user && (
        <p className="text-sm text-slate-500 dark:text-[#A0AEC0] mb-6">
          Login to participate — you can comment, reply, and
          react.
        </p>
      )}

      {/* New comment */}
      <div className="bg-white dark:bg-[#1C252E] border dark:border-[#2D3748] rounded-xl p-4 mb-8">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full bg-white dark:bg-[#2D3748] border border-slate-200 dark:border-[#2D3748]
           dark:text-[#ffffff] rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder={
            user
              ? "Start a discussion…" 
              : "Login to start a discussion"
          }
          disabled={!user}
        />
 
        <div className="flex justify-end mt-2">
          <Button
          className="h-[33px] w-min rounded-full border-[2px] border-black bg-transparent px-6 text-[14px] font-[600]
             text-black shadow-none  hover:bg-[#D1D1D1]
              dark:border-white dark:text-white dark:hover:bg-white/10"
          onClick={postComment}>
            {user ? "Post" : "Login to comment"}
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((d) => (
          <Comment
            key={d.id}
            d={d}
            user={user}
            replyTo={replyTo}
            setReplyTo={setReplyTo}
            replyDrafts={replyDrafts}
            setReplyDrafts={setReplyDrafts}
            openThreads={openThreads}
            setOpenThreads={setOpenThreads}
            react={react}
            postReply={postReply}
          />
        ))}
      </div>
    </Card>
  );
}
