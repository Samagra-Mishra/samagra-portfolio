# Project memory

## Product intent & audience

- Single-page premium portfolio website for Samagra Mishra, a Business Analysis / Operations / Data Analytics professional (early-career, operations-focused).
- Primary audience: recruiters and hiring managers; goal is 10-second comprehension of identity, specialization, impact, and contact path.
- Nine sections: hero, overview, impact metrics, experience timeline, case studies, skills, education, philosophy, contact.
- Content emphasizes honesty: metrics framed with personal scope/context (not company-wide claims); skills proficiency leveled honestly (SQL = working knowledge; no Python/DAX expertise claimed); education dates hidden until verified; case studies are experience-based, not fabricated software projects.

## Brand personality & voice

- Credible, analytical, mature, professional-storytelling tone; premium product-agency feel over flashy tech aesthetic.
- Narrative framing: "business problems solved" and "measurable impact" rather than task lists.

## Visual design & UX direction

- Dark navy theme with electric blue/cyan accents; Manrope + Inter typography.
- Hero features an animated conceptual analytics dashboard mockup (Recharts) with KPI cards and floating stat chips; styled placeholder reserved for professional photo.
- Patterns in use: animated KPI counters (contextualized), interactive click-to-expand experience timeline, case-study cards opening detailed modal panels with clearly-labeled conceptual dashboard visuals, categorized skills visualization, scroll-triggered Framer Motion animations, floating LinkedIn icon, back-to-top button, sticky nav with smooth scrolling, modern footer.
- Accessibility: accessible typography and color contrast; SEO-friendly metadata.

## Decisions, constraints & rationale

- Framework: Vite + React + TypeScript, Tailwind, lucide-react icons, Framer Motion, Recharts; modules imported via `@/` alias; global styling/JSX instructions live in `.bolt/prompt`.
- Contact form writes submissions to a secure database table (Supabase); client reads `VITE_`-prefixed Supabase env vars — keep any env values in secure storage, never in code or memory. Shows visible success/error feedback after send.
- Resume download points to a placeholder PDF the user will replace later.
- Case study dashboards use illustrative mockups explicitly labeled conceptual — no invented clients, budgets, screenshots, or datasets.
- Email contact link opens a pre-addressed draft (mishrasamagra@gmail.com); LinkedIn and India location included.

## Open questions & assumptions

- Resume PDF not yet supplied — placeholder in place.
- Education dates intentionally hidden ("available on request") pending user verification.
- User must verify/complete any Supabase env configuration in the deployment environment.
- Professional photo not yet provided; styled placeholder occupies its spot in the hero.