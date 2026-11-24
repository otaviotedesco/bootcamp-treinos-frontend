import Link from "next/link";

interface WorkoutDayCardProps {
  workoutPlanId: string;
  id: string;
  name: string;
  weekDay: string;
  isRest: boolean;
  estimatedDurationInSeconds: number;
  coverImageUrl?: string | null;
  exercisesCount: number;
}

export function WorkoutDayCard({
  workoutPlanId,
  id,
  name,
  weekDay,
  isRest,
  estimatedDurationInSeconds,
  coverImageUrl,
  exercisesCount,
}: WorkoutDayCardProps) {
  return (
    <Link
      href={`/workout-plans/${workoutPlanId}/days/${id}`}
      className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:bg-accent"
    >
      {coverImageUrl && (
        <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg">
          <img src={coverImageUrl} alt={name} className="h-full w-full object-cover" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted-foreground">
          {weekDay} · {estimatedDurationInSeconds / 60} min · {exercisesCount} exercícios
        </p>
        {isRest && <span className="text-sm text-amber-500">Hoje é dia de descanso</span>}
      </div>
    </Link>
  );
}
