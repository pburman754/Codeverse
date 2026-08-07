import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, Sparkles, Users, CheckCircle } from "lucide-react";

const perks = [
  "Free forever basic plan",
  "AI-powered learning paths",
  "10,000+ practice problems",
  "Real-time coding battles",
];

export function CTASection() {
  return (
    <section className="py-24 md:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl p-[1px]">
          {/* Animated gradient border */}
          <div
            className="absolute inset-0 rounded-3xl animate-gradient-shift"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.24 268), oklch(0.62 0.22 295), oklch(0.62 0.22 240), oklch(0.62 0.22 335), oklch(0.52 0.24 268))",
              backgroundSize: "300% 300%",
            }}
          />

          {/* Card body */}
          <div className="relative rounded-[calc(1.5rem-1px)] overflow-hidden
            bg-gradient-to-br from-background via-card to-muted/40
            dark:from-background dark:via-card/80 dark:to-background
            p-10 md:p-20">

            {/* Ambient glows inside card */}
            <div
              className="absolute -top-20 -right-20 h-80 w-80 rounded-full animate-glow-pulse"
              style={{ background: "radial-gradient(circle, oklch(0.52 0.24 268 / 0.20) 0%, transparent 70%)", filter: "blur(40px)" }}
            />
            <div
              className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full animate-glow-pulse"
              style={{ background: "radial-gradient(circle, oklch(0.62 0.22 295 / 0.18) 0%, transparent 70%)", filter: "blur(40px)", animationDelay: "1.5s" }}
            />
            <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-10 pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              {/* Icon cluster */}
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl
                    bg-gradient-to-br from-primary to-purple-600
                    shadow-[0_0_60px_oklch(0.52_0.24_268/0.5)] animate-float">
                    <Rocket className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center
                    rounded-full bg-amber-400 shadow-lg animate-bounce-gentle">
                    <Sparkles className="h-3.5 w-3.5 text-amber-900" />
                  </div>
                </div>
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black sm:text-5xl md:text-6xl leading-tight mb-5 dark:text-glow">
                Ready to{" "}
                <span className="gradient-text">ace your placements?</span>
              </h2>

              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Join{" "}
                <span className="font-bold text-foreground">50,000+ students</span>{" "}
                who have landed their dream jobs at top tech companies. Start
                your journey today — completely free.
              </p>

              {/* Perks list */}
              <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto text-left">
                {perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    {perk}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="group relative h-14 rounded-full gap-3 overflow-hidden
                      bg-primary text-primary-foreground px-10 text-base font-bold
                      transition-all duration-500 hover:scale-[1.05]
                      shadow-[0_0_40px_oklch(0.52_0.24_268/0.35)]
                      hover:shadow-[0_0_70px_oklch(0.52_0.24_268/0.55)]"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    Start Learning Free
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>

                <Link to="/login">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="h-14 rounded-full px-8 text-base font-semibold
                      border border-border/50 hover:border-primary/30 hover:bg-primary/6 hover:text-primary
                      transition-all duration-300 hover:scale-[1.04] backdrop-blur-sm"
                  >
                    I already have an account
                  </Button>
                </Link>
              </div>

              {/* Social proof */}
              <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-7 w-7 rounded-full border-2 border-background ring-1 ring-border"
                      style={{
                        background: `oklch(${0.55 + i * 0.04} 0.20 ${200 + i * 30})`,
                      }}
                    />
                  ))}
                </div>
                <span>
                  <span className="font-semibold text-foreground">2,340+</span> joined this week
                </span>
                <Users className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
