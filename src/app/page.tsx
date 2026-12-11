import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/home/Hero";
import { DataStays, DayRegister, FirstMonth, GoLive, People, PricingTeaser, Problems, ReferenceSchool } from "@/components/home/Sections";
import { site } from "@/config/site";
import { plans } from "@/content/plans";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "{BRAND} · School management software for Kanpur and Lucknow",
    description:
      "School management software for Kanpur and Lucknow schools. Fee reminders on WhatsApp, attendance, marks and notices in Hindi or English. Set up at your school. ₹99 per child per year, GST included.",
    path: "/",
  }),
  title: { absolute: `${site.brand.name} · School management software for Kanpur and Lucknow` },
};

const softwareApp = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.brand.name,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "School management software",
  operatingSystem: "Web, Android, iOS",
  url: site.url,
  description: "School management software for Kanpur and Lucknow schools: fees, attendance, report cards and notices.",
  inLanguage: ["en", "hi"],
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: p.name,
    priceCurrency: "INR",
    price: p.perChild,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.perChild,
      priceCurrency: "INR",
      unitText: "per child per year",
      valueAddedTaxIncluded: true,
    },
    eligibleRegion: { "@type": "Country", name: "IN" },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={softwareApp} />
      <Hero />
      <Problems />
      <FirstMonth />
      <DayRegister />
      <GoLive />
      <PricingTeaser />
      <DataStays />
      <People />
      <ReferenceSchool />
      <CtaBand
        id="home-cta"
        title="See it set up with your own classes and fee heads."
        text="Twenty minutes, at your school, at a time that suits you."
        contacts
      />
    </>
  );
}
