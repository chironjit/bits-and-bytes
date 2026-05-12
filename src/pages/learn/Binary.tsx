import { LearnLayout } from "./LearnLayout";
import { UniversalConverter } from "@/components/interactive/UniversalConverter";
import { CodeBlock } from "@/components/ui/CodeBlock";

export default function BinaryLesson() {
  return (
    <LearnLayout title="Binary System" subtitle="The language of transistors">
      <p>
        At the lowest level, computers don't understand words, images, or even decimal numbers.
        They understand electricity. A wire can either have voltage (ON) or no voltage (OFF).
        This is why we use <strong>Binary (Base-2)</strong>.
      </p>

      <h3>Bits, Bytes, and Nibbles</h3>
      <ul>
        <li><strong>Bit</strong>: A single binary digit (0 or 1).</li>
        <li><strong>Nibble</strong>: 4 bits (e.g., <code>1010</code>). It maps perfectly to one Hexadecimal digit.</li>
        <li><strong>Byte</strong>: 8 bits (e.g., <code>11010010</code>). The standard unit of computer memory.</li>
      </ul>

      <h3>How to Read Binary</h3>
      <p>
        In our standard decimal (Base-10) system, each position represents a power of 10 (ones, tens, hundreds).
        In binary, each position represents a <strong>power of 2</strong>. You read from right to left.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Position</th>
              <th className="p-3 border border-white/10">7</th>
              <th className="p-3 border border-white/10">6</th>
              <th className="p-3 border border-white/10">5</th>
              <th className="p-3 border border-white/10">4</th>
              <th className="p-3 border border-white/10">3</th>
              <th className="p-3 border border-white/10">2</th>
              <th className="p-3 border border-white/10">1</th>
              <th className="p-3 border border-white/10">0</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 font-bold text-primary">Value (2^n)</td>
              <td className="p-3 border border-white/10">128</td>
              <td className="p-3 border border-white/10">64</td>
              <td className="p-3 border border-white/10">32</td>
              <td className="p-3 border border-white/10">16</td>
              <td className="p-3 border border-white/10">8</td>
              <td className="p-3 border border-white/10">4</td>
              <td className="p-3 border border-white/10">2</td>
              <td className="p-3 border border-white/10">1</td>
            </tr>
            <tr className="bg-white/5 font-mono text-xl">
              <td className="p-3 border border-white/10 text-sm font-sans text-muted-foreground text-left">Example: <code>1011</code></td>
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 text-primary">1</td>
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 text-primary">1</td>
              <td className="p-3 border border-white/10 text-primary">1</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        To find the decimal value of <code>1011</code>, add the values where the bit is <code>1</code>:<br />
        <code>8 + 0 + 2 + 1 = 11</code>
      </p>

      <h3>Code Example</h3>
      <CodeBlock langs={{
        js: `// Use the 0b prefix for binary literals
const num = 0b1011;
console.log(num); // 11

// Decimal → binary string
const dec = 42;
console.log(dec.toString(2)); // "101010"

// Binary string → decimal
parseInt("101010", 2); // 42`,

        py: `# Python accepts 0b prefix natively
num = 0b1011
print(num)  # 11

# Decimal → binary string
dec = 42
print(bin(dec))     # '0b101010'
print(bin(dec)[2:]) # '101010'  (strip the '0b' prefix)

# Binary string → decimal
int("101010", 2)  # 42`,

        go: `package main

import "fmt"

func main() {
    // Go accepts 0b prefix (since Go 1.13)
    num := 0b1011
    fmt.Println(num) // 11

    // Decimal → binary string
    dec := 42
    fmt.Printf("%b\\n", dec) // 101010

    // Binary string → decimal
    n, _ := fmt.Sscanf("%b", "101010") // 42
}`,

        rust: `fn main() {
    // Rust accepts 0b prefix natively
    let num = 0b1011;
    println!("{}", num); // 11

    // Decimal → binary string
    let dec: u32 = 42;
    println!("{:b}", dec); // 101010

    // Binary string → decimal
    let n = u32::from_str_radix("101010", 2).unwrap(); // 42
}`,
      }} />

      <UniversalConverter />
    </LearnLayout>
  );
}
