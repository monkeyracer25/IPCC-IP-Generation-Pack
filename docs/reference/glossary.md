# Glossary - IPCC BMAD Pack Terms

Comprehensive glossary of terms used in the IPCC BMAD Pack and IP holding company structures.

## Core Concepts

### BMAD
**Business Model, Asset Development** - The methodology used by IPCC for creating IP holding company structures with proper substance and commercial purpose.

### DEMPE
**Development, Enhancement, Maintenance, Protection, Exploitation** - OECD framework for determining IP ownership based on where value-creating functions are performed. Critical for transfer pricing and substance requirements.

### HITL
**Human-in-the-Loop** - Mandatory human review and approval gates at the end of each phase before documents are finalized. Ensures professional judgment and quality control.

### IPCC
**Isle of Man Protected Cell Company** - The legal structure used to create and own intellectual property assets in the Isle of Man, providing ring-fenced protection for each client.

### PCC
**Protected Cell Company** - Isle of Man legal entity structure where each cell is legally separate, protecting assets from cross-contamination between cells.

## IP & Legal Terms

### Chain of Title
Complete documented history of IP ownership from creation through current ownership, essential for proving IPCC created the IP from inception.

### Creation Dossier
Comprehensive documentation package evidencing how IP was created, by whom, when, and with what resources. Critical for substance and DEMPE compliance.

### Enhanced Template
Comprehensive template variant with detailed guidance, examples, and checklists for complex scenarios. Contrasts with Standard templates for straightforward cases.

### IP Opportunity Register
Documented list of potential intellectual property assets to be created, with commercial justification and creation timeline for each.

### Licensee
The UK entity that licenses IP from IPCC for use in its business. The UK entity does NOT own the IP.

### Royalty
Payment from UK licensee to IPCC for use of IP. Must be arm's length (market rate) per transfer pricing rules.

### Standard Template
Concise template for quick drafting in straightforward cases. Faster than Enhanced templates but with less guidance.

## Tax & Compliance

### Arm's Length Principle
Requirement that related-party transactions be priced as if between unrelated parties. Foundation of transfer pricing rules.

### BEPS
**Base Erosion and Profit Shifting** - OECD initiative to prevent tax avoidance. Actions 5, 8-10 most relevant for IP structures.

### CFC (Controlled Foreign Companies)
UK tax regime targeting offshore subsidiaries. IPCC structures avoid "high-risk IP company" classification by creating NEW IP (not transferring existing).

### DPT (Diverted Profits Tax)
UK 25% tax on arrangements lacking economic substance. Avoided by ensuring IOM substance and commercial purpose.

### ESR (Economic Substance Requirements)
Isle of Man law requiring genuine economic activity in IOM. Requires IOM people, premises, and operations (the "4 Ps").

### GAAR (General Anti-Abuse Rule)
UK tax law disallowing structures with no commercial purpose beyond tax avoidance. Requires documented commercial rationale.

### High-Risk IP Company
CFC classification for IP companies where IP was transferred from UK. IPCC avoids this by creating NEW IP in IOM from inception.

### Nexus Approach
OECD requirement linking IP tax benefits to genuine R&D expenditure in the jurisdiction. Requires IOM R&D activities.

### Transfer Pricing (TP)
Rules governing pricing of related-party transactions. IPCC's royalty rates must be arm's length (market-based).

### Withholding Tax (WHT)
Tax deducted at source on royalty payments. UK-IOM double tax treaty may reduce or eliminate WHT.

## DEMPE Functions

### Development
Creating new IP through R&D, design, branding activities. Must be performed by IOM personnel for IPCC ownership.

### Enhancement
Improving existing IP through updates, new versions, feature additions. Performed by IOM team for IPCC-owned IP.

### Maintenance
Ongoing upkeep of IP including renewals, registrations, portfolio management. IOM-based function.

### Protection
Strategic decisions on IP protection including filing patents, registering trademarks, enforcement. IOM decision-making.

### Exploitation
Commercializing IP through licensing, partnerships, or sale. IOM personnel negotiate and execute deals.

## Substance Requirements

### 4 Ps of IOM Substance
**People, Premises, Process, Proof** - Framework for demonstrating genuine IOM economic activity.

### Board Meeting
Quarterly IOM board meetings required for ESR compliance. Must occur in IOM with proper minutes and decisions.

### CIGA (Core Income Generating Activities)
The essential activities that generate IP income. For IP holding companies: DEMPE functions. Must be performed in IOM.

### Directed and Managed
Requirement that company be directed and managed from IOM. Evidenced by IOM board meetings and executive presence.

### Substance Evidence
Documentation proving IOM economic activity: employee contracts, office leases, timesheets, board minutes, photos, bank statements.

## Documentation Types

### Audit Log
Immutable chronological record of all pack operations. CSV file with timestamps, actions, users, and SHA256 hashes.

### Business Case Memo
Phase 1 document articulating commercial rationale for IP structure, market opportunity, and financial projections.

### Control Register
Governance log tracking all phase completions, reviewer decisions, and document approvals. CSV format.

### Governance Cover Sheet
Template attached to completed documents showing governance review, approval decision, and any deviations noted.

### Industry Landscape Report
Phase 1 document analyzing competitive environment, market dynamics, and IP strategies of competitors.

### TP Study (Transfer Pricing Study)
Phase 5 comprehensive analysis proving IPCC's royalty rates are arm's length. Required for tax compliance.

### Valuation Guardrails
Phase 2 document establishing reasonable value range for IP based on income, market, and cost approaches.

## Workflow & Phases

### Phase 0: Intake & Setup
Initial discovery, KYC/AML, meeting capture, client profiling.

### Phase 1: Discovery & Business Case
Deep dive on business, IP opportunities, competitive analysis, risk screening.

### Phase 2: Research & Valuation
Benchmarking, valuation foundations, ESR nexus planning.

### Phase 3: Structure Design
Blueprint design, financial modeling, DEMPE allocation, transfer pricing policy.

### Phase 4: Legal Documentation
Contracts, agreements, chain of title, board resolutions, data processing agreements.

### Phase 5: Compliance Validation
TP study, CFC analysis, DPT defence, GAAR defence, WHT treaty analysis.

### Phase 6: Client Approval
Approval pack, implementation timeline, sign-off.

### Phase 7: Implementation
IP creation, entity setup, personnel hiring, go-live.

### Phase 8: Governance & ESR
Ongoing substance evidence collection, board meetings, ESR reporting, audit trail maintenance.

### Phase 9: Review & Exit
Annual compliance review, stress testing, exit planning, valuation updates.

## Agent Types

### Meeting Capture Agent
Phase 0 agent that transforms meeting recordings into structured, evidence-rich notes.

### Governance Agent
Cross-cutting agent that validates all phases against DEMPE, substance, and compliance requirements. Can BLOCK phase completion.

### Evidence Normaliser
Phase 1 agent that organizes uploaded client materials into structured, searchable formats.

### Benchmarking Agent
Phase 2/6 agent that researches market comparables for valuation and transfer pricing.

### Valuation Agent
Phase 2 agent that applies income, market, and cost valuation approaches to establish IP value.

### Contract Drafting Agent
Phase 4 agent that generates service agreements, NDAs, and other contracts.

### TP Study Agent
Phase 5 agent that creates comprehensive transfer pricing documentation proving arm's length pricing.

## Technical Terms

### Client Q Pack
Questionnaire template used in each phase to extract required information from clients.

### config.yaml
Pack configuration file defining all agents, flows, phases, and governance rules.

### Slash Command
AI assistant command prefixed with `/` (e.g., `/ipcc phase 0`) for executing pack operations.

### User Uploads Directory
Client workspace folder where all client-provided materials are stored before processing.

### YAML Header
Structured metadata at the top of pack documents (doc name, client, phase, agent, version, status, etc.).

## Governance Terms

### Blocking Deviation
Critical governance failure that prevents phase completion until corrected. Examples: no IOM personnel named, transfer language detected.

### Gate Check
Validation step at phase boundaries ensuring quality and compliance before proceeding.

### Immutable Audit Trail
Permanent, tamper-evident record using SHA256 hashes to prove document integrity over time.

### Non-Negotiables
Mandatory requirements that cannot be waived: IOM DEMPE, commercial purpose, substance evidence, HITL gates, etc.

### Reviewer Notes
Governance reviewer's commentary on document quality, deviations, conditions for approval.

## Acronyms

- **BEPS**: Base Erosion and Profit Shifting
- **CFC**: Controlled Foreign Companies
- **CIGA**: Core Income Generating Activities
- **DEMPE**: Development, Enhancement, Maintenance, Protection, Exploitation
- **DPA**: Data Processing Agreement
- **DPT**: Diverted Profits Tax
- **DPIA**: Data Protection Impact Assessment
- **ESR**: Economic Substance Requirements
- **GAAR**: General Anti-Abuse Rule
- **GDPR**: General Data Protection Regulation
- **HITL**: Human-in-the-Loop
- **IDTA**: International Data Transfer Agreement
- **IOM**: Isle of Man
- **IP**: Intellectual Property
- **IPCC**: Isle of Man Protected Cell Company
- **IVS**: International Valuation Standards
- **KYC**: Know Your Customer
- **MSA**: Master Service Agreement
- **OECD**: Organisation for Economic Co-operation and Development
- **PCC**: Protected Cell Company
- **PRD**: Product Requirements Document
- **RLS**: Row Level Security (Supabase)
- **SHA256**: Secure Hash Algorithm 256-bit (for immutable hashing)
- **TP**: Transfer Pricing
- **UKIPO**: United Kingdom Intellectual Property Office
- **WHT**: Withholding Tax

## Isle of Man Specifics

### Douglas
Capital city of Isle of Man where most IPCC operations are based. Required location for substance evidence.

### IOM Companies Registry
Government registry where IPCC entities and protected cells are registered.

### IOM ESR Return
Annual filing with IOM authorities confirming economic substance compliance. Due within specific deadlines.

### IOM Personnel Roster
List of IOM-based employees with roles, salaries, and responsibilities. Required for ESR compliance.

### Protected Cell
Legally separate subdivision of IPCC where each client's IP is ring-fenced from other cells.

## Risk & Red Flags

### Transfer Language
Words like "transfer IP," "assign patents," "move offshore" that indicate IP transfer (not creation). Triggers governance blocks.

### Tax-Driven Structure
Emphasis on tax benefits rather than commercial purpose. GAAR risk. Requires rebalancing narrative.

### Vague Personnel References
Generic terms like "the team," "staff" instead of named IOM individuals. Substance risk.

### No Commercial Purpose
Lack of business rationale beyond tax planning. GAAR failure. Requires documented commercial drivers.

### UK-Only DEMPE
All value-creating functions remain in UK with no genuine IOM activities. Substance failure and BEPS risk.

---

## Using This Glossary

**Quick Reference**: Use browser search (Ctrl/Cmd + F) to find terms quickly.

**Cross-References**: Terms reference each other - click through to understand relationships.

**Context Matters**: Many terms have specific meanings in IPCC context that differ from general use.

**Living Document**: Glossary updated with new terms as pack evolves.

---

**Questions about terms not defined here?** See `docs/reference/bible.md` for comprehensive DEMPE and compliance guidance.
