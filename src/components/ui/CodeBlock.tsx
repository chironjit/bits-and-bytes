import { ReactNode } from "react";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/hljs/javascript";
import python from "react-syntax-highlighter/dist/esm/languages/hljs/python";
import go from "react-syntax-highlighter/dist/esm/languages/hljs/go";
import rust from "react-syntax-highlighter/dist/esm/languages/hljs/rust";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { useLang, type Lang } from "@/lib/language-context";
import { cn } from "@/lib/utils";

SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("rust", rust);

export type LangMap = Partial<Record<Lang, string>>;

interface CodeBlockProps {
  code?: string;
  language?: string;
  langs?: LangMap;
  children?: ReactNode;
}

const LANG_LABELS: Record<Lang, string> = {
  js: "JavaScript",
  py: "Python",
  go: "Go",
  rust: "Rust",
};

const LANG_TO_HLJS: Record<Lang, string> = {
  js: "javascript",
  py: "python",
  go: "go",
  rust: "rust",
};

const ALIAS_TO_HLJS: Record<string, string> = {
  js: "javascript",
  py: "python",
  go: "go",
  rust: "rust",
  javascript: "javascript",
  python: "python",
};

const LANG_ORDER: Lang[] = ["js", "py", "go", "rust"];

const highlighterCustomStyle: React.CSSProperties = {
  background: "transparent",
  padding: 0,
  margin: 0,
};

export function CodeBlock({ code, language = "javascript", langs, children }: CodeBlockProps) {
  const { lang, setLang } = useLang();

  if (langs) {
    const available = LANG_ORDER.filter((l) => langs[l] !== undefined);
    const activeLang: Lang = available.includes(lang) ? lang : available[0];
    const activeCode = langs[activeLang] ?? "";
    const hljsLang = LANG_TO_HLJS[activeLang];

    return (
      <div className="my-6 rounded-xl overflow-hidden border border-white/10 bg-black/50 shadow-lg">
        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-success/80" />
          </div>
          <div className="flex gap-1">
            {available.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-mono font-medium transition-all",
                  activeLang === l
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
          <SyntaxHighlighter
            language={hljsLang}
            style={atomOneDark}
            customStyle={highlighterCustomStyle}
          >
            {activeCode}
          </SyntaxHighlighter>
        </div>
      </div>
    );
  }

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-white/10 bg-black/50 shadow-lg">
      <div className="flex items-center px-4 py-2 bg-white/5 border-b border-white/5">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-success/80" />
        </div>
        <span className="ml-4 text-xs font-mono text-muted-foreground">{language}</span>
      </div>
      <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
        {children ? (
          children
        ) : (
          <SyntaxHighlighter
            language={ALIAS_TO_HLJS[language] ?? language}
            style={atomOneDark}
            customStyle={highlighterCustomStyle}
          >
            {code ?? ""}
          </SyntaxHighlighter>
        )}
      </div>
    </div>
  );
}
