const findings = [
  { sev: "High", label: "Reentrancy in withdraw()", tone: "text-[#ffb4ab]" },
  { sev: "Med", label: "Unchecked return value", tone: "text-amber-300" },
  { sev: "Low", label: "Missing event emission", tone: "text-emerald-300" },
] as const;

export function ProductPreview() {
  return (
    <div className="animate-float relative mx-auto w-full max-w-xl lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[28px] bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.18),_transparent_65%)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-[#2a2a2c] bg-[#0c0c0e]/95 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-[#27272a] bg-[#121214] px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#3f3f46]" />
          <span className="size-2.5 rounded-full bg-[#3f3f46]" />
          <span className="size-2.5 rounded-full bg-[#3f3f46]" />
          <span className="ml-3 font-mono text-[11px] text-[#9aaca1]">
            chainguard.ai / reports / VaultCore
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
          <div className="border-b border-[#27272a] p-5 md:border-b-0 md:border-r">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aaca1]">
                  Risk score
                </p>
                <p className="mt-1 text-4xl font-semibold tracking-[-0.04em] text-[#ffb4ab]">
                  78
                  <span className="ml-1 text-base font-medium text-[#9aaca1]">
                    / 100
                  </span>
                </p>
              </div>
              <div className="rounded-lg border border-[#27272a] bg-[#121214] px-3 py-2 text-right">
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#9aaca1]">
                  Chain
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#f2f0f3]">
                  Ethereum
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {findings.map((item, index) => (
                <div
                  className="flex items-center justify-between rounded-lg border border-[#27272a] bg-[#121214]/80 px-3 py-2.5"
                  key={item.label}
                  style={{ animationDelay: `${150 + index * 80}ms` }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`shrink-0 text-[11px] font-semibold uppercase tracking-wide ${item.tone}`}
                    >
                      {item.sev}
                    </span>
                    <span className="truncate text-sm text-[#c5d4cb]">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#6b7a71]">
                    SWC-107
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aaca1]">
              AI agent
            </p>
            <div className="mt-3 space-y-3">
              <div className="rounded-lg rounded-tl-sm border border-[#27272a] bg-[#121214] px-3 py-2.5">
                <p className="text-[12px] leading-5 text-[#c5d4cb]">
                  How do I fix the high-risk reentrancy finding?
                </p>
              </div>
              <div className="rounded-lg rounded-tr-sm border border-emerald-500/25 bg-emerald-500/10 px-3 py-2.5">
                <p className="text-[12px] leading-5 text-[#e8f7ef]">
                  Apply checks-effects-interactions and a nonReentrant
                  modifier before the external call on line 142.
                </p>
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-lg border border-[#27272a] bg-[#09090b]">
              <div className="border-b border-[#27272a] px-3 py-1.5 font-mono text-[10px] text-[#6b7a71]">
                VaultCore.sol · suggested fix
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-5 text-emerald-300/90">
                {`function withdraw() external nonReentrant {
  uint256 bal = balances[msg.sender];
  balances[msg.sender] = 0;
  (bool ok,) = msg.sender.call{value: bal}("");
  require(ok);
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
