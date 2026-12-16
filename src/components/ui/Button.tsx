import type { ReactNode } from "react";
import { Link } from "react-router";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "primary" | "secondary" | "dark";
  size?: "md" | "sm";
  download?: boolean | string;
}

const variants = {
  primary:
    "bg-brand-600 text-white shadow-sm shadow-brand-600/25 hover:bg-brand-700",
  secondary:
    "border border-slate-300 bg-white text-ink hover:border-slate-400 hover:bg-slate-50",
  dark: "bg-ink text-white hover:bg-slate-800",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  download,
}: ButtonProps) {
  const classes =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 " +
    (size === "sm" ? "px-4 py-2 text-sm " : "px-6 py-3 text-sm ") +
    variants[variant];

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    const external = !download && href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        download={download === true ? "" : download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return null;
}
