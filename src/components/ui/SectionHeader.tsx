import React from 'react';

interface SectionHeaderProps {
  sectionNumber: string;
  title: string;
  subtitle?: string;
  rightTag?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sectionNumber,
  title,
  subtitle,
  rightTag,
}) => {
  return (
    <div className="border-b border-rule pb-5 mb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3.5">
          <span className="font-mono text-sm font-semibold text-steel tabular-nums tracking-wider px-2 py-0.5 border border-steel/40 bg-surface-tint">
            {sectionNumber}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight uppercase">
            {title}
          </h2>
        </div>

        {rightTag && (
          <span className="font-mono text-xs text-steel uppercase tracking-wider border border-rule px-2.5 py-1 bg-surface">
            {rightTag}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-3 text-base text-slate-600 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
