import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiLayers, FiZap, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';

const highlights = [
  {
    icon: <FiCode className="text-2xl" />,
    title: 'Clean Code',
    desc: 'I write readable, maintainable code that scales.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: <FiLayers className="text-2xl" />,
    title: 'Full Stack',
    desc: 'Frontend beauty meets solid backend architecture.',
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    icon: <FiZap className="text-2xl" />,
    title: 'Fast Delivery',
    desc: 'Efficient workflows to ship quality products quickly.',
    color: 'from-cyan-500 to-blue-600',
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-28 section-padding relative">
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-violet-400/50 text-xs font-bold tracking-[0.25em]">02</span>
          <span className="w-6 h-0.5 gradient-bg rounded-full" />
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">My Story</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Avatar column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Gradient ring around photo */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl gradient-bg p-1 glow">
                <img
                  src="/avatar.jpeg"
                  alt="Ban Sothea"
                  className="w-full h-full rounded-2xl object-cover object-center"
                />
              </div>

              {/* Floating badge — experience */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-full text-sm font-semibold text-white flex items-center gap-2"
              >
                <FiTrendingUp className="text-violet-400" />
                2+ Years Exp
              </motion.div>

              {/* Floating badge — availability */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -top-4 -left-4 glass px-4 py-2 rounded-full text-sm font-semibold text-white flex items-center gap-2"
              >
                <FiCheckCircle className="text-green-400" />
                Open to Work
              </motion.div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Turning Ideas Into{' '}
              <span className="gradient-text">Digital Reality</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-4">
              I'm <span className="text-white font-medium">Ban Sothea</span>, a passionate full stack
              developer based in Cambodia. I love crafting modern web experiences that are not just
              functional, but genuinely delightful to use.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From designing pixel-perfect UIs to building robust APIs and databases, I handle every
              layer of the stack. My goal is to deliver high-quality products that solve real problems
              and impress clients.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              {[
                { num: '10+', label: 'Projects Built' },
                { num: '5+', label: 'Happy Clients' },
                { num: '2+', label: 'Years Experience' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="font-display text-3xl font-bold gradient-text">{num}</div>
                  <div className="text-slate-500 text-sm">{label}</div>
                </div>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-block gradient-bg text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 hover:scale-105 transition-all duration-200"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {highlights.map(({ icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass rounded-2xl p-6 hover:border-violet-500/30 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {icon}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
