export const mainNav = [
  { href: "/product/", label: "Product" },
  { href: "/a-school-day/", label: "A school day" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/trust/", label: "Data & trust" },
  { href: "/about/", label: "About" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { href: "/product/", label: "Product" },
      { href: "/a-school-day/", label: "A school day" },
      { href: "/pricing/", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about/", label: "About" },
      { href: "/trust/", label: "Data & trust" },
      { href: "/refer/", label: "Refer a school" },
      { href: "/book-a-visit/", label: "Book a visit" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy/", label: "Privacy" },
      { href: "/terms/", label: "Terms" },
      { href: "/refund-policy/", label: "Refund policy" },
    ],
  },
] as const;
