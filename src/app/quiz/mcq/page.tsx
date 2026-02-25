"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  Brain,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/navbar";
import { generateMCQQuestions, type MCQQuestion } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

function MCQQuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") || "General Knowledge";
  const count = parseInt(searchParams.get("count") || "10");

  const [questions] = useState<MCQQuestion[]>(() => generateMCQQuestions(topic, count));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(count).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [questionTime, setQuestionTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + (selectedAnswer !== null ? 1 : 0)) / questions.length) * 100;
  const correctCount = answers.filter((a, i) => a === questions[i]?.correctIndex).length;

  // Total timer
  useEffect(() => {
    if (isFinished) return;
    const interval = setInterval(() => setTimeElapsed((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isFinished]);

  // Question timer
  useEffect(() => {
    if (selectedAnswer !== null) return;
    setQuestionTime(0);
    const interval = setInterval(() => setQuestionTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [currentIndex, selectedAnswer]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const handleSelect = useCallback(
    (index: number) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(index);
      setShowExplanation(true);
      const newAnswers = [...answers];
      newAnswers[currentIndex] = index;
      setAnswers(newAnswers);

      if (index === currentQuestion.correctIndex) {
        setStreak((s) => s + 1);
      } else {
        setStreak(0);
      }
    },
    [selectedAnswer, answers, currentIndex, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
      router.push(
        `/results?topic=${encodeURIComponent(topic)}&type=mcq&score=${correctCount + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0)}&total=${questions.length}&time=${timeElapsed}`
      );
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  }, [currentIndex, questions.length, router, topic, correctCount, selectedAnswer, currentQuestion, timeElapsed]);

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-6 sm:py-10">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Brain className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">{topic}</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary">MCQ</Badge>
                <span className="text-sm text-muted-foreground">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              {streak >= 2 && (
                <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <Zap className="h-4 w-4" />
                  <span className="font-bold">{streak}x</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="font-mono">{formatTime(timeElapsed)}</span>
              </div>
            </div>
          </div>

          {/* Progress */}
          <Progress value={progress} className="mb-8 h-2" />

          {/* Score tracker */}
          <div className="mb-6 flex items-center gap-4 rounded-xl bg-muted/40 px-4 py-3">
            <div className="flex items-center gap-1.5 text-sm">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {answers.filter((a, i) => a !== null && a === questions[i]?.correctIndex).length}
              </span>
              <span className="text-muted-foreground">correct</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5 text-sm">
              <XCircle className="h-4 w-4 text-rose-500" />
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                {answers.filter((a, i) => a !== null && a !== questions[i]?.correctIndex).length}
              </span>
              <span className="text-muted-foreground">wrong</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{questionTime}s</span>
            </div>
          </div>

          {/* Question card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-6">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
                Question {currentIndex + 1}
              </div>
              <h2 className="text-lg font-semibold leading-relaxed sm:text-xl">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, i) => {
                const isSelected = selectedAnswer === i;
                const isCorrect = i === currentQuestion.correctIndex;
                const showResult = selectedAnswer !== null;

                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={selectedAnswer !== null}
                    className={cn(
                      "w-full flex items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all duration-200",
                      !showResult && "hover:border-primary/50 hover:bg-primary/5 border-border bg-background",
                      showResult && isCorrect && "border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40",
                      showResult && isSelected && !isCorrect && "border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/40",
                      showResult && !isSelected && !isCorrect && "border-border bg-background opacity-60",
                      !showResult && "cursor-pointer active:scale-[0.99]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                        !showResult && "bg-muted text-muted-foreground",
                        showResult && isCorrect && "bg-emerald-500 text-white",
                        showResult && isSelected && !isCorrect && "bg-rose-500 text-white",
                        showResult && !isSelected && !isCorrect && "bg-muted text-muted-foreground"
                      )}
                    >
                      {optionLabels[i]}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrect && <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className={cn(
                "mt-5 rounded-2xl border p-4 text-sm",
                selectedAnswer === currentQuestion.correctIndex
                  ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                  : "border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/30"
              )}>
                <div className="mb-1.5 flex items-center gap-2 font-semibold">
                  {selectedAnswer === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400">Correct!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600" />
                      <span className="text-rose-700 dark:text-rose-400">Incorrect</span>
                    </>
                  )}
                </div>
                <p className="text-muted-foreground">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Next button */}
            {selectedAnswer !== null && (
              <div className="mt-6">
                <Button onClick={handleNext} className="w-full gap-2 h-12 rounded-xl text-base font-semibold">
                  {currentIndex + 1 >= questions.length ? (
                    <>
                      <Trophy className="h-5 w-5" />
                      View Results
                    </>
                  ) : (
                    <>
                      Next Question
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Question navigator */}
          <div className="mt-6 flex flex-wrap gap-2">
            {questions.map((_, i) => {
              const answered = answers[i] !== null;
              const correct = answered && answers[i] === questions[i]?.correctIndex;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-colors",
                    i === currentIndex && "ring-2 ring-primary ring-offset-2",
                    !answered && "bg-muted text-muted-foreground",
                    answered && correct && "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
                    answered && !correct && "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
                  )}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function MCQQuizPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Brain className="mx-auto mb-4 h-10 w-10 animate-pulse text-primary" />
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    }>
      <MCQQuizContent />
    </Suspense>
  );
}
