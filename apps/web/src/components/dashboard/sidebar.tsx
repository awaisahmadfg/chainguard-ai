"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { clearClientSession } from "@/lib/auth-session";
import { dashboardNavItems, isNavItemActive } from "@/lib/dashboard-nav";
import { NavItem } from "./nav-item";

type SidebarProps = {
  mobileOpen: boolean;
  onMobileClose: () => void;
};

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  function handleEndDemo() {
    clearClientSession();
    onMobileClose();
    router.push("/");
  }

  return (
    <>
      {mobileOpen ? (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-[2px] lg:hidden"
          onClick={onMobileClose}
          type="button"
        />
      ) : null}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-[248px] flex-col border-r border-[#1f2924] bg-[#0a0b0c] py-5 transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Link
          className="mb-7 flex items-center gap-3 px-5"
          href="/dashboard"
          onClick={onMobileClose}
        >
          <BrandMark size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold tracking-[-0.02em] text-[#f2f0f3]">
              ChainGuard AI
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-400/90">
              Workspace
            </p>
          </div>
        </Link>

        <nav className="flex-1 space-y-0.5 px-3">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7a71]">
            Navigate
          </p>
          {dashboardNavItems.map((item) => (
            <NavItem
              active={isNavItemActive(pathname, item)}
              href={item.href}
              icon={item.icon}
              key={item.href}
              label={item.label}
              onNavigate={onMobileClose}
            />
          ))}
        </nav>

        <div className="mt-auto space-y-3 px-4">
          <div className="rounded-lg border border-[#1f2924] bg-[#121214] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6b7a71]">
              Quick tip
            </p>
            <p className="mt-1.5 text-[12px] leading-5 text-[#9aaca1]">
              Start a review to generate a fresh report, then ask the AI agent
              about findings.
            </p>
            <Link
              className="mt-2 inline-flex text-[12px] font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              href="/dashboard/reviews/new"
              onClick={onMobileClose}
            >
              New review →
            </Link>
          </div>

          <button
            className="w-full rounded-md border border-[#2a2a2c] px-3 py-2 text-left text-[12px] font-medium text-[#9aaca1] transition-colors hover:border-emerald-500/35 hover:text-emerald-300"
            onClick={handleEndDemo}
            type="button"
          >
            Sign out
          </button>

          <div className="flex items-center gap-3 border-t border-[#1f2924] pt-4">
            <div className="relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-[#2a2a2c] bg-[#18181b] text-[12px] font-semibold text-emerald-300">
              0x
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[#f2f0f3]">
                Auditor 0x4B
              </p>
              <p className="text-[11px] text-[#6b7a71]">Security workspace</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
