import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';

export const DesignConceptSection: React.FC = () => {
  const { designConcept } = AIRCRAFT_CONFIG;

  return (
    <section id="concept" className="py-16 border-b border-rule bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNumber={designConcept.sectionNumber}
          title={designConcept.title}
          subtitle={designConcept.subtitle}
          rightTag="ARCHITECTURE // PRELIMINARY"
        />

        {/* Strict Grid of Engineering Rationale Blocks */}
        <div className="border-t border-l border-rule grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {designConcept.blocks.map((block, index) => (
            <div
              key={block.code}
              className={`border-r border-b border-rule p-6 flex flex-col justify-between bg-white ${
                index === 4 ? 'md:col-span-2 lg:col-span-2 bg-surface' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-rule-subtle">
                  <span className="font-mono text-xs font-semibold text-steel tracking-wider">
                    {block.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase px-2 py-0.5 border border-rule bg-surface text-navy">
                    {block.value}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-navy tracking-tight mb-2">
                  {block.title}
                </h3>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {block.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
