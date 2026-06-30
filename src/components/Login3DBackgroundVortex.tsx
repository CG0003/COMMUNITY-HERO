import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function VortexParticles() {
  const count = 12000; // Large number of particles for a very noticeable swirling vortex
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      // Funnel shape
      const radius = Math.random() * 20 + 3;
      const theta = Math.random() * 2 * Math.PI;
      // Spread them vertically
      const y = (Math.random() - 0.5) * 50;
      
      // Speed is faster closer to the center
      const speed = (Math.random() * 0.02 + 0.01) * (20 / Math.max(radius, 1));
      
      // Vibrant glowing colors: Neon Cyan to Hot Pink
      const color = new THREE.Color().setHSL(Math.random() * 0.15 + 0.55, 0.9, 0.6);
      
      arr.push({ radius, theta, y, speed, color });
    }
    return arr;
  }, [count]);

  const colorArray = useMemo(() => {
    const arr = new Float32Array(count * 3);
    particles.forEach((p, i) => {
      arr[i * 3] = p.color.r;
      arr[i * 3 + 1] = p.color.g;
      arr[i * 3 + 2] = p.color.b;
    });
    return arr;
  }, [particles]);

  useFrame((state) => {
    if (meshRef.current) {
      // Fast rotation of the whole group
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
      
      particles.forEach((p, i) => {
        p.theta += p.speed;
        // Make them slowly rise to create an updraft vortex effect
        p.y += 0.05;
        if (p.y > 25) {
          p.y = -25;
        }
        
        const x = p.radius * Math.cos(p.theta);
        const z = p.radius * Math.sin(p.theta);

        dummy.position.set(x, p.y, z);
        
        // Make inner particles smaller, outer larger
        const scale = Math.max(0.2, p.radius / 8);
        dummy.scale.setScalar(scale);
        
        // Tumbling rotation
        dummy.rotation.x += 0.02;
        dummy.rotation.y += 0.02;

        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshBasicMaterial toneMapped={false} />
      <instancedBufferAttribute attach="instanceColor" args={[colorArray, 3]} />
    </instancedMesh>
  );
}

export default function Login3DBackgroundVortex() {
  return (
    <div className="absolute inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, -5, 20]} fov={70} />
        <fog attach="fog" args={['#020617', 5, 45]} />
        <VortexParticles />
      </Canvas>
    </div>
  );
}
