import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  suffix?: string;
  tone?: "default" | "danger" | "success";
  trend?: string;
  trendLabel?: string;
  value: string;
  icon?: ReactNode;
};

export function StatCard({
  label,
  suffix,
  tone = "default",
  trend,
  trendLabel,
  value,
  icon,
}: StatCardProps) {
  const valueColor =
    tone === "danger"
      ? "text-[#ffb4ab]"
      : tone === "success"
        ? "text-emerald-300"
        : "text-[#f2f0f3]";

  const trendColor =
    tone === "danger"
      ? "text-[#ffb4ab]"
      : tone === "success" || tone === "default"
        ? "text-emerald-400"
        : "text-emerald-400";

  return (
    <article className="group relative overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e] p-5 transition-all hover:border-[#3f3f46] hover:bg-[#0e0e10]">
      {tone === "danger" ? (
        <div className="absolute right-0 top-0 size-20 rounded-bl-full bg-red-300/10 blur-2xl" />
      ) : (
        <div className="absolute -right-4 -top-4 size-16 rounded-full bg-emerald-500/5 blur-xl transition-opacity group-hover:opacity-100" />
      )}
      <div className="mb-3 flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9aaca1]">
          {label}
        </p>
        {icon ? (
          <span className="flex size-8 items-center justify-center rounded-md border border-[#27272a] bg-[#121214] text-[#6b7a71] transition-colors group-hover:border-emerald-500/30 group-hover:text-emerald-400">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="flex flex-wrap items-baseline gap-2">
        <h3
          className={`text-3xl font-semibold tracking-[-0.03em] sm:text-4xl ${valueColor}`}
        >
          {value}
        </h3>
        {suffix ? (
          <span className="text-[13px] font-medium text-[#9aaca1]">{suffix}</span>
        ) : null}
      </div>
      {trend ? (
        <p className={`mt-2 text-[12px] font-medium ${trendColor}`}>
          {trend}
          {trendLabel ? (
            <span className="ml-1.5 font-normal text-[#6b7a71]">
              {trendLabel}
            </span>
          ) : null}
        </p>
      ) : null}
    </article>
  );
}
