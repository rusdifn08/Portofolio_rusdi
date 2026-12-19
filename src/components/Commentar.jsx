import React, { useState, useEffect, useCallback } from "react";
import { MessageCircle, UserCircle2, Send, Loader2 } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../supabase";

const LOCAL_COMMENTS_KEY = "rusdi-portfolio-guestbook-v1";

const Komentar = () => {
  const [comments, setComments] = useState([]);
  const [userName, setUserName] = useState("");
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadLocal = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(LOCAL_COMMENTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setComments(parsed);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    setComments([]);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      loadLocal();
      return;
    }

    let cancelled = false;
    const fetchComments = async () => {
      try {
        const { data, error: err } = await supabase
          .from("portfolio_comments")
          .select("id, content, user_name, created_at, is_pinned")
          .order("is_pinned", { ascending: false })
          .order("created_at", { ascending: false });

        if (!cancelled && !err && data) {
          setComments(data);
        }
      } catch {
        if (!cancelled) loadLocal();
      }
    };

    fetchComments();

    const channel = supabase
      .channel("portfolio-comments-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "portfolio_comments" },
        () => fetchComments()
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [loadLocal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = userName.trim();
    const content = newComment.trim();
    if (!name || !content) return;

    setError("");
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { error: insertErr } = await supabase
          .from("portfolio_comments")
          .insert([{ content, user_name: name, is_pinned: false }]);
        if (insertErr) throw insertErr;
      } else {
        const entry = {
          id: `${Date.now()}`,
          user_name: name,
          content,
          created_at: new Date().toISOString(),
          is_pinned: false,
        };
        const updated = [entry, ...comments];
        setComments(updated);
        try {
          window.localStorage.setItem(
            LOCAL_COMMENTS_KEY,
            JSON.stringify(updated)
          );
        } catch {
          // ignore
        }
      }
      setUserName("");
      setNewComment("");
    } catch {
      setError("Gagal mengirim komentar. Silakan coba lagi");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  return (
    <div className="w-full bg-[#11131B] rounded-2xl border border-white/10">
      <div className="p-6 sm:p-8 border-b border-white/10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MessageCircle
              className="w-[18px] h-[18px] text-[#B4B9C7]"
              strokeWidth={1.5}
            />
            <h3 className="font-display text-xl font-medium text-[#F4F4F6]">
              Buku Tamu
            </h3>
          </div>
          <span className="font-mono text-xs text-[#8E95A8] tabular-nums">
            {comments.length} catatan
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="comment-name"
              className="block text-sm font-medium text-[#F4F4F6]"
            >
              Nama
            </label>
            <input
              id="comment-name"
              type="text"
              maxLength={50}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Nama lengkap"
              className="w-full h-11 px-4 rounded-lg bg-[#090A0F] border border-white/15 text-sm text-[#F4F4F6] placeholder-[#8E95A8] focus:outline-none focus:border-[#F59E0B] transition-colors"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="comment-body"
              className="block text-sm font-medium text-[#F4F4F6]"
            >
              Pesan
            </label>
            <textarea
              id="comment-body"
              maxLength={300}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Tulis pesan singkat"
              className="w-full px-4 py-3 rounded-lg bg-[#090A0F] border border-white/15 text-sm text-[#F4F4F6] placeholder-[#8E95A8] focus:outline-none focus:border-[#F59E0B] transition-colors resize-none min-h-[112px]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-surface-depth w-full h-11 bg-[#181B26] hover:border-amber-400/50 border border-white/15 rounded-lg font-medium text-sm text-[#F4F4F6] transition-[border-color,color,transform] duration-150 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F59E0B]" strokeWidth={1.5} />
                <span>Mengirim</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-[#B4B9C7]" strokeWidth={1.5} />
                <span>Kirim Komentar</span>
              </>
            )}
          </button>
        </form>

        <div className="divide-y divide-white/10 max-h-[320px] overflow-y-auto pt-2 border-t border-white/10">
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <UserCircle2
                className="w-8 h-8 text-[#8E95A8] mx-auto mb-2"
                strokeWidth={1.5}
              />
              <p className="text-sm text-[#B4B9C7]">
                Belum ada catatan. Tulis pesan pertama di atas
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="py-4">
                <div className="flex items-start gap-3">
                  <UserCircle2
                    className="w-5 h-5 text-[#B4B9C7] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-4 mb-1">
                      <h4 className="font-medium text-sm text-[#F4F4F6] truncate">
                        {comment.user_name}
                      </h4>
                      <span className="text-xs font-mono text-[#8E95A8] tabular-nums shrink-0">
                        {formatDate(comment.created_at)}
                      </span>
                    </div>
                    <p className="text-[#B4B9C7] text-sm break-words leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Komentar;
