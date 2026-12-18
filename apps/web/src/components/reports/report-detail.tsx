"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardIcon } from "@/components/dashboard/dashboard-icons";
import { AnalysisSidebar } from "./analysis-sidebar";
import { FindingsTable } from "./findings-table";
import { RecommendedFix } from "./recommended-fix";
import { SeverityCards } from "./severity-cards";

export function ReportDetail() {
  const searchParams = useSearchParams();
  const reviewId = searchParams.get("review") ?? "demo-7a9f";
  const [exportLabel, setExportLabel] = useState("Export PDF");
  const [isExporting, setIsExporting] = useState(false);

  async function handleExportPdf() {
    if (isExporting) {
      return;
    }

    setIsExporting(true);
    setExportLabel("Generating…");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    window.print();
    setExportLabel("Export PDF");
    setIsExporting(false);
  }

  return (
    <div className="w-full space-y-7">
      <section className="flex w-full flex-col gap-5 border-b border-[#1f1f22] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#2a2a2c] bg-[#121214] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9aaca1]">
              Risk report
            </span>
            <span className="rounded-md bg-[#18181b] px-2 py-0.5 font-mono text-[12px] text-[#9aaca1]">
              0x7a…9F2
            </span>
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[12px] text-emerald-400">
              {reviewId}
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-4xl">
            VaultCore.sol
          </h1>
          <p className="mt-2 text-sm text-[#9aaca1]">
            Ethereum · Completed analysis with ranked findings and fixes
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <div className="flex flex-col items-start rounded-lg border border-[#27272a] bg-[#0c0c0e] px-4 py-2.5 sm:items-end">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6b7a71]">
              Risk score
            </span>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-semibold tracking-[-0.02em] text-[#ffb4ab]">
                78
              </span>
              <span className="text-sm text-[#6b7a71]">/ 100</span>
            </div>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-md border border-[#2a2a2c] px-4 py-2.5 text-[13px] font-medium text-[#f2f0f3] transition-colors hover:border-emerald-500/45 hover:text-emerald-300"
            href="/dashboard/chat"
          >
            <DashboardIcon className="size-[18px]" name="ai" />
            Ask AI
          </Link>
          <button
            className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-[13px] font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isExporting}
            onClick={handleExportPdf}
            type="button"
          >
            <DashboardIcon className="size-[18px]" name="download" />
            {exportLabel}
          </button>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 space-y-6 lg:col-span-8">
          <SeverityCards />
          <FindingsTable />
          <RecommendedFix />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <AnalysisSidebar />
        </div>
      </div>
    </div>
  );
}
