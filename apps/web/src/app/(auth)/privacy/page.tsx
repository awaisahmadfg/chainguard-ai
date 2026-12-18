import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";

export default function PrivacyPage() {
  return (
    <AuthCard>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#f2f0f3]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm leading-6 text-[#9aaca1]">
        How ChainGuard AI handles data in this product experience.
      </p>

      <div className="mt-6 space-y-4 text-sm leading-6 text-[#9aaca1]">
        <p>
          This workspace currently runs as a frontend product preview. Auth,
          reviews, chat replies, and registry data are simulated in the browser
          until backend services are connected.
        </p>
        <p>
          Session state uses a local cookie (`cg_session`) so dashboard routes
          stay protected during exploration. Clear site cookies to reset your
          session.
        </p>
        <p>
          Do not enter real secrets, private keys, or production credentials in
          this environment.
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
