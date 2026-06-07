import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'home',     label: 'Intro',    step: '01' },
  { id: 'about',    label: 'Story',    step: '02' },
  { id: 'skills',   label: 'Arsenal',  step: '03' },
  { id: 'projects', label: 'Work',     step: '04' },
  { id: 'contact',  label: 'Connect',  step: '05' },
];

export default function ScrollIndicator() {
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const observers = sections.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-4">
      {/* Connecting line */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-white/10 -z-10" />

      {sections.map(({ id, label, step }) => {
        const isActive = active === id;
        return (
          <div
            key={id}
            className="relative flex items-center gap-3 cursor-pointer group"
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
          >
            {/* Label tooltip */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: hovered === id ? 1 : 0, x: hovered === id ? 0 : 10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-8 glass px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none"
            >
              <span className="text-violet-400 text-xs font-bold mr-1.5">{step}</span>
              <span className="text-slate-300 text-xs font-medium">{label}</span>
            </motion.div>

            {/* Dot */}
            <motion.div
              animate={
                isActive
                  ? { scale: 1, backgroundColor: 'transparent' }
                  : { scale: 1, backgroundColor: 'rgba(255,255,255,0.15)' }
              }
              className="w-3 h-3 rounded-full border transition-colors duration-300"
              style={{
                borderColor: isActive ? 'transparent' : 'rgba(255,255,255,0.2)',
                background: isActive
                  ? 'linear-gradient(135deg, #7C3AED, #EC4899)'
                  : undefined,
                boxShadow: isActive ? '0 0 12px rgba(124,58,237,0.7)' : 'none',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
