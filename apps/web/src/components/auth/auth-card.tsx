import type { ReactNode } from "react";

type AuthCardProps = {
  children: ReactNode;
};

export function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="relative w-full max-w-[440px] overflow-hidden rounded-xl border border-[#27272a] bg-[#0c0c0e] p-7 transition-colors duration-300 sm:p-8">
      {children}
    </div>
  );
}
