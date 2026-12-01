"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export const BackButton = () => {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Voltar"
      className="[&_svg:not([class*='size-'])]:size-6"
      onClick={() => router.back()}
    >
      <ChevronLeft />
    </Button>
  );
};
