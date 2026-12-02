"use client";

import { useMemo, useState } from "react";
import { ScheduleDay } from "@/lib/types/types";
import { useEscapeKey } from "@/lib/hooks/use-escape-key";
import { CalendarGrid } from "./calendar-grid";
import { LegendSidebar } from "./legend-sidebar";

interface CalendarProps {
  schedule: ScheduleDay[];
  state?: any;
  onOpenConfig: () => void;
}

export function Calendar({ schedule, state, onOpenConfig }: CalendarProps) {
  const [isLegendOpen, setIsLegendOpen] = useState(false);

  useEscapeKey(() => setIsLegendOpen(false), isLegendOpen);

  const legendData = useMemo(() => {
    if (!schedule?.length) return [];
    const map = new Map();
    schedule.forEach((day) => {
      if (day.group && day.employees) {
        if (!map.has(day.group.id)) {
          map.set(day.group.id, {
            group: day.group,
            employees: day.employees,
          });
        }
      }
    });
    return Array.from(map.values());
  }, [schedule]);

  if (!schedule?.length) return null;

  return (
    <div className="flex flex-1 min-h-0 h-full w-full lg:overflow-hidden relative">
      <CalendarGrid
        schedule={schedule}
        state={state}
        legendData={legendData}
        setIsLegendOpen={setIsLegendOpen}
        onOpenConfig={onOpenConfig}
      />
      <LegendSidebar
        legendData={legendData}
        isLegendOpen={isLegendOpen}
        setIsLegendOpen={setIsLegendOpen}
      />
    </div>
  );
}
