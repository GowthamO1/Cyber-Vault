import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { SearchModal } from "./components/SearchModal";
import { HomePage } from "./pages/HomePage";
import { TopicPage } from "./pages/TopicPage";
import { QuizPage } from "./pages/QuizPage";
import { BlogPage } from "./pages/BlogPage";

function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
          <Navbar onSearchOpen={() => setSearchOpen(true)} />
          <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/topics/:topicId" element={<TopicPage />} />
              <Route path="/topics/:topicId/:subtopicId" element={<TopicPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:postId" element={<BlogPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
