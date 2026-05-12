import { LearnLayout } from "./LearnLayout";
import { UniversalConverter } from "@/components/interactive/UniversalConverter";
import { HexDumpViewer } from "@/components/interactive/HexDumpViewer";

export default function HexLesson() {
  return (
    <LearnLayout title="Hexadecimal System" subtitle="Binary's best friend">
      <p>
        Binary is great for computers, but terrible for humans. Writing out 32 bits like <code>11010010010111100010101011110000</code> is error-prone. 
        <strong>Hexadecimal (Base-16)</strong> solves this by elegantly compressing binary data.
      </p>

      <h3>Why Base 16?</h3>
      <p>
        Because 16 is 2<sup>4</sup>, exactly <strong>four bits (one nibble)</strong> map perfectly to exactly <strong>one hex digit</strong>.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Binary</th>
              <th className="p-3">Decimal</th>
              <th className="p-3">Hex</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['0000', '0', '0'], ['0001', '1', '1'], ['0010', '2', '2'], ['0011', '3', '3'],
              ['0100', '4', '4'], ['0101', '5', '5'], ['0110', '6', '6'], ['0111', '7', '7'],
              ['1000', '8', '8'], ['1001', '9', '9'], ['1010', '10', 'A'], ['1011', '11', 'B'],
              ['1100', '12', 'C'], ['1101', '13', 'D'], ['1110', '14', 'E'], ['1111', '15', 'F']
            ].map(([bin, dec, hex], i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3 font-mono text-primary">{bin}</td>
                <td className="p-3 font-mono">{dec}</td>
                <td className={`p-3 font-mono font-bold ${Number(dec) >= 10 ? 'text-accent' : ''}`}>{hex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Reading Multi-Digit Hex</h3>
      <p>
        Just like decimal uses powers of 10, hexadecimal uses <strong>powers of 16</strong> for each digit position. The rightmost digit is the ones place (16<sup>0</sup> = 1), the next is the sixteens place (16<sup>1</sup> = 16), and so on.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Hex Digits</th>
              <th className="p-3 border border-white/10 text-primary">Place Values</th>
              <th className="p-3 border border-white/10 text-primary">Calculation</th>
              <th className="p-3 border border-white/10 text-primary">Decimal</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">F</td>
              <td className="p-3 border border-white/10 text-muted-foreground">16<sup>0</sup></td>
              <td className="p-3 border border-white/10 font-mono">15 × 1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">15</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">FF</td>
              <td className="p-3 border border-white/10 text-muted-foreground">16<sup>1</sup>, 16<sup>0</sup></td>
              <td className="p-3 border border-white/10 font-mono">15 × 16 + 15 × 1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">255</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">FFF</td>
              <td className="p-3 border border-white/10 text-muted-foreground">16<sup>2</sup>, 16<sup>1</sup>, 16<sup>0</sup></td>
              <td className="p-3 border border-white/10 font-mono">15 × 256 + 15 × 16 + 15 × 1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">4095</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Notice the huge jump: a single hex digit <code>F</code> represents 15, but two digits <code>FF</code> already reach 255 — that's the maximum value of a single byte. This is what makes hex so powerful for representing binary data compactly.
      </p>

      <h4>Worked Example: <code>0xFF</code></h4>
      <p>
        The <code>0x</code> prefix is a common convention to indicate that the following digits are hexadecimal. Let's break down <code>0xFF</code>:
      </p>
      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Position</th>
              <th className="p-3 border border-white/10 text-primary">Hex Digit</th>
              <th className="p-3 border border-white/10 text-primary">Place Value</th>
              <th className="p-3 border border-white/10 text-primary">Decimal Value</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">1</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">F</td>
              <td className="p-3 border border-white/10 font-mono">× 16</td>
              <td className="p-3 border border-white/10 font-mono">15 × 16 = 240</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">0</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">F</td>
              <td className="p-3 border border-white/10 font-mono">× 1</td>
              <td className="p-3 border border-white/10 font-mono">15 × 1 = 15</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Total:</strong> <code>240 + 15 = 255</code>. So <code>0xFF</code> in decimal is <strong>255</strong>, which is the largest value a single byte (8 bits) can hold.
      </p>

      <h3>Hex Colours</h3>
      <p>
        One of the most visible uses of hex is in <strong>CSS colour codes</strong>. A hex colour like <code>#FF5733</code> is actually three bytes packed together, one for each colour channel: <strong>Red</strong>, <strong>Green</strong>, and <strong>Blue</strong>.
      </p>
      <p>
        Each channel uses two hex digits, giving a range of <code>00</code> (0) to <code>FF</code> (255). This is why each channel has exactly 256 possible intensity levels.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Channel</th>
              <th className="p-3 border border-white/10 text-primary">Hex Digits</th>
              <th className="p-3 border border-white/10 text-primary">Calculation</th>
              <th className="p-3 border border-white/10 text-primary">Decimal</th>
              <th className="p-3 border border-white/10 text-primary">Intensity</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 font-bold" style={{ color: '#FF0000' }}>Red</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">FF</td>
              <td className="p-3 border border-white/10 font-mono">15×16 + 15×1</td>
              <td className="p-3 border border-white/10 font-mono">255</td>
              <td className="p-3 border border-white/10">Full (100%)</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 font-bold" style={{ color: '#00FF00' }}>Green</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">57</td>
              <td className="p-3 border border-white/10 font-mono">5×16 + 7×1</td>
              <td className="p-3 border border-white/10 font-mono">87</td>
              <td className="p-3 border border-white/10">Low (34%)</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 font-bold" style={{ color: '#5555FF' }}>Blue</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">33</td>
              <td className="p-3 border border-white/10 font-mono">3×16 + 3×1</td>
              <td className="p-3 border border-white/10 font-mono">51</td>
              <td className="p-3 border border-white/10">Low (20%)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The result: <span className="inline-block w-5 h-5 rounded align-middle mr-2" style={{ backgroundColor: '#FF5733' }}></span>
        <code>#FF5733</code> is a vivid red-orange — lots of red, a little green, even less blue.
      </p>

      <p>
        Why use hex instead of writing <code>rgb(255, 87, 51)</code>? Hex is more compact (6 characters vs. up to 15), and each pair of hex digits maps directly to one byte. This makes it trivial to read binary colour data: the hex representation <em>is</em> the raw byte values, just in a human-readable form.
      </p>

      <h3>Memory Addresses</h3>
      <p>
        Every byte in your computer's RAM has a unique <strong>memory address</strong> — think of it as a numbered slot. When a program runs, the operating system assigns memory locations to your variables, functions, and data. These addresses are almost always displayed in hex.
      </p>

      <h4>32-Bit vs 64-Bit Addresses</h4>
      <p>
        A 32-bit system uses 32-bit addresses, which means each address is 4 bytes or <strong>8 hex digits</strong>. A 64-bit system doubles that to 8 bytes or <strong>16 hex digits</strong>.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Architecture</th>
              <th className="p-3">Address Bits</th>
              <th className="p-3">Hex Digits</th>
              <th className="p-3">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3">32-bit</td>
              <td className="p-3 font-mono">32</td>
              <td className="p-3 font-mono">8</td>
              <td className="p-3 font-mono text-accent">0x7FFEE98B</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5 bg-white/5">
              <td className="p-3">64-bit</td>
              <td className="p-3 font-mono">64</td>
              <td className="p-3 font-mono">16</td>
              <td className="p-3 font-mono text-accent">0x00007FFEE98B2C20</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>Decoding an Address: <code>0x7FFEE98B</code></h4>
      <p>
        Each pair of hex digits represents one byte. We can split the address into its component bytes:
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Byte</th>
              <th className="p-3 border border-white/10 text-primary">Hex</th>
              <th className="p-3 border border-white/10 text-primary">Binary</th>
              <th className="p-3 border border-white/10 text-primary">Decimal</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['3 (MSB)', '7F', '0111 1111', '127'],
              ['2', 'FE', '1111 1110', '254'],
              ['1', 'E9', '1110 1001', '233'],
              ['0 (LSB)', '8B', '1000 1011', '139'],
            ].map(([byte, hex, bin, dec], i) => (
              <tr key={i} className={`border-b border-white/10 ${i % 2 === 1 ? 'bg-white/5' : ''}`}>
                <td className="p-3 border border-white/10 text-muted-foreground">{byte}</td>
                <td className="p-3 border border-white/10 font-mono font-bold text-accent">{hex}</td>
                <td className="p-3 border border-white/10 font-mono text-primary">{bin}</td>
                <td className="p-3 border border-white/10 font-mono">{dec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Notice how each byte converts neatly to exactly two hex digits. In decimal, this same address would be <code>2,147,412,363</code> — far harder to read, copy, or compare. In binary, it would be a wall of 32 ones and zeros. Hex hits the sweet spot: compact but directly translatable to the underlying bits.
      </p>

      <h3>Reading a Hex Dump</h3>
      <p>
        When programmers need to inspect the raw bytes of a file or piece of data, they use tools like <code>xxd</code>, <code>hexdump</code>, or a binary editor. These tools produce a <strong>hex dump</strong> — a three-column layout that shows the data in a structured, readable way.
      </p>
      <p>
        Here is what the string <code>"Hello, World!"</code> looks like as a hex dump:
      </p>

      <div className="my-8 rounded-lg border border-white/10 bg-black/40 p-5 font-mono text-sm leading-relaxed overflow-x-auto">
        <div className="text-muted-foreground mb-3 text-xs uppercase tracking-wider font-sans">$ xxd greeting.txt</div>
        <div className="flex gap-6">
          <span className="text-muted-foreground select-none">00000000:</span>
          <span className="text-primary">4865 6c6c 6f2c 2057 6f72 6c64 21</span>
          <span className="text-accent">Hello, World!</span>
        </div>
      </div>

      <p>
        Every hex dump has the same three columns:
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Column</th>
              <th className="p-3">What It Shows</th>
              <th className="p-3">In Our Example</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-bold text-muted-foreground">Offset</td>
              <td className="p-3">The byte position where this row starts, in hex. The first row always begins at <code>00000000</code>.</td>
              <td className="p-3 font-mono text-muted-foreground">00000000</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5 bg-white/5">
              <td className="p-3 font-bold text-primary">Hex Bytes</td>
              <td className="p-3">Each byte of data shown as two hex digits, grouped in pairs for readability.</td>
              <td className="p-3 font-mono text-primary">4865 6c6c 6f2c ...</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-bold text-accent">ASCII</td>
              <td className="p-3">The printable character for each byte (non-printable bytes are shown as a dot).</td>
              <td className="p-3 font-mono text-accent">Hello, World!</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>Decoding a Byte: <code>48</code> → <code>'H'</code></h4>
      <p>
        Let's trace the very first byte in the dump, <code>48</code>, from hex all the way to the character it represents:
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">Step</th>
              <th className="p-3 border border-white/10 text-primary">Representation</th>
              <th className="p-3 border border-white/10 text-primary">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">Hex byte</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">48</td>
              <td className="p-3 border border-white/10 font-mono">4 × 16 + 8 × 1</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">Decimal</td>
              <td className="p-3 border border-white/10 font-mono font-bold">72</td>
              <td className="p-3 border border-white/10 font-mono">64 + 8 = 72</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">Binary</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-primary">0100 1000</td>
              <td className="p-3 border border-white/10 font-mono">4 → 0100, 8 → 1000</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">ASCII character</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">H</td>
              <td className="p-3 border border-white/10">Decimal 72 = uppercase 'H'</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        You can verify any byte the same way. For instance, the second byte <code>65</code> is 6×16 + 5 = <strong>101</strong> in decimal, which is <code>'e'</code> in ASCII. Reading a hex dump is just this process repeated for every byte in the data.
      </p>

      <h4>A Longer Example: Real Source Code</h4>
      <p>
        Real hex dumps usually span many rows. Each row shows 16 bytes, and the offset on the left increments by <code>10</code> (which is 16 in hex). Here's what a small Python calculator program looks like when viewed as raw bytes:
      </p>

      <div className="my-8 rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-sm overflow-x-auto">
        <div className="text-muted-foreground mb-2 text-xs font-sans">The Python source code:</div>
        <pre className="text-accent mb-0">{"x = 10\ny = 20\nsum = x + y\nprint(sum)"}</pre>
      </div>

      <div className="my-8 rounded-lg border border-white/10 bg-black/40 p-5 font-mono text-sm leading-relaxed overflow-x-auto">
        <div className="text-muted-foreground mb-3 text-xs uppercase tracking-wider font-sans">$ xxd calc.py</div>
        <div className="flex flex-col gap-1">
          <div className="flex gap-6 whitespace-nowrap">
            <span className="text-muted-foreground select-none">00000000:</span>
            <span className="text-primary">7820 3d20 3130 0a79 203d 2032 300a 7375</span>
            <span className="text-accent">x = 10.y = 20.su</span>
          </div>
          <div className="flex gap-6 whitespace-nowrap">
            <span className="text-muted-foreground select-none">00000010:</span>
            <span className="text-primary">6d20 3d20 7820 2b20 790a 7072 696e 7428</span>
            <span className="text-accent">{"m = x + y.print("}</span>
          </div>
          <div className="flex gap-6 whitespace-nowrap">
            <span className="text-muted-foreground select-none">00000020:</span>
            <span className="text-primary">{"7375 6d29 0a   "}{" ".repeat(24)}</span>
            <span className="text-accent">sum).</span>
          </div>
        </div>
      </div>

      <p>
        This is 37 bytes of source code spread across three rows. Let's break it down row by row:
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Offset</th>
              <th className="p-3">Meaning</th>
              <th className="p-3">Bytes</th>
              <th className="p-3">Source Code</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono text-muted-foreground">00000000</td>
              <td className="p-3">Starts at byte 0</td>
              <td className="p-3 font-mono text-primary">16 (full row)</td>
              <td className="p-3 font-mono text-accent">x = 10, y = 20, su...</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5 bg-white/5">
              <td className="p-3 font-mono text-muted-foreground">00000010</td>
              <td className="p-3">Starts at byte 16 (<code>0x10</code> = 16)</td>
              <td className="p-3 font-mono text-primary">16 (full row)</td>
              <td className="p-3 font-mono text-accent">...m = x + y, print(</td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono text-muted-foreground">00000020</td>
              <td className="p-3">Starts at byte 32 (<code>0x20</code> = 32)</td>
              <td className="p-3 font-mono text-primary">5 (partial row)</td>
              <td className="p-3 font-mono text-accent">sum)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Notice the dots in the ASCII column — those represent <strong>newline characters</strong> (<code>0x0A</code>), which aren't printable. In a hex dump, any non-printable byte shows up as a dot. Now let's decode a few interesting bytes:
      </p>

      <div className="overflow-x-auto my-8">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20">
              <th className="p-3 border border-white/10 text-primary">What</th>
              <th className="p-3 border border-white/10 text-primary">Hex</th>
              <th className="p-3 border border-white/10 text-primary">Calculation</th>
              <th className="p-3 border border-white/10 text-primary">Decimal</th>
              <th className="p-3 border border-white/10 text-primary">ASCII</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">Variable name</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">78</td>
              <td className="p-3 border border-white/10 font-mono">7×16 + 8×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">120</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">x</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">Equals sign</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">3D</td>
              <td className="p-3 border border-white/10 font-mono">3×16 + 13×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">61</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">=</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">Digit "1"</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">31</td>
              <td className="p-3 border border-white/10 font-mono">3×16 + 1×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">49</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">1</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">Newline</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">0A</td>
              <td className="p-3 border border-white/10 font-mono">0×16 + 10×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">10</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-muted-foreground text-lg">.</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="p-3 border border-white/10 text-muted-foreground">Plus operator</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">2B</td>
              <td className="p-3 border border-white/10 font-mono">2×16 + 11×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">43</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">+</td>
            </tr>
            <tr className="border-b border-white/10 bg-white/5">
              <td className="p-3 border border-white/10 text-muted-foreground">Open paren</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent">28</td>
              <td className="p-3 border border-white/10 font-mono">2×16 + 8×1</td>
              <td className="p-3 border border-white/10 font-mono font-bold">40</td>
              <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">(</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        A few things stand out: the digit character <code>"1"</code> is <strong>not</strong> stored as the value 1 — it's stored as <code>0x31</code> (decimal 49), because it's the <em>ASCII code</em> for the character "1". Similarly, the newline that separates each line of code is just a single byte, <code>0x0A</code> (decimal 10). Every character in source code — letters, digits, operators, even whitespace — is just a number in the computer's memory. A hex dump lets you see exactly what those numbers are.
      </p>

      <h4>Try It Yourself</h4>
      <p>
        Upload any source file — Python, C, Rust, JavaScript, Go, or any other text file — and see its hex dump decoded in real time:
      </p>

      <HexDumpViewer />

      <h3>Other Common Uses</h3>
      <ul>
        <li><strong>URL Encoding:</strong> Space is <code>%20</code> (20 in hex = 32 in decimal = ASCII space). Non-ASCII characters and special symbols are similarly encoded as hex byte values.</li>
        <li><strong>File Formats &amp; Hex Dumps:</strong> Tools like <code>xxd</code> and <code>hexdump</code> display raw file contents in hex, making it easy to inspect binary data byte-by-byte.</li>
        <li><strong>MAC Addresses:</strong> Network hardware addresses like <code>A1:B2:C3:D4:E5:F6</code> are written as six hex-encoded bytes.</li>
      </ul>

      <h3>Why Hex?</h3>
      <p>
        Three core reasons make hexadecimal the standard number system for low-level computing:
      </p>
      <ul>
        <li>
          <strong>Nibble-perfect compression:</strong> Because 4 bits = 1 hex digit, any binary value can be converted to hex digit-by-digit with no math — just group the bits into fours and look up each nibble. This is a lossless, instant translation that no other base offers as cleanly.
        </li>
        <li>
          <strong>Human readability:</strong> Binary is unreadable at scale — a 32-bit address in binary is 32 characters, but only 8 in hex. Decimal is shorter but destroys the bit-level structure. Hex is the best of both worlds: compact <em>and</em> structurally transparent.
        </li>
        <li>
          <strong>Universal convention:</strong> Decades of use in programming languages, debuggers, network tools, and hardware documentation have made hex the lingua franca of computing. Prefixes like <code>0x</code>, <code>#</code>, and <code>%</code> are recognized everywhere.
        </li>
      </ul>

      <UniversalConverter />
    </LearnLayout>
  );
}
