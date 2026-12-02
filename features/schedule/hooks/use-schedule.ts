import { useEffect, useMemo, useRef, useState } from "react";
import { Employee, Group, Holiday, Regime } from "@/lib/types/types";
import { getHolidaysForYear } from "@/features/management/utils/holidays";
import { generateSchedule } from "@/features/schedule/utils/schedule-generator";
import { useLanguage } from "@/lib/contexts/language-context";
import { getScheduleData } from "@/lib/api/client";

function buildVisitorDemoData(language: "pt" | "en"): {
  groups: Group[];
  employees: Employee[];
} {
  const alphaId = "demo-team-alpha";
  const betaId = "demo-team-beta";
  const groups: Group[] = [
    {
      id: alphaId,
      name: language === "pt" ? "Equipe Alpha" : "Team Alpha",
      color: "#ef4444",
    },
    {
      id: betaId,
      name: language === "pt" ? "Equipe Beta" : "Team Beta",
      color: "#10b981",
    },
  ];
  const employees: Employee[] = [
    { id: "demo-emp-1", name: "Ana Silva", groupId: alphaId },
    { id: "demo-emp-2", name: "Lucas Costa", groupId: alphaId },
    { id: "demo-emp-3", name: "Marina Lima", groupId: alphaId },
    { id: "demo-emp-4", name: "Pedro Rocha", groupId: betaId },
    { id: "demo-emp-5", name: "Carla Souza", groupId: betaId },
    { id: "demo-emp-6", name: "Rafael Dias", groupId: betaId },
  ];
  return { groups, employees };
}

export function useSchedule(signedIn = false, sessionPending = false) {
  const { language } = useLanguage();
  const visitorSeededRef = useRef(false);

  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [regime, setRegime] = useState<Regime>("business_days");
  const [startingGroupId, setStartingGroupId] = useState<string | undefined>();

  const [groups, setGroups] = useState<Group[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [customHolidays, setCustomHolidays] = useState<Holiday[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [generated, setGenerated] = useState(false);

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    if (sessionPending) return;
    if (!signedIn) {
      if (!visitorSeededRef.current) {
        visitorSeededRef.current = true;
        const demo = buildVisitorDemoData(language);
        setGroups(demo.groups);
        setEmployees(demo.employees);
        setStartingGroupId(demo.groups[0]?.id);
        setGenerated(true);
      }
      setIsInitialLoad(false);
      return;
    }

    visitorSeededRef.current = false;
    let cancelled = false;

    async function fetchData() {
      setIsInitialLoad(true);

      try {
        const data = await getScheduleData();
        if (cancelled) return;

        setGroups(data.groups);
        setEmployees(data.employees);
        setCustomHolidays(data.holidays);
        setStartingGroupId((current) =>
          current && data.groups.some((group) => group.id === current)
            ? current
            : data.groups[0]?.id,
        );
        setGenerated(data.groups.length > 0);
      } catch (error) {
        console.error("Failed to load schedule", error);
      } finally {
        if (!cancelled) setIsInitialLoad(false);
      }
    }

    void fetchData();
    return () => {
      cancelled = true;
    };
  }, [language, signedIn, sessionPending]);

  useEffect(() => {
    const national = getHolidaysForYear(year, language);
    setHolidays([...national, ...customHolidays]);
  }, [year, language, customHolidays]);

  const schedule = useMemo(() => {
    let actualStartId = startingGroupId;
    if (!actualStartId && groups.length > 0) actualStartId = groups[0].id;

    const rawSchedule = generateSchedule({
      month,
      year,
      regime,
      groups,
      holidays,
      startingGroupId: actualStartId,
    });

    return rawSchedule.map((day) => {
      if (!day.group) return day;

      const groupEmployees = employees.filter((e) => e.groupId === day.group!.id);

      return { ...day, employees: groupEmployees };
    });
  }, [month, year, regime, groups, employees, holidays, startingGroupId]);

  return {
    state: {
      month,
      year,
      regime,
      groups,
      employees,
      holidays,
      customHolidays,
      startingGroupId,
      isLoading: isInitialLoad,
      signedIn,
      generated,
    },
    setters: {
      setMonth,
      setYear,
      setRegime,
      setGroups,
      setEmployees,
      setHolidays,
      setCustomHolidays,
      setStartingGroupId,
      setGenerated,
    },
    schedule,
  };
}
