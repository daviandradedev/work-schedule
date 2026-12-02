"use client";

import { Compass, Home } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/contexts/language-context";

export default function NotFound() {
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--ink)]">
      <section className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <Compass size={24} aria-hidden="true" />
        </div>
        <p className="font-mono text-5xl font-black leading-none tracking-tight text-accent tabular-nums">
          404
        </p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight">
          {pt ? "Página não encontrada" : "Page not found"}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
          {pt
            ? "O endereço que você abriu não existe ou foi movido. Volte para o gerador de escalas."
            : "The address you opened does not exist or has moved. Return to the schedule generator."}
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-fg transition-colors hover:bg-accent-hover active:scale-[0.97]"
          >
            <Home size={15} aria-hidden="true" />
            <span>{pt ? "Voltar ao início" : "Back to home"}</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
