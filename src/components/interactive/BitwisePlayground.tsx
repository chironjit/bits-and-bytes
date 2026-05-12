import { useState } from "react";
import { BitDisplay } from "./BitDisplay";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

type Operator = '&' | '|' | '^' | '~' | '<<' | '>>';

export function BitwisePlayground() {
  const [a, setA] = useState<number>(12); // 00001100
  const [b, setB] = useState<number>(10); // 00001010
  const [op, setOp] = useState<Operator>('&');
  const [shiftAmt, setShiftAmt] = useState<number>(1);

  let result = 0;
  if (op === '&') result = a & b;
  if (op === '|') result = a | b;
  if (op === '^') result = a ^ b;
  if (op === '~') result = ~a;
  if (op === '<<') result = a << shiftAmt;
  if (op === '>>') result = a >> shiftAmt;

  // Mask to 8 bits for display
  result = result & 0xFF;

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl w-full max-w-3xl mx-auto my-8">
      <h3 className="font-display text-2xl font-bold mb-6 text-accent flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent text-sm">⚡</span>
        Bitwise Playground
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Operand A</label>
          <input 
            type="number" 
            value={a} 
            onChange={e => setA(Number(e.target.value))}
            className="w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4 font-mono text-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
            min="0" max="255"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Operator</label>
          <Select value={op} onValueChange={(value: string) => setOp(value as Operator)}>
            <SelectTrigger className="w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4 font-mono text-lg text-center focus:outline-none focus:ring-2 focus:ring-accent/50 text-accent font-bold h-auto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[hsl(var(--background))] border border-white/10">
              <SelectItem value="&" className="font-mono text-sm">AND (&amp;)</SelectItem>
              <SelectItem value="|" className="font-mono text-sm">OR (|)</SelectItem>
              <SelectItem value="^" className="font-mono text-sm">XOR (^)</SelectItem>
              <SelectItem value="~" className="font-mono text-sm">NOT (~)</SelectItem>
              <SelectItem value="<<" className="font-mono text-sm">Left Shift (&lt;&lt;)</SelectItem>
              <SelectItem value=">>" className="font-mono text-sm">Right Shift (&gt;&gt;)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {op !== '~' && op !== '<<' && op !== '>>' ? (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">Operand B</label>
            <input 
              type="number" 
              value={b} 
              onChange={e => setB(Number(e.target.value))}
              className="w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4 font-mono text-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
              min="0" max="255"
            />
          </div>
        ) : op === '<<' || op === '>>' ? (
           <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">Shift Amount</label>
            <input 
              type="number" 
              value={shiftAmt} 
              onChange={e => setShiftAmt(Number(e.target.value))}
              className="w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4 font-mono text-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
              min="1" max="7"
            />
          </div>
        ) : (
          <div className="opacity-30 pointer-events-none space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">Operand B (Ignored)</label>
            <input type="text" disabled value="-" className="w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4" />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-6 p-6 bg-black/40 rounded-xl border border-white/5">
        <BitDisplay value={a} bits={8} label="A" />
        
        <div className="text-2xl font-mono text-accent font-bold">
          {op} {op === '<<' || op === '>>' ? shiftAmt : ''}
        </div>
        
        {op !== '~' && op !== '<<' && op !== '>>' && (
          <BitDisplay value={b} bits={8} label="B" />
        )}
        
        <div className="w-full max-w-sm h-px bg-white/20 my-2"></div>
        
        <BitDisplay value={result} bits={8} label="Result" />
        
        <div className="text-sm font-mono bg-accent/20 text-accent px-4 py-1 rounded-full mt-2">
          Decimal Result: {result}
        </div>
      </div>
    </div>
  );
}
