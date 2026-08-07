import { CardContent } from "@/components/ui/card";
import { Brain, CheckCircle2, Flame, Trophy, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatsCards({ stats }) {
  const dynamicStats = [
    {
      label: "Problems Solved",
      value: stats?.totalSolved?.toString() || "0",
      change: "Keep going!",
      icon: CheckCircle2,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      hoverBg: "group-hover:bg-emerald-500",
      borderHover: "hover:border-emerald-500/30",
      glowHover: "hover:shadow-[0_0_24px_oklch(0.70_0.18_155/0.15)]",
      gradient: "from-emerald-500/10 to-green-500/5",
    },
    {
      label: "Current Streak",
      value: (stats?.streak || 0) + " days",
      change: "Maintain consistency",
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      hoverBg: "group-hover:bg-orange-500",
      borderHover: "hover:border-orange-500/30",
      glowHover: "hover:shadow-[0_0_24px_oklch(0.65_0.20_40/0.15)]",
      gradient: "from-orange-500/10 to-amber-500/5",
    },
    {
      label: "Total XP",
      value: (parseInt(stats?.totalSolved || 0) * 10).toString(),
      change: "Based on problems solved",
      icon: Trophy,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      hoverBg: "group-hover:bg-amber-500",
      borderHover: "hover:border-amber-500/30",
      glowHover: "hover:shadow-[0_0_24px_oklch(0.82_0.18_65/0.15)]",
      gradient: "from-amber-500/10 to-yellow-500/5",
    },
    {
      label: "AI Sessions",
      value: "0",
      change: "Explore AI help",
      icon: Brain,
      color: "text-primary",
      bgColor: "bg-primary/10",
      hoverBg: "group-hover:bg-primary",
      borderHover: "hover:border-primary/30",
      glowHover: "hover:shadow-[0_0_24px_oklch(from_var(--primary)_l_c_h/0.15)]",
      gradient: "from-primary/10 to-purple-500/5",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {dynamicStats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "group relative overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br",
            stat.gradient,
            "backdrop-blur-sm cursor-pointer transition-all duration-400",
            stat.borderHover,
            stat.glowHover,
            "hover:-translate-y-1"
          )}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground
                  transition-colors duration-300 group-hover:text-foreground/70">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-black tabular-nums transition-all duration-300
                  group-hover:scale-[1.03] group-hover:text-foreground origin-left">
                  {stat.value}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  {stat.change}
                </div>
              </div>
              <div
                className={cn(
                  "rounded-xl p-3 transition-all duration-400",
                  stat.bgColor,
                  stat.hoverBg,
                  "group-hover:scale-110 group-hover:shadow-lg group-hover:rotate-3"
                )}
              >
                <stat.icon
                  className={cn(
                    "h-6 w-6 transition-all duration-300",
                    stat.color,
                    "group-hover:text-white group-hover:scale-110"
                  )}
                />
              </div>
            </div>
          </CardContent>

          {/* Subtle corner glow */}
          <div
            className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-0
              group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: "radial-gradient(circle, oklch(from var(--primary) l c h / 0.1), transparent 70%)" }}
          />
        </div>
      ))}
    </div>
  );
}
