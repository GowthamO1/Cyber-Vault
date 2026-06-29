import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, ArrowLeft, BookOpen, KeyRound, AlertTriangle, Lightbulb } from "lucide-react";
import { topics } from "../data/topics";
import { TopicNav } from "../components/TopicNav";
import { CodeBlock } from "../components/CodeBlock";

export function TopicPage() {
  const { topicId, subtopicId } = useParams<{ topicId: string; subtopicId?: string }>();
  const topic = topics.find((t) => t.id === topicId);
  const [readSubtopics, setReadSubtopics] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("readSubtopics");
    if (saved) {
      setReadSubtopics(new Set(JSON.parse(saved)));
    }
  }, []);

  const markAsRead = (id: string) => {
    setReadSubtopics((prev) => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem("readSubtopics", JSON.stringify([...next]));
      return next;
    });
  };

  if (!topic) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Topic not found</h1>
        <Link to="/" className="text-emerald-600 hover:text-emerald-700 font-medium">
          Back to home
        </Link>
      </div>
    );
  }

  const subtopic = subtopicId ? topic.subtopics.find((s) => s.id === subtopicId) : null;

  if (subtopicId && !subtopic) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Sub-topic not found</h1>
        <Link to={`/topics/${topicId}`} className="text-emerald-600 hover:text-emerald-700 font-medium">
          Back to {topic.title}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <TopicNav />
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          {subtopic ? (
            <motion.div
              key={subtopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl"
            >
              <Link
                to={`/topics/${topicId}`}
                className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to {topic.title}
              </Link>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {subtopic.title}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                {subtopic.description}
              </p>

              <div className="prose dark:prose-invert max-w-none">
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <BookOpen className="w-5 h-5 text-emerald-500" />
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Overview</h2>
                  </div>
                  <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                    {subtopic.content.split("\n\n").map((paragraph, i) => {
                      if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                        return (
                          <h3 key={i} className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-4">
                            {paragraph.replace(/\*\*/g, "")}
                          </h3>
                        );
                      }
                      if (paragraph.startsWith("- ")) {
                        const items = paragraph.split("\n").filter((line) => line.startsWith("- "));
                        return (
                          <ul key={i} className="space-y-2 ml-4">
                            {items.map((item, j) => (
                              <li key={j} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                <span>
                                  {item.replace("- ", "").split(/(\*\*.*?\*\*)/g).map((part, k) =>
                                    part.startsWith("**") && part.endsWith("**") ? (
                                      <strong key={k} className="text-slate-900 dark:text-white">
                                        {part.replace(/\*\*/g, "")}
                                      </strong>
                                    ) : (
                                      part
                                    )
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={i}>
                          {paragraph.split(/(\*\*.*?\*\*)/g).map((part, j) =>
                            part.startsWith("**") && part.endsWith("**") ? (
                              <strong key={j} className="text-slate-900 dark:text-white">
                                {part.replace(/\*\*/g, "")}
                              </strong>
                            ) : (
                              part
                            )
                          )}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {subtopic.codeExample && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <KeyRound className="w-5 h-5 text-emerald-500" />
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Code Example</h2>
                    </div>
                    <CodeBlock code={subtopic.codeExample} language="python" />
                  </div>
                )}

                <div className="mt-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-200 dark:border-emerald-800/50 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h2 className="text-lg font-semibold text-emerald-900 dark:text-emerald-300">Key Takeaways</h2>
                  </div>
                  <ul className="space-y-3">
                    {subtopic.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-800/50 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h2 className="text-lg font-semibold text-amber-900 dark:text-amber-300">Ethical Note</h2>
                  </div>
                  <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
                    All information on this platform is for educational purposes only. Always use security knowledge responsibly and only test techniques on systems you own or have explicit written permission to test.
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    onClick={() => markAsRead(subtopic.id)}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                      readSubtopics.has(subtopic.id)
                        ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                        : "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25"
                    }`}
                  >
                    <Check className="w-5 h-5" />
                    {readSubtopics.has(subtopic.id) ? "Completed" : "Mark as Read"}
                  </button>
                  {subtopicIndex(topic, subtopic.id) < topic.subtopics.length - 1 && (
                    <Link
                      to={`/topics/${topicId}/${topic.subtopics[subtopicIndex(topic, subtopic.id) + 1].id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                    >
                      Next Lesson
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="topic-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {topic.title}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl">
                {topic.description}
              </p>
              <div className="space-y-4">
                {topic.subtopics.map((sub, index) => {
                  const isRead = readSubtopics.has(sub.id);
                  return (
                    <Link
                      key={sub.id}
                      to={`/topics/${topicId}/${sub.id}`}
                      className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10"
                    >
                      <div className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 font-bold text-sm transition-colors ${
                        isRead
                          ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                      }`}>
                        {isRead ? <Check className="w-5 h-5" /> : index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1">
                          {sub.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {sub.description}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function subtopicIndex(topic: typeof topics[0], subtopicId: string) {
  return topic.subtopics.findIndex((s) => s.id === subtopicId);
}
