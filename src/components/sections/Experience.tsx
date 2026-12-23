import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EXPERIENCE } from '@/data/portfolio';

export function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional Experience"
          title="A Track Record Across Operations & Analytics"
          description="Six roles spanning startup operations, enterprise client services, analytics and finance — select a role to see the full scope of responsibility."
        />

        <Reveal className="mt-14">
          <div className="relative mx-auto max-w-3xl">
            {/* vertical line */}
            <div aria-hidden className="absolute bottom-4 left-[22px] top-2 w-px bg-gradient-to-b from-sky-400/60 via-white/10 to-transparent sm:left-[26px]" />

            <ol className="flex flex-col gap-4">
              {EXPERIENCE.map((job, i) => {
                const isActive = active === i;
                return (
                  <li key={`${job.company}-${job.duration}`} className="relative pl-14 sm:pl-16">
                    {/* node */}
                    <button
                      type="button"
                      aria-label={`Select role at ${job.company}`}
                      onClick={() => setActive(i)}
                      className={`absolute left-0 top-5 flex h-11 w-11 items-center justify-center rounded-full border font-display text-xs font-bold transition-all sm:h-[52px] sm:w-[52px] sm:text-sm ${
                        isActive
                          ? 'border-sky-400 bg-sky-400/15 text-sky-300 shadow-lg shadow-sky-500/25'
                          : 'border-white/15 bg-navy-900 text-slate-400 hover:border-sky-400/40 hover:text-sky-300'
                      }`}
                    >
                      {String(EXPERIENCE.length - i).padStart(2, '0')}
                    </button>

                    <div
                      className={`rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
                        isActive
                          ? 'border-sky-400/30 bg-white/[0.05] shadow-lg shadow-sky-500/5'
                          : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        className="flex w-full items-start justify-between gap-4 text-left"
                      >
                        <div>
                          <h3 className="font-display text-base font-bold text-white sm:text-lg">{job.position}</h3>
                          <p className="mt-0.5 text-sm font-medium text-sky-300">{job.company}</p>
                          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              {job.duration}
                            </span>
                            {job.location && (
                              <span className="flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5" />
                                {job.location}
                              </span>
                            )}
                          </p>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                            isActive ? 'rotate-180 text-sky-300' : ''
                          }`}
                        />
                      </button>

                      {job.highlight && (
                        <p className="mt-4 inline-flex rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                          {job.highlight}
                        </p>
                      )}

                      {isActive && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="mt-4 space-y-2.5 overflow-hidden"
                        >
                          {job.points.map((point) => (
                            <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                              {point}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
