"use client";

import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type InfoTipProps = {
  label: string;
  className?: string;
  side?: "top" | "right" | "bottom" | "left";
};

export function InfoTip({ label, className, side = "top" }: InfoTipProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            title={label}
            className={cn(
              "grid size-6 cursor-help place-items-center rounded-md border border-white/10 bg-white/8 text-white/45 transition hover:bg-white/12 hover:text-white focus-visible:ring-3 focus-visible:ring-cyan-300/30 focus-visible:outline-none",
              className,
            )}
            aria-label={label}
          >
            <Info className="size-3.5" />
          </span>
        }
      />
      <TooltipContent side={side} className="bg-white text-zinc-950">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
