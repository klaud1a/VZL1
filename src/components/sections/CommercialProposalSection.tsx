import React from 'react';
import { AIRCRAFT_CONFIG } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';

export const CommercialProposalSection: React.FC = () => {
  const { commercialProposal } = AIRCRAFT_CONFIG;

  return (
    <section id="commercial" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          sectionNumber={commercialProposal.sectionNumber}
          title={commercialProposal.title}
          subtitle={commercialProposal.subtitle}
          rightTag="COMMERCIALIZATION // TBD"
        />

        {/* Market Positioning & Value Proposition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-rule divide-y lg:divide-y-0 lg:divide-x divide-rule bg-white">
          {commercialProposal.fields.map((field) => (
            <div key={field.code} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-rule-subtle">
                  <span className="font-mono text-xs font-semibold text-steel">
                    {field.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase px-2 py-0.5 border border-rule bg-surface text-navy">
                    {field.value}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-navy tracking-tight mb-2">
                  {field.label}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {field.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Unit Economics & Pricing Table */}
        <div className="border border-rule bg-white overflow-x-auto">
          <div className="px-4 py-2.5 border-b border-rule bg-surface-tint flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="font-bold text-navy uppercase tracking-wider">
              ESTIMATED MANUFACTURING COST &amp; PRICING SCHEDULE
            </span>
            <span className="text-steel">CURRENCY: TBD</span>
          </div>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-rule bg-surface font-mono text-[11px] font-bold text-navy uppercase tracking-wider">
                <th className="py-3 px-4 border-r border-rule w-28">REF</th>
                <th className="py-3 px-4 border-r border-rule w-72">COST / PRICING LINE ITEM</th>
                <th className="py-3 px-4 border-r border-rule w-40">ESTIMATE</th>
                <th className="py-3 px-4">BASIS / NOTES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {commercialProposal.financialSummary.map((row, idx) => (
                <tr
                  key={row.code}
                  className={idx === commercialProposal.financialSummary.length - 1 ? 'bg-surface-tint/50' : ''}
                >
                  <td className="py-3.5 px-4 border-r border-rule font-mono text-xs font-semibold text-steel">
                    {row.code}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-semibold text-navy">
                    {row.label}
                  </td>
                  <td className="py-3.5 px-4 border-r border-rule font-mono font-bold text-navy tabular-nums">
                    {row.value}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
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
