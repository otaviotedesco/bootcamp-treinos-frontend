import dayjs from "dayjs";
import { cache } from "react";

import { getHomeData } from "./api/fetch-generated";

export const getTodayHomeData = cache(async () => {
  const response = await getHomeData(dayjs().format("YYYY-MM-DD"));

  return response.status === 200 ? response.data : null;
});
