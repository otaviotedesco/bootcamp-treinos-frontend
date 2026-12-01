"use client";

import { useChat } from "@ai-sdk/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { ChatMessageBubble } from "./chat-message-bubble";

const messageFormSchema = z.object({
  message: z.string().trim().min(1),
});

type MessageFormValues = z.infer<typeof messageFormSchema>;

interface ChatPanelProps {
  header: ReactNode;
  introMessages: string[];
  initialMessage?: string | null;
  suggestions?: string[];
}

const getMessageText = (message: UIMessage) =>
  message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");

export const ChatPanel = ({
  header,
  introMessages,
  initialMessage,
  suggestions = [],
}: ChatPanelProps) => {
  const hasSentInitialMessageRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: `${process.env.NEXT_PUBLIC_API_URL}/ai`,
      credentials: "include",
    }),
  });

  const form = useForm<MessageFormValues>({
    resolver: zodResolver(messageFormSchema),
    defaultValues: { message: "" },
  });

  const isLoading = status === "submitted" || status === "streaming";
  const visibleMessages = messages.filter(
    (message) => getMessageText(message).length > 0,
  );
  const hasMessages = messages.length > 0;

  useEffect(() => {
    if (!initialMessage || hasSentInitialMessageRef.current) {
      return;
    }

    hasSentInitialMessageRef.current = true;
    void sendMessage({ text: initialMessage });
  }, [initialMessage, sendMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const handleSubmit = ({ message }: MessageFormValues) => {
    void sendMessage({ text: message });
    form.reset();
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      {header}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-5 pt-5 pb-8">
        {introMessages.map((introMessage) => (
          <ChatMessageBubble
            key={introMessage}
            role="assistant"
            text={introMessage}
          />
        ))}
        {visibleMessages.map((message) => (
          <ChatMessageBubble
            key={message.id}
            role={message.role === "user" ? "user" : "assistant"}
            text={getMessageText(message)}
          />
        ))}
        {isLoading && (
          <p className="text-sm text-muted-foreground">Digitando...</p>
        )}
        {error && (
          <p className="text-sm text-destructive">
            Não foi possível falar com o Coach AI. Tente novamente.
          </p>
        )}
        <div ref={messagesEndRef} />
      </div>
      {!hasMessages && suggestions.length > 0 && (
        <div className="flex shrink-0 gap-2.5 overflow-x-auto px-5 pb-3">
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant="secondary"
              className="h-auto rounded-full bg-primary-chip px-4 py-2 text-sm leading-none font-normal hover:bg-primary-chip/80"
              onClick={() => void sendMessage({ text: suggestion })}
            >
              {suggestion}
            </Button>
          ))}
        </div>
      )}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex shrink-0 items-center gap-2 border-t border-border p-5"
        >
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input
                    placeholder="Digite sua mensagem"
                    autoComplete="off"
                    className="h-[42px] rounded-full border-border bg-secondary px-4 text-sm shadow-none"
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Enviar mensagem"
            disabled={isLoading}
            className="size-[42px] rounded-full [&_svg:not([class*='size-'])]:size-5"
          >
            <ArrowUp />
          </Button>
        </form>
      </Form>
    </div>
  );
};
