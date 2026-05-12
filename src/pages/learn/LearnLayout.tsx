import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { motion } from "framer-motion";

export function LearnLayout({ children, title, subtitle }: { children: ReactNode, title: string, subtitle?: string }) {
  return (
    <div className="flex pt-20 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <header className="mb-10">
            <h1 className="text-4xl md:text-5xl font-bold font-display text-glow mb-4">{title}</h1>
            {subtitle && <p className="text-xl text-muted-foreground">{subtitle}</p>}
          </header>
          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-accent hover:prose-a:text-accent/80">
            {children}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
