import { Link } from "react-router-dom";
import { LoginForm } from "@/components/auth/login-form";
import { Code2, Sparkles, Shield, Zap, Users, ArrowLeft } from "lucide-react";

const testimonials = [
  {
    quote: "CodeVerse helped me crack my dream job at Google. The AI-powered practice made DSA actually fun!",
    author: "Priya Sharma",
    role: "SWE at Google",
    avatar: "PS",
  },
  {
    quote: "The battle arena is addictive — I improved my speed by 3x in just two weeks of daily practice.",
    author: "Rahul Verma",
    role: "SDE-2 at Amazon",
    avatar: "RV",
  },
];

const stats = [
  { icon: Users, value: "50K+", label: "Active Users" },
  { icon: Zap, value: "10K+", label: "Problems" },
  { icon: Shield, value: "99%", label: "Uptime" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Left Panel — Visual branding */}
      <div className="hidden w-1/2 lg:flex lg:flex-col lg:justify-between relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-purple-600/10" />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div
          className="absolute top-[20%] left-[20%] h-[400px] w-[400px] rounded-full animate-glow-pulse-lg"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.24 268 / 0.15) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-[10%] right-[10%] h-[300px] w-[300px] rounded-full animate-glow-pulse"
          style={{ background: "radial-gradient(circle, oklch(0.62 0.22 295 / 0.12) 0%, transparent 70%)", filter: "blur(50px)", animationDelay: "2s" }}
        />

        <div className="relative z-10 flex flex-col justify-between h-full p-12">
          {/* Top — Logo */}
          <Link to="/" className="group flex items-center gap-3 w-fit">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl
              bg-gradient-to-br from-primary via-purple-600 to-blue-600
              shadow-lg shadow-primary/30 transition-all duration-500
              group-hover:scale-110 group-hover:shadow-[0_0_24px_oklch(0.52_0.24_268/0.5)]">
              <Code2 className="h-6 w-6 text-white transition-transform duration-500 group-hover:rotate-12" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight gradient-text">CodeVerse</span>
          </Link>

          {/* Middle — Testimonials */}
          <div className="space-y-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-xl p-6
                  transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-start gap-3 mb-4">
                  <Sparkles className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <blockquote className="text-sm font-medium leading-relaxed text-foreground/90 italic">
                    "{t.quote}"
                  </blockquote>
                </div>
                <div className="flex items-center gap-3 ml-8">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full
                    bg-gradient-to-br from-primary to-purple-600 text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom — Stats */}
          <div className="flex items-center gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{value}</p>
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex w-full flex-col justify-center px-4 lg:w-1/2 lg:px-16 relative">
        {/* Subtle glow */}
        <div
          className="absolute top-1/3 right-1/4 h-[300px] w-[300px] rounded-full opacity-50 pointer-events-none"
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
            <h1 className="text-3xl font-black mb-2">Welcome back</h1>
            <p className="text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>

          <LoginForm />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:text-primary/80 transition-colors">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
