import React from 'react';
import { AIRCRAFT_CONFIG } from '../data/aircraftConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-surface text-navy mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-rule pb-8">
          <div className="md:col-span-6 space-y-2">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-steel">
              {AIRCRAFT_CONFIG.meta.institution}
            </div>
            <h3 className="text-lg font-bold tracking-tight uppercase">
              {AIRCRAFT_CONFIG.meta.aircraftName}
            </h3>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Technical engineering specification and commercial product showcase. All unfinalized parameters are explicitly marked as TBD and centralized in <code className="font-mono text-xs bg-white px-1.5 py-0.5 border border-rule">src/data/aircraftConfig.ts</code>.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="font-bold uppercase tracking-wider text-steel">
              DOCUMENT METADATA
            </div>
            <div className="space-y-1 text-slate-600">
              <div>DOC ID: {AIRCRAFT_CONFIG.hero.eyebrow}</div>
              <div>DESIGNATION: {AIRCRAFT_CONFIG.meta.modelDesignation}</div>
              <div>STATUS: {AIRCRAFT_CONFIG.meta.documentStatus}</div>
              <div>LAST UPDATE: {AIRCRAFT_CONFIG.meta.lastUpdated}</div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="font-bold uppercase tracking-wider text-steel">
              SECTIONS
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {AIRCRAFT_CONFIG.navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-navy hover:text-steel underline-offset-4 hover:underline"
                >
                  {item.num} {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
          <div>
            {AIRCRAFT_CONFIG.meta.projectCode} // UTILITARIAN TECHNICAL DOCUMENTATION
          </div>
          <div>
            DESIGN STYLE: NO. 38 UTILITARIAN // ALL DIMENSIONS PENDING DESIGN FREEZE
          </div>
        </div>
      </div>
    </footer>
  );
};
