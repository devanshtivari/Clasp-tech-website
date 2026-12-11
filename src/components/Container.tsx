import type { ComponentPropsWithoutRef, ElementType } from "react";

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** Max 1200px, 24px side padding (16px under 400px). */
export function Container<T extends ElementType = "div">({ as, className = "", ...rest }: Props<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={`mx-auto w-full max-w-site px-4 xs:px-6 ${className}`} {...rest} />;
}
