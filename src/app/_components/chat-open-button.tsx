"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQueryState } from "nuqs";

export function ChatOpenButton() {
  const [chatOpen, setChatOpen] = useQueryState("chatOpen");

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Abrir chat FIT.AI"
      onClick={() => setChatOpen("true")}
    >
      <Sparkles className="h-4 w-4" />
    </Button>
  );
}
