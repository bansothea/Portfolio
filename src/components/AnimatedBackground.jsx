import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Static orbs — defined once so values never change between renders
const orbs = [
  { id: 0, size: 500, left: '2%',  top: '5%',  color: '#7C3AED', dur: 22, ax: 120,  ay: 90  },
  { id: 1, size: 380, left: '72%', top: '3%',  color: '#EC4899', dur: 28, ax: -90,  ay: 110 },
  { id: 2, size: 300, left: '42%', top: '12%', color: '#06B6D4', dur: 18, ax: 70,   ay: -80 },
  { id: 3, size: 420, left: '15%', top: '42%', color: '#8B5CF6', dur: 32, ax: -110, ay: 70  },
  { id: 4, size: 340, left: '78%', top: '38%', color: '#F43F5E', dur: 24, ax: 80,   ay: -90 },
  { id: 5, size: 360, left: '55%', top: '65%', color: '#0EA5E9', dur: 26, ax: -70,  ay: -100},
  { id: 6, size: 280, left: '8%',  top: '72%', color: '#A855F7', dur: 20, ax: 90,   ay: -60 },
  { id: 7, size: 310, left: '48%', top: '82%', color: '#EC4899', dur: 30, ax: -80,  ay: 70  },
  { id: 8, size: 260, left: '88%', top: '70%', color: '#7C3AED', dur: 23, ax: -60,  ay: -80 },
  { id: 9, size: 200, left: '30%', top: '55%', color: '#06B6D4', dur: 27, ax: 50,   ay: 90  },
];

// Small floating particles (dots)
const dots = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  size: [2, 3, 2, 4, 2, 3, 2, 3, 2, 4, 3, 2, 3, 2, 4, 2, 3, 2, 3, 2, 4, 3, 2, 3, 2][i],
  left: [8, 15, 23, 31, 38, 46, 54, 62, 69, 77, 84, 91, 5, 19, 34, 48, 63, 78, 88, 12, 27, 42, 57, 72, 93][i],
  top:  [12, 28, 8, 45, 72, 18, 55, 32, 85, 60, 22, 48, 90, 38, 65, 5, 78, 42, 15, 68, 95, 25, 52, 82, 35][i],
  dur:  [8, 11, 7, 13, 9, 12, 8, 10, 14, 7, 11, 9, 13, 8, 10, 12, 7, 11, 9, 14, 8, 10, 13, 7, 12][i],
  delay:[0, 1.5, 3, 0.5, 2, 4, 1, 2.5, 0, 3.5, 1, 4.5, 2, 0.5, 3, 1.5, 4, 0, 2.5, 1, 3.5, 0.5, 2, 4, 1][i],
  color:['#7C3AED','#EC4899','#06B6D4','#8B5CF6','#A855F7'][i % 5],
}));

export default function AnimatedBackground() {
  const glowRef = useRef(null);

  // Mouse-tracking glow — direct DOM mutation, zero re-renders
  useEffect(() => {
    const move = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Ambient orbs */}
      {orbs.map(({ id, size, left, top, color, dur, ax, ay }) => (
        <motion.div
          key={id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: size,
            height: size,
            left,
            top,
            background: color,
            opacity: 0.07,
          }}
          animate={{
            x: [0, ax, ax * 0.4, -ax * 0.5, 0],
            y: [0, ay * 0.5, ay, ay * 0.3, 0],
          }}
          transition={{
            duration: dur,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatType: 'mirror',
          }}
        />
      ))}

      {/* Floating micro-dots */}
      {dots.map(({ id, size, left, top, dur, delay, color }) => (
        <motion.div
          key={`dot-${id}`}
          className="absolute rounded-full"
          style={{
            width: size,
            height: size,
            left: `${left}%`,
            top: `${top}%`,
            background: color,
            opacity: 0.4,
            boxShadow: `0 0 ${size * 3}px ${color}`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: dur,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Mouse-following radial glow */}
      <div
        ref={glowRef}
        className="absolute"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(236,72,153,0.06) 50%, transparent 70%)',
          pointerEvents: 'none',
          transition: 'transform 0.15s ease-out',
          top: 0,
          left: 0,
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Top vignette */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#060614] to-transparent" />
      {/* Bottom vignette */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060614] to-transparent" />
    </div>
  );
}
