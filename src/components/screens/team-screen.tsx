import { CheckCircle2, MessageSquareText, UsersRound } from "lucide-react";
import { FeatureAction } from "@/components/feature-action";
import { InfoTip } from "@/components/info-tip";
import { studioActions } from "@/lib/sellerflow-data";

const people = ["James", "Creative VA", "Client reviewer", "Ad manager"];

export function TeamScreen() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Team workspace
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
          Shared campaigns, approvals, comments, client handoff, and simple roles.
        </p>
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <UsersRound className="size-4 text-cyan-200" />
              People
            </div>
            <InfoTip label="Keep this lightweight for now: owner and reviewers only. Full roles and client portals are later." />
          </div>
          <div className="mt-4 space-y-3">
            {people.map((person, index) => (
              <div
                key={person}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/8 p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-lg bg-white text-sm font-semibold text-zinc-950">
                    {person.slice(0, 1)}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{person}</div>
                    <div className="text-xs text-white/45">
                      {index === 0 ? "Owner" : "Collaborator"}
                    </div>
                  </div>
                </div>
                <CheckCircle2 className="size-4 text-emerald-200" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <MessageSquareText className="size-4 text-fuchsia-200" />
            Approval lane
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {["Draft", "Review", "Approved"].map((status, index) => (
              <div
                key={status}
                className="min-h-80 rounded-lg border border-white/10 bg-black/15 p-3"
              >
                <div className="text-sm font-semibold">{status}</div>
                <div className="mt-4 space-y-3">
                  {Array.from({ length: index + 1 }).map((_, cardIndex) => (
                    <FeatureAction
                      action={studioActions.approveCampaign}
                      key={cardIndex}
                      className="rounded-lg border border-white/10 bg-white/8 p-3 text-sm"
                    >
                      Campaign card {cardIndex + 1}
                      <div className="mt-2 text-xs text-white/45">
                        Client note attached
                      </div>
                    </FeatureAction>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
