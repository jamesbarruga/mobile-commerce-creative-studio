import { Bot, Command, Image as ImageIcon, Send, Sparkles, Wand2 } from "lucide-react";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import { studioActions } from "@/lib/sellerflow-data";

const prompts = [
  { label: "Create a TikTok ad for this product", action: studioActions.tiktokAd },
  { label: "Make this product look expensive", action: studioActions.luxuryAd },
  { label: "Turn this image into a video", action: studioActions.makeVideo },
  { label: "Create a Mother's Day campaign", action: studioActions.generateCampaign },
  { label: "Improve this Amazon title", action: studioActions.productShowcase },
] as const;

export function AssistantScreen() {
  return (
    <div className="grid min-h-[calc(100vh-9rem)] gap-5 xl:grid-cols-[1fr_340px]">
      <section className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.07] backdrop-blur-2xl">
        <div className="border-b border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-lg bg-white text-zinc-950">
              <Bot className="size-5" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                AI Assistant
              </h1>
              <p className="mt-1 text-sm text-white/45">
                Creative friend for products, videos, captions, listings, and ads.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-auto p-5">
          <div className="max-w-lg rounded-lg bg-white p-4 text-zinc-950">
            <div className="text-sm font-semibold">Studio</div>
            <p className="mt-2 text-sm leading-6 text-zinc-700">
              Want me to make a TikTok version too? Your close-up videos are
              performing better this week.
            </p>
          </div>
          <div className="ml-auto max-w-lg rounded-lg border border-white/10 bg-white/10 p-4">
            <div className="text-sm font-semibold">You</div>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Make the serum product look premium and prepare a campaign.
            </p>
          </div>
          <div className="max-w-xl rounded-lg bg-cyan-300/15 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-100">
              <Sparkles className="size-4" />
              Campaign draft ready
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {["15s video", "Ad caption", "Thumbnail"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-cyan-300/20 bg-black/15 p-3 text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 p-2">
            <div className="relative">
              <button
                type="button"
                className="grid size-10 place-items-center rounded-lg bg-white/10"
                aria-label="Attach product image"
              >
                <ImageIcon className="size-4" />
              </button>
              <div className="absolute -right-2 -top-2">
                <InfoTip
                  label="Attach image is a stub for now. The useful action is already modeled as product-photo readiness."
                  side="top"
                />
              </div>
            </div>
            <input
              className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/35"
              placeholder="Ask Studio to create, edit, improve, or schedule..."
            />
            <FeatureAction
              action={studioActions.generateCampaign}
              className="grid size-10 place-items-center rounded-lg bg-white text-zinc-950 transition hover:bg-cyan-100"
            >
              <Send className="size-4" />
            </FeatureAction>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Command className="size-4 text-cyan-200" />
            Command palette
          </div>
          <div className="mt-4 space-y-2">
            {prompts.map((prompt) => (
              <FeatureAction
                action={prompt.action}
                key={prompt.label}
                className="flex w-full items-center gap-2 rounded-lg border border-white/10 bg-white/8 p-3 text-left text-sm text-white/70 hover:bg-white/12"
              >
                <Wand2 className="size-4 text-white/35" />
                {prompt.label}
              </FeatureAction>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
