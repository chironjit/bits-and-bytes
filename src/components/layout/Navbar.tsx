import { Link, useLocation } from "wouter";
import { Terminal, BookOpen, Target, Menu, X, Binary, Hexagon, Octagon, Hash, Layers, Cpu, Network, TerminalSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const SECTIONS = [
  {
    title: "Number Systems",
    items: [
      { name: "Binary", path: "/learn/binary", icon: Binary },
      { name: "Hexadecimal", path: "/learn/hex", icon: Hexagon },
      { name: "Octal", path: "/learn/octal", icon: Octagon },
      { name: "Decimal", path: "/learn/decimal", icon: Hash },
      { name: "Other Bases", path: "/learn/other", icon: Layers },
    ],
  },
  {
    title: "Bitwise Operations",
    items: [
      { name: "Operators", path: "/learn/operators", icon: Cpu },
      { name: "Chaining", path: "/learn/chaining", icon: Network },
      { name: "Masking", path: "/learn/masking", icon: TerminalSquare },
      { name: "Practical Uses", path: "/learn/practical", icon: Sparkles },
    ],
  },
];

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const isLearn = location.startsWith("/learn") || location === "/";
  const isQuiz = location.startsWith("/quiz");

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-l-0 border-r-0 border-t-0 rounded-none px-4 md:px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-105">
          <Terminal className="text-primary w-5 h-5" />
        </div>
        <span className="font-display font-bold text-xl md:text-2xl tracking-wider text-glow">Bits &amp; Bytes</span>
      </Link>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex gap-2 bg-background/50 p-1 rounded-full border border-white/5">
          <Link
            href="/learn/binary"
            className={cn(
              "px-5 py-2 rounded-full font-medium transition-all flex items-center gap-2 text-sm",
              isLearn ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            <BookOpen className="w-4 h-4" />
            <span>Learn</span>
          </Link>
          <Link
            href="/quiz"
            className={cn(
              "px-5 py-2 rounded-full font-medium transition-all flex items-center gap-2 text-sm",
              isQuiz ? "bg-accent/20 text-accent" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            <Target className="w-4 h-4" />
            <span>Quiz</span>
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all ml-1">
              {open ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0 border-r border-white/10 bg-background">
            <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Terminal className="text-primary w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg tracking-wider text-glow">Bits &amp; Bytes</span>
            </div>

            <div className="px-4 pt-4 pb-2 flex gap-2">
              <Link
                href="/learn/binary"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all",
                  isLearn ? "bg-primary/20 text-primary border border-primary/20" : "text-muted-foreground bg-white/5 hover:text-foreground"
                )}
              >
                <BookOpen className="w-4 h-4" /> Learn
              </Link>
              <Link
                href="/quiz"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all",
                  isQuiz ? "bg-accent/20 text-accent border border-accent/20" : "text-muted-foreground bg-white/5 hover:text-foreground"
                )}
              >
                <Target className="w-4 h-4" /> Quiz
              </Link>
            </div>

            <div className="px-4 py-4 space-y-6 overflow-y-auto">
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <h4 className="font-display font-semibold text-muted-foreground text-xs uppercase tracking-wider mb-3 px-2">
                    {section.title}
                  </h4>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const isActive = location === item.path;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium text-sm",
                            isActive
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-foreground hover:bg-white/5 hover:text-primary"
                          )}
                        >
                          <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
