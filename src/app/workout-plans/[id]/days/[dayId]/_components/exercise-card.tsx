"use client";

import { CircleQuestionMark, Zap } from "lucide-react";
import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ExerciseCardProps {
  name: string;
  sets: number;
  reps: number;
  restTimeInSeconds: number;
}

const BADGE_CLASS_NAME =
  "gap-1 rounded-full border-0 bg-secondary px-2.5 py-[5px] text-xs leading-none font-semibold text-muted-foreground uppercase";

export const ExerciseCard = ({
  name,
  sets,
  reps,
  restTimeInSeconds,
}: ExerciseCardProps) => {
  const [, setChatState] = useQueryStates({
    chatOpen: parseAsBoolean,
    initialMessage: parseAsString,
  });

  const handleAskAboutExercise = () =>
    setChatState({
      chatOpen: true,
      initialMessage: `Como executar o exercício ${name} corretamente?`,
    });

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-base leading-[1.4] font-semibold">{name}</p>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Como executar o exercício ${name}?`}
          className="text-muted-foreground [&_svg:not([class*='size-'])]:size-5"
          onClick={handleAskAboutExercise}
        >
          <CircleQuestionMark />
        </Button>
      </div>
      <div className="flex gap-1.5">
        <Badge className={BADGE_CLASS_NAME}>{sets} séries</Badge>
        <Badge className={BADGE_CLASS_NAME}>{reps} reps</Badge>
        <Badge className={BADGE_CLASS_NAME}>
          <Zap className="size-3.5" />
          {restTimeInSeconds}s
        </Badge>
      </div>
    </div>
  );
};
