"use client";

import { LogIn, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useEscapeKey } from "@/lib/hooks/use-escape-key";
import { redirectToAuthLogin } from "@/lib/login-redirect";
import { useLanguage } from "@/lib/contexts/language-context";

const DISMISS_KEY = "ws-explore-notice";
const DISMISS_EVENT = "ws-explore-notice";

function subscribeExploreNotice(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

export function ExplorePromptModal() {
  const { t } = useLanguage();
  const dismissed = useSyncExternalStore(
    subscribeExploreNotice,
    () => sessionStorage.getItem(DISMISS_KEY) === "1",
    () => true,
  );

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, "1");
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  useEscapeKey(dismiss, !dismissed);

  if (dismissed) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="explore-prompt-title"
        aria-describedby="explore-prompt-body"
        className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-accent">
            {t("explore.eyebrow")}
          </p>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t("closeOverlay")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--bg-accent)] hover:text-[var(--ink)]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <h2 id="explore-prompt-title" className="mt-2 text-xl font-extrabold tracking-tight">
          {t("explore.title")}
        </h2>
        <p id="explore-prompt-body" className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {t("explore.body")}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={redirectToAuthLogin}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-accent px-4 text-sm font-bold text-accent-fg transition-colors hover:bg-accent-hover active:scale-[0.97]"
          >
            <LogIn size={15} aria-hidden="true" />
            <span>{t("explore.signInAction")}</span>
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--ink)] transition-transform hover:bg-[var(--bg-accent)] active:scale-[0.97]"
          >
            {t("explore.continue")}
          </button>
        </div>
      </div>
    </div>
  );
}
