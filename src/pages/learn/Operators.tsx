import { LearnLayout } from "./LearnLayout";
import { BitwisePlayground } from "@/components/interactive/BitwisePlayground";
import { CodeBlock } from "@/components/ui/CodeBlock";

export default function OperatorsLesson() {
  return (
    <LearnLayout title="Bitwise Operators" subtitle="Manipulating data at the lowest level">
      <p>
        Bitwise operators perform operations directly on the binary representations of numbers. 
        They treat operands as a sequence of 32 bits (in JS) rather than as decimal, hexadecimal, or octal numbers.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Operator</th>
              <th className="p-3">Name</th>
              <th className="p-3">1-bit Truth</th>
              <th className="p-3">Intuition</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">&amp;</td>
              <td className="p-3 font-bold">AND</td>
              <td className="p-3 font-mono text-xs leading-relaxed">
                <div>0 &amp; 0 &rarr; 0</div>
                <div>0 &amp; 1 &rarr; 0</div>
                <div>1 &amp; 0 &rarr; 0</div>
                <div>1 &amp; 1 &rarr; 1</div>
              </td>
              <td className="p-3">Both bits must be 1. Used for masking/extracting.</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">|</td>
              <td className="p-3 font-bold">OR</td>
              <td className="p-3 font-mono text-xs leading-relaxed">
                <div>0 | 0 &rarr; 0</div>
                <div>0 | 1 &rarr; 1</div>
                <div>1 | 0 &rarr; 1</div>
                <div>1 | 1 &rarr; 1</div>
              </td>
              <td className="p-3">Either bit can be 1. Used for setting bits.</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">^</td>
              <td className="p-3 font-bold">XOR</td>
              <td className="p-3 font-mono text-xs leading-relaxed">
                <div>0 ^ 0 &rarr; 0</div>
                <div>0 ^ 1 &rarr; 1</div>
                <div>1 ^ 0 &rarr; 1</div>
                <div>1 ^ 1 &rarr; 0</div>
              </td>
              <td className="p-3">Bits must be different. Used for toggling.</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">~</td>
              <td className="p-3 font-bold">NOT</td>
              <td className="p-3 font-mono">~0 &rarr; 1</td>
              <td className="p-3">Flips every bit (yields two's-complement negative).</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">&lt;&lt;</td>
              <td className="p-3 font-bold">Left Shift</td>
              <td className="p-3 font-mono">1 &lt;&lt; 2 &rarr; 4</td>
              <td className="p-3">Multiply by 2<sup>n</sup> (shifts bits left, inserts 0s).</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono font-bold text-accent">&gt;&gt;</td>
              <td className="p-3 font-bold">Right Shift</td>
              <td className="p-3 font-mono">8 &gt;&gt; 2 &rarr; 2</td>
              <td className="p-3">Divide by 2<sup>n</sup> (shifts bits right).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <BitwisePlayground />

      <h3>The NOT Operator (~): Flipping Bits</h3>
      <p>
        The NOT operator is the simplest bitwise operator. It does exactly one thing: 
        flip every bit. Every <code>0</code> becomes <code>1</code>, and every <code>1</code> becomes <code>0</code>.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2">Bit position</th>
              <th className="p-2">7</th><th className="p-2">6</th><th className="p-2">5</th><th className="p-2">4</th>
              <th className="p-2">3</th><th className="p-2">2</th><th className="p-2">1</th><th className="p-2">0</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-accent font-bold text-left">5</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2 text-accent font-bold">1</td><td className="p-2">0</td><td className="p-2 text-accent font-bold">1</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-primary font-bold text-left">~5</td>
              <td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td>
              <td className="p-2 text-primary">1</td><td className="p-2">0</td><td className="p-2 text-primary">1</td><td className="p-2">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Simple enough, right? But here's where it gets weird. Try this in any programming language:
      </p>

      <CodeBlock langs={{
        js: `console.log(~5);  // -6  ...wait, what?
console.log(~0);  // -1
console.log(~1);  // -2
console.log(~255); // -256`,
        py: `print(~5)    # -6  ...wait, what?
print(~0)    # -1
print(~1)    # -2
print(~255)  # -256`,
        go: `fmt.Println(^5)    // -6  ...wait, what?
fmt.Println(^0)    // -1
fmt.Println(^1)    // -2
fmt.Println(^255)  // -256
// Note: Go uses ^ for bitwise NOT (not ~)`,
        rust: `println!("{}", !5_i32);   // -6  ...wait, what?
println!("{}", !0_i32);   // -1
println!("{}", !1_i32);   // -2
println!("{}", !255_i32); // -256
// Note: Rust uses ! for bitwise NOT (not ~)`,
      }} />

      <p>
        We flipped the bits of <code>5</code> and got... <code>-6</code>? 
        That doesn't seem right at first glance. To understand why, we need to take a step back 
        and ask a more fundamental question:
      </p>

      <h3>How Do Computers Store Negative Numbers?</h3>

      <p>
        Computers only have bits &mdash; <code>0</code>s and <code>1</code>s. There's no minus sign key at the hardware level. 
        So engineers had to invent a way to represent negative numbers using only bits. 
        The solution the entire industry settled on is called <strong>two's complement</strong>.
      </p>

      <p>
        But before we get there, let's look at the simpler idea you might think of first, 
        and why it doesn't work well.
      </p>

      <h4>The naive approach: "just use the first bit as a sign"</h4>

      <p>
        Your first instinct might be: "Use the leftmost bit to mean positive or negative. 
        <code>0</code> = positive, <code>1</code> = negative." This is called <em>sign-magnitude</em>.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left">Number</th>
              <th className="p-2">Sign bit</th>
              <th className="p-2" colSpan={7}>Value bits</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-accent font-bold text-left">+5</td>
              <td className="p-2 text-green-400">0</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">1</td><td className="p-2">0</td><td className="p-2">1</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="p-2 text-accent font-bold text-left">-5</td>
              <td className="p-2 text-red-400">1</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">1</td><td className="p-2">0</td><td className="p-2">1</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        This seems logical, but it has two annoying problems:
      </p>
      <ul>
        <li>There are <strong>two zeros</strong>: <code>00000000</code> (+0) and <code>10000000</code> (-0). That's wasteful and confusing.</li>
        <li><strong>Addition doesn't work normally.</strong> The CPU would need special circuitry to handle sign bits, making hardware more complex and slower.</li>
      </ul>

      <h4>The clever solution: two's complement</h4>

      <p>
        Two's complement is elegant because it makes <strong>addition just work</strong> &mdash; the CPU doesn't need 
        to know whether a number is positive or negative. It uses the same addition circuit for both. 
        Here's the key idea:
      </p>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20">
        <p className="text-primary font-bold mb-3 text-lg">The Two's Complement Rule</p>
        <p className="mb-2">
          To negate a number (turn positive into negative, or vice versa):
        </p>
        <ol className="list-decimal list-inside space-y-2 font-mono">
          <li>Flip all the bits (this is the NOT operation!)</li>
          <li>Add 1</li>
        </ol>
      </div>

      <p>
        Let's walk through it step by step with the number <code>5</code>, using 8 bits:
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2 text-left">Step</th>
              <th className="p-2">7</th><th className="p-2">6</th><th className="p-2">5</th><th className="p-2">4</th>
              <th className="p-2">3</th><th className="p-2">2</th><th className="p-2">1</th><th className="p-2">0</th>
              <th className="p-2 text-left pl-4">Decimal</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-muted-foreground">Start with 5</td>
              <td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td><td className="p-2">0</td>
              <td className="p-2">0</td><td className="p-2">1</td><td className="p-2">0</td><td className="p-2">1</td>
              <td className="p-2 text-left pl-4 text-accent">5</td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="p-2 text-left text-primary">Step 1: Flip all bits</td>
              <td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td><td className="p-2 text-primary">1</td>
              <td className="p-2 text-primary">1</td><td className="p-2">0</td><td className="p-2 text-primary">1</td><td className="p-2">0</td>
              <td className="p-2 text-left pl-4 text-muted-foreground">This is ~5</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="p-2 text-left text-accent">Step 2: Add 1</td>
              <td className="p-2">1</td><td className="p-2">1</td><td className="p-2">1</td><td className="p-2">1</td>
              <td className="p-2">1</td><td className="p-2">0</td><td className="p-2">1</td><td className="p-2 text-accent">1</td>
              <td className="p-2 text-left pl-4 text-accent font-bold">-5</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        So <code>11111011</code> is how a computer stores <code>-5</code>. Notice the leftmost bit is 
        <code>1</code> &mdash; in two's complement, that <em>does</em> indicate a negative number, but the rest 
        of the bits aren't simply the magnitude. The whole pattern works together.
      </p>

      <h4>Proof that it works: adding 5 + (-5)</h4>

      <p>
        The beauty of two's complement is that normal binary addition gives the right answer:
      </p>

      <div className="glass-panel p-6 rounded-xl my-6 border border-accent/20 font-mono text-sm">
        <div className="space-y-1">
          <div className="text-muted-foreground">&nbsp;&nbsp;  0 0 0 0 0 1 0 1 &nbsp;&nbsp; (5)</div>
          <div className="text-muted-foreground">+ 1 1 1 1 1 0 1 1 &nbsp;&nbsp; (-5)</div>
          <div className="border-t border-white/20 pt-1 text-accent font-bold">= 0 0 0 0 0 0 0 0 &nbsp;&nbsp; (0) &nbsp; the carry bit overflows and disappears!</div>
        </div>
      </div>

      <p>
        No special subtraction circuitry needed. The CPU just adds, and it works. That's why every modern 
        computer uses two's complement.
      </p>

      <h3>Now the Mystery of NOT Is Solved</h3>

      <p>
        Look at the two's complement process again:
      </p>
      <ol>
        <li><strong>Flip all bits</strong> = the NOT operator (<code>~</code>)</li>
        <li><strong>Add 1</strong> = that extra step</li>
      </ol>

      <p>
        That means: <code>-x = ~x + 1</code>. Rearrange that and you get:
      </p>

      <div className="glass-panel p-6 rounded-xl my-6 border border-primary/20 text-center">
        <p className="font-mono text-xl text-primary font-bold">~x = -(x + 1)</p>
        <p className="text-sm text-muted-foreground mt-3">NOT is always "negate and subtract one"</p>
      </div>

      <p>
        So <code>~5 = -(5 + 1) = -6</code>. It's not a bug &mdash; it's a direct consequence of how computers 
        represent negative numbers!
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3 font-mono">Expression</th>
              <th className="p-3">Why</th>
              <th className="p-3 font-mono">Result</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono">~0</td>
              <td className="p-3">-(0 + 1)</td>
              <td className="p-3 font-mono text-accent">-1</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono">~1</td>
              <td className="p-3">-(1 + 1)</td>
              <td className="p-3 font-mono text-accent">-2</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono">~5</td>
              <td className="p-3">-(5 + 1)</td>
              <td className="p-3 font-mono text-accent">-6</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono">~255</td>
              <td className="p-3">-(255 + 1)</td>
              <td className="p-3 font-mono text-accent">-256</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono">~(-1)</td>
              <td className="p-3">-(-1 + 1)</td>
              <td className="p-3 font-mono text-accent">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>The 8-bit two's complement number line</h4>

      <p>
        With 8 bits, two's complement can represent numbers from <code>-128</code> to <code>+127</code>. 
        Notice how the pattern wraps around &mdash; after <code>01111111</code> (127), the next value 
        <code>10000000</code> is -128, not 128:
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-center border-collapse text-sm font-mono">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-2">Binary</th>
              <th className="p-2">Unsigned</th>
              <th className="p-2">Two's complement</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">0000 0000</td><td className="p-2">0</td><td className="p-2 text-accent">0</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">0000 0001</td><td className="p-2">1</td><td className="p-2 text-accent">1</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2 text-muted-foreground">...</td><td className="p-2 text-muted-foreground">...</td><td className="p-2 text-muted-foreground">...</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">0111 1111</td><td className="p-2">127</td><td className="p-2 text-accent">127</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5 bg-accent/5">
              <td className="p-2 text-accent">1000 0000</td><td className="p-2">128</td><td className="p-2 text-red-400 font-bold">-128</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">1000 0001</td><td className="p-2">129</td><td className="p-2 text-red-400">-127</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2 text-muted-foreground">...</td><td className="p-2 text-muted-foreground">...</td><td className="p-2 text-muted-foreground">...</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">1111 1110</td><td className="p-2">254</td><td className="p-2 text-red-400">-2</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-2">1111 1111</td><td className="p-2">255</td><td className="p-2 text-red-400">-1</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        This "wrap-around" is also why integer overflow bugs happen &mdash; add 1 to the maximum value and 
        it wraps to the most negative number. But that's a story for another day.
      </p>

      <h4>Try it in the playground above!</h4>
      <p>
        Select the <code>NOT (~)</code> operator in the playground and try different values. 
        Watch how every bit flips. Remember: the playground shows 8-bit unsigned results (0&ndash;255), 
        but in a real program the same bit pattern would be interpreted as a negative number using two's complement.
      </p>
    </LearnLayout>
  );
}
