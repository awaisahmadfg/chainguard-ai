import Link from "next/link";
import { EnterDemoButton } from "@/components/demo/enter-demo-button";
import { BrandMark } from "@/components/ui/brand-mark";
import { GridBackground } from "@/components/ui/grid-background";
import { ProductPreview } from "./product-preview";

const features = [
  {
    title: "Automated review pipeline",
    body: "Run Foundry builds, Slither scans, and RAG-backed analysis in one guided flow — from repo to report.",
  },
  {
    title: "Actionable risk reports",
    body: "Severity-ranked findings, recommended fixes, and exportable reports your team can share with auditors.",
  },
  {
    title: "Security AI chat",
    body: "Ask follow-up questions with code context and citations — understand why a finding matters and how to fix it.",
  },
  {
    title: "On-chain risk registry",
    body: "Track verified contracts, risk badges, and verification state across chains in a shared ledger view.",
  },
] as const;

const steps = [
  {
    step: "01",
    title: "Connect source",
    body: "Point at a GitHub repo, upload Solidity, or paste a deployed address.",
  },
  {
    step: "02",
    title: "Run analysis",
    body: "Select Foundry, Slither, and AI review — watch the pipeline complete.",
  },
  {
    step: "03",
    title: "Ship safer code",
    body: "Read the report, chat with the agent, and publish risk metadata.",
  },
] as const;

export function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#070708] text-[#f2f0f3]">
      <GridBackground />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_55%)]" />

      <div className="relative z-10">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link className="flex items-center gap-2.5" href="/">
            <BrandMark size="sm" />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">
              ChainGuard AI
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-[#9aaca1] md:flex">
            <a className="transition-colors hover:text-[#f2f0f3]" href="#features">
              Product
            </a>
            <a className="transition-colors hover:text-[#f2f0f3]" href="#how-it-works">
              How it works
            </a>
            <Link className="transition-colors hover:text-[#f2f0f3]" href="/login">
              Sign in
            </Link>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-[#c5d4cb] transition-colors hover:text-[#f2f0f3] sm:inline-flex"
              href="/signup"
            >
              Create account
            </Link>
            <EnterDemoButton
              className="inline-flex h-10 items-center justify-center rounded-md bg-emerald-500 px-4 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              label="Try the product"
            />
          </div>
        </header>

        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-14">
          <div className="animate-fade-up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
              Smart-contract security platform
            </p>
            <h1 className="mt-4 max-w-[14ch] text-[2.65rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#f2f0f3] sm:text-5xl lg:text-[3.35rem]">
              ChainGuard AI
            </h1>
            <p className="mt-4 max-w-md text-lg leading-8 text-[#c5d4cb] sm:text-xl sm:leading-8">
              Security feedback before the audit wait.
            </p>
            <p className="mt-3 max-w-lg text-base leading-7 text-[#9aaca1]">
              Review contracts with tool-assisted analysis, get ranked findings
              and fixes, then ask an AI agent — all in one workspace built for
              Web3 teams.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <EnterDemoButton
                className="inline-flex h-12 items-center justify-center rounded-md bg-emerald-500 px-6 text-sm font-semibold text-black shadow-[0_0_24px_rgba(16,185,129,0.22)] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
                label="Open workspace"
              />
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#3f3f46] bg-[#0c0c0e]/60 px-6 text-sm font-medium text-[#f2f0f3] transition-colors hover:border-emerald-500/45 hover:text-emerald-300"
                href="/login"
              >
                Sign in
              </Link>
            </div>

            <p className="mt-4 text-sm text-[#6b7a71]">
              No setup required — explore the full product with sample data.
            </p>
          </div>

          <div className="animate-fade-up delay-200">
            <ProductPreview />
          </div>
        </section>

        <section
          className="border-y border-[#1f1f22] bg-[#0a0a0c]/80"
          id="features"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                Why teams use it
              </p>
              <h2 className="mt-3 max-w-[18ch] text-3xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-4xl">
                From source to secured finding in one loop.
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-[#9aaca1]">
                Built for protocol teams who need faster security signal —
                without waiting days for a full audit slot.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature, index) => (
                <article
                  className="animate-fade-up border-t border-[#27272a] pt-5"
                  key={feature.title}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#f2f0f3]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#9aaca1]">
                    {feature.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-20" id="how-it-works">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-4xl">
              Three steps to a risk-ready review.
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <li
                className="relative rounded-xl border border-[#27272a] bg-[#0c0c0e]/70 p-6 transition-colors hover:border-[#3f3f46]"
                key={item.step}
              >
                <span className="font-mono text-sm font-medium text-emerald-400">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#f2f0f3]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#9aaca1]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-[#1f1f22]">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-3xl">
                Ready to review your next contract?
              </h2>
              <p className="mt-2 max-w-lg text-base leading-7 text-[#9aaca1]">
                Open the workspace, run a sample review, and see reports, chat,
                and the risk registry in action.
              </p>
            </div>
            <EnterDemoButton
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-emerald-500 px-6 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              label="Start exploring"
            />
          </div>
        </section>

        <footer className="border-t border-[#1f1f22]">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-2.5">
              <BrandMark size="sm" />
              <span className="text-sm font-medium text-[#c5d4cb]">
                ChainGuard AI
              </span>
            </div>
            <p className="text-[12px] text-[#6b7a71]">
              © 2026 ChainGuard AI. Continuous smart-contract security.
            </p>
            <div className="flex gap-4 text-[12px] text-[#9aaca1]">
              <Link className="hover:text-[#f2f0f3]" href="/privacy">
                Privacy
              </Link>
              <Link className="hover:text-[#f2f0f3]" href="/terms">
                Terms
              </Link>
              <Link className="hover:text-[#f2f0f3]" href="/login">
                Sign in
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
