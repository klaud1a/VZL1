import React, { useState } from 'react';
import { AIRCRAFT_CONFIG, MediaAssetSlot } from '../../data/aircraftConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { MediaSlot } from '../ui/MediaSlot';

type OrthographicView = 'all' | 'top' | 'side' | 'front';

interface VisualizationSectionProps {
  onInspectImage: (slot: MediaAssetSlot) => void;
}

export const VisualizationSection: React.FC<VisualizationSectionProps> = ({ onInspectImage }) => {
  const { designAndVisualization } = AIRCRAFT_CONFIG;
  const dims = designAndVisualization.orthographicDimensions;
  const [selectedOrtho, setSelectedOrtho] = useState<OrthographicView>('all');

  return (
    <section id="visualization" className="py-16 border-b border-rule bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          sectionNumber={designAndVisualization.sectionNumber}
          title={designAndVisualization.title}
          subtitle={designAndVisualization.subtitle}
          rightTag="TŘÍPOHLEDOVÝ VÝKRES // SI (mm)"
        />

        {/* Appearance Rationale Bar */}
        <div className="border border-rule bg-surface p-5 text-sm text-slate-700 leading-relaxed">
          <span className="font-mono text-xs font-bold text-steel uppercase tracking-wider mr-2">
            VZHLED A TVAROVÉ ŘEŠENÍ:
          </span>
          {designAndVisualization.appearanceNotes}
        </div>

        {/* Orthographic 3-View Technical Drawing Sheet */}
        <div className="border border-rule bg-white">
          <div className="px-4 py-2.5 border-b border-rule bg-surface flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs font-bold text-navy uppercase tracking-wider">
              VÝKRES // ORTOGONÁLNÍ TŘÍPOHLEDOVÁ PROJEKCE (ZÁSTUPNÁ GEOMETRIE)
            </div>

            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Výběr ortogonálního pohledu">
              {(
                [
                  { id: 'all', label: 'Všechny 3 pohledy' },
                  { id: 'top', label: 'Půdorys (Shora)' },
                  { id: 'side', label: 'Bokorys (Z boku)' },
                  { id: 'front', label: 'Nárys (Zepředu)' },
                ] as { id: OrthographicView; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedOrtho(tab.id)}
                  className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase ${
                    selectedOrtho === tab.id
                      ? 'bg-navy text-white border-navy font-semibold'
                      : 'bg-white text-navy border-rule hover:bg-surface-tint'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Technical Drawing Board */}
          <div className="p-4 sm:p-6 tech-grid-fine overflow-x-auto">
            <svg
              viewBox="0 0 1000 560"
              className="w-full h-auto min-w-[680px] select-none font-mono"
              aria-label="Zástupný třípohledový technický výkres letounu Bernoulli"
            >
              <defs>
                <marker
                  id="dim-arrow"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 2 L 10 5 L 0 8 z" fill="#23466e" />
                </marker>
              </defs>

              {/* ================= PŮDORYS (SHORA) ================= */}
              {(selectedOrtho === 'all' || selectedOrtho === 'top') && (
                <g transform={selectedOrtho === 'all' ? 'translate(40, 30)' : 'translate(140, 80)'}>
                  <text x="0" y="14" fill="#23466e" fontSize="12" fontWeight="bold">
                    01 // PŮDORYS (POHLED SHORA)
                  </text>

                  {/* Centerline */}
                  <line x1="250" y1="35" x2="250" y2="270" stroke="#94a3b8" strokeDasharray="8 4 2 4" strokeWidth="1" />

                  {/* Fuselage Silhouette */}
                  <rect x="238" y="55" width="24" height="205" fill="#e7eef6" stroke="#091426" strokeWidth="1.5" />

                  {/* Wing Silhouette */}
                  <rect x="60" y="105" width="380" height="58" fill="#ffffff" stroke="#091426" strokeWidth="1.75" />
                  <line x1="250" y1="105" x2="250" y2="163" stroke="#23466e" strokeWidth="1" />

                  {/* Horizontal Stabilizer */}
                  <polygon points="180,235 320,235 310,260 190,260" fill="#ffffff" stroke="#091426" strokeWidth="1.5" />

                  {/* Wingspan Dimension Line */}
                  <line x1="60" y1="75" x2="60" y2="100" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="440" y1="75" x2="440" y2="100" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="65" y1="84" x2="435" y2="84" stroke="#23466e" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
                  <rect x="195" y="73" width="110" height="20" fill="#ffffff" stroke="#23466e" strokeWidth="1" />
                  <text x="250" y="87" fill="#091426" fontSize="11" fontWeight="bold" textAnchor="middle">
                    {dims.wingspan}
                  </text>

                  {/* Chord Dimension */}
                  <line x1="25" y1="105" x2="55" y2="105" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="25" y1="163" x2="55" y2="163" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="35" y1="109" x2="35" y2="159" stroke="#23466e" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
                  <text x="20" y="138" fill="#091426" fontSize="10" textAnchor="end">
                    {dims.wingChord}
                  </text>

                  {/* Tail Span Dimension */}
                  <line x1="184" y1="274" x2="316" y2="274" stroke="#23466e" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
                  <text x="250" y="290" fill="#091426" fontSize="10" textAnchor="middle">
                    {dims.tailSpan}
                  </text>
                </g>
              )}

              {/* ================= NÁRYS (ZEPŘEDU) ================= */}
              {(selectedOrtho === 'all' || selectedOrtho === 'front') && (
                <g transform={selectedOrtho === 'all' ? 'translate(540, 30)' : 'translate(220, 120)'}>
                  <text x="0" y="14" fill="#23466e" fontSize="12" fontWeight="bold">
                    02 // NÁRYS (POHLED ZEPŘEDU)
                  </text>

                  {/* Ground Datum */}
                  <line x1="20" y1="220" x2="400" y2="220" stroke="#94a3b8" strokeDasharray="6 4" strokeWidth="1" />

                  {/* Wing Front Profile */}
                  <polyline points="35,140 210,156 385,140" fill="none" stroke="#091426" strokeWidth="2.5" />

                  {/* Fuselage Front */}
                  <rect x="198" y="156" width="24" height="28" fill="#e7eef6" stroke="#091426" strokeWidth="1.5" />

                  {/* Horizontal Tail */}
                  <line x1="145" y1="175" x2="275" y2="175" stroke="#091426" strokeWidth="1.75" />

                  {/* Vertical Fin */}
                  <line x1="210" y1="100" x2="210" y2="175" stroke="#091426" strokeWidth="2.2" />

                  {/* Height Dimension */}
                  <line x1="400" y1="100" x2="430" y2="100" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="415" y1="104" x2="415" y2="216" stroke="#23466e" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
                  <text x="424" y="162" fill="#091426" fontSize="11" fontWeight="bold">
                    {dims.height}
                  </text>
                </g>
              )}

              {/* ================= BOKORYS (Z BOKU) ================= */}
              {(selectedOrtho === 'all' || selectedOrtho === 'side') && (
                <g transform={selectedOrtho === 'all' ? 'translate(40, 345)' : 'translate(120, 160)'}>
                  <text x="0" y="14" fill="#23466e" fontSize="12" fontWeight="bold">
                    03 // BOKORYS (BOČNÍ PROFIL)
                  </text>

                  {/* Waterline Reference */}
                  <line x1="30" y1="130" x2="880" y2="130" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />

                  {/* Fuselage Side Profile */}
                  <polygon
                    points="80,108 260,108 320,115 790,118 790,126 320,128 80,128"
                    fill="#e7eef6"
                    stroke="#091426"
                    strokeWidth="1.5"
                  />

                  {/* Wing Side Profile */}
                  <path d="M 210 105 Q 250 92 315 105 Z" fill="#ffffff" stroke="#091426" strokeWidth="1.75" />

                  {/* CG Datum Symbol */}
                  <circle cx="248" cy="118" r="7" fill="#ffffff" stroke="#c8372d" strokeWidth="1.75" />
                  <line x1="248" y1="60" x2="248" y2="111" stroke="#c8372d" strokeWidth="1.2" />
                  <rect x="200" y="42" width="96" height="18" fill="#ffffff" stroke="#c8372d" strokeWidth="1" />
                  <text x="248" y="55" fill="#091426" fontSize="10" fontWeight="bold" textAnchor="middle">
                    {dims.cgDatum}
                  </text>

                  {/* Horizontal Stabilizer Side */}
                  <rect x="720" y="120" width="75" height="6" fill="#ffffff" stroke="#091426" strokeWidth="1.2" />

                  {/* Vertical Fin Side */}
                  <polygon points="735,118 755,48 788,48 790,118" fill="#ffffff" stroke="#091426" strokeWidth="1.5" />

                  {/* Overall Length Dimension */}
                  <line x1="80" y1="135" x2="80" y2="170" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="790" y1="135" x2="790" y2="170" stroke="#23466e" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="85" y1="160" x2="785" y2="160" stroke="#23466e" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
                  <rect x="380" y="149" width="110" height="20" fill="#ffffff" stroke="#23466e" strokeWidth="1" />
                  <text x="435" y="163" fill="#091426" fontSize="11" fontWeight="bold" textAnchor="middle">
                    {dims.length}
                  </text>
                </g>
              )}

              {/* Title Block Box */}
              <g transform="translate(730, 480)">
                <rect x="0" y="0" width="245" height="64" fill="#f6f8fb" stroke="#94a3b8" strokeWidth="1" />
                <line x1="0" y1="22" x2="245" y2="22" stroke="#cbd5e1" strokeWidth="1" />
                <text x="10" y="15" fill="#091426" fontSize="10" fontWeight="bold">
                  BERNOULLI // TŘÍPOHLEDOVÝ VÝKRES
                </text>
                <text x="10" y="38" fill="#475569" fontSize="9">
                  JEDNOTKY: METRICKÉ (mm) // PROJEKCE: ISO
                </text>
                <text x="10" y="54" fill="#23466e" fontSize="9" fontWeight="bold">
                  STAV: REFERENČNÍ VÝKRES (TBD)
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Detailed Component Views, Workshop Photos & Final Aircraft Placeholder */}
        <div>
          <div className="font-mono text-xs font-semibold text-navy uppercase tracking-wider mb-3">
            DETAILNÍ POHLEDY NA DÍLY, DÍLENSKÉ FOTOGRAFIE A FINÁLNÍ PROTOTYP
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {designAndVisualization.componentAndRenderSlots.map((slot) => (
              <MediaSlot
                key={slot.id}
                slot={slot}
                heightClass="h-60"
                onInspectImage={onInspectImage}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
