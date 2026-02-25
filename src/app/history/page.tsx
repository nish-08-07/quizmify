"use client";

import { useState } from "react";
import Link from "next/link";
import {
  History,
  Search,
  Filter,
  BookOpen,
  CheckCircle,
  Clock,
  RotateCcw,
  Trophy,
  Brain,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

const allHistory = [
  { id: 1, topic: "Machine Learning", type: "mcq" as const, score: 85, total: 10, time: "4m 30s", date: "Feb 24, 2026", timestamp: "2:15 PM" },
  { id: 2, topic: "World History", type: "open_ended" as const, score: 72, total: 10, time: "8m 12s", date: "Feb 24, 2026", timestamp: "10:30 AM" },
  { id: 3, topic: "JavaScript Fundamentals", type: "mcq" as const, score: 90, total: 15, time: "6m 18s", date: "Feb 23, 2026", timestamp: "9:45 PM" },
  { id: 4, topic: "Cell Biology", type: "open_ended" as const, score: 68, total: 10, time: "9m 05s", date: "Feb 23, 2026", timestamp: "3:20 PM" },
  { id: 5, topic: "Economics", type: "mcq" as const, score: 78, total: 10, time: "5m 40s", date: "Feb 22, 2026", timestamp: "7:10 PM" },
  { id: 6, topic: "Classical Music", type: "open_ended" as const, score: 55, total: 10, time: "11m 20s", date: "Feb 22, 2026", timestamp: "2:00 PM" },
  { id: 7, topic: "Quantum Physics", type: "mcq" as const, score: 60, total: 10, time: "7m 15s", date: "Feb 21, 2026", timestamp: "5:30 PM" },
  { id: 8, topic: "React Hooks", type: "mcq" as const, score: 95, total: 10, time: "4m 00s", date: "Feb 21, 2026", timestamp: "11:00 AM" },
  { id: 9, topic: "Ancient Rome", type: "open_ended" as const, score: 80, total: 10, time: "7m 45s", date: "Feb 20, 2026", timestamp: "8:30 PM" },
  { id: 10, topic: "Climate Change", type: "mcq" as const, score: 88, total: 15, time: "8m 20s", date: "Feb 20, 2026", timestamp: "4:15 PM" },
  { id: 11, topic: "Python Programming", type: "mcq" as const, score: 92, total: 20, time: "9m 10s", date: "Feb 19, 2026", timestamp: "7:00 PM" },
  { id: 12, topic: "Human Anatomy", type: "open_ended" as const, score: 63, total: 10, time: "12m 00s", date: "Feb 19, 2026", timestamp: "2:45 PM" },
];

type FilterType = "all" | "mcq" | "open_ended";

function ScorePill({ score }: { score: number }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold",
      score >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400" :
      score >= 60 ? "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400" :
      "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
    )}>
      {score}%
    </span>
  );
}

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = allHistory.filter((item) => {
    const matchSearch = item.topic.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || item.type === typeFilter;
    return matchSearch && matchType;
  });

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  const totalQuizzes = allHistory.length;
  const avgScore = Math.round(allHistory.reduce((sum, q) => sum + q.score, 0) / totalQuizzes);
  const bestScore = Math.max(...allHistory.map((q) => q.score));
  const mcqCount = allHistory.filter((q) => q.type === "mcq").length;

  // Group by date
  const grouped = displayed.reduce((acc, item) => {
    if (!acc[item.date]) acc[item.date] = [];
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, typeof displayed>);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <History className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-2xl font-bold sm:text-3xl">Quiz History</h1>
            </div>
            <p className="text-muted-foreground">Track all your past quiz attempts and performance.</p>
          </div>

          {/* Summary stats */}
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Brain, label: "Total", value: totalQuizzes, color: "text-primary", bg: "bg-primary/10" },
              { icon: Trophy, label: "Avg Score", value: `${avgScore}%`, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
              { icon: CheckCircle, label: "Best Score", value: `${bestScore}%`, color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-950/30" },
              { icon: BookOpen, label: "MCQ Taken", value: mcqCount, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/30" },
            ].map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-4">
                <div className={`mb-2 inline-flex rounded-lg p-2 ${bg}`}>
                  <Icon className={`h-4 w-4 ${color}`} />
                </div>
                <div className="text-xl font-bold">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by topic..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 rounded-xl h-11"
              />
            </div>
            <div className="flex gap-2">
              {(["all", "mcq", "open_ended"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setTypeFilter(f)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-xl border px-3 h-11 text-sm font-medium transition-colors",
                    typeFilter === f
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  )}
                >
                  <Filter className="h-3.5 w-3.5" />
                  {f === "all" ? "All" : f === "mcq" ? "MCQ" : "Open Ended"}
                </button>
              ))}
            </div>
          </div>

          {/* History list */}
          {Object.keys(grouped).length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <History className="mx-auto mb-4 h-10 w-10 text-muted-foreground/40" />
              <p className="font-medium">No quizzes found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters or take a new quiz.</p>
              <Link href="/create" className="mt-4 inline-block">
                <Button className="gap-2 mt-2">
                  <Brain className="h-4 w-4" />
                  Create Quiz
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([date, items]) => (
                <div key={date}>
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {date}
                  </div>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:shadow-sm"
                      >
                        {/* Icon */}
                        <div className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                          item.type === "mcq" ? "bg-primary/10" : "bg-blue-50 dark:bg-blue-950/30"
                        )}>
                          {item.type === "mcq" ? (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          ) : (
                            <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>

                        {/* Info */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate font-medium">{item.topic}</span>
                            <Badge variant="outline" className="shrink-0 text-xs">
                              {item.type === "mcq" ? "MCQ" : "Open Ended"}
                            </Badge>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {item.time}
                            </span>
                            <span>{item.total} questions</span>
                            <span>{item.timestamp}</span>
                          </div>
                        </div>

                        {/* Score + retry */}
                        <div className="flex shrink-0 items-center gap-3">
                          <ScorePill score={item.score} />
                          <Link
                            href={`/create?type=${item.type}`}
                            className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Retry
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Show more */}
          {filtered.length > 8 && !showAll && (
            <div className="mt-6 text-center">
              <Button
                variant="outline"
                className="gap-2 rounded-xl"
                onClick={() => setShowAll(true)}
              >
                <ChevronDown className="h-4 w-4" />
                Show {filtered.length - 8} more quizzes
              </Button>
            </div>
          )}

          {displayed.length > 0 && (
            <div className="mt-8 text-center text-sm text-muted-foreground">
              Showing {displayed.length} of {filtered.length} quizzes
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
