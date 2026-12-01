import { cn } from "@/lib/utils";

interface BrandWordmarkProps {
  className?: string;
}

export const BrandWordmark = ({ className }: BrandWordmarkProps) => (
  <p
    className={cn(
      "font-display text-[22px] leading-[1.15] uppercase",
      className,
    )}
  >
    Fit.ai
  </p>
);
