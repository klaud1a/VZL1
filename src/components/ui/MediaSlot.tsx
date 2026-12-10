import React from 'react';
import { Image as ImageIcon, FileCode2, Camera, PencilRuler, Maximize2 } from 'lucide-react';
import type { MediaAssetSlot } from '../../data/aircraftConfig';

interface MediaSlotProps {
  slot: MediaAssetSlot;
  heightClass?: string;
  onInspectImage?: (slot: MediaAssetSlot) => void;
}

export const MediaSlot: React.FC<MediaSlotProps> = ({
  slot,
  heightClass = 'h-56',
  onInspectImage,
}) => {
  const renderIcon = () => {
    switch (slot.assetType) {
      case 'CAD VÝKRES':
        return <FileCode2 className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      case 'NÁČRT':
        return <PencilRuler className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      case 'FOTOGRAFIE Z DÍLNY':
      case 'FOTOGRAFIE KOMPONENTU':
      case 'FINÁLNÍ FOTOGRAFIE':
        return <Camera className="w-5 h-5 text-steel" strokeWidth={1.5} />;
      default:
        return <ImageIcon className="w-5 h-5 text-steel" strokeWidth={1.5} />;
    }
  };

  const hasImage = Boolean(slot.imageSrc);

  return (
    <div className="border border-rule bg-white flex flex-col">
      {/* Top Technical Frame Header */}
      <div className="px-3 py-2 border-b border-rule bg-surface flex items-center justify-between gap-2 font-mono text-[11px] text-navy">
        <span className="font-semibold tracking-wider">{slot.code}</span>
        <span className="text-steel uppercase tracking-wider">{slot.assetType}</span>
      </div>

      {/* Real Workshop Photograph OR Technical Blueprint Placeholder */}
      {hasImage ? (
        <button
          type="button"
          onClick={() => onInspectImage?.(slot)}
          className={`${heightClass} relative w-full overflow-hidden border-b border-rule bg-surface-muted group text-left focus-visible:outline-steel`}
          title="Zvětšit fotografii"
        >
          <img
            src={slot.imageSrc}
            alt={slot.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-2 right-2 px-2 py-1 bg-white/95 border border-rule font-mono text-[10px] text-navy uppercase tracking-wider flex items-center gap-1 opacity-90 group-hover:opacity-100">
            <Maximize2 className="w-3 h-3 text-steel" strokeWidth={1.75} />
            <span>Zvětšit</span>
          </span>
        </button>
      ) : (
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
            [ ZÁSTUPNÝ PROSTOR // {slot.assetType} ]
          </div>
          <div className="font-mono text-[11px] text-steel mt-1">
            FORMÁT: {slot.aspectNote}
          </div>
        </div>
      )}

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

