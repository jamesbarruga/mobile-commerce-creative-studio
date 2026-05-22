import { ArrowRight, BadgeDollarSign, Megaphone, PenLine, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import { SourceVault } from "@/components/source-vault";
import { products, studioActions } from "@/lib/sellerflow-data";

const quickActions = [
  { label: "Make Video", icon: Play, actionId: "makeVideo" },
  { label: "Write Caption", icon: PenLine, actionId: "writeCaption" },
  { label: "Create Ad", icon: Megaphone, actionId: "createAd" },
  { label: "Boost Sales", icon: BadgeDollarSign, actionId: "boostSales" },
] as const;

export function ProductsScreen() {
  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl md:flex-row md:items-end md:justify-between">
        <div>
          <Badge className="rounded-lg border border-white/10 bg-white/10 text-white/70">
            Visual catalog
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Products
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
            Manage every product as a creative launch card with sales context,
            content status, and one-tap AI actions.
          </p>
        </div>
        <FeatureAction
          action={studioActions.createFromProduct}
          className={buttonVariants({
            className: "h-11 rounded-lg bg-white px-4 text-zinc-950 hover:bg-cyan-100",
          })}
        >
          Create from product
          <ArrowRight className="size-4" />
        </FeatureAction>
      </section>

      <SourceVault compact />

      <section className="grid gap-5 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.name}
            className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.07] p-3 backdrop-blur-2xl transition duration-200 hover:-translate-y-1 hover:bg-white/[0.1]"
          >
            <div className={`relative h-56 rounded-lg ${product.imageClass}`}>
              <div className="absolute left-3 top-3 rounded-lg bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                {product.status}
              </div>
              <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-zinc-950">
                {product.score} AI
                <InfoTip
                  label="AI score means content readiness: facts, photos, claims, and recent creative coverage. It is not a revenue promise."
                  className="border-zinc-950/10 bg-zinc-950/5 text-zinc-700 hover:bg-zinc-950/10 hover:text-zinc-950"
                  side="left"
                />
              </div>
            </div>
            <div className="p-2 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <p className="mt-1 text-sm text-white/45">{product.category}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">{product.sales}</div>
                  <div className="text-xs text-white/45">monthly sales</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;

                  return (
                    <FeatureAction
                      action={studioActions[action.actionId]}
                      key={action.label}
                      className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/8 px-3 py-3 text-xs font-medium text-white/78 transition hover:bg-white hover:text-zinc-950"
                    >
                      <Icon className="size-3.5" />
                      {action.label}
                    </FeatureAction>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
