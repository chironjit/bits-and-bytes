import { LearnLayout } from "./LearnLayout";
import { UniversalConverter } from "@/components/interactive/UniversalConverter";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function OctalLesson() {
  return (
    <LearnLayout title="Octal System" subtitle="Base 8 and File Permissions">
      <p>
        <strong>Octal (Base-8)</strong> uses digits 0 through 7. Because 8 is 2<sup>3</sup>,
        exactly <strong>three bits</strong> map to one octal digit.
      </p>

      <p>
        While Hexadecimal has largely replaced Octal in modern programming, Octal is still heavily
        used in one specific area: <strong>Unix/Linux file permissions</strong>.
      </p>

      <div className="glass-panel p-6 rounded-xl my-6 border-l-4 border-l-accent">
        <h4 className="mt-0 pt-0 text-accent font-display">The chmod Command</h4>
        <p className="mb-0">
          When you run <code>chmod 755 script.sh</code>, you are using Octal!<br />
          Each digit represents a 3-bit binary number for (Read, Write, Execute).
        </p>
        <ul className="mt-2 text-sm font-mono list-none pl-0">
          <li>7 = 111 = Read (4) + Write (2) + Execute (1)</li>
          <li>5 = 101 = Read (4) + Execute (1)</li>
          <li>0 = 000 = No permissions</li>
        </ul>
      </div>

      <CodeBlock langs={{
        js: `// Use the 0o prefix for octal literals
const perm = 0o755;
console.log(perm); // 493 (decimal)

// Decimal → octal string
(493).toString(8); // "755"

// Octal string → decimal
parseInt("755", 8); // 493`,

        py: `# Python accepts 0o prefix natively
perm = 0o755
print(perm)       # 493 (decimal)

# Decimal → octal string
print(oct(493))        # '0o755'
print(oct(493)[2:])    # '755'

# Octal string → decimal
int("755", 8)  # 493`,

        go: `package main

import "fmt"

func main() {
    // Classic octal: leading zero (all Go versions)
    // Modern octal: 0o prefix (Go 1.13+)
    perm := 0o755
    fmt.Println(perm) // 493

    // Decimal → octal string
    fmt.Printf("%o\\n", perm) // 755

    // Octal string → decimal
    var n int
    fmt.Sscanf("755", "%o", &n) // 493
}`,

        rust: `fn main() {
    let perm = 0o755;
    println!("{}", perm);   // 493

    // Decimal → octal string
    println!("{:o}", perm); // 755

    // Octal string → decimal
    let n = u32::from_str_radix("755", 8).unwrap(); // 493
}`,
      }} />

      <UniversalConverter />
    </LearnLayout>
  );
}

export function DecimalLesson() {
  return (
    <LearnLayout title="Decimal System" subtitle="Human native Base-10">
      <p>
        <strong>Decimal (Base-10)</strong> is the number system you use every day, built on digits
        0–9. Why 10? Because humans have 10 fingers.
      </p>
      <p>
        Just like binary uses powers of 2, decimal uses powers of 10.
        The number <code>425</code> is really:
      </p>
      <ul>
        <li>4 × 10<sup>2</sup> (400)</li>
        <li>2 × 10<sup>1</sup> (20)</li>
        <li>5 × 10<sup>0</sup> (5)</li>
      </ul>

      <h3>Converting Decimal to Other Bases</h3>
      <p>
        The algorithm is the same for any target base: <strong>repeatedly divide by the base
        and collect the remainders bottom-up</strong>.
      </p>
      <p>
        Example — 42 to binary (base 2):
        42 ÷ 2 = 21 r<strong>0</strong> → 21 ÷ 2 = 10 r<strong>1</strong> → 10 ÷ 2 = 5 r<strong>0</strong> →
        5 ÷ 2 = 2 r<strong>1</strong> → 2 ÷ 2 = 1 r<strong>0</strong> → 1 ÷ 2 = 0 r<strong>1</strong>
        → read remainders upward: <strong>101010</strong>
      </p>

      <CodeBlock langs={{
        js: `const n = 42;
n.toString(2);  // binary  → "101010"
n.toString(8);  // octal   → "52"
n.toString(16); // hex     → "2a"

// Back to decimal
parseInt("101010", 2);  // 42
parseInt("52",     8);  // 42
parseInt("2a",    16);  // 42`,

        py: `n = 42
bin(n)[2:]   # binary → '101010'
oct(n)[2:]   # octal  → '52'
hex(n)[2:]   # hex    → '2a'

# Back to decimal
int("101010", 2)  # 42
int("52",     8)  # 42
int("2a",    16)  # 42`,

        go: `package main

import "fmt"

func main() {
    n := 42
    fmt.Printf("%b\\n", n)  // 101010
    fmt.Printf("%o\\n", n)  // 52
    fmt.Printf("%x\\n", n)  // 2a

    // Back to decimal (strconv)
    // strconv.ParseInt("101010", 2, 64) → 42
    // strconv.ParseInt("52",     8, 64) → 42
    // strconv.ParseInt("2a",    16, 64) → 42
}`,

        rust: `fn main() {
    let n: u32 = 42;
    println!("{:b}", n); // 101010
    println!("{:o}", n); // 52
    println!("{:x}", n); // 2a

    // Back to decimal
    u32::from_str_radix("101010", 2).unwrap(); // 42
    u32::from_str_radix("52",     8).unwrap(); // 42
    u32::from_str_radix("2a",    16).unwrap(); // 42
}`,
      }} />

      <UniversalConverter />
    </LearnLayout>
  );
}
