import dayjs from "dayjs";

import {
  type ConsistencyByDay,
  getConsistencyStatus,
} from "@/app/_lib/consistency";
import { cn } from "@/lib/utils";

const WEEK_DAY_INITIALS = ["S", "T", "Q", "Q", "S", "S", "D"];

interface ConsistencyTrackerProps {
  consistencyByDay: ConsistencyByDay;
}

export const ConsistencyTracker = ({
  consistencyByDay,
}: ConsistencyTrackerProps) => {
  const today = dayjs();
  const todayKey = today.format("YYYY-MM-DD");
  const monday = today.subtract((today.day() + 6) % 7, "day");

  return (
    <div className="flex flex-1 items-center justify-between rounded-xl border border-border p-5">
      {WEEK_DAY_INITIALS.map((initial, index) => {
        const date = monday.add(index, "day").format("YYYY-MM-DD");
        const status = getConsistencyStatus(consistencyByDay, date, todayKey);
        const isToday = date === todayKey;

        return (
          <div key={date} className="flex flex-col items-center gap-1.5">
            <div
              title={date}
              className={cn(
                "size-5 rounded-md border border-border",
                status === "completed" && "border-primary bg-primary",
                status === "started" && "border-primary-soft bg-primary-soft",
                isToday && status === "none" && "border-[1.6px] border-primary",
              )}
            />
            <span className="text-xs leading-[1.4] text-muted-foreground">
              {initial}
            </span>
          </div>
        );
      })}
    </div>
  );
};
