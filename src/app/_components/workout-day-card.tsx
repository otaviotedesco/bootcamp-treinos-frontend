import { Calendar, Dumbbell, Timer, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { formatDurationInMinutes } from "@/app/_lib/format-duration";
import { WEEK_DAY_LABELS, type WeekDay } from "@/app/_lib/week-days";

interface WorkoutDayCardProps {
  name: string;
  weekDay: WeekDay;
  isRest: boolean;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  coverImageUrl?: string | null;
  href?: string;
  action?: ReactNode;
}

export const WorkoutDayCard = ({
  name,
  weekDay,
  isRest,
  estimatedDurationInSeconds,
  exercisesCount,
  coverImageUrl,
  href,
  action,
}: WorkoutDayCardProps) => {
  const weekDayLabel = WEEK_DAY_LABELS[weekDay];

  const content = isRest ? (
    <div className="flex h-[110px] w-full flex-col items-start justify-between rounded-xl bg-secondary p-5">
      <span className="flex items-center gap-1 rounded-full bg-foreground/8 px-2.5 py-[5px] text-xs leading-none font-semibold uppercase backdrop-blur-xs">
        <Calendar className="size-3.5" />
        {weekDayLabel}
      </span>
      <div className="flex items-center gap-2">
        <Zap className="size-5 fill-primary text-primary" />
        <p className="text-2xl leading-[1.05] font-semibold">Descanso</p>
      </div>
    </div>
  ) : (
    <div className="relative flex h-[200px] w-full flex-col items-start justify-between overflow-hidden rounded-xl bg-foreground p-5 text-background">
      {coverImageUrl && (
        <Image
          src={coverImageUrl}
          alt={name}
          fill
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
      )}
      <span className="relative flex items-center gap-1 rounded-full bg-background/16 px-2.5 py-[5px] text-xs leading-none font-semibold uppercase backdrop-blur-xs">
        <Calendar className="size-3.5" />
        {weekDayLabel}
      </span>
      <div className="relative flex w-full items-end justify-between gap-2">
        <div className="flex flex-col gap-2">
          <p className="text-2xl leading-[1.05] font-semibold">{name}</p>
          <div className="flex gap-2 text-xs leading-[1.4] text-background/70">
            <span className="flex items-center gap-1">
              <Timer className="size-3.5" />
              {formatDurationInMinutes(estimatedDurationInSeconds)}
            </span>
            <span className="flex items-center gap-1">
              <Dumbbell className="size-3.5" />
              {exercisesCount} exercícios
            </span>
          </div>
        </div>
        {action}
      </div>
    </div>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      className="block w-full rounded-xl transition-opacity hover:opacity-90"
    >
      {content}
    </Link>
  );
};
