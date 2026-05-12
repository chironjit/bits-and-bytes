import { Link } from "wouter";
import { LearnLayout } from "./learn/LearnLayout";
import {
  Binary, Hexagon, Octagon, Hash, Layers,
  Cpu, Network, TerminalSquare, Sparkles, ArrowRight
} from "lucide-react";

const TOPICS = [
  {
    section: "Number Systems",
    items: [
      { name: "Binary", path: "/learn/binary", icon: Binary, desc: "Base-2 — the language of transistors" },
      { name: "Hexadecimal", path: "/learn/hex", icon: Hexagon, desc: "Base-16 — compact notation for bytes" },
      { name: "Octal", path: "/learn/octal", icon: Octagon, desc: "Base-8 — Unix file permissions" },
      { name: "Decimal", path: "/learn/decimal", icon: Hash, desc: "Base-10 — human-native counting" },
      { name: "Other Bases", path: "/learn/other", icon: Layers, desc: "Base64, Base32, URL encoding and more" },
    ],
  },
  {
    section: "Bitwise Operations",
    items: [
      { name: "Operators", path: "/learn/operators", icon: Cpu, desc: "AND, OR, XOR, NOT, and shifts" },
      { name: "Chaining", path: "/learn/chaining", icon: Network, desc: "Combining operators and precedence rules" },
      { name: "Masking", path: "/learn/masking", icon: TerminalSquare, desc: "Isolating and manipulating bit ranges" },
      { name: "Practical Uses", path: "/learn/practical", icon: Sparkles, desc: "Real-world patterns and tricks" },
    ],
  },
];

export default function Landing() {
  return (
    <LearnLayout title="Bits & Bytes" subtitle="An interactive guide to number systems and bitwise operations">
      <p>
        Pick a topic from the sidebar or jump straight in below. Each lesson includes interactive
        examples and live code in JavaScript, Python, Go, and Rust. When you're ready to test
        yourself, hit <strong>Quiz</strong> in the top nav.
      </p>

      {TOPICS.map((group) => (
        <div key={group.section} className="not-prose mt-10">
          <h3 className="font-display font-semibold text-primary text-xs uppercase tracking-widest mb-4">
            {group.section}
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="group flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-primary/5 hover:border-primary/20 transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all mt-0.5">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5 leading-snug">
                      {item.desc}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      <div className="not-prose mt-10 flex flex-wrap gap-3">
        <Link
          href="/learn/binary"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-medium hover:bg-primary/20 transition-all text-sm"
        >
          Start from the beginning <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/quiz"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-medium hover:bg-accent/20 transition-all text-sm"
        >
          Jump straight to Quiz <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </LearnLayout>
  );
}
