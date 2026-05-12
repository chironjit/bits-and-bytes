import { LearnLayout } from "./LearnLayout";
import { CodeBlock } from "@/components/ui/CodeBlock";

function BitCell({ value, highlight, color }: { value: string; highlight?: boolean; color?: string }) {
  const colorClass = color || (highlight ? "text-accent font-bold" : "text-muted-foreground");
  return (
    <td className={`p-2 text-center font-mono text-sm ${colorClass} ${highlight ? "bg-accent/10" : ""}`}>
      {value}
    </td>
  );
}

export default function PracticalUsesLesson() {
  return (
    <LearnLayout title="Practical Uses & Masking" subtitle="When to actually write bitwise code">
      <p>
        Bitwise operations aren't just for low-level system programming. They are incredibly useful
        for storing states efficiently, fast mathematical operations, and parsing binary data (like
        images or network packets).
      </p>

      <h3>1. Bit Masking (Flags)</h3>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="text-primary font-bold mb-3 text-lg">Think of it like a stencil</p>
        <p className="mb-4">
          Imagine you have a row of 8 light switches on a wall. Some are ON, some are OFF.
          Now imagine placing a <strong>stencil</strong> (a card with holes cut in it) over the
          switches. The holes in the stencil decide which switches you can see or reach through.
          That stencil is your <em>mask</em>.
        </p>
        <p>
          Different operations let you use the mask in different ways: <strong>read</strong> which
          switches are on, <strong>force</strong> switches on, or <strong>force</strong> switches off.
        </p>
      </div>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left">Row</th>
              <th className="p-2">7</th><th className="p-2">6</th><th className="p-2">5</th><th className="p-2">4</th>
              <th className="p-2">3</th><th className="p-2">2</th><th className="p-2">1</th><th className="p-2">0</th>
              <th className="p-2 text-left pl-4">Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-accent font-bold">Value</td>
              <BitCell value="1" highlight /><BitCell value="0" /><BitCell value="1" highlight /><BitCell value="1" highlight />
              <BitCell value="0" /><BitCell value="1" highlight /><BitCell value="0" /><BitCell value="1" highlight />
              <td className="p-2 text-left pl-4 text-muted-foreground">The switches on the wall</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left text-primary font-bold">Mask</td>
              <BitCell value="0" /><BitCell value="0" /><BitCell value="0" /><BitCell value="0" />
              <BitCell value="1" highlight color="text-primary font-bold" /><BitCell value="1" highlight color="text-primary font-bold" /><BitCell value="1" highlight color="text-primary font-bold" /><BitCell value="1" highlight color="text-primary font-bold" />
              <td className="p-2 text-left pl-4 text-muted-foreground">The stencil (holes = 1)</td>
            </tr>
            <tr className="border-b border-white/10 bg-accent/5">
              <td className="p-2 text-left font-bold" style={{ color: "#4ade80" }}>AND (read-through)</td>
              <BitCell value="0" /><BitCell value="0" /><BitCell value="0" /><BitCell value="0" />
              <BitCell value="0" /><BitCell value="1" highlight /><BitCell value="0" /><BitCell value="1" highlight />
              <td className="p-2 text-left pl-4 text-muted-foreground">See only the switches behind holes</td>
            </tr>
            <tr className="border-b border-white/10 bg-primary/5">
              <td className="p-2 text-left font-bold" style={{ color: "#60a5fa" }}>OR (set-through)</td>
              <BitCell value="1" highlight /><BitCell value="0" /><BitCell value="1" highlight /><BitCell value="1" highlight />
              <BitCell value="1" highlight color="text-primary font-bold" /><BitCell value="1" highlight /><BitCell value="1" highlight color="text-primary font-bold" /><BitCell value="1" highlight />
              <td className="p-2 text-left pl-4 text-muted-foreground">Force ON every switch behind a hole</td>
            </tr>
            <tr className="border-b border-white/5 bg-red-500/5">
              <td className="p-2 text-left font-bold" style={{ color: "#f87171" }}>AND-NOT (block &amp; clear)</td>
              <BitCell value="1" highlight /><BitCell value="0" /><BitCell value="1" highlight /><BitCell value="1" highlight />
              <BitCell value="0" /><BitCell value="0" /><BitCell value="0" /><BitCell value="0" />
              <td className="p-2 text-left pl-4 text-muted-foreground">Force OFF every switch behind a hole</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>Real-world example: Unix file permissions</h4>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="mb-4">
          When you type <code>chmod 755</code> on a Unix system, you're setting 9 bits that control
          who can <strong>read</strong>, <strong>write</strong>, and <strong>execute</strong> a file.
          The three digits (7, 5, 5) each represent a 3-bit group for the <em>owner</em>,
          the <em>group</em>, and <em>everyone else</em>.
        </p>
        <p>
          <code>7</code> in binary is <code>111</code> (all three permissions on).{" "}
          <code>5</code> in binary is <code>101</code> (read and execute, but not write).
          So <code>chmod 755</code> = <code>111 101 101</code> in binary.
        </p>
      </div>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3"></th>
              <th className="p-3 font-bold" colSpan={3}>Owner (7)</th>
              <th className="p-3 font-bold" colSpan={3}>Group (5)</th>
              <th className="p-3 font-bold" colSpan={3}>Other (5)</th>
            </tr>
            <tr className="bg-primary/5 border-b border-primary/10 text-primary/80 text-xs">
              <th className="p-2"></th>
              <th className="p-2">Read</th><th className="p-2">Write</th><th className="p-2">Execute</th>
              <th className="p-2">Read</th><th className="p-2">Write</th><th className="p-2">Execute</th>
              <th className="p-2">Read</th><th className="p-2">Write</th><th className="p-2">Execute</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-3 text-left font-bold text-accent">Bit value</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-muted-foreground">0</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
              <td className="p-3 font-mono text-muted-foreground">0</td>
              <td className="p-3 font-mono text-accent font-bold">1</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-3 text-left font-bold text-primary">Permission</td>
              <td className="p-3" style={{ color: "#4ade80" }}>r</td>
              <td className="p-3" style={{ color: "#4ade80" }}>w</td>
              <td className="p-3" style={{ color: "#4ade80" }}>x</td>
              <td className="p-3" style={{ color: "#4ade80" }}>r</td>
              <td className="p-3 text-muted-foreground">-</td>
              <td className="p-3" style={{ color: "#4ade80" }}>x</td>
              <td className="p-3" style={{ color: "#4ade80" }}>r</td>
              <td className="p-3 text-muted-foreground">-</td>
              <td className="p-3" style={{ color: "#4ade80" }}>x</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-muted-foreground text-sm mb-6">
        This is why you see <code>rwxr-xr-x</code> when you run <code>ls -l</code> on a file
        with permission 755. Each letter is a single bit!
      </p>

      <p>
        Instead of creating 8 boolean variables, you can store 8 true/false states in a single
        8-bit integer. Here's how the SET, CHECK, CLEAR, and TOGGLE operations look in code:
      </p>
      <CodeBlock langs={{
        js: `const READ    = 1; // 0001
const WRITE   = 2; // 0010
const EXECUTE = 4; // 0100

let myPerms = 0;

// SET a bit (use OR |)
myPerms = myPerms | READ | WRITE; // 0011 = 3

// CHECK a bit (use AND &)
const canWrite = (myPerms & WRITE)   !== 0; // true
const canExec  = (myPerms & EXECUTE) !== 0; // false

// CLEAR a bit (use AND NOT & ~)
myPerms = myPerms & ~WRITE; // removes write permission

// TOGGLE a bit (use XOR ^)
myPerms = myPerms ^ READ; // flips read permission`,

        py: `READ    = 1  # 0001
WRITE   = 2  # 0010
EXECUTE = 4  # 0100

my_perms = 0

# SET a bit (use OR |)
my_perms = my_perms | READ | WRITE  # 0011 = 3

# CHECK a bit (use AND &)
can_write = bool(my_perms & WRITE)    # True
can_exec  = bool(my_perms & EXECUTE)  # False

# CLEAR a bit (use AND NOT & ~)
my_perms = my_perms & ~WRITE  # removes write permission

# TOGGLE a bit (use XOR ^)
my_perms = my_perms ^ READ  # flips read permission`,

        go: `const (
    READ    = 1 // 0001
    WRITE   = 2 // 0010
    EXECUTE = 4 // 0100
)

myPerms := 0

// SET a bit (use OR |)
myPerms = myPerms | READ | WRITE // 3

// CHECK a bit (use AND &)
canWrite := (myPerms & WRITE)   != 0 // true
canExec  := (myPerms & EXECUTE) != 0 // false

// CLEAR a bit (Go uses &^ for AND NOT)
myPerms = myPerms &^ WRITE // removes write permission

// TOGGLE a bit (use XOR ^)
myPerms = myPerms ^ READ // flips read permission`,

        rust: `const READ:    u32 = 1; // 0001
const WRITE:   u32 = 2; // 0010
const EXECUTE: u32 = 4; // 0100

let mut my_perms: u32 = 0;

// SET a bit (use OR |)
my_perms = my_perms | READ | WRITE; // 3

// CHECK a bit (use AND &)
let can_write = (my_perms & WRITE)   != 0; // true
let can_exec  = (my_perms & EXECUTE) != 0; // false

// CLEAR a bit (use AND NOT & !)
my_perms = my_perms & !WRITE; // removes write permission

// TOGGLE a bit (use XOR ^)
my_perms = my_perms ^ READ; // flips read permission`,
      }} />

      <h4>Game-state flags: packing a character's status into one byte</h4>

      <div className="glass-panel p-6 rounded-xl my-6 border border-accent/20">
        <p className="mb-4">
          In a game, your character might be <strong>Poisoned</strong>, <strong>Stunned</strong>,{" "}
          <strong>Invisible</strong>, or <strong>Shielded</strong> — sometimes several at once.
          Instead of four separate variables, you can store all four states in a single byte,
          one bit per status effect.
        </p>
      </div>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left font-sans">Bit</th>
              <th className="p-2">7</th><th className="p-2">6</th><th className="p-2">5</th><th className="p-2">4</th>
              <th className="p-2">3</th><th className="p-2">2</th><th className="p-2">1</th><th className="p-2">0</th>
              <th className="p-2 text-left pl-4 font-sans">Byte value</th>
            </tr>
            <tr className="bg-primary/5 border-b border-primary/10 text-xs text-primary/70 font-sans">
              <th className="p-1 text-left">Flag</th>
              <th className="p-1">-</th><th className="p-1">-</th><th className="p-1">-</th><th className="p-1">-</th>
              <th className="p-1">Shielded</th><th className="p-1">Invisible</th><th className="p-1">Stunned</th><th className="p-1">Poisoned</th>
              <th className="p-1"></th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-muted-foreground font-sans">Start (empty)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 text-muted-foreground">0</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#4ade80" }}>SET Poisoned (OR 1)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td>
              <td className="p-2 text-left pl-4 text-accent">1</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#4ade80" }}>SET Shielded (OR 8)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td>
              <td className="p-2 text-left pl-4 text-accent">9</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#60a5fa" }}>CHECK Poisoned? (AND 1)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td>
              <td className="p-2 text-left pl-4 text-accent">1 (yes!)</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#60a5fa" }}>CHECK Stunned? (AND 2)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td>
              <td className="p-2 text-left pl-4 text-muted-foreground">0 (no)</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#f87171" }}>CLEAR Poisoned (AND ~1)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td>
              <td className="p-2 text-left pl-4 text-accent">8</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left font-sans" style={{ color: "#c084fc" }}>TOGGLE Invisible (XOR 4)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td><td className="p-2 text-accent font-bold">1</td><td className="p-2">0</td>
              <td className="p-2">0</td>
              <td className="p-2 text-left pl-4 text-accent">12</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4">
        Each row above is a single bitwise operation — SET, CHECK, CLEAR, or TOGGLE — applied to
        the running byte value. No arrays, no objects, just one number holding multiple on/off
        states at once. Here's what that looks like in code:
      </p>

      <CodeBlock langs={{
        js: `const POISONED  = 1; // bit 0: 0001
const STUNNED   = 2; // bit 1: 0010
const INVISIBLE = 4; // bit 2: 0100
const SHIELDED  = 8; // bit 3: 1000

let status = 0;

// SET Poisoned and Shielded
status = status | POISONED | SHIELDED; // 1001 = 9

// CHECK: is the character Poisoned?
const isPoisoned = (status & POISONED) !== 0; // true

// CLEAR Poisoned (cure the poison)
status = status & ~POISONED; // 1000 = 8

// TOGGLE Invisible (flip it on/off)
status = status ^ INVISIBLE; // 1100 = 12`,

        py: `POISONED  = 1  # bit 0: 0001
STUNNED   = 2  # bit 1: 0010
INVISIBLE = 4  # bit 2: 0100
SHIELDED  = 8  # bit 3: 1000

status = 0

# SET Poisoned and Shielded
status = status | POISONED | SHIELDED  # 9

# CHECK: is the character Poisoned?
is_poisoned = bool(status & POISONED)  # True

# CLEAR Poisoned (cure the poison)
status = status & ~POISONED  # 8

# TOGGLE Invisible (flip it on/off)
status = status ^ INVISIBLE  # 12`,

        go: `const (
    POISONED  = 1 // bit 0
    STUNNED   = 2 // bit 1
    INVISIBLE = 4 // bit 2
    SHIELDED  = 8 // bit 3
)

status := 0

// SET Poisoned and Shielded
status = status | POISONED | SHIELDED // 9

// CHECK: is the character Poisoned?
isPoisoned := (status & POISONED) != 0 // true

// CLEAR Poisoned (cure the poison)
status = status &^ POISONED // 8

// TOGGLE Invisible (flip it on/off)
status = status ^ INVISIBLE // 12`,

        rust: `const POISONED:  u8 = 1; // bit 0
const STUNNED:   u8 = 2; // bit 1
const INVISIBLE: u8 = 4; // bit 2
const SHIELDED:  u8 = 8; // bit 3

let mut status: u8 = 0;

// SET Poisoned and Shielded
status = status | POISONED | SHIELDED; // 9

// CHECK: is the character Poisoned?
let is_poisoned = (status & POISONED) != 0; // true

// CLEAR Poisoned (cure the poison)
status = status & !POISONED; // 8

// TOGGLE Invisible (flip it on/off)
status = status ^ INVISIBLE; // 12`,
      }} />

      <h3>2. Extremely Fast Math</h3>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="text-primary font-bold mb-2">Think of it like adding or removing zeros</p>
        <p>
          In decimal, multiplying by 10 just adds a zero on the right: 5 becomes 50. Dividing by
          10 removes the last digit: 50 becomes 5. Binary works the same way, except with powers
          of <strong>2</strong> instead of 10. Shifting bits left is multiplying by 2, and shifting
          right is dividing by 2 — and the CPU can do this in a single clock cycle.
        </p>
      </div>

      <p>Shifting bits is historically faster than multiplication or division in CPUs.</p>
      <CodeBlock langs={{
        js: `// Multiply by 2^n
const mul  = 5 << 1; // 5 × 2  = 10
const mul4 = 5 << 2; // 5 × 4  = 20

// Divide by 2^n (floor result)
const div  = 10 >> 1; // 10 / 2 = 5
const div4 = 11 >> 2; // ⌊11/4⌋ = 2`,

        py: `# Multiply by 2^n
mul  = 5 << 1  # 10
mul4 = 5 << 2  # 20

# Divide by 2^n (floor result)
div  = 10 >> 1  # 5
div4 = 11 >> 2  # 2`,

        go: `mul  := 5 << 1  // 10
mul4 := 5 << 2  // 20

div  := 10 >> 1  // 5
div4 := 11 >> 2  // 2`,

        rust: `let mul:  i32 = 5 << 1;  // 10
let mul4: i32 = 5 << 2;  // 20

let div:  i32 = 10 >> 1; // 5
let div4: i32 = 11 >> 2; // 2`,
      }} />

      <h3>3. Checking Even/Odd</h3>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="text-primary font-bold mb-2">The marble analogy</p>
        <p>
          Imagine lining up marbles and pairing them off, two at a time. If every marble finds a
          partner, the count is <strong>even</strong>. If one marble is left over, it's{" "}
          <strong>odd</strong>. In binary, that leftover marble is the very last bit — if it's
          a <code>1</code>, the number is odd.
        </p>
      </div>

      <p>
        The right-most bit (the 1s place) determines if a binary number is odd. If it's 1, it's
        odd. If 0, it's even.
      </p>
      <CodeBlock langs={{
        js: `const isOdd = (n) => (n & 1) === 1;

isOdd(5); // 0101 & 0001 → 1 → true
isOdd(8); // 1000 & 0001 → 0 → false`,

        py: `def is_odd(n):
    return (n & 1) == 1

is_odd(5)  # True
is_odd(8)  # False`,

        go: `func isOdd(n int) bool {
    return n&1 == 1
}

isOdd(5) // true
isOdd(8) // false`,

        rust: `fn is_odd(n: i32) -> bool {
    n & 1 == 1
}

is_odd(5); // true
is_odd(8); // false`,
      }} />

      <h3>4. Extracting Color Channels (RGB)</h3>

      <div className="glass-panel p-6 rounded-xl my-6 border border-accent/20">
        <p className="mb-4">
          A color like <code>#FF5733</code> is really just a 24-bit number. Those 24 bits are
          divided into three 8-bit "paint buckets" — one for Red, one for Green, one for Blue.
          Bitwise shifting and masking let you reach into the number and pull each bucket out.
        </p>
        <div className="flex items-center gap-4 mt-4 flex-wrap">
          <div
            className="w-16 h-16 rounded-lg border border-white/20 shadow-lg"
            style={{ backgroundColor: "#FF5733" }}
            title="#FF5733"
          />
          <div className="font-mono text-sm flex items-center gap-1 flex-wrap">
            <span className="text-muted-foreground">#</span>
            <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded font-bold">FF</span>
            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded font-bold">57</span>
            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded font-bold">33</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left">Channel</th>
              <th className="p-2" colSpan={8}>Bits 23–16</th>
              <th className="p-2" colSpan={8}>Bits 15–8</th>
              <th className="p-2" colSpan={8}>Bits 7–0</th>
              <th className="p-2 text-left pl-4">Decimal</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 bg-red-500/5">
              <td className="p-2 text-left font-bold text-red-400">Red (FF)</td>
              {[1,1,1,1,1,1,1,1].map((b, i) => (
                <td key={`r${i}`} className="p-1 font-mono text-red-400 font-bold">{b}</td>
              ))}
              {[0,1,0,1,0,1,1,1].map((b, i) => (
                <td key={`rg${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              {[0,0,1,1,0,0,1,1].map((b, i) => (
                <td key={`rb${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              <td className="p-2 text-left pl-4 text-red-400 font-bold">255</td>
            </tr>
            <tr className="border-b border-white/5 bg-green-500/5">
              <td className="p-2 text-left font-bold text-green-400">Green (57)</td>
              {[1,1,1,1,1,1,1,1].map((b, i) => (
                <td key={`gr${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              {[0,1,0,1,0,1,1,1].map((b, i) => (
                <td key={`g${i}`} className="p-1 font-mono text-green-400 font-bold">{b}</td>
              ))}
              {[0,0,1,1,0,0,1,1].map((b, i) => (
                <td key={`gb${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              <td className="p-2 text-left pl-4 text-green-400 font-bold">87</td>
            </tr>
            <tr className="border-b border-white/5 bg-blue-500/5">
              <td className="p-2 text-left font-bold text-blue-400">Blue (33)</td>
              {[1,1,1,1,1,1,1,1].map((b, i) => (
                <td key={`br${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              {[0,1,0,1,0,1,1,1].map((b, i) => (
                <td key={`bg${i}`} className="p-1 font-mono text-muted-foreground/30">{b}</td>
              ))}
              {[0,0,1,1,0,0,1,1].map((b, i) => (
                <td key={`b${i}`} className="p-1 font-mono text-blue-400 font-bold">{b}</td>
              ))}
              <td className="p-2 text-left pl-4 text-blue-400 font-bold">51</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Colors are often stored as a single 32-bit integer. Shifting and masking extract the
        individual Red, Green, and Blue bytes.
      </p>
      <CodeBlock langs={{
        js: `const color = 0xFF5733; // packed RGB

const r = (color >> 16) & 0xFF; // 0xFF = 255
const g = (color >>  8) & 0xFF; // 0x57 =  87
const b =  color        & 0xFF; // 0x33 =  51`,

        py: `color = 0xFF5733  # packed RGB

r = (color >> 16) & 0xFF  # 255
g = (color >>  8) & 0xFF  # 87
b =  color        & 0xFF  # 51`,

        go: `color := 0xFF5733

r := (color >> 16) & 0xFF // 255
g := (color >>  8) & 0xFF // 87
b :=  color        & 0xFF // 51`,

        rust: `let color: u32 = 0xFF5733;

let r = (color >> 16) & 0xFF; // 255
let g = (color >>  8) & 0xFF; // 87
let b =  color        & 0xFF; // 51`,
      }} />

      <h3>5. Checking if a Number is a Power of 2</h3>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="text-primary font-bold mb-2">Why does n &amp; (n - 1) work?</p>
        <p className="mb-4">
          A power of 2 has exactly <strong>one</strong> bit set — like a single light in a row of
          switches. Subtracting 1 flips that bit OFF and turns every bit below it ON. When you
          AND the two together, nothing lines up, so the result is zero.
        </p>
      </div>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left font-sans">Value</th>
              <th className="p-2">7</th><th className="p-2">6</th><th className="p-2">5</th><th className="p-2">4</th>
              <th className="p-2">3</th><th className="p-2">2</th><th className="p-2">1</th><th className="p-2">0</th>
              <th className="p-2 text-left pl-4 font-sans">Power of 2?</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-accent font-bold font-sans">16</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 font-sans text-muted-foreground">one bit set</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left text-primary font-bold font-sans">15 (16 - 1)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td>
              <td className="p-2 text-primary font-bold">1</td><td className="p-2 text-primary font-bold">1</td>
              <td className="p-2 text-primary font-bold">1</td><td className="p-2 text-primary font-bold">1</td>
              <td className="p-2 text-left pl-4 font-sans text-muted-foreground">all bits below flipped</td>
            </tr>
            <tr className="border-b border-white/10 bg-accent/5">
              <td className="p-2 text-left font-bold font-sans" style={{ color: "#4ade80" }}>16 AND 15</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 font-sans font-bold" style={{ color: "#4ade80" }}>= 0 (yes!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-accent font-bold font-sans">18</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td>
              <td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-accent font-bold">1</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 font-sans text-muted-foreground">two bits set</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left text-primary font-bold font-sans">17 (18 - 1)</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-primary font-bold">1</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-primary font-bold">1</td>
              <td className="p-2 text-left pl-4 font-sans text-muted-foreground">only the lowest group flips</td>
            </tr>
            <tr className="border-b border-white/5 bg-red-500/5">
              <td className="p-2 text-left font-bold font-sans" style={{ color: "#f87171" }}>18 AND 17</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-red-400 font-bold">1</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 font-sans font-bold" style={{ color: "#f87171" }}>= 16 (no!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Powers of 2 have exactly one bit set. Subtracting 1 flips all bits below it, so{" "}
        <code>n & (n-1)</code> will be zero if and only if <code>n</code> is a power of 2.
      </p>
      <CodeBlock langs={{
        js: `const isPowerOf2 = (n) => n > 0 && (n & (n - 1)) === 0;

isPowerOf2(16); // 10000 & 01111 = 0 → true
isPowerOf2(18); // 10010 & 10001 ≠ 0 → false`,

        py: `def is_power_of_2(n):
    return n > 0 and (n & (n - 1)) == 0

is_power_of_2(16)  # True
is_power_of_2(18)  # False`,

        go: `func isPowerOf2(n int) bool {
    return n > 0 && (n&(n-1)) == 0
}`,

        rust: `fn is_power_of_2(n: u32) -> bool {
    n > 0 && (n & (n - 1)) == 0
    // or simply: n.is_power_of_two()
}`,
      }} />
    </LearnLayout>
  );
}
