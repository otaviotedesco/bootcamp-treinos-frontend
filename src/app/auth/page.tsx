import Image from "next/image";
import { redirect } from "next/navigation";

import { getSession } from "@/app/_lib/get-session";

import { EmailAuthForm } from "./_components/email-auth-form";
import { GoogleSignInButton } from "./_components/google-sign-in-button";

const isGoogleOAuthEnabled =
  process.env.NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED === "true";

const AuthPage = async () => {
  const session = await getSession();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-end overflow-hidden bg-foreground">
      <Image
        src="/login-bg.png"
        alt=""
        fill
        priority
        sizes="(max-width: 448px) 100vw, 448px"
        className="object-cover object-[46%_top]"
      />
      <div className="absolute inset-x-0 top-12 flex justify-center">
        <Image src="/fit-ai-logo.svg" alt="FIT.AI" width={85} height={38} className="h-[38px] w-auto" />
      </div>
      <section className="relative flex flex-col items-center gap-[60px] rounded-t-[20px] bg-primary px-5 pt-12 pb-10">
        <div className="flex w-full flex-col items-center gap-6">
          <h1 className="text-center text-[32px] leading-[1.05] font-semibold text-primary-foreground">
            O app que vai transformar a forma como você treina.
          </h1>
          {isGoogleOAuthEnabled ? <GoogleSignInButton /> : <EmailAuthForm />}
        </div>
        <p className="text-xs leading-[1.4] text-primary-foreground/70">
          ©2026 Copyright FIT.AI. Todos os direitos reservados
        </p>
      </section>
    </main>
  );
};

export default AuthPage;
