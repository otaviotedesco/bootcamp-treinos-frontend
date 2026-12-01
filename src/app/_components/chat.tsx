"use client";

import { usePathname, useRouter } from "next/navigation";
import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs";

import { ChatHeader } from "./chat-header";
import { ChatPanel } from "./chat-panel";

const CHAT_SUGGESTIONS = [
  "Monte meu plano de treino",
  "Alterar plano de treino",
  "Mudar objetivo",
  "Atualizar informações",
];

const CHAT_INTRO_MESSAGES = [
  "Olá! Sou sua IA personal. Como posso ajudar com seu treino hoje?",
];

const HIDDEN_CHAT_PATHS = ["/auth", "/onboarding"];

export const Chat = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [{ chatOpen, initialMessage }, setChatState] = useQueryStates({
    chatOpen: parseAsBoolean,
    initialMessage: parseAsString,
  });

  if (!chatOpen || HIDDEN_CHAT_PATHS.includes(pathname)) {
    return null;
  }

  const handleClose = () => {
    void setChatState({ chatOpen: null, initialMessage: null });
    router.refresh();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-foreground/80 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col px-4 pt-40 pb-4">
        <div className="flex min-h-0 flex-1 overflow-hidden rounded-[20px] bg-background">
          <ChatPanel
            key={initialMessage ?? "chat"}
            header={<ChatHeader onClose={handleClose} />}
            introMessages={CHAT_INTRO_MESSAGES}
            initialMessage={initialMessage}
            suggestions={CHAT_SUGGESTIONS}
          />
        </div>
      </div>
    </div>
  );
};
