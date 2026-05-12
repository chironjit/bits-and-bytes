import { useState, useEffect } from "react";
import { BitDisplay } from "./BitDisplay";

export function UniversalConverter() {
  const [num, setNum] = useState<number>(42);
  
  const [inputs, setInputs] = useState({
    dec: "42",
    bin: "101010",
    hex: "2A",
    oct: "52"
  });

  const handleUpdate = (val: string, base: number) => {
    // strip prefixes
    let cleanVal = val.replace(/^(0b|0x|0o)/i, '');
    if (cleanVal === '') cleanVal = '0';

    const parsed = parseInt(cleanVal, base);
    if (!isNaN(parsed)) {
      setNum(parsed);
      setInputs({
        dec: parsed.toString(10),
        bin: parsed.toString(2),
        hex: parsed.toString(16).toUpperCase(),
        oct: parsed.toString(8)
      });
    } else {
      // Allow them to clear the field without breaking others immediately
      setInputs(prev => ({ ...prev, [getBaseKey(base)]: val }));
    }
  };

  const getBaseKey = (base: number) => {
    if (base === 2) return 'bin';
    if (base === 8) return 'oct';
    if (base === 16) return 'hex';
    return 'dec';
  }

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl w-full max-w-3xl mx-auto my-8 border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      
      <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm">🔄</span>
        Universal Base Converter
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 relative z-10">
        <InputGroup 
          label="Decimal (Base 10)" 
          value={inputs.dec} 
          onChange={(e) => handleUpdate(e.target.value, 10)} 
          prefix=""
        />
        <InputGroup 
          label="Binary (Base 2)" 
          value={inputs.bin} 
          onChange={(e) => handleUpdate(e.target.value, 2)} 
          prefix="0b"
          color="primary"
        />
        <InputGroup 
          label="Hexadecimal (Base 16)" 
          value={inputs.hex} 
          onChange={(e) => handleUpdate(e.target.value, 16)} 
          prefix="0x"
          color="accent"
        />
        <InputGroup 
          label="Octal (Base 8)" 
          value={inputs.oct} 
          onChange={(e) => handleUpdate(e.target.value, 8)} 
          prefix="0o"
        />
      </div>

      <div className="p-4 sm:p-6 bg-black/40 rounded-xl border border-white/5 flex flex-col items-center justify-center overflow-hidden">
        <h4 className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-4">Memory Representation (8-bit)</h4>
        <BitDisplay value={num} bits={8} />
      </div>
    </div>
  );
}

function InputGroup({ label, value, onChange, prefix, color = "default" }: any) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-muted-foreground">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono">
            {prefix}
          </span>
        )}
        <input 
          type="text"
          value={value}
          onChange={onChange}
          className={`w-full bg-black/30 border border-white/10 rounded-xl py-3 px-4 font-mono text-lg transition-all focus:outline-none focus:ring-2 focus:border-transparent ${prefix ? 'pl-10' : ''} ${
            color === 'primary' ? 'focus:ring-primary/50 text-primary' : 
            color === 'accent' ? 'focus:ring-accent/50 text-accent' : 
            'focus:ring-white/20 text-foreground'
          }`}
        />
      </div>
    </div>
  );
}
