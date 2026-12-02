"use client";

import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "@/lib/contexts/language-context";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language } = useLanguage();
  const pt = language === "pt";

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--ink)]">
      <section className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <AlertTriangle size={24} aria-hidden="true" />
        </div>
        <p className="font-mono text-5xl font-black leading-none tracking-tight text-accent tabular-nums">
          500
        </p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight">
          {pt ? "Algo deu errado" : "Something went wrong"}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
          {pt
            ? "Ocorreu um erro inesperado ao carregar a escala. Tente novamente ou volte ao início."
            : "An unexpected error occurred while loading the schedule. Try again or return home."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-fg transition-colors hover:bg-accent-hover active:scale-[0.97]"
          >
            <RefreshCw size={15} aria-hidden="true" />
            <span>{pt ? "Tentar novamente" : "Try again"}</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--bg-accent)]"
          >
            <Home size={15} aria-hidden="true" />
            <span>{pt ? "Voltar ao início" : "Back to home"}</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
