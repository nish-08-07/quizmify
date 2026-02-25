"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Trophy,
  Brain,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  Home,
  Share2,
  TrendingUp,
  Target,
  Zap,
  BarChart3,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/navbar";

function getScoreEmoji(pct: number) {
  if (pct >= 90) return "🏆";
  if (pct >= 75) return "🎉";
  if (pct >= 60) return "👍";
  if (pct >= 40) return "💪";
  return "📚";
}

function getScoreLabel(pct: number) {
  if (pct >= 90) return "Outstanding!";
  if (pct >= 75) return "Great Job!";
  if (pct >= 60) return "Good Effort!";
  if (pct >= 40) return "Keep Practicing!";
  return "Room to Grow!";
}

function getScoreColor(pct: number) {
  if (pct >= 75) return "text-emerald-600 dark:text-emerald-400";
  if (pct >= 50) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") || "General Knowledge";
  const type = searchParams.get("type") || "mcq";
  const score = parseInt(searchParams.get("score") || "0");
  const total = parseInt(searchParams.get("total") || "10");
  const time = parseInt(searchParams.get("time") || "0");

  const isMCQ = type === "mcq";
  const pct = isMCQ ? Math.round((score / total) * 100) : score;
  const correct = isMCQ ? score : Math.round((score / 100) * total);
  const wrong = isMCQ ? total - score : total - correct;
  const avgTimePerQuestion = Math.round(time / total);

  const formatTime = (s: number) => {
    if (s < 60) return `${s}s`;
    return `${Math.floor(s / 60)}m ${s % 60}s`;
  };

  const breakdownItems = [
    {
      icon: CheckCircle,
      label: isMCQ ? "Correct Answers" : "Questions Completed",
      value: isMCQ ? `${correct}/${total}` : `${total}/${total}`,
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
    },
    {
      icon: isMCQ ? XCircle : Target,
      label: isMCQ ? "Wrong Answers" : "Average Score",
      value: isMCQ ? `${wrong}/${total}` : `${score}%`,
      color: isMCQ ? "text-rose-600" : "text-blue-600",
      bg: isMCQ ? "bg-rose-50 dark:bg-rose-950/30" : "bg-blue-50 dark:bg-blue-950/30",
    },
    {
      icon: Clock,
      label: "Total Time",
      value: formatTime(time),
      color: "text-amber-600",
      bg: "bg-amber-50 dark:bg-amber-950/30",
    },
    {
      icon: Zap,
      label: "Avg. Per Question",
      value: formatTime(avgTimePerQuestion),
      color: "text-violet-600",
      bg: "bg-violet-50 dark:bg-violet-950/30",
    },
  ];

  const strengths = pct >= 60 ? [
    "Strong conceptual understanding",
    "Good recall of key terms",
    "Consistent performance throughout",
  ] : [];

  const improvements = pct < 80 ? [
    "Review foundational concepts",
    "Practice with more questions",
    "Focus on areas with wrong answers",
  ] : [];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          {/* Score header */}
          <div className="mb-8 text-center">
            <div className="mb-4 text-6xl">{getScoreEmoji(pct)}</div>
            <h1 className="text-2xl font-bold sm:text-3xl">{getScoreLabel(pct)}</h1>
            <p className="mt-2 text-muted-foreground">
              You completed the{" "}
              <span className="font-semibold text-foreground">{topic}</span> quiz
            </p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <Badge variant="secondary">{isMCQ ? "Multiple Choice" : "Open Ended"}</Badge>
              <span className="text-sm text-muted-foreground">{total} questions</span>
            </div>
          </div>

          {/* Big score circle */}
          <div className="mb-8 flex justify-center">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-8 border-border bg-card shadow-lg">
              <div className="absolute inset-0 rounded-full">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="8" className="text-border" />
                  <circle
                    cx="50" cy="50" r="44" fill="none" strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 44}`}
                    strokeDashoffset={`${2 * Math.PI * 44 * (1 - pct / 100)}`}
                    strokeLinecap="round"
                    className={pct >= 75 ? "text-emerald-500" : pct >= 50 ? "text-amber-500" : "text-rose-500"}
                    stroke="currentColor"
                  />
                </svg>
              </div>
              <div className="z-10 text-center">
                <div className={`text-3xl font-extrabold ${getScoreColor(pct)}`}>{pct}%</div>
                <div className="text-xs text-muted-foreground">score</div>
              </div>
            </div>
          </div>

          {/* Score bar */}
          <div className="mb-8 rounded-2xl border border-border bg-card p-5">
            <div className="mb-2 flex items-center justify-between text-sm font-medium">
              <span>Performance</span>
              <span className={getScoreColor(pct)}>{pct}%</span>
            </div>
            <Progress
              value={pct}
              className={`h-3 ${pct >= 75 ? "[&>div]:bg-emerald-500" : pct >= 50 ? "[&>div]:bg-amber-500" : "[&>div]:bg-rose-500"}`}
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="mb-8 grid grid-cols-2 gap-4">
            {breakdownItems.map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-4">
                <div className={`mb-2 inline-flex rounded-xl p-2 ${bg}`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div className="text-xl font-bold">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          {/* Insights */}
          {(strengths.length > 0 || improvements.length > 0) && (
            <div className="mb-8 space-y-4">
              {strengths.length > 0 && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/20">
                  <div className="mb-3 flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
                    <TrendingUp className="h-4 w-4" />
                    Strengths
                  </div>
                  <ul className="space-y-1.5">
                    {strengths.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                        <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {improvements.length > 0 && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/20">
                  <div className="mb-3 flex items-center gap-2 font-semibold text-amber-700 dark:text-amber-400">
                    <Target className="h-4 w-4" />
                    Areas to Improve
                  </div>
                  <ul className="space-y-1.5">
                    {improvements.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-amber-700 dark:text-amber-400">
                        <BarChart3 className="h-3.5 w-3.5 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={`/create?type=${type}`} className="flex-1">
              <Button className="h-12 w-full gap-2 rounded-xl font-semibold">
                <RotateCcw className="h-4 w-4" />
                Retry Quiz
              </Button>
            </Link>
            <Link href="/create" className="flex-1">
              <Button variant="outline" className="h-12 w-full gap-2 rounded-xl font-semibold">
                <Brain className="h-4 w-4" />
                New Topic
              </Button>
            </Link>
          </div>
          <div className="mt-3 flex gap-3">
            <Link href="/dashboard" className="flex-1">
              <Button variant="ghost" className="h-11 w-full gap-2 rounded-xl text-sm">
                <Home className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/history" className="flex-1">
              <Button variant="ghost" className="h-11 w-full gap-2 rounded-xl text-sm">
                <BookOpen className="h-4 w-4" />
                History
              </Button>
            </Link>
            <Button variant="ghost" className="h-11 flex-1 gap-2 rounded-xl text-sm" onClick={() => navigator.share?.({ title: "My Quizmify Score", text: `I scored ${pct}% on ${topic}! 🧠` })}>
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Trophy className="mx-auto mb-4 h-10 w-10 animate-pulse text-primary" />
          <p className="text-muted-foreground">Calculating results...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
