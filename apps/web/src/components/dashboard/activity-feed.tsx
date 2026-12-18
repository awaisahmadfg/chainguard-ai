import Link from "next/link";

const activities = [
  {
    id: "1",
    title: "VaultCore.sol report ready",
    detail: "3 high · 5 medium findings",
    time: "2h ago",
    href: "/dashboard/reports?review=demo-7a9f",
  },
  {
    id: "2",
    title: "BridgeRouter review completed",
    detail: "Risk score 62 / 100",
    time: "Yesterday",
    href: "/dashboard/reports",
  },
  {
    id: "3",
    title: "Registry verification approved",
    detail: "LendingPool · Ethereum",
    time: "2d ago",
    href: "/dashboard/registry",
  },
] as const;

export function ActivityFeed() {
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e]">
      <div className="border-b border-[#27272a] px-5 py-4">
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f2f0f3]">
          Recent activity
        </h3>
        <p className="mt-1 text-sm text-[#9aaca1]">
          Latest reviews, reports, and registry updates
        </p>
      </div>
      <ul className="flex-1 divide-y divide-[#1f1f22]">
        {activities.map((item) => (
          <li key={item.id}>
            <Link
              className="flex items-start justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#121214]"
              href={item.href}
            >
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-[#f2f0f3]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[#9aaca1]">{item.detail}</p>
              </div>
              <span className="shrink-0 text-[11px] text-[#6b7a71]">
                {item.time}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-[#27272a] px-5 py-3">
        <Link
          className="text-[12px] font-medium text-emerald-400 hover:text-emerald-300"
          href="/dashboard/reports"
        >
          View all reports →
        </Link>
      </div>
    </section>
  );
}
