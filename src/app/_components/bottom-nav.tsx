"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ChatOpenButton } from "./chat-open-button";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 flex justify-around border-t border-border bg-background pb-2 pt-2">
      <Button variant="ghost" asChild>
        <Link href="/">Home</Link>
      </Button>
      <Button variant="ghost" asChild>
        <Link href="/stats">Calendário</Link>
      </Button>
      <ChatOpenButton />
      <Button variant="ghost" asChild>
        <Link href="/profile">Perfil</Link>
      </Button>
    </nav>
  );
}
