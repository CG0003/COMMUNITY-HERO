import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface Orb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

export default function SpaceBackground() {
  // Use scroll progress for viewport-linked rolling parallax
  const { scrollYProgress } = useScroll();

  // Create smooth scroll transforms for rolling/drift effect
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const translateY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  const [orbs, setOrbs] = useState<Orb[]>([]);
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const orbColors = [
      'rgba(147, 51, 234, 0.22)',  // Deep Purple Nebula
      'rgba(219, 39, 119, 0.15)',  // Soft Fuchsia / Pink Dust
      'rgba(79, 70, 229, 0.20)',   // Royal Indigo Core
      'rgba(6, 182, 212, 0.18)',   // Cyan Space Clouds
    ];
    
    // Generate organic ambient light nebulae
    const generatedOrbs = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      size: Math.random() * 400 + 350, // Large, majestic soft nebulas
      color: orbColors[i % orbColors.length],
    }));
    setOrbs(generatedOrbs);

    // Generate dense starfield matching the user's beautiful cosmos image
    const generatedStars = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() > 0.85 ? Math.random() * 2 + 1.5 : Math.random() * 1 + 0.5, // some bright stars, mostly fine stars
      opacity: Math.random() * 0.7 + 0.3,
      duration: Math.random() * 3 + 2, // Twinkle duration
      delay: Math.random() * 5,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-20] bg-[#030514]">
      {/* Deep space shadow layers & gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#01020a] via-[#04061a] to-[#010107]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)] z-10 opacity-60" />

      {/* The main rolling layer */}
      <motion.div 
        style={{
          rotate,
          scale,
          y: translateY,
        }}
        className="absolute inset-[-15%] z-0"
      >
        {/* Render the twinkling starfield */}
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            animate={{
              opacity: [star.opacity, star.opacity * 0.2, star.opacity],
              scale: star.size > 1.5 ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: star.delay,
            }}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: star.size > 1.5 ? '0 0 8px rgba(255, 255, 255, 0.8)' : 'none',
            }}
          />
        ))}

        {/* Render the majestic soft nebula dust clouds */}
        {orbs.map((orb) => (
          <motion.div
            key={orb.id}
            className="absolute rounded-full blur-[120px] mix-blend-screen"
            animate={{
              x: [0, Math.sin(orb.id) * 40, 0],
              y: [0, Math.cos(orb.id) * 40, 0],
            }}
            transition={{
              duration: 15 + (orb.id % 3) * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              backgroundColor: orb.color,
            }}
          />
        ))}

        {/* Beautiful high contrast glowing constellations */}
        <svg className="absolute inset-0 w-full h-full text-indigo-400/10" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M 15%,25% L 22%,35% L 18%,50% M 45%,15% L 50%,28% L 62%,22% L 55%,45% M 80%,65% L 85%,80% L 75%,90%" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          {/* Constellation anchor stars */}
          <circle cx="15%" cy="25%" r="2" fill="rgba(255, 255, 255, 0.6)" className="animate-pulse" />
          <circle cx="22%" cy="35%" r="2.5" fill="rgba(147, 51, 234, 0.6)" />
          <circle cx="50%" cy="28%" r="3" fill="rgba(255, 255, 255, 0.7)" />
          <circle cx="62%" cy="22%" r="2" fill="rgba(6, 182, 212, 0.6)" />
          <circle cx="85%" cy="80%" r="3" fill="rgba(255, 255, 255, 0.8)" />
        </svg>
      </motion.div>
    </div>
  );
}
