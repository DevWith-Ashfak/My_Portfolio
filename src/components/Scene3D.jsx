import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function IcosahedronGeometry({ mousePosition, isMobile }) {
  const meshRef = useRef();
  const wireframeRef = useRef();

  const geom = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(isMobile ? 1.2 : 1.8, 1);
    return geo;
  }, [isMobile]);

  const particlesGeom = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 0.8;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2 + mousePosition.y * 0.5;
      meshRef.current.rotation.y = t * 0.4 + mousePosition.x * 0.5;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = Math.sin(t * 0.3) * 0.2 + mousePosition.y * 0.5;
      wireframeRef.current.rotation.y = t * 0.4 + mousePosition.x * 0.5 + 0.1;
      wireframeRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.02);
    }
  });

  return (
    <group>
      {/* Solid icosahedron */}
      <mesh ref={meshRef} geometry={geom}>
        <meshPhysicalMaterial
          color="#00E5C7"
          metalness={0.1}
          roughness={0.2}
          transparent
          opacity={0.15}
          envMapIntensity={0.5}
          clearcoat={0.1}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireframeRef} geometry={geom}>
        <meshBasicMaterial
          color="#00E5C7"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Outer wireframe (larger) */}
      <mesh rotation={[0, 0, 0]} scale={1.2}>
        <icosahedronGeometry args={[isMobile ? 1.2 : 1.8, 2]} />
        <meshBasicMaterial
          color="#7B61FF"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Orbiting particles */}
      <points geometry={particlesGeom}>
        <pointsMaterial
          color="#00E5C7"
          size={0.02}
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Ambient light rings */}
      <Ring radius={2.4} color="#00E5C7" opacity={0.05} rotationSpeed={0.6} />
      <Ring radius={2.7} color="#7B61FF" opacity={0.04} rotationSpeed={-0.4} />
    </group>
  );
}

function Ring({ radius, color, opacity, rotationSpeed }) {
  const ringRef = useRef();

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * rotationSpeed) * 0.3;
      ringRef.current.rotation.y = state.clock.getElapsedTime() * rotationSpeed * 0.5;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.005, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

export default function Scene3D({ mousePosition, isMobile }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00E5C7" />
      <pointLight position={[-10, -5, -5]} intensity={0.5} color="#7B61FF" />
      <IcosahedronGeometry mousePosition={mousePosition} isMobile={isMobile} />
    </>
  );
}
