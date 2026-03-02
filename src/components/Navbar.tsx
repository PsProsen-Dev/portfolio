"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about",    label: "About"    },
  { href: "#skills",   label: "Skills"   },
  { href: "#projects", label: "Projects" },
  { href: "#contact",  label: "Contact"  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-6">
      <div className={`relative flex items-center justify-between w-full max-w-3xl px-5 h-12 rounded-2xl transition-all duration-300 ${
        scrolled ? "glass-strong border border-white/[0.08] shadow-xl shadow-black/30" : "glass border border-white/[0.05]"
      }`}>
        <a href="#" className="gradient-text font-bold text-base tracking-tight shrink-0">Prosen<span className="text-indigo-400">.</span></a>
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setActive(l.href)}
                className={`relative px-3 py-1.5 rounded-xl text-sm transition-colors duration-200 ${active === l.href ? "text-white" : "text-gray-400 hover:text-gray-200"}`}>
                {active === l.href && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-xl bg-white/[0.07]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative z-10">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden md:inline-flex items-center px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/30">Hire Me</a>
        <button className="md:hidden text-gray-400 hover:text-white p-1 transition-colors" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={open ? "x" : "menu"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.97 }} transition={{ duration: 0.18 }}
            className="absolute top-16 left-6 right-6 glass-strong border border-white/[0.08] rounded-2xl p-4 shadow-2xl shadow-black/40">
            <ul className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/[0.06] transition-colors text-sm">{l.label}</a></li>
              ))}
              <li className="mt-2 pt-2 border-t border-white/[0.06]">
                <a href="#contact" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold text-center transition-colors">Hire Me</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
