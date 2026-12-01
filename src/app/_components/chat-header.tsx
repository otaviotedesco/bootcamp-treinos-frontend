import { Sparkles, X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  onClose?: () => void;
  action?: ReactNode;
}

export const ChatHeader = ({ onClose, action }: ChatHeaderProps) => (
  <div className="flex w-full items-center justify-between border-b border-border p-5">
    <div className="flex items-center gap-2">
      <div className="flex items-center justify-center rounded-full border border-primary-subtle bg-primary-subtle p-3">
        <Sparkles className="size-[18px] text-primary" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-base leading-[1.05] font-semibold">Coach AI</p>
        <div className="flex items-center gap-1">
          <span className="size-2 rounded-full bg-online" />
          <p className="text-xs leading-[1.15] text-primary">Online</p>
        </div>
      </div>
    </div>
    {action}
    {onClose && (
      <Button
        variant="ghost"
        size="icon"
        aria-label="Fechar chat"
        className="[&_svg:not([class*='size-'])]:size-6"
        onClick={onClose}
      >
        <X />
      </Button>
    )}
  </div>
);
