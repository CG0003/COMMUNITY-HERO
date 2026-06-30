import React from 'react';

interface CivicBackgroundProps {
  children?: React.ReactNode;
}

export default function CivicBackground({ children }: CivicBackgroundProps) {
  // Array of 14 hotspot coordinates with different severities and animation delays
  const hotspots = [
    { id: 1, top: '15%', left: '20%', severity: 'low', delay: '0s' },
    { id: 2, top: '25%', left: '75%', severity: 'medium', delay: '1.5s' },
    { id: 3, top: '40%', left: '45%', severity: 'high', delay: '0.8s' },
    { id: 4, top: '65%', left: '15%', severity: 'critical', delay: '2.2s' },
    { id: 5, top: '80%', left: '60%', severity: 'medium', delay: '3s' },
    { id: 6, top: '10%', left: '85%', severity: 'low', delay: '1s' },
    { id: 7, top: '50%', left: '80%', severity: 'high', delay: '2.5s' },
    { id: 8, top: '30%', left: '10%', severity: 'critical', delay: '0.5s' },
    { id: 9, top: '70%', left: '35%', severity: 'low', delay: '1.8s' },
    { id: 10, top: '85%', left: '25%', severity: 'medium', delay: '0.2s' },
    { id: 11, top: '55%', left: '90%', severity: 'low', delay: '2.8s' },
    { id: 12, top: '20%', left: '50%', severity: 'critical', delay: '1.2s' },
    { id: 13, top: '45%', left: '28%', severity: 'high', delay: '3.5s' },
    { id: 14, top: '75%', left: '80%', severity: 'low', delay: '0.6s' }
  ];

  return (
    <>
      {/* BACKGROUND LAYERS */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          overflow: 'hidden',
          backgroundColor: '#0a1628',
          background: 'var(--bg-hero, linear-gradient(135deg, #0a1628 0%, #0f2d4a 55%, #0d3d2a 100%))',
          pointerEvents: 'none'
        }}
      >
        {/* Abstract city grid pattern */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.15,
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 90%)'
          }}
        />

        {/* Ambient radial glow blob */}
        <div 
          style={{
            position: 'absolute',
            top: '25%',
            left: '15%',
            width: '600px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(29, 158, 117, 0.06) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />

        {/* Animated civic hotspots */}
        {hotspots.map((spot) => {
          let spotColor = '#22c55e'; // default low
          let glowColor = 'rgba(34, 197, 94, 0.4)';
          
          if (spot.severity === 'medium') {
            spotColor = '#f59e0b';
            glowColor = 'rgba(245, 158, 11, 0.4)';
          } else if (spot.severity === 'high') {
            spotColor = '#f97316';
            glowColor = 'rgba(249, 115, 22, 0.4)';
          } else if (spot.severity === 'critical') {
            spotColor = '#ef4444';
            glowColor = 'rgba(239, 68, 68, 0.4)';
          }

          return (
            <div
              key={spot.id}
              style={{
                position: 'absolute',
                top: spot.top,
                left: spot.left,
                transform: 'translate(-50%, -50%)',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: spotColor,
                boxShadow: `0 0 0 0 ${glowColor}`,
                animation: `civic-pulse 3s infinite ease-in-out`,
                animationDelay: spot.delay
              }}
            />
          );
        })}

        {/* CSS Keyframes for Pulsing Dots */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes civic-pulse {
            0% {
              transform: translate(-50%, -50%) scale(1);
              box-shadow: 0 0 0 0 rgba(29, 158, 117, 0.4);
              opacity: 0.4;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.3);
              box-shadow: 0 0 20px 8px rgba(29, 158, 117, 0);
              opacity: 0.9;
            }
            100% {
              transform: translate(-50%, -50%) scale(1);
              box-shadow: 0 0 0 0 rgba(29, 158, 117, 0);
              opacity: 0.4;
            }
          }
        `}} />
      </div>

      {/* FOREGROUND CONTENT */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </>
  );
}
