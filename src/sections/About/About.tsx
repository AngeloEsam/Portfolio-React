import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo, achievements } from '@/data/portfolioData';

const CORE_TECHNOLOGIES = [
  {
    name: 'React',
    role: 'UI Architecture & Component Systems',
    index: '01',
    accent: 'group-hover:text-cyan-500 dark:group-hover:text-cyan-400',
  },
  {
    name: 'TypeScript',
    role: 'Type-Safe Engineering & Scale',
    index: '02',
    accent: 'group-hover:text-blue-500 dark:group-hover:text-blue-400',
  },
  {
    name: 'Three.js',
    role: 'Real-Time WebGL & 3D Environments',
    index: '03',
    accent: 'group-hover:text-violet-500 dark:group-hover:text-violet-400',
  },
  {
    name: 'GSAP',
    role: 'Scroll Choreography & Motion',
    index: '04',
    accent: 'group-hover:text-emerald-500 dark:group-hover:text-emerald-400',
  },
  {
    name: 'Tailwind CSS',
    role: 'Design Systems & Precision Styling',
    index: '05',
    accent: 'group-hover:text-sky-500 dark:group-hover:text-sky-400',
  },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="relative border-t border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#05070c]/90 transition-colors duration-300 overflow-hidden"
    >
      {/* Editorial Split Hero-Scale About (Matching Reference Screenshot) */}
      <div
        ref={ref}
        className="relative min-h-[88vh] max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0 pt-24 pb-16 lg:py-0"
      >
        {/* Left Column — Editorial Bio, Email & Location */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative z-10 flex flex-col justify-between lg:py-24 lg:pr-12"
        >
          <div>
            {/* ABOUT Heading with crisp accent underline */}
            <div className="mb-10">
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-3">
                01 / DEVELOPER IDENTITY
              </span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-slate-950 dark:text-white inline-block pb-2 border-b-2 border-blue-500">
                ABOUT
              </h2>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="block mt-3 font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {personalInfo.contact.email}
              </a>
            </div>

            {/* Identity Headline */}
            <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white mb-5 leading-tight">
              BEHIND THE CODE.{' '}
              <span className="text-blue-600 dark:text-blue-400">
                BEYOND THE INTERFACE.
              </span>
            </h3>

            {/* Bio Copy */}
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              <p>{personalInfo.summary}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
                I specialize in frontend development with React and TypeScript, crafting interactive UI systems,
                implementing refined UI/UX, and building 3D web experiences powered by WebGL and GSAP.
              </p>
            </div>

            {/* Compact Achievements */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
              {achievements.map((ach) => (
                <div key={ach.label}>
                  <div className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                    {ach.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-500 dark:text-slate-400 mt-1">
                    {ach.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Bottom Location Line (like reference screenshot) */}
          <div className="mt-12 lg:mt-16 flex items-center justify-center lg:justify-start gap-4 font-mono text-xs tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">
            <span className="w-8 h-px bg-blue-500/70" />
            <span>{personalInfo.contact.location}</span>
            <span className="w-8 h-px bg-blue-500/70" />
          </div>
        </motion.div>

        {/* Right Column — Large Dramatic Full-Height Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative h-120 sm:h-150 lg:h-[88vh] w-full flex items-end justify-center lg:justify-end overflow-hidden"
        >
          {personalInfo.avatar && (
            <div className="relative w-full h-full">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top grayscale contrast-125 brightness-90 dark:brightness-85"
              />
              {/* Seamless Left Fade into Background */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-40 bg-linear-to-r from-slate-50 dark:from-[#05070c] to-transparent pointer-events-none" />
              {/* Seamless Bottom & Top Fade */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-50 dark:from-[#05070c] to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-slate-50/60 dark:from-[#05070c]/60 to-transparent pointer-events-none" />
            </div>
          )}
        </motion.div>
      </div>

      {/* Animated Core Technology Showcase */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-t border-slate-200 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-slate-500 dark:text-slate-400 block mb-2">
              CORE STACK
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">
              Technologies &amp; Creative Tools
            </h3>
          </div>
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-slate-400 dark:text-slate-500">
            HOVER TO INSPECT
          </p>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
          {CORE_TECHNOLOGIES.map((tech, i) => {
            const isHovered = hoveredTech === tech.name;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className="group relative py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-default transition-colors"
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-xs tracking-[0.2em] text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                    {tech.index}
                  </span>
                  <span
                    className={`text-3xl sm:text-5xl font-black uppercase tracking-tight text-slate-800 dark:text-slate-200 transition-all duration-300 group-hover:translate-x-3 ${tech.accent}`}
                  >
                    {tech.name}
                  </span>
                </div>

                <div className="flex items-center gap-4 pl-10 sm:pl-0">
                  <span
                    className={`font-mono text-xs tracking-[0.12em] uppercase transition-colors duration-300 ${
                      isHovered
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {tech.role}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className={`transition-all duration-300 ${
                      isHovered
                        ? 'text-blue-500 dark:text-blue-400 translate-x-0.5 -translate-y-0.5 opacity-100'
                        : 'text-slate-400 dark:text-slate-600 opacity-40'
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
