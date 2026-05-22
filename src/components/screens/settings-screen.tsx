import {
  Bot,
  Database,
  KeyRound,
  Palette,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import { SourceVault } from "@/components/source-vault";
import { automationCards } from "@/lib/sellerflow-data";
import { studioActions } from "@/lib/sellerflow-data";

const settings = [
  ["Workspace mode", "Creator, Seller, or Agency", Palette],
  ["AI providers", "Higgsfield and pluggable model backends", Bot],
  ["Storage", "Supabase Storage or Cloudflare R2", Database],
  ["Brand guardrails", "Voice, colors, blocked words, approvals", ShieldCheck],
  ["Marketplace sync", "Amazon, Shopify, TikTok Shop, Shopee, Lazada", RefreshCw],
  ["API keys", "Bring-your-own-key controls", KeyRound],
];

export function SettingsScreen() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Settings
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
          Keep advanced controls tucked away so the main app stays simple.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {settings.map(([title, detail, Icon]) => (
          <div
            key={title as string}
            className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <Icon className="size-5 text-cyan-200" />
              <InfoTip
                label={
                  title === "Marketplace sync"
                    ? "Later feature. V1 should export reviewed packs before touching live marketplace accounts."
                    : title === "AI providers"
                      ? "Provider calls stay off until keys, costs, and review gates are explicit."
                      : "Advanced setting kept out of the main flow so the app stays beginner-friendly."
                }
                side="left"
              />
            </div>
            <div className="mt-4 text-base font-semibold">{title as string}</div>
            <div className="mt-2 text-sm text-white/50">{detail as string}</div>
          </div>
        ))}
      </section>

      <SourceVault />

      <section className="grid gap-5">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Zap className="size-4 text-amber-200" />
            Hidden automation power
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {automationCards.map((automation) => {
              const Icon = automation.icon;

              return (
                <FeatureAction
                  action={
                    automation.title === "New product launch"
                      ? studioActions.generateCampaign
                      : automation.title === "Sales drop rescue"
                        ? studioActions.boostSales
                        : studioActions.captionSet
                  }
                  key={automation.title}
                  className="rounded-lg border border-white/10 bg-black/15 p-4 text-left transition hover:bg-white/8"
                >
                  <Icon className="size-5 text-cyan-200" />
                  <div className="mt-4 text-sm font-semibold">
                    {automation.title}
                  </div>
                  <div className="mt-2 text-xs leading-5 text-white/45">
                    {automation.detail}
                  </div>
                </FeatureAction>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
