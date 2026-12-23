import { CalendarX } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EDUCATION } from '@/data/portfolio';

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="Foundations That Shaped My Thinking"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.institution} delay={i * 90}>
              <article className="glass flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <edu.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-white">{edu.institution}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{edu.credential}</p>
                <p className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <CalendarX className="h-3.5 w-3.5" />
                  Dates available on request
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
