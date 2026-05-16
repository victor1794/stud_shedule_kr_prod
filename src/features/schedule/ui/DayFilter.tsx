"use client";

import { ALL_DAYS_FILTER, DAYS_OF_WEEK, type DayFilterValue } from "@/shared/constants/days";

type DayFilterProps = {
  value: DayFilterValue;
  onChange: (value: DayFilterValue) => void;
};

export function DayFilter({ value, onChange }: DayFilterProps) {
  const options: DayFilterValue[] = [ALL_DAYS_FILTER, ...DAYS_OF_WEEK];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {options.map((day) => {
        const isActive = value === day;

        return (
          <button
            key={day}
            type="button"
            onClick={() => onChange(day)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 font-[var(--font-text)] text-sm font-extrabold transition ${
              isActive
                ? "border-teal-700 bg-teal-700 !text-white hover:!text-white"
                : "border-slate-200 bg-white/80 text-slate-700 hover:border-teal-300"
            }`}
          >
            {day}
          </button>
        );
      })}
    </div>
  );
}
