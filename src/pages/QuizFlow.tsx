import { useState, useEffect } from "react";
import { generateQuizQuestions, QuizQuestion, Difficulty } from "@/lib/quiz-engine";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RotateCcw, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";
import { Link } from "wouter";

type QuizState = 'setup' | 'playing' | 'results';

export default function QuizFlow() {
  const [state, setState] = useState<QuizState>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]); // true if correct
  
  // Setup state
  const [topics, setTopics] = useState<string[]>(['binary', 'hex']);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [count, setCount] = useState(5);

  const startQuiz = () => {
    if (topics.length === 0) return alert("Select at least one topic!");
    const generated = generateQuizQuestions(count, topics, difficulty);
    setQuestions(generated);
    setCurrentIndex(0);
    setAnswers([]);
    setState('playing');
  };

  const handleAnswer = (isCorrect: boolean) => {
    setAnswers(prev => [...prev, isCorrect]);
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        finishQuiz();
      }
    }, 1500); // Wait 1.5s to show feedback before moving on
  };

  const finishQuiz = () => {
    setState('results');
    const score = answers.filter(Boolean).length;
    const percentage = score / questions.length;
    if (percentage >= 0.7) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#ff003c', '#7000ff']
      });
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center relative">
      <AnimatePresence mode="wait">
        {state === 'setup' && (
          <QuizSetup 
            key="setup" 
            topics={topics} setTopics={setTopics}
            difficulty={difficulty} setDifficulty={setDifficulty}
            count={count} setCount={setCount}
            onStart={startQuiz}
          />
        )}
        {state === 'playing' && (
          <QuizActive 
            key="playing"
            question={questions[currentIndex]}
            progress={{ current: currentIndex + 1, total: questions.length }}
            onAnswer={handleAnswer}
          />
        )}
        {state === 'results' && (
          <QuizResults 
            key="results"
            score={answers.filter(Boolean).length}
            total={questions.length}
            onRestart={() => setState('setup')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function QuizSetup({ topics, setTopics, difficulty, setDifficulty, count, setCount, onStart }: any) {
  const toggleTopic = (t: string) => {
    if (topics.includes(t)) setTopics(topics.filter((x:string) => x !== t));
    else setTopics([...topics, t]);
  };

  const topicOptions = [
    { id: 'binary', label: 'Binary' },
    { id: 'hex', label: 'Hexadecimal' },
    { id: 'octal', label: 'Octal' },
    { id: 'bitwise', label: 'Bitwise Operators' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
      className="glass-panel w-full max-w-2xl p-8 rounded-3xl"
    >
      <h2 className="text-4xl font-display font-bold text-glow mb-8 text-center">Configure Quiz</h2>
      
      <div className="space-y-8">
        <div>
          <label className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3 block">Topics</label>
          <div className="flex flex-wrap gap-3">
            {topicOptions.map(t => (
              <button
                key={t.id}
                onClick={() => toggleTopic(t.id)}
                className={cn(
                  "px-4 py-2 rounded-xl border transition-all font-medium",
                  topics.includes(t.id) 
                    ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(0,240,255,0.2)]" 
                    : "bg-black/30 border-white/10 text-muted-foreground hover:border-white/30"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3 block">Difficulty</label>
          <div className="flex gap-3">
            {['easy', 'medium', 'hard'].map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={cn(
                  "flex-1 py-3 rounded-xl border transition-all font-medium capitalize",
                  difficulty === d 
                    ? d === 'hard' ? "bg-destructive/20 border-destructive text-destructive shadow-[0_0_15px_rgba(255,0,0,0.2)]"
                      : d === 'medium' ? "bg-accent/20 border-accent text-accent shadow-[0_0_15px_rgba(255,0,60,0.2)]"
                      : "bg-success/20 border-success text-success shadow-[0_0_15px_rgba(0,255,100,0.2)]"
                    : "bg-black/30 border-white/10 text-muted-foreground hover:border-white/30"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3 block">Questions</label>
          <div className="flex gap-3">
            {[5, 10, 20].map(c => (
              <button
                key={c}
                onClick={() => setCount(c)}
                className={cn(
                  "flex-1 py-3 rounded-xl border transition-all font-medium",
                  count === c 
                    ? "bg-white/10 border-white text-white" 
                    : "bg-black/30 border-white/10 text-muted-foreground hover:border-white/30"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={onStart}
          className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-xl hover:bg-primary/90 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all"
        >
          Start Challenge
        </button>
      </div>
    </motion.div>
  );
}

function QuizActive({ question, progress, onAnswer }: { question: QuizQuestion, progress: any, onAnswer: (c:boolean)=>void }) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle'|'correct'|'wrong'>('idle');

  // Reset when question changes
  useEffect(() => {
    setInput('');
    setStatus('idle');
  }, [question]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle' || !input.trim()) return;

    // Normalize answer (lowercase, remove 0b/0x spaces)
    const cleanAnswer = input.trim().toLowerCase().replace(/^(0b|0x|0o)/, '');
    const cleanCorrect = question.correctAnswer.toLowerCase();

    const isCorrect = cleanAnswer === cleanCorrect;
    setStatus(isCorrect ? 'correct' : 'wrong');
    onAnswer(isCorrect);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
      className="w-full max-w-3xl"
    >
      <div className="flex justify-between items-center mb-8">
        <span className="text-muted-foreground font-mono">Question {progress.current} / {progress.total}</span>
        <div className="w-full max-w-xs h-2 bg-black/50 rounded-full overflow-hidden ml-4">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${(progress.current / progress.total) * 100}%` }}
          />
        </div>
      </div>

      <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
        {/* Status Background Flash */}
        <AnimatePresence>
          {status === 'correct' && (
            <motion.div initial={{opacity:0}} animate={{opacity:0.1}} exit={{opacity:0}} className="absolute inset-0 bg-success pointer-events-none" />
          )}
          {status === 'wrong' && (
            <motion.div initial={{opacity:0}} animate={{opacity:0.1}} exit={{opacity:0}} className="absolute inset-0 bg-destructive pointer-events-none" />
          )}
        </AnimatePresence>

        <h3 className="text-3xl md:text-4xl font-mono font-medium leading-relaxed mb-10 text-center">
          {question.prompt}
        </h3>

        <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={status !== 'idle'}
            autoFocus
            placeholder="Type your answer..."
            className={cn(
              "w-full bg-black/40 border-2 rounded-2xl py-4 px-6 font-mono text-2xl text-center focus:outline-none transition-all",
              status === 'idle' ? "border-white/20 focus:border-primary focus:ring-4 focus:ring-primary/20 text-white" :
              status === 'correct' ? "border-success text-success bg-success/10" :
              "border-destructive text-destructive bg-destructive/10"
            )}
          />
          
          <AnimatePresence>
            {status !== 'idle' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center"
              >
                {status === 'correct' ? (
                  <div className="flex items-center justify-center gap-2 text-success font-bold text-xl">
                    <Check className="w-6 h-6" /> Correct!
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2 text-destructive font-bold text-xl">
                      <X className="w-6 h-6" /> Incorrect
                    </div>
                    <p className="text-muted-foreground font-mono">
                      Correct answer: <span className="text-white font-bold">{question.correctAnswer}</span>
                    </p>
                  </div>
                )}
                <p className="text-sm text-muted-foreground mt-4 opacity-70">{question.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
}

function QuizResults({ score, total, onRestart }: any) {
  const percentage = Math.round((score / total) * 100);
  
  let message = "Keep Practicing!";
  let color = "text-accent";
  if (percentage >= 90) { message = "Absolute Hacker!"; color = "text-primary text-glow"; }
  else if (percentage >= 70) { message = "Solid Performance!"; color = "text-success"; }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="glass-panel w-full max-w-xl p-10 rounded-3xl text-center"
    >
      <h2 className="text-2xl font-semibold text-muted-foreground uppercase tracking-widest mb-2">Quiz Complete</h2>
      <h1 className={cn("text-5xl font-display font-bold mb-8", color)}>{message}</h1>
      
      <div className="flex justify-center items-center gap-4 mb-10">
        <div className="text-8xl font-mono font-bold text-white">{score}</div>
        <div className="text-4xl text-muted-foreground font-mono mt-4">/ {total}</div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={onRestart}
          className="flex-1 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" /> Play Again
        </button>
        <Link 
          href="/learn/binary"
          className="flex-1 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 flex items-center justify-center gap-2"
        >
          Back to Lessons <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </motion.div>
  );
}
