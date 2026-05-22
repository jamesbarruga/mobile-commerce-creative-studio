"use client";

import { useState } from "react";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { StudioAction } from "@/lib/sellerflow-data";

type FeatureActionProps = {
  action: StudioAction;
  children: React.ReactNode;
  className?: string;
};

export function FeatureAction({
  action,
  children,
  className,
}: FeatureActionProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </button>

      {open ? (
        <div
          aria-live="polite"
          className="fixed bottom-24 right-4 z-60 w-[min(calc(100vw-2rem),420px)] overflow-hidden rounded-lg border border-white/12 bg-[#11131f]/95 shadow-2xl shadow-black/45 backdrop-blur-2xl lg:bottom-5 lg:right-5"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 p-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-200">
                {action.kicker}
              </div>
              <div className="mt-2 text-lg font-semibold text-white">
                {action.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/8 text-white/60 transition hover:bg-white hover:text-zinc-950"
              aria-label="Close action details"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            <p className="text-sm leading-6 text-white/68">{action.outcome}</p>
            <div className="space-y-2">
              {action.steps.map((step) => (
                <div
                  key={step}
                  className="flex gap-3 rounded-lg border border-white/10 bg-white/8 p-3 text-sm leading-5 text-white/72"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-200" />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-3 text-xs leading-5 text-cyan-50/78">
              {action.note}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-100"
              >
                {action.primaryLabel}
                <ExternalLink className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-10 rounded-lg border border-white/10 bg-white/8 px-3 text-sm font-semibold text-white/72 transition hover:bg-white/12"
              >
                Keep browsing
              </button>
            </div>

            <div className="text-xs text-white/35">
              Researched from: {action.source}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
