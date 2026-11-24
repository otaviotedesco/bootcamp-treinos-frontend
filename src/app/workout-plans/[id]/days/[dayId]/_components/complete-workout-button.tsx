"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { completeWorkoutAction } from "../_actions";

export function CompleteWorkoutButton({
  workoutPlanId,
  workoutDayId,
  sessionId,
}: {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() =>
        startTransition(() => completeWorkoutAction(workoutPlanId, workoutDayId, sessionId))
      }
    >
      Concluir treino
    </Button>
  );
}
