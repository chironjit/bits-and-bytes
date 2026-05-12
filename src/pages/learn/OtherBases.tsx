import { LearnLayout } from "./LearnLayout";
import { CodeBlock } from "@/components/ui/CodeBlock";

export default function OtherBasesLesson() {
  return (
    <LearnLayout title="Other Bases" subtitle="Beyond binary, octal, and hex">
      <p>
        While binary, octal, hex, and decimal are the most common number bases in computing,
        you'll encounter a few others in practice — especially when computers need to represent
        binary data as printable text.
      </p>

      <h3>The General Idea: Any Base Works the Same Way</h3>
      <p>
        Every positional number system follows the same rule: digits go from <code>0</code> to{" "}
        <code>base − 1</code>, and each position is worth <code>base<sup>n</sup></code>.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Base</th>
              <th className="p-3">Name</th>
              <th className="p-3">Digits used</th>
              <th className="p-3">Common use</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["2",  "Binary",      "0–1",              "CPU / hardware"],
              ["8",  "Octal",       "0–7",              "Unix file permissions"],
              ["10", "Decimal",     "0–9",              "Human math"],
              ["16", "Hexadecimal", "0–9, A–F",         "Memory, colors, debugging"],
              ["32", "Base32",      "A–Z, 2–7",         "TOTP codes, file-safe encoding"],
              ["58", "Base58",      "1–9, A–H, J–N, P–Z, a–k, m–z", "Bitcoin addresses"],
              ["64", "Base64",      "A–Z, a–z, 0–9, +, /", "Email attachments, data URIs, APIs"],
            ].map(([base, name, digits, use]) => (
              <tr key={base} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3 font-mono font-bold text-accent">{base}</td>
                <td className="p-3 font-bold">{name}</td>
                <td className="p-3 font-mono text-xs">{digits}</td>
                <td className="p-3 text-muted-foreground">{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Base64 — The Most Common Alternative Base</h3>
      <p>
        Base64 was invented to solve a specific problem: <strong>how do you send arbitrary binary
        data (images, files, encrypted bytes) through a system that only accepts text?</strong>
      </p>
      <p>
        The answer: map every 6 bits to one of 64 printable ASCII characters. Since{" "}
        <code>2<sup>6</sup> = 64</code>, six bits gives exactly 64 possible values.
      </p>

      <h4>The Base64 Alphabet</h4>
      <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm border border-white/5 my-4 leading-relaxed">
        <span className="text-primary">A–Z</span> → 0–25 &nbsp;|&nbsp;{" "}
        <span className="text-accent">a–z</span> → 26–51 &nbsp;|&nbsp;{" "}
        <span className="text-[#ffb86c]">0–9</span> → 52–61 &nbsp;|&nbsp;{" "}
        <span className="text-[#50fa7b]">+</span> → 62 &nbsp;|&nbsp;{" "}
        <span className="text-[#50fa7b]">/</span> → 63
      </div>

      <h4>How Encoding Works (Step by Step)</h4>
      <p>Take the string <code>"Man"</code> (3 bytes = 24 bits):</p>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-primary/10 border-b border-primary/20 text-primary">
              <th className="p-3">Char</th><th className="p-3">ASCII</th><th className="p-3">8-bit binary</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/5"><td className="p-3 font-mono">M</td><td className="p-3 font-mono">77</td><td className="p-3 font-mono">01001101</td></tr>
            <tr className="border-b border-white/5 hover:bg-white/5"><td className="p-3 font-mono">a</td><td className="p-3 font-mono">97</td><td className="p-3 font-mono">01100001</td></tr>
            <tr className="border-b border-white/5 hover:bg-white/5"><td className="p-3 font-mono">n</td><td className="p-3 font-mono">110</td><td className="p-3 font-mono">01101110</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Concatenate all bits: <code className="text-primary">010011010110000101101110</code> (24 bits)<br />
        Split into 6-bit groups: <code>010011</code> <code>010110</code> <code>000101</code> <code>101110</code><br />
        Map to Base64 alphabet: <strong>T</strong> (19) &nbsp;<strong>W</strong> (22) &nbsp;<strong>F</strong> (5) &nbsp;<strong>u</strong> (46)<br />
        Result: <code className="text-accent font-bold text-lg">TWFu</code>
      </p>

      <h4>Base64 in Code</h4>
      <CodeBlock langs={{
        js: `// Browser built-ins
btoa("Hello World")            // "SGVsbG8gV29ybGQ="
atob("SGVsbG8gV29ybGQ=")       // "Hello World"

// Common places you see Base64:
// CSS/HTML data URIs:
//   <img src="data:image/png;base64,iVBORw0KGgo..." />
// HTTP Basic Auth header:
//   Authorization: Basic dXNlcjpwYXNzd29yZA==
// JWT structure (header.payload.signature):
//   eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIn0.abc123`,

        py: `import base64

# Encode
encoded = base64.b64encode(b"Hello World")
print(encoded)         # b'SGVsbG8gV29ybGQ='
print(encoded.decode()) # 'SGVsbG8gV29ybGQ='

# Decode
decoded = base64.b64decode(b"SGVsbG8gV29ybGQ=")
print(decoded)  # b'Hello World'

# URL-safe variant (replaces + with - and / with _)
safe = base64.urlsafe_b64encode(b"Hello World+/")`,

        go: `import "encoding/base64"

// Encode
encoded := base64.StdEncoding.EncodeToString([]byte("Hello World"))
// "SGVsbG8gV29ybGQ="

// Decode
decoded, err := base64.StdEncoding.DecodeString("SGVsbG8gV29ybGQ=")
// []byte("Hello World"), nil

// URL-safe variant (RFC 4648 §5)
urlSafe := base64.URLEncoding.EncodeToString([]byte("Hello World"))`,

        rust: `// Using the base64 crate
use base64::{Engine, engine::general_purpose::STANDARD};

// Encode
let encoded = STANDARD.encode(b"Hello World");
// "SGVsbG8gV29ybGQ="

// Decode
let decoded = STANDARD.decode("SGVsbG8gV29ybGQ=").unwrap();
// b"Hello World"

// URL-safe variant
use base64::engine::general_purpose::URL_SAFE;
let url_safe = URL_SAFE.encode(b"Hello World");`,
      }} />

      <h3>Base32 — File-Safe and Uppercase</h3>
      <p>
        Base32 uses only <code>A–Z</code> and <code>2–7</code> (32 characters = 5 bits per
        character). It avoids confusing characters like <code>0</code> vs <code>O</code> and is
        case-insensitive, making it ideal for TOTP authenticator secrets.
      </p>
      <CodeBlock langs={{
        js: `// TOTP secret key — this is Base32-encoded
const secret = "JBSWY3DPEHPK3PXP";

// No built-in Base32 in browsers/Node; use a library:
// import { base32 } from 'rfc4648';
// const decoded = base32.parse(secret);`,

        py: `import base64

secret = "JBSWY3DPEHPK3PXP"
decoded = base64.b32decode(secret)
print(decoded.hex())  # 48656c6c6f21deadbeef`,

        go: `import "encoding/base32"

secret := "JBSWY3DPEHPK3PXP"
decoded, err := base32.StdEncoding.DecodeString(secret)
// []byte{0x48,0x65,0x6c,0x6c,0x6f,0x21,...}`,

        rust: `// Using the base32 crate
let secret = "JBSWY3DPEHPK3PXP";
let decoded = base32::decode(
    base32::Alphabet::RFC4648 { padding: false },
    secret
).unwrap();
// [0x48, 0x65, 0x6c, 0x6c, 0x6f, 0x21, ...]`,
      }} />

      <h3>URL Encoding — Not Really a Base</h3>
      <p>
        URL encoding (<code>%XX</code>) represents non-safe characters as their hex byte value
        preceded by <code>%</code>. It's not a base conversion — just hex with a prefix.
      </p>
      <CodeBlock langs={{
        js: `encodeURIComponent("hello world & more")
// "hello%20world%20%26%20more"

decodeURIComponent("hello%20world")
// "hello world"`,

        py: `from urllib.parse import quote, unquote

quote("hello world & more")
# 'hello%20world%20%26%20more'

unquote("hello%20world")
# 'hello world'`,

        go: `import "net/url"

encoded := url.QueryEscape("hello world & more")
// "hello+world+%26+more"

decoded, _ := url.QueryUnescape("hello%20world")
// "hello world"`,

        rust: `// Using the urlencoding crate
use urlencoding::{encode, decode};

let encoded = encode("hello world & more");
// "hello%20world%20%26%20more"

let decoded = decode("hello%20world").unwrap();
// "hello world"`,
      }} />

      <h3>Quick Identification Guide</h3>
      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
        <li>Ends with <code className="text-accent">=</code> or <code className="text-accent">==</code>? Probably <strong className="text-foreground">Base64</strong></li>
        <li>Only uppercase letters and digits 2–7? Probably <strong className="text-foreground">Base32</strong></li>
        <li>Contains <code className="text-accent">%</code> followed by two hex digits? <strong className="text-foreground">URL encoding</strong></li>
        <li>Three dot-separated segments, starts with <code className="text-accent">eyJ</code>? <strong className="text-foreground">JWT (Base64url)</strong></li>
      </ul>
    </LearnLayout>
  );
}
