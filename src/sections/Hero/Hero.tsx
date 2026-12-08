import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { contact } = personalInfo;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -80,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '75% top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Top Status / Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between"
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-white/3 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-700 dark:text-slate-300">
            Available for projects & roles
          </span>
        </div>

        <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.2em] uppercase text-slate-500">
          30.0444° N, 31.2357° E — CAIRO
        </span>
      </motion.div>

      {/* Main Editorial Typography */}
      <div ref={contentRef} className="my-auto py-12 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-mono text-xs sm:text-sm tracking-[0.28em] uppercase text-blue-600 dark:text-blue-400 mb-6"
        >
          ANGELO ESAM — FRONTEND / CREATIVE DEVELOPER
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl lg:text-[6.25rem] font-black uppercase tracking-[-0.04em] leading-[0.92] text-slate-950 dark:text-white mb-8"
        >
          CRAFTING
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-blue-500 to-violet-600 dark:from-white dark:via-blue-200 dark:to-blue-500">
            DIGITAL
          </span>
          <br />
          EXPERIENCES.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="text-base sm:text-xl text-slate-600 dark:text-slate-300/90 max-w-xl leading-relaxed mb-10 font-normal"
        >
          Frontend Developer building modern, interactive and visually immersive web experiences.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-blue-600 dark:hover:bg-blue-400 dark:hover:text-slate-950 transition-all duration-300 cursor-pointer shadow-[0_0_30px_rgba(59,130,246,0.2)]"
          >
            EXPLORE MY WORK
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </button>

          <button
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/3 backdrop-blur-md text-slate-900 dark:text-white font-mono text-xs font-semibold tracking-[0.18em] uppercase hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300 cursor-pointer"
          >
            <Mail size={15} />
            LET&apos;S TALK
          </button>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 pt-6"
      >
        <div className="flex items-center gap-6 font-mono text-xs tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="hidden sm:inline hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

        <button
          onClick={() => scrollTo('#about')}
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-slate-400 hover:text-blue-400 transition-colors cursor-pointer group"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown
            size={14}
            className="animate-bounce group-hover:text-blue-400"
          />
        </button>
      </motion.div>
    </section>
  );
}
