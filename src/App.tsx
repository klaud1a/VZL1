import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { DesignConceptSection } from './components/sections/DesignConceptSection';
import { TechnicalSpecsSection } from './components/sections/TechnicalSpecsSection';
import { MaterialsSection } from './components/sections/MaterialsSection';
import { ManufacturingSection } from './components/sections/ManufacturingSection';
import { VisualizationSection } from './components/sections/VisualizationSection';
import { FlightPerformanceSection } from './components/sections/FlightPerformanceSection';
import { CommercialProposalSection } from './components/sections/CommercialProposalSection';
import { Footer } from './components/Footer';
import { ImageLightbox } from './components/ui/ImageLightbox';
import { MediaAssetSlot } from './data/aircraftConfig';

export function App() {
  const [inspectedAsset, setInspectedAsset] = useState<MediaAssetSlot | null>(null);

  return (
    <div className="min-h-screen bg-white text-navy flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <DesignConceptSection />
        <TechnicalSpecsSection />
        <MaterialsSection onInspectImage={setInspectedAsset} />
        <ManufacturingSection onInspectImage={setInspectedAsset} />
        <VisualizationSection onInspectImage={setInspectedAsset} />
        <FlightPerformanceSection />
        <CommercialProposalSection />
      </main>

      <Footer />

      <ImageLightbox
        asset={inspectedAsset}
        onClose={() => setInspectedAsset(null)}
      />
    </div>
  );
}

export default App;
