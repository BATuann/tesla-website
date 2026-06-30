import Hero from "../components/Hero";
import ServicePreview from "../components/ServicePreview";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="pb-4 pt-12">
        <ServicePreview />
      </div>
      <CTASection />
    </>
  );
}
