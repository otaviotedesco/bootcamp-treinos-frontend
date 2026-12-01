"use client";

import Image from "next/image";
import { useState } from "react";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

export const GoogleSignInButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setHasError(false);

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: process.env.NEXT_PUBLIC_BASE_URL,
    });

    if (error) {
      setHasError(true);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        variant="outline"
        disabled={isLoading}
        className="h-[38px] rounded-full border-0 bg-background px-6 py-3 text-sm leading-none font-semibold text-foreground shadow-none hover:bg-background/90"
        onClick={() => void handleGoogleSignIn()}
      >
        <Image src="/google-logo.svg" alt="" width={16} height={16} />
        {isLoading ? "Redirecionando..." : "Fazer login com Google"}
      </Button>
      {hasError && (
        <p className="text-xs text-primary-foreground">
          Não foi possível entrar com Google. Tente novamente.
        </p>
      )}
    </div>
  );
};
