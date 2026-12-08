import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();
  const { contact, name } = personalInfo;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#05070c] py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-slate-950 dark:text-white">
              {name} Esam
            </span>
          </div>

          {/* Social Links */}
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
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

          {/* Copyright & Back to top */}
          <div className="flex items-center gap-5">
            <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-slate-500">
              &copy; {year} {name} Essam
            </p>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-full border border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:border-blue-500/50 transition-colors cursor-pointer"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
