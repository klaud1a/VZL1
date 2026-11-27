import React, { useMemo } from 'react';
import * as THREE from 'three';

interface TempAircraftModelProps {
  wireframe: boolean;
}

/**
 * TEMPORARY PARAMETRIC AIRCRAFT MODEL
 * -----------------------------------------------------------------------------
 * Placeholder 3D geometry representing a generic reference airframe configuration.
 *
 * TO REPLACE WITH FINAL .GLB / .GLTF MODEL:
 * 1. Place your exported file in `public/models/aircraft.glb`
 * 2. Import `useGLTF` from '@react-three/drei'
 * 3. Replace the procedural meshes below with:
 *      const { scene } = useGLTF('/models/aircraft.glb');
 *      return <primitive object={scene} />;
 */
export const TempAircraftModel: React.FC<TempAircraftModelProps> = ({ wireframe }) => {
  const { wingGeo, podGeo, boomGeo, noseGeo, stabGeo, finGeo } = useMemo(() => {
    // Simple generic cambered airfoil profile for temporary wing
    const airfoil = new THREE.Shape();
    airfoil.moveTo(0, 0);
    airfoil.quadraticCurveTo(0.2, 0.08, 0.45, 0.07);
    airfoil.quadraticCurveTo(0.68, 0.05, 0.72, 0.01);
    airfoil.lineTo(0, -0.01);
    airfoil.closePath();

    const wing = new THREE.ExtrudeGeometry(airfoil, {
      steps: 1,
      depth: 2.3,
      bevelEnabled: false,
    });
    wing.center();

    // Forward fuselage pod
    const pod = new THREE.CylinderGeometry(0.11, 0.08, 1.35, 16);
    pod.rotateX(Math.PI / 2);

    // Tapered tail boom
    const boom = new THREE.CylinderGeometry(0.032, 0.075, 2.3, 14);
    boom.rotateX(Math.PI / 2);

    // Nose cone
    const nose = new THREE.ConeGeometry(0.112, 0.34, 16);
    nose.rotateX(-Math.PI / 2);

    // Horizontal stabilizer
    const stabShape = new THREE.Shape();
    stabShape.moveTo(-0.82, 0);
    stabShape.lineTo(0.82, 0);
    stabShape.lineTo(0.68, 0.4);
    stabShape.lineTo(-0.68, 0.4);
    stabShape.closePath();
    const stab = new THREE.ExtrudeGeometry(stabShape, {
      depth: 0.025,
      bevelEnabled: false,
    });
    stab.center();

    // Vertical tail fin
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(0.46, 0);
    finShape.lineTo(0.25, 0.76);
    finShape.lineTo(0.07, 0.76);
    finShape.closePath();
    const fin = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.025,
      bevelEnabled: false,
    });
    fin.center();

    return {
      wingGeo: wing,
      podGeo: pod,
      boomGeo: boom,
      noseGeo: nose,
      stabGeo: stab,
      finGeo: fin,
    };
  }, []);

  // Utilitarian engineering palette materials (neutral aluminum/steel-blue/dark navy)
  const mainSurfaceMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: wireframe ? 0x2c4a6b : 0xdce5ef,
        roughness: 0.45,
        metalness: 0.15,
        wireframe,
        side: THREE.DoubleSide,
      }),
    [wireframe]
  );

  const fuselageMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: wireframe ? 0x0b1526 : 0x2c4a6b,
        roughness: 0.4,
        metalness: 0.25,
        wireframe,
      }),
    [wireframe]
  );

  const noseMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x0b1526,
        roughness: 0.35,
        metalness: 0.3,
        wireframe,
      }),
    [wireframe]
  );

  const dihedralRad = (4.5 * Math.PI) / 180;

  return (
    <group position={[0, 0.15, 0]}>
      {/* Forward Fuselage Pod */}
      <mesh geometry={podGeo} material={fuselageMat} position={[0, 0.08, 0.68]} castShadow receiveShadow />

      {/* Nose Tip */}
      <mesh geometry={noseGeo} material={noseMat} position={[0, 0.08, 1.5]} castShadow receiveShadow />

      {/* Rear Boom */}
      <mesh geometry={boomGeo} material={fuselageMat} position={[0, 0.07, -0.95]} castShadow receiveShadow />

      {/* Wing Saddle */}
      <mesh position={[0, 0.2, 0.22]} material={noseMat} castShadow>
        <boxGeometry args={[0.2, 0.07, 0.62]} />
      </mesh>

      {/* Main Wing Assembly (Port & Starboard) */}
      <group position={[0, 0.25, 0.22]}>
        <mesh
          geometry={wingGeo}
          material={mainSurfaceMat}
          position={[-1.14, 0.09, 0]}
          rotation={[0, Math.PI / 2, dihedralRad]}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={wingGeo}
          material={mainSurfaceMat}
          position={[1.14, 0.09, 0]}
          rotation={[0, Math.PI / 2, -dihedralRad]}
          castShadow
          receiveShadow
        />
      </group>

      {/* Horizontal Stabilizer */}
      <mesh
        geometry={stabGeo}
        material={mainSurfaceMat}
        position={[0, 0.05, -1.84]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        receiveShadow
      />

      {/* Vertical Tail Fin */}
      <mesh
        geometry={finGeo}
        material={fuselageMat}
        position={[0, 0.42, -1.94]}
        rotation={[0, Math.PI / 2, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
};
