import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Github, Instagram, Mail, ExternalLink, Sparkles, X } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const projects = [
  {
    title: "Sport Island",
    desc: "Jersey and sportswear e-commerce for Nepal, Node.js/Express + MySQL backend, React frontend",
    tags: ["React", "Node.js", "MySQL"],
    link: "https://samirparajuli.github.io/sports-island/#shop"
  },
  {
    title: "RetailFlow",
    desc: "Commerce SaaS scaffold, a vertical alternative for Nepal's sports and fashion retail niche",
    tags: ["React", "Vite", "SaaS"],
    link: "https://github.com/Samirp7"
  },
  {
    title: "OmniContent AI Studio",
    desc: "AI content repurposing tool that turns long-form articles into platform-ready social posts, with selectable brand voice tones for Twitter and LinkedIn",
    tags: ["Next.js", "AI", "Vercel"],
    link: "https://ai-repurposer-omega.vercel.app"
  },
  {
    title: "ShikshaSoft",
    desc: "Full-stack school management SaaS for Nepal's schools, deployed on Vercel and Render",
    tags: ["React", "Express", "MySQL"],
    link: "https://github.com/Samirp7/shikshasoft-v2"
  }
];

const tickerItems = [
  "debugging mysql fk constraints on retailflow",
  "shipping sport-island frontend rebuild",
  "tuning z-score burst detection on micro-trend-detector",
  "deploying shikshasoft to render",
  "writing express routes for sport island backend",
];

function MagneticButton({ children, href, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });
  const ref = useRef(null);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}

function HangingIDCard() {
  const tilt = useMotionValue(0);
  const springTilt = useSpring(tilt, { stiffness: 150, damping: 12 });

  useEffect(() => {
    const handleMove = (e) => {
      const relX = (e.clientX / window.innerWidth - 0.5) * 2;
      tilt.set(relX * 10);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [tilt]);

  return (
    <motion.div
      initial={{ y: -400, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 55, damping: 11, delay: 0.4 }}
      className="absolute top-0 right-0 md:right-4 w-[140px] md:w-[180px] z-30 pointer-events-none select-none"
    >
      <motion.div
        animate={{ rotate: [0, 7, -6, 4, -3, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        style={{ transformOrigin: 'top center' }}
      >
        <motion.div style={{ rotate: springTilt, transformOrigin: 'top center' }} className="relative">
          <img src="/public-card.png" alt="Samir Parajuli ID badge" className="w-full drop-shadow-2xl" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0d11] text-[#f4f4f6] font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">

      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0d0d11]/40 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-display font-bold tracking-tight flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5 text-purple-400" /> SAMIR PARAJULI
        </motion.div>
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <section className="min-h-screen flex flex-col justify-center px-6 max-w-5xl mx-auto pt-20 relative">
        <HangingIDCard />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.span variants={fadeInUp} className="text-purple-400 uppercase tracking-[0.2em] text-xs font-semibold font-mono block">
            Available for work — Kathmandu, Nepal
          </motion.span>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-display font-bold tracking-tight leading-[1.05]">
            Building <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent">software</span> <br />
            for Nepal.
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-400 max-w-xl font-light">
            Full-stack developer shipping e-commerce, SaaS, and data tools with React, Node.js, and MySQL — from Kathmandu to production.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex gap-4 pt-4">
            <a href="#work" className="px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-neutral-200 transition-all shadow-lg hover:scale-105 duration-300">
              View work
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm font-medium hover:bg-white/10 transition-all duration-300">
              Let's talk
            </a>
          </motion.div>
        </motion.div>
      </section>

      <div className="border-y border-white/5 py-4 overflow-hidden whitespace-nowrap relative">
        <div className="inline-flex gap-12 animate-ticker">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="text-sm text-gray-500 font-mono inline-flex items-center gap-3">
              <span className="text-amber-400">&gt;</span>{item}
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="py-32 px-6 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-display font-bold tracking-tight border-b border-white/5 pb-4">
            Selected works
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 flex flex-col justify-between aspect-[4/3] cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                <div className="flex justify-between items-start z-10">
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded border border-white/5 text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors shrink-0" />
                </div>

                <div className="z-10 mt-auto">
                  <h3 className="text-xl font-display font-semibold mb-1 group-hover:text-purple-300 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 text-sm">{project.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="about" className="py-32 px-6 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-16 items-start"
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl font-display font-bold tracking-tight border-b border-white/5 pb-4 mb-8">
              About
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              I'm a BIT student in Kathmandu who'd rather ship than talk about shipping. Most of what I build starts with a real problem in Nepal's market — retail, schools, sports gear — and ends as a working product with a database behind it.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { num: "4+", label: "Products shipped, from e-commerce to SaaS" },
              { num: "BIT", label: "Student at MIT Bagbazar, Kathmandu" },
              { num: "NP", label: "Building for the Nepali market first" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="border-t border-white/5 pt-4">
                <div className="text-4xl font-display font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{stat.num}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="contact" className="py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.span variants={fadeInUp} className="text-purple-400 uppercase tracking-[0.2em] text-xs font-semibold font-mono block mb-6">
            Get in touch
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-12">
            Let's build<br />something.
          </motion.h2>
          <motion.div variants={fadeInUp}>
            <MagneticButton
              href="mailto:samirparajuli.dev@gmail.com"
              className="inline-flex px-10 py-5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg font-medium shadow-lg"
            >
              Say hello →
            </MagneticButton>
          </motion.div>
        </motion.div>
      </section>

      <footer className="border-t border-white/5 bg-black/30 backdrop-blur-md py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">© 2025 Samir Parajuli. Kathmandu, Nepal.</p>
          <div className="flex gap-4">
            <a href="https://github.com/Samirp7" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://x.com/Samir_coder" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all">
              <X className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/samirrp88/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:samirparajuli.dev@gmail.com" className="p-3 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}