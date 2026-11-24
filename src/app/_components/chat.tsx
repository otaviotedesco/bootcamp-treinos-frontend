"use client";

import { DefaultChatTransport } from "ai";
import { useChat } from "@ai-sdk/react";
import { useQueryState } from "nuqs";
import { Streamdown } from "streamdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const SUGGESTIONS = [
  "Monte meu plano de treino",
  "Quero treinos para dias em que não posso ir à academia",
  "Qual é a minha sequência atual?",
];

export function Chat() {
  const [chatOpen] = useQueryState("chatOpen");
  const [initialMessage] = useQueryState("initialMessage");
  const [initialValue, setInitialValue] = useQueryState("chatInput", { defaultValue: "" });
  const form = useForm({
    defaultValues: { message: initialValue },
    resolver: zodResolver(z.object({ message: z.string().min(1) })),
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error, stop } = useChat({
    transport: new DefaultChatTransport({
      api: `${process.env.NEXT_PUBLIC_API_URL}/ai`,
      credentials: "include",
      body: { initialMessage: initialMessage ?? undefined },
    }),
  });

  const isOpen = chatOpen === "true";
  const isStreaming = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages.length, status]);

  if (!isOpen) return null;

  const textOf = (message: { parts: Array<{ type: string; text?: string }> }) =>
    message.parts.map((part) => (part.type === "text" ? part.text ?? "" : "")).join("");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto flex h-[70vh] max-w-md flex-col rounded-t-2xl border-t border-border bg-background shadow-2xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="font-semibold">FIT.AI — Personal Trainer</span>
        <Button variant="ghost" size="sm" onClick={() => stop()}>
          fechar
        </Button>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto px-4 py-2">
        {messages.length === 0 && !initialMessage && (
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <Button key={s} variant="outline" size="sm" onClick={() => sendMessage({ text: s })}>
                {s}
              </Button>
            ))}
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`rounded-lg px-3 py-2 ${message.role === "user" ? "bg-primary/10" : "bg-muted"}`}
          >
            <Streamdown>{textOf(message)}</Streamdown>
          </div>
        ))}
        {isStreaming && <div className="text-sm text-muted-foreground">Pensando...</div>}
        {error && <div className="text-sm text-destructive">{error.message}</div>}
        <div ref={messagesEndRef} />
      </div>
      <form
        className="flex gap-2 border-t border-border p-2"
        onSubmit={form.handleSubmit((data) => {
          void sendMessage({ text: data.message });
          form.reset();
        })}
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input placeholder="Pergunte ao seu personal..." {...field} ref={inputRef} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isStreaming || !form.formState.isValid}>
          Enviar
        </Button>
      </form>
    </div>
  );
}
