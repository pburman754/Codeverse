import { StatsCards } from "@/components/dashboard/stats-cards";
import { StreakCalendar } from "@/components/dashboard/streak-calendar";
import { BadgesSection } from "@/components/dashboard/badges-section";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { ProgressSection } from "@/components/dashboard/progress-section";
import { DailyGoals } from "@/components/dashboard/daily-goals";
import { UpcomingContests } from "@/components/dashboard/upcoming-contests";
import { RecommendedProblems } from "@/components/dashboard/recommended-problems";
import { SkillRadar } from "@/components/dashboard/skill-radar";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/config";
import { Flame, Target, Calendar, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const { user, token } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/stats/dashboard`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDashboardData(response.data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    if (token) fetchStats();
  }, [token]);

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background relative">
      {/* Page-level ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top center, oklch(0.52 0.24 268 / 0.1) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative z-10 p-6 lg:p-8 container mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-primary mb-1 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </p>
              <h1 className="text-3xl font-black tracking-tight">
                {greeting},{" "}
                <span className="gradient-text">{user?.fullName || user?.username || "Coder"}</span>! 👋
              </h1>
              <p className="text-muted-foreground mt-1">
                Ready to continue your placement prep journey?
              </p>
            </div>

            <div className="flex gap-3 shrink-0">
              <div className="group rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm
                px-5 py-3 transition-all duration-300 hover:border-primary/30 hover:shadow-md
                hover:shadow-primary/8 cursor-pointer">
                <div className="flex items-center gap-2 mb-0.5">
                  <Target className="h-3.5 w-3.5 text-primary" />
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Today's Goal</p>
                </div>
                <p className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {dashboardData?.totalSolved || 0}/5
                  <span className="text-sm font-normal text-muted-foreground ml-1">Problems</span>
                </p>
              </div>

              <div className="group rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm
                px-5 py-3 transition-all duration-300 hover:border-orange-500/30 hover:shadow-md
                hover:shadow-orange-500/8 cursor-pointer">
                <div className="flex items-center gap-2 mb-0.5">
                  <Flame className="h-3.5 w-3.5 text-orange-500" />
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Streak</p>
                </div>
                <p className="text-xl font-bold text-foreground group-hover:text-orange-500 transition-colors">
                  {dashboardData?.streak || 0}
                  <span className="text-sm font-normal text-muted-foreground ml-1">Days 🔥</span>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Stats Cards */}
        <ScrollReveal delay={100}>
          <StatsCards stats={dashboardData} />
        </ScrollReveal>

        {/* Row 1: Goals, Contests, Recommended */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <ScrollReveal delay={200} className="h-full">
            <DailyGoals />
          </ScrollReveal>
          <ScrollReveal delay={300} className="h-full">
            <UpcomingContests />
          </ScrollReveal>
          <ScrollReveal delay={400} className="h-full">
            <RecommendedProblems />
          </ScrollReveal>
        </div>

        {/* Row 2: Calendar, Badges */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ScrollReveal delay={500} className="h-full">
            <StreakCalendar stats={dashboardData} />
          </ScrollReveal>
          <ScrollReveal delay={600} className="h-full">
            <BadgesSection />
          </ScrollReveal>
        </div>

        {/* Row 3: Skill Radar, Progress */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ScrollReveal delay={700} className="h-full">
            <SkillRadar stats={dashboardData} />
          </ScrollReveal>
          <ScrollReveal delay={800} className="h-full">
            <ProgressSection />
          </ScrollReveal>
        </div>

        {/* Row 4: Recent Activity */}
        <div className="mt-8">
          <ScrollReveal delay={900}>
            <RecentActivity />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
