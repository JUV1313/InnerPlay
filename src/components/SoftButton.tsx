import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "ghost";
  }
>;

export function SoftButton({ children, variant = "primary", className = "", ...props }: Props) {
  const base =
    "focus-ring inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.025em] transition disabled:pointer-events-none disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "iris-button"
      : "ghost-link bg-transparent px-2 underline-offset-4 hover:underline";

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
