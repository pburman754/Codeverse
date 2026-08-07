import { Link } from "react-router-dom";
import { SignupForm } from "@/components/auth/signup-form";
import { Code2, CheckCircle2, ArrowLeft, Sparkles, Trophy, Code, Zap, Star } from "lucide-react";

const benefits = [
  { icon: Code, text: "Access to 10,000+ DSA problems", color: "text-cyan-400" },
  { icon: Sparkles, text: "AI-powered personalized learning", color: "text-purple-400" },
  { icon: Zap, text: "Real-time coding battles", color: "text-amber-400" },
  { icon: Trophy, text: "Company-specific question banks", color: "text-emerald-400" },
  { icon: Star, text: "Weekly contests & leaderboards", color: "text-rose-400" },
];

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Left Panel — Visual branding */}
      <div className="hidden w-1/2 lg:flex lg:flex-col lg:justify-between relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-purple-600/10" />
        <div className="absolute inset-0 bg-dot opacity-25" />
        <div
          className="absolute top-[15%] right-[15%] h-[450px] w-[450px] rounded-full animate-glow-pulse-lg"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.24 268 / 0.15) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-[15%] left-[10%] h-[350px] w-[350px] rounded-full animate-glow-pulse"
          style={{ background: "radial-gradient(circle, oklch(0.62 0.22 240 / 0.12) 0%, transparent 70%)", filter: "blur(50px)", animationDelay: "2s" }}
        />

        <div className="relative z-10 flex flex-col justify-between h-full p-12">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3 w-fit">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl
              bg-gradient-to-br from-primary via-purple-600 to-blue-600
              shadow-lg shadow-primary/30 transition-all duration-500
              group-hover:scale-110 group-hover:shadow-[0_0_24px_oklch(0.52_0.24_268/0.5)]">
              <Code2 className="h-6 w-6 text-white transition-transform duration-500 group-hover:rotate-12" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight gradient-text">CodeVerse</span>
          </Link>

          {/* Benefits */}
          <div>
            <h2 className="text-3xl font-black mb-3 leading-tight">
              Start your{" "}
              <span className="gradient-text">placement journey</span>{" "}
              today
            </h2>
            <p className="text-muted-foreground mb-10 max-w-md">
              Everything you need to crack interviews at top tech companies, all in one platform.
            </p>

            <ul className="space-y-5">
              {benefits.map(({ icon: Icon, text, color }) => (
                <li key={text} className="group flex items-center gap-4
                  transition-all duration-300 hover:translate-x-2 cursor-default">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                    bg-card/60 backdrop-blur-sm border border-border/40 shadow-sm
                    transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/10">
                    <Icon className={`h-5 w-5 ${color} transition-transform duration-300 group-hover:scale-110`} />
                  </div>
                  <span className="text-sm font-medium text-foreground/90 transition-colors group-hover:text-primary">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-7 w-7 rounded-full border-2 border-background ring-1 ring-border"
                  style={{ background: `oklch(${0.55 + i * 0.05} 0.20 ${200 + i * 35})` }}
                />
              ))}
            </div>
            <span>
              <span className="font-bold text-foreground">50,000+</span> students already joined
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex w-full flex-col justify-center px-4 lg:w-1/2 lg:px-16 relative">
        {/* Subtle glow */}
        <div
          className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full opacity-50 pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.24 268 / 0.06) 0%, transparent 70%)", filter: "blur(40px)" }}
        />

        <div className="mx-auto w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="mb-8 lg:hidden">
            <Link to="/" className="group flex items-center gap-3 w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl
                bg-gradient-to-br from-primary via-purple-600 to-blue-600 shadow-lg shadow-primary/30">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold gradient-text">CodeVerse</span>
            </Link>
          </div>

          {/* Back link */}
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground
            hover:text-primary transition-colors mb-6 group">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back to home
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-black mb-2">Create your account</h1>
            <p className="text-muted-foreground">
              Join thousands of students preparing for placements
            </p>
          </div>

          <SignupForm />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:text-primary/80 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
