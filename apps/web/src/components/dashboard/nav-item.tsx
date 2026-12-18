import Link from "next/link";
import { DashboardIcon, type DashboardIconName } from "./dashboard-icons";

type NavItemProps = {
  active?: boolean;
  href: string;
  icon: DashboardIconName;
  label: string;
  onNavigate?: () => void;
};

export function NavItem({
  active = false,
  href,
  icon,
  label,
  onNavigate,
}: NavItemProps) {
  return (
    <Link
      className={`group flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium tracking-[0.01em] transition-all active:scale-[0.98] ${
        active
          ? "bg-emerald-500/12 text-emerald-300 shadow-[inset_3px_0_0_0_rgb(52,211,153)]"
          : "text-[#9aaca1] hover:bg-[#161618] hover:text-[#f2f0f3]"
      }`}
      href={href}
      onClick={onNavigate}
    >
      <DashboardIcon
        className={`size-[18px] transition-colors ${
          active ? "text-emerald-400" : "text-[#6b7a71] group-hover:text-[#c5d4cb]"
        }`}
        name={icon}
      />
      {label}
    </Link>
  );
}
