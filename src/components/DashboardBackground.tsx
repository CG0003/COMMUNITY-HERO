import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, MapPin } from 'lucide-react';

export default function DashboardBackground() {
  const [showSolved, setShowSolved] = useState(false);

  useEffect(() => {
    // Periodically show the "Issue Solved" animation
    const interval = setInterval(() => {
      setShowSolved(true);
      setTimeout(() => setShowSolved(false), 4000); // Hide after 4 seconds
    }, 12000); // Trigger every 12 seconds
    
    // Initial trigger after 2 seconds
    const timeout = setTimeout(() => {
      setShowSolved(true);
      setTimeout(() => setShowSolved(false), 4000);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-10]">
      {/* Background Video (Abstract Gradient Mesh) */}
      <video
        src="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 dark:opacity-20"
      />
      
      {/* Glassy overlay to ensure dashboard text legibility */}
      <div className="absolute inset-0 bg-slate-100/80 dark:bg-slate-900/90 backdrop-blur-[2px]" />

      {/* Holographic Animated "Issue Solved" Overlay */}
      <AnimatePresence>
        {showSolved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute bottom-20 right-10 flex flex-col items-end z-10"
          >
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="bg-emerald-500/90 backdrop-blur-md text-white p-4 sm:p-6 rounded-3xl shadow-[0_10px_40px_rgba(16,185,129,0.5)] border border-emerald-400/50 flex items-center gap-4"
            >
              <div className="bg-white/20 p-2 sm:p-3 rounded-full">
                <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
              </div>
              <div>
                <p className="font-display font-black text-lg sm:text-xl leading-tight uppercase tracking-wide">Problem Solved</p>
                <p className="text-xs sm:text-sm font-mono opacity-90 flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" />
                  Local Neighborhood
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
