import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { BookingForm } from "@/components/forms/BookingForm";
import { b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Book a 20-minute visit",
  description: "Book a 20-minute visit at your school in Kanpur or Lucknow. We show you {BRAND} set up with your own classes and fee heads. Form, WhatsApp or call.",
  path: "/book-a-visit/",
});

export default function BookPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Book a <span className="whitespace-nowrap">20-minute</span> visit.
          </>
        }
        sub={b("At your school, at a time that suits you. We'll show you {BRAND} set up with your classes and fee heads.")}
      />
      <section aria-label="Booking form" className="pb-16 lg:pb-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ContactPanel />
          </div>
        </Container>
      </section>
    </>
  );
}
