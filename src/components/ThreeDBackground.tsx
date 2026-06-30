import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera, OrbitControls, useTexture, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Trash2, AlertTriangle, Lightbulb, Droplets, MapPin } from 'lucide-react';

// An abstract floating network representing the "Community Network" (Used on Home Page)
function CommunityNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodesCount = 40;
  
  const nodePositions = useMemo(() => {
    const positions = new Float32Array(nodesCount * 3);
    for (let i = 0; i < nodesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Float 
          key={i} 
          speed={1.5} 
          rotationIntensity={1.5} 
          floatIntensity={2} 
          position={[
            (Math.random() - 0.5) * 15, 
            (Math.random() - 0.5) * 10, 
            (Math.random() - 0.5) * 15
          ]}
        >
          <mesh>
            <octahedronGeometry args={[Math.random() * 0.8 + 0.4, 0]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#8b5cf6" : "#10b981"} 
              wireframe
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodesCount} array={nodePositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#c084fc" transparent opacity={0.8} />
      </points>
    </group>
  );
}

// Markers for the realistic globe
const GLOBE_MARKERS = [
  { id: 1, type: 'waste', lat: 34.05, lng: -118.24, icon: Trash2, color: 'bg-blue-500', locationName: 'Los Angeles, CA', problemsSolved: 142 },
  { id: 2, type: 'light', lat: 40.71, lng: -74.00, icon: Lightbulb, color: 'bg-amber-500', locationName: 'New York, NY', problemsSolved: 328 },
  { id: 3, type: 'hazard', lat: 51.50, lng: -0.12, icon: AlertTriangle, color: 'bg-emerald-500', locationName: 'London, UK', problemsSolved: 89 },
  { id: 4, type: 'water', lat: -33.86, lng: 151.20, icon: Droplets, color: 'bg-blue-400', locationName: 'Sydney, AU', problemsSolved: 56 },
  { id: 5, type: 'infrastructure', lat: 35.67, lng: 139.65, icon: MapPin, color: 'bg-rose-400', locationName: 'Tokyo, JP', problemsSolved: 215 },
  { id: 6, type: 'light', lat: -23.55, lng: -46.63, icon: Lightbulb, color: 'bg-amber-500', locationName: 'São Paulo, BR', problemsSolved: 174 },
  { id: 7, type: 'hazard', lat: 19.07, lng: 72.87, icon: AlertTriangle, color: 'bg-emerald-500', locationName: 'Mumbai, IN', problemsSolved: 312 },
  { id: 8, type: 'waste', lat: -1.29, lng: 36.82, icon: Trash2, color: 'bg-blue-500', locationName: 'Nairobi, KE', problemsSolved: 43 }
];

function latLongToVector3(lat: number, lon: number, radius: number) {
  var phi = (90 - lat) * (Math.PI / 180);
  var theta = (lon + 180) * (Math.PI / 180);

  var x = -(radius * Math.sin(phi) * Math.cos(theta));
  var z = (radius * Math.sin(phi) * Math.sin(theta));
  var y = (radius * Math.cos(phi));

  return new THREE.Vector3(x, y, z);
}

// A highly realistic Earth Globe (Used on Dashboard)
function RealGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  
  // High-res realistic Earth texture
  const earthTexture = useTexture('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');

  useFrame((state) => {
    if (globeRef.current) {
      // Smooth realistic Earth rotation
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      globeRef.current.rotation.x = 0.2; // Axial tilt
    }
  });

  return (
    <group position={[0, -2, -5]} ref={globeRef}>
      {/* The Earth */}
      <mesh>
        <sphereGeometry args={[10, 64, 64]} />
        <meshStandardMaterial 
          map={earthTexture} 
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>
      
      {/* Map Markers Overlay */}
      {GLOBE_MARKERS.map((marker) => {
        // Place markers slightly above the globe surface (radius 10.1)
        const pos = latLongToVector3(marker.lat, marker.lng, 10.1);
        const Icon = marker.icon;
        
        return (
          <Html key={marker.id} position={[pos.x, pos.y, pos.z]} center zIndexRange={[100, 0]}>
            <div className="group relative pointer-events-auto">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white/90 ${marker.color} flex items-center justify-center text-white shadow-lg shadow-black/50 transition-transform cursor-pointer group-hover:scale-110`}>
                <Icon className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
              </div>
              
              {/* Hover Tooltip */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center">
                <div className="bg-slate-900/95 backdrop-blur-md text-white whitespace-nowrap px-3.5 py-2.5 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col items-center gap-1 min-w-[120px]">
                  <span className="font-bold text-xs sm:text-sm">{marker.locationName}</span>
                  <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full mt-0.5">
                    <span className="font-mono text-[10px] sm:text-xs font-bold">{marker.problemsSolved}</span>
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold">Solved</span>
                  </div>
                </div>
                {/* Tooltip Arrow */}
                <div className="w-2.5 h-2.5 bg-slate-900/95 rotate-45 -mt-1.5 border-r border-b border-white/10 shadow-sm"></div>
              </div>
            </div>
          </Html>
        );
      })}
      
      {/* Subtle atmospheric blue glow */}
      <mesh>
        <sphereGeometry args={[10.3, 64, 64]} />
        <meshBasicMaterial 
          color="#3b82f6" 
          transparent 
          opacity={0.15} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false} 
        />
      </mesh>
    </group>
  );
}

// Main container handling conditional rendering
export default function ThreeDBackground({ monochrome = false }: { monochrome?: boolean }) {
  // Using the monochrome prop flag to determine if we are on the dashboard
  const isDashboard = monochrome; 

  return (
    <div className={`fixed inset-0 overflow-hidden z-[-10] ${isDashboard ? 'bg-[#010818]' : 'bg-[#030514]'}`}>
      {/* Deep space background always active in Dark Theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#01020a] via-[#04061a] to-[#010107]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)] z-10 opacity-70 pointer-events-none" />

      <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}>
        <PerspectiveCamera makeDefault position={[0, 0, isDashboard ? 18 : 15]} fov={45} />
        
        {/* Realistic Sun lighting for the earth, or abstract colored lighting for the floating nodes */}
        <ambientLight intensity={isDashboard ? 0.2 : 0.5} />
        <pointLight position={[20, 15, 15]} intensity={isDashboard ? 2.5 : 1} color={isDashboard ? "#ffffff" : "#8b5cf6"} />
        <pointLight position={[-10, -10, -10]} intensity={isDashboard ? 0.2 : 0.5} color={isDashboard ? "#93c5fd" : "#10b981"} />
        
        {/* Render Realistic Earth on Dashboard, Floating Nodes on Home Page */}
        <Suspense fallback={null}>
          {isDashboard ? <RealGlobe /> : <CommunityNetwork />}
        </Suspense>
        
        <Stars radius={60} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={true}
          autoRotate={!isDashboard}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.3}
          minPolarAngle={Math.PI / 2 - 0.3}
        />
      </Canvas>
    </div>
  );
}
