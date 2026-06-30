import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, MeshTransmissionMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

function FloatingGlassShapes() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.08;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 25 }).map((_, i) => {
        // Mix of geometries: Cubes, Spheres, Octahedrons
        const shapeType = i % 3;
        
        return (
          <Float 
            key={i} 
            speed={1 + Math.random()} 
            rotationIntensity={1.5} 
            floatIntensity={1.5}
            position={[
              (Math.random() - 0.5) * 25, 
              (Math.random() - 0.5) * 20, 
              (Math.random() - 0.5) * 25
            ]}
          >
            <mesh>
              {shapeType === 0 && <boxGeometry args={[Math.random() * 2 + 1, Math.random() * 2 + 1, Math.random() * 2 + 1]} />}
              {shapeType === 1 && <sphereGeometry args={[Math.random() * 1.5 + 0.5, 32, 32]} />}
              {shapeType === 2 && <octahedronGeometry args={[Math.random() * 1.5 + 0.8, 0]} />}
              
              <MeshTransmissionMaterial 
                backside
                samples={4}
                thickness={3}
                chromaticAberration={0.15}
                anisotropy={0.2}
                distortion={0.3}
                distortionScale={0.5}
                temporalDistortion={0.1}
                color={['#a855f7', '#3b82f6', '#10b981', '#f43f5e'][i % 4]}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export default function Login3DBackgroundAlt() {
  return (
    <div className="absolute inset-0 z-0 bg-[#060b19] overflow-hidden pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 18]} fov={50} />
        
        <ambientLight intensity={1} />
        <directionalLight position={[10, 20, 15]} intensity={4} color="#a855f7" />
        <directionalLight position={[-10, -20, -15]} intensity={4} color="#3b82f6" />
        <pointLight position={[0, 5, -5]} intensity={3} color="#10b981" />
        
        <FloatingGlassShapes />
        
        <Stars radius={100} depth={50} count={3000} factor={3} saturation={0.5} fade speed={1} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-transparent to-[#060b19]/80 opacity-70" />
    </div>
  );
}
