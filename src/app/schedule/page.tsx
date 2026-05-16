"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Lesson } from "@/entities/lesson/model/types";
import { ScheduleList } from "@/features/schedule/ui/ScheduleList";
import { ALL_DAYS_FILTER, type DayFilterValue } from "@/shared/constants/days";
import { getSchedule } from "@/shared/api/scheduleApi";
import { Button } from "@/shared/ui/Button";
import { DayFilter } from "@/features/schedule/ui/DayFilter";
import { PageShell } from "@/shared/ui/PageShell";

function SchedulePageContent() {
  const searchParams = useSearchParams();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [dayFilter, setDayFilter] = useState<DayFilterValue>(ALL_DAYS_FILTER);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSchedule = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const schedule = await getSchedule();
        setLessons(schedule.lessons);
      } catch {
        setError("Не удалось загрузить расписание");
      } finally {
        setIsLoading(false);
      }
    };

    void loadSchedule();
  }, []);

  const filteredLessons = useMemo(
    () =>
      dayFilter === ALL_DAYS_FILTER
        ? lessons
        : lessons.filter((lesson) => lesson.dayOfWeek === dayFilter),
    [dayFilter, lessons],
  );

  const action = searchParams.get("action");
  const successMessage =
    action === "created"
      ? "Занятие добавлено в расписание"
      : action === "updated"
        ? "Изменения сохранены"
        : action === "deleted"
          ? "Занятие удалено"
          : null;

  return (
    <PageShell>
      <section className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">
            Расписание студента
          </p>
          <h1 className="text-4xl font-extrabold text-slate-950">Учебная неделя</h1>
          <p className="mt-3 max-w-2xl font-[var(--font-text)] text-base font-semibold leading-7 text-slate-600">
            Просматривайте пары по дням, быстро находите нужную аудиторию и держите
            учебные планы под рукой.
          </p>
        </div>
        <Button href="/schedule/new">Добавить занятие</Button>
      </section>

      {successMessage ? (
        <div className="mb-5 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 font-[var(--font-text)] text-sm font-extrabold text-teal-800">
          {successMessage}
        </div>
      ) : null}

      <div className="mb-6">
        <DayFilter value={dayFilter} onChange={setDayFilter} />
      </div>

      {isLoading ? (
        <div className="rounded-lg bg-white/75 p-8 font-[var(--font-text)] font-bold text-slate-600">
          Загрузка расписания...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-8 font-[var(--font-text)] font-bold text-red-700">
          {error}
        </div>
      ) : (
        <ScheduleList lessons={filteredLessons} />
      )}
    </PageShell>
  );
}

export default function SchedulePage() {
  return (
    <Suspense
      fallback={
        <PageShell>
          <div className="rounded-lg bg-white/75 p-8 font-[var(--font-text)] font-bold text-slate-600">
            Загрузка расписания...
          </div>
        </PageShell>
      }
    >
      <SchedulePageContent />
    </Suspense>
  );
}
