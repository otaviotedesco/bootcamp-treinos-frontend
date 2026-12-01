"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";

import { completeWorkoutAction } from "../_actions";

interface CompleteWorkoutButtonProps {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
}

export const CompleteWorkoutButton = ({
  workoutPlanId,
  workoutDayId,
  sessionId,
}: CompleteWorkoutButtonProps) => {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="outline"
      disabled={isPending}
      className="h-auto w-full rounded-full border-border py-3 text-sm font-semibold shadow-none"
      onClick={() =>
        startTransition(() =>
          completeWorkoutAction({ workoutPlanId, workoutDayId, sessionId }),
        )
      }
    >
      {isPending ? "Concluindo..." : "Marcar como concluído"}
    </Button>
  );
};
