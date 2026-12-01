"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type AuthMode = "sign-in" | "sign-up";

const authFormSchema = z.object({
  name: z.string(),
  email: z.email("Informe um e-mail válido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
});

type AuthFormValues = z.infer<typeof authFormSchema>;

const INPUT_CLASS_NAME =
  "h-[42px] rounded-full border-0 bg-background px-4 text-sm text-foreground shadow-none";

export const EmailAuthForm = () => {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isSignUp = mode === "sign-up";

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(
      isSignUp
        ? authFormSchema.extend({ name: z.string().min(1, "Informe seu nome") })
        : authFormSchema,
    ),
    defaultValues: { name: "", email: "", password: "" },
  });

  const handleSubmit = async ({ name, email, password }: AuthFormValues) => {
    setErrorMessage(null);

    const { error } = isSignUp
      ? await authClient.signUp.email({ name, email, password })
      : await authClient.signIn.email({ email, password });

    if (error) {
      setErrorMessage(error.message ?? "Não foi possível continuar.");
      return;
    }

    router.replace("/");
    router.refresh();
  };

  const toggleMode = () => {
    setMode(isSignUp ? "sign-in" : "sign-up");
    setErrorMessage(null);
    form.clearErrors();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex w-full max-w-xs flex-col gap-3"
      >
        {isSignUp && (
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Seu nome"
                    autoComplete="name"
                    className={INPUT_CLASS_NAME}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-primary-foreground" />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="email"
                  placeholder="E-mail"
                  autoComplete="email"
                  className={INPUT_CLASS_NAME}
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-primary-foreground" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Senha"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  className={INPUT_CLASS_NAME}
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-primary-foreground" />
            </FormItem>
          )}
        />
        {errorMessage && (
          <p className="text-center text-xs text-primary-foreground">
            {errorMessage}
          </p>
        )}
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="h-[38px] rounded-full bg-background text-sm font-semibold text-foreground hover:bg-background/90"
        >
          {isSignUp ? "Criar conta" : "Entrar"}
        </Button>
        <Button
          type="button"
          variant="link"
          className="text-xs text-primary-foreground"
          onClick={toggleMode}
        >
          {isSignUp ? "Já tenho conta" : "Criar uma conta"}
        </Button>
      </form>
    </Form>
  );
};
