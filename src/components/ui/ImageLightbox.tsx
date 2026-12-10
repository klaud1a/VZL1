import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { MediaAssetSlot } from '../../data/aircraftConfig';

interface ImageLightboxProps {
  asset: MediaAssetSlot | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ asset, onClose }) => {
  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [asset, onClose]);

  if (!asset || !asset.imageSrc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-navy/85 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-navy max-w-5xl w-full flex flex-col max-h-[90vh]"
      >
        <div className="px-4 py-3 border-b border-rule bg-surface flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="font-bold text-steel">{asset.code}</span>
            <span className="text-navy font-semibold uppercase">{asset.title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít náhled"
            className="btn-util p-1.5 border border-rule bg-white text-navy hover:bg-surface-tint"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-surface-muted flex items-center justify-center p-3">
          <img
            src={asset.imageSrc}
            alt={asset.title}
            className="max-h-[70vh] w-auto object-contain border border-rule bg-white"
          />
        </div>

        <div className="px-4 py-3 border-t border-rule bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>{asset.description}</span>
          <span className="font-mono text-[11px] text-steel">ESC PRO ZAVŘENÍ</span>
        </div>
      </div>
    </div>
  );
};

