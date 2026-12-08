import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { education, certifications } from '@/data/portfolioData';

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="education"
      className="relative py-28 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#05070c] transition-colors duration-300"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-3">
            05 / EDUCATION &amp; CREDENTIALS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
            Academic Foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap size={20} className="text-blue-400" />
              <h3 className="font-mono text-sm tracking-[0.2em] uppercase text-slate-950 dark:text-white">
                Education
              </h3>
            </div>

            <div className="space-y-5">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:border-blue-500/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-950 dark:text-white">{edu.degree}</h4>
                      <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">{edu.field}</p>
                    </div>
                    {edu.grade && (
                      <span className="px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.12em] uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shrink-0">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-semibold text-sm mb-3">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-500 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={12} />
                      {edu.startYear} – {edu.endYear}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={12} />
                      {edu.location}
                    </span>
                  </div>
                  {edu.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award size={20} className="text-violet-400" />
              <h3 className="font-mono text-sm tracking-[0.2em] uppercase text-slate-950 dark:text-white">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:border-violet-500/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] flex items-center justify-center text-xl shrink-0">
                    {cert.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-950 dark:text-white text-sm leading-snug">{cert.title}</h4>
                    <p className="text-violet-600 dark:text-violet-400 text-xs font-medium mt-0.5">{cert.issuer}</p>
                    <p className="font-mono text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                      <Calendar size={11} />
                      {cert.date}
                    </p>
                  </div>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={cert.title}
                      className="p-2 rounded-lg text-slate-400 hover:text-white transition-colors"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
