import type { ReactNode } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { GridBackground } from "@/components/ui/grid-background";

type AuthShellProps = {
  children: ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070708] px-4 py-6 text-[#f2f0f3] sm:px-6">
      <GridBackground />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.1),_transparent_55%)]" />

      <div className="relative z-10 mx-auto mb-8 flex w-full max-w-lg items-center justify-between sm:max-w-xl">
        <Link className="flex items-center gap-2.5" href="/">
          <BrandMark size="sm" />
          <span className="text-sm font-semibold tracking-[-0.02em]">
            ChainGuard AI
          </span>
        </Link>
        <Link
          className="text-[12px] font-medium text-[#9aaca1] transition-colors hover:text-[#f2f0f3]"
          href="/"
        >
          ← Back to home
        </Link>
      </div>

      <section className="relative z-10 flex min-h-[calc(100vh-7rem)] items-center justify-center pb-8">
        {children}
      </section>
    </main>
  );
}
