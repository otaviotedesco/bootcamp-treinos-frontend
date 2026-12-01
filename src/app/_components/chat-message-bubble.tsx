import { Streamdown } from "streamdown";

import { cn } from "@/lib/utils";

interface ChatMessageBubbleProps {
  role: "user" | "assistant";
  text: string;
}

export const ChatMessageBubble = ({ role, text }: ChatMessageBubbleProps) => {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end pl-[60px]" : "justify-start pr-[60px]",
      )}
    >
      <div
        className={cn(
          "max-w-full rounded-xl p-3 text-sm leading-[1.4]",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-foreground",
        )}
      >
        {isUser ? <p>{text}</p> : <Streamdown>{text}</Streamdown>}
      </div>
    </div>
  );
};
