import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import type { MediaAssetSlot } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { MediaSlot } from '../ui/MediaSlot';

interface MaterialsSectionProps {
  onInspectImage: (slot: MediaAssetSlot) => void;
}

export const MaterialsSection: React.FC<MaterialsSectionProps> = ({ onInspectImage }) => {
  const { materialsAndConstruction } = AIRCRAFT_CONFIG;

  return (
    <section id="materials" className="py-16 border-b border-rule bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          sectionNumber={materialsAndConstruction.sectionNumber}
          title={materialsAndConstruction.title}
          subtitle={materialsAndConstruction.subtitle}
          rightTag="KUSOVNÍK A MATERIÁLY"
        />

        {/* Component Material Allocation Table */}
        <div className="border border-rule bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-rule bg-surface font-mono text-[11px] font-bold text-navy uppercase tracking-wider">
                <th className="py-3 px-4 border-r border-rule w-24">ID</th>
                <th className="py-3 px-4 border-r border-rule w-52">ČÁST LETOUNU</th>
                <th className="py-3 px-4 border-r border-rule w-52">MATERIÁL</th>
                <th className="py-3 px-4 border-r border-rule">DŮVOD VOLBY</th>
                <th className="py-3 px-4 border-r border-rule w-52">KONSTRUKČNÍ METODA</th>
                <th className="py-3 px-4 w-48">VLASTNOSTI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {materialsAndConstruction.components.map((item) => (
                <tr key={item.componentId} className="hover:bg-surface/60">
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs font-semibold text-steel">
                    {item.componentId}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-semibold text-navy">
                    {item.componentName}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs font-bold text-navy bg-surface-tint">
                    {item.material}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule text-slate-600 leading-relaxed">
                    {item.selectionRationale}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs text-slate-700">
                    {item.structuralMethod}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {item.keyProperties}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Structural Methods & Advantages Summary Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-rule divide-y md:divide-y-0 md:divide-x divide-rule bg-surface">
          <div className="p-6">
            <div className="font-mono text-xs font-bold text-steel uppercase tracking-wider mb-2">
              KONSTRUKČNÍ ŘEŠENÍ A METODY VÝROBY
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {materialsAndConstruction.structuralNotes.designMethod}
            </p>
          </div>
          <div className="p-6">
            <div className="font-mono text-xs font-bold text-steel uppercase tracking-wider mb-2">
              VLASTNOSTI MATERIÁLŮ A VÝHODY
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {materialsAndConstruction.structuralNotes.advantagesSummary}
            </p>
          </div>
        </div>

        {/* Real Photos & CAD Drawing Placeholder */}
        <div>
          <div className="font-mono text-xs font-semibold text-navy uppercase tracking-wider mb-3">
            FOTODOKUMENTACE MATERIÁLŮ A TECHNICKÉ VÝKRESY
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {materialsAndConstruction.mediaAssets.map((slot) => (
              <MediaSlot
                key={slot.id}
                slot={slot}
                heightClass="h-56"
                onInspectImage={onInspectImage}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
