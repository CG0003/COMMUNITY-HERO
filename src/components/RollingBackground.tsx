import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function RollingBackground() {
  // Use global viewport scroll progress to ensure parallax works as the user scrolls the page
  const { scrollYProgress } = useScroll();

  // Map global scroll progress to nice rotation (0 to 25 degrees)
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  
  // Map global scroll progress to scale expansion (1 to 1.25)
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  
  // Map global scroll progress to vertical shifting (0 to -12%) for a deep 3D parallax effect
  const translateY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  // Dynamically render random digital nodes/grid points on the canvas
  const [nodes, setNodes] = useState<{ x: number; y: number; size: number }[]>([]);

  useEffect(() => {
    // Generate high-density star nodes for the backbone network
    const generated = Array.from({ length: 45 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
    }));
    setNodes(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-20] bg-[#f9f8ff]">
      {/* Heavy radial vignette to pull focus to the center content using soft lavender tones */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#f3f0ff_85%)] z-10" />

      {/* Grid Pattern Background overlay that rolls and pans */}
      <motion.div 
        style={{
          rotate,
          scale,
          y: translateY,
        }}
        className="absolute inset-[-30%] opacity-[0.45]"
      >
        {/* Soft Lavender Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.06)_1.5px,transparent_1.5px),linear-gradient(to_bottom,rgba(139,92,246,0.06)_1.5px,transparent_1.5px)] bg-[size:5rem_5rem]" />
        
        {/* iOS-style Pastel Lavender Ambient Glow Orbs */}
        <div className="absolute top-[15%] left-[10%] w-[50rem] h-[50rem] rounded-full bg-purple-300/25 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[15%] right-[5%] w-[55rem] h-[55rem] rounded-full bg-violet-300/25 blur-[140px]" />
        <div className="absolute top-[50%] left-[45%] w-[40rem] h-[40rem] rounded-full bg-fuchsia-300/20 blur-[110px]" />

        {/* Delicate pastel connection lines */}
        <svg className="absolute inset-0 w-full h-full text-violet-400/25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d8b4fe" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          
          <path 
            d="M 100,200 L 500,400 L 800,200 L 1200,600 L 1600,400 M 300,800 L 700,500 L 1100,900 L 1500,600 M 200,1000 L 600,600 L 1000,1200 L 1400,800" 
            fill="none" 
            stroke="url(#glowGrad)" 
            strokeWidth="2"
            strokeDasharray="10 5"
          />

          <path 
            d="M 100,500 L 600,300 L 900,700 L 1300,200 M 400,100 L 800,400 L 1200,300 L 1600,800" 
            fill="none" 
            stroke="#c084fc" 
            strokeOpacity="0.2" 
            strokeWidth="1.2"
          />

          {/* Glowing pulse rings on connections */}
          <circle cx="500" cy="400" r="6" fill="#c084fc" className="animate-ping" style={{ transformOrigin: '500px 400px' }} />
          <circle cx="1100" cy="900" r="10" fill="#a78bfa" className="animate-pulse" style={{ transformOrigin: '1100px 900px' }} />
          <circle cx="800" cy="200" r="5" fill="#f472b6" className="animate-ping" style={{ transformOrigin: '800px 200px' }} />
        </svg>

        {/* Soft constellation nodes */}
        {nodes.map((node, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-violet-400/40 shadow-[0_0_8px_rgba(167,139,250,0.4)] animate-pulse"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: `${node.size}px`,
              height: `${node.size}px`,
              animationDelay: `${i * 0.12}s`,
              animationDuration: `${2.5 + (i % 3)}s`
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
