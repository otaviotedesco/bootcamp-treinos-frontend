import { redirect } from "next/navigation";

import { getOnboardingStatus } from "@/app/_lib/get-onboarding-status";
import { requireSession } from "@/app/_lib/require-session";

import { OnboardingChat } from "./_components/onboarding-chat";

const OnboardingPage = async () => {
  await requireSession();
  const { isOnboarded } = await getOnboardingStatus();

  if (isOnboarded) {
    redirect("/");
  }

  return (
    <main className="mx-auto flex h-dvh w-full max-w-md flex-col bg-background">
      <OnboardingChat />
    </main>
  );
};

export default OnboardingPage;
