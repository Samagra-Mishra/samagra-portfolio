import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertTriangle, CheckCircle2, ListChecks, Route, Sparkles, Target, X } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CASE_STUDIES, type CaseStudy } from '@/data/portfolio';

const CASE_MOCKS: Record<string, { series: { x: string; before: number; after: number }[]; split: { name: string; value: number; color: string }[]; caption: string }> = {
  'customer-operations': {
    series: [
      { x: 'Jul', before: 100, after: 100 },
      { x: 'Aug', before: 100, after: 88 },
      { x: 'Sep', before: 100, after: 82 },
      { x: 'Oct', before: 100, after: 76 },
      { x: 'Nov', before: 100, after: 68 },
      { x: 'Dec', before: 100, after: 58 },
    ],
    split: [
      { name: 'Resolved first contact', value: 64, color: '#38bdf8' },
      { name: 'Escalated', value: 21, color: '#f43f5e' },
      { name: 'Follow-up', value: 15, color: '#fbbf24' },
    ],
    caption: 'Conceptual view: indexed handling time (before vs. during optimization) and ticket outcome split.',
  },
  'business-intelligence': {
    series: [
      { x: 'W1', before: 30, after: 30 },
      { x: 'W2', before: 34, after: 41 },
      { x: 'W3', before: 33, after: 48 },
      { x: 'W4', before: 36, after: 55 },
      { x: 'W5', before: 38, after: 63 },
      { x: 'W6', before: 37, after: 72 },
    ],
    split: [
      { name: 'Organic search', value: 42, color: '#38bdf8' },
      { name: 'Social', value: 31, color: '#22d3ee' },
      { name: 'Referral', value: 27, color: '#818cf8' },
    ],
    caption: 'Conceptual view: weekly client engagement index and traffic source mix across dashboard reporting.',
  },
  'startup-operations': {
    series: [
      { x: 'Q1', before: 40, after: 40 },
      { x: 'Q2', before: 52, after: 61 },
      { x: 'Q3', before: 58, after: 74 },
      { x: 'Q4', before: 63, after: 86 },
    ],
    split: [
      { name: 'Product & eng', value: 45, color: '#38bdf8' },
      { name: 'Marketing', value: 30, color: '#22d3ee' },
      { name: 'Design', value: 25, color: '#94a3b8' },
    ],
    caption: 'Conceptual view: operational delivery index by quarter and team capacity distribution.',
  },
  'tender-compliance': {
    series: [
      { x: 'Stage 1', before: 100, after: 100 },
      { x: 'Stage 2', before: 72, after: 90 },
      { x: 'Stage 3', before: 48, after: 78 },
      { x: 'Stage 4', before: 30, after: 66 },
    ],
    split: [
      { name: 'Filed on time', value: 78, color: '#38bdf8' },
      { name: 'In review', value: 16, color: '#fbbf24' },
      { name: 'Blocked', value: 6, color: '#f43f5e' },
    ],
    caption: 'Conceptual view: tender funnel conversion with vs. without structured tracking, and submission status split.',
  },
};

function MockPanel({ study }: { study: CaseStudy }) {
  const mock = CASE_MOCKS[study.id];
  if (!mock) return null;

  const tooltipStyle = {
    backgroundColor: '#12203c',
    border: '1px solid rgba(56,189,248,0.3)',
    borderRadius: '10px',
    fontSize: '11px',
    color: '#e2e8f0',
  };

  return (
    <div className="mt-6 rounded-xl border border-white/[0.08] bg-navy-950/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Conceptual dashboard mockup
        </p>
        <Sparkles className="h-3.5 w-3.5 text-sky-400/60" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={mock.series}>
              <defs>
                <linearGradient id={`grad-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="before" stroke="#64748b" strokeWidth={1.5} strokeDasharray="4 3" fill="transparent" name="Before" />
              <Area type="monotone" dataKey="after" stroke="#38bdf8" strokeWidth={2} fill={`url(#grad-${study.id})`} name="After" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Tooltip contentStyle={tooltipStyle} />
              <Pie data={mock.split} dataKey="value" nameKey="name" innerRadius={38} outerRadius={62} paddingAngle={3} strokeWidth={0}>
                {mock.split.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {mock.split.map((entry) => (
              <li key={entry.name} className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-3 text-[11px] italic leading-relaxed text-slate-500">{mock.caption}</p>
    </div>
  );
}

function CaseStudyModal({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const blocks = [
    { icon: Target, title: 'Business Challenge', body: study.challenge, tint: 'text-rose-300', bg: 'bg-rose-400/10 border-rose-400/20' },
    { icon: ListChecks, title: 'My Responsibilities', list: study.responsibilities, tint: 'text-sky-300', bg: 'bg-sky-400/10 border-sky-400/20' },
    { icon: Route, title: 'Approach & Execution', list: study.approach, tint: 'text-cyan-300', bg: 'bg-cyan-400/10 border-cyan-400/20' },
    { icon: CheckCircle2, title: 'Outcomes & Impact', list: study.outcomes, tint: 'text-emerald-300', bg: 'bg-emerald-400/10 border-emerald-400/20' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${study.title} case study`}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-navy-900 p-6 shadow-2xl shadow-black/50 sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-sky-300">
              {study.industry}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">{study.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{study.overview}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <MockPanel study={study} />

        <div className="mt-6 flex flex-col gap-5">
          {blocks.map((block) => (
            <div key={block.title}>
              <p className={`flex items-center gap-2 font-display text-sm font-bold ${block.tint}`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-lg border ${block.bg}`}>
                  <block.icon className="h-3.5 w-3.5" />
                </span>
                {block.title}
              </p>
              {block.body && <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{block.body}</p>}
              {block.list && (
                <ul className="mt-2.5 space-y-2">
                  {block.list.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div>
            <p className="flex items-center gap-2 font-display text-sm font-bold text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
              </span>
              Skills Demonstrated
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-slate-300">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-xs leading-relaxed text-slate-500">
            This case study is based on documented professional experience. It is not an independently verified
            personal software project; figures are as measured within my own scope of work.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CaseStudies() {
  const [openStudy, setOpenStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects & Case Studies"
          title="Business Problems, Solved and Measured"
          description="Four case studies drawn directly from my professional experience — each with a real challenge, a structured approach and measurable outcomes."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((study, i) => (
            <Reveal key={study.id} delay={(i % 2) * 100}>
              <article className="group glass flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[0.06]">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition-transform group-hover:scale-110">
                    <study.icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    {study.industry}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">{study.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">{study.overview}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {study.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-3 py-1 text-[11px] font-medium text-sky-200/90">
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setOpenStudy(study)}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
                >
                  Read Case Study
                  <span aria-hidden>→</span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openStudy && <CaseStudyModal study={openStudy} onClose={() => setOpenStudy(null)} />}
      </AnimatePresence>
    </section>
  );
}
