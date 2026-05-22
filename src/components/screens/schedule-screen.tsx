import { CalendarDays, Images, Play, Plus } from "lucide-react";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import { scheduleCards, studioActions } from "@/lib/sellerflow-data";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ScheduleScreen() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Schedule
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
              Drag campaign cards across platforms, preview posts, and let AI
              recommend the next slot.
            </p>
          </div>
          <FeatureAction
            action={studioActions.newPost}
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-100"
          >
            <Plus className="size-4" />
            New post
          </FeatureAction>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-7">
        {days.map((day, dayIndex) => (
          <div
            key={day}
            className="min-h-96 rounded-lg border border-white/10 bg-white/[0.06] p-3 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">{day}</div>
              <CalendarDays className="size-4 text-white/35" />
            </div>
            <div className="mt-4 space-y-3">
              {scheduleCards
                .filter((_, index) => (index + dayIndex) % 3 === 0)
                .map((card) => (
                  <div
                    key={`${day}-${card.title}`}
                    className="rounded-lg border border-white/10 bg-black/20 p-3"
                  >
                    <div className={`h-20 rounded-lg ${card.color}`} />
                    <div className="mt-3 text-sm font-semibold">{card.title}</div>
                    <div className="mt-1 flex items-center justify-between text-xs text-white/45">
                      <span>{card.time}</span>
                      <span>{card.platform}</span>
                    </div>
                  </div>
                ))}
              {dayIndex === 2 ? (
                <div className="rounded-lg border border-dashed border-white/20 p-3 text-xs leading-5 text-white/45">
                  <div className="flex items-start justify-between gap-2">
                    <span>AI recommends an 8 PM short-form repost here.</span>
                    <InfoTip
                      label="This is a planning hint based on content pattern, not an auto-publish decision."
                      side="left"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {[
          ["TikTok preview", "UGC-style clip, caption, hashtag set", Play],
          ["Instagram preview", "Carousel card with product close-up", Images],
        ].map(([title, detail, Icon]) => (
          <div
            key={title as string}
            className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl"
          >
            <Icon className="size-5 text-cyan-200" />
            <div className="mt-4 text-base font-semibold">{title as string}</div>
            <div className="mt-2 text-sm text-white/50">{detail as string}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
