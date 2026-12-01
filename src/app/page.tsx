import Image from "next/image";
import Link from "next/link";

import { BottomNav } from "@/app/_components/bottom-nav";
import { BrandWordmark } from "@/app/_components/brand-wordmark";
import { ConsistencyTracker } from "@/app/_components/consistency-tracker";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { Button } from "@/components/ui/button";

const HomePage = async () => {
  const { user, homeData } = await requireOnboardedUser();
  const { todayWorkoutDay, workoutStreak, consistencyByDay, activeWorkoutPlanId } =
    homeData;
  const firstName = user.name.split(" ")[0];
  const todayWorkoutDayHref = todayWorkoutDay
    ? `/workout-plans/${todayWorkoutDay.workoutPlanId}/days/${todayWorkoutDay.id}`
    : undefined;
  const workoutPlanHref = `/workout-plans/${activeWorkoutPlanId}`;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col pb-32">
      <section className="relative flex h-[296px] flex-col justify-between overflow-hidden rounded-b-[20px] bg-foreground px-5 pt-5 pb-10 text-background">
        <Image
          src="/home-banner.png"
          alt=""
          fill
          priority
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-linear-[242deg] from-transparent from-34% to-foreground" />
        <BrandWordmark className="relative" />
        <div className="relative flex items-end justify-between">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl leading-[1.05] font-semibold">
              Olá, {firstName}
            </h1>
            <p className="text-sm leading-[1.15] text-background/70">
              Bora treinar hoje?
            </p>
          </div>
          <Button
            asChild
            className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold"
          >
            <Link href={todayWorkoutDayHref ?? workoutPlanHref}>Bora!</Link>
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-3 px-5 pt-5">
        <div className="flex items-center justify-between leading-[1.4]">
          <h2 className="text-lg font-semibold">Consistência</h2>
          <Link href="/stats" className="text-xs text-primary">
            Ver histórico
          </Link>
        </div>
        <div className="flex items-stretch gap-3">
          <ConsistencyTracker consistencyByDay={consistencyByDay} />
          <div className="flex items-center gap-2 rounded-xl bg-streak-subtle px-5 py-2">
            <Image src="/flame.svg" alt="" width={16} height={20} className="h-5 w-auto" />
            <span className="text-base leading-[1.15] font-semibold">
              {workoutStreak}
            </span>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between leading-[1.4]">
          <h2 className="text-lg font-semibold">Treino de Hoje</h2>
          <Link href={workoutPlanHref} className="text-xs text-primary">
            Ver treinos
          </Link>
        </div>
        {todayWorkoutDay ? (
          <WorkoutDayCard
            href={todayWorkoutDayHref}
            name={todayWorkoutDay.name}
            weekDay={todayWorkoutDay.weekDay}
            isRest={todayWorkoutDay.isRest}
            estimatedDurationInSeconds={todayWorkoutDay.estimatedDurationInSeconds}
            exercisesCount={todayWorkoutDay.exercisesCount}
            coverImageUrl={todayWorkoutDay.coverImageUrl}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            Nenhum treino para hoje no seu plano.
          </p>
        )}
        {todayWorkoutDay?.isRest && (
          <p className="text-sm text-muted-foreground">Hoje é dia de descanso.</p>
        )}
      </section>

      <BottomNav activeItem="home" />
    </main>
  );
};

export default HomePage;
