"use server";

import dayjs from "dayjs";
import { revalidatePath } from "next/cache";

import {
  completeWorkoutSession,
  startWorkoutSession,
} from "@/app/_lib/api/fetch-generated";

interface CompleteWorkoutActionInput {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
}

const revalidateWorkoutPages = (workoutPlanId: string, workoutDayId: string) => {
  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  revalidatePath("/");
  revalidatePath("/stats");
};

export const startWorkoutAction = async (
  workoutPlanId: string,
  workoutDayId: string,
) => {
  await startWorkoutSession(workoutPlanId, workoutDayId);
  revalidateWorkoutPages(workoutPlanId, workoutDayId);
};

export const completeWorkoutAction = async ({
  workoutPlanId,
  workoutDayId,
  sessionId,
}: CompleteWorkoutActionInput) => {
  await completeWorkoutSession(workoutPlanId, workoutDayId, sessionId, {
    completedAt: dayjs().toISOString(),
  });
  revalidateWorkoutPages(workoutPlanId, workoutDayId);
};
