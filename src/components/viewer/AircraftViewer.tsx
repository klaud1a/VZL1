import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw, Grid, Box } from 'lucide-react';
import { TempAircraftModel } from './TempAircraftModel';

export type CameraViewPreset = 'perspective' | 'front' | 'side' | 'top';

const VIEW_POSITIONS: Record<CameraViewPreset, [number, number, number]> = {
  perspective: [3.6, 2.2, 3.6],
  front: [0, 0.35, 5.2],
  side: [5.2, 0.35, 0],
  top: [0, 5.6, 0.01],
};

const VIEW_LABELS: Record<CameraViewPreset, string> = {
  perspective: 'Perspektiva',
  front: 'Zepředu',
  side: 'Z boku',
  top: 'Shora',
};

const DEFAULT_TARGET: [number, number, number] = [0, 0.2, -0.1];

interface CameraRigProps {
  targetPosition: [number, number, number];
  isTransitioning: boolean;
  onTransitionEnd: () => void;
}

const CameraRig: React.FC<CameraRigProps> = ({
  targetPosition,
  isTransitioning,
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
      minDistance={1.5}
      maxDistance={10}
      target={DEFAULT_TARGET}
    />
  );
};

export const AircraftViewer: React.FC = () => {
  const [activeView, setActiveView] = useState<CameraViewPreset>('perspective');
  const [wireframe, setWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [camPosition, setCamPosition] = useState<[number, number, number]>(
    VIEW_POSITIONS.perspective
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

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
    <div className="border border-rule bg-white flex flex-col">
      {/* Top CAD Viewport Control Strip */}
      <div className="border-b border-rule bg-surface px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: View Preset Buttons */}
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Pohledy kamery">
          <span className="font-mono text-[11px] font-semibold text-steel uppercase tracking-wider mr-2 hidden sm:inline">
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
                    ? 'bg-navy text-white border-navy font-semibold'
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
            onClick={() => setWireframe(!wireframe)}
            aria-pressed={wireframe}
            className={`btn-util px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5 ${
              wireframe
                ? 'bg-steel text-white border-steel font-semibold'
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
                ? 'bg-surface-tint text-steel border-steel/50 font-semibold'
                : 'bg-white text-slate-500 border-rule hover:bg-surface'
            }`}
          >
            <Grid className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Mřížka</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="btn-util px-2.5 py-1 border border-rule bg-white text-navy hover:bg-surface-tint font-mono text-[11px] uppercase tracking-wide flex items-center gap-1.5"
            title="Obnovit výchozí pohled kamery"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] tech-grid-bg">
        {/* Top-left CAD Overlay Status */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none bg-white/95 border border-rule px-2.5 py-1.5 font-mono text-[10px] text-navy space-y-0.5">
          <div className="font-semibold tracking-wider text-steel">
            CAD PROHLÍŽEČ // OTÁČENÍ 360°
          </div>
          <div className="text-slate-600">
            MODEL: DOČASNÁ GEOMETRIE (PŘIPRAVENO PRO .GLB)
          </div>
        </div>

        {/* Bottom-right Controls Hint */}
        <div className="absolute bottom-3 right-3 z-10 pointer-events-none bg-white/95 border border-rule px-2.5 py-1 font-mono text-[10px] text-slate-600 hidden sm:block">
          TAŽENÍ: OTÁČENÍ // KOLEČKO: PŘIBLÍŽENÍ // PRAVÉ TLAČÍTKO: POSUN
        </div>

        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: VIEW_POSITIONS.perspective, fov: 40 }}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <color attach="background" args={['#f6f8fb']} />

          {/* Clean Neutral Studio Lighting */}
          <ambientLight intensity={0.9} />
          <directionalLight
            position={[5, 8, 6]}
            intensity={1.1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-5, 4, -5]} intensity={0.45} color="#d8e3ef" />
          <directionalLight position={[0, -3, 2]} intensity={0.25} />

          {/* Subtle Technical Grid Helper */}
          {showGrid && (
            <gridHelper
              args={[8, 24, '#94a3b8', '#e2e8f0']}
              position={[0, -0.45, 0]}
            />
          )}

          {/* Temporary Aircraft Model */}
          <TempAircraftModel wireframe={wireframe} />

          {/* Camera Rig & OrbitControls */}
          <CameraRig
            targetPosition={camPosition}
            isTransitioning={isTransitioning}
            onTransitionEnd={() => setIsTransitioning(false)}
          />
        </Canvas>
      </div>

      {/* Bottom Engineering Status Bar */}
      <div className="border-t border-rule bg-surface px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-600">
        <div className="flex items-center gap-4">
          <span>
            AKTIVNÍ POHLED: <strong className="text-navy uppercase">{VIEW_LABELS[activeView]}</strong>
          </span>
          <span>
            ZOBRAZENÍ: <strong className="text-navy uppercase">{wireframe ? 'DRÁTOVÝ MODEL' : 'STÍNOVANÝ CAD'}</strong>
          </span>
        </div>
        <div className="text-steel">
          OVLÁDÁNÍ: MYŠ A DOTYK // KLÁVESY 1–4
        </div>
      </div>
    </div>
  );
};
