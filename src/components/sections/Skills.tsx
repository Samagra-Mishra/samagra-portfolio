import { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/portfolio';

const LEVEL_META: Record<string, { label: string; dotClass: string; barClass: string; width: string }> = {
  core: { label: 'Core strength', dotClass: 'bg-sky-400', barClass: 'bg-gradient-to-r from-sky-500 to-cyan-400', width: 'w-[92%]' },
  strong: { label: 'Strong working', dotClass: 'bg-cyan-400', barClass: 'bg-gradient-to-r from-cyan-500 to-teal-400', width: 'w-[78%]' },
  working: { label: 'Working knowledge', dotClass: 'bg-slate-400', barClass: 'bg-slate-500', width: 'w-[58%]' },
};

export function Skills() {
  const [activeCat, setActiveCat] = useState(0);
  const category = SKILL_CATEGORIES[activeCat];
  const meta = LEVEL_META;

  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="An Honest Toolkit"
          description="Skills are shown at the level I genuinely use them — no inflated claims. Core strengths come from repeated daily work; working knowledge means competent, hands-on use."
        />

        <Reveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((cat, i) => (
              <button
                key={cat.title}
                type="button"
                role="tab"
                aria-selected={activeCat === i}
                onClick={() => setActiveCat(i)}
                className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeCat === i
                    ? 'border-sky-400/40 bg-sky-400/15 text-sky-200 shadow-lg shadow-sky-500/10'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <cat.icon className="h-4 w-4" />
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-8">
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="glass rounded-2xl p-7 sm:p-9"
          >
            <p className="text-center text-sm text-slate-400">{category.blurb}</p>

            <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {category.skills.map((skill, i) => {
                const level = meta[skill.level];
                return (
                  <div key={`${category.title}-${skill.name}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2.5 text-sm font-medium text-white">
                        <span className={`h-2 w-2 rounded-full ${level.dotClass}`} />
                        {skill.name}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{level.label}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: 'var(--w)' }}
                        style={{ ['--w' as string]: level.width }}
                        transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                        className={`h-full rounded-full ${level.barClass}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
