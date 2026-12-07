import { LandingFooter } from '@/components/home/LandingFooter';
import { ScrollToTopButton } from '@/components/home/ScrollToTopButton';
import { EnergySection } from '@/container/home/energy/EnergySection';
import { HeroSection } from '@/container/home/hero/HeroSection';
import { ArenaShowcaseSection } from '@/container/home/showcase/ArenaShowcaseSection';
import { TalentShowcaseSection } from '@/container/home/talents/TalentShowcaseSection';
import { useLandingPreview } from '@/hooks/home/useLandingPreview';

export function LandingPage() {
  const { data } = useLandingPreview();

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-white">
      <main>
        <HeroSection totalKompetisi={data.kompetisi.length} totalRekrutmen={data.rekrutmen.length} />
        <EnergySection />
        <TalentShowcaseSection rekrutmen={data.rekrutmen} />
        <ArenaShowcaseSection />
      </main>
      <LandingFooter />
      <ScrollToTopButton />
    </div>
  );
}
