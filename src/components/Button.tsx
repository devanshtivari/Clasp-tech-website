import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "on-dark" | "on-dark-secondary";

const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-green text-paper hover:bg-green-deep",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-paper",
  "on-dark": "bg-paper text-green-deep hover:bg-card",
  "on-dark-secondary": "border border-paper-muted text-paper hover:border-paper hover:bg-green",
};

export function buttonClass(variant: ButtonVariant = "primary", size: "md" | "lg" = "md", extra = "") {
  const sizeClass = size === "lg" ? "min-h-12 px-6 text-17" : "min-h-12 px-6 text-16";
  return `inline-flex items-center justify-center gap-2 rounded-sm font-medium leading-tight transition-colors duration-200 active:translate-y-px ${sizeClass} ${variantClass[variant]} ${extra}`;
}

type Common = { variant?: ButtonVariant; size?: "md" | "lg"; className?: string; children: ReactNode };

/** A link styled as a button. Internal hrefs use next/link. */
export function Button({
  href,
  variant,
  size,
  className = "",
  children,
  ...rest
}: Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">) {
  const cls = buttonClass(variant, size, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
