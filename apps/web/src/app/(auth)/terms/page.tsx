import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";

export default function TermsPage() {
  return (
    <AuthCard>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#f2f0f3]">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm leading-6 text-[#9aaca1]">
        Terms for using the ChainGuard AI product experience.
      </p>

      <div className="mt-6 space-y-4 text-sm leading-6 text-[#9aaca1]">
        <p>
          ChainGuard AI helps teams review smart contracts with automated
          analysis, risk reports, and an AI security agent. While backend
          integrations are being connected, some analysis results may be
          illustrative and are not a substitute for a professional audit.
        </p>
        <p>
          By using the product you agree that wallet and email flows may
          establish a local workspace session for exploration, and that findings
          should be validated before production use.
        </p>
        <p>
          Upcoming releases will connect Foundry, Slither, RAG, and on-chain
          registry APIs under updated terms.
        </p>
      </div>

      <Link
        className="mt-8 inline-flex text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
        href="/login"
      >
        ← Back to sign in
      </Link>
    </AuthCard>
  );
}
