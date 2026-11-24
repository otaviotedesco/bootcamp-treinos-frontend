import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/app/_lib/auth-client";
import { BottomNav } from "@/app/_components/bottom-nav";

async function UserData() {
  const session = await authClient.getSession();
  const user = session?.data?.user;

  if (!user) {
    redirect("/auth");
  }

  return (
    <div className="mx-auto max-w-md space-y-4 px-4 pb-24 pt-8">
      <div className="flex flex-col items-center gap-3">
        <img
          src={user.image || ""}
          alt={user.name || "Perfil"}
          className="h-20 w-20 rounded-full object-cover"
        />
        <h1 className="text-2xl font-bold">{user.name || user.email}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </div>

      <form
        action={async () => {
          await authClient.signOut();
          redirect("/auth");
        }}
      >
        <Button type="submit" variant="destructive">
          <LogOut className="h-4 w-4" />
          Sair da conta
        </Button>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <UserData />
    </Suspense>
  );
}
