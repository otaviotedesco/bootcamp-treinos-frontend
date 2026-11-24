"use server";

import { revalidatePath } from "next/cache";
import { startWorkoutSession, completeWorkoutSession } from "@/app/_lib/api/fetch-generated";

export async function startWorkoutAction(workoutPlanId: string, workoutDayId: string) {
  const res = await startWorkoutSession(workoutPlanId, workoutDayId);
  if (res.status === 201) {
    revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  }
}

export async function completeWorkoutAction(
  workoutPlanId: string,
  workoutDayId: string,
  sessionId: string,
) {
  const res = await completeWorkoutSession(workoutPlanId, workoutDayId, sessionId, {
    completedAt: new Date().toISOString(),
  });
  if (res.status === 200) {
    revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  }
}
