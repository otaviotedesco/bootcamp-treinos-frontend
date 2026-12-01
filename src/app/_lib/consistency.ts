export interface ConsistencyDay {
  workoutDayCompleted: boolean;
  workoutDayStarted: boolean;
}

export type ConsistencyByDay = Record<string, ConsistencyDay>;

export type ConsistencyStatus = "completed" | "started" | "none" | "future";

export const getConsistencyStatus = (
  consistencyByDay: ConsistencyByDay,
  date: string,
  today: string,
): ConsistencyStatus => {
  const consistency = consistencyByDay[date];

  if (consistency?.workoutDayCompleted) {
    return "completed";
  }

  if (consistency?.workoutDayStarted) {
    return "started";
  }

  return date > today ? "future" : "none";
};
