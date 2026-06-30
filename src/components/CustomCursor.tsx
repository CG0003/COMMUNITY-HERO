import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Position motion values for high performance (no React re-renders on move)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring animations for the trail ring
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect mobile / touch-only devices
    const checkDevice = () => {
      const hasPointer = window.matchMedia('(pointer: fine)').matches;
      setIsMobile(!hasPointer);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => {
      setIsMouseDown(true);
    };

    const handleMouseUp = () => {
      setIsMouseDown(false);
    };

    // Global listener to check if hovering interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find if clicked/hovered element or parent is interactive
      let current: HTMLElement | null = target;
      let interactive = false;
      
      while (current && current !== document.body) {
        const tagName = current.tagName.toLowerCase();
        const role = current.getAttribute('role');
        const hasPointerClass = current.classList.contains('cursor-pointer');
        const isTab = current.getAttribute('data-tab') !== null;

        if (
          tagName === 'button' ||
          tagName === 'a' ||
          tagName === 'input' ||
          tagName === 'select' ||
          tagName === 'textarea' ||
          role === 'button' ||
          role === 'tab' ||
          role === 'link' ||
          hasPointerClass ||
          isTab
        ) {
          interactive = true;
          break;
        }
        current = current.parentElement;
      }
      setIsHovered(interactive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);

    // Apply cursor none globally in stylesheet so standard cursor is hidden on desktop
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      @media (pointer: fine) {
        a, button, select, input, textarea, [role="button"], .cursor-pointer {
          cursor: none !important;
        }
        body, html {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(styleEl);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.head.removeChild(styleEl);
    };
  }, [isMobile, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Cinematic Glowing Aura */}
      <motion.div
        className="fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none z-[9997] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          scale: isMouseDown ? 0.7 : isHovered ? 1.4 : 1,
          background: isHovered 
            ? 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(168,85,247,0) 70%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, rgba(56,189,248,0) 70%)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      />

      {/* Rotating Dashed Ring for highly dynamic feel */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border-[1.5px] border-dashed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          scale: isMouseDown ? 0.8 : isHovered ? 1.3 : 1,
          rotate: isHovered ? 360 : 0,
          opacity: isHovered ? 1 : 0.4,
          borderColor: isHovered ? 'rgba(168,85,247,0.8)' : 'rgba(56,189,248,0.4)',
        }}
        transition={{ 
          scale: { type: 'spring', stiffness: 300, damping: 30 },
          opacity: { duration: 0.2 },
          rotate: { repeat: Infinity, duration: 8, ease: "linear" }
        }}
      />

      {/* Solid Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_rgba(255,255,255,0.8)] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isMouseDown ? 0.4 : isHovered ? 0 : 1,
          backgroundColor: isHovered ? '#a855f7' : '#ffffff',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      
      {/* Animated Action Text inside the ring when hovering */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 text-[9px] font-extrabold font-mono tracking-widest text-primary-400 drop-shadow-[0_0_4px_rgba(168,85,247,0.8)]"
        style={{
          x: trailX,
          y: trailY,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {isHovered ? "ACT" : ""}
      </motion.div>
    </>
  );
}
