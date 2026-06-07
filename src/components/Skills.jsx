import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaDocker,
  FaPython, FaFigma,
} from 'react-icons/fa';
import {
  SiJavascript, SiTypescript, SiMongodb, SiPostgresql, SiTailwindcss,
  SiNextdotjs, SiExpress, SiRedux, SiFirebase, SiGraphql,
} from 'react-icons/si';

const categories = [
  {
    title: 'Frontend',
    gradient: 'from-violet-500 to-fuchsia-500',
    skills: [
      { name: 'React', icon: <FaReact />, color: '#61DAFB' },
      { name: 'Next.js', icon: <SiNextdotjs />, color: '#fff' },
      { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'Tailwind', icon: <SiTailwindcss />, color: '#38BDF8' },
      { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
      { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
    ],
  },
  {
    title: 'Backend',
    gradient: 'from-fuchsia-500 to-pink-500',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
      { name: 'Express', icon: <SiExpress />, color: '#fff' },
      { name: 'Python', icon: <FaPython />, color: '#3776AB' },
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791' },
      { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
      { name: 'GraphQL', icon: <SiGraphql />, color: '#E10098' },
    ],
  },
  {
    title: 'Tools & Design',
    gradient: 'from-pink-500 to-cyan-500',
    skills: [
      { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
      { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
      { name: 'Figma', icon: <FaFigma />, color: '#F24E1E' },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-28 section-padding relative">

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-violet-400/50 text-xs font-bold tracking-[0.25em]">03</span>
          <span className="w-6 h-0.5 gradient-bg rounded-full" />
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">My Arsenal</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          My <span className="gradient-text">Tech Stack</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-lg mb-16 max-w-xl"
        >
          Technologies I use to bring ideas to life across the full stack.
        </motion.p>

        <div className="space-y-12">
          {categories.map(({ title, gradient, skills }, catIdx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + catIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`bg-gradient-to-r ${gradient} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {title}
                </span>
                <span className="flex-1 h-px bg-white/5" />
              </div>

              <div className="flex flex-wrap gap-4">
                {skills.map(({ name, icon, color }, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + catIdx * 0.1 + i * 0.05 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="glass px-4 py-3 rounded-xl flex items-center gap-3 cursor-default hover:border-white/20 transition-all duration-200 group"
                  >
                    <span style={{ color }} className="text-2xl group-hover:drop-shadow-lg transition-all">
                      {icon}
                    </span>
                    <span className="text-slate-300 text-sm font-medium">{name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
