import { format, getDay } from "date-fns";
import { enUS, ptBR } from "date-fns/locale";
import { CalendarIcon, Download, Settings, Users } from "lucide-react";
import { ScheduleDay } from "@/lib/types/types";
import { useLanguage } from "@/lib/contexts/language-context";
import { exportToPdf } from "@/features/schedule/utils/export-pdf";
import { CalendarDayItem } from "./calendar-day-item";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

interface CalendarGridProps {
  schedule: ScheduleDay[];
  state: any;
  legendData: any[];
  setIsLegendOpen: (val: boolean) => void;
  onOpenConfig: () => void;
}

export function CalendarGrid({
  schedule,
  state,
  legendData,
  setIsLegendOpen,
  onOpenConfig,
}: CalendarGridProps) {
  const { language, t } = useLanguage();
  const dateLocale = language === "pt" ? ptBR : enUS;

  const rawWeekdays = t("calendar.weekdays") as string[];
  const weekdays = [...rawWeekdays.slice(1), rawWeekdays[0]];

  const firstDay = new Date(state.year, state.month - 1, 1);
  const startingDayIndex = (getDay(firstDay) + 6) % 7;

  return (
    <div className="flex-1 flex flex-col min-w-0 min-h-0 relative z-10">
      <div className="shrink-0 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/95 dark:bg-zinc-950/95 px-3 pt-4 pb-2.5 md:px-6 2xl:px-8">
        <div className="flex flex-wrap justify-between items-start md:items-center gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl 2xl:text-4xl font-black tracking-tighter dark:text-white uppercase leading-none">
              {format(firstDay, "MMMM yyyy", { locale: dateLocale })}
            </h1>
            <p className="text-zinc-500 text-xs md:text-sm flex items-center gap-1.5 mt-1.5">
              <CalendarIcon size={14} aria-hidden="true" /> {t("calendar.officialSchedule")}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              onClick={() => exportToPdf(schedule, state.month, state.year, language, t)}
              className="h-9 px-4 bg-accent hover:bg-accent-hover text-accent-fg shadow-sm transition-all outline-none border-none"
            >
              <Download size={15} aria-hidden="true" />
              <span className="hidden md:inline">Download PDF</span>
            </Button>

            {legendData.length > 0 && (
              <button
                type="button"
                onClick={() => setIsLegendOpen(true)}
                aria-label={t("tabs.teams")}
                title={t("tabs.teams")}
                className="flex 2xl:hidden items-center justify-center h-9 w-9 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl shadow-sm hover:opacity-90 transition-opacity"
              >
                <Users size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {legendData.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 2xl:hidden">
            {legendData.map((data: any) => (
              <button
                key={data.group.id}
                type="button"
                onClick={() => setIsLegendOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-700 dark:text-zinc-200"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: data.group.color }}
                  aria-hidden="true"
                />
                <span>{data.group.name}</span>
                <span className="text-zinc-400 font-semibold">({data.employees.length})</span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-3 grid grid-cols-7 gap-1 md:gap-2 2xl:gap-3">
          {weekdays.map((day: string) => (
            <div
              key={day}
              className="text-center text-[9px] md:text-[10px] font-black uppercase text-zinc-400 tracking-widest"
            >
              <span className="hidden lg:inline">{day}</span>
              <span className="lg:hidden">{day.substring(0, 3)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 lg:overflow-y-auto px-3 py-3 md:px-6 md:py-4 2xl:px-8 custom-scrollbar">
        <div className="grid grid-cols-7 gap-1 md:gap-2 2xl:gap-3 pb-4">
          {Array.from({ length: startingDayIndex }).map((_, i) => (
            <div
              key={`prev-${i}`}
              className="min-h-[65px] md:min-h-[100px] 2xl:min-h-[115px] rounded-xl 2xl:rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800/50 bg-zinc-50/30 dark:bg-zinc-900/10 flex items-center justify-center"
            />
          ))}

          {schedule.map((day) => (
            <CalendarDayItem key={day.date.toISOString()} day={day} t={t} />
          ))}
        </div>

        <div className="sticky bottom-4 z-30 flex justify-start pt-2 pb-1 pointer-events-none lg:hidden">
          <button
            type="button"
            onClick={onOpenConfig}
            aria-label={t("controlPanel")}
            title={t("controlPanel")}
            className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-fg shadow-xl transition-transform hover:bg-accent-hover active:scale-95"
          >
            <Settings size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
