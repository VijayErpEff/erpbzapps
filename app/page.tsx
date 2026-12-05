import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import AIBand from "@/components/home/AIBand";
import HowItWorks from "@/components/home/HowItWorks";
import ValueProps from "@/components/home/ValueProps";
import ProductsBand from "@/components/home/ProductsBand";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <AIBand />
      <HowItWorks />
      <ValueProps />
      <ProductsBand />
      <CTABanner
        title="Tell us what isn't adding up."
        subtitle="A working session with people who have set these systems up before. Bring the report that never matches, the process that lives in a spreadsheet, or the AI pilot nobody can get past the demo."
        buttonText="Book a working session"
        buttonHref="/contact"
      />
    </>
  );
}
