import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { ArrowRight, Download, Mail, TrendingUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const revenue = [
  { m: 'Jan', a: 42, b: 30 },
  { m: 'Feb', a: 48, b: 34 },
  { m: 'Mar', a: 45, b: 33 },
  { m: 'Apr', a: 58, b: 40 },
  { m: 'May', a: 62, b: 44 },
  { m: 'Jun', a: 71, b: 49 },
];
const channels = [
  { c: 'Search', v: 38 },
  { c: 'Social', v: 27 },
  { c: 'Direct', v: 20 },
  { c: 'Email', v: 15 },
];
const trend = [
  { w: 'W1', v: 72 },
  { w: 'W2', v: 78 },
  { w: 'W3', v: 74 },
  { w: 'W4', v: 85 },
  { w: 'W5', v: 91 },
  { w: 'W6', v: 96 },
];

const kpiCards = [
  { label: 'Escalations ↓', value: '42%', delta: '6 mo' },
  { label: 'AHT ↓', value: '24%', delta: 'QoQ' },
  { label: 'CSAT', value: '95%+', delta: '2 accts' },
];

const tooltipStyle = {
  backgroundColor: '#12203c',
  border: '1px solid rgba(56,189,248,0.3)',
  borderRadius: '12px',
  fontSize: '12px',
  color: '#e2e8f0',
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero-glow pt-16">
      {/* ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-400/[0.07] blur-3xl" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]"
        />
      </div>

      <div className="section-shell relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            Available for new opportunities
          </span>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Samagra Mishra
          </h1>

          <p className="font-display text-lg font-semibold text-sky-300 sm:text-xl">
            {PROFILE.title}
          </p>

          <p className="font-display text-xl font-bold text-white sm:text-2xl">
            “{PROFILE.tagline.split('.')[0]}.{' '}
            <span className="text-gradient">{PROFILE.tagline.split('. ').slice(1).join('. ').replace('.', '')}</span>.”
          </p>

          <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-sky-500/25 transition-all hover:shadow-sky-400/40 hover:brightness-110"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-sky-400/40 hover:bg-white/[0.09]"
            >
              <Download className="h-4 w-4 text-sky-300" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
              Let&apos;s Connect
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Right: dashboard visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* photo placeholder slot */}
          <div className="glass relative z-10 rounded-3xl p-5 shadow-2xl shadow-black/40">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                Ops Intelligence
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {kpiCards.map((k) => (
                <div key={k.label} className="rounded-xl border border-white/[0.08] bg-navy-900/80 p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">{k.label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-white">{k.value}</p>
                  <p className="text-[10px] font-medium text-sky-300/80">{k.delta}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 h-36 rounded-xl border border-white/[0.08] bg-navy-900/80 p-3">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[11px] font-medium text-slate-400">Weekly insights delivered</p>
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={revenue}>
                  <defs>
                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'rgba(56,189,248,0.4)' }} />
                  <Area type="monotone" dataKey="a" stroke="#38bdf8" strokeWidth={2} fill="url(#heroArea)" name="Reports" />
                  <Area type="monotone" dataKey="b" stroke="#22d3ee" strokeWidth={1.5} fill="transparent" name="Insights" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="h-32 rounded-xl border border-white/[0.08] bg-navy-900/80 p-3">
                <p className="mb-1 text-[11px] font-medium text-slate-400">Channels</p>
                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={channels}>
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(56,189,248,0.08)' }} />
                    <Bar dataKey="v" radius={[4, 4, 0, 0]} fill="#0ea5e9" name="Share %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="h-32 rounded-xl border border-white/[0.08] bg-navy-900/80 p-3">
                <p className="mb-1 text-[11px] font-medium text-slate-400">CSAT trend</p>
                <ResponsiveContainer width="100%" height="85%">
                  <LineChart data={trend}>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="v" stroke="#4ade80" strokeWidth={2} dot={false} name="CSAT" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* floating accent cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -left-4 -top-5 z-20 hidden rounded-2xl px-4 py-3 shadow-xl shadow-black/30 sm:block"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Escalations</p>
            <p className="font-display text-lg font-bold text-emerald-400">−42%</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="glass absolute -bottom-5 -right-3 z-20 hidden rounded-2xl px-4 py-3 shadow-xl shadow-black/30 sm:block"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Clients supported</p>
            <p className="font-display text-lg font-bold text-sky-300">4–5 weekly</p>
          </motion.div>
        </motion.div>
      </div>

      {/* photo placeholder note strip */}
      <div className="section-shell relative pb-14">
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-4 text-center">
          <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400/60" />
          <p className="text-xs text-slate-500 sm:text-sm">
            A professional portrait will be placed here soon — the space is reserved and styled.
          </p>
        </div>
      </div>
    </section>
  );
}
