type BrandMarkProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "size-7",
  md: "size-9",
  lg: "size-11",
} as const;

export function BrandMark({ className = "", size = "md" }: BrandMarkProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-emerald-500 text-[#003824] shadow-[0_0_20px_rgba(16,185,129,0.25)] ${sizeClass[size]} ${className}`}
    >
      <svg
        className={size === "sm" ? "size-4" : size === "md" ? "size-5" : "size-6"}
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 3.5 5.5 6.2v4.6c0 4.3 2.9 8.2 6.5 9.7 3.6-1.5 6.5-5.4 6.5-9.7V6.2L12 3.5Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
        <path
          d="M9.2 12.1 11 14l3.8-4.2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    </div>
  );
}
