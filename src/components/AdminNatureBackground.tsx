import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// True 3D Falling Leaves with physics and rotation using the real leaf image
function FallingLeaves() {
  const count = 300;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Load the newly extracted transparent leaf
  const leafTexture = useTexture('/real_leaf.png');
  
  const leaves = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 40,
        y: Math.random() * 20 + 10,
        z: (Math.random() - 0.5) * 40,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        speedY: 0.03 + Math.random() * 0.04, // Fall speed
        speedX: Math.random() * 0.04 - 0.02, // Wind X
        speedZ: Math.random() * 0.03 - 0.015, // Wind Z
        rotS: Math.random() * 0.03 - 0.015,  // Rotation speed
        // Adjusted scale to make the realistic leaf properly visible
        scale: Math.random() * 0.6 + 0.4,
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (meshRef.current) {
      leaves.forEach((l, i) => {
        // Natural swaying motion
        l.y -= l.speedY;
        l.x += Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.02 + l.speedX;
        l.z += Math.cos(state.clock.elapsedTime * 1.2 + i) * 0.015 + l.speedZ;
        
        // Tumbling rotation
        l.rx += l.rotS;
        l.ry += l.rotS * 2;
        l.rz += l.rotS * 0.5;
        
        // Reset leaf at top when it hits the ground
        if (l.y < -5) {
          l.y = 20;
          l.x = (Math.random() - 0.5) * 40;
          l.z = (Math.random() - 0.5) * 40;
        }

        dummy.position.set(l.x, l.y, l.z);
        dummy.rotation.set(l.rx, l.ry, l.rz);
        dummy.scale.set(l.scale, l.scale, l.scale);
        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      {/* 2D Plane allows the realistic leaf texture to display beautifully while tumbling in 3D */}
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial 
        map={leafTexture}
        transparent={true}
        alphaTest={0.05}
        side={THREE.DoubleSide}
        roughness={0.4}
        metalness={0.1}
      />
    </instancedMesh>
  );
}

export default function AdminNatureBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden z-[-5] pointer-events-none bg-black">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={60} />
        
        {/* Photorealistic HDRI Environment used as Background */}
        <Environment preset="forest" background blur={0.01} />
        
        {/* Lighting to illuminate the falling leaves naturally */}
        <ambientLight intensity={1.2} color="#fff" />
        <directionalLight position={[10, 20, 15]} intensity={2} color="#fff7e6" />
        
        <FallingLeaves />

        {/* Slow cinematic panning of the realistic environment */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
