import dayjs, { type Dayjs } from "dayjs";

import {
  type ConsistencyByDay,
  getConsistencyStatus,
} from "@/app/_lib/consistency";
import { cn } from "@/lib/utils";

const MONTH_LABELS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

interface ConsistencyHeatmapProps {
  consistencyByDay: ConsistencyByDay;
  from: Dayjs;
  to: Dayjs;
}

const getMonday = (date: Dayjs) => date.subtract((date.day() + 6) % 7, "day");

const buildWeeks = (from: Dayjs, to: Dayjs) => {
  const firstMonday = getMonday(from);
  const weeksCount = Math.ceil(to.diff(firstMonday, "day") / 7) + 1;

  return Array.from({ length: weeksCount }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, dayIndex) => {
      const date = firstMonday.add(weekIndex * 7 + dayIndex, "day");
      const isInRange = !date.isBefore(from, "day") && !date.isAfter(to, "day");

      return isInRange ? date : null;
    }),
  );
};

const getMonthLabel = (week: Array<Dayjs | null>) => {
  const firstDayOfMonth = week.find((date) => date?.date() === 1);

  return firstDayOfMonth ? MONTH_LABELS[firstDayOfMonth.month()] : null;
};

export const ConsistencyHeatmap = ({
  consistencyByDay,
  from,
  to,
}: ConsistencyHeatmapProps) => {
  const todayKey = dayjs().format("YYYY-MM-DD");
  const weeks = buildWeeks(from, to);

  return (
    <div className="w-full rounded-xl border border-border p-5">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
      >
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex min-w-0 flex-col gap-1">
            <p className="h-[17px] overflow-visible text-xs leading-[1.4] whitespace-nowrap text-muted-foreground">
              {getMonthLabel(week)}
            </p>
            {week.map((date, dayIndex) => {
              if (!date) {
                return <div key={dayIndex} className="aspect-square w-full" />;
              }

              const dateKey = date.format("YYYY-MM-DD");
              const status = getConsistencyStatus(
                consistencyByDay,
                dateKey,
                todayKey,
              );

              return (
                <div
                  key={dateKey}
                  title={dateKey}
                  className={cn(
                    "aspect-square w-full rounded-md border border-border",
                    status === "completed" && "border-primary bg-primary",
                    status === "started" &&
                      "border-primary-soft bg-primary-soft",
                    status === "future" && "bg-secondary",
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
