import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  Moon,
  Sun,
  Search,
  Menu,
  X,
  Home,
  BookOpen,
  HelpCircle,
  FileText,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { topics } from "../data/topics";

export function Navbar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xl hover:opacity-80 transition-opacity"
          >
            <Shield className="w-7 h-7 text-emerald-500" />
            <span>CyberVault</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" icon={<Home className="w-4 h-4" />} label="Home" />
            <NavLink to="/topics/cryptography" icon={<BookOpen className="w-4 h-4" />} label="Topics" />
            <NavLink to="/quiz" icon={<HelpCircle className="w-4 h-4" />} label="Quiz" />
            <NavLink to="/blog" icon={<FileText className="w-4 h-4" />} label="Blog" />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onSearchOpen}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <div className="px-4 py-3 space-y-1">
            <MobileNavLink to="/" label="Home" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/topics/cryptography" label="Topics" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/quiz" label="Quiz" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/blog" label="Blog" onClick={() => setMobileMenuOpen(false)} />
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
              <p className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Topics
              </p>
              {topics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    navigate(`/topics/${topic.id}`);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm"
                >
                  {topic.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
    >
      {icon}
      {label}
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-3 py-2 rounded-lg text-base font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
    >
      {label}
    </Link>
  );
}
