"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Github, Twitter, Linkedin, Sparkles } from "lucide-react";

const ROLES = [
  "Full-Stack Developer",
  "Founder of WDM",
  "AI Builder (Jarvis RTX\u26a1)",
  "Hinglish Blogger",
];

const STATS = [
  { value: "13+",   label: "GitHub Stars",        color: "text-yellow-400" },
  { value: "\u20b95K",  label: "First project earned", color: "text-green-400"  },
  { value: "24/7",  label: "AI system uptime",     color: "text-blue-400"   },
  { value: "3",     label: "Roles, 1 vision",      color: "text-purple-400" },
];

function TypewriterRole() {
  const [idx, setIdx]             = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting]   = useState(false);
  const [paused, setPaused]       = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => { setDeleting(true); setPaused(false); }, 1800);
      return () => clearTimeout(t);
    }
    const target = ROLES[idx];
    if (!deleting && displayed.length < target.length) {
      const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
      return () => clearTimeout(t);
    }
    if (!deleting && displayed.length === target.length) { setPaused(true); return; }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % ROLES.length);
    }
  }, [displayed, deleting, paused, idx]);

  return (
    <span className="gradient-text font-bold">
      {displayed}
      <span className="cursor-blink text-indigo-400">|</span>
    </span>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouseX.set(e.clientX - r.left - r.width / 2);
      mouseY.set(e.clientY - r.top - r.height / 2);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid">
      <motion.div style={{ x: springX, y: springY }} className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full" aria-hidden>
        <div className="w-full h-full rounded-full bg-indigo-600/10 blur-[80px]" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-sm mb-8 shimmer">
          <Sparkles size={13} className="text-indigo-400" />
          <span className="text-indigo-300 font-medium">Open to freelance \u00b7 Based in West Bengal</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] mb-5">
          Prosenjit Paul
          <br />
          <span className="text-gray-400 text-3xl md:text-4xl font-semibold">(aka Prosen)</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-xl md:text-2xl text-gray-400 mb-10 min-h-[2rem]">
          <TypewriterRole />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="flex flex-wrap gap-3 justify-center mb-14">
          <a href="#projects" className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5">
            View Work <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-strong text-gray-300 hover:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5">
            Let\u2019s Talk
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-wrap justify-center gap-3 mb-14">
          {STATS.map((s) => (
            <div key={s.label} className="glass-strong rounded-xl px-4 py-2.5 flex flex-col items-center min-w-[90px]">
              <span className={`text-xl font-bold ${s.color}`}>{s.value}</span>
              <span className="text-xs text-gray-500 mt-0.5 text-center leading-tight">{s.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="flex justify-center gap-4">
          {[
            { Icon: Github,   href: "https://github.com/PsProsen-Dev",  label: "GitHub"   },
            { Icon: Twitter,  href: "https://twitter.com/ProsenPs",      label: "Twitter"  },
            { Icon: Linkedin, href: "https://linkedin.com/in/psprosen",  label: "LinkedIn" },
          ].map(({ Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              className="p-2.5 rounded-full glass hover:glass-strong text-gray-400 hover:text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:shadow-indigo-500/20">
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600">
        <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} className="w-px h-6 bg-gradient-to-b from-indigo-500/60 to-transparent" />
      </motion.div>
    </section>
  );
}
