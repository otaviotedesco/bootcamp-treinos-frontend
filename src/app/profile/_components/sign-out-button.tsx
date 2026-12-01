"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

export const SignOutButton = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSignOut = () =>
    startTransition(async () => {
      await authClient.signOut();
      router.replace("/auth");
      router.refresh();
    });

  return (
    <Button
      variant="ghost"
      disabled={isPending}
      className="h-auto rounded-full px-4 py-2 text-base leading-none font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive"
      onClick={handleSignOut}
    >
      {isPending ? "Saindo..." : "Sair da conta"}
      <LogOut />
    </Button>
  );
};
