import Link from "next/link";
import {
  Brain,
  PlusCircle,
  Target,
  Flame,
  BookOpen,
  TrendingUp,
  History,
  Clock,
  CheckCircle,
  BarChart3,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const recentQuizzes = [
  { topic: "Machine Learning", type: "mcq", score: 85, total: 10, time: "4m 30s", date: "Today, 2:15 PM" },
  { topic: "World History", type: "open_ended", score: 72, total: 10, time: "8m 12s", date: "Today, 10:30 AM" },
  { topic: "JavaScript", type: "mcq", score: 90, total: 15, time: "6m 18s", date: "Yesterday" },
  { topic: "Biology", type: "open_ended", score: 68, total: 10, time: "9m 05s", date: "Yesterday" },
  { topic: "Economics", type: "mcq", score: 78, total: 10, time: "5m 40s", date: "2 days ago" },
];

const topicStats = [
  { topic: "Science", quizzes: 12, avgScore: 82, color: "bg-emerald-500" },
  { topic: "Technology", quizzes: 8, avgScore: 88, color: "bg-blue-500" },
  { topic: "History", quizzes: 6, avgScore: 71, color: "bg-amber-500" },
  { topic: "Math", quizzes: 5, avgScore: 79, color: "bg-violet-500" },
  { topic: "Literature", quizzes: 3, avgScore: 65, color: "bg-rose-500" },
];

const weekData = [65, 72, 80, 75, 88, 85, 90];
const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ScoreBadge({ score }: { score: number }) {
  if (score >= 80) return <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">{score}%</Badge>;
  if (score >= 60) return <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">{score}%</Badge>;
  return <Badge className="bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400">{score}%</Badge>;
}

export default function DashboardPage() {
  const totalQuizzes = 34;
  const avgScore = 79;
  const streak = 7;
  const totalQuestions = 312;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Welcome row */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
              <p className="mt-1 text-muted-foreground">Welcome back! Keep up the great learning streak.</p>
            </div>
            <Link href="/create">
              <Button className="gap-2 rounded-xl font-semibold">
                <PlusCircle className="h-4 w-4" />
                New Quiz
              </Button>
            </Link>
          </div>

          {/* Stats cards */}
          <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: Brain, label: "Total Quizzes", value: totalQuizzes, color: "text-primary", bg: "bg-primary/10" },
              { icon: Target, label: "Avg. Score", value: `${avgScore}%`, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
              { icon: Flame, label: "Day Streak", value: `${streak} days`, color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-950/30" },
              { icon: BookOpen, label: "Questions Done", value: totalQuestions, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/30" },
            ].map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-5">
                <div className={`mb-3 inline-flex rounded-xl p-2.5 ${bg}`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Weekly performance chart */}
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-semibold">Weekly Performance</h2>
                <Badge variant="secondary" className="gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                  +11% this week
                </Badge>
              </div>
              <div className="flex items-end justify-between gap-2 h-40">
                {weekData.map((val, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-xs font-medium text-muted-foreground">{val}%</span>
                    <div
                      className="w-full rounded-t-lg bg-primary/80 transition-all hover:bg-primary"
                      style={{ height: `${(val / 100) * 120}px` }}
                    />
                    <span className="text-xs text-muted-foreground">{weekDays[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Streak calendar */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                <h2 className="font-semibold">{streak}-Day Streak</h2>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">You&apos;ve quizzed every day this week!</p>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: 28 }).map((_, i) => {
                  const active = i >= 21;
                  const today = i === 27;
                  return (
                    <div
                      key={i}
                      className={`h-7 rounded-md ${
                        today
                          ? "bg-primary ring-2 ring-primary ring-offset-2"
                          : active
                          ? "bg-primary/60"
                          : "bg-muted"
                      }`}
                    />
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded bg-primary/60" />Active</div>
                <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded bg-primary ring-1 ring-primary" />Today</div>
                <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded bg-muted" />Inactive</div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Recent quizzes */}
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-semibold">Recent Quizzes</h2>
                <Link href="/history">
                  <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                    <History className="h-3.5 w-3.5" />
                    View All
                  </Button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentQuizzes.map((quiz, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 rounded-xl border border-border p-3 hover:bg-accent transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      {quiz.type === "mcq" ? (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      ) : (
                        <BookOpen className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">{quiz.topic}</span>
                        <Badge variant="outline" className="shrink-0 text-xs">
                          {quiz.type === "mcq" ? "MCQ" : "Open"}
                        </Badge>
                      </div>
                      <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {quiz.time}
                        </span>
                        <span>{quiz.date}</span>
                      </div>
                    </div>
                    <ScoreBadge score={quiz.score} />
                  </div>
                ))}
              </div>
            </div>

            {/* Topic breakdown */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Topic Mastery</h2>
              </div>
              <div className="space-y-4">
                {topicStats.map(({ topic, quizzes, avgScore, color }) => (
                  <div key={topic}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium">{topic}</span>
                      <span className="text-muted-foreground">{avgScore}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={avgScore} className={`h-2 flex-1 [&>div]:${color}`} />
                      <span className="w-12 text-right text-xs text-muted-foreground">{quizzes} quizzes</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-muted/40 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-semibold">Top Subject</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  You excel in <span className="font-semibold text-foreground">Technology</span> with an 88% average!
                </p>
              </div>
            </div>
          </div>

          {/* CTA strip */}
          <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-bold text-lg">Ready for today&apos;s challenge?</h3>
                <p className="text-primary-foreground/80 text-sm mt-1">
                  Keep your streak going — take a new quiz now!
                </p>
              </div>
              <Link href="/create" className="shrink-0">
                <Button variant="secondary" className="gap-2 font-semibold">
                  <Brain className="h-4 w-4" />
                  Start Quiz
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
