import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { Chat } from "./_components/chat";
import { ChatOpenButton } from "./_components/chat-open-button";
import { BottomNav } from "./_components/bottom-nav";

export const metadata: Metadata = {
  title: "FIT.AI",
  description: "Treinos com personal trainer via IA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <NuqsAdapter>
          {children}
          <Suspense>
            <Chat />
          </Suspense>
        </NuqsAdapter>
      </body>
    </html>
  );
}
