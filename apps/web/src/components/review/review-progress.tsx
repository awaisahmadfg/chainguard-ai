"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type PipelineStep = {
  id: string;
  label: string;
  detail: string;
  progress: number;
};

const initialSteps: PipelineStep[] = [
  {
    id: "foundry-build",
    label: "Foundry build",
    detail: "Compiling contracts and resolving dependencies",
    progress: 0,
  },
  {
    id: "foundry-tests",
    label: "Foundry tests",
    detail: "Running unit and fuzz suites",
    progress: 0,
  },
  {
    id: "slither",
    label: "Slither scan",
    detail: "Static analysis for known vulnerability patterns",
    progress: 0,
  },
  {
    id: "rag",
    label: "RAG retrieval",
    detail: "Pulling similar findings and fix patterns",
    progress: 0,
  },
  {
    id: "ai",
    label: "AI security review",
    detail: "Ranking risks and drafting recommendations",
    progress: 0,
  },
];

type ReviewProgressProps = {
  reviewId: string;
};

export function ReviewProgress({ reviewId }: ReviewProgressProps) {
  const router = useRouter();
  const [steps, setSteps] = useState(initialSteps);
  const [isComplete, setIsComplete] = useState(false);
  const reportHref = `/dashboard/reports?review=${reviewId}`;
  const overall =
    steps.reduce((sum, step) => sum + step.progress, 0) / steps.length;

  useEffect(() => {
    let stepIndex = 0;
    const interval = window.setInterval(() => {
      setSteps((currentSteps) => {
        const nextSteps = currentSteps.map((step, index) => {
          if (index < stepIndex) {
            return { ...step, progress: 100 };
          }

          if (index === stepIndex) {
            const nextProgress = Math.min(step.progress + 20, 100);
            return { ...step, progress: nextProgress };
          }

          return step;
        });

        const activeStep = nextSteps[stepIndex];
        if (activeStep && activeStep.progress >= 100) {
          stepIndex += 1;
          if (stepIndex >= nextSteps.length) {
            window.clearInterval(interval);
            setIsComplete(true);
          }
        }

        return nextSteps;
      });
    }, 500);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isComplete) {
      return;
    }

    const timeout = window.setTimeout(() => {
      router.push(reportHref);
    }, 1800);

    return () => window.clearTimeout(timeout);
  }, [isComplete, reportHref, router]);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <header className="mb-8 text-center sm:text-left">
        <p className="font-mono text-[12px] text-emerald-400">
          Review · {reviewId}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-4xl">
          {isComplete ? "Analysis complete" : "Analyzing your contract"}
        </h1>
        <p className="mt-2 text-base leading-7 text-[#9aaca1]">
          {isComplete
            ? "Your risk report is ready. Opening it now…"
            : "Foundry, Slither, retrieval, and AI review are running in sequence."}
        </p>
      </header>

      <div className="mb-4 overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e] p-5">
        <div className="mb-2 flex items-center justify-between text-[12px]">
          <span className="font-medium text-[#c5d4cb]">Overall progress</span>
          <span className="font-mono text-emerald-400">
            {Math.round(overall)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[#18181b]">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{
              width: `${overall}%`,
              animation: isComplete ? undefined : "progress-glow 1.6s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-[#27272a] bg-[#0c0c0e] p-5 sm:p-6">
        {steps.map((step) => {
          const done = step.progress >= 100;
          const active = step.progress > 0 && step.progress < 100;

          return (
            <div
              className={`rounded-lg border px-4 py-3 transition-colors ${
                done
                  ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                  : active
                    ? "border-emerald-500/40 bg-[#121214]"
                    : "border-[#1f1f22] bg-[#0a0a0c]"
              }`}
              key={step.id}
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex size-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        done
                          ? "bg-emerald-500 text-black"
                          : active
                            ? "border border-emerald-400 text-emerald-400"
                            : "border border-[#3f3f46] text-[#6b7a71]"
                      }`}
                    >
                      {done ? "✓" : active ? "…" : ""}
                    </span>
                    <span className="text-[13px] font-medium text-[#f2f0f3]">
                      {step.label}
                    </span>
                  </div>
                  <p className="mt-1 pl-7 text-[12px] text-[#6b7a71]">
                    {step.detail}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[12px] text-[#9aaca1]">
                  {step.progress}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#18181b]">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${step.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {isComplete ? (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-6 py-3 text-[13px] font-semibold text-black transition hover:bg-emerald-400"
            href={reportHref}
          >
            View report
          </Link>
          <Link
            className="inline-flex items-center justify-center rounded-md border border-[#2a2a2c] px-6 py-3 text-[13px] font-medium text-[#f2f0f3] transition-colors hover:border-[#3f3f46]"
            href="/dashboard"
          >
            Back to overview
          </Link>
        </div>
      ) : null}
    </div>
  );
}
