# UBKDS npm Package: Project Brief

**Document Purpose:** This is a handoff document for Claude Code. It captures the full context, architectural decisions, and implementation plan for building the `ubkds` npm package from conversations between Kevin (UBKDS creator and steward) and Claude. Claude Code should treat this as the authoritative project brief.

**Date:** May 13, 2026
**UBKDS Standard Version:** v1.1 (Active)
**Canonical Source:** https://www.ubkds.org

---

## 1. What We're Building

An npm package called `ubkds` that publishes the entire UBKDS canonical registry as installable, importable TypeScript/JavaScript code. This is the foundational dependency that any developer building a UBKDS-compliant application will install.

Think of it like how `zod` provides schema validation, or how `iso-3166-1` provides country codes, except this provides the universal classification system for business knowledge.

### What the Package Is

- The canonical UBKDS taxonomy as structured, typed data
- Validation functions for every part of the standard
- A lifecycle state machine with transition rules
- A RID (Relational Identifier) generation and validation engine
- TypeScript types and interfaces for the entire standard
- Zero dependencies, pure TypeScript, system-agnostic

### What the Package Is NOT

- Not an application, UI, or database
- Not tied to any platform (not Microsoft, not Google, not anything)
- Not a content library or template collection
- Not an opinionated framework; it's a standard expressed as code

---

## 2. Why This Package Exists

UBKDS (Universal Business Knowledge Design System) is a public standard for organizing business knowledge. It separates three independent concerns:

1. **Domain (Meaning):** What it is and what it's for. The sub-domain says what the knowledge is about (10 primary domains, 100 sub-domains); the function says what it's for (10 functional subcodes)
2. **Sensitivity (Access):** Who can access it: 6 canonical labels across 3 tiers
3. **Lifecycle (Change):** What stage it's in: 5 states governing mutability and versioning, including Retired

The package exists so that developers building knowledge management tools, internal apps, or platforms don't hand-build lookup tables from the website. They install the official package, get type-safe access to the full canonical registry, and can validate UBKDS references programmatically.

When the UBKDS standard versions up (e.g., v1.1 → v1.2), the package versions up, and every app depending on it inherits the changes through a normal dependency update.

---

## 3. The UBKDS Standard: Full Reference

Everything below comes directly from https://www.ubkds.org and is canonical.

### 3.1 Classification Layer (Layer 1)

The classification layer has **four components** that together form a UBKDS reference:

```
[Domain][SubDomain].[FunctionalSubcode].[RID]
```

Example: `520.2.0A01` means:
- `520` = Sub-domain "Process Design, Workflow Standards and Execution Frameworks" (under domain 500)
- `.2` = Functional subcode "Procedures and SOPs"
- `.0A01` = Relational Identifier (RID), which links this artifact to a named, taxonomy-wide knowledge set (see 3.1.4; named RIDs are global, not per-sub-domain)

#### 3.1.1 Primary Domains (10)

| Code | Domain | Definition |
|------|--------|------------|
| 000 | Core Business Foundations and Governance | Governs the organization's identity, legitimacy, authority, and enterprise-wide rules that enable it to exist, operate, and be trusted. |
| 100 | Leadership, Management and Decision Systems | Defines how authority is exercised, decisions are made, accountability is enforced, and leadership operates within the organization. |
| 200 | People, Talent and Culture Systems | Covers how the organization attracts, supports, develops, engages, and retains its workforce across the full employment lifecycle. |
| 300 | Finance, Accounting and Capital Strategy | Governs how financial resources are planned, controlled, reported, and stewarded to ensure sustainability, accountability, and compliance. |
| 400 | Sales, Marketing and Growth Strategy | Defines how the organization positions itself in the market, communicates value, attracts participants or customers, and drives growth. |
| 500 | Operational Design, Execution and Service Architecture | Defines how work is structured, services are delivered, processes are designed, and operations scale reliably and consistently. |
| 600 | Technology, Data and Automation | Covers how digital systems, data, automation, and technical controls enable, protect, and extend the organization's capabilities. |
| 700 | Product, Program and Service Offerings | Governs what the organization offers to the world, including how offerings are designed, evolved, evaluated, and managed over time. |
| 800 | Customer, Client and Stakeholder Experience | Defines how external stakeholders interact with, experience, and perceive the organization and its offerings across their full journey. |
| 900 | Enterprise Strategy, Risk and External Affairs | Governs how the organization positions itself institutionally over long time horizons in response to external forces, risk, and opportunity. |

#### 3.1.2 Sub-Domains (100 total, 10 per primary domain)

**000 Core Business Foundations and Governance**
- 000 Organizational Identity, Chartering and Authority
- 010 Mission, Vision and Values
- 020 Corporate Governance and Board Operations
- 030 Legal Structure and Entity Management
- 040 Compliance Frameworks (General)
- 050 Ethics, Conduct and Integrity Standards
- 060 Internal Control Frameworks and Governance Models
- 070 Insurance, Liability and Claims Management
- 080 Records Management and Corporate Archives
- 090 Enterprise Policy Architecture and Standards

**100 Leadership, Management and Decision Systems**
- 100 Leadership Systems, Authority and Accountability Models
- 110 Management Systems and Operating Cadence
- 120 Decision Frameworks, Delegation and Decision Rights
- 130 Organizational Design and Structural Models
- 140 Performance Management Systems
- 150 Change Leadership and Transformation Management
- 160 Conflict Resolution and Escalation Systems
- 170 Governance Rituals, Meetings and Forums
- 180 Succession Planning and Continuity of Leadership
- 190 Leadership Development and Executive Enablement

**200 People, Talent and Culture Systems**
- 200 Workforce Strategy, Workforce Models and Headcount Planning
- 210 Recruitment and Talent Acquisition
- 220 Onboarding, Offboarding and Transitions
- 230 Compensation, Benefits and Total Rewards
- 240 Performance Reviews, Coaching and Feedback Systems
- 250 Learning, Development and Capability Building
- 260 Employee Relations, Engagement and Wellbeing
- 270 Inclusion, Accessibility and Belonging
- 280 Labor Relations and Employment Law
- 290 Workforce Analytics and People Insights

**300 Finance, Accounting and Capital Strategy**
- 300 Financial Architecture, Controls and Core Finance Models
- 310 Budgeting, Forecasting and Planning
- 320 Accounting, Close and Bookkeeping
- 330 Payroll, Timekeeping and Pay Administration
- 340 Taxation and Financial Compliance
- 350 Procurement Controls, Expenses and Spend Management
- 360 Grants, Donations and Restricted Funds Accounting
- 370 Capital Strategy, Lending, Debt and Treasury
- 380 Audits, Assurance and Financial Control Testing
- 390 Financial Reporting, Metrics and Performance Insights

**400 Sales, Marketing and Growth Strategy**
- 400 Market Strategy, Growth Models and Go-to-Market Architecture
- 410 Brand Strategy, Identity and Brand Governance
- 420 Demand Generation, Campaigns and Outreach
- 430 Sales Operations, Enablement and Pipeline Systems
- 440 Pricing, Packaging and Monetization Models
- 450 Partnerships, Alliances and Channel Strategy
- 460 Acquisition Systems (Lead-to-Customer / Enrollment-to-Intake)
- 470 Market Research, Intelligence and Competitive Insights
- 480 Communications, PR and External Messaging
- 490 Growth Analytics, Attribution and Optimization

**500 Operational Design, Execution and Service Architecture**
- 500 Core Operational Architecture and Operating Models
- 510 Service Delivery Models and Service Operations Design
- 520 Process Design, Workflow Standards and Execution Frameworks
- 530 Quality Assurance, Standards and Continuous Improvement
- 540 Capacity Planning, Scheduling and Workload Management
- 550 Facilities, Physical Operations and Site Management
- 560 Supply Chain, Fulfillment and Logistics
- 570 Vendor Operations and Contract Execution
- 580 Business Continuity, Resilience and Disaster Recovery
- 590 Operational Analytics, Productivity and Performance

**600 Technology, Data and Automation**
- 600 Technology Strategy, Architecture and Core Platform Models
- 610 Infrastructure, Networks and Endpoints
- 620 Application Portfolio and SaaS Stack
- 630 Cybersecurity and Information Security
- 640 Data Architecture, Databases and Information Models
- 650 Business Intelligence, Reporting and Analytics Enablement
- 660 Automation, RPA and AI Systems
- 670 Systems Integration, APIs and Interoperability
- 680 Identity, Access, Privileged Controls and Device Management
- 690 IT Governance, Risk and Compliance (IT-GRC)

**700 Product, Program and Service Offerings**
- 700 Offering Strategy, Value Design, and Portfolio Intent
- 710 Offering (Product, Program, or Service) Design and Development
- 720 Research, Evaluation, and Development
- 730 Prototyping, Pilots, and MVPs
- 740 Offering Lifecycle Management
- 750 Portfolio Management and Prioritization
- 760 Intellectual Property, Licensing, and Patents
- 770 Innovation Labs, Experimentation, and New Ventures
- 780 Continuous Innovation Systems and Product Operations
- 790 Offering Analytics and Outcome Measurement

**800 Customer, Client and Stakeholder Experience**
- 800 Experience Strategy and Engagement Models
- 810 Onboarding, Adoption, and Enablement
- 820 Support Services, Case Management, and Help Desks
- 830 Retention, Loyalty, and Renewal Systems
- 840 Success Management and Relationship Programs
- 850 Feedback Systems, Surveys, and Voice of Stakeholder
- 860 Complaints, Appeals, and Escalations
- 870 Community Building and Engagement Programs
- 880 Reputation, Trust, and Service Recovery
- 890 Experience Analytics and Service Insights

**900 Enterprise Strategy, Risk and External Affairs**
- 900 Enterprise Strategy, Institutional Positioning and Long-Range Planning
- 910 Enterprise Risk Management (ERM)
- 920 Legal Affairs, Litigation and Dispute Management
- 930 Regulatory Affairs and Government Relations
- 940 Public Policy, Advocacy and External Influence
- 950 ESG, Sustainability and Social Impact
- 960 Crisis Management and Incident Response
- 970 Mergers, Acquisitions, Partnerships and Structural Change
- 980 Global Operations, Jurisdictions and Expansion
- 990 Strategic Intelligence, Futures and Scenario Planning

#### 3.1.3 Functional Subcodes (.0-.9)

| Subcode | Function | Meaning |
|---------|----------|---------|
| .0 | Overview and Principles | Conceptual understanding |
| .1 | Policy and Governance | Authority, rules, mandates |
| .2 | Procedures and SOPs | Step-by-step execution |
| .3 | Roles and Responsibilities | Accountability and ownership |
| .4 | Tools, Systems and Platforms | Technology and systems |
| .5 | Checklists, Forms, Templates, Visuals, and related Artifacts | Documents and assets |
| .6 | Metrics, KPIs and Reporting | Measurement |
| .7 | Job Aids, Training, and Enablement | Learning and onboarding |
| .8 | Risk, Compliance and Controls | Safeguards and audits |
| .9 | Improvement, Change, and History | Evolution and retrospectives |

#### 3.1.4 RID (Relational Identifier)

**Format:** `.XXXX`, 4 alphanumeric characters (A-Z, 0-9), appended after the functional subcode.

**Full reference format:** `###.#.XXXX` (e.g., `520.2.0A01`)

**Key rules:**
- A named (non-default) RID is a **global identifier across the entire taxonomy**; it is NOT scoped per sub-domain. The same named RID appearing under different sub-domains or functional subcodes denotes a single knowledge set that spans them (e.g. `520.2.A1B2` and `730.4.A1B2` both belong to knowledge set `A1B2`). This is what allows a knowledge set to cross-cut the classification hierarchy.
- Default RID is `0000`, the ungrouped baseline, used when an artifact is in no explicit named knowledge set. It is the one exception to the global rule above: `0000` artifacts are NOT joined into a single global set; they have only an implicit natural relationship with other `0000` artifacts in the **same** sub-domain.
- RIDs carry NO semantic meaning; they are identifiers, not labels
- RIDs must NEVER encode version, priority, sequence, or time
- RIDs must NEVER be sequential
- Generation should be random within the valid character space
- An artifact may belong to multiple RIDs (multiple knowledge sets)
- When multiple RIDs are assigned, one must be designated the **Primary RID**
- The Primary RID determines which knowledge set governs the artifact's lifecycle
- Valid character space: A-Z and 0-9 per character = 36^4 = 1,679,616 unique values, forming a single **global** namespace shared across the whole taxonomy, not a separate space per sub-domain

**RID engine responsibilities (in this package):**
- Generate valid random RIDs
- Accept an exclusion set to avoid collisions (the calling app provides existing RIDs in scope)
- Parse a full UBKDS reference string into its component parts
- Compose a full UBKDS reference string from component parts
- Validate RID format (4 chars, each A-Z or 0-9)

**RID relationship management is NOT in this package.** That's the application layer's job: managing which artifacts belong to which knowledge sets, primary vs. secondary RID designation, and lifecycle coordination across sets.

#### 3.1.5 Filing Rules (v1.2)

Five plain-language questions give an item one reference. They can be used by knowledge managers and by tools that support UBKDS. The package carries them with worked examples (`filingRules`, `filingExamples`); UBKDS.org carries the rules only.

1. **Does it change as one piece?** If one part can be updated without re-approving the rest, split it. Each part is its own item, and the container becomes a knowledge set. When in doubt, split. This decides what counts as one item, not which code it gets.
2. **What is it for?** Say its purpose in one sentence, from the point of view of the organization that issued it. A collection is about its purpose, not its contents.
3. **What is most of it about?** That's the sub-domain.
4. **Can't pick one?** Two subjects: the one it exists for; if that doesn't settle it, the lower number. Three or more with none leading: go up. One domain goes to its first sub-domain (x00); several domains go to 000.
5. **What does most of it do?** That's the function. Its format or name doesn't count. On a tie, the lowest number from .1 to .9 wins; .0 only when the whole item is an overview.

Anything secondary goes into a knowledge set, never a second code.

Within one domain: an item that covers several sub-domains of the same domain, with none leading, goes to that domain's first sub-domain (x00). Across domains: an item that covers several domains, with none leading, goes to 000. No codes were added.

**Shared references.** A UBKDS reference says what an item is and what it's for, so it groups like items together. It is not unique to one item: many standalone items can share a reference, each with its own lifecycle. Each one is told apart by its title or by its unique ID in the system that holds it. Titles are unique within a reference. When a new item lands on a reference that already holds items, the System Steward checks whether it is a duplicate (merge or retire one), related (form a knowledge set) or independent (both stay on 0000).

### 3.2 Sensitivity Layer (Layer 2)

**6 canonical labels across 3 tiers:**

| Tier | Label | Description |
|------|-------|-------------|
| External | External - General | Publicly accessible to any external audience without restriction. |
| External | External - Scoped | Accessible to specific external audiences defined by scope (e.g., registered partners, clients, approved vendors). |
| Internal | Internal - General | Accessible to all members of the organization by default. |
| Internal | Internal - Scoped | Accessible to specific internal audiences defined by scope (e.g., department, role, location, segment). |
| Controlled | Controlled - Restricted | Accessible only to explicitly designated individuals or groups. Requires deliberate access grant. |
| Controlled | Controlled - Confidential | Highest access restriction. Accessible only to named stewards or designated principals. Not distributed by default. |

**Scope rules for Scoped labels:**
- Up to 3 scope dimensions per artifact
- Each scope dimension is multi-select (more than one value may apply)
- OR logic within a scope dimension, AND logic across dimensions
- Scopes map to organization metadata (department, role, location, employment type, etc.)
- Scoped labels require at least one scope dimension to be meaningful

**Canonical rules:**
- Sensitivity labels are immutable in structure; they may not be renamed or reordered
- Implemented via groups by default; individuals when necessary
- Sensitivity defines eligibility, not timing
- Sensitivity must never control lifecycle or classification

### 3.3 Lifecycle Layer (Layer 3)

The three layers apply only to authoritative knowledge (`AUTHORITATIVE_SCOPE`). Every item starts in Draft when it is created in, or moved into, an authoritative library.

**5 states:**

| State | Mutable | Who Can Edit | Authoritative |
|-------|---------|-------------|---------------|
| Draft | Yes | Authors and Contributors | No |
| Revision - Minor | Yes | Authors and Contributors | No (previous Published version remains active) |
| Revision - Major | Yes | Authors and Contributors | No (previous Published version remains active) |
| Published | No (immutable by default) | System Stewards retain override | Yes |
| Retired | No (locked; kept, not deleted) | No one; only a System Steward may restore it, to Draft | No |

**Valid transitions:**
- Draft → Published (initial publication, creates v1.0)
- Published → Revision Minor (non-substantive update initiated)
- Published → Revision Major (substantive update or scheduled revision initiated)
- Revision Minor → Published (publishes new minor version, e.g., v1.0 → v1.1, review cycle unchanged)
- Revision Major → Published (publishes new major version, e.g., v1.x → v2.0, review cycle resets)
- Any state → Retired (an Author retires a Draft or Published artifact; a System Steward may retire from any state; version unchanged, review cycle stops)
- Retired → Draft (restore, System Steward only; published again, it takes the next major version)

**Invalid transitions (the package should reject these):**
- Published → Draft
- Retired → anything but Draft
- Revision Minor → Draft
- Revision Major → Draft
- Draft → Revision Minor
- Draft → Revision Major
- Any state → same state

**Versioning semantics:**
- Major.minor convention
- Initial publication: v1.0
- Minor revision published: increment minor (v1.0 → v1.1)
- Major revision published: increment major, reset minor (v1.x → v2.0)

**Review cadence:**
- Every published artifact must define a review cadence
- Default intervals: 6, 12, 24 or 36 months. These are defaults, not a limit: an organization may add its own intervals
- Review triggers surface artifacts for evaluation; they do NOT automatically change lifecycle state
- Passing review without changes = renewed at current version

**Stewardship roles (for reference; the app implements these, not the package):**
Stewardship is the shared responsibility for keeping knowledge accurate and current. Every role is a steward, each with different rights.
- System Stewards: hold override rights over every lifecycle state; may move, publish, send back or retire any artifact in their scope; run the check when a new item lands on a reference already in use (usually a knowledge manager, a department or executive lead, or a system administrator)
- Authors: the artifact's owner, the person accountable for it; hold publish rights, can transition Revision → Published
- Contributors: hold edit rights in Draft/Revision states, cannot publish
- View Audience: read Published artifacts only, no lifecycle rights; flag knowledge that is out of date, wrong or missing

**Primary Artifact (optional governance model):**
- One artifact in a RID set may be designated the Primary Artifact
- A knowledge set has no lifecycle of its own: every artifact keeps its own state, version and Author
- When the Primary Artifact enters Revision or is Published, the other artifacts whose Primary RID is that set are signaled to make the same move; each still moves through its own lifecycle
- Coordinating reviews doesn't make them one item: each can still change without re-approving the others, so each keeps its own reference (filing rule 1)
- This is optional, not default, and intended for mature knowledge sets

---

## 4. Package Structure

```
ubkds/
├── src/
│   ├── index.ts                    ← Public API: re-exports everything
│   ├── taxonomy/
│   │   ├── domains.ts              ← 10 primary domains + 100 sub-domains (data + lookup functions)
│   │   ├── functions.ts            ← 10 functional subcodes (data + lookup functions)
│   │   ├── sensitivity.ts          ← 6 sensitivity labels, 3 tiers, scope rules (data + lookup)
│   │   ├── lifecycle.ts            ← 4 lifecycle states, transition map, versioning rules
│   │   └── filing.ts               ← The five filing rules, worked examples, shared-reference rules (v1.2)
│   ├── rid/
│   │   ├── generator.ts            ← Generate random valid RIDs, collision-aware
│   │   ├── parser.ts               ← Parse "520.2.0A01" → { domain: 500, subdomain: 520, function: 2, rid: "0A01" }
│   │   └── composer.ts             ← Compose components → "520.2.0A01"
│   ├── validation/
│   │   ├── classification.ts       ← Validate domain codes, subdomain codes, function codes, full references
│   │   ├── sensitivity.ts          ← Validate sensitivity labels, scope dimension rules
│   │   ├── lifecycle.ts            ← Validate lifecycle state transitions
│   │   └── rid.ts                  ← Validate RID format (4 chars, A-Z/0-9)
│   └── types/
│       └── index.ts                ← All TypeScript interfaces, types, and enums
├── tests/                          ← Mirror of src/ structure with .test.ts files
│   ├── taxonomy/
│   ├── rid/
│   └── validation/
├── package.json
├── tsconfig.json
├── README.md
├── LICENSE
└── CHANGELOG.md
```

### Public API Surface (what `import { ... } from 'ubkds'` exposes)

**Taxonomy Data:**
- `domains`: array of all 10 primary domains
- `subdomains`: array of all 100 sub-domains
- `functions`: array of all 10 functional subcodes
- `sensitivityLabels`: array of all 6 sensitivity labels
- `lifecycleStates`: array of all 4 lifecycle states
- `lifecycleTransitions`: map of valid state transitions
- `filingRules`, `filingExamples`, `sharedReferenceChecks`: the filing rules, their worked examples, and the steward check (v1.2)

**Lookup Functions:**
- `getDomain(code)`: get domain by code (e.g., `getDomain(500)`)
- `getSubdomain(code)`: get subdomain by code (e.g., `getSubdomain(520)`)
- `getFunction(code)`: get functional subcode by code (e.g., `getFunction(2)`)
- `getSensitivityLabel(label)`: get sensitivity label by name
- `getSubdomainsForDomain(domainCode)`: get all 10 subs for a domain

**Validation Functions:**
- `isValidDomain(code)` → boolean
- `isValidSubdomain(code)` → boolean
- `isValidFunction(code)` → boolean
- `isValidRID(rid)` → boolean
- `isValidReference(ref)` → boolean (validates full "520.2.0A01" string)
- `isValidSensitivityLabel(label)` → boolean
- `isValidLifecycleTransition(from, to)` → boolean

**RID Functions:**
- `generateRID(existingRIDs?)` → string (random 4-char, avoids collisions with provided set)
- `parseReference(ref)` → `{ domain, subdomain, function, rid }` or throws
- `composeReference({ subdomain, function, rid })` → string

**Types/Interfaces:**
- `UBKDSDomain`: `{ code: number; name: string; definition: string }`
- `UBKDSSubdomain`: `{ code: number; domainCode: number; name: string; definition: string }`
- `UBKDSFunction`: `{ code: number; name: string; definition: string }`
- `SensitivityTier`: `'external' | 'internal' | 'controlled'`
- `SensitivityLabel`: `{ tier: SensitivityTier; label: string; description: string; requiresScope: boolean }`
- `LifecycleState`: `'draft' | 'revision-minor' | 'revision-major' | 'published' | 'retired'`
- `LifecycleStateDefinition`: `{ state: LifecycleState; mutable: boolean; authoritative: boolean; description: string }`
- `UBKDSReference`: `{ subdomain: number; function: number; rid: string }`
- `ReviewCadence`: `6 | 12 | 24 | 36` (months; defaults, not a limit)

**Constants:**
- `UBKDS_VERSION`: `'1.2'`
- `DEFAULT_RID`: `'0000'`
- `RID_CHARSET`: `'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'`
- `RID_LENGTH`: `4`
- `MAX_SCOPE_DIMENSIONS`: `3`
- `VALID_REVIEW_CADENCES`: `[6, 12, 24, 36]` (defaults, not a limit)
- `FILING_PRINCIPLE`, `SHARED_REFERENCE_RULE`, `UNIQUE_TITLE_RULE` (v1.2)

---

## 5. Key Architectural Decisions (Already Made)

| Decision | Resolution | Rationale |
|----------|-----------|-----------|
| First package registry | npm (TypeScript) | Largest developer ecosystem, web apps are the primary consumer, TypeScript gives type safety for free |
| Python package | Second priority, publish to PyPI after npm is stable | Covers data engineering, AI/ML, and backend-heavy use cases |
| RID generation | Random, not sequential | Canonical rule: RIDs must never imply order, priority, or sequence |
| RID relationship management | NOT in this package (app layer responsibility) | Package has no database, can't track artifact inventory; it provides generation + validation only |
| Dependencies | Zero | Package should have no runtime dependencies |
| Package versioning | Semver, mapped to UBKDS standard version | Package v1.1.x = UBKDS v1.1; minor bumps for bug fixes, patch for docs |
| Sensitivity scope logic | Package defines the rules (max 3 dims, multi-select, AND/OR logic); app implements against real employee metadata | Package is system-agnostic, has no access to org data |
| Lifecycle stewardship roles | Package defines the states and transitions; app implements role-based access | Same reason: package has no auth layer |
| Primary Artifact coordination | Not in package | Optional governance model that requires application-level orchestration |

---

## 6. What This Package Enables Downstream

This package is the foundation for a **UBKDS knowledge management application** (separate project, not part of this package) that will:

- Provide a web-based interface for knowledge managers to author markdown content, classify it with UBKDS, set sensitivity, and manage lifecycle
- Store knowledge items in a database (Azure SQL or SQLite) with the UBKDS record as the metadata envelope
- Render markdown content into formatted outputs (branded PDF, Word doc, PowerPoint, etc.) using publishing skills/templates; the UBKDS seal and published date are stamped on every published artifact
- Push published artifacts to the organization's chosen platform (SharePoint, Google Drive, etc.) via API with permissions automatically computed from sensitivity labels + scope dimensions + organization employee metadata
- Handle RID relationship management: helping knowledge managers assign artifacts to knowledge sets, designate primary RIDs, and coordinate lifecycle across related artifacts
- Drive governance automation: review cadence triggers, permission recomputation when employee metadata changes, audit logging of all lifecycle transitions

**The app is a separate project.** This package is the canonical dependency it will install.

---

## 7. Build Notes for Claude Code

- Use TypeScript strict mode
- Target ES2020+ (modern Node and browser support)
- Compile to both ESM and CJS (dual package: `"type": "module"` with CJS fallback)
- Include source maps and declaration files (`.d.ts`)
- Use Vitest or Jest for testing; every function should have tests
- Every piece of taxonomy data should be validated against the canonical source (ubkds.org)
- README should include installation, quick start, full API reference, and a link to ubkds.org
- Package should be publishable to npm; include proper `package.json` fields (`name`, `version`, `description`, `keywords`, `repository`, `license`, `main`, `module`, `types`, `exports`, `files`)

---

## 8. Open Items (Kevin to Decide)

- **License:** What license for the npm package? Needs to protect the canonical standard while allowing developers to use it in their implementations. Consider MIT for maximum adoption, or a custom license that requires attribution to UBKDS.org.
- **npm scope:** Publish as `ubkds` (unscoped) or `@ubkds/core` (scoped)? Unscoped is simpler; scoped allows for future packages like `@ubkds/cli`, `@ubkds/react`, etc.
- **Repository:** Where will the source code live? GitHub under a UBKDS org? This affects `package.json` repository field and community contribution model.

---

*Cite as: UBKDS v1.1 (UBKDS.org)*
