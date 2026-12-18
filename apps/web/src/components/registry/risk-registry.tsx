"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DashboardIcon } from "@/components/dashboard/dashboard-icons";
import { registryContracts, type RegistryContractDetail } from "@/lib/mock-registry";
import { ContractDetailDrawer } from "./contract-detail-drawer";
import { RegistryTable } from "./registry-table";

const chainOptions = ["All Chains", "Ethereum", "Arbitrum", "Base", "Polygon"] as const;
const riskOptions = ["Any Risk Level", "Low", "Medium", "High"] as const;

function normalizeFilter(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export function RiskRegistry() {
  const [chainFilter, setChainFilter] = useState<(typeof chainOptions)[number]>(
    "All Chains",
  );
  const [open, setOpen] = useState(false);
  const [riskFilter, setRiskFilter] = useState<(typeof riskOptions)[number]>(
    "Any Risk Level",
  );
  const [selectedRow, setSelectedRow] = useState<RegistryContractDetail>(
    registryContracts[0],
  );

  const filteredRows = useMemo(() => {
    return registryContracts.filter((row) => {
      const matchesChain =
        chainFilter === "All Chains" || row.chain === chainFilter;
      const matchesRisk =
        riskFilter === "Any Risk Level" ||
        row.riskLabel === riskFilter;

      return matchesChain && matchesRisk;
    });
  }, [chainFilter, riskFilter]);

  function handleRowSelect(row: RegistryContractDetail) {
    setSelectedRow(row);
    setOpen(true);
  }

  function handleExportCsv() {
    const header = [
      "displayName",
      "address",
      "chain",
      "riskScore",
      "riskLabel",
      "status",
      "lastReviewed",
      "reportHash",
    ];
    const lines = [
      header.join(","),
      ...filteredRows.map((row) =>
        [
          row.displayName,
          row.address,
          row.chain,
          row.riskScore,
          row.riskLabel,
          row.status,
          row.lastReviewed,
          row.reportHash,
        ]
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "chainguard-risk-registry.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={`flex w-full flex-col gap-6 ${open ? "md:pr-[420px]" : ""}`}>
      <section className="flex w-full flex-col gap-4 border-b border-[#1f1f22] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-md border border-[#2a2a2c] bg-[#121214] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
            Global index
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f2f0f3] sm:text-4xl">
            Risk registry
          </h1>
          <p className="mt-2 text-base leading-7 text-[#9aaca1]">
            Track verified contracts, quarantine high-risk deployments, and keep
            the on-chain security ledger ready for review.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#2a2a2c] bg-[#121214] px-4 py-2.5 text-[13px] font-medium text-[#f2f0f3] transition-colors hover:border-emerald-500/45 hover:text-emerald-300"
            onClick={handleExportCsv}
            type="button"
          >
            <DashboardIcon className="size-4" name="reports" />
            Export CSV
          </button>
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-[13px] font-semibold text-black shadow-[0_0_18px_rgba(16,185,129,0.2)] transition hover:bg-emerald-400"
            href="/dashboard/reviews/new"
          >
            <DashboardIcon className="size-4" name="review" />
            New review
          </Link>
        </div>
      </section>

      <section className="flex w-full flex-col gap-4 rounded-xl border border-[#27272a] bg-[#0c0c0e] p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_1fr_auto]">
          <label className="block">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6b7a71]">
              Chain
            </span>
            <select
              className="w-full rounded-lg border border-[#2a2a2c] bg-[#09090b] px-4 py-2.5 text-[13px] text-[#f2f0f3] outline-none transition-colors focus:border-emerald-500/60"
              onChange={(event) =>
                setChainFilter(event.target.value as (typeof chainOptions)[number])
              }
              value={chainFilter}
            >
              {chainOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6b7a71]">
              Risk level
            </span>
            <select
              className="w-full rounded-lg border border-[#2a2a2c] bg-[#09090b] px-4 py-2.5 text-[13px] text-[#f2f0f3] outline-none transition-colors focus:border-emerald-500/60"
              onChange={(event) =>
                setRiskFilter(event.target.value as (typeof riskOptions)[number])
              }
              value={riskFilter}
            >
              {riskOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-end justify-start lg:justify-end">
            <p className="rounded-lg border border-[#27272a] bg-[#121214] px-4 py-2.5 text-[13px] text-[#9aaca1]">
              Showing {filteredRows.length} of {registryContracts.length}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6b7a71]">
          <DashboardIcon className="size-4 text-emerald-400" name="shield" />
          <span>Active filters:</span>
          <span className="font-mono text-[#9aaca1]">
            {normalizeFilter(chainFilter)} / {normalizeFilter(riskFilter)}
          </span>
        </div>
      </section>

      <RegistryTable
        onRowSelect={handleRowSelect}
        rows={filteredRows}
        selectedAddress={selectedRow.address}
      />

      {filteredRows.length === 0 ? (
        <section className="rounded-xl border border-dashed border-[#2a2a2c] bg-[#0c0c0e] px-4 py-12 text-center">
          <p className="text-sm font-medium text-[#f2f0f3]">
            No contracts match these filters
          </p>
          <p className="mt-1 text-sm text-[#9aaca1]">
            Try another chain or risk level.
          </p>
          <button
            className="mt-4 text-[13px] font-medium text-emerald-400 hover:text-emerald-300"
            onClick={() => {
              setChainFilter("All Chains");
              setRiskFilter("Any Risk Level");
            }}
            type="button"
          >
            Reset filters
          </button>
        </section>
      ) : (
        <p className="text-[13px] text-[#6b7a71]">
          Click a row to open contract details, verification, and report hash.
        </p>
      )}

      <footer className="mt-auto w-full border-t border-[#1f2924] pt-4">
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-medium tracking-[0.04em] text-[#6b7a71]">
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

      <ContractDetailDrawer
        onClose={() => setOpen(false)}
        open={open}
        row={selectedRow}
      />
    </div>
  );
}
