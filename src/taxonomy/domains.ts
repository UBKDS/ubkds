import type { UBKDSDomain, UBKDSSubdomain } from '../types/index.js';

const _domains = [
  {
    code: 0,
    name: 'Core Business Foundations and Governance',
    definition:
      "Governs the organization's identity, legitimacy, authority, and enterprise-wide rules that enable it to exist, operate, and be trusted.",
  },
  {
    code: 100,
    name: 'Leadership, Management and Decision Systems',
    definition:
      'Defines how authority is exercised, decisions are made, accountability is enforced, and leadership operates within the organization.',
  },
  {
    code: 200,
    name: 'People, Talent and Culture Systems',
    definition:
      'Covers how the organization attracts, supports, develops, engages, and retains its workforce across the full employment lifecycle.',
  },
  {
    code: 300,
    name: 'Finance, Accounting and Capital Strategy',
    definition:
      'Governs how financial resources are planned, controlled, reported, and stewarded to ensure sustainability, accountability, and compliance.',
  },
  {
    code: 400,
    name: 'Sales, Marketing and Growth Strategy',
    definition:
      'Defines how the organization positions itself in the market, communicates value, attracts participants or customers, and drives growth.',
  },
  {
    code: 500,
    name: 'Operational Design, Execution and Service Architecture',
    definition:
      'Defines how work is structured, services are delivered, processes are designed, and operations scale reliably and consistently.',
  },
  {
    code: 600,
    name: 'Technology, Data and Automation',
    definition:
      "Covers how digital systems, data, automation, and technical controls enable, protect, and extend the organization's capabilities.",
  },
  {
    code: 700,
    name: 'Product, Program and Service Offerings',
    definition:
      'Governs what the organization offers to the world, including how offerings are designed, evolved, evaluated, and managed over time.',
  },
  {
    code: 800,
    name: 'Customer, Client and Stakeholder Experience',
    definition:
      'Defines how external stakeholders interact with, experience, and perceive the organization and its offerings across their full journey.',
  },
  {
    code: 900,
    name: 'Enterprise Strategy, Risk and External Affairs',
    definition:
      'Governs how the organization positions itself institutionally over long time horizons in response to external forces, risk, and opportunity.',
  },
] as const satisfies readonly UBKDSDomain[];

export const domains: readonly UBKDSDomain[] = Object.freeze(_domains);

// Subdomain definitions are null in the canonical source (ubkds.org/domains.json).
// The field is reserved for upstream descriptive text when published.
const _subdomains = [
  // 000 — Core Business Foundations and Governance
  { code: 0, domainCode: 0, name: 'Organizational Identity, Chartering and Authority' },
  { code: 10, domainCode: 0, name: 'Mission, Vision and Values' },
  { code: 20, domainCode: 0, name: 'Corporate Governance and Board Operations' },
  { code: 30, domainCode: 0, name: 'Legal Structure and Entity Management' },
  { code: 40, domainCode: 0, name: 'Compliance Frameworks (General)' },
  { code: 50, domainCode: 0, name: 'Ethics, Conduct and Integrity Standards' },
  { code: 60, domainCode: 0, name: 'Internal Control Frameworks and Governance Models' },
  { code: 70, domainCode: 0, name: 'Insurance, Liability and Claims Management' },
  { code: 80, domainCode: 0, name: 'Records Management and Corporate Archives' },
  { code: 90, domainCode: 0, name: 'Enterprise Policy Architecture and Standards' },

  // 100 — Leadership, Management and Decision Systems
  { code: 100, domainCode: 100, name: 'Leadership Systems, Authority and Accountability Models' },
  { code: 110, domainCode: 100, name: 'Management Systems and Operating Cadence' },
  { code: 120, domainCode: 100, name: 'Decision Frameworks, Delegation and Decision Rights' },
  { code: 130, domainCode: 100, name: 'Organizational Design and Structural Models' },
  { code: 140, domainCode: 100, name: 'Performance Management Systems' },
  { code: 150, domainCode: 100, name: 'Change Leadership and Transformation Management' },
  { code: 160, domainCode: 100, name: 'Conflict Resolution and Escalation Systems' },
  { code: 170, domainCode: 100, name: 'Governance Rituals, Meetings and Forums' },
  { code: 180, domainCode: 100, name: 'Succession Planning and Continuity of Leadership' },
  { code: 190, domainCode: 100, name: 'Leadership Development and Executive Enablement' },

  // 200 — People, Talent and Culture Systems
  {
    code: 200,
    domainCode: 200,
    name: 'Workforce Strategy, Workforce Models and Headcount Planning',
  },
  { code: 210, domainCode: 200, name: 'Recruitment and Talent Acquisition' },
  { code: 220, domainCode: 200, name: 'Onboarding, Offboarding and Transitions' },
  { code: 230, domainCode: 200, name: 'Compensation, Benefits and Total Rewards' },
  { code: 240, domainCode: 200, name: 'Performance Reviews, Coaching and Feedback Systems' },
  { code: 250, domainCode: 200, name: 'Learning, Development and Capability Building' },
  { code: 260, domainCode: 200, name: 'Employee Relations, Engagement and Wellbeing' },
  { code: 270, domainCode: 200, name: 'Inclusion, Accessibility and Belonging' },
  { code: 280, domainCode: 200, name: 'Labor Relations and Employment Law' },
  { code: 290, domainCode: 200, name: 'Workforce Analytics and People Insights' },

  // 300 — Finance, Accounting and Capital Strategy
  { code: 300, domainCode: 300, name: 'Financial Architecture, Controls and Core Finance Models' },
  { code: 310, domainCode: 300, name: 'Budgeting, Forecasting and Planning' },
  { code: 320, domainCode: 300, name: 'Accounting, Close and Bookkeeping' },
  { code: 330, domainCode: 300, name: 'Payroll, Timekeeping and Pay Administration' },
  { code: 340, domainCode: 300, name: 'Taxation and Financial Compliance' },
  { code: 350, domainCode: 300, name: 'Procurement Controls, Expenses and Spend Management' },
  { code: 360, domainCode: 300, name: 'Grants, Donations and Restricted Funds Accounting' },
  { code: 370, domainCode: 300, name: 'Capital Strategy, Lending, Debt and Treasury' },
  { code: 380, domainCode: 300, name: 'Audits, Assurance and Financial Control Testing' },
  { code: 390, domainCode: 300, name: 'Financial Reporting, Metrics and Performance Insights' },

  // 400 — Sales, Marketing and Growth Strategy
  {
    code: 400,
    domainCode: 400,
    name: 'Market Strategy, Growth Models and Go-to-Market Architecture',
  },
  { code: 410, domainCode: 400, name: 'Brand Strategy, Identity and Brand Governance' },
  { code: 420, domainCode: 400, name: 'Demand Generation, Campaigns and Outreach' },
  { code: 430, domainCode: 400, name: 'Sales Operations, Enablement and Pipeline Systems' },
  { code: 440, domainCode: 400, name: 'Pricing, Packaging and Monetization Models' },
  { code: 450, domainCode: 400, name: 'Partnerships, Alliances and Channel Strategy' },
  {
    code: 460,
    domainCode: 400,
    name: 'Acquisition Systems (Lead-to-Customer / Enrollment-to-Intake)',
  },
  { code: 470, domainCode: 400, name: 'Market Research, Intelligence and Competitive Insights' },
  { code: 480, domainCode: 400, name: 'Communications, PR and External Messaging' },
  { code: 490, domainCode: 400, name: 'Growth Analytics, Attribution and Optimization' },

  // 500 — Operational Design, Execution and Service Architecture
  { code: 500, domainCode: 500, name: 'Core Operational Architecture and Operating Models' },
  { code: 510, domainCode: 500, name: 'Service Delivery Models and Service Operations Design' },
  {
    code: 520,
    domainCode: 500,
    name: 'Process Design, Workflow Standards and Execution Frameworks',
  },
  { code: 530, domainCode: 500, name: 'Quality Assurance, Standards and Continuous Improvement' },
  { code: 540, domainCode: 500, name: 'Capacity Planning, Scheduling and Workload Management' },
  { code: 550, domainCode: 500, name: 'Facilities, Physical Operations and Site Management' },
  { code: 560, domainCode: 500, name: 'Supply Chain, Fulfillment and Logistics' },
  { code: 570, domainCode: 500, name: 'Vendor Operations and Contract Execution' },
  { code: 580, domainCode: 500, name: 'Business Continuity, Resilience and Disaster Recovery' },
  { code: 590, domainCode: 500, name: 'Operational Analytics, Productivity and Performance' },

  // 600 — Technology, Data and Automation
  {
    code: 600,
    domainCode: 600,
    name: 'Technology Strategy, Architecture and Core Platform Models',
  },
  { code: 610, domainCode: 600, name: 'Infrastructure, Networks and Endpoints' },
  { code: 620, domainCode: 600, name: 'Application Portfolio and SaaS Stack' },
  { code: 630, domainCode: 600, name: 'Cybersecurity and Information Security' },
  { code: 640, domainCode: 600, name: 'Data Architecture, Databases and Information Models' },
  { code: 650, domainCode: 600, name: 'Business Intelligence, Reporting and Analytics Enablement' },
  { code: 660, domainCode: 600, name: 'Automation, RPA and AI Systems' },
  { code: 670, domainCode: 600, name: 'Systems Integration, APIs and Interoperability' },
  {
    code: 680,
    domainCode: 600,
    name: 'Identity, Access, Privileged Controls and Device Management',
  },
  { code: 690, domainCode: 600, name: 'IT Governance, Risk and Compliance (IT-GRC)' },

  // 700 — Product, Program and Service Offerings
  { code: 700, domainCode: 700, name: 'Offering Strategy, Value Design, and Portfolio Intent' },
  {
    code: 710,
    domainCode: 700,
    name: 'Offering (Product, Program, or Service) Design and Development',
  },
  { code: 720, domainCode: 700, name: 'Research, Evaluation, and Development' },
  { code: 730, domainCode: 700, name: 'Prototyping, Pilots, and MVPs' },
  { code: 740, domainCode: 700, name: 'Offering Lifecycle Management' },
  { code: 750, domainCode: 700, name: 'Portfolio Management and Prioritization' },
  { code: 760, domainCode: 700, name: 'Intellectual Property, Licensing, and Patents' },
  { code: 770, domainCode: 700, name: 'Innovation Labs, Experimentation, and New Ventures' },
  { code: 780, domainCode: 700, name: 'Continuous Innovation Systems and Product Operations' },
  { code: 790, domainCode: 700, name: 'Offering Analytics and Outcome Measurement' },

  // 800 — Customer, Client and Stakeholder Experience
  { code: 800, domainCode: 800, name: 'Experience Strategy and Engagement Models' },
  { code: 810, domainCode: 800, name: 'Onboarding, Adoption, and Enablement' },
  { code: 820, domainCode: 800, name: 'Support Services, Case Management, and Help Desks' },
  { code: 830, domainCode: 800, name: 'Retention, Loyalty, and Renewal Systems' },
  { code: 840, domainCode: 800, name: 'Success Management and Relationship Programs' },
  { code: 850, domainCode: 800, name: 'Feedback Systems, Surveys, and Voice of Stakeholder' },
  { code: 860, domainCode: 800, name: 'Complaints, Appeals, and Escalations' },
  { code: 870, domainCode: 800, name: 'Community Building and Engagement Programs' },
  { code: 880, domainCode: 800, name: 'Reputation, Trust, and Service Recovery' },
  { code: 890, domainCode: 800, name: 'Experience Analytics and Service Insights' },

  // 900 — Enterprise Strategy, Risk and External Affairs
  {
    code: 900,
    domainCode: 900,
    name: 'Enterprise Strategy, Institutional Positioning and Long-Range Planning',
  },
  { code: 910, domainCode: 900, name: 'Enterprise Risk Management (ERM)' },
  { code: 920, domainCode: 900, name: 'Legal Affairs, Litigation and Dispute Management' },
  { code: 930, domainCode: 900, name: 'Regulatory Affairs and Government Relations' },
  { code: 940, domainCode: 900, name: 'Public Policy, Advocacy and External Influence' },
  { code: 950, domainCode: 900, name: 'ESG, Sustainability and Social Impact' },
  { code: 960, domainCode: 900, name: 'Crisis Management and Incident Response' },
  { code: 970, domainCode: 900, name: 'Mergers, Acquisitions, Partnerships and Structural Change' },
  { code: 980, domainCode: 900, name: 'Global Operations, Jurisdictions and Expansion' },
  { code: 990, domainCode: 900, name: 'Strategic Intelligence, Futures and Scenario Planning' },
].map((s) => ({ ...s, definition: null })) satisfies readonly UBKDSSubdomain[];

export const subdomains: readonly UBKDSSubdomain[] = Object.freeze(_subdomains);

export function getDomain(code: number): UBKDSDomain | undefined {
  return domains.find((d) => d.code === code);
}

export function getSubdomain(code: number): UBKDSSubdomain | undefined {
  return subdomains.find((s) => s.code === code);
}

export function getSubdomainsForDomain(domainCode: number): readonly UBKDSSubdomain[] {
  return subdomains.filter((s) => s.domainCode === domainCode);
}
