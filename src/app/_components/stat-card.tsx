import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  className?: string;
}

export const StatCard = ({
  icon: Icon,
  value,
  label,
  className,
}: StatCardProps) => (
  <div
    className={cn(
      "flex flex-col items-center gap-5 rounded-xl bg-primary-subtle p-5",
      className,
    )}
  >
    <div className="flex items-center justify-center rounded-full bg-primary-subtle p-[9px]">
      <Icon className="size-4 text-primary" />
    </div>
    <div className="flex flex-col items-center gap-1.5">
      <p className="text-2xl leading-[1.15] font-semibold">{value}</p>
      <p className="text-xs leading-[1.4] text-muted-foreground">{label}</p>
    </div>
  </div>
);
