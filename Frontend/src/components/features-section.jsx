import { Link } from "react-router-dom";
import { Brain, Swords, Trophy, BookOpen, Target, Code2, Flame, Building2, Network } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const features = [
  {
    icon: Brain,
    title: "AI-Powered DSA",
    description: "Learn data structures and algorithms with an AI tutor that adapts to your pace and code quality.",
    gradient: "from-cyan-500/15 via-blue-500/10 to-indigo-500/5",
    iconGradient: "from-cyan-500 to-blue-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.68_0.22_200/0.3)]",
    link: "/dsa",
    tag: "Most Popular",
  },
  {
    icon: Swords,
    title: "Battle Arena",
    description: "Compete with peers in real-time coding battles. Test your skills under pressure.",
    gradient: "from-pink-500/15 via-rose-500/10 to-red-500/5",
    iconGradient: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.62_0.22_335/0.3)]",
    link: "/battle",
  },
  {
    icon: Trophy,
    title: "Leaderboards",
    description: "University-wise and global rankings. Climb the ladder and showcase your skills.",
    gradient: "from-yellow-500/15 via-orange-500/10 to-amber-500/5",
    iconGradient: "from-yellow-500 to-orange-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.82_0.18_65/0.3)]",
    link: "/leaderboard",
  },
  {
    icon: Target,
    title: "Aptitude Training",
    description: "Comprehensive quantitative, logical, and verbal aptitude with detailed solutions.",
    gradient: "from-green-500/15 via-emerald-500/10 to-teal-500/5",
    iconGradient: "from-green-500 to-emerald-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.70_0.18_155/0.3)]",
    link: "/aptitude",
  },
  {
    icon: BookOpen,
    title: "Language Handbooks",
    description: "In-depth guides for Python, Java, C++, JavaScript and more. Basics to advanced.",
    gradient: "from-blue-500/15 via-indigo-500/10 to-violet-500/5",
    iconGradient: "from-blue-500 to-indigo-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.62_0.22_240/0.3)]",
    link: "/handbook",
  },
  {
    icon: Code2,
    title: "Project Learning",
    description: "Build real-world projects with AI guidance. Strengthen your portfolio for interviews.",
    gradient: "from-purple-500/15 via-violet-500/10 to-fuchsia-500/5",
    iconGradient: "from-purple-500 to-violet-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.62_0.22_295/0.3)]",
    link: "/projects",
    tag: "New",
  },
  {
    icon: Flame,
    title: "Streaks & Badges",
    description: "Stay motivated with daily streaks, achievement badges, and progress milestones.",
    gradient: "from-orange-500/15 via-red-500/10 to-rose-500/5",
    iconGradient: "from-orange-500 to-red-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.65_0.20_40/0.3)]",
    link: "/dashboard",
  },
  {
    icon: Building2,
    title: "Company Specific",
    description: "Practice questions from Google, Amazon, Microsoft, and 500+ companies.",
    gradient: "from-teal-500/15 via-cyan-500/10 to-sky-500/5",
    iconGradient: "from-teal-500 to-cyan-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.70_0.18_195/0.3)]",
    link: "/companies",
  },
  {
    icon: Network,
    title: "System Design",
    description: "Master HLD & LLD. Design scalable systems like Uber, Netflix, and WhatsApp.",
    gradient: "from-indigo-500/15 via-purple-500/10 to-pink-500/5",
    iconGradient: "from-indigo-500 to-purple-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.55_0.22_268/0.3)]",
    link: "/system-design",
  },
  {
    icon: Trophy,
    title: "Contests",
    description: "Participate in weekly and biweekly contests. Compete globally and improve your rating.",
    gradient: "from-amber-500/15 via-yellow-500/10 to-lime-500/5",
    iconGradient: "from-amber-500 to-yellow-600",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.80_0.18_75/0.3)]",
    link: "/contest",
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      {/* Section glow */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, oklch(0.52 0.24 268 / 0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div className="absolute inset-0 bg-dot opacity-30 dark:opacity-20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center mb-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5
              px-4 py-1.5 text-xs font-semibold text-primary mb-6 uppercase tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              10 Powerful Modules
            </div>
            <h2 className="text-4xl font-black sm:text-5xl leading-tight mb-5">
              Everything you need to{" "}
              <span className="gradient-text">crack placements</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A complete platform designed to transform you from beginner to
              placement-ready in weeks, not months.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 [&>*:last-child]:sm:col-span-2 [&>*:last-child]:xl:col-span-1">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 60}>
              <Link to={feature.link} className="block h-full">
                <div
                  className={`relative h-full group rounded-2xl border border-border/50
                    bg-gradient-to-br ${feature.gradient}
                    backdrop-blur-sm transition-all duration-500 p-6 cursor-pointer
                    hover-lift-premium ${feature.glow}
                    hover:border-border/80`}
                >
                  {/* Optional tag */}
                  {feature.tag && (
                    <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider
                      px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/20">
                      {feature.tag}
                    </span>
                  )}

                  {/* Icon */}
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl
                      bg-gradient-to-br ${feature.iconGradient}
                      shadow-lg transition-all duration-500
                      group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-xl`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="mb-2.5 font-bold text-base transition-colors duration-300 group-hover:text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed transition-colors duration-300 group-hover:text-foreground/75">
                    {feature.description}
                  </p>

                  {/* Bottom CTA hint */}
                  <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-primary
                    opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Explore →
                  </div>

                  {/* Inner corner glow */}
                  <div className="absolute top-0 right-0 h-24 w-24 rounded-full opacity-0
                    group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at top right, oklch(from var(--primary) l c h / 0.12), transparent 70%)`,
                    }}
                  />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
