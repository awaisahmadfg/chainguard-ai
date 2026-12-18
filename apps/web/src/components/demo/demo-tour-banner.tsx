"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DEMO_TOUR_STORAGE_KEY } from "@/lib/auth-session";

const steps = [
  { href: "/dashboard/reviews/new", label: "1. Start a review", match: "new" },
  { href: "/dashboard/reports", label: "2. Read the report", match: "reports" },
  { href: "/dashboard/chat", label: "3. Ask the AI agent", match: "chat" },
  {
    href: "/dashboard/registry",
    label: "4. Browse the registry",
    match: "registry",
  },
] as const;

function isStepActive(pathname: string, match: string) {
  if (match === "new") {
    return pathname.includes("/reviews/new") || pathname.includes("/progress");
  }
  return pathname.includes(`/dashboard/${match}`);
}

export function DemoTourBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = window.localStorage.getItem(DEMO_TOUR_STORAGE_KEY);
    setVisible(dismissed !== "1");
  }, []);

  function dismiss() {
    window.localStorage.setItem(DEMO_TOUR_STORAGE_KEY, "1");
    setVisible(false);
  }

  if (!visible || pathname.includes("/dashboard/chat")) {
    return null;
  }

  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/[0.12] via-[#0c0c0e] to-[#0c0c0e] p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
            Getting started
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#f2f0f3]">
            Walk through your first security review
          </h2>
          <p className="mt-1 text-sm leading-6 text-[#9aaca1]">
            Follow these steps to submit a review, open findings, chat with the
            agent, and explore the risk registry.
          </p>
        </div>
        <button
          className="self-start rounded-md border border-[#2a2a2c] px-3 py-1.5 text-[12px] font-medium text-[#9aaca1] transition-colors hover:border-[#3f3f46] hover:text-[#f2f0f3] lg:self-center"
          onClick={dismiss}
          type="button"
        >
          Dismiss
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {steps.map((step) => {
          const active = isStepActive(pathname, step.match);

          return (
            <Link
              className={`rounded-md border px-3 py-2 text-[12px] font-medium transition-colors ${
                active
                  ? "border-emerald-500/55 bg-emerald-500/15 text-emerald-300"
                  : "border-[#2a2a2c] bg-[#09090b]/70 text-[#c5d4cb] hover:border-emerald-500/40 hover:text-emerald-300"
              }`}
              href={step.href}
              key={step.href}
            >
              {step.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
