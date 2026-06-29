import { useState, useEffect, useRef } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { topics } from "../data/topics";
import { blogPosts } from "../data/topics";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  path: string;
  type: "topic" | "subtopic" | "blog";
}

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const allResults: SearchResult[] = [];

    topics.forEach((topic) => {
      if (topic.title.toLowerCase().includes(q) || topic.description.toLowerCase().includes(q)) {
        allResults.push({
          id: topic.id,
          title: topic.title,
          description: topic.description,
          path: `/topics/${topic.id}`,
          type: "topic",
        });
      }
      topic.subtopics.forEach((sub) => {
        if (sub.title.toLowerCase().includes(q) || sub.description.toLowerCase().includes(q) || sub.content.toLowerCase().includes(q)) {
          allResults.push({
            id: sub.id,
            title: sub.title,
            description: sub.description,
            path: `/topics/${topic.id}/${sub.id}`,
            type: "subtopic",
          });
        }
      });
    });

    blogPosts.forEach((post) => {
      if (post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q) || post.content.toLowerCase().includes(q)) {
        allResults.push({
          id: `blog-${post.id}`,
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.id}`,
          type: "blog",
        });
      }
    });

    setResults(allResults.slice(0, 10));
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === "Enter" && results.length > 0) {
        e.preventDefault();
        navigate(results[selectedIndex].path);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex, navigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-700">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, articles, and concepts..."
            className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-lg outline-none"
          />
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 && query.length >= 2 && (
            <div className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
              No results found for "{query}"
            </div>
          )}
          {results.length === 0 && query.length < 2 && (
            <div className="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
              Start typing to search...
            </div>
          )}
          {results.map((result, index) => (
            <button
              key={result.id}
              onClick={() => {
                navigate(result.path);
                onClose();
              }}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                index === selectedIndex
                  ? "bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500"
                  : "hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-transparent"
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {result.type}
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white truncate">{result.title}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 truncate">{result.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
        <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-400 dark:text-slate-500 flex items-center gap-4">
          <span><kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Enter</kbd> to select</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
