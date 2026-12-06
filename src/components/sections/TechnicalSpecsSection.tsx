import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';

export const TechnicalSpecsSection: React.FC = () => {
  const { technicalSpecifications } = AIRCRAFT_CONFIG;

  return (
    <section id="specifications" className="py-16 border-b border-rule bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNumber={technicalSpecifications.sectionNumber}
          title={technicalSpecifications.title}
          subtitle={technicalSpecifications.subtitle}
          rightTag={technicalSpecifications.statusNotice}
        />

        {/* Clean, Structured Technical Data Table */}
        <div className="border border-rule bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-rule bg-surface-tint font-mono text-[11px] font-bold text-navy uppercase tracking-wider">
                <th className="py-3 px-4 border-r border-rule w-28">KÓD</th>
                <th className="py-3 px-4 border-r border-rule w-64">PARAMETR</th>
                <th className="py-3 px-4 border-r border-rule w-52">HODNOTA</th>
                <th className="py-3 px-4 border-r border-rule w-32">JEDNOTKA</th>
                <th className="py-3 px-4">TECHNICKÁ POZNÁMKA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {technicalSpecifications.rows.map((row) => (
                <tr key={row.code} className="hover:bg-surface transition-colors">
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs font-semibold text-steel tabular-nums">
                    {row.code}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-semibold text-navy">
                    {row.parameter}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-mono font-bold text-navy tabular-nums bg-surface/50">
                    {row.value}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs text-slate-600">
                    {row.unit}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
