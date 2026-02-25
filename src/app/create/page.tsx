"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Brain, BookOpen, FileText, Loader2, ChevronRight, Sparkles, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { cn } from "@/lib/utils";

type QuizType = "mcq" | "open_ended";

const topicSuggestions = [
  "World History",
  "Machine Learning",
  "Human Biology",
  "Python Programming",
  "Classical Music",
  "Climate Change",
  "JavaScript",
  "Ancient Rome",
  "Quantum Physics",
  "Economics",
];

const questionCounts = [5, 10, 15, 20];

export default function CreateQuizPage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [quizType, setQuizType] = useState<QuizType>("mcq");
  const [questionCount, setQuestionCount] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    // Simulate AI generation delay then navigate
    setTimeout(() => {
      const path =
        quizType === "mcq"
          ? `/quiz/mcq?topic=${encodeURIComponent(topic)}&count=${questionCount}`
          : `/quiz/open-ended?topic=${encodeURIComponent(topic)}&count=${questionCount}`;
      router.push(path);
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
                <Brain className="h-7 w-7 text-primary-foreground" />
              </div>
            </div>
            <Badge variant="secondary" className="mb-3 gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI Quiz Generator
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Create a New Quiz
            </h1>
            <p className="mt-3 text-muted-foreground">
              Enter any topic and our AI will generate tailored questions for you in seconds.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Topic input */}
              <div className="space-y-3">
                <Label htmlFor="topic" className="text-sm font-semibold">
                  Quiz Topic
                </Label>
                <Input
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., World War II, React Hooks, Photosynthesis..."
                  className="h-12 rounded-xl text-base"
                  disabled={isGenerating}
                  required
                />
                {/* Suggestions */}
                <div className="flex flex-wrap gap-2">
                  {topicSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setTopic(suggestion)}
                      disabled={isGenerating}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quiz type */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Quiz Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuizType("mcq")}
                    disabled={isGenerating}
                    className={cn(
                      "relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all",
                      quizType === "mcq"
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-background hover:border-primary/40 hover:bg-accent"
                    )}
                  >
                    <div className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl",
                      quizType === "mcq" ? "bg-primary/10" : "bg-muted"
                    )}>
                      <BookOpen className={cn("h-5 w-5", quizType === "mcq" ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Multiple Choice</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">4 options per question</div>
                    </div>
                    {quizType === "mcq" && (
                      <div className="absolute right-3 top-3 h-4 w-4 rounded-full bg-primary" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuizType("open_ended")}
                    disabled={isGenerating}
                    className={cn(
                      "relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all",
                      quizType === "open_ended"
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-background hover:border-primary/40 hover:bg-accent"
                    )}
                  >
                    <div className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl",
                      quizType === "open_ended" ? "bg-primary/10" : "bg-muted"
                    )}>
                      <FileText className={cn("h-5 w-5", quizType === "open_ended" ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Open Ended</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">Type your answers freely</div>
                    </div>
                    {quizType === "open_ended" && (
                      <div className="absolute right-3 top-3 h-4 w-4 rounded-full bg-primary" />
                    )}
                  </button>
                </div>
              </div>

              {/* Number of questions */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Number of Questions</Label>
                <div className="flex gap-3">
                  {questionCounts.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setQuestionCount(count)}
                      disabled={isGenerating}
                      className={cn(
                        "flex-1 rounded-xl border-2 py-2.5 text-sm font-semibold transition-all",
                        questionCount === count
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Info banner */}
              <div className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Our AI will generate{" "}
                  <span className="font-semibold text-foreground">
                    {questionCount} {quizType === "mcq" ? "multiple-choice" : "open-ended"} questions
                  </span>{" "}
                  about{" "}
                  <span className="font-semibold text-foreground">
                    {topic || "your chosen topic"}
                  </span>
                  . The process usually takes a few seconds.
                </p>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={!topic.trim() || isGenerating}
                className="h-12 w-full gap-2 rounded-xl text-base font-semibold"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating your quiz...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate Quiz
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Tips */}
          <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-5">
            <h3 className="mb-3 text-sm font-semibold">Tips for better quizzes</h3>
            <ul className="space-y-1.5">
              {[
                "Be specific — 'French Revolution causes' beats 'History'",
                "Use MCQ for fast review, Open-Ended for deep learning",
                "Start with 10 questions to get a feel for the topic",
                "Retry the same topic to get different question sets",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
