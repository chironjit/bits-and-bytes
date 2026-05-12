import { useState, useCallback, useRef } from "react";

const BYTES_PER_ROW = 16;

function formatHexDump(bytes: Uint8Array): { offset: string; hex: string; ascii: string }[] {
  const rows: { offset: string; hex: string; ascii: string }[] = [];
  for (let i = 0; i < bytes.length; i += BYTES_PER_ROW) {
    const chunk = bytes.slice(i, i + BYTES_PER_ROW);
    const offset = i.toString(16).padStart(8, "0");

    const hexParts: string[] = [];
    for (let j = 0; j < chunk.length; j += 2) {
      const pair = chunk[j].toString(16).padStart(2, "0") +
        (j + 1 < chunk.length ? chunk[j + 1].toString(16).padStart(2, "0") : "");
      hexParts.push(pair);
    }
    const hex = hexParts.join(" ");

    let ascii = "";
    for (let j = 0; j < chunk.length; j++) {
      const b = chunk[j];
      ascii += b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : ".";
    }

    rows.push({ offset, hex, ascii });
  }
  return rows;
}

function decodeSelectedBytes(bytes: Uint8Array, maxBytes: number = 8) {
  const interesting: { position: number; hex: string; decimal: number; char: string; label: string }[] = [];
  const seen = new Set<number>();

  const candidates = [
    { test: (b: number) => b >= 0x41 && b <= 0x5a, label: "Uppercase letter" },
    { test: (b: number) => b >= 0x61 && b <= 0x7a, label: "Lowercase letter" },
    { test: (b: number) => b >= 0x30 && b <= 0x39, label: "Digit character" },
    { test: (b: number) => b === 0x0a, label: "Newline" },
    { test: (b: number) => b === 0x20, label: "Space" },
    { test: (b: number) => b === 0x28 || b === 0x29, label: "Parenthesis" },
    { test: (b: number) => b === 0x3d, label: "Equals sign" },
    { test: (b: number) => b === 0x2b || b === 0x2d || b === 0x2a || b === 0x2f, label: "Math operator" },
    { test: (b: number) => b === 0x7b || b === 0x7d, label: "Curly brace" },
    { test: (b: number) => b === 0x5b || b === 0x5d, label: "Square bracket" },
    { test: (b: number) => b === 0x3b, label: "Semicolon" },
    { test: (b: number) => b === 0x3a, label: "Colon" },
    { test: (b: number) => b === 0x22 || b === 0x27, label: "Quote" },
    { test: (b: number) => b === 0x23, label: "Hash/comment" },
    { test: (b: number) => b === 0x09, label: "Tab" },
  ];

  for (const candidate of candidates) {
    if (interesting.length >= maxBytes) break;
    for (let i = 0; i < bytes.length && i < 256; i++) {
      if (seen.has(bytes[i])) continue;
      if (candidate.test(bytes[i])) {
        const b = bytes[i];
        seen.add(b);
        interesting.push({
          position: i,
          hex: b.toString(16).padStart(2, "0").toUpperCase(),
          decimal: b,
          char: b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : ".",
          label: candidate.label,
        });
        break;
      }
    }
  }

  return interesting;
}

export function HexDumpViewer() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [visibleRows, setVisibleRows] = useState(10);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const arr = new Uint8Array(reader.result as ArrayBuffer);
      setBytes(arr);
      setFileName(file.name);
      setVisibleRows(10);
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const rows = bytes ? formatHexDump(bytes) : [];
  const decodedBytes = bytes ? decodeSelectedBytes(bytes) : [];
  const totalRows = rows.length;
  const displayedRows = rows.slice(0, visibleRows);
  const hasMore = visibleRows < totalRows;

  return (
    <div className="my-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent">
            <path d="M2 2h8l4 4v8a1 1 0 01-1 1H3a1 1 0 01-1-1V2z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M10 2v4h4" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M5 9h6M5 11.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <h4 className="text-lg font-bold m-0">Interactive Hex Dump Viewer</h4>
      </div>

      <div
        className={`rounded-lg border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
          isDragging
            ? "border-accent bg-accent/10"
            : "border-white/20 hover:border-primary/40 hover:bg-white/5"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".py,.c,.h,.rs,.js,.ts,.jsx,.tsx,.go,.java,.cpp,.rb,.sh,.txt,.json,.html,.css,.toml,.yaml,.yml,.md,.xml,.sql,.r,.lua,.zig,.swift,.kt,.cs,.php,.pl,.ex,.exs,.hs,.ml,.lisp,.clj,.scala,.dart,.v,.nim,.asm,.s"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <div className="text-muted-foreground">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mx-auto mb-3 text-primary/60">
            <path d="M16 20V8m0 0l-4 4m4-4l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 20v4a2 2 0 002 2h16a2 2 0 002-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-sm mb-1">
            <span className="text-primary font-medium">Click to upload</span> or drag and drop a source file
          </p>
          <p className="text-xs text-muted-foreground/60">
            Python, C, Rust, JavaScript, Go, and other text files
          </p>
        </div>
      </div>

      {bytes && fileName && (
        <>
          <div className="mt-6 mb-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              <span className="text-primary font-medium">{fileName}</span>
              {" — "}
              {bytes.length.toLocaleString()} bytes ({totalRows} rows)
            </span>
            {bytes.length > 0 && (
              <button
                className="text-xs text-accent hover:text-accent/80 underline"
                onClick={() => {
                  setBytes(null);
                  setFileName(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div className="rounded-lg border border-white/10 bg-black/40 p-5 font-mono text-sm leading-relaxed overflow-x-auto">
            <div className="text-muted-foreground mb-3 text-xs uppercase tracking-wider font-sans">
              $ xxd {fileName}
            </div>
            <div className="flex flex-col gap-0.5">
              {displayedRows.map((row, i) => (
                <div key={i} className="flex gap-6 whitespace-nowrap">
                  <span className="text-muted-foreground select-none">{row.offset}:</span>
                  <span className="text-primary min-w-[39ch]">{row.hex}</span>
                  <span className="text-accent">{row.ascii}</span>
                </div>
              ))}
            </div>
            {hasMore && (
              <button
                className="mt-3 text-xs text-primary hover:text-primary/80 underline"
                onClick={() => setVisibleRows((v) => v + 20)}
              >
                Show more ({totalRows - visibleRows} rows remaining)
              </button>
            )}
          </div>

          {decodedBytes.length > 0 && (
            <>
              <p className="mt-6 mb-3 text-sm">
                Here are some interesting bytes from your file, decoded step by step:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-center border-collapse text-sm">
                  <thead>
                    <tr className="bg-primary/10 border-b border-primary/20">
                      <th className="p-3 border border-white/10 text-primary">What</th>
                      <th className="p-3 border border-white/10 text-primary">Hex</th>
                      <th className="p-3 border border-white/10 text-primary">Decimal</th>
                      <th className="p-3 border border-white/10 text-primary">ASCII</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decodedBytes.map((entry, i) => (
                      <tr key={i} className={`border-b border-white/10 ${i % 2 === 1 ? "bg-white/5" : ""}`}>
                        <td className="p-3 border border-white/10 text-muted-foreground">{entry.label}</td>
                        <td className="p-3 border border-white/10 font-mono font-bold text-accent">{entry.hex}</td>
                        <td className="p-3 border border-white/10 font-mono font-bold">{entry.decimal}</td>
                        <td className="p-3 border border-white/10 font-mono font-bold text-accent text-lg">
                          {entry.decimal < 0x20 || entry.decimal > 0x7e ? (
                            <span className="text-muted-foreground text-sm">(non-printable)</span>
                          ) : (
                            entry.char
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
