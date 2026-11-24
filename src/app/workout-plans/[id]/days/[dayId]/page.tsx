import { headers } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { getWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { authClient } from "@/app/_lib/auth-client";
import { completeWorkoutAction, startWorkoutAction } from "./_actions";
import { BackButton } from "./_components/back-button";
import { StartWorkoutButton } from "./_components/start-workout-button";
import { CompleteWorkoutButton } from "./_components/complete-workout-button";

async function DayData({ params }: { params: Promise<{ id: string; dayId: string }> }) {
  const { id: workoutPlanId, dayId: workoutDayId } = await params;
  await connection();
  const [dayData, session] = await Promise.all([
    getWorkoutDay(workoutPlanId, workoutDayId, { headers: await headers() }),
    authClient.getSession({ fetchOptions: { headers: await headers() } }),
  ]);

  if (!session?.data?.user || dayData.status !== 200) {
    redirect("/auth");
  }

  const { name, weekDay, estimatedDurationInSeconds, exercises, sessions } = dayData.data;
  const inProgress = sessions.find((s) => s.startedAt && !s.completedAt);
  const done = sessions.find((s) => s.completedAt);

  return (
    <>
      <div className="flex items-center justify-between">
        <BackButton />
        <h1 className="font-bold">{name}</h1>
        <span className="text-sm text-muted-foreground">{weekDay}</span>
      </div>
      <p className="text-muted-foreground">{Math.round(estimatedDurationInSeconds / 60)} min</p>

      <div className="space-y-3">
        {exercises.map((exercise) => (
          <div key={exercise.id} className="rounded-xl border border-border p-3">
            <p className="font-semibold">{exercise.name}</p>
            <p className="text-sm text-muted-foreground">
              {exercise.sets} x {exercise.reps}
            </p>
          </div>
        ))}
      </div>

      {inProgress ? (
        <CompleteWorkoutButton
          workoutPlanId={workoutPlanId}
          workoutDayId={workoutDayId}
          sessionId={inProgress.id}
        />
      ) : done ? (
        <span className="text-sm text-muted-foreground">Concluído</span>
      ) : (
        <StartWorkoutButton workoutPlanId={workoutPlanId} workoutDayId={workoutDayId} />
      )}
    </>
  );
}

export default function WorkoutDayPage({ params }: { params: Promise<{ id: string; dayId: string }> }) {
  return (
    <main className="mx-auto max-w-md space-y-4 px-4 pb-24 pt-8">
      <Suspense fallback={null}>
        <DayData params={params} />
      </Suspense>
    </main>
  );
}
