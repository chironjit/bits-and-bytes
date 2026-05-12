import { LearnLayout } from "./LearnLayout";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { useState } from "react";

function LiveEval({ expression, label }: { expression: string; label: string }) {
  let result = "";
  try {
    result = String(Function(`"use strict"; return (${expression})`)());
  } catch {
    result = "error";
  }
  return (
    <div className="flex items-center gap-3 bg-muted/30 rounded-lg px-4 py-3 border border-white/5 my-2">
      <span className="text-muted-foreground text-sm w-36 shrink-0">{label}</span>
      <code className="font-mono text-primary flex-1">{expression}</code>
      <span className="text-muted-foreground mx-2">=</span>
      <code className="font-mono text-accent font-bold">{result}</code>
    </div>
  );
}

function ChainedExpressionPlayground() {
  const [exprA, setExprA] = useState("0b10110100");
  const [exprB, setExprB] = useState("0b11001111");
  const [exprC, setExprC] = useState("0b00001111");

  const safeEval = (expr: string): number => {
    try {
      return Function(`"use strict"; return (${expr})`)() as number;
    } catch {
      return NaN;
    }
  };

  const a = safeEval(exprA);
  const b = safeEval(exprB);
  const c = safeEval(exprC);

  const toBin8 = (n: number) =>
    isNaN(n) ? "????????" : (n >>> 0).toString(2).padStart(8, "0");

  return (
    <div className="bg-muted/30 rounded-xl p-6 border border-white/10 my-8">
      <p className="text-sm text-muted-foreground mb-4 font-mono">Interactive Chain: (A &amp; B) | C</p>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {([["A", exprA, setExprA], ["B", exprB, setExprB], ["C", exprC, setExprC]] as const).map(
          ([label, val, setter]) => (
            <div key={label}>
              <label className="text-xs text-muted-foreground block mb-1 font-mono">{label}</label>
              <input
                className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 font-mono text-sm text-primary focus:outline-none focus:border-primary/50"
                value={val}
                onChange={(e) => setter(e.target.value)}
              />
              <div className="mt-1 font-mono text-xs text-muted-foreground tracking-widest">
                {toBin8(safeEval(val))}
              </div>
            </div>
          )
        )}
      </div>
      <div className="space-y-2 font-mono text-sm">
        <div className="flex gap-3 items-center">
          <span className="text-muted-foreground w-20">A &amp; B</span>
          <span className="tracking-widest text-primary">{toBin8(a & b)}</span>
          <span className="text-muted-foreground ml-auto">= {(a & b) >>> 0}</span>
        </div>
        <div className="flex gap-3 items-center border-t border-white/10 pt-2">
          <span className="text-muted-foreground w-20">(A&amp;B) | C</span>
          <span className="tracking-widest text-accent font-bold">{toBin8((a & b) | c)}</span>
          <span className="text-muted-foreground ml-auto">= {((a & b) | c) >>> 0}</span>
        </div>
      </div>
    </div>
  );
}

export default function ChainingLesson() {
  return (
    <LearnLayout title="Chaining Operations" subtitle="Combining bitwise operators into powerful expressions">
      <p>
        A single bitwise operation is useful on its own, but the real power comes from{" "}
        <strong>chaining</strong> — combining multiple operators in one expression to accomplish
        sophisticated bit manipulation in a single line of code.
      </p>

      <h3>Operator Precedence</h3>
      <p>
        Just like arithmetic has BODMAS/PEMDAS rules, bitwise operators have a precedence order.
        Forgetting this is a very common source of bugs.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Precedence</th>
              <th className="p-3">Operators</th>
              <th className="p-3">Direction</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["1 (highest)", "~ (NOT)", "Right to left"],
              ["2", "<< >> >>> (shifts)", "Left to right"],
              ["3", "& (AND)", "Left to right"],
              ["4", "^ (XOR)", "Left to right"],
              ["5 (lowest)", "| (OR)", "Left to right"],
            ].map(([prec, ops, dir]) => (
              <tr key={prec} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3 text-muted-foreground">{prec}</td>
                <td className="p-3 font-mono text-accent">{ops}</td>
                <td className="p-3 text-muted-foreground">{dir}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>The Classic Precedence Trap</h3>
      <CodeBlock langs={{
        js: `// You want: (a | b) & mask
// You write:
let result = a | b & mask;    // WRONG — & binds tighter than |
// This actually computes: a | (b & mask)

// Always parenthesize when mixing operators:
let result = (a | b) & mask;  // CORRECT ✓`,

        py: `# Python has the same precedence rules
# You want: (a | b) & mask
# You write:
result = a | b & mask    # WRONG — & binds tighter than |
# This actually computes: a | (b & mask)

# Always parenthesize:
result = (a | b) & mask  # CORRECT ✓`,

        go: `// Go has the same precedence rules
// result = a | b & mask   // WRONG — & binds tighter than |
// This actually computes:  a | (b & mask)

// Always parenthesize:
result := (a | b) & mask  // CORRECT ✓`,

        rust: `// Rust has the same precedence rules
// let result = a | b & mask;   // WRONG — & binds tighter
// This actually computes: a | (b & mask)

// Always parenthesize:
let result = (a | b) & mask;  // CORRECT ✓`,
      }} />

      <h3>Extract a Bit Range</h3>
      <p>Pull out bits 3–5 from a byte. Shift right to align them, then AND with a mask to isolate:</p>
      <CodeBlock langs={{
        js: `const byte  = 0b10110100; // 180
const shift = 3;
const mask  = 0b111;      // 3-bit mask = 7

const bits = (byte >> shift) & mask;
//   byte >> 3   = 0b00010110 (22)
//   0b00010110
// & 0b00000111
// ─────────────
//   0b00000110  = 6  ← extracted value`,

        py: `byte  = 0b10110100  # 180
shift = 3
mask  = 0b111  # 7

bits = (byte >> shift) & mask
# (0b10110100 >> 3) = 0b00010110 = 22
# 22 & 7 = 6`,

        go: `byte_  := 0b10110100 // 180
shift  := 3
mask   := 0b111      // 7

bits := (byte_ >> shift) & mask
// (0b10110100 >> 3) = 22
// 22 & 7 = 6`,

        rust: `let byte: u8  = 0b10110100; // 180
let shift     = 3;
let mask: u8  = 0b111;      // 7

let bits = (byte >> shift) & mask;
// (0b10110100 >> 3) = 22
// 22 & 7 = 6`,
      }} />

      <h3>Set Bits in a Range</h3>
      <CodeBlock langs={{
        js: `// Set bits [5:3] to value 0b101 (5)
const byte  = 0b10000000;
const value = 0b101;
const shift = 3;
const mask  = 0b111 << shift; // 0b00111000

// Step 1: clear the target bits
const cleared = byte & ~mask;

// Step 2: position new value and OR it in
const result  = cleared | (value << shift); // 0b10101000`,

        py: `# Set bits [5:3] to value 0b101 (5)
byte  = 0b10000000
value = 0b101
shift = 3
mask  = 0b111 << shift  # 0b00111000

cleared = byte  & ~mask
result  = cleared | (value << shift)  # 0b10101000`,

        go: `byte_  := 0b10000000
value  := 0b101
shift  := 3
mask   := 0b111 << shift  // 0b00111000

cleared := byte_  &^ mask              // Go: &^ is AND NOT
result  := cleared | (value << shift)  // 0b10101000`,

        rust: `let byte: u8  = 0b10000000;
let value: u8 = 0b101;
let shift     = 3u8;
let mask: u8  = 0b111 << shift;  // 0b00111000

let cleared = byte  & !mask;
let result  = cleared | (value << shift); // 0b10101000`,
      }} />

      <h3>Swap Two Nibbles in a Byte</h3>
      <CodeBlock langs={{
        js: `const byte    = 0b10110100;  // upper nibble: 1011, lower: 0100
const swapped = ((byte & 0x0F) << 4) | ((byte & 0xF0) >> 4);
//               take lower nibble    take upper nibble
// Result: 0b01001011 (75) — nibbles swapped`,

        py: `byte    = 0b10110100
swapped = ((byte & 0x0F) << 4) | ((byte & 0xF0) >> 4)
# 0b01001011 = 75`,

        go: `byte_   := uint8(0b10110100)
swapped := ((byte_ & 0x0F) << 4) | ((byte_ & 0xF0) >> 4)
// 0b01001011 = 75`,

        rust: `let byte: u8  = 0b10110100;
let swapped   = ((byte & 0x0F) << 4) | ((byte & 0xF0) >> 4);
// 0b01001011 = 75`,
      }} />

      <h3>Interactive Chain Playground</h3>
      <p>Edit the three values to see how a chained expression evaluates step by step:</p>
      <ChainedExpressionPlayground />

      <h3>Live Precedence Examples</h3>
      <LiveEval expression="1 | 2 & 3"     label="1 | 2 & 3" />
      <LiveEval expression="(1 | 2) & 3"   label="(1 | 2) & 3" />
      <LiveEval expression="5 ^ 3 & 6"     label="5 ^ 3 & 6" />
      <LiveEval expression="~5 & 0xFF"     label="~5 & 0xFF" />
      <LiveEval expression="1 << 3 | 0b11" label="1 << 3 | 0b11" />

      <h3>Pack RGBA into a 32-bit Integer</h3>
      <CodeBlock langs={{
        js: `const r = 255, g = 128, b = 64, a = 255;

// Pack
const packed = (a << 24) | (r << 16) | (g << 8) | b;

// Unpack (>>> for unsigned right shift in JS)
const unpackA = (packed >>> 24) & 0xFF;
const unpackR = (packed >>> 16) & 0xFF;
const unpackG = (packed >>>  8) & 0xFF;
const unpackB = (packed >>>  0) & 0xFF;`,

        py: `r, g, b, a = 255, 128, 64, 255

# Pack
packed = (a << 24) | (r << 16) | (g << 8) | b

# Unpack (Python ints are unbounded — no sign issues)
unpack_a = (packed >> 24) & 0xFF
unpack_r = (packed >> 16) & 0xFF
unpack_g = (packed >>  8) & 0xFF
unpack_b = (packed >>  0) & 0xFF`,

        go: `r, g, b, a := uint32(255), uint32(128), uint32(64), uint32(255)

// Pack
packed := (a << 24) | (r << 16) | (g << 8) | b

// Unpack
unpackA := (packed >> 24) & 0xFF
unpackR := (packed >> 16) & 0xFF
unpackG := (packed >>  8) & 0xFF
unpackB := (packed >>  0) & 0xFF`,

        rust: `let (r, g, b, a): (u32, u32, u32, u32) = (255, 128, 64, 255);

// Pack
let packed = (a << 24) | (r << 16) | (g << 8) | b;

// Unpack
let unpack_a = (packed >> 24) & 0xFF;
let unpack_r = (packed >> 16) & 0xFF;
let unpack_g = (packed >>  8) & 0xFF;
let unpack_b = (packed >>  0) & 0xFF;`,
      }} />

      <h3>Best Practices for Chaining</h3>
      <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
        <li><strong className="text-foreground">Always parenthesize mixed operators.</strong> Never rely on memorized precedence in production code.</li>
        <li><strong className="text-foreground">Break complex expressions into named steps.</strong> <code>const masked = value &amp; mask; const shifted = masked &gt;&gt; n;</code> is far more readable.</li>
        <li><strong className="text-foreground">Use named constants for masks.</strong> <code>const COLOR_MASK = 0xFF;</code> communicates intent.</li>
        <li><strong className="text-foreground">JS note: use <code>&gt;&gt;&gt;</code> (unsigned right shift)</strong> when dealing with large numbers to avoid sign-extension surprises.</li>
        <li><strong className="text-foreground">Go note: use <code>&amp;^</code></strong> (AND NOT) instead of <code>&amp; ~</code> — Go has a dedicated bit-clear operator.</li>
        <li><strong className="text-foreground">Rust note: use <code>!</code></strong> (bitwise NOT) instead of <code>~</code>.</li>
      </ul>
    </LearnLayout>
  );
}
