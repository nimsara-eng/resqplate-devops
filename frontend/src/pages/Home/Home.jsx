import HeroSection from "../../components/home/HeroSection";
import HowItWorksSection from "../../components/home/HowItWorksSection";
import SafetySection from "../../components/home/SafetySection";
import ImpactSection from "../../components/home/ImpactSection";
import ProviderCtaSection from "../../components/home/ProviderCtaSection";

export default function Home({ onOfferFood, onOpenAuth }) {
  return (
    <>
      <HeroSection onOfferFood={onOfferFood} />
      <HowItWorksSection />
      <SafetySection />
      <ImpactSection />
      <ProviderCtaSection onOfferFood={onOfferFood} onOpenAuth={onOpenAuth} />
    </>
  );
}
