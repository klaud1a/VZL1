import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw, Grid, Box, Tag, RefreshCw, Moon, Sun } from 'lucide-react';
import { createVzl1Model, VZL1_CALLOUTS } from './createVzl1Model';

export type CameraViewPreset = 'perspective' | 'front' | 'side' | 'top';

const VIEW_POSITIONS: Record<CameraViewPreset, [number, number, number]> = {
  perspective: [3.6, 2.2, 3.6],
  front: [-5.2, 0.35, 0.01],
  side: [0.2, 0.35, 5.2],
  top: [0.2, 5.6, 0.01],
};

const VIEW_LABELS: Record<CameraViewPreset, string> = {
  perspective: 'Perspektiva',
  front: 'Zepředu',
  side: 'Z boku',
  top: 'Shora',
};

const DEFAULT_TARGET: [number, number, number] = [0.2, 0.15, 0];

interface CameraRigProps {
  targetPosition: [number, number, number];
  isTransitioning: boolean;
  autoRotate: boolean;
  onTransitionEnd: () => void;
}

const CameraRig: React.FC<CameraRigProps> = ({
  targetPosition,
  isTransitioning,
  autoRotate,
  onTransitionEnd,
}) => {
  const controlsRef = useRef<any>(null);

  useFrame((_, delta) => {
    if (!isTransitioning || !controlsRef.current) return;

    const alpha = Math.min(delta * 5.5, 0.2);
    const cam = controlsRef.current.object as THREE.PerspectiveCamera;

    cam.position.lerp(new THREE.Vector3(...targetPosition), alpha);
    controlsRef.current.target.lerp(new THREE.Vector3(...DEFAULT_TARGET), alpha);
    controlsRef.current.update();

    if (cam.position.distanceTo(new THREE.Vector3(...targetPosition)) < 0.03) {
      cam.position.set(...targetPosition);
      controlsRef.current.target.set(...DEFAULT_TARGET);
      controlsRef.current.update();
      onTransitionEnd();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan
      enableZoom
      enableRotate
      autoRotate={autoRotate && !isTransitioning}
      autoRotateSpeed={1.2}
      minDistance={1.5}
      maxDistance={10}
      target={DEFAULT_TARGET}
    />
  );
};

interface Vzl1ModelProps {
  wireframe: boolean;
}

const Vzl1Model: React.FC<Vzl1ModelProps> = ({ wireframe }) => {
  const model = useMemo(() => createVzl1Model(), []);

  useEffect(() => {
    model.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          m.wireframe = wireframe;
        });
      }
    });
  }, [model, wireframe]);

  return <primitive object={model} />;
};

interface CalloutOverlayUpdaterProps {
  showLabels: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  svgRef: React.RefObject<SVGSVGElement | null>;
  labelsRef: React.RefObject<HTMLDivElement | null>;
}

const CalloutOverlayUpdater: React.FC<CalloutOverlayUpdaterProps> = ({
  showLabels,
  containerRef,
  svgRef,
  labelsRef,
}) => {
  const { camera } = useThree();

  useFrame(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const labelsEl = labelsRef.current;
    if (!container || !svg || !labelsEl) return;

    if (!showLabels) {
      svg.style.opacity = '0';
      labelsEl.style.opacity = '0';
      return;
    }

    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w <= 10 || h <= 10) return;

    svg.style.opacity = '1';
    labelsEl.style.opacity = '1';
    const mobileScale = w < 640 ? 0.72 : 1.0;

    VZL1_CALLOUTS.forEach((def) => {
      const labelEl = labelsEl.querySelector(`[data-label="${def.key}"]`) as HTMLElement | null;
      const lineEl = svg.querySelector(`[data-line="${def.key}"]`) as SVGLineElement | null;
      const dotEl = svg.querySelector(`[data-dot="${def.key}"]`) as SVGCircleElement | null;
      if (!labelEl || !lineEl || !dotEl) return;

      const projected = new THREE.Vector3(...def.anchor).project(camera);
      if (projected.z >= 1 || Number.isNaN(projected.x) || Number.isNaN(projected.y)) {
        labelEl.style.opacity = '0';
        lineEl.setAttribute('opacity', '0');
        dotEl.setAttribute('opacity', '0');
        return;
      }

      const ax = (projected.x * 0.5 + 0.5) * w;
      const ay = (-projected.y * 0.5 + 0.5) * h;
      const lx = Math.max(65, Math.min(w - 65, ax + def.offset.x * mobileScale));
      const ly = Math.max(24, Math.min(h - 24, ay + def.offset.y * mobileScale));

      labelEl.style.opacity = '1';
      labelEl.style.transform = `translate(-50%, -50%) translate(${lx}px, ${ly}px)`;

      lineEl.setAttribute('x1', String(ax));
      lineEl.setAttribute('y1', String(ay));
      lineEl.setAttribute('x2', String(lx));
      lineEl.setAttribute('y2', String(ly));
      lineEl.setAttribute('opacity', '0.85');

      dotEl.setAttribute('cx', String(ax));
      dotEl.setAttribute('cy', String(ay));
      dotEl.setAttribute('opacity', '1');
    });
  });

  return null;
};

export const AircraftViewer: React.FC = () => {
  const [activeView, setActiveView] = useState<CameraViewPreset>('perspective');
  const [wireframe, setWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [camPosition, setCamPosition] = useState<[number, number, number]>(
    VIEW_POSITIONS.perspective
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  const selectView = (preset: CameraViewPreset) => {
    setActiveView(preset);
    setCamPosition(VIEW_POSITIONS[preset]);
    setIsTransitioning(true);
  };

  const handleReset = () => {
    selectView('perspective');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === '1') selectView('perspective');
      if (e.key === '2') selectView('front');
      if (e.key === '3') selectView('side');
      if (e.key === '4') selectView('top');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className={`border flex flex-col transition-colors duration-200 ${
        darkMode ? 'border-slate-700 bg-slate-900 text-slate-100' : 'border-rule bg-white text-navy'
      }`}
    >
      {/* Top CAD Viewport Control Strip */}
      <div
        className={`border-b px-3 py-2 flex flex-wrap items-center justify-between gap-2 ${
          darkMode ? 'border-slate-700 bg-slate-800/80' : 'border-rule bg-surface'
        }`}
      >
        {/* Left: View Preset Buttons */}
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Pohledy kamery">
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-wider mr-2 hidden sm:inline ${
              darkMode ? 'text-slate-300' : 'text-steel'
            }`}
          >
            POHLED:
          </span>
          {(
            [
              { id: 'perspective', label: 'Perspektiva' },
              { id: 'front', label: 'Zepředu' },
              { id: 'side', label: 'Z boku' },
              { id: 'top', label: 'Shora' },
            ] as { id: CameraViewPreset; label: string }[]
          ).map((btn) => {
            const active = activeView === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => selectView(btn.id)}
                className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide ${
                  active
                    ? darkMode
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                      : 'bg-navy text-white border-navy font-semibold'
                    : darkMode
                    ? 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
                    : 'bg-white text-navy border-rule hover:bg-surface-tint'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Right: Mode & Reset Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLabels(!showLabels)}
            aria-pressed={showLabels}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              showLabels
                ? darkMode
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-semibold'
                  : 'bg-surface-tint text-steel border-steel/50 font-semibold'
                : darkMode
                ? 'bg-slate-800 text-slate-400 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-slate-500 border-rule hover:bg-surface'
            }`}
          >
            <Tag className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Popisky</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            aria-pressed={autoRotate}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              autoRotate
                ? darkMode
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-semibold'
                  : 'bg-surface-tint text-steel border-steel/50 font-semibold'
                : darkMode
                ? 'bg-slate-800 text-slate-400 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-slate-500 border-rule hover:bg-surface'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Otáčení</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe(!wireframe)}
            aria-pressed={wireframe}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              wireframe
                ? 'bg-steel text-white border-steel font-semibold'
                : darkMode
                ? 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-navy border-rule hover:bg-surface-tint'
            }`}
          >
            <Box className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Drátový model</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrid(!showGrid)}
            aria-pressed={showGrid}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              showGrid
                ? darkMode
                  ? 'bg-slate-700 text-slate-100 border-slate-500 font-semibold'
                  : 'bg-surface-tint text-steel border-steel/50 font-semibold'
                : darkMode
                ? 'bg-slate-800 text-slate-400 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-slate-500 border-rule hover:bg-surface'
            }`}
          >
            <Grid className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Mřížka</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-pressed={darkMode}
            title="Přepnout tmavý / světlý režim prohlížeče"
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              darkMode
                ? 'bg-slate-700 text-amber-300 border-slate-500 hover:bg-slate-600'
                : 'bg-white text-navy border-rule hover:bg-surface-tint'
            }`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" strokeWidth={1.75} /> : <Moon className="w-3.5 h-3.5" strokeWidth={1.75} />}
            <span className="hidden md:inline">{darkMode ? 'Světlý' : 'Tmavý'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              darkMode
                ? 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-navy border-rule hover:bg-surface-tint'
            }`}
            title="Obnovit výchozí pohled kamery"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className={`relative w-full h-[420px] sm:h-[480px] lg:h-[520px] ${
          darkMode ? 'bg-slate-950' : 'tech-grid-bg'
        }`}
      >
        {/* Top-left CAD Overlay Status */}
        <div
          className={`absolute top-3 left-3 z-10 pointer-events-none border px-2.5 py-1.5 font-mono text-[10px] space-y-0.5 ${
            darkMode
              ? 'bg-slate-900/90 border-slate-700 text-slate-200'
              : 'bg-white/95 border-rule text-navy'
          }`}
        >
          <div className={`font-semibold tracking-wider ${darkMode ? 'text-amber-400' : 'text-steel'}`}>
            CAD PROHLÍŽEČ // VZL1 HÁZEDLO
          </div>
          <div className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
            MODEL: BALZOVÉ HÁZEDLO VZL1
          </div>
        </div>

        {/* Bottom-right Controls Hint */}
        <div
          className={`absolute bottom-3 right-3 z-10 pointer-events-none border px-2.5 py-1 font-mono text-[10px] hidden sm:block ${
            darkMode
              ? 'bg-slate-900/90 border-slate-700 text-slate-400'
              : 'bg-white/95 border-rule text-slate-600'
          }`}
        >
          TAŽENÍ: OTÁČENÍ // KOLEČKO: PŘIBLÍŽENÍ // PRAVÉ TLAČÍTKO: POSUN
        </div>

        {/* SVG Leader Lines */}
        <svg
          ref={svgRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-[5] transition-opacity duration-200"
          aria-hidden="true"
        >
          {VZL1_CALLOUTS.map((c) => (
            <g key={c.key}>
              <line
                data-line={c.key}
                stroke={darkMode ? '#f59e0b' : '#23466e'}
                strokeWidth="1.4"
                strokeOpacity="0.85"
              />
              <circle
                data-dot={c.key}
                r="3.5"
                fill={darkMode ? '#f59e0b' : '#23466e'}
              />
            </g>
          ))}
        </svg>

        {/* HTML Callout Labels */}
        <div
          ref={labelsRef}
          className="absolute inset-0 pointer-events-none z-[6] transition-opacity duration-200"
          aria-hidden="true"
        >
          {VZL1_CALLOUTS.map((c) => (
            <div
              key={c.key}
              data-label={c.key}
              className={`absolute left-0 top-0 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold whitespace-nowrap shadow-sm border transition-opacity duration-150 ${
                darkMode
                  ? 'bg-slate-900/95 border-amber-500 text-slate-100'
                  : 'bg-white/95 border-steel text-navy'
              }`}
            >
              {c.label}
            </div>
          ))}
        </div>

        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: VIEW_POSITIONS.perspective, fov: 40 }}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <color attach="background" args={[darkMode ? '#090e1a' : '#f6f8fb']} />

          {/* Clean Studio Lighting */}
          <ambientLight intensity={darkMode ? 0.65 : 0.9} />
          <directionalLight
            position={[5, 8, 6]}
            intensity={1.15}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-5, 4, -5]} intensity={0.45} color="#d8e3ef" />
          <directionalLight position={[0, -3, 2]} intensity={0.25} />

          {/* Subtle Technical Grid Helper */}
          {showGrid && (
            <gridHelper
              args={[8, 24, darkMode ? '#334155' : '#94a3b8', darkMode ? '#1e293b' : '#e2e8f0']}
              position={[0, -0.45, 0]}
            />
          )}

          {/* VZL1 Procedural Glider Model */}
          <Vzl1Model wireframe={wireframe} />

          {/* 3D -> 2D Callout Projection */}
          <CalloutOverlayUpdater
            showLabels={showLabels}
            containerRef={containerRef}
            svgRef={svgRef}
            labelsRef={labelsRef}
          />

          {/* Camera Rig & OrbitControls */}
          <CameraRig
            targetPosition={camPosition}
            isTransitioning={isTransitioning}
            autoRotate={autoRotate}
            onTransitionEnd={() => setIsTransitioning(false)}
          />
        </Canvas>
      </div>

      {/* Bottom Engineering Status Bar */}
      <div
        className={`border-t px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] ${
          darkMode
            ? 'border-slate-700 bg-slate-800/80 text-slate-400'
            : 'border-rule bg-surface text-slate-600'
        }`}
      >
        <div className="flex items-center gap-4">
          <span>
            AKTIVNÍ POHLED:{' '}
            <strong className={`uppercase ${darkMode ? 'text-slate-100' : 'text-navy'}`}>
              {VIEW_LABELS[activeView]}
            </strong>
          </span>
          <span>
            ZOBRAZENÍ:{' '}
            <strong className={`uppercase ${darkMode ? 'text-slate-100' : 'text-navy'}`}>
              {wireframe ? 'DRÁTOVÝ MODEL' : 'STÍNOVANÝ CAD'}
            </strong>
          </span>
        </div>
        <div className={darkMode ? 'text-amber-400' : 'text-steel'}>
          OVLÁDÁNÍ: MYŠ A DOTYK // KLÁVESY 1–4
        </div>
      </div>
    </div>
  );
};
