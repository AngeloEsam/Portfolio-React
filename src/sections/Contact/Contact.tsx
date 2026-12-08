import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';
import MagneticButton from '@/components/ui/MagneticButton';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});
type FormData = z.infer<typeof schema>;

const contactLinks = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: personalInfo.contact.email,
    href: `mailto:${personalInfo.contact.email}`,
  },
  {
    icon: Phone,
    label: 'PHONE',
    value: personalInfo.contact.phone,
    href: `tel:${personalInfo.contact.phone}`,
  },
  {
    icon: ArrowUpRight,
    label: 'LINKEDIN',
    value: 'linkedin.com/in/angelo-esam',
    href: personalInfo.contact.linkedin,
  },
  {
    icon: ArrowUpRight,
    label: 'GITHUB',
    value: 'github.com/AngeloEsam',
    href: personalInfo.contact.github,
  },
  {
    icon: MapPin,
    label: 'LOCATION',
    value: personalInfo.contact.location,
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      setStatus('idle');

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        console.error('EmailJS credentials are not set in the environment variables.');
        setStatus('error');
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.name,
          email: data.email,
          title: data.subject,
          message: data.message,
        },
        publicKey
      );

      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
    }
  };

  const focusForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const firstInput = formRef.current?.querySelector('input');
    if (firstInput) firstInput.focus({ preventScroll: true });
  };

  return (
    <section
      id="contact"
      className="relative py-32 sm:py-40 border-t border-slate-200 dark:border-white/10 bg-linear-to-b from-slate-50/85 via-white/75 to-slate-50/90 dark:from-[#05070c]/80 dark:via-[#05070c]/60 dark:to-[#05070c]/90 transition-colors duration-300"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Cinematic Headline */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-blue-600 dark:text-blue-400 block mb-4">
            06 / CONTACT
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-[5.25rem] font-black uppercase tracking-[-0.035em] leading-[0.92] text-slate-950 dark:text-white mb-6">
            LET&apos;S BUILD
            <br />
            SOMETHING
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-violet-600 to-slate-900 dark:from-blue-400 dark:via-violet-400 dark:to-white">
              EXTRAORDINARY.
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mb-8">
            Have an idea? Let&apos;s turn it into an experience.
          </p>

          <MagneticButton
            onClick={focusForm}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-bold tracking-[0.2em] uppercase hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors cursor-pointer shadow-[0_0_35px_rgba(59,130,246,0.22)]"
          >
            START A PROJECT
            <ArrowUpRight size={16} />
          </MagneticButton>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 space-y-3"
          >
            {contactLinks.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.02] hover:bg-white dark:hover:bg-white/[0.05] hover:border-blue-500/40 transition-all duration-300"
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-slate-500 block mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {item.value}
                    </span>
                  </div>
                  <item.icon
                    size={18}
                    className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </a>
              ) : (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.02]"
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-slate-500 block mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-950 dark:text-white">
                      {item.value}
                    </span>
                  </div>
                  <item.icon size={18} className="text-slate-500" />
                </div>
              )
            )}
          </motion.div>

          {/* Preserved EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#080c15]/90 backdrop-blur-md space-y-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">Send a Message</h3>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
                  DIRECT INBOX
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-[11px] tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">
                    Full Name
                  </label>
                  <input
                    {...register('name')}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border text-slate-950 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 transition-all text-sm ${
                      errors.name ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block font-mono text-[11px] tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border text-slate-950 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 transition-all text-sm ${
                      errors.email ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">
                  Subject
                </label>
                <input
                  {...register('subject')}
                  placeholder="Project inquiry or collaboration"
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border text-slate-950 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 transition-all text-sm ${
                    errors.subject ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-400'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">
                  Message
                </label>
                <textarea
                  {...register('message')}
                  rows={5}
                  placeholder="Tell me about your project, timeline, or idea..."
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border text-slate-950 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 transition-all text-sm resize-none ${
                    errors.message ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-400'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-sm font-medium"
                >
                  <CheckCircle2 size={18} />
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-2xl bg-red-500/10 border border-red-400/30 text-red-300 text-sm font-medium"
                >
                  <AlertCircle size={18} />
                  Something went wrong. Please try again.
                </motion.div>
              )}

              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-blue-600 dark:hover:bg-blue-400 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                <Send size={15} />
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
