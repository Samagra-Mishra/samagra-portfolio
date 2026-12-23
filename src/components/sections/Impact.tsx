import { CountUp } from '@/components/ui/CountUp';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KPIS } from '@/data/portfolio';

export function Impact() {
  return (
    <section id="impact" className="relative scroll-mt-20 overflow-hidden py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
      />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Impact & Achievements"
          title="Measured Results, Not Claims"
          description="Every figure below was delivered within my own scope of work — specific accounts, specific teams, specific reporting cycles. Context matters as much as the number."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KPIS.map((kpi, i) => (
            <Reveal key={kpi.label} delay={i * 80}>
              <article className="group glass relative h-full overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30">
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-sky-400/10 blur-2xl transition-opacity group-hover:opacity-150"
                />
                <p className="font-display text-5xl font-extrabold tracking-tight text-white">
                  <span className="text-gradient">
                    <CountUp target={kpi.value} prefix={kpi.prefix ?? ''} suffix={kpi.suffix} />
                  </span>
                </p>
                <h3 className="mt-3 font-display text-base font-semibold leading-snug text-white">{kpi.label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{kpi.context}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="mt-10">
          <p className="text-center text-xs text-slate-500">
            Metrics are from assigned client accounts and team scope — not company-wide figures.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
