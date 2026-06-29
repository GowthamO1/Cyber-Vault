import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Network,
  ShieldAlert,
  Fingerprint,
  Link2,
  Wrench,
  ArrowRight,
  Terminal,
  BookOpen,
  Zap,
  Globe,
  Search,
  Users,
  ChevronRight,
} from "lucide-react";
import { topics } from "../data/topics";

const topicIcons: Record<string, React.ReactNode> = {
  Lock: <Lock className="w-6 h-6" />,
  Network: <Network className="w-6 h-6" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6" />,
  Fingerprint: <Fingerprint className="w-6 h-6" />,
  Link: <Link2 className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
};

const topicColors: Record<string, string> = {
  cryptography: "from-emerald-500 to-teal-600",
  "network-security": "from-sky-500 to-blue-600",
  "cyber-attacks": "from-rose-500 to-red-600",
  authentication: "from-amber-500 to-orange-600",
  blockchain: "from-violet-500 to-purple-600",
  tools: "from-cyan-500 to-blue-600",
};

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-slate-100 to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950/30" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>Your Cybersecurity Knowledge Hub</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Master Cybersecurity
              <br />
              <span className="bg-gradient-to-r from-emerald-500 to-sky-500 bg-clip-text text-transparent">
                One Concept at a Time
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              A comprehensive learning platform covering cryptography, network security, cyber attacks, authentication, blockchain, and essential security tools.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/topics/cryptography"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-colors shadow-lg shadow-emerald-500/25"
              >
                <BookOpen className="w-5 h-5" />
                Start Learning
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors"
              >
                <Terminal className="w-5 h-5" />
                Take Quiz
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard icon={<BookOpen className="w-6 h-6" />} value="6" label="Core Topics" />
            <StatCard icon={<Terminal className="w-6 h-6" />} value="24" label="Sub-topics" />
            <StatCard icon={<Search className="w-6 h-6" />} value="15" label="Quiz Questions" />
            <StatCard icon={<Globe className="w-6 h-6" />} value="100%" label="Free Resource" />
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Explore Topics
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Dive deep into essential cybersecurity domains with clear explanations, code examples, and practical insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link
                  to={`/topics/${topic.id}`}
                  className="group block h-full p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${topicColors[topic.id]} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {topicIcons[topic.icon]}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    {topic.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    <span>{topic.subtopics.length} lessons</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why CyberVault?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Designed for students, professionals, and anyone curious about cybersecurity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="w-6 h-6" />}
              title="Comprehensive Content"
              description="In-depth explanations of cryptography, network security, attacks, and more with real-world examples."
            />
            <FeatureCard
              icon={<Terminal className="w-6 h-6" />}
              title="Code Examples"
              description="Practical code snippets in Python and JavaScript to illustrate security concepts."
            />
            <FeatureCard
              icon={<Search className="w-6 h-6" />}
              title="Quick Search"
              description="Instantly find any topic, sub-topic, or concept across the entire knowledge base."
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Interactive Quiz"
              description="Test your knowledge with 15 questions covering all major cybersecurity domains."
            />
            <FeatureCard
              icon={<Users className="w-6 h-6" />}
              title="For All Levels"
              description="Beginner-friendly explanations that scale to intermediate concepts and professional insights."
            />
            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Ethical Focus"
              description="All content is educational and emphasizes responsible, ethical security practices."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-3">
        {icon}
      </div>
      <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{value}</div>
      <div className="text-sm text-slate-600 dark:text-slate-400">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
