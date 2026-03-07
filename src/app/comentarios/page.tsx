"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, ArrowLeft, Send, User } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type CommentItem = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

/* ------------------------------------------------------------------ */
/*  Comment Card (SRP)                                                 */
/* ------------------------------------------------------------------ */

function CommentCard({ comment }: { comment: CommentItem }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/[0.07]">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9dff00]/10 text-[#9dff00]">
          <User className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">{comment.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">
            {comment.message}
          </p>
          <p className="mt-2 text-xs text-white/30">
            {new Date(comment.createdAt).toLocaleString("es-CL")}
          </p>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Comentarios Page                                                   */
/* ------------------------------------------------------------------ */

export default function ComentariosPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState<CommentItem[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("mvpComments");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved) as CommentItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const persistComments = (items: CommentItem[]) => {
    setComments(items);
    window.localStorage.setItem("mvpComments", JSON.stringify(items));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    persistComments([
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      },
      ...comments,
    ]);
    setName("");
    setMessage("");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-5 py-4 sm:px-8">
          <div className="mx-auto w-full max-w-3xl animate-fade-in-up">
            {/* Title */}
            <div className="mb-6 flex items-center gap-3">
              <Link
                href="/menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#9dff00]/40 hover:text-[#9dff00]"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div>
                <h1 className="flex items-center gap-2 font-[var(--font-koho)] text-[clamp(20px,4vw,28px)] font-semibold text-white">
                  <MessageSquare className="h-6 w-6 text-[#9dff00]" />
                  Comentarios
                </h1>
                <p className="text-xs text-white/50 sm:text-sm">
                  Comparte tu opinión con la comunidad
                </p>
              </div>
            </div>

            {/* New Comment Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5"
            >
              <h2 className="mb-3 text-sm font-semibold text-[#ffe100]">
                Nuevo comentario
              </h2>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="comment-name"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 flex-1 rounded-lg border border-white/10 bg-black/50 px-4 text-sm text-white outline-none transition focus:border-[#9dff00]/60"
                />
                <input
                  id="comment-message"
                  placeholder="Escribe tu comentario..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="h-11 flex-[2] rounded-lg border border-white/10 bg-black/50 px-4 text-sm text-white outline-none transition focus:border-[#9dff00]/60"
                />
                <button
                  type="submit"
                  disabled={!name.trim() || !message.trim()}
                  className="flex h-11 items-center justify-center gap-2 rounded-full border border-[#9dff00]/60 bg-[linear-gradient(180deg,_rgba(70,90,0,0.8),_rgba(40,50,0,0.9))] px-6 text-sm font-semibold text-[#9dff00] shadow-[0px_2px_8px_rgba(157,255,0,0.3)] transition hover:scale-[1.02] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  Enviar
                </button>
              </div>
            </form>

            {/* Comments List */}
            <section className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
              <h2 className="mb-3 text-sm font-semibold text-[#ffe100]">
                Historial ({comments.length})
              </h2>
              {comments.length > 0 ? (
                <div className="flex flex-col gap-2 stagger-children">
                  {comments.map((comment) => (
                    <CommentCard key={comment.id} comment={comment} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <MessageSquare className="h-12 w-12 text-white/15" />
                  <p className="text-sm text-white/40">Sin comentarios aún</p>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-6 pt-4 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
