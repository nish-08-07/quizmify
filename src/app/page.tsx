import Link from "next/link";
import {
  Brain,
  Zap,
  BarChart3,
  BookOpen,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Users,
  Trophy,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const features = [
  {
    icon: Sparkles,
    title: "AI-Generated Questions",
    description:
      "Our AI creates unique, contextually-aware questions tailored to your chosen topic in seconds.",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: BookOpen,
    title: "Multiple Quiz Types",
    description:
      "Choose between multiple-choice for rapid recall or open-ended for deeper comprehension testing.",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description:
      "Track accuracy, time spent, and topic mastery with beautiful charts and performance breakdowns.",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description:
      "Get immediate results with explanations after each question to reinforce learning.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    icon: Clock,
    title: "Timed Challenges",
    description:
      "Optional timers add pressure and simulate real exam conditions to sharpen your focus.",
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/30",
  },
  {
    icon: Trophy,
    title: "Leaderboards & Streaks",
    description:
      "Compete, build daily streaks, and see how you rank among other learners globally.",
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
];

const stats = [
  { value: "50K+", label: "Quizzes Generated" },
  { value: "200K+", label: "Questions Created" },
  { value: "15K+", label: "Active Learners" },
  { value: "98%", label: "Satisfaction Rate" },
];

const steps = [
  {
    step: "01",
    title: "Choose a Topic",
    description: "Enter any subject, concept, or text you want to be quizzed on.",
  },
  {
    step: "02",
    title: "Configure Your Quiz",
    description: "Select quiz type, number of questions, and difficulty level.",
  },
  {
    step: "03",
    title: "AI Generates Questions",
    description: "Our AI creates tailored questions in seconds.",
  },
  {
    step: "04",
    title: "Test & Track Progress",
    description: "Take the quiz and review detailed performance analytics.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Medical Student",
    avatar: "SC",
    quote:
      "Quizmify transformed how I study for my board exams. The AI questions are surprisingly nuanced and clinically relevant.",
  },
  {
    name: "James Okafor",
    role: "Software Engineer",
    avatar: "JO",
    quote:
      "I use it daily to prep for technical interviews. The open-ended format forces me to actually explain concepts.",
  },
  {
    name: "Priya Sharma",
    role: "High School Teacher",
    avatar: "PS",
    quote:
      "I generate quizzes for my students in minutes. What used to take hours now takes seconds. Game changer.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6 gap-2 px-4 py-1.5 text-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Powered by Advanced AI
            </Badge>

            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="block">Master Any Topic with</span>
              <span className="mt-2 block gradient-brand-text">AI-Powered Quizzes</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Generate intelligent, personalized quizzes on any subject in seconds. Boost retention,
              track progress, and ace your goals with the power of AI.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/create">
                <Button size="lg" className="h-12 gap-2 px-8 text-base font-semibold shadow-lg">
                  <Brain className="h-5 w-5" />
                  Start Quizzing Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  View Dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["No credit card required", "Free forever plan", "1000+ topics covered"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Hero card preview */}
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Question 3 of 10
                </Badge>
              </div>

              <div className="mb-2 text-xs font-medium text-primary uppercase tracking-wide">
                Computer Science &mdash; MCQ
              </div>
              <h3 className="mb-6 text-lg font-semibold sm:text-xl">
                Which data structure uses LIFO (Last In, First Out) ordering?
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { label: "A", text: "Queue", correct: false },
                  { label: "B", text: "Stack", correct: true },
                  { label: "C", text: "Linked List", correct: false },
                  { label: "D", text: "Binary Tree", correct: false },
                ].map(({ label, text, correct }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                      correct
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "border-border bg-background hover:bg-accent"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        correct
                          ? "bg-emerald-500 text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {label}
                    </span>
                    {text}
                    {correct && <CheckCircle className="ml-auto h-4 w-4 text-emerald-500" />}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Time remaining: 0:42</span>
                <span className="flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  Score: 2/2 correct
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-extrabold gradient-brand-text sm:text-4xl">
                  {value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to learn smarter
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Quizmify combines AI generation with powerful learning tools to help you study
              more effectively than ever before.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description, color, bg }) => (
              <div
                key={title}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className={`mb-4 inline-flex rounded-xl p-3 ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <h3 className="mb-2 text-base font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              From topic to quiz in seconds
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, description }, i) => (
              <div key={step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="absolute left-1/2 top-6 hidden h-0.5 w-full translate-x-6 bg-border lg:block" />
                )}
                <div className="relative z-10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                  {step}
                </div>
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz Types */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Quiz Types</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Two ways to test yourself
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* MCQ Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-violet-50 to-purple-50 p-8 dark:from-violet-950/20 dark:to-purple-950/20">
              <div className="absolute right-0 top-0 h-48 w-48 translate-x-12 -translate-y-12 rounded-full bg-primary/10 blur-2xl" />
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Multiple Choice</Badge>
              <h3 className="mb-3 text-2xl font-bold">MCQ Quizzes</h3>
              <p className="mb-6 text-muted-foreground">
                Four options per question. Perfect for rapid knowledge testing, exam prep, and
                identifying knowledge gaps quickly.
              </p>
              <ul className="mb-8 space-y-2">
                {[
                  "Instant answer validation",
                  "Timer per question",
                  "Streak tracking",
                  "Detailed score breakdown",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/create?type=mcq">
                <Button className="gap-2">
                  Try MCQ Quiz
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Open-ended Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-blue-50 to-cyan-50 p-8 dark:from-blue-950/20 dark:to-cyan-950/20">
              <div className="absolute right-0 top-0 h-48 w-48 translate-x-12 -translate-y-12 rounded-full bg-blue-500/10 blur-2xl" />
              <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-950/50 dark:text-blue-400">Open Ended</Badge>
              <h3 className="mb-3 text-2xl font-bold">Open-Ended Quizzes</h3>
              <p className="mb-6 text-muted-foreground">
                Type your answers freely. Ideal for deeper comprehension testing and preparing for
                essays, interviews, or written exams.
              </p>
              <ul className="mb-8 space-y-2">
                {[
                  "AI-powered answer evaluation",
                  "Keyword matching",
                  "Similarity scoring",
                  "Self-assessment tools",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/create?type=open_ended">
                <Button variant="outline" className="gap-2">
                  Try Open-Ended Quiz
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Loved by learners worldwide
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {testimonials.map(({ name, role, avatar, quote }) => (
              <div
                key={name}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-4 flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-4 w-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{name}</div>
                    <div className="text-xs text-muted-foreground">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16">
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
            </div>
            <Users className="mx-auto mb-4 h-10 w-10 text-primary-foreground/80" />
            <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to learn smarter?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
              Join thousands of students, teachers, and professionals who use Quizmify to
              master new topics every day.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/create">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-12 gap-2 px-8 text-base font-semibold"
                >
                  <Brain className="h-5 w-5" />
                  Create Your First Quiz
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Explore Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
