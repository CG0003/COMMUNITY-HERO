import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, Billboard, useTexture, Environment, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Realistic Billboard Tree using Additive Blending/Luminance Alpha to isolate the black background
function RealisticTree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  const treeTex = useTexture('/lavender_tree.png');
  
  return (
    <Billboard position={position} follow={true} lockX={false} lockY={true} lockZ={false}>
      {/* Scale the billboard to match realistic tree proportions. */}
      <mesh scale={[scale * 12, scale * 12, 1]} position={[0, scale * 5, 0]}>
        <planeGeometry />
        <meshBasicMaterial 
          map={treeTex} 
          alphaMap={treeTex}
          transparent={true} 
          depthWrite={false}
          side={THREE.DoubleSide} 
          alphaTest={0.05}
        />
      </mesh>
    </Billboard>
  );
}

// Particle System for 3D Flying Realistic Lavender Petals
function FlyingRealisticPetals() {
  const count = 500; // Dense petal storm
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const petalTex = useTexture('/lavender_petal.png');
  
  const petals = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 60,
        y: Math.random() * 30,
        z: (Math.random() - 0.5) * 50 - 5,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        speedY: 0.015 + Math.random() * 0.05, // falling speed
        speedX: Math.random() * 0.08 - 0.02, // spring breeze
        speedZ: Math.random() * 0.04 - 0.02,
        speedR: Math.random() * 0.06,        // spinning/fluttering
        scale: 0.2 + Math.random() * 0.5,
      });
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (meshRef.current) {
      petals.forEach((p, i) => {
        // Organic flutter effect
        p.y -= p.speedY;
        p.x += Math.sin(Date.now() * 0.002 + i) * 0.02 + p.speedX;
        p.z += Math.cos(Date.now() * 0.0015 + i) * 0.015 + p.speedZ;
        
        // Flutter rotation
        p.rx += p.speedR;
        p.ry += p.speedR * 0.5;
        p.rz += p.speedR;
        
        // Loop petals
        if (p.y < -1) {
          p.y = 30;
          p.x = (Math.random() - 0.5) * 60;
          p.z = (Math.random() - 0.5) * 50 - 5;
        }

        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx, p.ry, p.rz);
        dummy.scale.set(p.scale, p.scale, p.scale);
        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      {/* Petal shape */}
      <planeGeometry args={[1.5, 1.5]} />
      <meshBasicMaterial 
        map={petalTex}
        alphaMap={petalTex}
        transparent={true}
        depthWrite={false}
        side={THREE.DoubleSide} 
        alphaTest={0.05}
      />
    </instancedMesh>
  );
}

export default function NatureBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden z-[-5] pointer-events-none bg-black">
      <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        {/* Cinematic camera lens */}
        <PerspectiveCamera makeDefault position={[0, 3, 14]} fov={45} />
        
        {/* Atmospheric Fog linking the environment and the floor */}
        <fog attach="fog" args={['#302038', 12, 40]} />

        {/* Photorealistic HDRI Environment Lighting */}
        <Environment preset="dawn" background blur={0.1} />
        
        {/* Subtle fill lights to highlight the petals */}
        <ambientLight intensity={0.4} color="#e5c8ed" />
        <directionalLight position={[10, 20, 15]} intensity={1.5} color="#fff1d0" castShadow />
        
        {/* Ultra-Realistic Wet Glass Floor */}
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[150, 150]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={60}
            roughness={0.7}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#140c17"
            metalness={0.6}
            mirror={0.8}
          />
        </mesh>

        {/* Photorealistic Spring Lavender Trees using Suspense */}
        <Suspense fallback={null}>
          <group position={[0, -0.5, 0]}>
            <RealisticTree position={[-10, 0, -8]} scale={1.2} />
            <RealisticTree position={[12, 0, -12]} scale={1.5} />
            <RealisticTree position={[-15, 0, -18]} scale={1.8} />
            <RealisticTree position={[18, 0, -22]} scale={1.6} />
            <RealisticTree position={[-6, 0, -26]} scale={2.0} />
            <RealisticTree position={[8, 0, -28]} scale={1.9} />
            <RealisticTree position={[-20, 0, -5]} scale={1.3} />
            <RealisticTree position={[22, 0, -7]} scale={1.1} />

            {/* Dense Animated Realistic Flying Petals */}
            <FlyingRealisticPetals />
          </group>
        </Suspense>
        
        {/* Subtle cinematic panning */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={false}
          autoRotate={true}
          autoRotateSpeed={0.4}
          target={[0, 4, 0]}
        />
      </Canvas>
    </div>
  );
}
