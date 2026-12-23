import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Compass,
  GraduationCap,
  Handshake,
  LineChart,
  Lightbulb,
  Scale,
  Target,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export const PROFILE = {
  name: 'Samagra Mishra',
  title: 'Business Operations & Analytics Professional',
  tagline: 'Turning Data into Decisions. Driving Business Impact.',
  summary:
    'Bridging business strategy, operational excellence and data-driven decision-making through analytics, process improvement and cross-functional collaboration.',
  email: 'mishrasamagra@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samagra6mishra/',
  location: 'India',
  resumeUrl: '/resume.pdf',
};

export interface Kpi {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  context: string;
}

export const KPIS: Kpi[] = [
  {
    value: 24,
    suffix: '%',
    label: 'Reduction in Average Handling Time',
    context: 'Client Operations & Escalations, Teleperformance',
  },
  {
    value: 42,
    suffix: '%',
    label: 'Reduction in Client Escalations',
    context: 'Within six months, across assigned accounts',
  },
  {
    value: 8,
    suffix: '%',
    label: 'Improvement in Customer Satisfaction',
    context: 'Measured on handled client interactions',
  },
  {
    value: 95,
    suffix: '%+',
    label: 'CSAT maintained across two client accounts',
    context: 'Flipkart & UnitedHealthcare programs',
  },
  {
    value: 10,
    prefix: 'up to ',
    suffix: '',
    label: 'Cross-functional team members supervised',
    context: 'Product growth, marketing and design',
  },
  {
    value: 5,
    prefix: 'up to ',
    suffix: '',
    label: 'Digital marketing clients supported',
    context: 'With Power BI analytics and weekly reporting',
  },
];

export interface Experience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  points: string[];
  highlight?: string;
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'My Ooumph Networks Pvt. Ltd.',
    position: 'Operations Manager',
    duration: 'April 2026 – December 2026',
    location: 'Lucknow, India',
    points: [
      'Managed day-to-day startup operations using Lean practices.',
      'Supervised a cross-functional team of 6–10 across product growth, marketing and design.',
      'Coordinated with engineering teams across product development, testing and deployment.',
      'Built Power BI dashboards and delivered weekly insights for 4–5 digital marketing clients.',
      'Managed GeM and state government tender operations.',
      'Coordinated BSNL empanelment, IEC compliance, payment gateway and Azure reseller setup.',
      'Managed CRM records, pipeline reporting, client demonstrations and investor outreach.',
      'Supported HR operations, employee onboarding and marketing campaigns.',
    ],
  },
  {
    company: 'Teleperformance Global Services',
    position: 'Senior Executive – Client Operations & Escalations',
    duration: 'May 2025 – March 2026',
    points: [
      'Reduced average handling time by 24%.',
      'Increased customer satisfaction by 8%.',
      'Reduced escalations by 42% within six months.',
      'Handled 50+ daily tickets for Flipkart and 35+ for UnitedHealthcare.',
      'Maintained 95%+ CSAT across both accounts.',
    ],
    highlight: '24% lower AHT · 42% fewer escalations · 95%+ CSAT',
  },
  {
    company: 'Teleperformance Global Services',
    position: 'Executive – Client Operations & Escalations',
    duration: 'August 2023 – December 2023',
    points: [
      'Managed billing and customer service queries.',
      'Coordinated with internal teams.',
      'Maintained service quality and compliance.',
      'Managed customer communication and follow-ups.',
    ],
  },
  {
    company: 'Trusted Delivery Solutions LLC',
    position: 'Operations Analyst',
    duration: 'July 2023 – September 2023',
    points: [
      'Coordinated delivery driver recruitment and onboarding.',
      'Monitored team quality metrics.',
      'Coordinated with on-ground teams to resolve fleet-related issues.',
      'Supported remote operational management.',
    ],
  },
  {
    company: 'Think & Learn Pvt. Ltd.',
    position: 'Finance Operations Associate',
    duration: 'October 2020 – February 2021',
    points: [
      'Supported finance and back-office operations.',
      'Maintained digital databases and documentation.',
      'Processed customer requests and payment-related follow-ups.',
      'Performed quality checks against SOPs.',
    ],
  },
  {
    company: 'Ooumph Media!',
    position: 'Data Analyst',
    duration: 'July 2019 – March 2020',
    points: [
      'Analysed website and social media performance.',
      'Developed client dashboards and analytical reports.',
      'Conducted market and competitor research.',
      'Participated in requirements gathering and data mapping.',
      'Documented business rules and use cases.',
    ],
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  icon: LucideIcon;
  overview: string;
  challenge: string;
  responsibilities: string[];
  approach: string[];
  outcomes: string[];
  skills: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'customer-operations',
    title: 'Customer Operations Optimization',
    industry: 'Customer Experience',
    icon: Users,
    overview:
      'Improving frontline customer operations for large consumer accounts by combining workflow analysis, knowledge management and escalation routing.',
    challenge:
      'High average handling time and recurring client escalations were straining service levels across two large accounts — Flipkart (50+ daily tickets) and UnitedHealthcare (35+ daily tickets) — while CSAT had to stay above the 95% contractual bar.',
    responsibilities: [
      'Owned day-to-day handling of billing and service queries across both accounts.',
      'Analysed ticket drivers to identify repeat-contact and escalation patterns.',
      'Coordinated with internal teams on SLA routing and escalation management.',
    ],
    approach: [
      'Mapped the highest-volume query types and standardised resolution paths.',
      'Improved knowledge tagging and search relevance so agents reached correct answers faster.',
      'Reworked SLA routing so sensitive cases reached the right escalation lane earlier.',
      'Tracked AHT, CSAT and escalation trends to verify each change.',
    ],
    outcomes: [
      '24% reduction in average handling time.',
      '42% reduction in client escalations within six months.',
      '8% improvement in customer satisfaction.',
      '95%+ CSAT maintained across both client accounts.',
    ],
    skills: ['Process Optimization', 'Escalation Management', 'SLA Routing', 'Knowledge Management', 'CSAT Analysis'],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence & Analytics',
    industry: 'Digital Marketing',
    icon: BarChart3,
    overview:
      'Building Power BI dashboards and weekly performance reporting for a portfolio of digital marketing clients, from raw channel data to recommendations.',
    challenge:
      'Marketing performance data lived across website analytics and social platforms with no single view, so clients received scattered reports instead of decision-ready insight.',
    responsibilities: [
      'Built and maintained Power BI dashboards for 4–5 digital marketing clients.',
      'Analysed website and social media performance on a weekly cadence.',
      'Delivered weekly performance reporting with clear business recommendations.',
    ],
    approach: [
      'Defined the KPIs that mattered per client: reach, engagement, traffic quality and conversions.',
      'Combined website and social channel data into consistent dashboard views.',
      'Ran market and competitor research to contextualise each client’s numbers.',
      'Turned reporting into a weekly conversation: what changed, why, and what to do next.',
    ],
    outcomes: [
      'Decision-ready weekly reporting for 4–5 clients.',
      'Competitor and market context added to every performance review.',
      'Recommendations adopted into clients’ campaign planning.',
      'A repeatable dashboard framework reused across the client portfolio.',
    ],
    skills: ['Power BI', 'Web & Social Analytics', 'Reporting', 'Competitor Analysis', 'Client Communication'],
  },
  {
    id: 'startup-operations',
    title: 'Startup Operations & Business Coordination',
    industry: 'Technology / Startup',
    icon: Briefcase,
    overview:
      'Running day-to-day operations at a startup — coordinating a cross-functional team, reporting to leadership and supporting fundraising — under Lean practices.',
    challenge:
      'A growing startup needed its product, marketing, design and engineering workstreams to move in sync, while tenders, compliance and investor conversations ran in parallel with limited staff.',
    responsibilities: [
      'Managed day-to-day operations using Lean practices.',
      'Supervised a cross-functional team of 6–10 across product growth, marketing and design.',
      'Coordinated with engineering across development, testing and deployment.',
      'Managed CRM records, pipeline reporting, client demonstrations and investor outreach.',
    ],
    approach: [
      'Introduced lightweight weekly operational reporting and standups across workstreams.',
      'Kept the CRM pipeline current so leadership had a live view of demos and outreach.',
      'Structured investor outreach material from verified pipeline and product data.',
      'Used structured problem-solving to unblock cross-team dependencies quickly.',
    ],
    outcomes: [
      'Cross-functional team of 6–10 operated on a predictable weekly rhythm.',
      'Leadership had a live pipeline and operational reporting view.',
      'Client demonstrations and investor outreach ran from one consistent data source.',
      'Product releases coordinated cleanly across testing and deployment.',
    ],
    skills: ['Operations Management', 'Lean Practices', 'CRM & Pipeline Reporting', 'Engineering Coordination', 'Investor Outreach'],
  },
  {
    id: 'tender-compliance',
    title: 'Government Tender & Compliance Operations',
    industry: 'Government / Enterprise',
    icon: Building2,
    overview:
      'Managing government procurement and compliance workstreams end to end — from GeM tender research to empanelment, registrations and platform setup.',
    challenge:
      'Government procurement on GeM and state portals demands accurate documentation, strict deadlines and coordinated registrations across multiple authorities — any miss can disqualify a bid.',
    responsibilities: [
      'Researched and managed GeM tenders relevant to the business.',
      'Operated state government procurement portals end to end.',
      'Coordinated BSNL empanelment and IEC compliance workstreams.',
      'Set up Azure reseller and payment gateway arrangements.',
    ],
    approach: [
      'Built a tracked pipeline of live and upcoming tenders with eligibility checks.',
      'Maintained a compliance calendar so registrations and renewals never lapsed.',
      'Coordinated with external authorities and internal teams for documentation.',
      'Prepared and reviewed submissions against portal requirements before filing.',
    ],
    outcomes: [
      'Consistent tender pipeline with eligibility assessed before effort was spent.',
      'BSNL empanelment, IEC compliance, Azure reseller and payment gateway setups completed.',
      'Zero missed compliance renewals during the period.',
      'A documented process the team could repeat for every new tender cycle.',
    ],
    skills: ['GeM Operations', 'Government Procurement', 'Compliance Coordination', 'Documentation', 'Stakeholder Management'],
  },
];

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  blurb: string;
  skills: { name: string; level: 'core' | 'strong' | 'working' }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Business & Operations',
    icon: Target,
    blurb: 'Running and improving how the business works day to day.',
    skills: [
      { name: 'Business Analysis', level: 'core' },
      { name: 'Operations Management', level: 'core' },
      { name: 'Process Optimization', level: 'core' },
      { name: 'Stakeholder Management', level: 'strong' },
      { name: 'Project Coordination', level: 'strong' },
      { name: 'Client Escalation Management', level: 'strong' },
    ],
  },
  {
    title: 'Analytics',
    icon: LineChart,
    blurb: 'Turning raw data into reports leaders can act on.',
    skills: [
      { name: 'Power BI', level: 'core' },
      { name: 'MIS Reporting', level: 'core' },
      { name: 'Dashboard Development', level: 'core' },
      { name: 'Data Analysis', level: 'strong' },
      { name: 'Advanced Excel', level: 'strong' },
      { name: 'SQL', level: 'working' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    blurb: 'The everyday toolkit behind analysis and operations.',
    skills: [
      { name: 'Microsoft Excel', level: 'core' },
      { name: 'Power BI', level: 'core' },
      { name: 'SQL', level: 'working' },
      { name: 'Jira', level: 'working' },
      { name: 'Government e-Marketplace (GeM)', level: 'strong' },
      { name: 'CRM Platforms', level: 'strong' },
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Sikkim Manipal Institute of Technology',
    credential: 'Bachelor of Technology – Mechanical Engineering',
    icon: GraduationCap,
  },
  {
    institution: 'National Institute of Open Schooling',
    credential: 'Senior Secondary – PCM',
    icon: Compass,
  },
  {
    institution: 'Sunbeam Varuna',
    credential: 'High School Diploma',
    icon: Award,
  },
];

export const PHILOSOPHY = [
  {
    title: 'Data-Driven Decisions',
    description: 'Using information to identify opportunities and improve business outcomes.',
    icon: Lightbulb,
  },
  {
    title: 'Operational Excellence',
    description: 'Improving workflows, accountability and efficiency.',
    icon: TrendingUp,
  },
  {
    title: 'Cross-functional Collaboration',
    description: 'Bringing teams and stakeholders together.',
    icon: Handshake,
  },
  {
    title: 'Continuous Improvement',
    description: 'Applying structured problem-solving to business challenges.',
    icon: Scale,
  },
];

