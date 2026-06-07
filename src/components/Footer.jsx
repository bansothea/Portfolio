import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const links = ['About', 'Skills', 'Projects', 'Contact'];
const socials = [
  { icon: <FiGithub />, href: 'https://github.com' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com' },
  { icon: <FiMail />, href: 'mailto:bansothea009@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 section-padding">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display font-bold text-xl gradient-text">&lt;Sothea /&gt;</span>
          <p className="text-slate-500 text-sm mt-1">Full Stack Developer · Cambodia</p>
        </div>

        <nav className="flex gap-6">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              {link}
            </button>
          ))}
        </nav>

        <div className="flex gap-4">
          {socials.map(({ icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white text-xl transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-slate-600 text-xs">
        © {new Date().getFullYear()} Ban Sothea. Built with React + Tailwind + Framer Motion.
      </div>
    </footer>
  );
}
