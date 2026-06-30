import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function CityGrid() {
  const count = 350;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const buildings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      // Leave a central grand avenue clear
      let x = (Math.random() - 0.5) * 80;
      if (Math.abs(x) < 5.5) {
        x = x < 0 ? x - 5.5 : x + 5.5;
      }
      const z = (Math.random() - 0.5) * 120;
      
      // Heights vary to create a dynamic skyline. Taller buildings further back from the road
      const height = Math.random() * 20 + Math.random() * Math.abs(x) * 0.5 + 4;
      
      // Building dimensions
      const width = Math.random() * 2.5 + 1.5;
      const depth = Math.random() * 2.5 + 1.5;
      
      // Sleek metallic cityscape colors (dark blues, slates, charcoals)
      const color = new THREE.Color().setHSL(0.6, 0.3, Math.random() * 0.2 + 0.1);

      arr.push({ x, z, width, height, depth, color });
    }
    return arr;
  }, [count]);

  const colorArray = useMemo(() => {
    const arr = new Float32Array(count * 3);
    buildings.forEach((b, i) => {
      arr[i * 3] = b.color.r;
      arr[i * 3 + 1] = b.color.g;
      arr[i * 3 + 2] = b.color.b;
    });
    return arr;
  }, [buildings]);

  useFrame((state) => {
    if (meshRef.current) {
      const speed = 12; // Fast driving speed for noticeable 3D motion
      const time = state.clock.elapsedTime;
      
      buildings.forEach((b, i) => {
        // Continuous scrolling effect towards the camera
        let currentZ = b.z + time * speed;
        // Wrap around seamlessly (-60 to 60)
        currentZ = ((currentZ + 60) % 120) - 60;

        dummy.position.set(b.x, b.height / 2, currentZ);
        dummy.scale.set(b.width, b.height, b.depth);
        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      {/* Sleek, reflective glass/metal material for modern city buildings */}
      <meshStandardMaterial 
        roughness={0.2} 
        metalness={0.8}
      />
      <instancedBufferAttribute attach="instanceColor" args={[colorArray, 3]} />
    </instancedMesh>
  );
}

// Glowing streaks of traffic moving along the avenue
function Traffic() {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      // Traffic moves faster than the buildings to simulate relative speed
      group.current.position.z = (state.clock.elapsedTime * 25) % 20;
    }
  });

  return (
    <group ref={group}>
      {/* Red tail lights (moving away on the right lane) */}
      {Array.from({length: 12}).map((_, i) => (
        <mesh key={`red-${i}`} position={[2, 0.2, -i * 20]}>
          <boxGeometry args={[0.3, 0.1, 2]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      ))}
      {/* White/Blue headlights (moving towards on the left lane) */}
      {Array.from({length: 12}).map((_, i) => (
        <mesh key={`white-${i}`} position={[-2, 0.2, -i * 20 - 10]}>
          <boxGeometry args={[0.3, 0.1, 2]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      ))}
    </group>
  );
}

export default function Login3DBackgroundCity() {
  return (
    <div className="absolute inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
      <Canvas>
        {/* Camera angled to look down the modern city avenue */}
        <PerspectiveCamera makeDefault position={[0, 2.5, 12]} fov={60} />
        
        {/* Deep city fog for cinematic depth */}
        <fog attach="fog" args={['#020617', 5, 50]} />
        
        <ambientLight intensity={0.4} />
        {/* Nighttime city illumination */}
        <directionalLight position={[-10, 20, -15]} intensity={2} color="#38bdf8" />
        <directionalLight position={[10, 15, 10]} intensity={1.5} color="#818cf8" />
        
        {/* Warm street lighting radiating down the avenue */}
        <pointLight position={[0, 6, 5]} intensity={4} color="#f59e0b" distance={40} />
        
        {/* Road surface */}
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11, 140]} />
          <meshStandardMaterial color="#09090b" roughness={0.7} metalness={0.2} />
        </mesh>

        <CityGrid />
        <Traffic />
      </Canvas>
    </div>
  );
}
