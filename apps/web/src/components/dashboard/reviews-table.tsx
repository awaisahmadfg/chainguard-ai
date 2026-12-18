import Link from "next/link";
import type { Review } from "@/lib/mock-reviews";
import { Badge } from "./badge";

const tableHeadings = [
  "Project",
  "Chain",
  "Risk",
  "Status",
  "Last reviewed",
  "",
] as const;

type ReviewsTableProps = {
  reviews: Review[];
};

export function ReviewsTable({ reviews }: ReviewsTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e]">
      <div className="flex items-center justify-between gap-3 border-b border-[#27272a] px-5 py-4 sm:px-6">
        <div>
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f2f0f3] sm:text-xl">
            Recent reviews
          </h3>
          <p className="mt-0.5 text-sm text-[#9aaca1]">
            Open a report to inspect findings and fixes
          </p>
        </div>
        <Link
          className="shrink-0 text-[13px] font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          href="/dashboard/reports"
        >
          View all
        </Link>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#27272a] bg-[#121214]">
              {tableHeadings.map((heading) => (
                <th
                  className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6b7a71] sm:px-6"
                  key={heading || "action"}
                  scope="col"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm text-[#f2f0f3]">
            {reviews.map((review, index) => (
              <tr
                className={`transition-colors hover:bg-[#121214] ${
                  index === reviews.length - 1
                    ? ""
                    : "border-b border-[#1f1f22]"
                }`}
                key={review.reportId}
              >
                <td className="px-5 py-3.5 font-medium sm:px-6">
                  {review.project}
                </td>
                <td className="px-5 py-3.5 text-[#9aaca1] sm:px-6">
                  {review.chain}
                </td>
                <td className="px-5 py-3.5 sm:px-6">
                  <Badge tone={review.riskTone}>{review.risk}</Badge>
                </td>
                <td className="px-5 py-3.5 sm:px-6">
                  <Badge tone={review.statusTone}>{review.status}</Badge>
                </td>
                <td className="px-5 py-3.5 text-[#9aaca1] sm:px-6">
                  {review.reviewedAt}
                </td>
                <td className="px-5 py-3.5 text-right sm:px-6">
                  <Link
                    className="inline-flex rounded-md border border-[#2a2a2c] px-3 py-1.5 text-[12px] font-medium text-[#c5d4cb] transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    href={`/dashboard/reports?review=${review.reportId}`}
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
