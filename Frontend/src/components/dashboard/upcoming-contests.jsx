"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, Trophy, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const contests = [
  {
    id: 1,
    title: "Weekly DSA Challenge #47",
    type: "DSA",
    date: "Today",
    time: "7:00 PM",
    participants: 234,
    prize: "500 XP",
    status: "live",
    gradient: "from-red-500/8 to-orange-500/5",
    borderColor: "border-red-500/30",
  },
  {
    id: 2,
    title: "TCS Mock Aptitude Test",
    type: "Aptitude",
    date: "Tomorrow",
    time: "10:00 AM",
    participants: 1289,
    prize: "Certificate",
    status: "upcoming",
    gradient: "from-green-500/8 to-emerald-500/5",
    borderColor: "border-green-500/20",
  },
  {
    id: 3,
    title: "Battle Arena Tournament",
    type: "Battle",
    date: "Dec 8",
    time: "6:00 PM",
    participants: 512,
    prize: "1000 XP + Badge",
    status: "upcoming",
    gradient: "from-purple-500/8 to-violet-500/5",
    borderColor: "border-purple-500/20",
  },
];

export function UpcomingContests() {
  return (
    <Card className="border-border/60 bg-card transition-all duration-300
      hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
              <Trophy className="h-4 w-4 text-amber-500" />
            </div>
            Upcoming Contests
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
            3 active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {contests.map((contest) => (
            <div
              key={contest.id}
              className={`group relative overflow-hidden rounded-xl border p-4 cursor-pointer
                transition-all duration-300 hover:-translate-y-0.5
                bg-gradient-to-r ${contest.gradient}
                ${contest.status === "live" ? "border-red-500/30 hover:border-red-500/50" : "border-border/60 hover:border-primary/30"}
                hover:shadow-md`}
            >
              {/* Live pulse indicator */}
              {contest.status === "live" && (
                <div className="absolute top-3 right-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-2.5">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1">
                    {contest.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Badge
                      variant="secondary"
                      className={`text-[10px] font-bold ${
                        contest.type === "DSA"
                          ? "bg-blue-500/10 text-blue-500"
                          : contest.type === "Aptitude"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-purple-500/10 text-purple-500"
                      }`}
                    >
                      {contest.type}
                    </Badge>
                    {contest.status === "live" && (
                      <Badge className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0
                        animate-pulse shadow-sm shadow-red-500/30">
                        ● LIVE
                      </Badge>
                    )}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/50
                  transition-all group-hover:text-primary group-hover:translate-x-1 mt-1" />
              </div>

              <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {contest.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {contest.time}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {contest.participants.toLocaleString()}
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Zap className="h-3 w-3" />
                {contest.prize}
              </div>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-full mt-4 group rounded-xl border-border/60
            hover:border-primary/40 hover:bg-primary/5 bg-transparent
            transition-all duration-300"
          asChild
        >
          <Link to="/contest">
            View All Contests
            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
