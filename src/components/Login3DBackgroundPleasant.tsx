import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float } from '@react-three/drei';
import * as THREE from 'three';

function PleasantOrbs() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Extremely gentle, calming camera pan
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 25 }).map((_, i) => (
        <Float 
          key={i} 
          speed={0.5 + Math.random() * 0.8} // Slow, calming drift speed
          rotationIntensity={0.5} 
          floatIntensity={2}
          position={[
            (Math.random() - 0.5) * 35, 
            (Math.random() - 0.5) * 25, 
            (Math.random() - 0.5) * 30 - 5
          ]}
        >
          <mesh>
            <sphereGeometry args={[Math.random() * 2.5 + 1, 64, 64]} />
            <meshStandardMaterial 
              // Soft, pleasant, calming pastel colors that look great on dark mode
              color={['#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#2dd4bf'][i % 5]}
              roughness={0.1}
              metalness={0.6}
              envMapIntensity={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Login3DBackgroundPleasant() {
  return (
    <div className="absolute inset-0 z-0 bg-[#0a0f1e] overflow-hidden pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 22]} fov={55} />
        
        {/* Soft, pleasant lighting */}
        <ambientLight intensity={1.5} color="#e2e8f0" />
        <directionalLight position={[10, 20, 15]} intensity={3} color="#ffffff" />
        <pointLight position={[-15, -10, -10]} intensity={4} color="#818cf8" />
        
        {/* Deep soft fog to fade things out gently */}
        <fog attach="fog" args={['#0a0f1e', 15, 45]} />
        
        <PleasantOrbs />
      </Canvas>
    </div>
  );
}
