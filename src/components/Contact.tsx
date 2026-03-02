"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Twitter, Linkedin, Instagram, ExternalLink } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "psprosen.me@gmail.com",
    href: "mailto:psprosen.me@gmail.com",
    color: "text-red-400",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@PsProsen-Dev",
    href: "https://github.com/PsProsen-Dev",
    color: "text-gray-300",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    value: "@ProsenPs",
    href: "https://twitter.com/ProsenPs",
    color: "text-sky-400",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "psprosen",
    href: "https://linkedin.com/in/psprosen",
    color: "text-blue-400",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@psprosen.me",
    href: "https://instagram.com/psprosen.me",
    color: "text-pink-400",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="py-28 px-6 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-mono uppercase tracking-widest">Contact</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Let&apos;s Work Together</h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Available for freelance projects, collaborations, and interesting ideas.
            Based in West Bengal, India — working globally.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {contactLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-indigo-500/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className={`p-2.5 rounded-lg glass border border-white/5 ${link.color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono">{link.label}</p>
                  <p className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    {link.value}
                  </p>
                </div>
                <ExternalLink size={13} className="ml-auto text-gray-700 group-hover:text-indigo-400 transition-colors" />
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="mailto:psprosen.me@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/30 text-sm"
          >
            <Mail size={16} />
            Send Me an Email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
