import { Goal } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BottomNav } from "@/app/_components/bottom-nav";
import { BrandWordmark } from "@/app/_components/brand-wordmark";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";
import { getWorkoutPlan } from "@/app/_lib/api/fetch-generated";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { WEEK_DAY_ORDER } from "@/app/_lib/week-days";
import { Badge } from "@/components/ui/badge";

interface WorkoutPlanPageProps {
  params: Promise<{ id: string }>;
}

const WorkoutPlanPage = async ({ params }: WorkoutPlanPageProps) => {
  const { id: workoutPlanId } = await params;
  await requireOnboardedUser();
  const workoutPlanResponse = await getWorkoutPlan(workoutPlanId);

  if (workoutPlanResponse.status !== 200) {
    notFound();
  }

  const { name, workoutDays } = workoutPlanResponse.data;
  const sortedWorkoutDays = [...workoutDays].sort(
    (first, second) =>
      WEEK_DAY_ORDER.indexOf(first.weekDay) -
      WEEK_DAY_ORDER.indexOf(second.weekDay),
  );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col pb-32">
      <section className="relative flex h-[296px] flex-col justify-between overflow-hidden rounded-b-[20px] bg-foreground px-5 pt-5 pb-10 text-background">
        <Image
          src="/workout-plan-banner.png"
          alt=""
          fill
          priority
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-[238deg] from-transparent to-foreground/80" />
        <BrandWordmark className="relative" />
        <div className="relative flex flex-col items-start gap-3">
          <Badge className="gap-1 rounded-full px-2.5 py-[5px] text-xs leading-none font-semibold uppercase">
            <Goal className="size-4" />
            {name}
          </Badge>
          <h1 className="text-2xl leading-[1.05] font-semibold">
            Plano de Treino
          </h1>
        </div>
      </section>

      <section className="flex flex-col gap-3 p-5">
        {sortedWorkoutDays.map((workoutDay) => (
          <WorkoutDayCard
            key={workoutDay.id}
            href={
              workoutDay.isRest
                ? undefined
                : `/workout-plans/${workoutPlanId}/days/${workoutDay.id}`
            }
            name={workoutDay.name}
            weekDay={workoutDay.weekDay}
            isRest={workoutDay.isRest}
            estimatedDurationInSeconds={workoutDay.estimatedDurationInSeconds}
            exercisesCount={workoutDay.exercisesCount}
            coverImageUrl={workoutDay.coverImageUrl}
          />
        ))}
      </section>

      <BottomNav activeItem="calendar" />
    </main>
  );
};

export default WorkoutPlanPage;
