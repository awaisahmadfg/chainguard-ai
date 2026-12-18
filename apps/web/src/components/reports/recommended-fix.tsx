import { recommendedFixDiff } from "@/lib/mock-report";
import { DashboardIcon } from "@/components/dashboard/dashboard-icons";

export function RecommendedFix() {
  return (
    <section className="rounded-xl border border-[#27272a] bg-[#0c0c0e] p-5 sm:p-6">
      <h3 className="mb-1 flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-[#f2f0f3]">
        <DashboardIcon className="size-[18px] text-emerald-500" name="review" />
        Recommended fix · Reentrancy
      </h3>
      <p className="mb-4 text-sm text-[#9aaca1]">
        Suggested patch based on checks-effects-interactions
      </p>
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2c] bg-[#09090b] p-4 font-mono text-[13px] leading-6">
        <pre>
          <code>
            {recommendedFixDiff.map((line) => (
              <div
                className={
                  line.startsWith("+")
                    ? "text-emerald-400"
                    : line.startsWith("-")
                      ? "text-[#ffb4ab]"
                      : "text-[#9aaca1]"
                }
                key={line}
              >
                {line}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
