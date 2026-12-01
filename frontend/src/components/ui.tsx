import Link from "next/link";
import {
  Smartphone,
  Layers,
  ShieldCheck,
  Code2,
  Cpu,
} from "lucide-react";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Badge({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "accent" | "cyan" | "neutral";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand-primary/10 text-brand-primary",
    accent: "bg-brand-accent/15 text-orange-700",
    cyan: "bg-brand-secondary/15 text-cyan-800",
    neutral: "bg-slate-100 text-slate-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "accent" | "outline" | "ghost";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:opacity-60 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-brand-primary to-[#0EA5E9] text-white hover:brightness-110 shadow-md shadow-brand-primary/25",
    accent:
      "bg-gradient-to-r from-brand-accent to-orange-500 text-white hover:brightness-110 shadow-md shadow-brand-accent/25",
    outline:
      "border-2 border-brand-accent bg-white text-brand-primary-dark hover:bg-orange-50",
    ghost: "text-brand-primary hover:bg-brand-surface",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-brand border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";
  return (
    <div className={`mb-10 ${alignClass}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-brand-primary-dark sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-brand-muted">{subtitle}</p>
      )}
    </div>
  );
}

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "code-2":
      return <Code2 className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
