import { Container } from "@/components/Container";
import { LiveRegister } from "@/components/mockups/LiveRegister";
import { ParentPhone } from "@/components/mockups/ParentPhone";
import { HeroCopy } from "@/components/home/HeroCopy";

/** Home hero (direction A, register-forward). 7/5 split, the live register right with the parent phone on top. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:pr-16">
          <HeroCopy />
        </div>
        <div className="relative lg:col-span-5">
          <LiveRegister />
          <div className="relative z-10 -mt-36 ml-auto mr-3 w-52 xs:mr-6 sm:w-56 lg:absolute lg:-left-24 lg:top-16 lg:mt-0 lg:mr-0 lg:w-52">
            <ParentPhone />
          </div>
        </div>
      </Container>
    </section>
  );
}
