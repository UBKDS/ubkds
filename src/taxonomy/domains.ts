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

const _subdomains = [
  // 000 - Core Business Foundations and Governance
  {
    code: 0,
    domainCode: 0,
    name: 'Organizational Identity, Chartering and Authority',
    definition:
      "Defines the foundational instruments (incorporation papers, charters, bylaws, and constitutional documents) that establish the organization's legal existence, name, and authority to operate. It is also the general home for the Core Business Foundations and Governance domain: knowledge that spans several of its sub-domains with none leading, and knowledge that spans several domains with none leading.",
    examples: [
      'Articles of Incorporation',
      'Corporate Charter',
      'Bylaws',
      'Founding Operating Agreement',
      'Constitutional Documents',
      'Company Policies and Procedures Manual',
    ],
  },
  {
    code: 10,
    domainCode: 0,
    name: 'Mission, Vision and Values',
    definition:
      "Captures the organization's stated purpose, future-state aspirations, and core operating principles that guide decisions and behavior across all levels.",
    examples: [
      'Mission Statement',
      'Vision Statement',
      'Core Values Statement',
      'Strategic Pillars Document',
      'Founding Principles Memo',
    ],
  },
  {
    code: 20,
    domainCode: 0,
    name: 'Corporate Governance and Board Operations',
    definition:
      'Defines how the board of directors and oversight bodies are composed, convened, and held accountable, including committee charters, voting protocols, and fiduciary responsibilities.',
    examples: [
      'Board Charter',
      'Board Committee Charters',
      'Board Operating Procedures',
      'Director Onboarding Guide',
      'Fiduciary Duties Memorandum',
    ],
  },
  {
    code: 30,
    domainCode: 0,
    name: 'Legal Structure and Entity Management',
    definition:
      'Covers the legal form of the organization (corporation, LLC, nonprofit, etc.), subsidiary entities, registrations, and the maintenance of legal standing in every jurisdiction where it operates.',
    examples: [
      'Entity Org Chart',
      'Subsidiary Registry',
      'State/Foreign Qualification Filings',
      'Annual Entity Reports',
      'Subsidiary Operating Agreements',
    ],
  },
  {
    code: 40,
    domainCode: 0,
    name: 'Compliance Frameworks (General)',
    definition:
      'Establishes the enterprise-wide approach to regulatory and statutory compliance, defining shared frameworks, ownership, and reporting that apply across functions rather than to a single domain. Distinct from financial compliance (340), IT-GRC (690), enterprise risk (910), and regulatory engagement (930).',
    examples: [
      'Enterprise Compliance Program Charter',
      'Compliance Calendar',
      'Compliance Officer Job Description',
      'Cross-Functional Compliance Matrix',
      'Annual Compliance Attestation',
    ],
  },
  {
    code: 50,
    domainCode: 0,
    name: 'Ethics, Conduct and Integrity Standards',
    definition:
      'Defines the code of ethics, conduct expectations, conflict-of-interest rules, and whistleblower protections that govern individual and collective behavior in the organization.',
    examples: [
      'Code of Conduct',
      'Code of Ethics',
      'Conflict of Interest Policy',
      'Whistleblower Policy',
      'Anti-Harassment Policy',
    ],
  },
  {
    code: 60,
    domainCode: 0,
    name: 'Internal Control Frameworks and Governance Models',
    definition:
      'Specifies the internal control structures (segregation of duties, authorization matrices, delegation of authority) that ensure operational integrity and reduce the risk of error, fraud, or non-compliance across functions.',
    examples: [
      'Internal Control Framework (COSO-aligned)',
      'Authorization Matrix',
      'Segregation of Duties Matrix',
      'Delegation of Authority Policy',
      'Internal Control Self-Assessment Standard',
    ],
  },
  {
    code: 70,
    domainCode: 0,
    name: 'Insurance, Liability and Claims Management',
    definition:
      'Manages the insurance portfolio, liability exposures, and claims processes that transfer or retain risk on behalf of the organization, its assets, and its people.',
    examples: [
      'Insurance Portfolio Summary',
      'D&O Policy Reference',
      'Liability Coverage Schedule',
      'Claims Filing Procedure',
      'Certificate of Insurance Templates',
    ],
  },
  {
    code: 80,
    domainCode: 0,
    name: 'Records Management and Corporate Archives',
    definition:
      'Governs the lifecycle of corporate records (creation, retention, retrieval, archival, and disposition) to meet legal, regulatory, and historical preservation requirements.',
    examples: [
      'Records Retention Schedule',
      'Records Management Policy',
      'Archive Access Procedure',
      'Legal Hold Procedure',
      'Document Disposition Log',
    ],
  },
  {
    code: 90,
    domainCode: 0,
    name: 'Enterprise Policy Architecture and Standards',
    definition:
      'Defines how policies themselves are structured, named, authored, approved, and maintained. It is the meta-policy that governs the policy library and ensures consistency, discoverability, and quality across every functional policy.',
    examples: [
      'Policy on Policies',
      'Standard Policy Template',
      'Policy Lifecycle Procedure',
      'Policy Numbering Convention',
      'Policy Style Guide',
    ],
  },

  // 100 - Leadership, Management and Decision Systems
  {
    code: 100,
    domainCode: 100,
    name: 'Leadership Systems, Authority and Accountability Models',
    definition:
      'Defines how leadership roles, authority levels, and accountability chains are designed and assigned across the organization, including span-of-control and reporting relationships. It is also the general home for the Leadership, Management and Decision Systems domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Leadership Operating Model',
      'Span-of-Control Standards',
      'Authority Matrix',
      'Accountability Map',
      'Reporting Relationship Guidelines',
      'Leadership and Management Handbook',
    ],
  },
  {
    code: 110,
    domainCode: 100,
    name: 'Management Systems and Operating Cadence',
    definition:
      'Establishes the recurring management rhythms (staff meetings, business reviews, planning cycles) that keep the organization aligned and operating in sync.',
    examples: [
      'Weekly Business Review Template',
      'Monthly Operating Review Agenda',
      'QBR Process',
      'Operating Cadence Calendar',
      'Manager Operating System Guide',
    ],
  },
  {
    code: 120,
    domainCode: 100,
    name: 'Decision Frameworks, Delegation and Decision Rights',
    definition:
      'Specifies how decisions are made and at what level, including delegation matrices (RACI, DACI), escalation paths, and the formal allocation of decision rights.',
    examples: [
      'Decision Rights Matrix (DACI/RACI)',
      'Delegation of Authority Schedule',
      'Escalation Protocol',
      'Decision Log Template',
      'Authority Threshold Schedule',
    ],
  },
  {
    code: 130,
    domainCode: 100,
    name: 'Organizational Design and Structural Models',
    definition:
      "Covers the design of the organization's structure (hierarchical, matrix, networked, or hybrid) and how teams, functions, and units relate to one another.",
    examples: [
      'Organizational Chart',
      'Org Design Principles',
      'Matrix Organization Guide',
      'Pod Structure Reference',
      'Team Topology Reference',
    ],
  },
  {
    code: 140,
    domainCode: 100,
    name: 'Performance Management Systems',
    definition:
      'Defines how organizational and team performance is set, measured, and managed at the enterprise level, distinct from individual employee performance reviews in 240.',
    examples: [
      'OKR Framework',
      'Company Scorecard',
      'Business Unit Performance Dashboard',
      'Strategic KPI Definitions',
      'Quarterly Performance Review Template (org-level)',
    ],
  },
  {
    code: 150,
    domainCode: 100,
    name: 'Change Leadership and Transformation Management',
    definition:
      'Governs how major organizational change initiatives are led, sequenced, communicated, and sustained, including transformation programs and culture change efforts.',
    examples: [
      'Change Management Playbook',
      'Transformation Roadmap',
      'Stakeholder Impact Assessment',
      'Change Communications Plan',
      'Change Readiness Assessment',
    ],
  },
  {
    code: 160,
    domainCode: 100,
    name: 'Conflict Resolution and Escalation Systems',
    definition:
      'Defines the formal mechanisms for resolving disputes, escalating issues, and de-escalating conflict between teams, functions, or stakeholders.',
    examples: [
      'Conflict Resolution Procedure',
      'Cross-Functional Escalation Matrix',
      'Mediation Process Guide',
      'Dispute Resolution Protocol',
      'Issue Resolution Log',
    ],
  },
  {
    code: 170,
    domainCode: 100,
    name: 'Governance Rituals, Meetings and Forums',
    definition:
      'Specifies the standing governance forums (leadership offsites, governance councils, town halls, executive committees) through which formal organizational decisions are made and ratified. Distinct from the regular operating cadence in 110: 110 is the rhythm of recurring management meetings; 170 is the formal bodies where governance authority is exercised.',
    examples: [
      'Executive Committee Charter',
      'Leadership Offsite Agenda Template',
      'Governance Council Terms of Reference',
      'Town Hall Format Guide',
      'All-Hands Cadence Standard',
    ],
  },
  {
    code: 180,
    domainCode: 100,
    name: 'Succession Planning and Continuity of Leadership',
    definition:
      'Manages how leadership succession is planned, talent pipelines are built, and continuity is preserved through anticipated and unanticipated transitions.',
    examples: [
      'Succession Plan Template',
      'Talent Pipeline Map',
      'Leadership Continuity Plan',
      '9-Box Assessment',
      'Key Role Succession Matrix',
    ],
  },
  {
    code: 190,
    domainCode: 100,
    name: 'Leadership Development and Executive Enablement',
    definition:
      'Covers the systems for developing leaders at every level: executive coaching, leadership programs, and the enablement infrastructure that supports senior decision-makers.',
    examples: [
      'Leadership Development Program Curriculum',
      'Executive Coaching Guidelines',
      'High-Potential Program Charter',
      'Leadership Competency Model',
      'Executive Onboarding Plan',
    ],
  },

  // 200 - People, Talent and Culture Systems
  {
    code: 200,
    domainCode: 200,
    name: 'Workforce Strategy, Workforce Models and Headcount Planning',
    definition:
      'Defines the long-range workforce strategy (what skills, roles, and headcount the organization needs to deliver on its plans) and the operating model for workforce composition. It is also the general home for the People, Talent and Culture Systems domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Workforce Plan',
      'Headcount Plan',
      'Skills Inventory',
      'Strategic Workforce Planning Model',
      'Contingent Workforce Strategy',
      'People Policy Manual',
    ],
  },
  {
    code: 210,
    domainCode: 200,
    name: 'Recruitment and Talent Acquisition',
    definition:
      'Covers the end-to-end process of attracting, sourcing, evaluating, and hiring talent into the organization, including employer branding, sourcing channels, and selection methods.',
    examples: [
      'Recruitment Process SOP',
      'Employer Branding Guide',
      'Interview Scorecard',
      'Job Description Template',
      'Offer Letter Template',
    ],
  },
  {
    code: 220,
    domainCode: 200,
    name: 'Onboarding, Offboarding and Transitions',
    definition:
      'Manages employee transitions into the organization, between roles, and out of the organization, ensuring consistent experience, knowledge transfer, and compliance handling.',
    examples: [
      'New Hire Onboarding Checklist',
      '30/60/90-Day Plan Template',
      'Offboarding Procedure',
      'Internal Transfer Process',
      'Exit Interview Guide',
    ],
  },
  {
    code: 230,
    domainCode: 200,
    name: 'Compensation, Benefits and Total Rewards',
    definition:
      'Governs the design and administration of pay, bonuses, benefits, equity, and other rewards that make up the total compensation employees receive.',
    examples: [
      'Compensation Philosophy',
      'Salary Band Reference',
      'Benefits Summary',
      'Equity Award Policy',
      'Total Rewards Statement Template',
    ],
  },
  {
    code: 240,
    domainCode: 200,
    name: 'Performance Reviews, Coaching and Feedback Systems',
    definition:
      'Defines how individual employee performance is evaluated, discussed, and improved through formal reviews, ongoing coaching, and feedback mechanisms.',
    examples: [
      'Performance Review Template',
      'Coaching Conversation Guide',
      '360 Feedback Process',
      'Performance Improvement Plan (PIP) Template',
      'Continuous Feedback Norms',
    ],
  },
  {
    code: 250,
    domainCode: 200,
    name: 'Learning, Development and Capability Building',
    definition:
      'Covers the systems for developing employee skills and competencies: training programs, learning platforms, certifications, and capability-building initiatives.',
    examples: [
      'Learning Catalog',
      'Individual Development Plan Template',
      'Certification Reimbursement Policy',
      'Skills Framework',
      'Training Needs Assessment',
    ],
  },
  {
    code: 260,
    domainCode: 200,
    name: 'Employee Relations, Engagement and Wellbeing',
    definition:
      'Governs the day-to-day relationship between the organization and its employees, including engagement surveys, recognition programs, mental health support, and wellbeing initiatives.',
    examples: [
      'Engagement Survey Methodology',
      'Recognition Program Guidelines',
      'Employee Assistance Program (EAP) Overview',
      'Wellbeing Policy',
      'Pulse Survey Protocol',
    ],
  },
  {
    code: 270,
    domainCode: 200,
    name: 'Inclusion, Accessibility and Belonging',
    definition:
      'Defines the policies, programs, and practices that promote a diverse, equitable, accessible, and inclusive workplace where all employees can fully contribute.',
    examples: [
      'DEI Strategy',
      'Accessibility Standards (WCAG-aligned)',
      'Employee Resource Group (ERG) Guidelines',
      'Belonging Index Methodology',
      'Inclusive Hiring Practices',
    ],
  },
  {
    code: 280,
    domainCode: 200,
    name: 'Labor Relations and Employment Law',
    definition:
      'Manages compliance with employment law, labor regulations, union relationships, collective bargaining, and the broader legal framework governing the employment relationship.',
    examples: [
      'Collective Bargaining Agreement',
      'Union Relations SOP',
      'Employment Law Compliance Matrix',
      'Worker Classification Guide',
      'Wage & Hour Compliance Standard',
    ],
  },
  {
    code: 290,
    domainCode: 200,
    name: 'Workforce Analytics and People Insights',
    definition:
      'Provides the data, metrics, and analytical methods used to understand workforce trends, predict needs, and inform people decisions across the employee lifecycle.',
    examples: [
      'People Analytics Dashboard',
      'Attrition Analysis Methodology',
      'Headcount Reporting Standard',
      'Workforce Diversity Report',
      'Predictive Attrition Model',
    ],
  },

  // 300 - Finance, Accounting and Capital Strategy
  {
    code: 300,
    domainCode: 300,
    name: 'Financial Architecture, Controls and Core Finance Models',
    definition:
      'Defines the foundational design of the finance function: chart of accounts, financial systems architecture, control environment, and operating model for finance. It is also the general home for the Finance, Accounting and Capital Strategy domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Chart of Accounts',
      'Finance Operating Model',
      'Financial Systems Architecture',
      'Cost Center Structure',
      'Finance Function Charter',
      'Finance Policies and Procedures Manual',
    ],
  },
  {
    code: 310,
    domainCode: 300,
    name: 'Budgeting, Forecasting and Planning',
    definition:
      'Governs the cycles by which the organization plans its financial future: annual budgets, rolling forecasts, scenario plans, and capital allocation decisions.',
    examples: [
      'Annual Budget Template',
      'Rolling Forecast Methodology',
      'Capital Expenditure Request Form',
      'Scenario Planning Model',
      'Variance Analysis Standard',
    ],
  },
  {
    code: 320,
    domainCode: 300,
    name: 'Accounting, Close and Bookkeeping',
    definition:
      'Manages the recording of financial transactions, periodic close processes, journal entries, reconciliations, and the production of the general ledger.',
    examples: [
      'Month-End Close Checklist',
      'Journal Entry Procedure',
      'Reconciliation Standard',
      'Accounting Policy Manual',
      'General Ledger Maintenance SOP',
    ],
  },
  {
    code: 330,
    domainCode: 300,
    name: 'Payroll, Timekeeping and Pay Administration',
    definition:
      'Covers the operational systems that pay employees accurately and on time, including time capture, deductions, garnishments, and pay-cycle administration.',
    examples: [
      'Payroll Processing SOP',
      'Timekeeping Policy',
      'Garnishment Procedure',
      'Pay Cycle Calendar',
      'Payroll Tax Filing Procedure',
    ],
  },
  {
    code: 340,
    domainCode: 300,
    name: 'Taxation and Financial Compliance',
    definition:
      "Governs the organization's tax obligations (income, sales/VAT, payroll, property) and the broader financial regulatory compliance that affects accounting and reporting.",
    examples: [
      'Tax Compliance Calendar',
      'Sales Tax Procedure',
      'Income Tax Filing Standard',
      'Transfer Pricing Documentation',
      'R&D Tax Credit Workpaper',
    ],
  },
  {
    code: 350,
    domainCode: 300,
    name: 'Procurement Controls, Expenses and Spend Management',
    definition:
      'Defines how the organization controls spending: purchase orders, expense policies, vendor onboarding, T&E rules, and the broader procure-to-pay process. Distinct from operational vendor management in 570: 350 governs the spend control side; 570 governs post-contract execution and performance.',
    examples: [
      'Procurement Policy',
      'Travel & Expense (T&E) Policy',
      'Purchase Order Procedure',
      'Vendor Onboarding Checklist',
      'Spend Approval Matrix',
    ],
  },
  {
    code: 360,
    domainCode: 300,
    name: 'Grants, Donations and Restricted Funds Accounting',
    definition:
      'Manages the specialized accounting for grants received, donations, and restricted-use funds, including donor reporting, restriction tracking, and grant compliance.',
    examples: [
      'Grant Compliance Standard',
      'Restricted Fund Tracking Procedure',
      'Donor Reporting Template',
      'Grant Application Approval SOP',
      'Fund Restriction Inventory',
    ],
  },
  {
    code: 370,
    domainCode: 300,
    name: 'Capital Strategy, Lending, Debt and Treasury',
    definition:
      "Covers the organization's capital structure, debt and equity financing, cash management, banking relationships, and treasury operations.",
    examples: [
      'Treasury Policy',
      'Cash Management SOP',
      'Debt Covenant Tracker',
      'Banking Relationships Register',
      'Capital Structure Strategy',
    ],
  },
  {
    code: 380,
    domainCode: 300,
    name: 'Audits, Assurance and Financial Control Testing',
    definition:
      'Governs internal audit programs, external audit relationships, SOX or equivalent control testing, and the broader assurance activities that verify financial integrity.',
    examples: [
      'Internal Audit Plan',
      'SOX Control Testing Workpaper',
      'External Audit Coordination Plan',
      'Audit Findings Tracker',
      'Assurance Engagement Charter',
    ],
  },
  {
    code: 390,
    domainCode: 300,
    name: 'Financial Reporting, Metrics and Performance Insights',
    definition:
      'Defines how the organization produces and consumes financial reports: statutory filings, management reporting, dashboards, and the financial KPIs that drive decisions.',
    examples: [
      'Financial Statements (Quarterly/Annual)',
      'Management Reporting Package',
      'Finance KPI Dictionary',
      'Board Financial Dashboard',
      '10-K / 10-Q (where applicable)',
    ],
  },

  // 400 - Sales, Marketing and Growth Strategy
  {
    code: 400,
    domainCode: 400,
    name: 'Market Strategy, Growth Models and Go-to-Market Architecture',
    definition:
      'Defines the high-level approach to markets, customers, and growth: segmentation, positioning, target markets, and the overall go-to-market model. It is also the general home for the Sales, Marketing and Growth Strategy domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Go-to-Market Plan',
      'Market Segmentation Model',
      'Growth Strategy',
      'Target Market Definitions',
      'Ideal Customer Profile (ICP)',
      'Sales and Marketing Playbook',
    ],
  },
  {
    code: 410,
    domainCode: 400,
    name: 'Brand Strategy, Identity and Brand Governance',
    definition:
      "Governs the organization's brand: visual identity, voice, messaging architecture, brand standards, and how the brand is consistently expressed and protected.",
    examples: [
      'Brand Style Guide',
      'Brand Voice Standards',
      'Logo Usage Guidelines',
      'Brand Architecture Document',
      'Trademark Usage Standards',
    ],
  },
  {
    code: 420,
    domainCode: 400,
    name: 'Demand Generation, Campaigns and Outreach',
    definition:
      'Covers the marketing programs that generate awareness, interest, and qualified demand: campaigns, content marketing, events, advertising, and outbound outreach.',
    examples: [
      'Campaign Plan Template',
      'Content Calendar',
      'Lead Nurture Workflow',
      'Event Marketing Playbook',
      'Outbound Outreach Cadence',
    ],
  },
  {
    code: 430,
    domainCode: 400,
    name: 'Sales Operations, Enablement and Pipeline Systems',
    definition:
      'Manages the systems that run the sales function: CRM, pipeline management, sales enablement content, sales process design, and operational support for sellers.',
    examples: [
      'Sales Playbook',
      'CRM Hygiene Standards',
      'Sales Process Documentation',
      'Sales Enablement Library',
      'Pipeline Review Standard',
    ],
  },
  {
    code: 440,
    domainCode: 400,
    name: 'Pricing, Packaging and Monetization Models',
    definition:
      'Defines how offerings are priced and packaged for sale, including pricing strategy, discounting rules, monetization models (subscription, transactional, freemium), and revenue mechanics.',
    examples: [
      'Pricing Policy',
      'Discount Approval Matrix',
      'Pricing Tiers Reference',
      'Packaging Strategy Document',
      'Monetization Model Whitepaper',
    ],
  },
  {
    code: 450,
    domainCode: 400,
    name: 'Partnerships, Alliances and Channel Strategy',
    definition:
      "Governs the organization's external partner ecosystem: strategic alliances, referral partners, resellers, and distribution channels that extend reach beyond direct sales. Distinct from M&A/structural partnerships in 970: 450 is operational, go-to-market partnerships; 970 is structural transactions (joint ventures, acquisitions, divestitures).",
    examples: [
      'Partner Program Tier Structure',
      'Reseller Agreement Template',
      'Channel Strategy',
      'Strategic Alliance Charter (operational)',
      'Referral Program Guidelines',
    ],
  },
  {
    code: 460,
    domainCode: 400,
    name: 'Acquisition Systems (Lead-to-Customer / Enrollment-to-Intake)',
    definition:
      'Covers the operational systems that convert prospects into customers (or members, students, patients, etc.), spanning lead capture, qualification, enrollment, and intake.',
    examples: [
      'Lead Routing SOP',
      'Enrollment Workflow',
      'Intake Procedure',
      'Lead Qualification Criteria (MQL/SQL)',
      'Customer Acquisition Funnel Definition',
    ],
  },
  {
    code: 470,
    domainCode: 400,
    name: 'Market Research, Intelligence and Competitive Insights',
    definition:
      'Provides the research, market data, customer insights, and competitive intelligence that inform strategy, positioning, and tactical marketing decisions.',
    examples: [
      'Market Research Report',
      'Competitive Battle Cards',
      'Voice-of-Market Synthesis',
      'Industry Trend Reports',
      'Win/Loss Analysis',
    ],
  },
  {
    code: 480,
    domainCode: 400,
    name: 'Communications, PR and External Messaging',
    definition:
      "Manages the organization's external voice through public relations, media relations, executive communications, corporate communications, and crisis messaging. Distinct from 960 (crisis management as an institutional response) and 880 (post-incident reputation/service recovery).",
    examples: [
      'Press Release Template',
      'Media Pitch Guide',
      'Spokesperson Standards',
      'Editorial Calendar',
      'PR Crisis Communications Protocol',
    ],
  },
  {
    code: 490,
    domainCode: 400,
    name: 'Growth Analytics, Attribution and Optimization',
    definition:
      'Provides the analytics, attribution models, and optimization systems that measure marketing and sales performance and inform investment decisions across the funnel.',
    examples: [
      'Marketing Attribution Model',
      'Growth Dashboard',
      'A/B Testing Standard',
      'Conversion Funnel Analytics',
      'Customer Acquisition Cost (CAC) Methodology',
    ],
  },

  // 500 - Operational Design, Execution and Service Architecture
  {
    code: 500,
    domainCode: 500,
    name: 'Core Operational Architecture and Operating Models',
    definition:
      'Defines the high-level design of how the organization operates: its operating model, end-to-end value streams, and the architecture that underlies day-to-day execution. It is also the general home for the Operational Design, Execution and Service Architecture domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Enterprise Operating Model',
      'Value Stream Map',
      'Operations Strategy',
      'Core Process Inventory',
      'Operating Model Design Principles',
      'Operations Manual',
    ],
  },
  {
    code: 510,
    domainCode: 500,
    name: 'Service Delivery Models and Service Operations Design',
    definition:
      'Covers how services are designed and delivered to internal and external recipients, including service blueprints, delivery models, and the operational structures behind them.',
    examples: [
      'Service Blueprint',
      'Service Delivery Model',
      'Service Catalog',
      'Service Level Agreement (SLA) Template',
      'Service Operations Playbook',
    ],
  },
  {
    code: 520,
    domainCode: 500,
    name: 'Process Design, Workflow Standards and Execution Frameworks',
    definition:
      'Governs the design and standardization of business processes, workflows, and execution frameworks (SOPs, runbooks, playbooks) that ensure consistent operation.',
    examples: [
      'SOP Template',
      'Process Map Standard',
      'Runbook Format',
      'Playbook Format',
      'Workflow Documentation Standard',
    ],
  },
  {
    code: 530,
    domainCode: 500,
    name: 'Quality Assurance, Standards and Continuous Improvement',
    definition:
      'Defines the quality management systems, standards (ISO, Six Sigma, etc.), and continuous-improvement disciplines that maintain and raise operational performance.',
    examples: [
      'Quality Management System (QMS)',
      'Six Sigma Project Charter Template',
      'ISO 9001 Process Documentation',
      'Continuous Improvement Submission Form',
      'Quality Audit Procedure',
    ],
  },
  {
    code: 540,
    domainCode: 500,
    name: 'Capacity Planning, Scheduling and Workload Management',
    definition:
      'Manages how operational capacity, schedules, and workloads are planned and balanced to meet demand without overburden or idle time.',
    examples: [
      'Capacity Planning Model',
      'Workforce Schedule',
      'Workload Distribution Standard',
      'Demand Forecasting Methodology',
      'Resource Allocation Standard',
    ],
  },
  {
    code: 550,
    domainCode: 500,
    name: 'Facilities, Physical Operations and Site Management',
    definition:
      'Covers physical workplace operations (offices, warehouses, plants, retail sites), including facilities management, real estate, safety, and on-site services.',
    examples: [
      'Facilities Management SOP',
      'Site Safety Plan',
      'Real Estate Portfolio Inventory',
      'Office Space Standards',
      'Workplace Services Catalog',
    ],
  },
  {
    code: 560,
    domainCode: 500,
    name: 'Supply Chain, Fulfillment and Logistics',
    definition:
      'Governs the movement of physical and digital goods (sourcing, inventory, warehousing, fulfillment, and logistics) across the supply chain end-to-end.',
    examples: [
      'Supply Chain Strategy',
      'Inventory Management Policy',
      'Fulfillment SOP',
      'Logistics Provider Agreements',
      'Procurement Forecasting Standard',
    ],
  },
  {
    code: 570,
    domainCode: 500,
    name: 'Vendor Operations and Contract Execution',
    definition:
      'Manages the operational side of vendor relationships: contract performance, SLAs, vendor risk, and the day-to-day execution of third-party services. Distinct from procurement governance in 350.',
    examples: [
      'Vendor Performance Scorecard',
      'SLA Tracking Standard',
      'Vendor Risk Assessment',
      'Contract Lifecycle Management Standard',
      'Vendor Issue Escalation Procedure',
    ],
  },
  {
    code: 580,
    domainCode: 500,
    name: 'Business Continuity, Resilience and Disaster Recovery',
    definition:
      'Defines the systems that keep the organization running through disruption: business continuity plans, disaster recovery, resilience design, and incident preparedness. Distinct from crisis management in 960: 580 is operational continuity of business processes and systems; 960 is the executive/institutional response to crisis-level events.',
    examples: [
      'Business Continuity Plan (BCP)',
      'Disaster Recovery Plan (DR)',
      'Business Impact Analysis (BIA)',
      'Operational Resilience Framework',
      'BCP Test Procedure',
    ],
  },
  {
    code: 590,
    domainCode: 500,
    name: 'Operational Analytics, Productivity and Performance',
    definition:
      'Provides the operational metrics, dashboards, and analytics that measure throughput, productivity, and process performance to drive operational decisions.',
    examples: [
      'Ops Dashboard',
      'Productivity Metrics Definitions',
      'Process Performance Reports',
      'Operational KPI Library',
      'Throughput Analysis Standard',
    ],
  },

  // 600 - Technology, Data and Automation
  {
    code: 600,
    domainCode: 600,
    name: 'Technology Strategy, Architecture and Core Platform Models',
    definition:
      'Defines the enterprise technology strategy, target architecture, technology principles, and the core platform models that underpin all digital capabilities. It is also the general home for the Technology, Data and Automation domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Enterprise Architecture (EA) Standard',
      'Technology Strategy',
      'Technology Principles',
      'Target Architecture Document',
      'IT Operating Model',
      'IT Policies and Procedures Manual',
    ],
  },
  {
    code: 610,
    domainCode: 600,
    name: 'Infrastructure, Networks and Endpoints',
    definition:
      "Covers compute, storage, networking, and endpoint device infrastructure, both on-premises and cloud, that hosts and connects the organization's systems.",
    examples: [
      'Network Architecture Diagram',
      'Cloud Infrastructure Standard',
      'Endpoint Configuration Baseline',
      'Server Provisioning SOP',
      'Network Security Zone Map',
    ],
  },
  {
    code: 620,
    domainCode: 600,
    name: 'Application Portfolio and SaaS Stack',
    definition:
      'Manages the inventory and lifecycle of applications and SaaS subscriptions, including application portfolio management, rationalization, and stack governance.',
    examples: [
      'Application Portfolio Inventory',
      'SaaS Subscription Register',
      'Application Rationalization Plan',
      'Application Lifecycle Standard',
      'Software Selection Criteria',
    ],
  },
  {
    code: 630,
    domainCode: 600,
    name: 'Cybersecurity and Information Security',
    definition:
      "Governs the organization's defense against cyber threats: security architecture, threat detection, incident response, vulnerability management, and security operations.",
    examples: [
      'Information Security Policy',
      'Incident Response Plan',
      'Vulnerability Management Standard',
      'Threat Detection Playbook',
      'Security Awareness Training Standard',
    ],
  },
  {
    code: 640,
    domainCode: 600,
    name: 'Data Architecture, Databases and Information Models',
    definition:
      'Defines the data architecture, database design, master data management, and information models that ensure data is structured, governed, and trustworthy.',
    examples: [
      'Data Architecture Standard',
      'Master Data Management (MDM) Policy',
      'Data Model Documentation',
      'Data Dictionary',
      'Database Standards',
    ],
  },
  {
    code: 650,
    domainCode: 600,
    name: 'Business Intelligence, Reporting and Analytics Enablement',
    definition:
      'Provides the BI platforms, reporting infrastructure, and analytics enablement that put data into the hands of decision-makers across the organization.',
    examples: [
      'BI Platform Standard',
      'Self-Service Analytics Standard',
      'Reporting Catalog',
      'Dashboard Design Guidelines',
      'Analytics Enablement Curriculum',
    ],
  },
  {
    code: 660,
    domainCode: 600,
    name: 'Automation, RPA and AI Systems',
    definition:
      'Covers automation programs, such as workflow automation, robotic process automation (RPA), machine learning, and generative AI systems, that augment or replace manual work.',
    examples: [
      'Automation Strategy',
      'RPA Bot Inventory',
      'AI Use Case Register',
      'AI Governance Policy',
      'ML Model Approval Standard',
    ],
  },
  {
    code: 670,
    domainCode: 600,
    name: 'Systems Integration, APIs and Interoperability',
    definition:
      'Manages how systems exchange data and trigger actions: APIs, integration platforms (iPaaS), event buses, and the interoperability standards that connect the technology stack.',
    examples: [
      'API Standards',
      'Integration Architecture',
      'iPaaS Standard',
      'API Catalog',
      'Integration Pattern Library',
    ],
  },
  {
    code: 680,
    domainCode: 600,
    name: 'Identity, Access, Privileged Controls and Device Management',
    definition:
      "Governs digital identity, authentication, authorization, privileged access management, and the management of devices accessing the organization's systems.",
    examples: [
      'Identity & Access Management (IAM) Policy',
      'Privileged Access Standard',
      'Device Management Policy (MDM)',
      'Access Review Procedure',
      'Authentication Standards',
    ],
  },
  {
    code: 690,
    domainCode: 600,
    name: 'IT Governance, Risk and Compliance (IT-GRC)',
    definition:
      'Defines the governance, risk, and compliance frameworks specific to technology: IT controls, technology risk management, and compliance with IT-related regulations.',
    examples: [
      'IT Governance Framework',
      'Technology Risk Register',
      'IT Compliance Calendar',
      'SOX IT Controls Documentation',
      'IT Audit Plan',
    ],
  },

  // 700 - Product, Program and Service Offerings
  {
    code: 700,
    domainCode: 700,
    name: 'Offering Strategy, Value Design, and Portfolio Intent',
    definition:
      'Defines the strategic intent behind what the organization offers: value propositions, target outcomes, and the overall direction of the offering portfolio. It is also the general home for the Product, Program and Service Offerings domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Offering Strategy',
      'Value Proposition Canvas',
      'Portfolio Strategy',
      'Customer Value Map',
      'Strategic Bets Document',
      'Product and Program Handbook',
    ],
  },
  {
    code: 710,
    domainCode: 700,
    name: 'Offering (Product, Program, or Service) Design and Development',
    definition:
      'Covers the end-to-end design and build of a specific offering (concept definition, scope, requirements, build, and launch), bringing research insights and validated prototypes into a deliverable form. Distinct from 720 (upstream research) and 730 (pre-commitment experimentation).',
    examples: [
      'Product Requirements Document (PRD)',
      'Program Design Document',
      'Service Design Specification',
      'Launch Plan',
      'Offering Development Lifecycle Standard',
    ],
  },
  {
    code: 720,
    domainCode: 700,
    name: 'Research, Evaluation, and Development',
    definition:
      'Manages the structured research, user studies, market validation, and applied research activities that inform offering decisions and uncover new opportunities, whether or not they tie to a specific in-flight offering.',
    examples: [
      'User Research Report Template',
      'Market Validation Study',
      'Feasibility Assessment',
      'Discovery Research Plan',
      'R&D Project Charter',
    ],
  },
  {
    code: 730,
    domainCode: 700,
    name: 'Prototyping, Pilots, and MVPs',
    definition:
      'Governs the rapid-experimentation phase of offering development: prototypes, minimum viable products, and pilot programs that test concepts before full investment.',
    examples: [
      'Prototype Specification',
      'Pilot Program Charter',
      'MVP Definition Standard',
      'Pilot Evaluation Criteria',
      'Concept Test Plan',
    ],
  },
  {
    code: 740,
    domainCode: 700,
    name: 'Offering Lifecycle Management',
    definition:
      'Manages each offering through its lifecycle stages (launch, growth, maturity, sunset), including roadmap planning, deprecation, and end-of-life decisions.',
    examples: [
      'Offering Lifecycle Stages Reference',
      'Sunset/EOL Procedure',
      'Offering Roadmap Template',
      'Deprecation Communication Plan',
      'Lifecycle Stage Gate Criteria',
    ],
  },
  {
    code: 750,
    domainCode: 700,
    name: 'Portfolio Management and Prioritization',
    definition:
      'Defines how the full portfolio of offerings is balanced, prioritized, and resourced, including portfolio reviews, investment trade-offs, and rationalization.',
    examples: [
      'Portfolio Review Standard',
      'Investment Prioritization Framework',
      'Portfolio Health Dashboard',
      'Rationalization Methodology',
      'Portfolio Trade-Off Matrix',
    ],
  },
  {
    code: 760,
    domainCode: 700,
    name: 'Intellectual Property, Licensing, and Patents',
    definition:
      "Governs the organization's intellectual property assets (patents, trademarks, copyrights, trade secrets) and licensing arrangements with internal and external parties.",
    examples: [
      'IP Policy',
      'Patent Filing Procedure',
      'Trademark Register',
      'Licensing Agreement Template',
      'Trade Secret Protection Standard',
    ],
  },
  {
    code: 770,
    domainCode: 700,
    name: 'Innovation Labs, Experimentation, and New Ventures',
    definition:
      'Covers structured innovation activities (innovation labs, internal incubators, experimental ventures) that operate outside the core portfolio to explore new horizons.',
    examples: [
      'Innovation Lab Charter',
      'Internal Incubator Program Guide',
      'New Venture Funding Standard',
      'Innovation Pipeline Methodology',
      'Innovation Lab Operating Manual',
    ],
  },
  {
    code: 780,
    domainCode: 700,
    name: 'Continuous Innovation Systems and Product Operations',
    definition:
      'Defines the operational systems that sustain innovation in core offerings: product operations, feedback loops, release cadence, and continuous discovery.',
    examples: [
      'Product Operations Manual',
      'Continuous Discovery Standard',
      'Release Cadence Standard',
      'Feedback Loop Methodology',
      'Product Ops Metrics Library',
    ],
  },
  {
    code: 790,
    domainCode: 700,
    name: 'Offering Analytics and Outcome Measurement',
    definition:
      'Provides the metrics and analytics that measure offering performance and customer/recipient outcomes, informing ongoing decisions about each offering.',
    examples: [
      'Offering Performance Dashboard',
      'Customer Outcome Metrics',
      'Adoption/Usage Reports',
      'Offering KPI Library',
      'Outcome Measurement Methodology',
    ],
  },

  // 800 - Customer, Client and Stakeholder Experience
  {
    code: 800,
    domainCode: 800,
    name: 'Experience Strategy and Engagement Models',
    definition:
      'Defines the overall experience strategy (what the relationship with customers, clients, or stakeholders should feel like) and the engagement models that deliver it. It is also the general home for the Customer, Client and Stakeholder Experience domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Experience Strategy',
      'Customer Journey Map',
      'Engagement Model Reference',
      'Service Tier Definitions',
      'Stakeholder Engagement Framework',
      'Customer Experience Playbook',
    ],
  },
  {
    code: 810,
    domainCode: 800,
    name: 'Onboarding, Adoption, and Enablement',
    definition:
      'Covers how new customers, clients, or stakeholders are brought onto an offering, supported through initial adoption, and enabled to derive value. Distinct from employee onboarding in 220.',
    examples: [
      'Customer Onboarding Playbook',
      'Adoption Roadmap',
      'Customer Enablement Curriculum',
      'Welcome Sequence Standard',
      'Time-to-Value Measurement Standard',
    ],
  },
  {
    code: 820,
    domainCode: 800,
    name: 'Support Services, Case Management, and Help Desks',
    definition:
      'Manages reactive support operations (help desks, case management, ticketing, troubleshooting) that resolve issues experienced by customers and stakeholders.',
    examples: [
      'Support Tier Definitions',
      'Case Management SOP',
      'Help Desk Operating Procedures',
      'Support SLA Standard',
      'Knowledge Base Article Format',
    ],
  },
  {
    code: 830,
    domainCode: 800,
    name: 'Retention, Loyalty, and Renewal Systems',
    definition:
      'Defines the systems that retain customers and stakeholders over time: loyalty programs, renewal processes, churn mitigation, and lifecycle marketing.',
    examples: [
      'Retention Strategy',
      'Renewal Process SOP',
      'Loyalty Program Charter',
      'Churn Mitigation Playbook',
      'Re-engagement Campaign Standard',
    ],
  },
  {
    code: 840,
    domainCode: 800,
    name: 'Success Management and Relationship Programs',
    definition:
      'Covers proactive customer success and account management: the dedicated programs that drive value realization and deepen relationships beyond transactions.',
    examples: [
      'Customer Success Playbook',
      'Account Plan Template',
      'Customer Health Scoring Methodology',
      'Success Plan Template',
      'Customer QBR Format',
    ],
  },
  {
    code: 850,
    domainCode: 800,
    name: 'Feedback Systems, Surveys, and Voice of Stakeholder',
    definition:
      'Provides the structured listening systems (surveys, voice-of-customer programs, sentiment analysis) that capture and route stakeholder feedback into improvement loops.',
    examples: [
      'NPS Survey Standard',
      'Voice-of-Customer Program Charter',
      'CSAT Methodology',
      'Feedback Triage SOP',
      'Sentiment Analysis Standard',
    ],
  },
  {
    code: 860,
    domainCode: 800,
    name: 'Complaints, Appeals, and Escalations',
    definition:
      'Manages the formal handling of complaints, appeals, and escalated cases, including intake, investigation, resolution, and lessons learned.',
    examples: [
      'Complaint Intake SOP',
      'Appeals Procedure',
      'Escalation Triage Standard',
      'Resolution Documentation Standard',
      'Complaints Trend Analysis',
    ],
  },
  {
    code: 870,
    domainCode: 800,
    name: 'Community Building and Engagement Programs',
    definition:
      'Covers the programs that cultivate community among customers and stakeholders: user groups, forums, events, ambassador programs, and community management.',
    examples: [
      'Community Strategy',
      'User Group Operating Manual',
      'Forum Moderation Standards',
      'Ambassador Program Charter',
      'Community Event Playbook',
    ],
  },
  {
    code: 880,
    domainCode: 800,
    name: 'Reputation, Trust, and Service Recovery',
    definition:
      'Defines how the organization manages its reputation with stakeholders, recovers trust after service failures, and responds to public-facing issues that affect perception.',
    examples: [
      'Reputation Management Standard',
      'Service Recovery Playbook',
      'Trust Restoration Protocol',
      'Public Incident Response Plan',
      'Brand Trust Measurement',
    ],
  },
  {
    code: 890,
    domainCode: 800,
    name: 'Experience Analytics and Service Insights',
    definition:
      'Provides the analytics that measure stakeholder experience (NPS, CSAT, journey analytics, service-level performance) and convert insights into action.',
    examples: [
      'NPS Dashboard',
      'CSAT Reporting Standard',
      'Journey Analytics Methodology',
      'Service Level Performance Reports',
      'Experience Metrics Library',
    ],
  },

  // 900 - Enterprise Strategy, Risk and External Affairs
  {
    code: 900,
    domainCode: 900,
    name: 'Enterprise Strategy, Institutional Positioning and Long-Range Planning',
    definition:
      'Defines the long-range enterprise strategy: multi-year direction, institutional positioning, and the planning frameworks that align the organization across time horizons. It is also the general home for the Enterprise Strategy, Risk and External Affairs domain: knowledge that spans several of its sub-domains with none leading.',
    examples: [
      'Enterprise Strategic Plan',
      'Long-Range Plan',
      'Strategic Pillars Document',
      'Institutional Positioning Statement',
      '3-5 Year Planning Framework',
      'Strategy and Risk Handbook',
    ],
  },
  {
    code: 910,
    domainCode: 900,
    name: 'Enterprise Risk Management (ERM)',
    definition:
      "Governs the organization's enterprise-wide approach to risk: risk identification, assessment, appetite, mitigation, and reporting at the enterprise level.",
    examples: [
      'Enterprise Risk Register',
      'Risk Appetite Statement',
      'ERM Framework',
      'Risk Heat Map',
      'Risk Mitigation Plan Template',
    ],
  },
  {
    code: 920,
    domainCode: 900,
    name: 'Legal Affairs, Litigation and Dispute Management',
    definition:
      'Manages the broader legal affairs of the organization, including litigation, disputes, contract law, regulatory legal matters, and outside counsel relationships.',
    examples: [
      'Legal Matter Intake SOP',
      'Litigation Hold Procedure',
      'Outside Counsel Management Policy',
      'Contract Negotiation Standards',
      'Dispute Resolution Procedure',
    ],
  },
  {
    code: 930,
    domainCode: 900,
    name: 'Regulatory Affairs and Government Relations',
    definition:
      'Covers engagement with regulators and government bodies: regulatory submissions, lobbying activity coordination, government relations, and ongoing compliance dialogue.',
    examples: [
      'Regulatory Submission Procedure',
      'Government Relations Strategy',
      'Lobbying Activity Disclosure',
      'Regulator Engagement Protocol',
      'Regulatory Change Monitoring',
    ],
  },
  {
    code: 940,
    domainCode: 900,
    name: 'Public Policy, Advocacy and External Influence',
    definition:
      "Defines the organization's stance on public policy issues and the advocacy programs that influence policy, public opinion, and industry direction.",
    examples: [
      'Public Policy Position Paper',
      'Advocacy Campaign Plan',
      'Trade Association Engagement Standard',
      'Industry Coalition Strategy',
      'Policy Influence Roadmap',
    ],
  },
  {
    code: 950,
    domainCode: 900,
    name: 'ESG, Sustainability and Social Impact',
    definition:
      'Governs environmental, social, and governance commitments: sustainability programs, climate strategy, social impact initiatives, and ESG reporting.',
    examples: [
      'ESG Report',
      'Sustainability Strategy',
      'Climate Risk Disclosure',
      'Social Impact Methodology',
      'Materiality Assessment',
    ],
  },
  {
    code: 960,
    domainCode: 900,
    name: 'Crisis Management and Incident Response',
    definition:
      'Manages how the organization prepares for and responds to crises: crisis communications, executive incident response, and post-incident review at the institutional level.',
    examples: [
      'Crisis Management Plan',
      'Crisis Communications Playbook',
      'Executive Incident Response Protocol',
      'Post-Crisis Review Standard',
      'Crisis Team Charter',
    ],
  },
  {
    code: 970,
    domainCode: 900,
    name: 'Mergers, Acquisitions, Partnerships and Structural Change',
    definition:
      'Covers structural change activities (M&A, joint ventures, divestitures, major partnerships) and the integration or separation work that follows.',
    examples: [
      'M&A Playbook',
      'Due Diligence Checklist',
      'Integration Plan Template',
      'Divestiture Procedure',
      'Structural Partnership Term Sheet',
    ],
  },
  {
    code: 980,
    domainCode: 900,
    name: 'Global Operations, Jurisdictions and Expansion',
    definition:
      'Defines how the organization operates across geographic jurisdictions: international expansion, local operating models, cross-border governance, and global standardization.',
    examples: [
      'International Expansion Playbook',
      'Country Operating Model',
      'Cross-Border Governance Standard',
      'Global Standardization Framework',
      'Jurisdiction Risk Register',
    ],
  },
  {
    code: 990,
    domainCode: 900,
    name: 'Strategic Intelligence, Futures and Scenario Planning',
    definition:
      'Provides forward-looking intelligence: strategic foresight, scenario planning, futures research, and the trend monitoring that informs long-range strategy.',
    examples: [
      'Strategic Foresight Report',
      'Scenario Planning Methodology',
      'Futures Research Standard',
      'Trend Monitoring Brief',
      'Horizon Scanning Standard',
    ],
  },
] as const satisfies readonly UBKDSSubdomain[];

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
