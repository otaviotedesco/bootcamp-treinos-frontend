import { redirect } from "next/navigation";

import { getOnboardingStatus } from "./get-onboarding-status";
import { requireSession } from "./require-session";

export const requireOnboardedUser = async () => {
  const session = await requireSession();
  const { homeData, trainData, isOnboarded } = await getOnboardingStatus();

  if (!isOnboarded || !homeData || !trainData) {
    redirect("/onboarding");
  }

  return { user: session.user, homeData, trainData };
};
