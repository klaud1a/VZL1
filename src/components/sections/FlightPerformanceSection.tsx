import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';

export const FlightPerformanceSection: React.FC = () => {
  const { flightPerformance } = AIRCRAFT_CONFIG;

  return (
    <section id="performance" className="py-16 border-b border-rule bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          sectionNumber={flightPerformance.sectionNumber}
          title={flightPerformance.title}
          subtitle={flightPerformance.subtitle}
          rightTag="LETOVÝ DENÍK // ČEKÁ NA ZÁLET"
        />

        {/* Performance KPI Grid */}
        <div className="border-t border-l border-rule grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {flightPerformance.metrics.map((m) => (
            <div
              key={m.code}
              className="border-r border-b border-rule bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-steel mb-2">
                  <span className="font-semibold">{m.code}</span>
                  <span>{m.unit}</span>
                </div>
                <h3 className="text-sm font-semibold text-navy leading-snug">
                  {m.label}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-rule-subtle">
                <div className="font-mono text-2xl font-bold text-navy tabular-nums">
                  {m.value}
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {m.method}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Methodology, Results & Competition Evaluation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-rule divide-y lg:divide-y-0 lg:divide-x divide-rule bg-white">
          <div className="p-6">
            <div className="font-mono text-xs font-bold text-steel uppercase tracking-wider mb-2">
              METODIKA TESTOVÁNÍ
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {flightPerformance.testingMethodology}
            </p>
          </div>
          <div className="p-6">
            <div className="font-mono text-xs font-bold text-steel uppercase tracking-wider mb-2">
              SHRNUTÍ VÝSLEDKŮ ZKOUŠEK
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {flightPerformance.testResultsSummary}
            </p>
          </div>
          <div className="p-6 bg-surface-tint/60">
            <div className="font-mono text-xs font-bold text-navy uppercase tracking-wider mb-2">
              VYHODNOCENÍ UNIVERZITNÍ SOUTĚŽE
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {flightPerformance.competitionEvaluation}
            </p>
          </div>
        </div>

        {/* Structured Flight Test Log Table */}
        <div className="border border-rule bg-white overflow-x-auto">
          <div className="px-4 py-2.5 border-b border-rule bg-surface font-mono text-xs font-bold text-navy uppercase tracking-wider">
            ZÁZNAMOVÝ LIST LETOVÝCH POKUSŮ (ŠABLONA)
          </div>
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-rule bg-surface font-mono text-[11px] font-bold text-steel uppercase">
                {flightPerformance.testLogColumns.map((col) => (
                  <th key={col} className="py-2.5 px-4 border-r border-rule last:border-r-0">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule font-mono text-xs text-slate-700">
              {flightPerformance.testLogRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-surface">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-3 px-4 border-r border-rule last:border-r-0 tabular-nums ${
                        cIdx === 0 ? 'font-bold text-navy' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
