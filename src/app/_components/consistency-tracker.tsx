import dayjs from "dayjs";

interface ConsistencyDay {
  workoutDayCompleted: boolean;
  workoutDayStarted: boolean;
}

interface ConsistencyData {
  [date: string]: ConsistencyDay;
}

interface ConsistencyTrackerProps {
  consistencyByDay: ConsistencyData;
}

export function ConsistencyTracker({ consistencyByDay }: ConsistencyTrackerProps) {
  const start = dayjs().startOf("week").subtract(1, "week").subtract(1, "week");
  const days = Array.from({ length: 21 }, (_, i) => dayjs().startOf("day").subtract(i, "day").format("YYYY-MM-DD"));

  return (
    <section aria-label="Consistência semanal" className="w-full">
      <p className="mb-2 text-sm font-medium text-muted-foreground">Consistência semanal</p>
      <div className="flex gap-1 overflow-x-auto">
        {days.map((date) => {
          const today = new Date().toISOString().slice(0, 10);
          const data = consistencyByDay[date];
          const completed = data?.workoutDayCompleted === true;
          const started = data?.workoutDayStarted === true;
          let color = "bg-foreground";
          if (completed) color = "bg-primary";
          else if (started) color = "bg-primary/40";
          else if (date > today) color = "bg-muted";
          return (
            <div
              key={date}
              title={date}
              className={`h-8 w-8 shrink-0 rounded ${color}`}
            />
          );
        })}
      </div>
    </section>
  );
}
