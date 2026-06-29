import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight, RotateCcw, Trophy, Target, Zap } from "lucide-react";
import { quizQuestions } from "../data/topics";

export function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: number; correct: boolean }[]>([]);

  const currentQuestion = quizQuestions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    setShowResult(true);
    const correct = index === currentQuestion.correctAnswer;
    if (correct) setScore((s) => s + 1);
    setAnswers((prev) => [...prev, { questionId: currentQuestion.id, correct }]);
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAnswered(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswered(false);
    setQuizComplete(false);
    setAnswers([]);
  };

  const progress = ((currentIndex + (answered ? 1 : 0)) / quizQuestions.length) * 100;

  if (quizComplete) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-6">
            <Trophy className="w-10 h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Quiz Complete!
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            You scored {score} out of {quizQuestions.length}
          </p>
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto relative">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-700" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percentage * 2.83} 283`}
                  className={percentage >= 70 ? "text-emerald-500" : percentage >= 50 ? "text-amber-500" : "text-rose-500"}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${percentage >= 70 ? "text-emerald-600 dark:text-emerald-400" : percentage >= 50 ? "text-amber-600 dark:text-amber-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {percentage}%
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2 mb-8 max-w-md mx-auto">
            {answers.map((a, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  a.correct
                    ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                }`}
              >
                {a.correct ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </div>
            ))}
          </div>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-colors shadow-lg shadow-emerald-500/25"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Question {currentIndex + 1} of {quizQuestions.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">
              Score: {score}
            </span>
          </div>
        </div>
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-8">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === currentQuestion.correctAnswer;
              let borderClass = "border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500";
              let bgClass = "bg-white dark:bg-slate-800";

              if (showResult) {
                if (isCorrectOption) {
                  borderClass = "border-emerald-500 dark:border-emerald-500";
                  bgClass = "bg-emerald-50 dark:bg-emerald-900/20";
                } else if (isSelected && !isCorrect) {
                  borderClass = "border-rose-500 dark:border-rose-500";
                  bgClass = "bg-rose-50 dark:bg-rose-900/20";
                } else {
                  borderClass = "border-slate-200 dark:border-slate-700 opacity-50";
                }
              } else if (isSelected) {
                borderClass = "border-emerald-500 dark:border-emerald-500";
                bgClass = "bg-emerald-50 dark:bg-emerald-900/20";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${borderClass} ${bgClass}`}
                >
                  <div className={`flex items-center justify-center w-8 h-8 rounded-lg font-semibold text-sm shrink-0 ${
                    showResult
                      ? isCorrectOption
                        ? "bg-emerald-500 text-white"
                        : isSelected && !isCorrect
                        ? "bg-rose-500 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                      : isSelected
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-slate-900 dark:text-white font-medium">{option}</span>
                  {showResult && isCorrectOption && (
                    <Check className="w-5 h-5 text-emerald-500 ml-auto shrink-0" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <X className="w-5 h-5 text-rose-500 ml-auto shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <div className={`p-4 rounded-xl border ${
                isCorrect
                  ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50"
                  : "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800/50"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect ? (
                    <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <X className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  )}
                  <span className={`font-semibold ${
                    isCorrect ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"
                  }`}>
                    {isCorrect ? "Correct!" : "Incorrect"}
                  </span>
                </div>
                {!isCorrect && (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    The correct answer is: {currentQuestion.options[currentQuestion.correctAnswer]}
                  </p>
                )}
              </div>
              <button
                onClick={handleNext}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors shadow-lg shadow-emerald-500/25"
              >
                {currentIndex < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
