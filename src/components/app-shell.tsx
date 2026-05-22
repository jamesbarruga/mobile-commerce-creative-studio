"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CalendarDays,
  ChartNoAxesCombined,
  Command,
  Home,
  Package,
  Play,
  Search,
  Settings,
  Sparkles,
  UsersRound,
  Wand2,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { InfoTip } from "@/components/info-tip";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Products", icon: Package },
  { href: "/create", label: "Create", icon: Wand2 },
  { href: "/schedule", label: "Schedule", icon: CalendarDays },
  { href: "/insights", label: "Insights", icon: ChartNoAxesCombined },
  { href: "/assistant", label: "AI Assistant", icon: Bot },
  { href: "/team", label: "Team", icon: UsersRound },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen overflow-hidden bg-[#090a12] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(70,115,255,0.22),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(240,80,210,0.16),transparent_28%),linear-gradient(135deg,#090a12_0%,#111529_46%,#0a1019_100%)]" />
      <aside className="fixed inset-y-4 left-4 z-30 hidden w-64 rounded-lg border border-white/10 bg-white/[0.07] p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl lg:block">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="grid size-10 place-items-center rounded-lg bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400 text-zinc-950 shadow-lg shadow-violet-900/30">
            <Sparkles className="size-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">
              Studio
            </div>
            <div className="text-xs text-white/50">Creative Studio</div>
          </div>
        </Link>

        <nav className="mt-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition duration-200",
                  active
                    ? "bg-white text-zinc-950 shadow-lg shadow-cyan-950/20"
                    : "text-white/62 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-3">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-cyan-100">
            <div className="flex items-center gap-2">
              <Play className="size-3.5" />
              Campaign engine
            </div>
            <InfoTip
              label="Readiness meter for the demo flow: product facts, creative outputs, review, and export."
              side="right"
            />
          </div>
          <div className="mt-2 text-2xl font-semibold">4 files</div>
          <div className="mt-1 text-xs leading-5 text-white/55">
            Source vault guiding the build.
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#090a12]/70 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 lg:hidden">
              <div className="grid size-9 place-items-center rounded-lg bg-white text-zinc-950">
                <Sparkles className="size-4" />
              </div>
              <span className="text-sm font-semibold">Studio</span>
            </Link>

            <div className="hidden h-10 min-w-0 flex-1 max-w-xl items-center gap-2 rounded-lg border border-white/10 bg-white/[0.07] px-3 text-sm text-white/45 sm:flex">
              <Search className="size-4" />
              <span className="truncate">
                Search products, templates, videos, commands...
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      href="/assistant"
                      aria-label="Open command palette"
                      className={buttonVariants({
                        size: "icon",
                        variant: "outline",
                        className:
                          "rounded-lg border-white/15 bg-white/10 text-white hover:bg-white/15",
                      })}
                    >
                      <Command className="size-4" />
                    </Link>
                  }
                />
                <TooltipContent>Open command palette</TooltipContent>
              </Tooltip>
              <Link
                href="/create"
                className={buttonVariants({
                  className:
                    "h-10 rounded-lg bg-white px-4 text-zinc-950 hover:bg-cyan-100",
                })}
              >
                <Wand2 className="size-4" />
                Create campaign
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-5 pb-24 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      <Link
        href="/assistant"
        className="fixed bottom-24 right-4 z-50 grid size-14 place-items-center rounded-lg border border-cyan-200/30 bg-cyan-300 text-zinc-950 shadow-2xl shadow-cyan-950/40 transition hover:scale-105 lg:bottom-5"
        aria-label="Open AI assistant"
      >
        <Bot className="size-6" />
      </Link>

      <nav className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-white/10 bg-[#11131f]/90 p-2 shadow-2xl backdrop-blur-xl lg:hidden">
        <div className="flex gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-w-16 flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium transition",
                  active ? "bg-white text-zinc-950" : "text-white/55",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
