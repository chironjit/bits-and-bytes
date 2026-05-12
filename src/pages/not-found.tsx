import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center glass-panel p-12 rounded-3xl">
        <h1 className="text-8xl font-mono font-bold text-destructive mb-4 text-glow">404</h1>
        <p className="text-2xl text-muted-foreground mb-8">Page Not Found</p>
        <Link 
          href="/" 
          className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all font-medium inline-block"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
