import "./globals.css";

import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { Chat } from "./_components/chat";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton-family",
});

export const metadata: Metadata = {
  title: "FIT.AI",
  description: "Treinos com personal trainer via IA",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="pt-BR">
    <body
      className={`${interTight.variable} ${anton.variable} font-sans antialiased`}
    >
      <NuqsAdapter>
        {children}
        <Suspense>
          <Chat />
        </Suspense>
      </NuqsAdapter>
    </body>
  </html>
);

export default RootLayout;
