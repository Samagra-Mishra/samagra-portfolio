import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PHILOSOPHY } from '@/data/portfolio';

export function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional Philosophy"
          title="How I Create Business Impact"
          description="Four principles that shape every project I take on."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 90}>
              <article className="group glass relative h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30">
                <span className="font-mono text-xs font-semibold text-sky-400/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="mt-4 mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition-transform group-hover:scale-110">
                  <principle.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-white">{principle.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
