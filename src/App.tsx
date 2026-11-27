import React from 'react';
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

export function App() {
  return (
    <div className="min-h-screen bg-white text-navy flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <DesignConceptSection />
        <TechnicalSpecsSection />
        <MaterialsSection />
        <ManufacturingSection />
        <VisualizationSection />
        <FlightPerformanceSection />
        <CommercialProposalSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
