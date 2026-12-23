import { Building2, LineChart, ShieldAlert, Users } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const CAPABILITIES = [
  {
    icon: Building2,
    title: 'Startup & Business Operations',
    description:
      'From daily execution to leadership reporting — I have run operations with Lean practices, keeping cross-functional teams aligned and delivery predictable.',
  },
  {
    icon: LineChart,
    title: 'Data Analytics & Reporting',
    description:
      'I build Power BI dashboards and MIS reporting that turn scattered channel and operations data into clear, decision-ready weekly insights.',
  },
  {
    icon: ShieldAlert,
    title: 'Client Operations & Escalations',
    description:
      'I have owned high-volume enterprise client accounts — resolving escalations, protecting CSAT and rebuilding trust when service levels slip.',
  },
  {
    icon: Users,
    title: 'Stakeholder & Team Coordination',
    description:
      'I connect engineering, marketing, design and leadership around shared data — coordinating projects from requirements through delivery.',
  },
];

const JOURNEY = [
  'Startup and business operations',
  'Data analytics and reporting',
  'Client operations and escalation management',
  'Process improvement',
  'Stakeholder and team coordination',
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional Overview"
          title="Beyond Operations. Driven by Insights."
          description="Around three years across startups, enterprise client services and analytics taught me one thing: operational excellence and data are inseparable. I sit at that intersection — translating business requirements into insights, and insights into measurable operational improvement."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 90}>
              <article className="group glass h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[0.06]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition-transform group-hover:scale-110">
                  <cap.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{cap.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{cap.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12">
          <div className="glass flex flex-col gap-5 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-slate-400">
              Where I work best
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {JOURNEY.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
