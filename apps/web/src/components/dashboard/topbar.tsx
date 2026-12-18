"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { reviews } from "@/lib/mock-reviews";
import { DashboardIcon } from "./dashboard-icons";

type TopbarProps = {
  onMenuClick: () => void;
};

export function Topbar({ onMenuClick }: TopbarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showAlerts, setShowAlerts] = useState(false);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) {
      return [];
    }

    return reviews.filter(
      (review) =>
        review.project.toLowerCase().includes(trimmed) ||
        review.chain.toLowerCase().includes(trimmed) ||
        review.reportId.toLowerCase().includes(trimmed),
    );
  }, [query]);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#1f2924] bg-[#0c0c0e]/90 px-4 backdrop-blur-md sm:h-16 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          aria-label="Open navigation menu"
          className="rounded-md p-2 text-[#9aaca1] transition-colors hover:bg-[#18181b] hover:text-emerald-400 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <DashboardIcon className="size-5" name="menu" />
        </button>
        <div className="relative w-full max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7a71]">
            <DashboardIcon className="size-4" name="search" />
          </span>
          <input
            aria-label="Search reviews"
            className="w-full rounded-lg border border-[#2a2a2c] bg-[#09090b] py-2 pl-10 pr-4 text-sm text-[#f2f0f3] outline-none transition-all placeholder:text-[#6b7a71] focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, chains, report IDs…"
            type="search"
            value={query}
          />
          {query.trim().length >= 2 ? (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-lg border border-[#2a2a2c] bg-[#0c0c0e] shadow-2xl">
              {matches.length === 0 ? (
                <p className="px-3 py-3 text-[13px] text-[#9aaca1]">
                  No reviews match “{query.trim()}”.
                </p>
              ) : (
                <ul>
                  {matches.map((review) => (
                    <li key={review.reportId}>
                      <button
                        className="flex w-full flex-col items-start gap-0.5 px-3 py-2.5 text-left transition-colors hover:bg-[#18181b]"
                        onClick={() => {
                          setQuery("");
                          router.push(
                            `/dashboard/reports?review=${review.reportId}`,
                          );
                        }}
                        type="button"
                      >
                        <span className="text-[13px] font-medium text-[#f2f0f3]">
                          {review.project}
                        </span>
                        <span className="text-[11px] text-[#9aaca1]">
                          {review.chain} · {review.risk}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className="ml-3 flex shrink-0 items-center gap-1 sm:gap-2">
        <Link
          className="hidden rounded-md border border-[#2a2a2c] px-3 py-1.5 text-[12px] font-medium text-[#c5d4cb] transition-colors hover:border-emerald-500/40 hover:text-emerald-300 sm:inline-flex"
          href="/dashboard/reviews/new"
        >
          New review
        </Link>
        <Link
          aria-label="Settings"
          className="rounded-md p-2 text-[#9aaca1] transition-colors hover:bg-[#18181b] hover:text-emerald-400"
          href="/dashboard/settings"
          title="Settings"
        >
          <DashboardIcon className="size-5" name="wallet" />
        </Link>
        <div className="relative">
          <button
            aria-expanded={showAlerts}
            aria-label="Notifications"
            className="relative rounded-md p-2 text-[#9aaca1] transition-colors hover:bg-[#18181b] hover:text-emerald-400"
            onClick={() => setShowAlerts((open) => !open)}
            type="button"
          >
            <DashboardIcon className="size-5" name="bell" />
            <span
              aria-hidden="true"
              className="absolute right-2 top-1.5 size-2 rounded-full bg-emerald-400"
            />
          </button>
          {showAlerts ? (
            <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-72 rounded-lg border border-[#2a2a2c] bg-[#0c0c0e] p-4 shadow-2xl">
              <p className="text-[13px] font-semibold text-[#f2f0f3]">
                You&apos;re all caught up
              </p>
              <p className="mt-1 text-[12px] leading-5 text-[#9aaca1]">
                No new alerts. Start a review to generate findings and
                notifications.
              </p>
              <Link
                className="mt-3 inline-flex text-[12px] font-medium text-emerald-400 hover:text-emerald-300"
                href="/dashboard/reviews/new"
                onClick={() => setShowAlerts(false)}
              >
                Start a review →
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
