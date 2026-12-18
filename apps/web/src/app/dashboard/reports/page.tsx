import { Suspense } from "react";
import { ReportDetail } from "@/components/reports/report-detail";

export default function ReportsPage() {
  return (
    <Suspense
      fallback={
        <div className="h-64 w-full animate-pulse rounded-xl border border-[#27272a] bg-[#0c0c0e]" />
      }
    >
      <ReportDetail />
    </Suspense>
  );
}
