"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Clock,
  Brain,
  Trophy,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/navbar";
import { generateOpenEndedQuestions, type OpenEndedQuestion } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

type AnswerState = "unanswered" | "submitted" | "revealed";
type ScoreLevel = "excellent" | "good" | "partial" | "poor";

function scoreAnswer(userAnswer: string, question: OpenEndedQuestion): { level: ScoreLevel; score: number; matchedKeywords: string[] } {
  const lower = userAnswer.toLowerCase();
  const matched = question.keywords.filter((kw) => lower.includes(kw.toLowerCase()));
  const ratio = matched.length / question.keywords.length;

  let level: ScoreLevel = "poor";
  let score = 0;

  if (ratio >= 0.8) { level = "excellent"; score = 100; }
  else if (ratio >= 0.5) { level = "good"; score = 75; }
  else if (ratio >= 0.3) { level = "partial"; score = 50; }
  else { level = "poor"; score = Math.max(10, ratio * 100); }

  return { level, score, matchedKeywords: matched };
}

const scoreLevelConfig: Record<ScoreLevel, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  excellent: { label: "Excellent!", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800", icon: CheckCircle },
  good: { label: "Good Answer", color: "text-blue-700 dark:text-blue-400", bg: "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800", icon: CheckCircle },
  partial: { label: "Partially Correct", color: "text-amber-700 dark:text-amber-400", bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800", icon: AlertCircle },
  poor: { label: "Needs Improvement", color: "text-rose-700 dark:text-rose-400", bg: "bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800", icon: AlertCircle },
};

function OpenEndedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") || "General Knowledge";
  const count = parseInt(searchParams.get("count") || "10");

  const [questions] = useState<OpenEndedQuestion[]>(() => generateOpenEndedQuestions(topic, count));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [scores, setScores] = useState<(number | null)[]>(Array(count).fill(null));
  const [currentScore, setCurrentScore] = useState<ReturnType<typeof scoreAnswer> | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [questionTime, setQuestionTime] = useState(0);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + (answerState !== "unanswered" ? 1 : 0)) / questions.length) * 100;
  const avgScore = scores.filter(Boolean).length > 0
    ? Math.round(scores.filter((s): s is number => s !== null).reduce((a, b) => a + b, 0) / scores.filter(Boolean).length)
    : 0;

  useEffect(() => {
    const interval = setInterval(() => setTimeElapsed((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (answerState !== "unanswered") return;
    setQuestionTime(0);
    const interval = setInterval(() => setQuestionTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [currentIndex, answerState]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const handleSubmit = useCallback(() => {
    if (!userAnswer.trim()) return;
    const result = scoreAnswer(userAnswer, currentQuestion);
    setCurrentScore(result);
    setAnswerState("submitted");
    const newScores = [...scores];
    newScores[currentIndex] = result.score;
    setScores(newScores);
  }, [userAnswer, currentQuestion, scores, currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      router.push(
        `/results?topic=${encodeURIComponent(topic)}&type=open_ended&score=${avgScore}&total=${questions.length}&time=${timeElapsed}`
      );
      return;
    }
    setCurrentIndex((i) => i + 1);
    setUserAnswer("");
    setAnswerState("unanswered");
    setCurrentScore(null);
    setShowAnswer(false);
  }, [currentIndex, questions.length, router, topic, avgScore, timeElapsed]);

  const levelConfig = currentScore ? scoreLevelConfig[currentScore.level] : null;
  const LevelIcon = levelConfig?.icon ?? CheckCircle;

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
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">Open Ended</Badge>
                <span className="text-sm text-muted-foreground">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              {avgScore > 0 && (
                <div className="flex items-center gap-1 text-primary">
                  <span className="font-bold">{avgScore}%</span>
                  <span className="text-muted-foreground text-xs">avg</span>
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

          {/* Stat row */}
          <div className="mb-6 flex items-center gap-4 rounded-xl bg-muted/40 px-4 py-3">
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-muted-foreground">Answered:</span>
              <span className="font-semibold">{scores.filter(Boolean).length}/{questions.length}</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-muted-foreground">Time on question:</span>
              <span className="font-mono font-semibold">{questionTime}s</span>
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

            {/* Text area */}
            <Textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here... Be as detailed as you can."
              className="min-h-32 resize-none rounded-xl text-sm"
              disabled={answerState !== "unanswered"}
            />

            {/* Submit */}
            {answerState === "unanswered" && (
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={handleSubmit}
                  disabled={!userAnswer.trim()}
                  className="flex-1 gap-2 h-11 rounded-xl font-semibold"
                >
                  <Send className="h-4 w-4" />
                  Submit Answer
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAnswer(true);
                    setAnswerState("revealed");
                    const newScores = [...scores];
                    newScores[currentIndex] = 0;
                    setScores(newScores);
                  }}
                  className="gap-2 h-11 rounded-xl"
                >
                  <Lightbulb className="h-4 w-4" />
                  Reveal
                </Button>
              </div>
            )}

            {/* Score result */}
            {answerState === "submitted" && currentScore && levelConfig && (
              <div className={cn("mt-5 rounded-2xl border p-4", levelConfig.bg)}>
                <div className={cn("mb-2 flex items-center gap-2 font-semibold text-sm", levelConfig.color)}>
                  <LevelIcon className="h-4 w-4" />
                  {levelConfig.label} — {Math.round(currentScore.score)}%
                </div>
                {currentScore.matchedKeywords.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {currentScore.matchedKeywords.map((kw) => (
                      <span key={kw} className="rounded-full bg-white/50 dark:bg-white/10 px-2.5 py-0.5 text-xs font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="text-xs underline text-muted-foreground hover:text-foreground"
                >
                  {showAnswer ? "Hide" : "Show"} model answer
                </button>
              </div>
            )}

            {/* Model answer */}
            {(showAnswer || answerState === "revealed") && (
              <div className="mt-4 rounded-2xl border border-border bg-muted/30 p-4">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Model Answer
                </div>
                <p className="text-sm text-foreground leading-relaxed">{currentQuestion.answer}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {currentQuestion.keywords.map((kw) => (
                    <span key={kw} className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Next */}
            {answerState !== "unanswered" && (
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

          {/* Navigator */}
          <div className="mt-6 flex flex-wrap gap-2">
            {questions.map((_, i) => {
              const s = scores[i];
              const level = s !== null
                ? s >= 75 ? "good" : s >= 40 ? "partial" : "poor"
                : null;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold",
                    i === currentIndex && "ring-2 ring-primary ring-offset-2",
                    !level && "bg-muted text-muted-foreground",
                    level === "good" && "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
                    level === "partial" && "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
                    level === "poor" && "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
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

export default function OpenEndedPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Brain className="mx-auto mb-4 h-10 w-10 animate-pulse text-primary" />
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    }>
      <OpenEndedContent />
    </Suspense>
  );
}
