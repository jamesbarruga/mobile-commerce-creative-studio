import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clapperboard,
  Package,
  Play,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/choice-group";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import {
  creationTemplates,
  generatedContent,
  insights,
  products,
  sellerCategories,
  studioActions,
  todayTasks,
  workspaceModes,
} from "@/lib/sellerflow-data";

export function HomeScreen() {
  return (
    <div className="space-y-5">
      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-lg border border-cyan-300/25 bg-cyan-300/15 text-cyan-100">
              Creative command center
            </Badge>
            <Badge className="rounded-lg border border-white/10 bg-white/10 text-white/70">
              3 campaigns ready
            </Badge>
          </div>
          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Create ecommerce content 100x faster.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/62">
                Generate videos, captions, listings, ads, thumbnails, and full
                campaigns from one visual AI workspace.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <FeatureAction
                  action={studioActions.generateCampaign}
                  className={buttonVariants({
                    size: "lg",
                    className:
                      "h-12 rounded-lg bg-white px-5 text-zinc-950 hover:bg-cyan-100",
                  })}
                >
                  <Wand2 className="size-4" />
                  Generate entire campaign
                </FeatureAction>
                <Link
                  href="/products"
                  className={buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className:
                      "h-12 rounded-lg border-white/15 bg-white/10 px-5 text-white hover:bg-white/15",
                  })}
                >
                  Open products
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-black/20 p-3">
              <div className="rounded-lg bg-gradient-to-br from-cyan-300 via-blue-400 to-fuchsia-400 p-px">
                <div className="rounded-lg bg-[#11131f]/92 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold">Live AI build</div>
                      <div className="text-xs text-white/45">
                        GlowMist campaign pack
                      </div>
                    </div>
                    <Play className="size-5 text-cyan-200" />
                  </div>
                  <div className="mt-4 space-y-3">
                    {["TikTok hook", "Amazon bullets", "Ad image", "Schedule"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className="flex items-center justify-between rounded-lg bg-white/8 px-3 py-2 text-sm"
                        >
                          <span>{item}</span>
                          <span className="flex items-center gap-1 text-xs text-emerald-200">
                            <Check className="size-3" />
                            {index === 3 ? "queued" : "done"}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Today</div>
              <div className="text-xs text-white/45">Smart seller feed</div>
            </div>
            <div className="flex items-center gap-2">
              <InfoTip label="This is a short work queue, not a full task manager. It only shows jobs that move a product toward a usable pack." />
              <CalendarDays className="size-5 text-cyan-200" />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {todayTasks.map((task) => (
              <div
                key={task}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/8 p-3"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-white text-zinc-950">
                  <Check className="size-3.5" />
                </span>
                <span className="text-sm text-white/78">{task}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            Workspace mode
            <InfoTip label="Mode changes which cards appear first. It does not create separate bloated apps." />
          </div>
          <div className="mt-4">
            <ChoiceGroup
              choices={workspaceModes.map((mode) => ({
                label: `${mode.label} Mode`,
                detail: mode.detail,
              }))}
              defaultIndex={workspaceModes.findIndex((mode) => mode.active)}
            />
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">What do you sell?</div>
              <div className="mt-1 text-xs text-white/45">
                Pick a lane and Studio shapes the feed around it.
              </div>
            </div>
            <Sparkles className="size-5 text-fuchsia-200" />
          </div>
          <div className="mt-4">
            <ChoiceGroup
              choices={sellerCategories.map((category) => ({ label: category }))}
              columns="grid"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {creationTemplates.map((template) => {
          const Icon = template.icon;

          return (
            <FeatureAction
              action={studioActions[template.actionId]}
              key={template.title}
              className="group rounded-lg border border-white/10 bg-white/[0.07] p-4 transition duration-200 hover:-translate-y-1 hover:bg-white/[0.1]"
            >
              <div
                className={`grid size-11 place-items-center rounded-lg bg-gradient-to-br ${template.accent} text-zinc-950`}
              >
                <Icon className="size-5" />
              </div>
              <div className="mt-4 text-base font-semibold">{template.title}</div>
              <div className="mt-1 text-sm text-white/50">{template.detail}</div>
            </FeatureAction>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Product shelf</div>
              <div className="text-xs text-white/45">Visual catalog</div>
            </div>
            <Package className="size-5 text-white/55" />
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3 xl:grid-cols-1">
            {products.map((product) => (
              <Link
                href="/products"
                key={product.name}
                className="grid grid-cols-[74px_1fr_auto] items-center gap-3 rounded-lg border border-white/10 bg-white/8 p-3 transition hover:bg-white/12"
              >
                <div className={`h-16 rounded-lg ${product.imageClass}`} />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">
                    {product.name}
                  </div>
                  <div className="mt-1 text-xs text-white/45">
                    {product.category} / {product.status}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="font-semibold">{product.sales}</div>
                  <div className="text-xs text-cyan-200">
                    {product.score} AI
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="size-4 text-cyan-200" />
              AI suggestions
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {insights.map((insight) => {
                const Icon = insight.icon;

                return (
                  <div
                    key={insight.title}
                    className="rounded-lg border border-white/10 bg-black/15 p-4"
                  >
                    <Icon className={`size-5 ${insight.accent}`} />
                    <div className="mt-3 text-sm font-medium leading-5">
                      {insight.title}
                    </div>
                    <div className="mt-2 text-xs leading-5 text-white/45">
                      {insight.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Clapperboard className="size-4 text-fuchsia-200" />
              Recent content
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {generatedContent.map((content) => {
                const Icon = content.icon;

                return (
                  <div
                    key={content.title}
                    className="rounded-lg border border-white/10 bg-white/8 p-4"
                  >
                    <Icon className="size-5 text-white/70" />
                    <div className="mt-3 text-sm font-semibold">
                      {content.title}
                    </div>
                    <div className="mt-1 text-xs text-white/45">
                      {content.platform}
                    </div>
                    <div className="mt-3 text-xs font-medium text-emerald-200">
                      {content.metric}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
