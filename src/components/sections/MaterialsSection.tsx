import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { MediaPlaceholder } from '../ui/MediaPlaceholder';

export const MaterialsSection: React.FC = () => {
  const { materialsAndConstruction } = AIRCRAFT_CONFIG;

  return (
    <section id="materials" className="py-16 border-b border-rule bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          sectionNumber={materialsAndConstruction.sectionNumber}
          title={materialsAndConstruction.title}
          subtitle={materialsAndConstruction.subtitle}
          rightTag="STRUCTURAL BOM // TBD"
        />

        {/* Component Material Allocation Table */}
        <div className="border border-rule bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-rule bg-surface font-mono text-[11px] font-bold text-navy uppercase tracking-wider">
                <th className="py-3 px-4 border-r border-rule w-24">ID</th>
                <th className="py-3 px-4 border-r border-rule w-52">AIRCRAFT COMPONENT</th>
                <th className="py-3 px-4 border-r border-rule w-36">MATERIAL</th>
                <th className="py-3 px-4 border-r border-rule">SELECTION RATIONALE</th>
                <th className="py-3 px-4 border-r border-rule w-48">CONSTRUCTION METHOD</th>
                <th className="py-3 px-4 w-52">PROPERTIES</th>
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
              STRUCTURAL DESIGN &amp; CONSTRUCTION METHODS
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {materialsAndConstruction.structuralNotes.designMethod}
            </p>
          </div>
          <div className="p-6">
            <div className="font-mono text-xs font-bold text-steel uppercase tracking-wider mb-2">
              MATERIAL PROPERTIES &amp; ADVANTAGES
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {materialsAndConstruction.structuralNotes.advantagesSummary}
            </p>
          </div>
        </div>

        {/* Placeholders for Technical Drawings & Component Photographs */}
        <div>
          <div className="font-mono text-xs font-semibold text-navy uppercase tracking-wider mb-3">
            COMPONENT PHOTOGRAPHS &amp; TECHNICAL DRAWINGS
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {materialsAndConstruction.mediaPlaceholders.map((slot) => (
              <MediaPlaceholder key={slot.id} slot={slot} heightClass="h-60" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
