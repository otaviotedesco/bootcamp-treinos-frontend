import { notFound } from "next/navigation";

import { BottomNav } from "@/app/_components/bottom-nav";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";
import { getWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { WEEK_DAY_LABELS } from "@/app/_lib/week-days";
import { Button } from "@/components/ui/button";

import { BackButton } from "./_components/back-button";
import { CompleteWorkoutButton } from "./_components/complete-workout-button";
import { ExerciseCard } from "./_components/exercise-card";
import { StartWorkoutButton } from "./_components/start-workout-button";

interface WorkoutDayPageProps {
  params: Promise<{ id: string; dayId: string }>;
}

const WorkoutDayPage = async ({ params }: WorkoutDayPageProps) => {
  const { id: workoutPlanId, dayId: workoutDayId } = await params;
  const { homeData } = await requireOnboardedUser();
  const workoutDayResponse = await getWorkoutDay(workoutPlanId, workoutDayId);

  if (workoutDayResponse.status !== 200) {
    notFound();
  }

  const {
    name,
    weekDay,
    isRest,
    estimatedDurationInSeconds,
    coverImageUrl,
    exercises,
    sessions,
  } = workoutDayResponse.data;
  const inProgressSession = sessions.find(
    (session) => session.startedAt && !session.completedAt,
  );
  const hasCompletedSession = sessions.some((session) => !!session.completedAt);
  const hasStarted = !!inProgressSession || hasCompletedSession;
  const isToday = homeData.todayWorkoutDay?.id === workoutDayId;
  const sortedExercises = [...exercises].sort(
    (first, second) => first.order - second.order,
  );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-5 p-5 pb-32">
      <header className="flex items-center justify-between">
        <BackButton />
        <h1 className="text-lg leading-[1.4] font-semibold">
          {isToday ? "Treino de Hoje" : WEEK_DAY_LABELS[weekDay]}
        </h1>
        <div className="size-9" />
      </header>

      <WorkoutDayCard
        name={name}
        weekDay={weekDay}
        isRest={isRest}
        estimatedDurationInSeconds={estimatedDurationInSeconds}
        exercisesCount={exercises.length}
        coverImageUrl={coverImageUrl}
        action={
          !hasStarted && !isRest ? (
            <StartWorkoutButton
              workoutPlanId={workoutPlanId}
              workoutDayId={workoutDayId}
            />
          ) : undefined
        }
      />

      <div className="flex flex-col gap-5">
        {sortedExercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            name={exercise.name}
            sets={exercise.sets}
            reps={exercise.reps}
            restTimeInSeconds={exercise.restTimeInSeconds}
          />
        ))}
      </div>

      {inProgressSession && (
        <CompleteWorkoutButton
          workoutPlanId={workoutPlanId}
          workoutDayId={workoutDayId}
          sessionId={inProgressSession.id}
        />
      )}
      {!inProgressSession && hasCompletedSession && (
        <Button
          variant="ghost"
          disabled
          className="h-auto w-full rounded-full py-3 text-sm font-semibold"
        >
          Concluído
        </Button>
      )}

      <BottomNav activeItem="calendar" />
    </main>
  );
};

export default WorkoutDayPage;
