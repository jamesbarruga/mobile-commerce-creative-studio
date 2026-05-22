import { BookOpenCheck, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { sourceVaultFiles } from "@/lib/sellerflow-data";

type SourceVaultProps = {
  compact?: boolean;
};

export function SourceVault({ compact = false }: SourceVaultProps) {
  return (
    <section className="rounded-lg border border-cyan-300/20 bg-cyan-300/[0.08] p-5 shadow-2xl shadow-cyan-950/15 backdrop-blur-2xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
            <BookOpenCheck className="size-3.5" />
            Source vault loaded
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            Product brain files are active.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/58">
            These docs are not decoration. They guide the button behavior,
            creation flow, feature boundaries, and no-bloat decisions inside the
            app.
          </p>
        </div>
        <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-white text-zinc-950">
          <Sparkles className="size-5" />
        </div>
      </div>

      <div
        className={`mt-5 grid gap-3 ${
          compact ? "md:grid-cols-2" : "lg:grid-cols-4"
        }`}
      >
        {sourceVaultFiles.map((file) => (
          <article
            key={file.path}
            className="rounded-lg border border-white/10 bg-black/18 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-white/10 text-cyan-100">
                {file.status === "Guardrail" ? (
                  <ShieldCheck className="size-4" />
                ) : (
                  <FileText className="size-4" />
                )}
              </div>
              <span className="rounded-md border border-white/10 bg-white/8 px-2 py-1 text-[11px] font-medium text-white/52">
                {file.type}
              </span>
            </div>
            <div className="mt-4 text-sm font-semibold">{file.title}</div>
            <div className="mt-1 text-xs font-medium text-cyan-200">
              {file.status}
            </div>
            <p className="mt-3 text-xs leading-5 text-white/48">{file.take}</p>
            <div className="mt-3 truncate rounded-md border border-white/10 bg-white/6 px-2 py-1.5 text-[11px] text-white/32">
              {file.path}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
