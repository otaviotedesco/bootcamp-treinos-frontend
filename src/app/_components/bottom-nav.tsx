import { Calendar, ChartNoAxesColumn, House, UserRound } from "lucide-react";
import Link from "next/link";

import { getTodayHomeData } from "@/app/_lib/get-today-home-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { ChatOpenButton } from "./chat-open-button";

type BottomNavItem = "home" | "calendar" | "stats" | "profile";

interface BottomNavProps {
  activeItem?: BottomNavItem;
}

export const BottomNav = async ({ activeItem }: BottomNavProps) => {
  const homeData = await getTodayHomeData();
  const workoutPlanHref = homeData?.activeWorkoutPlanId
    ? `/workout-plans/${homeData.activeWorkoutPlanId}`
    : "/onboarding";

  const getItemClassName = (item: BottomNavItem) =>
    cn(
      "size-12 rounded-full [&_svg:not([class*='size-'])]:size-6",
      activeItem === item ? "text-foreground" : "text-muted-foreground",
    );

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto flex w-full max-w-md items-center justify-center gap-6 rounded-t-[20px] border border-border bg-background px-6 py-4">
      <Button asChild variant="ghost" size="icon" className={getItemClassName("home")}>
        <Link href="/" aria-label="Início">
          <House />
        </Link>
      </Button>
      <Button asChild variant="ghost" size="icon" className={getItemClassName("calendar")}>
        <Link href={workoutPlanHref} aria-label="Plano de treino">
          <Calendar />
        </Link>
      </Button>
      <ChatOpenButton />
      <Button asChild variant="ghost" size="icon" className={getItemClassName("stats")}>
        <Link href="/stats" aria-label="Estatísticas">
          <ChartNoAxesColumn />
        </Link>
      </Button>
      <Button asChild variant="ghost" size="icon" className={getItemClassName("profile")}>
        <Link href="/profile" aria-label="Perfil">
          <UserRound />
        </Link>
      </Button>
    </nav>
  );
};
