import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Hash, Hexagon, Octagon, Binary, Cpu, Network, Layers, TerminalSquare, Sparkles } from "lucide-react";

const SECTIONS = [
  {
    title: "Number Systems",
    items: [
      { name: "Binary", path: "/learn/binary", icon: Binary },
      { name: "Hexadecimal", path: "/learn/hex", icon: Hexagon },
      { name: "Octal", path: "/learn/octal", icon: Octagon },
      { name: "Decimal", path: "/learn/decimal", icon: Hash },
      { name: "Other Bases", path: "/learn/other", icon: Layers },
    ]
  },
  {
    title: "Bitwise Operations",
    items: [
      { name: "Operators", path: "/learn/operators", icon: Cpu },
      { name: "Chaining", path: "/learn/chaining", icon: Network },
      { name: "Masking", path: "/learn/masking", icon: TerminalSquare },
      { name: "Practical Uses", path: "/learn/practical", icon: Sparkles },
    ]
  }
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-72 h-[calc(100vh-80px)] sticky top-[80px] overflow-y-auto glass-panel border-l-0 rounded-none p-6 hidden lg:block">
      <div className="space-y-8">
        {SECTIONS.map((section, i) => (
          <div key={i}>
            <h4 className="font-display font-semibold text-muted-foreground text-sm uppercase tracking-wider mb-4 px-2">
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
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium text-sm",
                      isActive 
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]" 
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
    </aside>
  );
}
