import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Html } from '@react-three/drei';
import * as THREE from 'three';

const VectorArrow: React.FC<{ target: [number, number, number] }> = ({ target }) => {
  const ref = useRef<THREE.Group>(null);
  const end = new THREE.Vector3(target[0] * 2, target[2] * 2, -target[1] * 2);

  useFrame(() => {
    if (ref.current) {
      (ref.current.children[0] as THREE.Mesh).position.copy(end);
      (ref.current.children[1] as any).geometry.setFromPoints([new THREE.Vector3(0, 0, 0), end]);
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
      <Line points={[[0, 0, 0], [end.x, end.y, end.z]]} color="#8b5cf6" lineWidth={3} />
    </group>
  );
};

export const BlochSphere: React.FC<{ vector: [number, number, number] }> = ({ vector }) => {
  return (
    <div className="w-full h-[380px] bg-black/40 rounded-xl border border-border relative">
      <Canvas camera={{ position: [3, 3, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <mesh>
          <sphereGeometry args={[2, 32, 32]} />
          <meshBasicMaterial color="#27272a" wireframe transparent opacity={0.15} />
        </mesh>
        <Line points={[[-2.5, 0, 0], [2.5, 0, 0]]} color="#ef4444" />
        <Html position={[2.7, 0, 0]} center><span className="text-xs font-mono text-red-400">|+x⟩</span></Html>
        <Line points={[[0, 0, -2.5], [0, 0, 2.5]]} color="#10b981" />
        <Html position={[0, 0, -2.7]} center><span className="text-xs font-mono text-emerald-400">|+y⟩</span></Html>
        <Line points={[[0, -2.5, 0], [0, 2.5, 0]]} color="#3b82f6" />
        <Html position={[0, 2.7, 0]} center><span className="text-xs font-mono text-blue-400">|0⟩</span></Html>
        <VectorArrow target={vector} />
        <OrbitControls enableZoom={true} maxDistance={6} minDistance={2} />
      </Canvas>
    </div>
  );
};
