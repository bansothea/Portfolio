import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiGithub, FiExternalLink, FiShoppingBag, FiClipboard,
  FiMessageSquare, FiHome, FiBarChart2, FiCoffee,
} from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with product management, cart, payments (Stripe), user auth, and an admin dashboard. Handles real-time inventory updates.',
    icon: <FiShoppingBag className="text-6xl" />,
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    gradient: 'from-violet-600 to-purple-700',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: true,
  },
  {
    title: 'Task Management App',
    description:
      'A Trello-like productivity app with drag-and-drop boards, real-time collaboration via WebSockets, and team workspaces.',
    icon: <FiClipboard className="text-6xl" />,
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Socket.io'],
    gradient: 'from-fuchsia-600 to-pink-700',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: true,
  },
  {
    title: 'AI Chat Application',
    description:
      'A ChatGPT-style web app that connects to OpenAI APIs, with chat history, markdown rendering, and multiple model support.',
    icon: <FiMessageSquare className="text-6xl" />,
    tags: ['React', 'Express', 'OpenAI API', 'Firebase'],
    gradient: 'from-cyan-600 to-blue-700',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: false,
  },
  {
    title: 'Real Estate Listing Site',
    description:
      'Property search platform with map integration, filters, virtual tours, and a CMS backend for agents to manage listings.',
    icon: <FiHome className="text-6xl" />,
    tags: ['Next.js', 'Tailwind', 'GraphQL', 'Mapbox'],
    gradient: 'from-orange-500 to-rose-600',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: false,
  },
  {
    title: 'Social Media Dashboard',
    description:
      'Analytics dashboard aggregating metrics from multiple social platforms with charts, scheduling, and export features.',
    icon: <FiBarChart2 className="text-6xl" />,
    tags: ['React', 'Python', 'FastAPI', 'Chart.js'],
    gradient: 'from-emerald-500 to-teal-600',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: false,
  },
  {
    title: 'Restaurant Booking System',
    description:
      'Online reservation system with real-time availability, QR code tickets, email notifications, and an admin panel.',
    icon: <FiCoffee className="text-6xl" />,
    tags: ['Vue.js', 'Node.js', 'MySQL', 'Nodemailer'],
    gradient: 'from-amber-500 to-orange-600',
    github: 'https://github.com',
    live: 'https://github.com',
    featured: false,
  },
];

const filters = ['All', 'React', 'Next.js', 'Node.js', 'TypeScript'];

export default function Projects() {
  const [active, setActive] = useState('All');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = active === 'All'
    ? projects
    : projects.filter((p) => p.tags.some((t) => t === active));

  return (
    <section id="projects" className="py-28 section-padding relative">

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-violet-400/50 text-xs font-bold tracking-[0.25em]">04</span>
          <span className="w-6 h-0.5 gradient-bg rounded-full" />
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">My Work</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Things I've <span className="gradient-text">Built</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-lg mb-10 max-w-xl"
        >
          A selection of projects that show my range — from full e-commerce platforms to real-time apps.
        </motion.p>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === f
                  ? 'gradient-bg text-white shadow-lg shadow-violet-500/25'
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 group flex flex-col"
            >
              {/* Card header / thumbnail */}
              <div className={`bg-gradient-to-br ${project.gradient} h-44 flex items-center justify-center relative overflow-hidden`}>
                <span className="text-white/90 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </span>
                {project.featured && (
                  <span className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-display font-bold text-lg mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-3 border-t border-white/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    <FiGithub /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-violet-400 hover:text-violet-300 text-sm transition-colors ml-auto"
                  >
                    Live Demo <FiExternalLink />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
