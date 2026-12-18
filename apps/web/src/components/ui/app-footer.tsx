import Link from "next/link";

type AppFooterProps = {
  className?: string;
};

export function AppFooter({ className = "" }: AppFooterProps) {
  return (
    <footer
      className={`mt-auto w-full border-t border-[#3c4a42]/60 pt-4 ${className}`}
    >
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] font-medium tracking-[0.04em] text-[#9aaca1]">
          © 2026 ChainGuard AI · Continuous smart-contract security
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            className="text-[11px] font-medium tracking-[0.04em] text-[#9aaca1] transition-colors hover:text-[#f2f0f3]"
            href="/privacy"
          >
            Privacy
          </Link>
          <Link
            className="text-[11px] font-medium tracking-[0.04em] text-[#9aaca1] transition-colors hover:text-[#f2f0f3]"
            href="/terms"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
