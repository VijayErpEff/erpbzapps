import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import ProductsBand from "@/components/home/ProductsBand";
import HowItWorks from "@/components/home/HowItWorks";
import ValueProps from "@/components/home/ValueProps";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <ProductsBand />
      <HowItWorks />
      <ValueProps />
      <CTABanner
        title="Tell us what isn't adding up."
        subtitle="A working session with someone who has set these systems up before. Bring the report that never matches, or the process that lives in a spreadsheet."
        buttonText="Book a working session"
        buttonHref="/contact"
      />
    </>
  );
}
