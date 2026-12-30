import { Hero } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust-section";
import { AppPreview } from "@/components/sections/app-preview";
import { FaqSection } from "@/components/sections/faq-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <AppPreview />
      <FaqSection />
    </>
  );
}
