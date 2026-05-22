"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Choice = {
  label: string;
  detail?: string;
};

type ChoiceGroupProps = {
  choices: Choice[];
  defaultIndex?: number;
  columns?: "stack" | "grid";
  compact?: boolean;
};

export function ChoiceGroup({
  choices,
  defaultIndex = 0,
  columns = "stack",
  compact = false,
}: ChoiceGroupProps) {
  const [selected, setSelected] = useState(defaultIndex);

  return (
    <div
      className={cn(
        "grid gap-3",
        columns === "grid" && "grid-cols-2 md:grid-cols-4",
      )}
    >
      {choices.map((choice, index) => {
        const active = selected === index;

        return (
          <button
            key={choice.label}
            type="button"
            aria-pressed={active}
            onClick={() => setSelected(index)}
            className={cn(
              "rounded-lg border text-left text-sm font-medium transition hover:-translate-y-0.5",
              compact ? "p-3" : "p-4",
              active
                ? "border-cyan-300/40 bg-cyan-300/15 text-cyan-50"
                : "border-white/10 bg-white/8 text-white/68 hover:bg-white/12",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span>{choice.label}</span>
              {active ? <Check className="size-4 shrink-0" /> : null}
            </div>
            {choice.detail ? (
              <div className="mt-1 text-xs text-white/45">{choice.detail}</div>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
