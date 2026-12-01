"use client";

import { Sparkles } from "lucide-react";
import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs";

import { Button } from "@/components/ui/button";

export const ChatOpenButton = () => {
  const [, setChatState] = useQueryStates({
    chatOpen: parseAsBoolean,
    initialMessage: parseAsString,
  });

  return (
    <Button
      size="icon"
      aria-label="Abrir Coach AI"
      className="size-14 rounded-full [&_svg:not([class*='size-'])]:size-6"
      onClick={() => setChatState({ chatOpen: true, initialMessage: null })}
    >
      <Sparkles />
    </Button>
  );
};
