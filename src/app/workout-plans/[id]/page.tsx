import { headers } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";

import { getWorkoutPlan } from "@/app/_lib/api/fetch-generated";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";

async function PlanData({ params }: { params: Promise<{ id: string }> }) {
  const { id: planId } = await params;
  await connection();
  const plan = await getWorkoutPlan(planId, { headers: await headers() });

  if (plan.status !== 200) {
    return <p>Plano não encontrado</p>;
  }

  return (
    <>
      <h1 className="text-2xl font-bold">{plan.data.name}</h1>
      <div className="space-y-2">
        {plan.data.workoutDays.map((day) => (
          <WorkoutDayCard
            key={day.id}
            workoutPlanId={planId}
            id={day.id}
            name={day.name}
            weekDay={day.weekDay}
            isRest={day.isRest}
            estimatedDurationInSeconds={day.estimatedDurationInSeconds}
            exercisesCount={day.exercisesCount}
          />
        ))}
      </div>
    </>
  );
}

export default function WorkoutPlanPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-md space-y-4 px-4 pb-24 pt-8">
      <Suspense fallback={null}>
        <PlanData params={params} />
      </Suspense>
    </main>
  );
}
