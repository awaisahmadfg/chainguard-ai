import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { AuthIcon } from "@/components/auth/auth-icons";

export default function ForgotPasswordPage() {
  return (
    <div className="relative z-10 w-full max-w-[400px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-[120px]"
      />

      <div className="w-full rounded-xl border border-[#27272a] bg-[#0c0c0e] p-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] sm:p-8">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-lg border border-[#2a2a2c] bg-[#18181b] text-emerald-400">
            <AuthIcon className="size-7" name="shield" />
          </div>
          <h1 className="mb-1 text-2xl font-semibold tracking-[-0.02em] text-[#f2f0f3]">
            ChainGuard AI
          </h1>
          <p className="text-sm leading-5 text-[#9aaca1]">
            Account recovery
          </p>
        </div>

        <div className="mb-8">
          <h2 className="mb-2 text-xl font-semibold tracking-[-0.02em] text-[#f2f0f3] md:text-2xl">
            Reset your password
          </h2>
          <p className="text-sm leading-5 text-[#9aaca1]">
            Enter your email address and we&apos;ll send you instructions to
            reset your password.
          </p>
        </div>

        <ForgotPasswordForm />

        <div className="mt-8 text-center">
          <Link
            className="inline-flex items-center justify-center gap-2 text-[13px] font-medium leading-[18px] tracking-[0.01em] text-[#c8c6c9] transition-colors hover:text-white"
            href="/login"
          >
            <AuthIcon className="size-4" name="arrow-left" />
            Back to Sign In
          </Link>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-[11px] font-medium tracking-[0.04em] text-[#6b7a71]">
          Continuous smart-contract security
        </p>
      </div>
    </div>
  );
}
