import { Suspense } from "react";
import { headers } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import dayjs from "dayjs";

import { getHomeData, getUserTrainData } from "@/app/_lib/api/fetch-generated";
import { authClient } from "@/app/_lib/auth-client";
import { Chat } from "@/app/_components/chat";
import { Button } from "@/components/ui/button";
import Link from "next/link";

async function AuthGuard() {
  const session = await authClient.getSession();
  if (!session?.data?.user) {
    redirect("/auth");
  }
  return null;
}

async function OnboardingContent() {
  await connection();
  const [home, train] = await Promise.all([
    getHomeData(dayjs().format("YYYY-MM-DD"), { headers: await headers() }),
    getUserTrainData({ headers: await headers() }),
  ]);

  const hasActivePlan = home.status === 200 && !!home.data.activeWorkoutPlanId;
  const hasTrainData = train.status === 200 && !!train.data;

  if (hasActivePlan && hasTrainData) {
    redirect("/");
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <Button asChild variant="outline" className="absolute left-4 top-4">
        <Link href="/">Acessar FIT.AI</Link>
      </Button>
      <h1 className="text-2xl font-bold">Bem-vindo ao FIT.AI</h1>
      <p className="text-muted-foreground">
        Vamos começar a melhorar sua forma. Me conte alguns dados e seu objetivo.
      </p>
      <Chat />
    </main>
  );
}

export default async function OnboardingPage() {
  return (
    <Suspense fallback={null}>
      <AuthGuard />
      <OnboardingContent />
    </Suspense>
  );
}
