import React from 'react';
import { Image as ImageIcon, FileCode2, Camera, PencilRuler } from 'lucide-react';
import { PlaceholderMediaSlot } from '../../data/aircraftConfig';

interface MediaPlaceholderProps {
  slot: PlaceholderMediaSlot;
  heightClass?: string;
}

export const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({
  slot,
  heightClass = 'h-56',
}) => {
  const renderIcon = () => {
    switch (slot.assetType) {
      case 'CAD DRAWING':
        return <FileCode2 className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      case 'SKETCH':
        return <PencilRuler className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      case 'COMPONENT PHOTO':
      case 'WORKSHOP PHOTO':
      case 'FINISHED PHOTO':
        return <Camera className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      default:
        return <ImageIcon className="w-5 h-5 text-steel" strokeWidth={1.5} />;
    }
  };

  return (
    <div className="border border-rule bg-white flex flex-col">
      {/* Top Technical Frame Header */}
      <div className="px-3 py-2 border-b border-rule bg-surface flex items-center justify-between gap-2 font-mono text-[11px] text-navy">
        <span className="font-semibold tracking-wider">{slot.code}</span>
        <span className="text-steel uppercase tracking-wider">{slot.assetType}</span>
      </div>

      {/* Placeholder Visual Canvas */}
      <div
        className={`${heightClass} tech-grid-bg relative flex flex-col items-center justify-center p-4 text-center border-b border-rule`}
      >
        {/* Corner Registration Marks */}
        <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-steel/60" />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-steel/60" />
        <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-steel/60" />
        <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-steel/60" />

        <div className="w-10 h-10 border border-steel/40 bg-white flex items-center justify-center mb-3">
          {renderIcon()}
        </div>

        <div className="font-mono text-xs font-semibold text-navy uppercase tracking-wider">
          [ PLACEHOLDER // {slot.assetType} ]
        </div>
        <div className="font-mono text-[11px] text-steel mt-1">
          FORMAT: {slot.aspectNote}
        </div>
      </div>

      {/* Caption Footer */}
      <div className="p-3.5 bg-white">
        <h4 className="text-sm font-semibold text-navy">{slot.title}</h4>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
          {slot.description}
        </p>
      </div>
    </div>
  );
};
