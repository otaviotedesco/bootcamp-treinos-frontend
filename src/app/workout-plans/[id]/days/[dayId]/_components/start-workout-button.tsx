"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";

import { startWorkoutAction } from "../_actions";

interface StartWorkoutButtonProps {
  workoutPlanId: string;
  workoutDayId: string;
}

export const StartWorkoutButton = ({
  workoutPlanId,
  workoutDayId,
}: StartWorkoutButtonProps) => {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      className="h-auto shrink-0 rounded-full px-4 py-2 text-sm leading-none font-semibold"
      onClick={() =>
        startTransition(() => startWorkoutAction(workoutPlanId, workoutDayId))
      }
    >
      {isPending ? "Iniciando..." : "Iniciar Treino"}
    </Button>
  );
};
