import { cache } from "react";

import { getUserTrainData } from "./api/fetch-generated";
import { getTodayHomeData } from "./get-today-home-data";

export const getOnboardingStatus = cache(async () => {
  const [homeData, trainDataResponse] = await Promise.all([
    getTodayHomeData(),
    getUserTrainData(),
  ]);

  const trainData =
    trainDataResponse.status === 200 ? trainDataResponse.data : null;
  const hasActiveWorkoutPlan = !!homeData?.activeWorkoutPlanId;
  const hasTrainData = !!trainData;

  return {
    homeData,
    trainData,
    isOnboarded: hasActiveWorkoutPlan && hasTrainData,
  };
});
