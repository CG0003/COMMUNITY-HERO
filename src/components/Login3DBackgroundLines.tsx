import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float } from '@react-three/drei';
import * as THREE from 'three';

function GlowingLineShapes() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Rotating the entire group creates a very noticeable overarching 3D motion
      group.current.rotation.y = state.clock.elapsedTime * 0.15;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 25 }).map((_, i) => (
        <Float 
          key={i} 
          speed={1.5 + Math.random()} 
          rotationIntensity={2.5} 
          floatIntensity={2.5}
          position={[
            (Math.random() - 0.5) * 45, 
            (Math.random() - 0.5) * 30, 
            (Math.random() - 0.5) * 35 - 5
          ]}
        >
          <mesh>
            {/* Complex 3D geometries rendered strictly as lines/wireframes */}
            {i % 3 === 0 && <icosahedronGeometry args={[Math.random() * 3 + 1.5, 1]} />}
            {i % 3 === 1 && <torusKnotGeometry args={[Math.random() * 2 + 1, 0.4, 64, 8]} />}
            {i % 3 === 2 && <octahedronGeometry args={[Math.random() * 3 + 2, 0]} />}
            
            <meshStandardMaterial 
              color={['#0ea5e9', '#8b5cf6', '#f43f5e', '#10b981', '#f59e0b'][i % 5]}
              wireframe={true} // This makes the shapes into noticeable lines
              emissive={['#0ea5e9', '#8b5cf6', '#f43f5e', '#10b981', '#f59e0b'][i % 5]}
              emissiveIntensity={2} // Glowing lines
              transparent
              opacity={0.9}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// A moving wireframe grid floor for incredible depth and noticeable motion
function WireframeGrid() {
  const gridRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (gridRef.current) {
      // Continuous motion towards the camera
      gridRef.current.position.z = (state.clock.elapsedTime * 4) % 10;
    }
  });

  return (
    <mesh ref={gridRef} position={[0, -15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[200, 200, 80, 80]} />
      <meshBasicMaterial color="#312e81" wireframe={true} transparent opacity={0.4} />
    </mesh>
  );
}

export default function Login3DBackgroundLines() {
  return (
    <div className="absolute inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 25]} fov={60} />
        
        {/* Deep fog ensures lines fade into the distance beautifully */}
        <fog attach="fog" args={['#020617', 10, 50]} />
        
        <ambientLight intensity={1} />
        
        <GlowingLineShapes />
        <WireframeGrid />
      </Canvas>
    </div>
  );
}
