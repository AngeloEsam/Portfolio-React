import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, ArrowLeft, ExternalLink, X, Code2 } from 'lucide-react';
import { projects } from '@/data/portfolioData';
import type { Project } from '@/types';

const CATEGORIES = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const isIronverse = project.id === 'proj0';
  const gallery = project.screenshots && project.screenshots.length > 0
    ? project.screenshots
    : project.image
      ? [project.image]
      : [];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-[#05070c]/90 backdrop-blur-xl overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl mx-auto my-8 sm:my-12 px-5 sm:px-8"
      >
        <div className="rounded-3xl border border-white/10 bg-[#0a0e17] overflow-hidden shadow-2xl">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft size={15} />
              BACK TO PROJECTS
            </button>

            <button
              onClick={onClose}
              aria-label="Close project detail"
              className="p-2 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Cover */}
          <div className="relative h-64 sm:h-96 bg-slate-900 overflow-hidden">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-blue-950/40 to-slate-950">
                <Code2 size={56} className="text-blue-400/70 mb-3" />
                <span className="font-mono text-xs tracking-[0.25em] uppercase text-slate-400">
                  {project.category}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-[#0a0e17] via-transparent to-transparent" />
          </div>

          {/* Metadata & Content */}
          <div className="p-6 sm:p-10 -mt-10 relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`px-3 py-1 rounded-full font-mono text-[11px] tracking-[0.18em] uppercase border ${
                  isIronverse
                    ? 'border-[#c8ff00]/40 bg-[#c8ff00]/10 text-[#c8ff00]'
                    : 'border-blue-400/30 bg-blue-500/10 text-blue-400'
                }`}
              >
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full font-mono text-[11px] tracking-[0.18em] uppercase border border-white/10 text-slate-400">
                {project.status}
              </span>
            </div>

            <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-5">
              {project.title}
            </h3>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-3xl">
              {project.longDescription || project.description}
            </p>

            {/* Technology Stack */}
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-slate-500 mb-3">
                TECHNOLOGY STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full font-mono text-xs border border-white/10 bg-white/[0.03] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Screenshots Gallery (if multiple) */}
            {gallery.length > 1 && (
              <div className="mb-8">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-slate-500 mb-4">
                  PROJECT CAPTURES
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gallery.map((src, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900"
                    >
                      <img
                        src={src}
                        alt={`${project.title} capture ${idx + 1}`}
                        className="w-full h-56 object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-mono text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 ${
                    isIronverse
                      ? 'bg-[#c8ff00] text-slate-950 hover:bg-[#d9ff4d]'
                      : 'bg-white text-slate-950 hover:bg-blue-400'
                  }`}
                >
                  VIEW LIVE PROJECT
                  <ExternalLink size={15} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white font-mono text-xs tracking-[0.18em] uppercase hover:border-white/40 transition-colors"
                >
                  SOURCE CODE
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoverCursor, setHoverCursor] = useState<{ visible: boolean; x: number; y: number }>({
    visible: false,
    x: 0,
    y: 0,
  });
  const [ironHovered, setIronHovered] = useState(false);

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  const ironverseProject = projects.find((p) => p.id === 'proj0');
  const remainingProjects = projects.filter((p) => p.id !== 'proj0');

  const showIronverse =
    ironverseProject &&
    (activeFilter === 'All' || activeFilter === ironverseProject.category);

  const filteredRemaining =
    activeFilter === 'All'
      ? remainingProjects
      : remainingProjects.filter((p) => p.category === activeFilter);

  const handleCardPointerMove = (e: React.PointerEvent) => {
    if (window.innerWidth < 768) return;
    setHoverCursor({ visible: true, x: e.clientX, y: e.clientY });
  };

  const handleCardPointerLeave = () => {
    setHoverCursor((prev) => ({ ...prev, visible: false }));
  };

  return (
    <section
      id="projects"
      className="relative py-32 sm:py-40 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#05070c] transition-colors duration-300"
    >
      {/* Floating "EXPLORE PROJECT" Cursor Label (Desktop) */}
      {hoverCursor.visible && (
        <div
          aria-hidden="true"
          className="fixed z-50 pointer-events-none hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[#c8ff00] text-slate-950 font-mono text-[11px] font-bold tracking-[0.18em] uppercase shadow-xl transition-transform duration-75"
          style={{
            left: hoverCursor.x + 16,
            top: hoverCursor.y - 16,
          }}
        >
          EXPLORE PROJECT
          <ArrowUpRight size={13} />
        </div>
      )}

      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-4">
              03 / SELECTED WORK
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-black uppercase tracking-[-0.03em] leading-[0.94] text-slate-950 dark:text-white">
              SELECTED WORK.
              <br />
              <span className="text-slate-500 dark:text-slate-400">BUILT WITH PURPOSE.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] tracking-[0.15em] uppercase border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white font-bold'
                      : 'border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30 bg-white dark:bg-white/[0.02]'
                  }`}
                >
                  {cat === 'Creative Frontend / 3D Fitness Experience' ? '3D / Creative' : cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* PROJECT 01 — IRONVERSE (Cinematic Full-Width Feature) */}
        {showIronverse && ironverseProject && (
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedProject(ironverseProject)}
            onMouseEnter={() => setIronHovered(true)}
            onMouseLeave={() => {
              setIronHovered(false);
              handleCardPointerLeave();
            }}
            onPointerMove={handleCardPointerMove}
            className="group relative rounded-3xl border border-white/10 hover:border-[#c8ff00]/50 bg-[#080b12] overflow-hidden mb-16 cursor-pointer transition-colors duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Visual Preview (gym1.png -> gym2.png transition on hover) */}
              <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[440px] overflow-hidden bg-black">
                <img
                  src={ironverseProject.screenshots?.[0] || ironverseProject.image}
                  alt="IRONVERSE preview 1"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    ironHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                  }`}
                />
                {ironverseProject.screenshots?.[1] && (
                  <img
                    src={ironverseProject.screenshots[1]}
                    alt="IRONVERSE preview 2"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      ironHovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-[#080b12] via-transparent to-black/30" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#c8ff00]/40">
                  <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#c8ff00]">
                    PROJECT 01 // FEATURED
                  </span>
                </div>
              </div>

              {/* Editorial Info */}
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#c8ff00] block mb-3">
                    {ironverseProject.category}
                  </span>

                  <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4 group-hover:text-[#c8ff00] transition-colors">
                    {ironverseProject.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {ironverseProject.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {ironverseProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full font-mono text-[11px] border border-white/10 bg-white/[0.03] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(ironverseProject);
                    }}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.18em] uppercase text-white group-hover:text-[#c8ff00] transition-colors cursor-pointer"
                  >
                    EXPLORE PROJECT
                    <ArrowUpRight size={15} />
                  </button>

                  {ironverseProject.liveDemo && (
                    <a
                      href={ironverseProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c8ff00] text-slate-950 font-mono text-xs font-bold tracking-[0.15em] uppercase hover:bg-[#d9ff4d] transition-colors"
                    >
                      VIEW LIVE PROJECT
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* ASYMMETRICAL EDITORIAL SHOWCASE FOR ALL OTHER PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {filteredRemaining.map((project, idx) => {
            // Asymmetrical spans: alternating 7/5 and 5/7 on desktop
            const isWide = idx % 4 === 0 || idx % 4 === 3;
            const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
            const displayIndex = String(idx + (showIronverse ? 2 : 1)).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                onClick={() => setSelectedProject(project)}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                className={`${colSpan} group relative rounded-3xl border border-slate-200 dark:border-white/10 hover:border-blue-500/40 bg-white dark:bg-[#080c14] overflow-hidden flex flex-col cursor-pointer transition-all duration-300`}
              >
                {/* Visual Preview */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-slate-900">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-blue-950/30 to-violet-950/20 group-hover:scale-105 transition-transform duration-700">
                      <Code2 size={44} className="text-blue-400/75 mb-2" />
                      <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-slate-400">
                        {project.category}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-[#080c14] via-transparent to-black/20" />

                  <span className="absolute top-4 left-4 font-mono text-xs tracking-[0.2em] text-white/80 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {displayIndex}
                  </span>

                  <span className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-slate-300 border border-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full font-mono text-[11px] border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.15em] uppercase text-slate-700 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
                        DETAILS
                        <ArrowUpRight size={14} />
                      </span>

                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.15em] uppercase text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          VIEW LIVE PROJECT
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail View */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
