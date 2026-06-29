import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Lock,
  Network,
  ShieldAlert,
  Fingerprint,
  Link2,
  Wrench,
} from "lucide-react";
import { topics } from "../data/topics";

const iconMap: Record<string, React.ReactNode> = {
  Lock: <Lock className="w-4 h-4" />,
  Network: <Network className="w-4 h-4" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4" />,
  Fingerprint: <Fingerprint className="w-4 h-4" />,
  Link: <Link2 className="w-4 h-4" />,
  Wrench: <Wrench className="w-4 h-4" />,
};

export function TopicNav() {
  const { topicId } = useParams();
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    topics.forEach((t) => {
      initial[t.id] = t.id === topicId;
    });
    return initial;
  });

  return (
    <div className="w-64 shrink-0 hidden lg:block">
      <div className="sticky top-20 h-[calc(100vh-6rem)] overflow-y-auto pr-2">
        <p className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Topics
        </p>
        <div className="space-y-0.5">
          {topics.map((topic) => (
            <div key={topic.id}>
              <button
                onClick={() =>
                  setExpanded((prev) => ({
                    ...prev,
                    [topic.id]: !prev[topic.id],
                  }))
                }
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  topicId === topic.id
                    ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span className="text-slate-500 dark:text-slate-400">{iconMap[topic.icon]}</span>
                <span className="flex-1 text-left">{topic.title}</span>
                {expanded[topic.id] ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {expanded[topic.id] && (
                <div className="ml-4 mt-0.5 space-y-0.5 border-l-2 border-slate-200 dark:border-slate-700 pl-3">
                  {topic.subtopics.map((sub) => {
                    const isActive = window.location.pathname === `/topics/${topic.id}/${sub.id}`;
                    return (
                      <Link
                        key={sub.id}
                        to={`/topics/${topic.id}/${sub.id}`}
                        className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
                          isActive
                            ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-medium"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                        }`}
                      >
                        {sub.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
