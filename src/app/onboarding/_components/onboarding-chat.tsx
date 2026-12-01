"use client";

import Link from "next/link";

import { ChatHeader } from "@/app/_components/chat-header";
import { ChatPanel } from "@/app/_components/chat-panel";
import { Button } from "@/components/ui/button";

const ONBOARDING_INTRO_MESSAGES = [
  "Bem-vindo ao FIT.AI! 🎉",
  "O app que vai transformar a forma como você treina. Aqui você monta seu plano de treino personalizado, acompanha sua evolução com estatísticas detalhadas e conta com uma IA disponível 24h para te guiar em cada exercício.",
  "Tudo pensado para você alcançar seus objetivos de forma inteligente e consistente.",
  "Vamos configurar seu perfil?",
];

const ONBOARDING_INITIAL_MESSAGE = "Quero começar a melhorar minha saúde";

export const OnboardingChat = () => (
  <ChatPanel
    header={
      <ChatHeader
        action={
          <Button
            asChild
            className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold"
          >
            <Link href="/">Acessar FIT.AI</Link>
          </Button>
        }
      />
    }
    introMessages={ONBOARDING_INTRO_MESSAGES}
    initialMessage={ONBOARDING_INITIAL_MESSAGE}
  />
);
