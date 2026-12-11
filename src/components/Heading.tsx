import type { ReactNode } from "react";

type Level = 1 | 2 | 3;
type Size = "hero" | "page" | "section" | "sub" | "small";

const sizeClass: Record<Size, string> = {
  hero: "text-hero",
  page: "text-44 md:text-60",
  section: "text-32 md:text-44",
  sub: "text-24",
  small: "text-20",
};

export function Heading({
  level = 2,
  size,
  id,
  className = "",
  children,
}: {
  level?: Level;
  size?: Size;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const Tag = `h${level}` as const;
  const s = size ?? (level === 1 ? "page" : level === 2 ? "section" : "sub");
  return (
    <Tag id={id} className={`font-head font-semibold font-stretch-head ${sizeClass[s]} ${className}`}>
      {children}
    </Tag>
  );
}
