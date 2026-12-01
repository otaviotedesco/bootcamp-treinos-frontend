import dayjs from "dayjs";
import { CircleCheck, CirclePercent, Hourglass } from "lucide-react";
import Image from "next/image";

import { BottomNav } from "@/app/_components/bottom-nav";
import { BrandWordmark } from "@/app/_components/brand-wordmark";
import { ConsistencyHeatmap } from "@/app/_components/consistency-heatmap";
import { StatCard } from "@/app/_components/stat-card";
import { getStats } from "@/app/_lib/api/fetch-generated";
import { formatTotalDuration } from "@/app/_lib/format-duration";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { cn } from "@/lib/utils";

const STATS_MONTHS_COUNT = 3;

const StatsPage = async () => {
  await requireOnboardedUser();
  const today = dayjs();
  const from = today.subtract(STATS_MONTHS_COUNT - 1, "month").startOf("month");
  const to = today.endOf("month");
  const statsResponse = await getStats({
    from: from.format("YYYY-MM-DD"),
    to: today.format("YYYY-MM-DD"),
  });

  if (statsResponse.status !== 200) {
    return (
      <main className="mx-auto w-full max-w-md p-5">
        <p className="text-sm text-destructive">
          Não foi possível carregar suas estatísticas.
        </p>
      </main>
    );
  }

  const {
    workoutStreak,
    consistencyByDay,
    completedWorkoutsCount,
    conclusionRate,
    totalTimeInSeconds,
  } = statsResponse.data;
  const hasStreak = workoutStreak > 0;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col pb-32">
      <header className="flex h-14 items-center p-5">
        <BrandWordmark />
      </header>

      <section className="px-5">
        <div className="relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-xl px-5 py-10 text-background">
          <Image
            src={
              hasStreak
                ? "/stats-banner-active.png"
                : "/stats-banner-inactive.png"
            }
            alt=""
            fill
            priority
            sizes="(max-width: 448px) 100vw, 448px"
            className="object-cover"
          />
          <div className="relative rounded-full border border-background/12 bg-background/12 p-3 backdrop-blur-xs">
            <Image
              src={
                hasStreak
                  ? "/stats-flame-active.svg"
                  : "/stats-flame-inactive.svg"
              }
              alt=""
              width={32}
              height={32}
            />
          </div>
          <div className="relative flex flex-col items-center gap-1">
            <p
              className={cn(
                "text-5xl leading-[0.95] font-semibold",
                !hasStreak && "text-background/80",
              )}
            >
              {workoutStreak} {workoutStreak === 1 ? "dia" : "dias"}
            </p>
            <p className="text-base leading-[1.15] opacity-60">
              Sequência Atual
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 p-5">
        <h2 className="text-lg leading-[1.4] font-semibold">Consistência</h2>
        <ConsistencyHeatmap
          consistencyByDay={consistencyByDay}
          from={from}
          to={to}
        />
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={CircleCheck}
            value={completedWorkoutsCount.toString()}
            label="Treinos Feitos"
          />
          <StatCard
            icon={CirclePercent}
            value={`${Math.round(conclusionRate * 100)}%`}
            label="Taxa de conclusão"
          />
        </div>
        <StatCard
          icon={Hourglass}
          value={formatTotalDuration(totalTimeInSeconds)}
          label="Tempo Total"
        />
      </section>

      <BottomNav activeItem="stats" />
    </main>
  );
};

export default StatsPage;
