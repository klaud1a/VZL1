import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AIRCRAFT_CONFIG } from '../data/aircraftConfig';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Project Identity */}
        <button
          type="button"
          onClick={() => handleLinkClick('overview')}
          className="btn-util flex items-center gap-3 text-left focus-visible:outline-steel"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo-lockedinmarni.png`}
            alt="Locked iN Marni"
            className="h-7 w-auto"
          />
          <div className="leading-none">
            <div className="font-mono text-xs font-bold text-navy tracking-wider uppercase">
              {AIRCRAFT_CONFIG.meta.projectCode}
            </div>
            <div className="font-mono text-[10px] text-steel uppercase tracking-wider mt-0.5 hidden sm:block">
              {AIRCRAFT_CONFIG.meta.modelDesignation}
            </div>
          </div>
        </button>

        {/* Center: Desktop Section Index */}
        <nav
          aria-label="Navigace po sekcích"
          className="hidden lg:flex items-center border-l border-rule h-14"
        >
          {AIRCRAFT_CONFIG.navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="btn-util h-14 px-3 border-r border-rule font-mono text-xs text-navy hover:bg-surface-tint hover:text-steel flex items-center gap-1.5"
            >
              <span className="text-steel font-semibold">{item.num}</span>
              <span className="uppercase tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Status Badge & Mobile Trigger */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 border border-steel/40 bg-surface-tint font-mono text-[11px] text-steel uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-datum" />
            <span>VÝVOJ // SI METRIKA</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Zavřít navigaci' : 'Otevřít navigaci'}
            className="btn-util lg:hidden p-2 border border-rule bg-white text-navy hover:bg-surface"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobilní navigace po sekcích"
          className="lg:hidden border-t border-rule bg-white"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {AIRCRAFT_CONFIG.navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="btn-util px-4 py-3 border-b border-r border-rule text-left font-mono text-xs text-navy hover:bg-surface-tint flex items-center gap-2"
              >
                <span className="text-steel font-bold">{item.num}</span>
                <span className="uppercase">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
