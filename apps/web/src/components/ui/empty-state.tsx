import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <section
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-[#2a2a2c] bg-[#0c0c0e]/80 px-6 py-14 text-center ${className}`}
    >
      {icon ? (
        <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-[#3c4a42] bg-[#121214] text-emerald-400">
          {icon}
        </div>
      ) : null}
      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f2f0f3]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#9aaca1]">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}
