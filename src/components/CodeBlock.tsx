import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlight = (text: string) => {
    const keywords = [
      "import", "from", "def", "return", "class", "if", "else", "for", "while", "try", "except", "with", "as", "const", "let", "var", "function", "async", "await", "export", "default", "true", "false", "null", "None", "print", "new", "this", "throw", "catch",
    ];
    const strings = text.split(/(".*?"|'.*?'|`.*?`)/g);
    return strings.map((part, i) => {
      if (part.startsWith('"') || part.startsWith("'") || part.startsWith("`")) {
        return <span key={i} className="text-emerald-400">{part}</span>;
      }
      const tokens = part.split(/(\b\w+\b|[{}()\[\];,]|#.*$)/gm);
      return tokens.map((token, j) => {
        const key = `${i}-${j}`;
        if (token.startsWith("#")) return <span key={key} className="text-slate-500">{token}</span>;
        if (keywords.includes(token)) return <span key={key} className="text-blue-400">{token}</span>;
        if (/^\d+$/.test(token)) return <span key={key} className="text-amber-400">{token}</span>;
        if (/^[{}()\[\];,]$/.test(token)) return <span key={key} className="text-slate-400">{token}</span>;
        return <span key={key}>{token}</span>;
      });
    });
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 dark:border-slate-600 my-4">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 dark:bg-slate-950 border-b border-slate-700 dark:border-slate-600">
        <span className="text-xs font-medium text-slate-400 uppercase">{language}</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-900 dark:bg-slate-950 text-sm text-slate-300 p-4 overflow-x-auto">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
