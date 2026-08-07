"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Swords, BookOpen, Target, Trophy, ArrowRight, Brain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const activities = [
  {
    type: "solved",
    title: "Two Sum",
    subtitle: "Arrays & Hashing",
    difficulty: "Easy",
    time: "2 hours ago",
    icon: CheckCircle2,
    xp: 50,
  },
  {
    type: "battle",
    title: "Won Battle vs @coder123",
    subtitle: "3 rounds, 2 wins",
    difficulty: null,
    time: "5 hours ago",
    icon: Swords,
    xp: 100,
  },
  {
    type: "aptitude",
    title: "Completed Quantitative Quiz",
    subtitle: "8/10 correct",
    difficulty: null,
    time: "6 hours ago",
    icon: Target,
    xp: 30,
  },
  {
    type: "solved",
    title: "Binary Tree Level Order",
    subtitle: "Trees",
    difficulty: "Medium",
    time: "Yesterday",
    icon: CheckCircle2,
    xp: 75,
  },
  {
    type: "handbook",
    title: "Read: Python Functions",
    subtitle: "Handbook Chapter 3",
    difficulty: null,
    time: "Yesterday",
    icon: BookOpen,
    xp: 20,
  },
  {
    type: "solved",
    title: "LRU Cache",
    subtitle: "Design",
    difficulty: "Hard",
    time: "Yesterday",
    icon: CheckCircle2,
    xp: 150,
  },
  {
    type: "achievement",
    title: "Earned: Speed Demon Badge",
    subtitle: "Solved 5 problems in 1 hour",
    difficulty: null,
    time: "2 days ago",
    icon: Trophy,
    xp: 200,
  },
  {
    type: "battle",
    title: "Lost Battle vs @prodev",
    subtitle: "3 rounds, 1 win",
    difficulty: null,
    time: "2 days ago",
    icon: Swords,
    xp: 25,
  },
];

const difficultyColors = {
  Easy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  Hard: "bg-red-500/10 text-red-500 border-red-500/20",
};

const typeColors = {
  solved: { bg: "bg-emerald-500/10", icon: "text-emerald-500", border: "border-emerald-500/20" },
  battle: { bg: "bg-purple-500/10", icon: "text-purple-500", border: "border-purple-500/20" },
  aptitude: { bg: "bg-blue-500/10", icon: "text-blue-500", border: "border-blue-500/20" },
  handbook: { bg: "bg-cyan-500/10", icon: "text-cyan-500", border: "border-cyan-500/20" },
  achievement: { bg: "bg-amber-500/10", icon: "text-amber-500", border: "border-amber-500/20" },
};

export function RecentActivity() {
  const totalXP = activities.reduce((sum, a) => sum + a.xp, 0);

  return (
    <Card className="border-border/60 bg-card transition-all duration-300
      hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          Recent Activity
        </CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Sparkles className="h-3 w-3 mr-1" />
            +{totalXP} XP this week
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {activities.map((activity, i) => {
            const colors = typeColors[activity.type];
            return (
              <div
                key={i}
                className="group flex items-center gap-4 rounded-xl border border-transparent p-3
                  transition-all duration-300 hover:border-border/60 hover:bg-muted/30 cursor-pointer"
              >
                {/* Timeline dot */}
                <div className="relative flex flex-col items-center">
                  <div className={`rounded-xl p-2.5 transition-all duration-300 ${colors.bg}
                    border ${colors.border} group-hover:scale-110 group-hover:shadow-md`}>
                    <activity.icon className={`h-4 w-4 transition-all duration-300 ${colors.icon}`} />
                  </div>
                  {i < activities.length - 1 && (
                    <div className="w-px h-4 bg-border/40 mt-1" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                    {activity.title}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                    <span className="truncate">{activity.subtitle}</span>
                    <span className="text-border">•</span>
                    <span className="flex items-center gap-1 shrink-0">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activity.difficulty && (
                    <Badge
                      variant="secondary"
                      className={`text-[10px] font-bold border ${difficultyColors[activity.difficulty]}`}
                    >
                      {activity.difficulty}
                    </Badge>
                  )}
                  <span className="text-xs font-bold text-primary min-w-[50px] text-right
                    opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0
                    transition-all duration-300">
                    +{activity.xp} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <Button
          variant="outline"
          className="w-full mt-5 group rounded-xl border-border/60
            hover:border-primary/40 hover:bg-primary/5 bg-transparent
            transition-all duration-300"
          asChild
        >
          <Link to="/profile">
            View Full History
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
