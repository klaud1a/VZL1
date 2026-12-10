import React from 'react';
import { AIRCRAFT_CONFIG } from '../data/aircraftConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-surface text-navy mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-rule pb-8">
          <div className="md:col-span-6 space-y-2">
            <img
              src={`${import.meta.env.BASE_URL}logo-lockedinmarni.png`}
              alt="Locked iN Marni"
              className="h-6 w-auto mb-1"
            />
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-steel">
              {AIRCRAFT_CONFIG.meta.institution}
            </div>
            <h3 className="text-lg font-bold tracking-tight uppercase">
              LETOUN {AIRCRAFT_CONFIG.meta.aircraftName}
            </h3>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Technická dokumentace a produktová prezentace studentského letounu v metrických jednotkách (SI). Veškeré neuzavřené parametry jsou označeny jako TBD a spravovány v souboru{' '}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 border border-rule">
                src/data/aircraftConfig.ts
              </code>.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="font-bold uppercase tracking-wider text-steel">
              METADATA DOKUMENTU
            </div>
            <div className="space-y-1 text-slate-600">
              <div>KÓD: {AIRCRAFT_CONFIG.hero.documentCode}</div>
              <div>OZNAČENÍ: {AIRCRAFT_CONFIG.meta.modelDesignation}</div>
              <div>STAV: {AIRCRAFT_CONFIG.meta.documentStatus}</div>
              <div>AKTUALIZACE: {AIRCRAFT_CONFIG.meta.lastUpdated}</div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="font-bold uppercase tracking-wider text-steel">
              SEKCÍ DOKUMENTU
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
            {AIRCRAFT_CONFIG.meta.projectCode} // TECHNICKÁ DOKUMENTACE LETOUNU
          </div>
          <div>
            METRICKÁ SOUSTAVA SI // ROZMĚRY BUDOU UPŘESNĚNY PO ZÁLETU
          </div>
        </div>
      </div>
    </footer>
  );
};
