import { headers } from "next/headers";
import { Suspense } from "react";
import { connection } from "next/server";
import dayjs from "dayjs";

import { getStats } from "@/app/_lib/api/fetch-generated";

async function StatsData() {
  await connection();
  const stats = await getStats(
    { from: dayjs().subtract(3, "month").format("YYYY-MM-DD"), to: dayjs().format("YYYY-MM-DD") },
    { headers: await headers() },
  );

  if (stats.status !== 200) {
    return <p>Erro ao carregar estatísticas</p>;
  }

  const { workoutStreak, consistencyByDay, completedWorkoutsCount, conclusionRate, totalTimeInSeconds } = stats.data;

  return (
    <>
      <h1 className="text-2xl font-bold">Estatísticas</h1>
      <p className={`text-lg font-semibold ${workoutStreak > 0 ? "text-destructive" : "text-muted-foreground"}`}>
        Sequência: {workoutStreak} dias
      </p>
      <p className="text-muted-foreground">Treinos concluídos: {completedWorkoutsCount}</p>
      <p className="text-muted-foreground">Taxa de conclusão: {Math.round(conclusionRate * 100)}%</p>
      <p className="text-muted-foreground">Tempo total: {Math.round(totalTimeInSeconds / 60)} min</p>

      <section aria-label="Consistência" className="w-full overflow-x-auto">
        <div className="flex gap-1" title="Últimos 90 dias">
          {Array.from({ length: 90 }, (_, i) => dayjs().subtract(i, "day").format("YYYY-MM-DD")).map((date) => {
            const data = consistencyByDay[date];
            const completed = data?.workoutDayCompleted === true;
            const started = data?.workoutDayStarted === true;
            const color = completed ? "bg-primary" : started ? "bg-primary/40" : "bg-muted";
            return <div key={date} className={`h-8 w-8 shrink-0 rounded ${color}`} title={date} />;
          })}
        </div>
      </section>
    </>
  );
}

export default async function StatsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 pb-24 pt-8">
      <Suspense fallback={null}>
        <StatsData />
      </Suspense>
    </main>
  );
}
