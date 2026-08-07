import { Link } from "react-router-dom";
import { Code2, Github, Twitter, Linkedin, Youtube, ArrowUpRight, Heart } from "lucide-react";

const navLinks = {
  Platform: [
    { label: "DSA Practice", href: "/dsa" },
    { label: "Aptitude", href: "/aptitude" },
    { label: "Battle Arena", href: "/battle" },
    { label: "Projects", href: "/projects" },
    { label: "System Design", href: "/system-design" },
  ],
  Resources: [
    { label: "Language Handbooks", href: "/handbook" },
    { label: "Company Questions", href: "/companies" },
    { label: "Leaderboard", href: "/leaderboard" },
    { label: "Contests", href: "/contest" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/50">
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom center, oklch(0.52 0.24 268 / 0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-10 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top — Brand + Nav */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5 mb-14">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link to="/" className="group flex items-center gap-3 w-fit mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl
                bg-gradient-to-br from-primary via-purple-600 to-blue-600
                shadow-lg shadow-primary/30
                transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_24px_oklch(0.52_0.24_268/0.5)] group-hover:rotate-6">
                <Code2 className="h-6 w-6 text-white transition-transform duration-500 group-hover:rotate-12" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight gradient-text">
                CodeVerse
              </span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-7">
              Your complete AI-powered placement preparation platform. From DSA to system design, we've got you covered.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/60
                    bg-card transition-all duration-300
                    hover:border-primary/40 hover:bg-primary/8 hover:text-primary hover:scale-110
                    hover:shadow-[0_0_16px_oklch(from_var(--primary)_l_c_h/0.25)]
                    text-muted-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav cols */}
          {Object.entries(navLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground/70">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      to={href}
                      className="group flex items-center gap-1.5 text-sm text-muted-foreground
                        transition-all duration-200 hover:text-primary"
                    >
                      <span className="link-underline">{label}</span>
                      {href === "#" && (
                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div className="mb-12 rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-sm">Stay in the loop</p>
            <p className="text-xs text-muted-foreground mt-0.5">Get weekly DSA tips, contest alerts & placement news.</p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-52 h-9 rounded-lg px-3 text-sm border border-border/60
                bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/40
                placeholder:text-muted-foreground/50 transition-all"
            />
            <button className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold
              transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_oklch(from_var(--primary)_l_c_h/0.4)]
              whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4
          border-t border-border/40 pt-8 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-foreground/70">CodeVerse</span>. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with{" "}
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" />{" "}
            for developers worldwide
          </p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link to="#" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
