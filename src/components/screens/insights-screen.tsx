import { ArrowUpRight, BarChart3, Eye, Flame, TrendingUp } from "lucide-react";
import { InfoTip } from "@/components/info-tip";
import { insights, products } from "@/lib/sellerflow-data";

export function InsightsScreen() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Insights
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
          Simple creative direction from sales, content, and platform patterns.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Content lift", "+38%", "Close-up videos beat static posts", Flame],
          ["Best slot", "8 PM", "Evening posts outperform morning slots", Eye],
          ["Campaign score", "91", "GlowMist launch pack is ready", TrendingUp],
        ].map(([label, value, detail, Icon]) => (
          <div
            key={label as string}
            className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl"
          >
            <Icon className="size-5 text-cyan-200" />
            <div className="mt-5 text-4xl font-semibold">{value as string}</div>
            <div className="mt-2 text-sm font-medium">{label as string}</div>
            <div className="mt-1 text-xs leading-5 text-white/45">
              {detail as string}
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <BarChart3 className="size-4 text-fuchsia-200" />
              Product performance
            </div>
            <InfoTip label="This stays simple on purpose: creative readiness and useful next moves, not a full BI dashboard." />
          </div>
          <div className="mt-5 space-y-4">
            {products.map((product) => (
              <div key={product.name}>
                <div className="flex items-center justify-between text-sm">
                  <span>{product.name}</span>
                  <span className="text-white/45">{product.score}%</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${product.accent}`}
                    style={{ width: `${product.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">AI reads this as</div>
            <ArrowUpRight className="size-4 text-white/40" />
          </div>
          <div className="mt-4 space-y-3">
            {insights.map((insight) => {
              const Icon = insight.icon;

              return (
                <div
                  key={insight.title}
                  className="rounded-lg border border-white/10 bg-black/15 p-4"
                >
                  <Icon className={`size-5 ${insight.accent}`} />
                  <div className="mt-3 text-sm font-medium">{insight.title}</div>
                  <div className="mt-2 text-xs leading-5 text-white/45">
                    {insight.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
