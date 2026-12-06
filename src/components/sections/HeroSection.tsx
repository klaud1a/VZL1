import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { AircraftViewer } from '../viewer/AircraftViewer';

export const HeroSection: React.FC = () => {
  const { hero, meta } = AIRCRAFT_CONFIG;

  const scrollToSpecs = () => {
    const el = document.getElementById('specifications');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="overview"
      className="pt-8 sm:pt-10 pb-14 border-b border-rule bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Engineering Split Frame */}
        <div className="border border-rule bg-surface grid grid-cols-1 lg:grid-cols-12 mb-6">
          <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-rule flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-5 border-b border-rule-subtle font-mono text-xs text-steel">
                <span className="font-semibold tracking-wider">01 // {hero.documentCode}</span>
                <span className="text-datum font-semibold">SI METRIKA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-navy tracking-tight uppercase leading-[1.04]">
                {hero.headline}
              </h1>

              <div className="mt-2 font-mono text-xs text-steel uppercase tracking-wider">
                {hero.subDesignation}
              </div>

              <p className="mt-5 text-base text-slate-700 leading-relaxed">
                {hero.introduction}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-rule flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-[11px] text-slate-600">
                {meta.institution}
              </div>
              <button
                type="button"
                onClick={scrollToSpecs}
                className="btn-util px-4 py-2 bg-navy text-white font-mono text-xs uppercase tracking-wider hover:bg-steel flex items-center gap-1.5"
              >
                <span>Technické parametry (03)</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Interactive 3D Aircraft Viewer */}
          <div className="lg:col-span-7 bg-white p-0">
            <AircraftViewer />
          </div>
        </div>

        {/* Compact Key Specifications Overview Bar */}
        <div className="border border-rule bg-white">
          <div className="px-4 py-2 border-b border-rule bg-surface flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="font-semibold text-navy uppercase tracking-wider">
              STRUČNÝ PŘEHLED KLÍČOVÝCH PARAMETRŮ
            </span>
            <span className="text-steel">
              {hero.viewerNote}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {hero.quickOverview.map((item, idx) => (
              <div key={idx} className="p-4 bg-white">
                <div className="font-mono text-[10px] font-semibold text-steel uppercase tracking-wider">
                  {item.label}
                </div>
                <div className="font-mono text-lg font-bold text-navy mt-1 tabular-nums">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
