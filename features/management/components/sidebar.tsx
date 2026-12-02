import { useState } from "react";
import { CalendarDays, Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/contexts/language-context";
import { TeamsTab } from "@/features/teams/components/teams-tab";
import { HolidaysTab } from "./holidays-tab";
import { ConfigTab } from "./config-tab";
import { useEscapeKey } from "@/lib/hooks/use-escape-key";

export function Sidebar({
  state,
  setters,
  isOpen,
  setIsOpen,
}: {
  state: any;
  setters: any;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"main" | "holidays">("main");

  useEscapeKey(() => setIsOpen(false), isOpen);

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity"
          aria-label={t("closeOverlay")}
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[85vw] sm:w-80 lg:w-72 xl:w-80 2xl:w-96 flex flex-col bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 h-[100dvh] lg:h-full transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none lg:relative lg:translate-x-0 shrink-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="px-4 py-3.5 2xl:px-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center shrink-0">
          <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-accent truncate">
            <Settings className="w-4 h-4 flex-shrink-0 text-accent" aria-hidden="true" />
            {t("tabs.config")}
          </h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label={t("closeOverlay")}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-accent"
          >
            <CalendarDays size={14} aria-hidden="true" />
            <span>{t("sidebar.calendar")}</span>
            <X size={13} aria-hidden="true" />
          </button>
        </div>

        <div className="flex border-b border-zinc-100 dark:border-zinc-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("main")}
            className={cn(
              "flex-1 px-3 py-3 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap",
              activeTab === "main"
                ? "border-accent text-accent"
                : "border-transparent text-zinc-400 hover:text-zinc-600",
            )}
          >
            {t("sidebar.teamsAndSchedule")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("holidays")}
            className={cn(
              "flex-1 px-3 py-3 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 whitespace-nowrap",
              activeTab === "holidays"
                ? "border-accent text-accent"
                : "border-transparent text-zinc-400 hover:text-zinc-600",
            )}
          >
            {t("tabs.holidays")}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 2xl:p-5 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === "main" && (
              <motion.div
                key="main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8 pb-6"
              >
                <section>
                  <TeamsTab state={state} setters={setters} />
                </section>
                <hr className="border-zinc-100 dark:border-zinc-800" />
                <section>
                  <ConfigTab state={state} setters={setters} />
                </section>
              </motion.div>
            )}

            {activeTab === "holidays" && (
              <motion.div
                key="holidays"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <HolidaysTab state={state} setters={setters} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </>
  );
}
