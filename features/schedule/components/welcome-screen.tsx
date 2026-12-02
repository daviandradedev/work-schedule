"use client";

import { CalendarIcon, Play } from "lucide-react";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/contexts/language-context";

interface WelcomeScreenProps {
  setIsWizardOpen: (val: boolean) => void;
  signedIn?: boolean;
}

export function WelcomeScreen({
  setIsWizardOpen,
  signedIn = false,
}: WelcomeScreenProps) {
  const { t } = useLanguage();

  return (
    <div className="work-welcome-backdrop flex flex-1 w-full flex-col">
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-7 text-center shadow-sm backdrop-blur-md sm:p-8">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <CalendarIcon size={28} aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
            {t("welcome.title")}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
            {t("welcome.subtitle")}
          </p>
          <Button
            onClick={() => setIsWizardOpen(true)}
            className="mt-6 h-12 w-full rounded-full bg-accent text-xs font-bold uppercase tracking-widest text-accent-fg transition-colors hover:bg-accent-hover active:scale-[0.98]"
          >
            <Play size={15} className="mr-2" aria-hidden="true" />
            {t("welcome.start")}
          </Button>
          {!signedIn ? (
            <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
              {t("explore.bannerText")}
            </p>
          ) : null}
        </div>
      </div>

      <Footer />
    </div>
  );
}
