import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experiences } from '@/data/portfolioData';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'DISCOVER',
    detail: 'Understanding product goals, user flows, technical constraints, and data requirements.',
  },
  {
    num: '02',
    title: 'DESIGN',
    detail: 'Structuring visual hierarchy, component architecture, and interactive motion direction.',
  },
  {
    num: '03',
    title: 'DEVELOP',
    detail: 'Engineering clean, type-safe React & TypeScript interfaces integrated with scalable APIs.',
  },
  {
    num: '04',
    title: 'REFINE',
    detail: 'Polishing responsiveness, state performance, accessibility, and 60fps micro-interactions.',
  },
  {
    num: '05',
    title: 'DELIVER',
    detail: 'Shipping production-ready, maintainable code with Git workflows and reliable deployment.',
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section
      id="experience"
      className="relative py-32 sm:py-40 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-linear-to-b dark:from-[#05070c] dark:via-[#070a12] dark:to-[#05070c] transition-colors duration-300"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-4">
            04 / EXPERIENCE &amp; CRAFT
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-black uppercase tracking-[-0.03em] leading-[0.94] text-slate-950 dark:text-white">
            TURNING IDEAS
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-violet-600 to-slate-900 dark:from-blue-400 dark:via-violet-400 dark:to-white">
              INTO INTERFACES.
            </span>
          </h2>
        </motion.div>

        {/* Scroll-Driven Timeline */}
        <div className="relative space-y-10 mb-28">
          <div className="hidden md:block absolute left-[18px] top-2 bottom-2 w-px bg-linear-to-b from-blue-500 via-violet-500/60 to-transparent" />

          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:pl-14"
            >
              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-0 top-8 w-9 h-9 rounded-full border border-blue-400/50 bg-[#05070c] items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
              </div>

              <div className="group rounded-3xl border border-slate-200 dark:border-white/10 hover:border-blue-500/40 bg-slate-50 dark:bg-white/[0.02] p-6 sm:p-10 transition-colors duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full font-mono text-[11px] tracking-[0.18em] uppercase border border-blue-400/30 bg-blue-500/10 text-blue-400">
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Calendar size={13} />
                        {exp.startDate} – {exp.endDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">
                      {exp.position}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">{exp.company}</p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full font-mono text-[11px] border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6 max-w-3xl">
                  {exp.description}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-6 border-t border-slate-200 dark:border-white/10">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
                      <CheckCircle2 size={15} className="text-blue-500 dark:text-blue-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Development Process: 01 — DISCOVER through 05 — DELIVER */}
        <div className="pt-16 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-violet-600 dark:text-violet-400 block mb-2">
                METHODOLOGY
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
                Development Process
              </h3>
            </div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-slate-500">
              01 — 05 WORKFLOW
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] hover:bg-white dark:hover:bg-white/[0.05] hover:border-violet-500/40 transition-all duration-300 flex flex-col justify-between min-h-[200px]"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.22em] text-violet-600 dark:text-violet-400 block mb-4">
                    {step.num} —
                  </span>
                  <h4 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white mb-3 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {step.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
