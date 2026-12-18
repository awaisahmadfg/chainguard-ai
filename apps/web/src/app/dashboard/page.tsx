import Link from "next/link";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { DashboardIcon } from "@/components/dashboard/dashboard-icons";
import { ReviewsTable } from "@/components/dashboard/reviews-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/ui/page-header";
import { reviews } from "@/lib/mock-reviews";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        actions={
          <>
            <Link
              className="inline-flex items-center justify-center rounded-md border border-[#2a2a2c] px-4 py-2.5 text-[13px] font-medium text-[#f2f0f3] transition-colors hover:border-emerald-500/45 hover:text-emerald-300"
              href="/dashboard/chat"
            >
              Ask AI agent
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-5 py-2.5 text-[13px] font-semibold text-black shadow-[0_0_18px_rgba(16,185,129,0.2)] transition hover:bg-emerald-400 active:scale-[0.98]"
              href="/dashboard/reviews/new"
            >
              New review
            </Link>
          </>
        }
        description="Monitor security posture, open recent reports, and launch your next contract review."
        eyebrow="Workspace"
        title="Overview"
      />

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<DashboardIcon className="size-4" name="reports" />}
          label="Total reviews"
          trend="+12%"
          trendLabel="vs last month"
          value="1,248"
        />
        <StatCard
          icon={<DashboardIcon className="size-4" name="risk" />}
          label="High-risk findings"
          tone="danger"
          trend="-3"
          trendLabel="this week"
          value="24"
        />
        <StatCard
          icon={<DashboardIcon className="size-4" name="shield" />}
          label="Avg. risk score"
          suffix="/ 10"
          value="8.4"
        />
        <StatCard
          icon={<DashboardIcon className="size-4" name="review" />}
          label="Registry entries"
          tone="success"
          trend="+18"
          trendLabel="published"
          value="392"
        />
      </section>

      <section className="mb-6 grid gap-4 lg:grid-cols-[1.4fr_0.85fr]">
        <div className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.08] to-[#0c0c0e] p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
            Next step
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#f2f0f3]">
            Run a review on your next contract
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#9aaca1]">
            Connect a GitHub repo or upload Solidity, choose your analysis
            pipeline, and get a ranked risk report with AI-assisted fixes.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              className="inline-flex rounded-md bg-emerald-500 px-4 py-2.5 text-[13px] font-semibold text-black transition hover:bg-emerald-400"
              href="/dashboard/reviews/new"
            >
              Start review
            </Link>
            <Link
              className="inline-flex rounded-md border border-[#2a2a2c] px-4 py-2.5 text-[13px] font-medium text-[#c5d4cb] transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
              href="/dashboard/reports"
            >
              Browse reports
            </Link>
          </div>
        </div>
        <ActivityFeed />
      </section>

      <ReviewsTable reviews={reviews} />
    </>
  );
}
