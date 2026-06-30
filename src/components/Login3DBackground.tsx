import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

// Swirling community energy particles
function EnergySwirl() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 3000;
  
  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * 2 * Math.PI;
      // Cylinder-like radius
      const r = Math.random() * 6 + 3;
      const y = (Math.random() - 0.5) * 16;
      
      temp[i * 3] = r * Math.cos(theta);
      temp[i * 3 + 1] = y;
      temp[i * 3 + 2] = r * Math.sin(theta);
      
      // Community colors: purple, emerald, blue, amber
      const palette = ['#a855f7', '#10b981', '#3b82f6', '#f59e0b'];
      color.set(palette[Math.floor(Math.random() * palette.length)]);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { positions: temp, colors };
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.15;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={particles.positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={particles.colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial 
        size={0.06} 
        vertexColors 
        transparent 
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Floating heroic glowing geometric elements
function FloatingHeroes() {
  return (
    <group>
      {Array.from({ length: 25 }).map((_, i) => (
        <Float 
          key={i}
          speed={1.5 + Math.random()} 
          rotationIntensity={2} 
          floatIntensity={2}
          position={[
            (Math.random() - 0.5) * 25, 
            (Math.random() - 0.5) * 20, 
            (Math.random() - 0.5) * 25
          ]}
        >
          <mesh>
            <icosahedronGeometry args={[Math.random() * 0.5 + 0.3, 0]} />
            <meshStandardMaterial 
              color={['#a855f7', '#10b981', '#3b82f6', '#f59e0b'][i % 4]} 
              emissive={['#a855f7', '#10b981', '#3b82f6', '#f59e0b'][i % 4]}
              emissiveIntensity={0.6}
              roughness={0.2}
              metalness={0.8}
              wireframe={i % 3 === 0}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Login3DBackground() {
  return (
    <div className="absolute inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 18]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[15, 15, 15]} intensity={1.5} color="#a855f7" />
        <pointLight position={[-15, -15, -15]} intensity={1.5} color="#10b981" />
        
        <EnergySwirl />
        <FloatingHeroes />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1.5} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90" />
    </div>
  );
}
