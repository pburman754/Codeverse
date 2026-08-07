import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Terminal, Code, Play, Star, Zap, Shield } from "lucide-react";
import { useEffect, useRef } from "react";

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const isDark = () => document.documentElement.classList.contains("dark");

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = -(Math.random() * 0.6 + 0.2);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = 0;
        this.maxOpacity = Math.random() * 0.5 + 0.15;
        this.life = 0;
        this.maxLife = Math.random() * 200 + 150;
      }
      update() {
        this.life++;
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.life < 30) this.opacity = (this.life / 30) * this.maxOpacity;
        else if (this.life > this.maxLife - 30) this.opacity = ((this.maxLife - this.life) / 30) * this.maxOpacity;
        else this.opacity = this.maxOpacity;
        if (this.life >= this.maxLife) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = isDark() ? "oklch(0.75 0.18 268)" : "oklch(0.55 0.22 268)";
        ctx.shadowBlur = 6;
        ctx.shadowColor = isDark() ? "oklch(0.68 0.22 268)" : "oklch(0.52 0.24 268)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.life = Math.floor(Math.random() * p.maxLife);
      p.y = Math.random() * canvas.height;
      p.opacity = Math.random() * p.maxOpacity;
      particles.push(p);
    }

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

const trustBadges = [
  { icon: Star, label: "4.9★ Rating", sub: "from 12K+ reviews" },
  { icon: Zap, label: "98% Pass Rate", sub: "top tech companies" },
  { icon: Shield, label: "100% Secure", sub: "enterprise-grade" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-28 md:pt-36 md:pb-48">
      {/* ── Background layer ── */}
      <div className="absolute inset-0 -z-10">
        {/* Deep radial base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.52_0.24_268/0.18),transparent)]" />

        {/* Animated glows */}
        <div
          className="absolute top-[5%] left-[8%] h-[700px] w-[700px] rounded-full animate-glow-pulse-lg"
          style={{
            background: "radial-gradient(circle, oklch(0.52 0.24 268 / 0.14) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-[20%] right-[5%] h-[600px] w-[600px] rounded-full animate-glow-pulse"
          style={{
            background: "radial-gradient(circle, oklch(0.62 0.22 295 / 0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
            animationDelay: "1.5s",
          }}
        />
        <div
          className="absolute bottom-[5%] left-[30%] h-[500px] w-[500px] rounded-full animate-glow-pulse-lg"
          style={{
            background: "radial-gradient(circle, oklch(0.62 0.22 240 / 0.10) 0%, transparent 70%)",
            filter: "blur(70px)",
            animationDelay: "3s",
          }}
        />

        {/* Grid */}
        <div className="absolute inset-0 bg-grid opacity-60 dark:opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_80%)]" />

        {/* Particle canvas */}
        <ParticleCanvas />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">

          {/* Pill badge */}
          <div className="mb-10 inline-flex items-center gap-2.5 rounded-full
            border border-primary/25 bg-background/60 backdrop-blur-2xl
            px-5 py-2.5 text-sm font-medium shadow-lg shadow-primary/10
            transition-all duration-500 hover:scale-105 hover:border-primary/40
            hover:bg-primary/8 hover:shadow-primary/20 cursor-pointer group">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-amber-400 group-hover:text-amber-300 transition-colors" />
            <span className="gradient-text font-semibold">CodeVerse 2.0 is Live</span>
            <span className="h-3.5 w-px bg-border/60" />
            <span className="text-muted-foreground text-xs">AI-Powered Placement Prep</span>
          </div>

          {/* Main heading */}
          <h1 className="text-balance text-6xl font-black tracking-tight sm:text-7xl lg:text-[6rem] leading-[1.05] mb-6">
            <span className="dark:text-glow">Master Your</span>
            {" "}
            <br className="hidden md:block" />
            <span className="gradient-text-aurora drop-shadow-sm">
              Engineering Career
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg font-medium text-muted-foreground sm:text-xl leading-relaxed">
            Your complete, ultra-fast toolkit for placement success.{" "}
            <span className="text-foreground/80 font-semibold">AI-powered DSA guides</span>,{" "}
            <span className="text-foreground/80 font-semibold">real-time coding battles</span>, and{" "}
            elite company-specific tactical training.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link to="/signup">
              <Button
                size="lg"
                className="group relative h-14 rounded-full gap-3 overflow-hidden
                  bg-primary text-primary-foreground px-9 text-base font-semibold
                  transition-all duration-500 hover:scale-[1.04]
                  shadow-[0_0_40px_oklch(0.52_0.24_268/0.35)]
                  hover:shadow-[0_0_60px_oklch(0.52_0.24_268/0.55)]
                  dark:shadow-[0_0_40px_oklch(0.68_0.22_268/0.4)]
                  dark:hover:shadow-[0_0_70px_oklch(0.68_0.22_268/0.6)]"
              >
                {/* Inner shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <Play className="h-4 w-4 fill-current" />
                Start Coding Free
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link to="/dashboard">
              <Button
                variant="outline"
                size="lg"
                className="group h-14 rounded-full px-9 text-base font-semibold
                  bg-background/50 backdrop-blur-lg border-border/60
                  hover:bg-primary/6 hover:text-primary hover:border-primary/35
                  transition-all duration-400 hover:scale-[1.04]
                  hover:shadow-[0_0_30px_oklch(from_var(--primary)_l_c_h/0.12)]"
              >
                <Terminal className="mr-2 h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                Explore the Arena
              </Button>
            </Link>
          </div>

          {/* Trust badges row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {trustBadges.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="font-semibold text-foreground/80">{label}</span>
                <span className="text-xs hidden sm:block">{sub}</span>
              </div>
            ))}
          </div>

          {/* Stats glass card */}
          <div className="mt-20 mx-auto max-w-3xl rounded-2xl glass-ultra p-1">
            <div className="rounded-[calc(1rem-2px)] bg-gradient-to-br from-background/80 to-muted/30
              p-8 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0">
              {[
                { value: "50K+", label: "Elite Devs", emoji: "🚀" },
                { value: "10K+", label: "Algorithms", emoji: "🧠" },
                { value: "500+", label: "Hiring Partners", emoji: "🏢" },
                { value: "99%", label: "Accept Rate", emoji: "✅" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="group cursor-pointer flex flex-col items-center justify-center
                    transition-all duration-400 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="text-2xl mb-1 transition-transform duration-300 group-hover:scale-125">
                    {stat.emoji}
                  </div>
                  <div className="text-3xl font-black gradient-text transition-all duration-300">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-muted-foreground
                    transition-colors duration-300 group-hover:text-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Code snippet floating badge */}
          <div className="mt-12 flex justify-center">
            <div className="glass rounded-xl px-5 py-3 text-left font-mono text-xs
              text-muted-foreground border-border/40 shadow-lg animate-float"
              style={{ animationDelay: "1s" }}>
              <span className="text-primary">const</span>
              {" "}
              <span className="text-cyan-400 dark:text-cyan-300">career</span>
              {" = "}
              <span className="text-emerald-400 dark:text-emerald-300">"dream_job"</span>
              <span className="text-muted-foreground/60"> // 🎯 cracked it!</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
