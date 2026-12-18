import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { EnterDemoButton } from "@/components/demo/enter-demo-button";

export default function LoginPage() {
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="w-full max-w-[440px] overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e] p-7 sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#f2f0f3]">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-[#9aaca1]">
            Sign in to your ChainGuard AI workspace
          </p>
        </div>

        <Suspense
          fallback={
            <p className="py-8 text-center text-sm text-[#9aaca1]">Loading…</p>
          }
        >
          <LoginForm />
        </Suspense>

        <div className="mt-6 border-t border-[#27272a] pt-6">
          <p className="mb-3 text-center text-[12px] text-[#6b7a71]">
            Prefer to explore first?
          </p>
          <EnterDemoButton
            className="flex w-full items-center justify-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-[13px] font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            label="Open product demo"
          />
        </div>
      </div>

      <footer className="flex flex-col items-center justify-center gap-2 text-center">
        <p className="text-[11px] text-[#6b7a71]">
          © 2026 ChainGuard AI
        </p>
        <div className="flex gap-4">
          <Link
            className="text-[11px] font-medium text-[#9aaca1] transition-colors hover:text-[#f2f0f3]"
            href="/privacy"
          >
            Privacy
          </Link>
          <Link
            className="text-[11px] font-medium text-[#9aaca1] transition-colors hover:text-[#f2f0f3]"
            href="/terms"
          >
            Terms
          </Link>
        </div>
      </footer>
    </div>
  );
}
