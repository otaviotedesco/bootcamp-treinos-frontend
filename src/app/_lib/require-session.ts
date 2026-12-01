import { redirect } from "next/navigation";

import { getSession } from "./get-session";

export const requireSession = async () => {
  const session = await getSession();

  if (!session?.user) {
    redirect("/auth");
  }

  return session;
};
