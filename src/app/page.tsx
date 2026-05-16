"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lesson } from "@/entities/lesson/model/types";
import { getSchedule } from "@/shared/api/scheduleApi";
import { DAYS_OF_WEEK } from "@/shared/constants/days";
import { LESSON_TYPE_STYLES } from "@/shared/constants/lessonTypes";
import { Button } from "@/shared/ui/Button";
import { PageShell } from "@/shared/ui/PageShell";

const getLessonOrder = (lesson: Lesson) =>
  DAYS_OF_WEEK.indexOf(lesson.dayOfWeek) * 10000 + Number(lesson.startTime.replace(":", ""));

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  }).format(date);

const formatWeekday = (date: Date) =>
  new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
  }).format(date);

const formatTime = (date: Date) =>
  new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export default function HomePage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timerId = window.setInterval(() => setNow(new Date()), 30000);

    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    const loadLessons = async () => {
      try {
        const schedule = await getSchedule();
        setLessons(schedule.lessons);
      } finally {
        setIsLoading(false);
      }
    };

    void loadLessons();
  }, []);

  const upcomingLessons = useMemo(
    () => [...lessons].sort((a, b) => getLessonOrder(a) - getLessonOrder(b)).slice(0, 3),
    [lessons],
  );

  const currentWeekday = now ? capitalize(formatWeekday(now)) : "Сегодня";
  const currentDate = now ? formatDate(now) : "";
  const currentTime = now ? formatTime(now) : "--:--";

  return (
    <PageShell>
      <section className="grid items-start gap-10 pb-8 pt-2 lg:grid-cols-[1.1fr_0.9fr] lg:pt-8">
        <div className="pt-1 lg:pt-0">
          <p className="mb-4 font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.18em] text-teal-800">
            Сегодня
          </p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-slate-950 sm:text-6xl lg:text-5xl xl:text-6xl">
            Учебный день под контролем
          </h1>
          <div className="mt-6 grid max-w-xl gap-3 rounded-lg border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="font-[var(--font-text)] text-lg font-extrabold text-slate-900">
                {currentWeekday}
                {currentDate ? `, ${currentDate}` : ""}
              </p>
              <p className="mt-1 font-[var(--font-text)] text-sm font-bold text-slate-500">
                Текущая учебная неделя
              </p>
            </div>
            <div className="rounded-lg bg-teal-700 px-4 py-3 text-center font-[var(--font-text)] text-2xl font-extrabold text-white">
              {currentTime}
            </div>
          </div>
          <p className="mt-6 max-w-2xl font-[var(--font-text)] text-lg font-semibold leading-8 text-slate-600">
            Следи за парами, временем занятий и аудиторией в одном расписании.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/schedule">Открыть расписание</Button>
            <Button href="/schedule/new" variant="secondary">
              Добавить занятие
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-white/80 bg-white/78 p-5 shadow-xl backdrop-blur">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">
                Сегодня и дальше
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-950">Ближайшие занятия</h2>
            </div>
            <Button href="/schedule" variant="secondary" className="min-h-10 px-4">
              Открыть расписание
            </Button>
          </div>

          {isLoading ? (
            <div className="rounded-lg bg-white p-5 font-[var(--font-text)] text-sm font-bold text-slate-600 shadow-sm">
              Загружаем ближайшие занятия...
            </div>
          ) : upcomingLessons.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 font-[var(--font-text)] text-sm font-bold leading-6 text-slate-600">
              Пока нет занятий. Добавьте первое занятие в расписание.
            </div>
          ) : (
            <div className="grid gap-4">
              {upcomingLessons.map((lesson) => (
                <article key={lesson.id} className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${LESSON_TYPE_STYLES[lesson.type]}`}>
                      {lesson.type}
                    </span>
                    <span className="font-[var(--font-text)] text-sm font-extrabold text-slate-500">
                      {lesson.dayOfWeek}, {lesson.startTime} - {lesson.endTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-950">{lesson.subject}</h3>
                  <div className="mt-3 grid gap-1 font-[var(--font-text)] text-sm font-bold text-slate-600">
                    <p>{lesson.teacher}</p>
                    <p>{lesson.classroom}</p>
                  </div>
                  {lesson.note ? (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 font-[var(--font-text)] text-sm font-semibold leading-6 text-slate-600">
                      {lesson.note}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
