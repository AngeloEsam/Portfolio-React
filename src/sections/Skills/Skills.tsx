import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skillCategories } from '@/data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].category);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const active = skillCategories.find((c) => c.category === activeTab)!;

  return (
    <section
      id="skills"
      className="relative py-24 border-t border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#05070c]/95 transition-colors duration-300"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-3">
              02 / TECHNICAL MATRIX
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
              Full Stack Capabilities
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {skillCategories.map((cat) => {
              const isSelected = activeTab === cat.category;
              return (
                <button
                  key={cat.category}
                  onClick={() => setActiveTab(cat.category)}
                  className={`px-4 py-2 rounded-full font-mono text-xs tracking-[0.15em] uppercase border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white font-bold'
                      : 'border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30 bg-white dark:bg-white/[0.02]'
                  }`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Typographic Tech Grid (No progress bars) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {active.skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] hover:bg-white dark:hover:bg-white/[0.05] hover:border-blue-500/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg">{skill.icon}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                    {active.category}
                  </span>
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {skill.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
