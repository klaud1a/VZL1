import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import type { MediaAssetSlot } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { MediaSlot } from '../ui/MediaSlot';

interface ManufacturingSectionProps {
  onInspectImage: (slot: MediaAssetSlot) => void;
}

export const ManufacturingSection: React.FC<ManufacturingSectionProps> = ({
  onInspectImage,
}) => {
  const { manufacturingProcess } = AIRCRAFT_CONFIG;

  return (
    <section id="manufacturing" className="py-16 border-b border-rule bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNumber={manufacturingProcess.sectionNumber}
          title={manufacturingProcess.title}
          subtitle={manufacturingProcess.subtitle}
          rightTag="POSTUP // 10 KROKŮ"
        />

        {/* Numbered Sequential Manufacturing Steps */}
        <div className="space-y-6">
          {manufacturingProcess.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="border border-rule bg-white grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Step Number Rail */}
              <div className="lg:col-span-2 bg-surface-tint border-b lg:border-b-0 lg:border-r border-rule p-5 flex lg:flex-col items-center lg:items-start justify-between">
                <div>
                  <div className="font-mono text-[10px] font-semibold text-steel uppercase tracking-wider">
                    FÁZE
                  </div>
                  <div className="font-mono text-3xl font-bold text-navy tabular-nums mt-0.5">
                    {step.stepNumber}
                  </div>
                </div>

                <div className="font-mono text-[11px] px-2 py-0.5 border border-steel/40 bg-white text-steel uppercase">
                  {step.status}
                </div>
              </div>

              {/* Center Process Specifications */}
              <div className="lg:col-span-6 p-6 border-b lg:border-b-0 lg:border-r border-rule flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-navy tracking-tight uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                    {step.summary}
                  </p>
                </div>

                <div className={`mt-6 pt-4 border-t border-rule-subtle grid grid-cols-1 gap-4 font-mono text-xs ${step.toleranceTarget ? 'sm:grid-cols-2' : ''}`}>
                  <div>
                    <span className="block text-[10px] text-steel uppercase font-semibold">
                      NÁŘADÍ A VYBAVENÍ
                    </span>
                    <span className="text-navy font-medium mt-0.5 block">
                      {step.toolingAndEquipment}
                    </span>
                  </div>
                  {step.toleranceTarget && (
                    <div>
                      <span className="block text-[10px] text-steel uppercase font-semibold">
                        CÍLOVÁ TOLERANCE
                      </span>
                      <span className="text-navy font-medium mt-0.5 block">
                        {step.toleranceTarget}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Workshop Photo Frame */}
              <div className="lg:col-span-4 p-4 bg-surface">
                <MediaSlot
                  slot={step.media}
                  heightClass="h-44"
                  onInspectImage={onInspectImage}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Final Aircraft Photo */}
        <div className="mt-10">
          <div className="font-mono text-xs font-semibold text-navy uppercase tracking-wider mb-3">
            VÝSLEDEK // HOTOVÉ HÁZEDLO
          </div>
          <MediaSlot
            slot={manufacturingProcess.finalPhoto}
            heightClass="aspect-[3/2]"
            onInspectImage={onInspectImage}
          />
        </div>
      </div>
    </section>
  );
};
