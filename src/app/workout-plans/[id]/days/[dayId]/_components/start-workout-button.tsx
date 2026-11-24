"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { startWorkoutAction } from "../_actions";

export function StartWorkoutButton({
  workoutPlanId,
  workoutDayId,
}: {
  workoutPlanId: string;
  workoutDayId: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button disabled={isPending} onClick={() => startTransition(() => startWorkoutAction(workoutPlanId, workoutDayId))}>
      {isPending ? "Iniciando..." : "Iniciar treino"}
    </Button>
  );
}
