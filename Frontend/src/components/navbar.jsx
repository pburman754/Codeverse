"use client";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Code2, Menu, X, Zap, Trophy, BookOpen, Swords, Brain, Library, Network,
  ChevronDown, User, LogOut, Settings, Sparkles, ArrowRight
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navGroups = [
    {
      label: "Learn",
      items: [
        { href: "/dsa", label: "DSA", icon: Brain, desc: "Algorithms & Data Structures" },
        { href: "/system-design", label: "System Design", icon: Network, desc: "HLD & LLD concepts" },
        { href: "/handbook", label: "Handbook", icon: Library, desc: "Language guides" },
      ]
    },
    {
      label: "Practice",
      items: [
        { href: "/battle", label: "Battle Arena", icon: Swords, desc: "Real-time coding duels" },
        { href: "/contest", label: "Contests", icon: Trophy, desc: "Weekly competitions" },
        { href: "/aptitude", label: "Aptitude", icon: BookOpen, desc: "Quant & logical reasoning" },
      ]
    }
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/40 bg-background/80 backdrop-blur-2xl shadow-[0_4px_30px_oklch(0_0_0/0.06)] dark:shadow-[0_4px_30px_oklch(0_0_0/0.15)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl
              bg-gradient-to-br from-primary via-purple-600 to-blue-600
              shadow-lg shadow-primary/25
              transition-all duration-500 group-hover:scale-110
              group-hover:shadow-[0_0_24px_oklch(0.52_0.24_268/0.5)]
              group-hover:rotate-6">
              <Code2 className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-12" />
              {/* Tiny sparkle */}
              <Sparkles className="absolute -top-1.5 -right-1.5 h-3 w-3 text-amber-400 opacity-0
                group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12" />
            </div>
            <span className="text-xl font-extrabold tracking-tight
              bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70
              transition-all duration-500 group-hover:from-primary group-hover:to-purple-500">
              CodeVerse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex ml-6">
            <Link
              to="/dashboard"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 flex items-center gap-2",
                isActive("/dashboard")
                  ? "text-primary bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <Zap className="h-3.5 w-3.5" />
              Dashboard
            </Link>

            {navGroups.map((group) => (
              <DropdownMenu key={group.label}>
                <DropdownMenuTrigger
                  className="rounded-lg px-3 py-2 flex items-center gap-1.5 text-sm font-medium
                    text-muted-foreground transition-all duration-200
                    hover:text-foreground hover:bg-muted/50
                    outline-none data-[state=open]:text-primary data-[state=open]:bg-primary/8"
                >
                  {group.label}
                  <ChevronDown className="h-3 w-3 transition-transform duration-300 data-[state=open]:rotate-180" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="center"
                  sideOffset={8}
                  className="w-56 p-2 rounded-xl border-border/60 bg-popover/95 backdrop-blur-xl shadow-xl"
                >
                  {group.items.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        to={item.href}
                        className={cn(
                          "flex items-center gap-3 cursor-pointer rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                          isActive(item.href)
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        <div className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isActive(item.href) ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                        )}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{item.label}</p>
                          <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}

            <Link
              to="/leaderboard"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 flex items-center gap-2",
                isActive("/leaderboard")
                  ? "text-primary bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <Trophy className="h-3.5 w-3.5" />
              Leaderboard
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ModeToggle />

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-2 ring-border hover:ring-primary/40 transition-all">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} alt={user.username} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                        {user.username?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {/* Online indicator */}
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full
                      bg-emerald-500 border-2 border-background" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-60 p-2 rounded-xl border-border/60 bg-popover/95 backdrop-blur-xl shadow-xl"
                  align="end"
                  forceMount
                  sideOffset={8}
                >
                  <div className="p-3 mb-1 rounded-lg bg-muted/40">
                    <p className="text-sm font-semibold">{user.fullName || user.username}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator className="my-1" />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer rounded-lg px-3 py-2 flex items-center gap-2.5">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg px-3 py-2 flex items-center gap-2.5 cursor-pointer">
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="my-1" />
                  <DropdownMenuItem
                    className="rounded-lg px-3 py-2 flex items-center gap-2.5 cursor-pointer
                      text-destructive focus:text-destructive hover:bg-destructive/8"
                    onClick={logout}
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-lg text-muted-foreground hover:text-foreground
                      hover:bg-muted/50 transition-all duration-300 font-medium"
                  >
                    Log in
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button
                    size="sm"
                    className="group rounded-lg bg-primary hover:bg-primary/90
                      text-primary-foreground font-semibold
                      shadow-md shadow-primary/20
                      transition-all duration-300 hover:scale-105
                      hover:shadow-[0_0_20px_oklch(from_var(--primary)_l_c_h/0.4)]"
                  >
                    Sign up free
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ModeToggle />
            <button
              className="rounded-xl p-2.5 text-muted-foreground transition-all duration-300
                hover:bg-primary/10 hover:text-primary active:scale-95"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen
                ? <X className="h-5 w-5" />
                : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation — slide-down with staggered items */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-500 ease-out",
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-2xl">
          <div className="space-y-1.5 px-4 py-5">
            <Link
              to="/dashboard"
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                isActive("/dashboard") ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              <Zap className="h-4 w-4" />
              Dashboard
            </Link>

            {navGroups.map((group) => (
              <div key={group.label} className="pt-2">
                <p className="px-4 pb-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-[0.15em]">
                  {group.label}
                </p>
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all",
                      isActive(item.href) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg",
                      isActive(item.href) ? "bg-primary/15 text-primary" : "bg-muted"
                    )}>
                      <item.icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}

            <Link
              to="/leaderboard"
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                isActive("/leaderboard") ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              <Trophy className="h-4 w-4" />
              Leaderboard
            </Link>

            <div className="pt-4 mt-2 border-t border-border/40 space-y-2">
              {user ? (
                <Button
                  variant="outline"
                  className="w-full justify-center rounded-xl h-11 border-destructive/30
                    text-destructive hover:bg-destructive/10"
                  onClick={() => { logout(); setIsOpen(false); }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Button>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline" className="w-full justify-center rounded-xl h-11">
                      Log in
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button className="w-full justify-center rounded-xl h-11
                      bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                      Sign up free
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
