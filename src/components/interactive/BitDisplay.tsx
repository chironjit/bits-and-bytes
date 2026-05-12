import { motion } from "framer-motion";

interface BitDisplayProps {
  value: number;
  bits?: number;
  label?: string;
}

export function BitDisplay({ value, bits = 8, label }: BitDisplayProps) {
  // Ensure value fits in the bits
  const maskedValue = value & ((1 << bits) - 1);
  const binaryStr = maskedValue.toString(2).padStart(bits, '0');
  
  return (
    <div className="flex flex-col items-center gap-2">
      {label && <span className="text-sm font-mono text-muted-foreground">{label}</span>}
      <div className="flex flex-wrap justify-center gap-0.5 sm:gap-1.5 md:gap-2">
        {binaryStr.split('').map((bit, i) => {
          const isOne = bit === '1';
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <motion.div 
                initial={false}
                animate={{
                  backgroundColor: isOne ? 'hsl(var(--primary) / 0.2)' : 'hsl(var(--muted) / 0.5)',
                  borderColor: isOne ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                  boxShadow: isOne ? '0 0 15px hsl(var(--primary) / 0.4)' : 'none'
                }}
                className="w-6 h-8 sm:w-8 sm:h-10 md:w-10 md:h-12 rounded-md border flex items-center justify-center font-mono font-bold text-xs sm:text-base md:text-lg"
              >
                <span className={isOne ? 'text-primary' : 'text-muted-foreground/40'}>
                  {bit}
                </span>
              </motion.div>
              <span className="text-[10px] text-muted-foreground/50 font-mono">
                {bits - 1 - i}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
