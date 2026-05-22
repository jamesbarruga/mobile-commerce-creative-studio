import {
  ArrowRight,
  Check,
  ImagePlus,
  Loader2,
  Play,
  Sparkles,
  Upload,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ChoiceGroup } from "@/components/choice-group";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import {
  creationTemplates,
  playgroundTools,
  studioActions,
} from "@/lib/sellerflow-data";

const vibes = ["Luxury", "Cute", "Minimal", "TikTok Viral", "Tech", "Cozy"];

export function CreateScreen() {
  return (
    <div className="space-y-5">
      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <Badge className="rounded-lg border border-fuchsia-300/25 bg-fuchsia-300/15 text-fuchsia-100">
            Main studio
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            What do you want to make today?
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
            Start with one product image. Studio turns it into a platform
            ready campaign pack.
          </p>

          <div className="mt-6 rounded-lg border border-dashed border-white/20 bg-black/15 p-6 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-lg bg-white text-zinc-950">
              <Upload className="size-6" />
            </div>
            <div className="mt-4 text-sm font-semibold">
              Drop a product image or paste a product link
            </div>
            <div className="mt-1 text-xs text-white/45">
              Images, product URLs, Shopify exports, or marketplace listings
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Wand2 className="size-4 text-cyan-200" />
            One-tap generators
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {creationTemplates.map((template) => {
              const Icon = template.icon;

              return (
                <FeatureAction
                  action={studioActions[template.actionId]}
                  key={template.title}
                  className="group rounded-lg border border-white/10 bg-white/8 p-4 text-left transition duration-200 hover:-translate-y-1 hover:bg-white hover:text-zinc-950"
                >
                  <div
                    className={`grid size-12 place-items-center rounded-lg bg-gradient-to-br ${template.accent} text-zinc-950`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <div className="mt-4 text-base font-semibold">
                    {template.title}
                  </div>
                  <div className="mt-1 text-sm text-white/45 group-hover:text-zinc-600">
                    {template.detail}
                  </div>
                </FeatureAction>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[300px_1fr_300px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="size-4 text-fuchsia-200" />
              Choose vibe
            </div>
            <InfoTip label="A vibe changes tone and visual direction only. It does not bypass product facts or claim checks." />
          </div>
          <div className="mt-4">
            <ChoiceGroup
              choices={vibes.map((vibe) => ({ label: vibe }))}
              defaultIndex={3}
              compact
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-white/10 bg-black/25 backdrop-blur-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <div className="text-sm font-semibold">Live preview</div>
              <div className="text-xs text-white/45">TikTok product video</div>
            </div>
            <Play className="size-5 text-cyan-200" />
          </div>
          <div className="grid min-h-[430px] place-items-center p-6">
            <div className="relative aspect-[9/16] h-[390px] overflow-hidden rounded-lg border border-white/10 bg-[radial-gradient(circle_at_50%_20%,#fde68a_0_12%,transparent_13%),linear-gradient(160deg,#141827,#7c3aed_55%,#06b6d4)] shadow-2xl shadow-cyan-950/40">
              <div className="absolute inset-x-4 top-4 rounded-lg bg-white/15 p-3 backdrop-blur">
                <div className="text-sm font-semibold">
                  Make this product look expensive
                </div>
                <div className="mt-1 text-xs text-white/60">
                  AI is adding hook, motion, caption, and thumbnail.
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-black/40 p-3 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-cyan-100">
                  <Loader2 className="size-3.5 animate-spin" />
                  Rendering campaign pack...
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <ImagePlus className="size-4 text-emerald-200" />
            Output pack
          </div>
          <div className="mt-4 space-y-3">
            {["Video", "Caption", "Thumbnail", "Amazon copy", "Ad creative"].map(
              (item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/8 p-3 text-sm"
                >
                  <span>{item}</span>
                  <span className="text-xs text-white/45">
                    {index < 2 ? "ready" : "building"}
                  </span>
                </div>
              ),
            )}
          </div>
          <FeatureAction
            action={studioActions.exportCampaign}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white text-sm font-semibold text-zinc-950 transition hover:bg-cyan-100"
          >
            Export campaign
            <ArrowRight className="size-4" />
          </FeatureAction>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="size-4 text-cyan-200" />
            Creative playground
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {playgroundTools.map((tool) => {
              const Icon = tool.icon;
              const action =
                tool.title === "Swap background"
                  ? studioActions.luxuryAd
                  : tool.title === "Generate thumbnails"
                    ? studioActions.createAd
                    : tool.title === "Test captions"
                      ? studioActions.writeCaption
                      : studioActions.productShowcase;

              return (
                <FeatureAction
                  action={action}
                  key={tool.title}
                  className="rounded-lg border border-white/10 bg-black/15 p-4 text-left transition hover:-translate-y-1 hover:bg-white hover:text-zinc-950"
                >
                  <Icon className="size-5" />
                  <div className="mt-4 text-sm font-semibold">{tool.title}</div>
                  <div className="mt-2 text-xs leading-5 text-white/45 group-hover:text-zinc-600">
                    {tool.detail}
                  </div>
                </FeatureAction>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="text-sm font-semibold">AI auto-work</div>
          <div className="mt-4 space-y-3">
            {[
              "Resize for TikTok, Reels, Shorts, and ads",
              "Rewrite captions per platform",
              "Suggest hashtags and posting time",
              "Improve lighting and crop",
              "Create thumbnail variations",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/8 p-3 text-sm text-white/72"
              >
                <Check className="size-4 text-emerald-200" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
