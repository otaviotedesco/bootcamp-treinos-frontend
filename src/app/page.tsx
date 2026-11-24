import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import dayjs from "dayjs";

import { getHomeData } from "@/app/_lib/api/fetch-generated";
import { authClient } from "@/app/_lib/auth-client";
import { BottomNav } from "@/app/_components/bottom-nav";
import { ConsistencyTracker } from "@/app/_components/consistency-tracker";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";

async function RequireAuth() {
  const session = await authClient.getSession();
  if (!session?.data?.user) {
    redirect("/auth");
  }
  return null;
}

async function HomeData() {
  await connection();
  const homeData = await getHomeData(dayjs().format("YYYY-MM-DD"), {
    headers: await headers(),
  });

  const data = homeData.status === 200 ? homeData.data : undefined;
  const todayWorkoutDay = data?.todayWorkoutDay;

  return (
    <>
      {todayWorkoutDay ? (
        <div>
          <h2 className="mb-2 text-lg font-semibold">Treino de hoje</h2>
          <WorkoutDayCard
            workoutPlanId={data?.activeWorkoutPlanId ?? todayWorkoutDay.workoutPlanId}
            id={todayWorkoutDay.id}
            name={todayWorkoutDay.name}
            weekDay={todayWorkoutDay.weekDay}
            isRest={todayWorkoutDay.isRest}
            estimatedDurationInSeconds={todayWorkoutDay.estimatedDurationInSeconds}
            coverImageUrl={todayWorkoutDay.coverImageUrl}
            exercisesCount={todayWorkoutDay.exercisesCount}
          />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Nenhum treino hoje</p>
      )}
      <ConsistencyTracker consistencyByDay={data?.consistencyByDay ?? {}} />
    </>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-md space-y-6 px-4 pb-24 pt-8">
      <Suspense fallback={null}>
        <RequireAuth />
        <HomeData />
      </Suspense>
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
    </main>
  );
}
