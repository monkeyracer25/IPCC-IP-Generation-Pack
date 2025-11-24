# Phase 7 — Implementation & Go-Live

## Overview

**Objective**: Create the IP, register it, staff the IOM operations, and launch the structure with full operational and commercial readiness.

**Duration**: 6-12 weeks (varies by IP complexity, filing jurisdictions, bank onboarding timelines)

**Critical Success Factors**:
- IP created entirely by IOM personnel (IPCC originates, not transfers)
- All IP registrations filed and confirmed (trademarks, patents, copyrights, designs)
- IOM substance established (personnel hired, premises occupied, operations live)
- Banking and payment infrastructure operational
- Client invoicing commenced (service fees and/or royalties)
- Complete audit trail of creation activities (dossier, evidence, timestamps)

## Prerequisites

**Required Inputs:**
- Executed agreements from Phase 6 (MSA, licenses, DPAs)
- Implementation Gantt chart from Phase 6
- IPCC board resolution from Phase 6 (IOM approval)
- Client board resolution from Phase 6
- Bank onboarding pack from Phase 6
- Payments calendar from Phase 6
- Transfer pricing study from Phase 5
- IP specifications and designs from Phases 1-4

**Required Access:**
- IP offices (UKIPO, EUIPO, USPTO, WIPO as applicable)
- Companies Registry (Isle of Man)
- IOM banks (for account opening)
- Cloud infrastructure (servers, domains, repositories)
- IOM office premises (for personnel onboarding)
- Supabase (for document storage and audit trail)

**Required Personnel:**
- IPCC Directors (Isle of Man) - oversight and governance
- IOM IP Manager - coordinates all IP creation and filing
- IOM Legal Counsel - oversees protection and recordal
- IOM Operations Manager - manages staffing and premises
- IOM Finance Manager - invoicing, banking, payments
- Specialist creators (brand designers, software developers, content writers) - IOM-based or contracted by IOM

**Pre-Phase Checklist:**
- [ ] Phase 6 completed and approved
- [ ] All agreements executed (signed)
- [ ] IOM personnel recruited or contracted
- [ ] IOM office premises secured (lease signed)
- [ ] Bank accounts ready for opening
- [ ] IP filing budgets approved and funded
- [ ] Implementation timeline confirmed with client

## Agents

This phase deploys the following agents (10 agents - most complex phase):

### brand-studio (`brand-studio`)
- **Role**: Create brand identity (logos, brand guidelines, visual assets) entirely in IOM
- **Category**: creation
- **Estimated Time**: 12-15 hours
- **Reads**: IP Opportunity Map (Phase 1), Brand specifications (Phase 3), MSA (Phase 4)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Brand_Identity_Guidelines.md`
  - `Documentation/IN PROCESS/phase_7/Brand_Assets/` (logos, color palettes, typography)
  - `Documentation/IN PROCESS/phase_7/Brand_Creation_Log.md` (evidence of IOM creation)
- **DEMPE Focus**: Development (brand concept created in IOM)
- **IOM Validation**: Brand designers work in IOM or contracted by IOM; creation evidence timestamped; IOM personnel sign off on final designs

### software-creation (`software-creation`)
- **Role**: Develop software IP (code, algorithms, databases, APIs) entirely in IOM
- **Category**: creation
- **Estimated Time**: 20-30 hours (varies by complexity)
- **Reads**: IP Opportunity Map (Phase 1), Software specifications (Phase 3), MSA (Phase 4)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Software_Documentation.md`
  - `Documentation/IN PROCESS/phase_7/Source_Code/` (repositories, version control)
  - `Documentation/IN PROCESS/phase_7/Software_Creation_Log.md` (evidence of IOM development)
  - `Documentation/IN PROCESS/phase_7/API_Documentation.md`
- **DEMPE Focus**: Development (software written in IOM), Enhancement (versioning in IOM)
- **IOM Validation**: Developers work in IOM or contracted by IOM; git commits show IOM authors; code reviews signed by IOM technical lead

### content-studio (`content-studio`)
- **Role**: Create content IP (marketing copy, documentation, training materials, videos) in IOM
- **Category**: creation
- **Estimated Time**: 12-15 hours
- **Reads**: IP Opportunity Map (Phase 1), Content specifications (Phase 3), MSA (Phase 4)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Content_Library.md`
  - `Documentation/IN PROCESS/phase_7/Marketing_Materials/` (brochures, website copy, videos)
  - `Documentation/IN PROCESS/phase_7/Content_Creation_Log.md` (evidence of IOM creation)
- **DEMPE Focus**: Development (content authored in IOM)
- **IOM Validation**: Content creators work in IOM or contracted by IOM; drafts reviewed by IOM marketing director; final versions timestamped

### data-ip (`data-ip`)
- **Role**: Structure data IP (datasets, databases, data models, data governance frameworks) in IOM
- **Category**: creation
- **Estimated Time**: 10-12 hours
- **Reads**: IP Opportunity Map (Phase 1), Data specifications (Phase 3), DPA/IDTA (Phase 4)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Data_IP_Structure.md`
  - `Documentation/IN PROCESS/phase_7/Data_Governance_Framework.md`
  - `Documentation/IN PROCESS/phase_7/Data_Creation_Log.md` (evidence of IOM structuring)
- **DEMPE Focus**: Development (data structured and governed in IOM), Protection (data governance in IOM)
- **IOM Validation**: Data architects work in IOM; data governance policies approved by IOM board; data storage and access controlled by IOM

### patentability (`patentability`)
- **Role**: Conduct patent searches, assess patentability, prepare patent filing strategy
- **Category**: ip-filing
- **Estimated Time**: 10-12 hours
- **Reads**: IP Opportunity Map (Phase 1), Technical specifications (Phase 3), Software/Data IP (Phase 7)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Patent_Search_Report.md`
  - `Documentation/IN PROCESS/phase_7/Patentability_Opinion.md`
  - `Documentation/IN PROCESS/phase_7/Patent_Filing_Strategy.md`
- **DEMPE Focus**: Protection (patent strategy developed in IOM)
- **IOM Validation**: Patent searches commissioned by IOM directors; patentability opinions addressed to IOM entity; filing decisions made by IOM board

### creation-dossier (`creation-dossier`)
- **Role**: Compile comprehensive creation evidence dossier (audit trail of all creation activities)
- **Category**: documentation
- **Estimated Time**: 7-10 hours
- **Reads**: All creation logs from brand-studio, software-creation, content-studio, data-ip agents
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Creation_Dossier.md` (comprehensive evidence package)
  - `Documentation/IN PROCESS/phase_7/Creation_Timeline.md` (chronology of all creation activities)
  - `Documentation/IN PROCESS/phase_7/Creator_Declarations.md` (sworn statements from IOM creators)
- **DEMPE Focus**: Development (evidence that all development occurred in IOM)
- **IOM Validation**: Dossier shows IOM personnel as creators; timestamps prove IOM location; declarations signed by IOM employees

### filing-agent (`filing-agent`)
- **Role**: File IP registrations (trademarks, patents, designs, copyrights) with all relevant IP offices
- **Category**: ip-filing
- **Estimated Time**: 5-7 hours (filing admin, varies by jurisdictions)
- **Reads**: Brand assets, Patent applications, Creation dossier, Filing strategy
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Filing_Confirmations.md` (proof of submission to IP offices)
  - `Documentation/IN PROCESS/phase_7/Application_Numbers.md` (all filing references)
  - `Documentation/IN PROCESS/phase_7/Filing_Receipts/` (official receipts from IP offices)
- **DEMPE Focus**: Protection (filings made in name of IOM entity)
- **IOM Validation**: All applications filed in name of IPCC (IOM entity); instructions issued by IOM directors; filing fees paid by IOM entity

### recordal-docketing (`recordal-docketing`)
- **Role**: Record IP registrations in internal dockets, track deadlines, manage renewals
- **Category**: ip-filing
- **Estimated Time**: 3-5 hours
- **Reads**: Filing confirmations, Application numbers, Creation dossier
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/IP_Register.md` (internal IP register for IPCC)
  - `Documentation/IN PROCESS/phase_7/Renewal_Calendar.md` (all deadlines tracked)
  - `Documentation/IN PROCESS/phase_7/Docketing_System_Setup.md` (ongoing IP management procedures)
- **DEMPE Focus**: Maintenance (IP docketing managed in IOM)
- **IOM Validation**: IP register maintained by IOM IP manager; renewal deadlines tracked by IOM personnel; docketing system hosted by IOM

### launch-orchestrator (`launch-orchestrator`)
- **Role**: Coordinate go-live activities (staffing, banking, invoicing, systems activation)
- **Category**: implementation
- **Estimated Time**: 7-10 hours
- **Reads**: Implementation Gantt (Phase 6), Payments calendar (Phase 6), Executed agreements (Phase 6)
- **Writes**:
  - `Documentation/IN PROCESS/phase_7/Go_Live_Checklist.md`
  - `Documentation/IN PROCESS/phase_7/Staff_Onboarding_Records.md` (IOM personnel employment)
  - `Documentation/IN PROCESS/phase_7/Bank_Account_Confirmations.md` (IOM accounts opened)
  - `Documentation/IN PROCESS/phase_7/First_Invoices.md` (billing commenced)
  - `Documentation/IN PROCESS/phase_7/Launch_Report.md` (go-live summary)
- **DEMPE Focus**: Exploitation (commercial operations launched in IOM)
- **IOM Validation**: IOM personnel employed; IOM bank accounts active; invoices issued by IOM entity; operations physically based in IOM

### governance-agent (Cross-Cutting)
- **Role**: Validate all creation activities, ensure DEMPE in IOM, verify no transfer language, maintain audit trail
- **Category**: governance
- **Estimated Time**: 10-12 hours (validation intensive)
- **Reads**: All outputs from all agents in Phase 7
- **Writes**: Governance cover sheet, Control register entries, Audit log entries
- **DEMPE Focus**: All DEMPE functions (validate allocation to IOM)
- **IOM Validation**: All creation evidence shows IOM origin; no UK-based creation; no transfer language anywhere

## Workflow Steps

### Step 1: Company Incorporation (if required)
**Agent**: launch-orchestrator
**Duration**: 1-2 weeks (IOM registry processing time)

**Tasks**:
1. Incorporate IPCC Cell (if using PCC structure, Cell is created under existing PCC core)
2. If required: incorporate client AI Co / Marketing Co (separate UK entities for specific purposes)
3. Obtain company certificates and incorporation documents
4. Register for IOM taxes (corporate income tax, VAT if applicable)
5. Appoint IOM directors and secretary
6. Open company bank accounts (IOM banks for IPCC)

**DEMPE Activities**:
- **All DEMPE functions**: IOM entity (IPCC) is established as owner and operator of IP

**IOM Substance Evidence**:
- Certificate of incorporation (IOM Companies Registry)
- Registered office address (IOM)
- Directors registered at IOM addresses
- Company bank accounts in IOM

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Incorporation_Certificates.pdf` - Company incorporation proof
- `Documentation/IN PROCESS/phase_7/Company_Details.md` - Entity details and registered information

### Step 2: IOM Staff Recruitment and Onboarding
**Agent**: launch-orchestrator
**Duration**: 2-4 weeks (recruitment, contracts, onboarding)

**Tasks**:
1. Recruit IOM personnel (or assign from existing IPCC staff):
   - IP Manager (manages all DEMPE functions)
   - Legal Counsel (protection and compliance)
   - Operations Manager (premises and admin)
   - Finance Manager (invoicing and financial controls)
   - Technical/Creative staff (developers, designers, writers) if full-time, or contract arrangements
2. Execute IOM employment contracts (showing IOM employment)
3. Set up IOM payroll (showing IOM expenditure)
4. Onboard staff at IOM office (photos for ESR evidence)
5. Issue employment handbooks and policy manuals
6. Complete right-to-work checks (IOM requirements)

**DEMPE Activities**:
- **All DEMPE functions**: IOM personnel assigned to perform development, enhancement, maintenance, protection, and exploitation

**IOM Substance Evidence**:
- Employment contracts (IOM employer, IOM workplace)
- Payroll records (IOM payroll, IOM tax deductions)
- Employee photos at IOM office (ESR evidence)
- Personnel register (names, titles, IOM addresses)
- Proof of IOM work permits (if non-residents employed)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Staff_Onboarding_Records.md` - Personnel roster and contracts
- `Documentation/IN PROCESS/phase_7/Employee_Photos.jpg` - Photos for ESR evidence
- `Documentation/IN PROCESS/phase_7/Payroll_Setup.md` - IOM payroll arrangements

### Step 3: IOM Office and Infrastructure Setup
**Agent**: launch-orchestrator
**Duration**: 2-3 weeks (premises setup, IT infrastructure)

**Tasks**:
1. Secure IOM office premises (lease signed, occupancy confirmed)
2. Set up office infrastructure (desks, phones, internet, security)
3. Install IT systems (computers, servers, software licenses)
4. Establish cloud infrastructure (AWS/Azure/GCP accounts in name of IOM entity)
5. Register domains in name of IOM entity
6. Set up email and collaboration tools (all under IOM entity)
7. Photograph premises (exterior and interior for ESR evidence)
8. Document utility accounts (electricity, internet bills in name of IOM entity)

**DEMPE Activities**:
- **All DEMPE functions**: Physical and digital infrastructure for IOM-based operations

**IOM Substance Evidence**:
- Office lease (IOM address, IOM entity as tenant)
- Photos of premises (exterior, interior, employees at work)
- Utility bills (IOM address, IOM entity as account holder)
- IT infrastructure documentation (servers, cloud accounts in name of IOM entity)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Premises_Documentation.md` - Office lease and evidence
- `Documentation/IN PROCESS/phase_7/Office_Photos.jpg` - Photos of IOM premises
- `Documentation/IN PROCESS/phase_7/IT_Infrastructure_Setup.md` - Technical infrastructure

### Step 4: Brand IP Creation
**Agent**: brand-studio
**Duration**: 2-3 weeks (design, review, finalization)

**Tasks**:
1. Create brand identity (logos, wordmarks, brand guidelines) in IOM
   - IOM-based designers or designers contracted by IOM
   - Design briefs issued by IOM marketing director
   - Drafts reviewed and approved by IOM board
2. Develop visual assets (color palettes, typography, imagery style)
3. Create brand guidelines document (usage rules, do's and don'ts)
4. Prepare trademark specimens (as-used evidence for filings)
5. Document creation process (design briefs, drafts, approvals, final versions)
6. Timestamp all creation activities (audit trail)
7. Obtain creator declarations (designers confirm IOM location and creation)

**DEMPE Activities**:
- **Development**: Brand concept and designs created by IOM personnel or IOM contractors
- **Protection**: Brand assets prepared for trademark filing (IOM-directed activity)

**IOM Substance Evidence**:
- Design briefs signed by IOM directors
- Designer contracts (IOM entity as client)
- Creation timestamps (showing IOM-based activity)
- Creator declarations (confirming IOM creation location)
- Design review meeting minutes (IOM board approvals)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Brand_Identity_Guidelines.md` - Complete brand book
- `Documentation/IN PROCESS/phase_7/Brand_Assets/` - All visual assets (logos, colors, typography)
- `Documentation/IN PROCESS/phase_7/Brand_Creation_Log.md` - Evidence of IOM creation process
- `Documentation/IN PROCESS/phase_7/Brand_Creator_Declarations.pdf` - Sworn statements from designers

### Step 5: Software IP Creation
**Agent**: software-creation
**Duration**: 4-8 weeks (development, testing, documentation)

**Tasks**:
1. Develop software IP in IOM:
   - IOM-based developers or developers contracted by IOM
   - Code written with IOM git commits (author location tracked)
   - Code reviews performed by IOM technical lead
2. Create software documentation (technical specs, API docs, user manuals)
3. Implement version control (git repositories owned by IOM entity)
4. Conduct testing and QA (IOM-based testing activities)
5. Document development process (sprint logs, commit history, code reviews)
6. Prepare software deposit for copyright registration (if applicable)
7. Obtain developer declarations (confirming IOM development location)

**DEMPE Activities**:
- **Development**: Software written by IOM developers or IOM contractors
- **Enhancement**: Ongoing versioning and improvements managed in IOM
- **Maintenance**: Code maintenance procedures established (IOM-based)

**IOM Substance Evidence**:
- Developer contracts (IOM entity as client)
- Git commit history (IOM authors, IOM timestamps)
- Code review records (IOM technical lead sign-offs)
- Development meeting minutes (IOM team meetings)
- Developer declarations (confirming IOM location)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Software_Documentation.md` - Technical and user documentation
- `Documentation/IN PROCESS/phase_7/Source_Code/` - Code repositories (with IOM commit history)
- `Documentation/IN PROCESS/phase_7/Software_Creation_Log.md` - Evidence of IOM development
- `Documentation/IN PROCESS/phase_7/API_Documentation.md` - API specifications
- `Documentation/IN PROCESS/phase_7/Developer_Declarations.pdf` - Sworn statements from developers

### Step 6: Content IP Creation
**Agent**: content-studio
**Duration**: 2-3 weeks (content creation, review, finalization)

**Tasks**:
1. Create content IP in IOM:
   - Marketing copy (website, brochures, ads) authored by IOM writers or IOM contractors
   - Documentation (user guides, training materials) written in IOM
   - Video/audio content (scripts, recordings) produced by IOM team or IOM contractors
2. Review and approve all content (IOM marketing director sign-off)
3. Prepare content library and asset management system
4. Document content creation process (briefs, drafts, approvals)
5. Timestamp all content creation activities
6. Obtain creator declarations (writers/producers confirm IOM location)

**DEMPE Activities**:
- **Development**: Content authored by IOM personnel or IOM contractors

**IOM Substance Evidence**:
- Content briefs signed by IOM directors
- Creator contracts (IOM entity as client)
- Creation timestamps (showing IOM-based activity)
- Creator declarations (confirming IOM location)
- Content review approvals (IOM marketing director)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Content_Library.md` - All content assets indexed
- `Documentation/IN PROCESS/phase_7/Marketing_Materials/` - All content files
- `Documentation/IN PROCESS/phase_7/Content_Creation_Log.md` - Evidence of IOM creation
- `Documentation/IN PROCESS/phase_7/Content_Creator_Declarations.pdf` - Sworn statements

### Step 7: Data IP Structuring
**Agent**: data-ip
**Duration**: 2-3 weeks (data architecture, governance framework)

**Tasks**:
1. Structure data IP in IOM:
   - Data architecture designed by IOM data architects or IOM contractors
   - Data models and schemas created in IOM
   - Data governance framework established by IOM board
2. Implement data storage and access controls (IOM-controlled infrastructure)
3. Document data lineage and processing activities (GDPR compliance)
4. Establish data retention and deletion policies (IOM board approval)
5. Prepare Data Processing Agreements (DPAs) for any data processors
6. Obtain data architect declarations (confirming IOM location)

**DEMPE Activities**:
- **Development**: Data structure and governance designed in IOM
- **Protection**: Data governance and access controls managed by IOM
- **Maintenance**: Data processing and updates managed by IOM

**IOM Substance Evidence**:
- Data architect contracts (IOM entity as client)
- Data governance policies (approved by IOM board)
- Data storage documentation (IOM-controlled infrastructure)
- Data architect declarations (confirming IOM location)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Data_IP_Structure.md` - Data architecture and models
- `Documentation/IN PROCESS/phase_7/Data_Governance_Framework.md` - Data governance policies
- `Documentation/IN PROCESS/phase_7/Data_Creation_Log.md` - Evidence of IOM structuring
- `Documentation/IN PROCESS/phase_7/Data_Architect_Declarations.pdf` - Sworn statements

### Step 8: Patent Search and Filing Strategy
**Agent**: patentability
**Duration**: 3-4 weeks (search, analysis, strategy development)

**Tasks**:
1. Conduct prior art searches (commissioned by IOM directors)
2. Analyze patentability of inventions (software, processes, technical innovations)
3. Prepare patentability opinions (addressed to IOM entity)
4. Develop patent filing strategy:
   - Which jurisdictions to file in (UK, EU, US, other)
   - Timing and priority dates
   - PCT vs. direct national filings
5. Prepare patent specifications and claims
6. Coordinate with patent attorneys (instructed by IOM directors)
7. Obtain inventor declarations (IOM employees as inventors)

**DEMPE Activities**:
- **Development**: Inventions developed by IOM personnel
- **Protection**: Patent strategy and filing decisions made by IOM board

**IOM Substance Evidence**:
- Patent search commissioned by IOM directors
- Patentability opinions addressed to IOM entity
- Inventor declarations (IOM employees as inventors, IOM location)
- Patent attorney instructions (issued by IOM directors)
- Patent filing budgets (approved by IOM board)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Patent_Search_Report.md` - Prior art search results
- `Documentation/IN PROCESS/phase_7/Patentability_Opinion.md` - Assessment of patentability
- `Documentation/IN PROCESS/phase_7/Patent_Filing_Strategy.md` - Filing plan and timeline
- `Documentation/IN PROCESS/phase_7/Inventor_Declarations.pdf` - Inventor sworn statements

### Step 9: Creation Dossier Compilation
**Agent**: creation-dossier
**Duration**: 1-2 weeks (evidence compilation and organization)

**Tasks**:
1. Compile all creation evidence from Steps 4-8:
   - Brand creation logs and declarations
   - Software development logs and declarations
   - Content creation logs and declarations
   - Data structuring logs and declarations
   - Patent inventor declarations
2. Create chronological timeline of all creation activities
3. Organize evidence by DEMPE function (Development, Enhancement, Maintenance, Protection, Exploitation)
4. Prepare sworn statements from all creators (confirming IOM location and activities)
5. Hash and timestamp all evidence (immutable audit trail)
6. Prepare Creation Dossier summary (executive overview of creation process)
7. Validate that no UK-based creation occurred (only IOM or IOM-contracted)

**DEMPE Activities**:
- **All DEMPE functions**: Evidence that all DEMPE occurred in IOM

**IOM Substance Evidence**:
- Complete creation logs showing IOM-based activities
- Creator declarations confirming IOM location
- Timestamps proving IOM creation dates
- IOM board approvals at key milestones
- No evidence of UK-based creation

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Creation_Dossier.md` - Comprehensive evidence package
- `Documentation/IN PROCESS/phase_7/Creation_Timeline.md` - Chronological activity log
- `Documentation/IN PROCESS/phase_7/Creator_Declarations.md` - All sworn statements compiled
- `Documentation/IN PROCESS/phase_7/DEMPE_Evidence_Matrix.md` - Evidence mapped to DEMPE functions

### Step 10: IP Registrations and Filings
**Agent**: filing-agent
**Duration**: 2-4 weeks (filing preparation and submission)

**Tasks**:
1. Prepare and file trademark applications:
   - UKIPO (UK trademarks)
   - EUIPO (EU trademarks)
   - USPTO (US trademarks) if applicable
   - Madrid Protocol (international trademarks) if applicable
   - All applications filed in name of IPCC (IOM entity)
2. File patent applications (per patent strategy from Step 8):
   - UKIPO, EPO, USPTO as applicable
   - PCT applications if international protection sought
   - All applications naming IOM employees as inventors
3. Register copyrights (if applicable):
   - UK Copyright Hub
   - US Copyright Office if applicable
   - All registrations in name of IPCC (IOM entity)
4. File design registrations (if applicable):
   - UKIPO, EUIPO for registered designs
5. Collect filing receipts and application numbers
6. Notify client of filings (fulfilling MSA obligations)

**DEMPE Activities**:
- **Protection**: All IP filed in name of IOM entity (IPCC as owner from inception)

**IOM Substance Evidence**:
- All applications filed in name of IPCC (IOM entity)
- Applicant address is IOM registered office
- Filing instructions issued by IOM directors
- Filing fees paid from IOM bank accounts
- Inventors/creators listed with IOM addresses

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Filing_Confirmations.md` - All filing receipts
- `Documentation/IN PROCESS/phase_7/Application_Numbers.md` - All reference numbers
- `Documentation/IN PROCESS/phase_7/Filing_Receipts/` - Official IP office confirmations
- `Documentation/IN PROCESS/phase_7/Filing_Summary.md` - Overview of all filings

### Step 11: IP Docketing and Recordal
**Agent**: recordal-docketing
**Duration**: 1 week (system setup and initial entries)

**Tasks**:
1. Create internal IP register for IPCC:
   - All IP assets listed (trademarks, patents, copyrights, designs, trade secrets)
   - Application numbers and filing dates recorded
   - Registration numbers (once granted)
   - Renewal and maintenance deadlines tracked
2. Set up IP docketing system (calendar alerts for deadlines)
3. Establish renewal procedures (who responsible, budget allocation)
4. Document IP portfolio management processes
5. Integrate IP register with financial systems (for amortization tracking)
6. Prepare first annual IP portfolio report

**DEMPE Activities**:
- **Maintenance**: IP portfolio managed by IOM personnel
- **Protection**: Deadlines and renewals tracked by IOM

**IOM Substance Evidence**:
- IP register maintained by IOM IP manager
- Docketing system hosted by IOM entity
- Renewal budgets approved by IOM board
- Portfolio management procedures (IOM-based)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/IP_Register.md` - Complete IP portfolio listing
- `Documentation/IN PROCESS/phase_7/Renewal_Calendar.md` - All deadlines tracked
- `Documentation/IN PROCESS/phase_7/Docketing_System_Setup.md` - Procedures documented
- `Documentation/IN PROCESS/phase_7/IP_Portfolio_Report.md` - Initial portfolio summary

### Step 12: Banking and Payment Infrastructure
**Agent**: launch-orchestrator
**Duration**: 2-3 weeks (bank onboarding, payment setup)

**Tasks**:
1. Open IOM bank accounts for IPCC:
   - Operating account (for service fees, expenses)
   - Royalty account (for licensing income) if separate
   - Complete KYC/AML with IOM bank
2. Set up payment infrastructure:
   - Invoice templates (IPCC letterhead, IOM address)
   - Payment processing (bank transfers, online payment if needed)
   - Accounting software (QuickBooks, Xero, or similar)
3. Prepare first invoices:
   - Service fees per MSA (for creation services)
   - Royalties per license agreement (if any due at launch)
4. Document payment flows (from client to IPCC)
5. Establish financial controls (dual signatory requirements, approval thresholds)
6. Brief IOM finance manager on invoicing procedures

**DEMPE Activities**:
- **Exploitation**: Commercial operations (invoicing and payment collection) managed by IOM

**IOM Substance Evidence**:
- Bank accounts in name of IPCC (IOM entity)
- Bank statements showing IOM address
- Invoices issued from IOM (IPCC letterhead, IOM address)
- Payment receipts showing IPCC as payee
- Accounting records maintained by IOM finance manager

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Bank_Account_Confirmations.md` - Account details
- `Documentation/IN PROCESS/phase_7/Payment_Infrastructure.md` - Payment procedures
- `Documentation/IN PROCESS/phase_7/First_Invoices.md` - Initial billing documentation
- `Documentation/IN PROCESS/phase_7/Financial_Controls.md` - Approval and authorization procedures

### Step 13: Contract Execution and Commercial Launch
**Agent**: launch-orchestrator
**Duration**: 1-2 weeks (contract execution, license activation)

**Tasks**:
1. Confirm all agreements are executed (signed by both parties)
2. Set effective dates for all agreements (coordination with client)
3. Activate license rights (client can now use IP under license terms)
4. Issue first invoices to client:
   - Service fees for IP creation (if applicable)
   - First royalty payment (if advance royalty or minimum guarantee)
5. Schedule first board meeting (IOM board to review launch)
6. Prepare go-live announcement (internal and client-facing)
7. Document all go-live activities (for audit trail)

**DEMPE Activities**:
- **Exploitation**: Licensing arrangement activated (IOM entity licensing to client)
- **All DEMPE functions**: Commercial operations commence with all DEMPE in IOM

**IOM Substance Evidence**:
- License effective dates (confirming IOM as licensor)
- First invoices issued by IOM entity
- Payment received by IOM entity (bank statements)
- IOM board meeting to review launch (held in IOM)
- Go-live documentation (prepared by IOM team)

**Outputs**:
- `Documentation/IN PROCESS/phase_7/Go_Live_Checklist.md` - All launch activities confirmed
- `Documentation/IN PROCESS/phase_7/Contract_Execution_Summary.md` - All agreements active
- `Documentation/IN PROCESS/phase_7/Launch_Report.md` - Go-live summary and status
- `Documentation/IN PROCESS/phase_7/First_Board_Meeting_Minutes.md` - IOM board review

### Step 14: Governance Validation
**Agent**: governance-agent
**Duration**: 2-3 hours

**Validation Checks**:
- [ ] All IP created by IOM personnel or IOM contractors (no UK-based creation)
- [ ] All creator declarations confirm IOM location
- [ ] All IP filed in name of IPCC (IOM entity as applicant)
- [ ] IOM personnel employed and onboarded (payroll, contracts, photos)
- [ ] IOM office operational (lease, utilities, photos)
- [ ] IOM bank accounts opened and operational
- [ ] First invoices issued by IOM entity
- [ ] Creation dossier complete and timestamped
- [ ] No transfer language anywhere (only creation and licensing language)
- [ ] Chain of title shows IPCC as originator from inception
- [ ] Control register updated with all Phase 7 activities
- [ ] Audit trail complete (immutable hashes and timestamps)

**Failure Actions**:
- Document deviations in governance log
- BLOCK phase completion if critical issues (e.g., UK-based creation, transfer language)
- Require governance reviewer override for any deviations

## Outputs

**Primary Deliverables:**

### Brand Identity Package
- **Templates**: N/A (creative assets)
- **Agent**: brand-studio
- **DEMPE Evidence**: Brand created by IOM personnel/contractors
- **Compliance**: Creation evidence shows IOM origin
- **Location**: `Documentation/IN PROCESS/phase_7/Brand_Assets/`

### Software IP Package
- **Templates**: N/A (code repositories)
- **Agent**: software-creation
- **DEMPE Evidence**: Software developed in IOM (git commits, declarations)
- **Compliance**: Development evidence shows IOM-based activity
- **Location**: `Documentation/IN PROCESS/phase_7/Source_Code/`

### Content IP Package
- **Templates**: N/A (content library)
- **Agent**: content-studio
- **DEMPE Evidence**: Content authored by IOM personnel/contractors
- **Compliance**: Creation evidence shows IOM origin
- **Location**: `Documentation/IN PROCESS/phase_7/Marketing_Materials/`

### Data IP Package
- **Templates**: N/A (data architecture)
- **Agent**: data-ip
- **DEMPE Evidence**: Data structured and governed in IOM
- **Compliance**: Data governance shows IOM control
- **Location**: `Documentation/IN PROCESS/phase_7/Data_IP_Structure.md`

### Patent Applications
- **Templates**: N/A (patent specifications)
- **Agent**: patentability, filing-agent
- **DEMPE Evidence**: Inventors are IOM employees
- **Compliance**: Applications filed in name of IOM entity
- **Location**: `Documentation/IN PROCESS/phase_7/Patent_Applications/`

### Creation Dossier
- **Template**: `templates/phase_7/Creation_Dossier.md`
- **Agent**: creation-dossier
- **DEMPE Evidence**: Comprehensive evidence of IOM creation
- **Compliance**: No UK-based creation, only IOM
- **Location**: `Documentation/IN PROCESS/phase_7/Creation_Dossier.md`

### IP Registration Confirmations
- **Templates**: N/A (IP office receipts)
- **Agent**: filing-agent
- **DEMPE Evidence**: All IP filed in name of IOM entity
- **Compliance**: Filings show IPCC as owner from inception
- **Location**: `Documentation/IN PROCESS/phase_7/Filing_Receipts/`

### IP Register
- **Template**: `templates/phase_7/IP_Register.md`
- **Agent**: recordal-docketing
- **DEMPE Evidence**: IP portfolio managed in IOM
- **Compliance**: Register maintained by IOM IP manager
- **Location**: `Documentation/IN PROCESS/phase_7/IP_Register.md`

### Staff Onboarding Records
- **Templates**: N/A (employment contracts, photos)
- **Agent**: launch-orchestrator
- **DEMPE Evidence**: IOM personnel employed
- **Compliance**: Employment contracts show IOM workplace
- **Location**: `Documentation/IN PROCESS/phase_7/Staff_Onboarding_Records.md`

### Premises Documentation
- **Templates**: N/A (lease, photos, utility bills)
- **Agent**: launch-orchestrator
- **DEMPE Evidence**: IOM office operational
- **Compliance**: Photos and bills show IOM premises occupied
- **Location**: `Documentation/IN PROCESS/phase_7/Premises_Documentation.md`

### Bank Account Confirmations
- **Templates**: N/A (bank letters, statements)
- **Agent**: launch-orchestrator
- **DEMPE Evidence**: IOM bank accounts operational
- **Compliance**: Accounts in name of IOM entity
- **Location**: `Documentation/IN PROCESS/phase_7/Bank_Account_Confirmations.md`

### Launch Report
- **Template**: `templates/phase_7/GoLive_Readme.md`
- **Agent**: launch-orchestrator
- **DEMPE Evidence**: All operations launched from IOM
- **Compliance**: Go-live confirms IOM-based structure
- **Location**: `Documentation/IN PROCESS/phase_7/Launch_Report.md`

**Governance Artifacts:**
- Control register entries (multiple entries for all Phase 7 activities)
- Audit log entries with SHA256 hashes (creation dossier, filings, launch)
- Governance cover sheet (attached on completion)
- IOM board meeting minutes (quarterly meetings during Phase 7)
- Creator declarations (all signed and timestamped)

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **IP Creation**:
   - [ ] All IP created by IOM personnel or IOM contractors
   - [ ] Creator declarations obtained from all creators
   - [ ] Creation dossier compiled and timestamped
   - [ ] No UK-based creation occurred
   - [ ] Chain of title shows IPCC as originator (not transferee)

2. **IP Registration**:
   - [ ] All trademark applications filed (with receipts)
   - [ ] All patent applications filed (if applicable, with receipts)
   - [ ] Copyright registrations completed (if applicable)
   - [ ] Design registrations filed (if applicable)
   - [ ] All filings in name of IPCC (IOM entity)
   - [ ] IP register compiled and up to date
   - [ ] Renewal calendar established

3. **IOM Substance**:
   - [ ] IOM personnel employed and onboarded (contracts, payroll, photos)
   - [ ] IOM office premises operational (lease, utilities, photos)
   - [ ] IOM bank accounts opened and operational
   - [ ] IOM board meetings held (with minutes and photos)
   - [ ] IOM operational expenditure documented (payroll, rent, services)

4. **Commercial Operations**:
   - [ ] All agreements executed and effective
   - [ ] License rights activated (client can use IP)
   - [ ] First invoices issued by IOM entity
   - [ ] Payment infrastructure operational
   - [ ] Accounting and financial controls established

5. **DEMPE Evidence**:
   - [ ] Development: All creation occurred in IOM
   - [ ] Enhancement: Versioning and improvement processes established in IOM
   - [ ] Maintenance: Ongoing management procedures documented (IOM-based)
   - [ ] Protection: IP filings in name of IOM entity, legal counsel instructed by IOM
   - [ ] Exploitation: Licensing and invoicing managed by IOM entity

6. **Compliance**:
   - [ ] No transfer language anywhere (only creation and licensing)
   - [ ] GAAR defense: Commercial operations launched (substance over form)
   - [ ] CFC compliance: Economic substance in IOM (people, premises, expenditure)
   - [ ] DPT defense: Commercial arrangements operational
   - [ ] BEPS alignment: DEMPE = value creation = IOM
   - [ ] ESR compliance: People, premises, process, proof all documented

7. **Governance**:
   - [ ] Governance cover sheets attached to all key documents
   - [ ] Control register updated with all Phase 7 activities
   - [ ] Audit trail complete (immutable timestamps and hashes)
   - [ ] Human reviewer approval obtained (Governance Reviewer)
   - [ ] No BLOCKING deviations

8. **Quality**:
   - [ ] All documents professional quality
   - [ ] No placeholder text or TODOs
   - [ ] Specific names, dates, amounts (not vague)
   - [ ] Evidence references complete
   - [ ] Creation dossier audit-ready

**Approval Authority**: IPCC Director (IOM) and Governance Reviewer must approve before `/ipcc complete phase 7`

## Gate Blockers

**This phase CANNOT proceed if:**
- ❌ Any IP created in UK (not IOM)
- ❌ Creator declarations missing or incomplete
- ❌ IP filings not in name of IPCC (IOM entity)
- ❌ IOM personnel not employed or onboarded
- ❌ IOM office not operational
- ❌ IOM bank accounts not opened
- ❌ First invoices not issued
- ❌ Transfer language present anywhere
- ❌ Chain of title shows transfer (not creation)
- ❌ Previous phase not completed

**Remediation**: Fix issues and re-run `/ipcc governance-check` before retry

## Next Phase Handoff

**Phase 8 (Governance, ESR & Audit Trail) requires:**
- Creation dossier from Phase 7
- IP register from Phase 7
- Staff onboarding records from Phase 7
- Premises documentation from Phase 7
- Bank account confirmations from Phase 7
- Launch report from Phase 7
- IOM board meeting minutes from Phase 7
- First invoices and payment records from Phase 7

**IOM Personnel Continuity**:
- IOM personnel continue in Phase 8 (ongoing employment)
- IOM office continues (ongoing occupancy)
- IOM board meetings continue (quarterly cadence)
- IOM operations continue (ongoing commercial activity)

**Critical Handoff Items**:
- ESR evidence baseline established (people, premises, process, proof)
- Quarterly ESR evidence collection procedures documented
- Ongoing DEMPE allocation maintained (all functions remain in IOM)
- Audit trail active (ongoing logging and timestamping)

---

**Phase 7 Status**: Implementation and go-live complete
**Next Phase**: Phase 8 — Governance, ESR & Audit Trail
**Estimated Duration**: 6-12 weeks
**Key Milestone**: IP created, registered, and commercially operational (all in IOM)
