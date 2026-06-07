import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa';

const info = [
  { icon: <FiMail />, label: 'Email', value: 'bansothea009@gmail.com', href: 'mailto:bansothea009@gmail.com' },
  { icon: <FiMapPin />, label: 'Location', value: 'Phnom Penh, Cambodia', href: null },
];

const socials = [
  { icon: <FaGithub />, href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: <FaTelegram />, href: 'https://t.me', label: 'Telegram', color: 'hover:text-sky-400' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1500);
  };

  return (
    <section id="contact" className="py-28 section-padding relative">

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-violet-400/50 text-xs font-bold tracking-[0.25em]">05</span>
          <span className="w-6 h-0.5 gradient-bg rounded-full" />
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">Let's Connect</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Let's Work <span className="gradient-text">Together</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-lg mb-16 max-w-xl"
        >
          Have a project in mind? I'd love to hear about it. Send me a message and let's build something great.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-white font-semibold text-xl mb-6">Get In Touch</h3>
              <div className="space-y-5">
                {info.map(({ icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="gradient-bg p-2.5 rounded-xl text-white mt-0.5">{icon}</div>
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="text-slate-200 hover:text-violet-400 transition-colors">{value}</a>
                      ) : (
                        <p className="text-slate-200">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-slate-500 text-sm mb-4">Find me on</p>
                <div className="flex gap-4">
                  {socials.map(({ icon, href, label, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`glass p-3 rounded-xl text-slate-400 ${color} hover:scale-110 transition-all duration-200 text-xl`}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="glass rounded-2xl p-6 flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Currently Available</p>
                <p className="text-slate-400 text-sm">Response time: within 24 hours</p>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Project Discussion"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">Budget (optional)</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-400 focus:outline-none focus:border-violet-500 transition-colors text-sm appearance-none">
                  <option value="" className="bg-[#0d0d1f]">Select budget range</option>
                  <option value="<500" className="bg-[#0d0d1f]">Under $500</option>
                  <option value="500-1500" className="bg-[#0d0d1f]">$500 – $1,500</option>
                  <option value="1500-5000" className="bg-[#0d0d1f]">$1,500 – $5,000</option>
                  <option value="5000+" className="bg-[#0d0d1f]">$5,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full gradient-bg text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'idle' && (<><FiSend /> Send Message</>)}
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && '✅ Message Sent!'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
