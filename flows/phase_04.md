# Phase 4 — Legal Documentation Drafting

## Overview

**Objective**: Draft execution-ready legal documentation establishing IPCC as IP creator and owner, UK client as licensee, with comprehensive governance framework ensuring all DEMPE rights and obligations allocated to Isle of Man entities.

**Duration**: 25-40 hours

**Critical Success Factors**:
- All contracts use **creation language** (IPCC creates/owns), never transfer language
- Chain of title starts with IPCC as originator, not UK entity as transferor
- DEMPE rights and obligations explicitly assigned to IPCC IOM in all agreements
- Royalty and service fee terms align with Phase 3 pricing memorandum (arm's-length)
- Data protection agreements (DPAs) comply with GDPR/UK GDPR/IOM DPA
- Board resolutions and governance documents executed by IOM-resident directors
- All signature authority rests with IOM directors, not UK personnel
- Documentation audit trail supports ESR compliance (substance evidence)

## Prerequisites

**Required Inputs:**
- IP Concept Blueprint from Phase 3 (defines IP scope and structure)
- DEMPE Allocation Matrix from Phase 3 (assigns functions to IOM personnel)
- Pricing Memorandum from Phase 3 (royalty rates, service fees, benchmarking)
- Financial Model from Phase 3 (economics, payment terms, projections)
- TP Policy Draft from Phase 3 (intercompany transaction framework)
- Client entity details from Phase 1 (UK company information, directors, registered office)
- IPCC entity details: IOM company registration, directors, registered office, bank details

**Required Access:**
- Supabase: Read/write access for document storage and version control
- IPCC legal templates library (contract precedents, governance templates)
- UK Companies House: Verify client entity details
- IOM Registry: Verify IPCC entity details and director appointments

**Required Personnel:**
- IOM Legal Counsel (IPCC) - lead contract drafter and reviewer
- IOM Commercial Manager (IPCC) - commercial terms negotiation
- IOM Finance Director (IPCC) - financial terms review and approval
- IOM Company Secretary (IPCC) - board resolutions, governance documentation, statutory compliance
- UK Client Legal Counsel - review on behalf of licensee
- Data Protection Officer (IPCC/IOM) - DPA/IDTA review and GDPR compliance

**Pre-Phase Checklist:**
- [ ] Phase 3 completed and approved (pricing and structure finalized)
- [ ] IPCC IOM entity incorporated and registered (or existing entity confirmed)
- [ ] IOM directors appointed and resident in IOM
- [ ] UK client entity details verified (company number, registered office, directors)
- [ ] Signature authority matrix defined (who signs for IPCC, who signs for UK client)
- [ ] Banking arrangements in place (IOM bank account for royalty receipts)

## Agents

This phase deploys the following agents:

### contract-drafting (`contract-drafting`)
- **Role**: Draft service agreements, NDAs, and intercompany agreements (non-IP)
- **Category**: legal
- **Estimated Time**: 10-12 hours
- **Reads**: `Documentation/COMPLETED/phase_3/Financial_Model_Royalty_v1.xlsx`, `Documentation/COMPLETED/phase_3/DEMPE_Allocation_Matrix.xlsx`
- **Writes**: `Documentation/IN PROCESS/phase_4/MSA_IP_Creation.md`, `Documentation/IN PROCESS/phase_4/NDA_Mutual.md`, `Documentation/IN PROCESS/phase_4/Service_Agreement_AI_Co.md` (if Model A)
- **DEMPE Focus**: Maintenance and Enhancement (service agreements define IOM entity obligations)
- **IOM Validation**: Confirms IPCC IOM is service provider, UK is recipient; services genuinely delivered by IOM personnel

### licence-drafting (`licence-drafting`)
- **Role**: Draft IP licensing agreements (IPCC IOM → UK client outbound license)
- **Category**: legal
- **Estimated Time**: 10-12 hours
- **Reads**: `Documentation/COMPLETED/phase_3/IP_Concept_Blueprint.md`, `Documentation/COMPLETED/phase_3/Pricing_Memorandum.md`, `Documentation/COMPLETED/phase_3/TP_Policy_Draft.md`
- **Writes**: `Documentation/IN PROCESS/phase_4/Outbound_Licence_Agreement.md`
- **DEMPE Focus**: Exploitation (licensing is core exploitation activity)
- **IOM Validation**: Confirms IPCC IOM is licensor (owner), UK is licensee; no transfer/assignment language; IPCC retains all DEMPE rights

### chain-of-title (`chain-of-title`)
- **Role**: Document IP chain of title demonstrating IPCC as originator
- **Category**: legal
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_3/IP_Concept_Blueprint.md`, `Documentation/IN PROCESS/phase_4/Outbound_Licence_Agreement.md`
- **Writes**: `Documentation/IN PROCESS/phase_4/Chain_of_Title_Report.md`, `Documentation/IN PROCESS/phase_4/IP_Register_Updated.xlsx`
- **DEMPE Focus**: Protection (chain of title supports ownership claim)
- **IOM Validation**: Chain starts with IPCC creation/development in IOM, not UK transfer; registers show IPCC as first owner

### dpa-idta (`dpa-idta`)
- **Role**: Draft data processing agreements (DPA) and International Data Transfer Agreements (IDTA)
- **Category**: legal
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_1/Business_Case_Memo.md` (to understand data flows), `Documentation/COMPLETED/phase_3/IP_Concept_Blueprint.md`
- **Writes**: `Documentation/IN PROCESS/phase_4/DPA_IPCC_to_UK.md`, `Documentation/IN PROCESS/phase_4/IDTA_IOM_UK.md`, `Documentation/IN PROCESS/phase_4/DPIA_Summary.md`
- **DEMPE Focus**: Protection (data protection supports IP protection)
- **IOM Validation**: IPCC IOM is data controller/processor with GDPR obligations; data processing agreements reflect IOM control

### governance-agent (Cross-Cutting)
- **Role**: Validate all legal documentation for compliance, substance, and DEMPE alignment
- **Category**: governance
- **Estimated Time**: 5-7 hours
- **Checks**: Creation language (not transfer), DEMPE in IOM, chain of title starts with IPCC, signature authority with IOM directors, arm's-length pricing reflected in contracts
- **Blocks**: If transfer language present, UK positioned as transferor/owner, non-arm's-length pricing, missing DEMPE obligations, or IOM substance not evidenced
- **Approvals**: Required before phase completion; generates governance cover sheet

## Workflow Steps

### Step 1: IP Licensing Agreement (Outbound: IPCC → UK Client)

**Agent**: licence-drafting
**Duration**: 10-12 hours

**Tasks**:
1. Draft comprehensive IP licensing agreement using creation language:
   - Recitals state: "IPCC has created and owns the IP" (not "IPCC has acquired" or "Client has transferred")
   - Grant clause: "IPCC hereby grants to Licensee a [exclusive/non-exclusive] license..."
   - Ownership clause: "IPCC retains all right, title, and interest in the IP"
2. Define IP scope: Specific IP assets licensed (trademarks, software, designs, data, algorithms - reference IP Register)
3. Define license terms:
   - Territory: UK, or specific countries
   - Term: perpetual or fixed term (e.g., 5 years renewable)
   - Exclusivity: exclusive or non-exclusive
   - Permitted uses: specific business purposes (e.g., "manufacturing and sale of [products] in the Territory")
   - Restrictions: no sublicensing without consent, no modification, no reverse engineering
4. Royalty terms (aligned with Phase 3 Pricing Memorandum):
   - Royalty base: "X% of Net Sales" or "£X per unit" (specific definition of Net Sales)
   - Payment terms: quarterly in arrears, 30 days from quarter end
   - Currency: GBP, EUR, or USD
   - Minimum guarantees (if any): £X annually
   - Audit rights: IPCC may audit Licensee's books annually with 30 days' notice
5. DEMPE allocation in license:
   - Development/Enhancement: IPCC IOM retains all rights; Licensee may suggest improvements but IPCC decides
   - Maintenance: IPCC IOM responsible for maintaining IP (bug fixes, updates)
   - Protection: IPCC IOM responsible for registrations, renewals, enforcement; Licensee must notify IPCC of infringements
   - Exploitation: IPCC IOM controls exploitation strategy; Licensee exploits only under license terms
6. Performance obligations:
   - Licensee obligations: pay royalties, maintain records, use IP only as permitted, protect confidentiality
   - IPCC obligations: maintain IP, provide updates/support (if agreed), not license to competitors in Territory (if exclusive)
7. Intellectual property improvements:
   - Licensee-generated improvements: owned by IPCC (license back to Licensee on same terms)
   - IPCC-generated enhancements: licensed to Licensee automatically (no additional royalty, or specified additional fee)
8. Termination provisions:
   - Termination for cause: breach, insolvency, failure to pay royalties
   - Termination for convenience: by IPCC on 90 days' notice (if non-exclusive), or by mutual agreement
   - Effects of termination: Licensee ceases use, returns/destroys materials, accrued royalties remain due
9. Representations and warranties:
   - IPCC warrants: owns IP, has right to license, IP does not infringe third-party rights (to best knowledge)
   - Licensee warrants: will use IP lawfully, will pay royalties, will maintain confidentiality
10. Indemnification and liability:
    - IPCC indemnifies Licensee for IP infringement claims (subject to caps)
    - Licensee indemnifies IPCC for misuse of IP or breach of license terms
    - Liability caps: typically limited to royalties paid in prior 12 months
11. Governing law and jurisdiction: IOM law, IOM courts (or English law, English courts - negotiate)
12. Signature blocks: IPCC signed by IOM director(s), UK client signed by authorized UK director

**DEMPE Activities**:
- **Exploitation**: Licensing agreement is primary exploitation mechanism; IOM Commercial Manager negotiates and signs
- **Protection**: License terms protect IPCC ownership and prevent unauthorized use
- **Enhancement**: License addresses improvement ownership (IPCC retains)

**IOM Substance Evidence**:
- **Negotiation**: License negotiated by IOM Commercial Manager (email trail, meeting minutes from IOM)
- **Approval**: IOM Board approves license terms (board resolution dated, signed by IOM directors in IOM)
- **Execution**: Signed by IOM director at IPCC IOM office (signature block includes IOM address)
- **Royalty Collection**: Royalties paid to IOM bank account (bank details in license)
- **Performance**: IPCC IOM personnel deliver on license obligations (maintenance, updates)

**Outputs**:
- `Documentation/IN PROCESS/phase_4/Outbound_Licence_Agreement.md` - Full draft license (20-30 pages typical)
- `Documentation/IN PROCESS/phase_4/License_Summary_Terms.xlsx` - Summary of key terms for client review

**Validation Checks**:
- [ ] Creation language throughout (IPCC "has created and owns", not "has acquired")
- [ ] IPCC identified as licensor (owner), UK as licensee (not owner)
- [ ] All DEMPE functions retained by IPCC or explicitly allocated in license
- [ ] Royalty terms match Phase 3 Pricing Memorandum (arm's-length)
- [ ] Signature authority with IOM director(s)
- [ ] IOM bank account for royalty payments
- [ ] No transfer, assignment, or sale language

### Step 2: Service Agreements (if Model A: AI Co, Marketing Co)

**Agent**: contract-drafting
**Duration**: 6-8 hours (if applicable)

**Tasks** (if Model A structure with separate service cells):
1. Draft service agreements: IOM service entity (AI Co or Marketing Co) → UK client (or external customers)
2. Define services:
   - AI Co: AI/ML model development, training, deployment, API services
   - Marketing Co: Brand strategy, content creation, marketing campaigns, analytics
3. Service levels (SLAs):
   - Deliverables: specific outputs (e.g., "AI model trained to X accuracy", "10 blog posts per month")
   - Timelines: delivery schedules (e.g., quarterly updates)
   - Quality standards: acceptance criteria (e.g., "95% uptime for API")
   - KPIs: measurable performance indicators (e.g., "response time < 200ms")
4. Pricing (aligned with Phase 3 service fee schedule):
   - Cost-plus: direct costs + X% markup (e.g., 8% for routine services)
   - Fixed fee: £X per month or per deliverable
   - Payment terms: monthly in advance or arrears, 14 days
5. Personnel:
   - Services delivered by IOM personnel employed by IOM service entity
   - UK personnel may assist but IOM team leads and controls
   - Timesheets tracked and invoiced
6. IP ownership:
   - Service outputs owned by IOM service entity (or by IPCC Core if PCC structure)
   - Client receives license to use outputs (not ownership)
7. Termination: 90 days' notice, or immediate for breach
8. Governing law: IOM law (or English law if negotiated)
9. Signature: IOM service entity director signs

**DEMPE Activities**:
- **Maintenance/Enhancement**: If services relate to IP maintenance or enhancement, performed by IOM team
- **Exploitation**: If services relate to commercialization/marketing, directed by IOM Commercial team

**IOM Substance Evidence**:
- **Service Delivery**: Timesheets show IOM employees delivered services
- **Invoicing**: Invoices issued from IOM entity with IOM address and bank account
- **Performance Reports**: KPI tracking and client satisfaction surveys prepared by IOM team
- **Contracts Signed in IOM**: Service agreements signed by IOM-resident director

**Outputs** (if applicable):
- `Documentation/IN PROCESS/phase_4/Service_Agreement_AI_Co.md` - AI services agreement
- `Documentation/IN PROCESS/phase_4/Service_Agreement_Marketing_Co.md` - Marketing services agreement
- `Documentation/IN PROCESS/phase_4/SLA_Schedule.xlsx` - Detailed SLA terms and KPIs

**Validation Checks**:
- [ ] Services genuinely delivered by IOM personnel (not UK personnel re-badged)
- [ ] Service fees arm's-length (cost-plus methodology per Phase 3)
- [ ] IOM entity positioned as service provider, UK as recipient
- [ ] IP created through services owned by IOM entity
- [ ] Signature authority with IOM director

### Step 3: Master Services Agreement for IP Creation (IPCC Internal or IPCC ↔ UK for Implementation Support)

**Agent**: contract-drafting
**Duration**: 4-6 hours

**Tasks**:
1. Draft Master Services Agreement (MSA) governing IP creation activities:
   - If IPCC engages UK personnel to assist with IP creation: IPCC (principal) ← UK entity (agent/subcontractor)
   - Key principle: UK personnel work under IPCC direction and control; IP created belongs to IPCC
2. Define creation services:
   - Software development: UK developers code under IPCC specifications
   - Design work: UK designers create under IPCC creative direction
   - Content creation: UK writers produce content under IPCC editorial control
3. IP assignment clause (critical):
   - "All work product created by Service Provider [UK entity] in performance of this Agreement shall be owned by IPCC from the moment of creation."
   - "Service Provider hereby assigns (and shall procure that its employees assign) all IP rights in work product to IPCC."
   - "Service Provider warrants that all employees have signed IP assignment agreements."
4. Control and direction:
   - IPCC IOM personnel provide specifications, approve deliverables, control project direction
   - UK personnel execute under IPCC supervision (IPCC retains DEMPE control, UK performs routine implementation)
5. Pricing: cost-plus or fixed fee (arm's-length for routine implementation services)
6. Termination: 30 days' notice
7. Governing law: IOM law or English law
8. Signature: IPCC IOM director signs

**DEMPE Activities**:
- **Development**: IPCC IOM team directs development; UK team implements under IOM control
- **Enhancement**: IPCC IOM team controls enhancement roadmap and priorities
- **Protection**: IP created under MSA owned by IPCC from inception (assignment clause)

**IOM Substance Evidence**:
- **Direction**: IPCC IOM personnel provide specifications, briefs, approval (documented in emails, project management tools)
- **Decision-Making**: IPCC IOM directors approve budgets, timelines, deliverables (board minutes, approval memos)
- **Ownership**: MSA assigns all IP to IPCC; IPCC holds copyright registrations

**Outputs**:
- `Documentation/IN PROCESS/phase_4/MSA_IP_Creation.md` - Master services agreement with IP assignment

**Validation Checks**:
- [ ] IP assignment clause assigns all work product to IPCC from creation
- [ ] IPCC positioned as principal/controller, UK as subcontractor/implementer
- [ ] IPCC IOM personnel provide direction and control (DEMPE retained in IOM)
- [ ] Pricing arm's-length for routine implementation services
- [ ] Signature authority with IPCC IOM director

### Step 4: Data Processing Agreements (DPA) and International Data Transfer Agreements (IDTA)

**Agent**: dpa-idta
**Duration**: 7-10 hours

**Tasks**:
1. Analyze data flows:
   - Personal data: customer data, employee data, user data processed by IPCC and/or UK client
   - Data transfers: IOM ↔ UK, IOM ↔ other jurisdictions
   - Processing activities: software/SaaS operation, marketing, analytics, HR
2. Draft Data Processing Agreement (DPA):
   - Parties: IPCC IOM (data controller or processor), UK client (data controller or processor)
   - Roles: Define who is controller vs processor for each processing activity
   - Processing purposes: specific purposes (e.g., "operation of licensed software", "marketing analytics")
   - Data types: categories of personal data (e.g., "customer contact details, transaction history")
   - Data subject rights: obligations to respond to access requests, deletion requests, etc.
   - Security measures: technical and organizational measures (encryption, access controls, audits)
   - Sub-processors: list of sub-processors (if any) and approval mechanism
   - Data breach notification: obligations to notify within 72 hours
   - Liability and indemnification: allocation of GDPR liability
   - Governing law: UK GDPR or IOM DPA (Data Protection Act 2018 IOM)
3. Draft International Data Transfer Agreement (IDTA):
   - UK ICO IDTA template (for UK ↔ IOM transfers under UK GDPR)
   - EU SCCs (Standard Contractual Clauses) if EU data involved
   - Transfer Impact Assessment (TIA): assess IOM data protection adequacy and risks
   - Additional safeguards: encryption, access controls, audit rights
4. Conduct Data Protection Impact Assessment (DPIA):
   - Identify high-risk processing (large-scale, sensitive data, automated decision-making)
   - Assess necessity and proportionality of processing
   - Identify risks to data subjects (data breaches, unauthorized access, misuse)
   - Mitigation measures: technical safeguards, policies, training
   - Consult Data Protection Officer (DPO) or IOM Supervisory Authority if needed
5. Document consent mechanisms (if applicable):
   - Cookie consent for website analytics
   - Marketing consent for email campaigns
   - Terms of service and privacy policy references
6. GDPR compliance checklist:
   - Lawful basis for processing (consent, contract, legitimate interest)
   - Data minimization (collect only necessary data)
   - Purpose limitation (use data only for stated purposes)
   - Retention limits (delete data after retention period)
   - Data subject rights (access, rectification, erasure, portability, objection)

**DEMPE Activities**:
- **Protection**: DPAs protect IP by securing data processing and preventing unauthorized use
- **Exploitation**: Lawful data processing enables commercial exploitation of IP (e.g., SaaS operation, marketing)

**IOM Substance Evidence**:
- **Data Controller**: IPCC IOM is data controller with GDPR/DPA obligations (not UK entity)
- **DPO**: IPCC employs Data Protection Officer in IOM or engages IOM-based DPO service
- **Policies**: Data protection policies approved by IPCC IOM Board
- **Training**: IOM employees trained on GDPR compliance (training records)
- **Audits**: IPCC conducts data protection audits (audit reports)

**Outputs**:
- `Documentation/IN PROCESS/phase_4/DPA_IPCC_to_UK.md` - Data processing agreement
- `Documentation/IN PROCESS/phase_4/IDTA_IOM_UK.md` - International data transfer agreement (UK ICO template or EU SCCs)
- `Documentation/IN PROCESS/phase_4/DPIA_Summary.md` - Data protection impact assessment summary
- `Documentation/IN PROCESS/phase_4/GDPR_Compliance_Checklist.xlsx` - GDPR compliance tracker

**Validation Checks**:
- [ ] DPA complies with GDPR/UK GDPR/IOM DPA
- [ ] Roles clearly defined (controller vs processor)
- [ ] Data transfers covered by IDTA or adequacy decision
- [ ] DPIA conducted for high-risk processing
- [ ] Consent mechanisms documented (if consent is lawful basis)
- [ ] IPCC IOM positioned as data controller/processor with GDPR obligations

### Step 5: Chain of Title Documentation

**Agent**: chain-of-title
**Duration**: 7-10 hours

**Tasks**:
1. Document IP chain of title demonstrating IPCC as originator:
   - For new IP: IPCC creates IP (development in IOM by IOM personnel)
   - For existing UK IP (if any): Avoid transfer if possible; if unavoidable, document limited novation or treat as prior art/inspiration (IPCC creates new IP inspired by UK concept)
2. Compile chain of title evidence:
   - Creation records: project initiation docs, development logs, design files (created by IOM team)
   - Copyright claims: copyright notices on software, content, designs (© IPCC [year])
   - Trademark applications: IPCC as applicant (filing receipts from IOM)
   - Patent applications (if any): IPCC as applicant, IOM inventors named (if IOM-based inventors)
   - Employment agreements: IP assignment clauses in IOM employee contracts (all IP created by employees assigned to IPCC)
   - Contractor agreements: IP assignment clauses in contracts with UK or third-party contractors (work product assigned to IPCC from creation)
3. Update IP Register:
   - Add all IP assets created/owned by IPCC
   - Record registration numbers, filing dates, jurisdictions
   - Track renewal dates and maintenance fees
   - Document licensing arrangements (IPCC → UK outbound license)
4. Prepare Chain of Title Report:
   - Narrative: "IPCC created the IP through development activities in the Isle of Man, performed by IOM-based personnel under IOM director supervision and control."
   - Timeline: key dates (project start, development milestones, first use, registration filing)
   - Evidence summary: list of supporting documents (employment contracts, project files, filing receipts)
   - Risk assessment: any gaps or risks in chain of title (e.g., unclear ownership of pre-existing materials)
   - Remediation: actions to strengthen chain (e.g., obtain confirmatory assignments, register copyrights)
5. Avoid transfer language:
   - Do NOT document: "UK client transferred IP to IPCC"
   - Instead document: "IPCC created IP using IOM resources and personnel; UK client licensed IP from IPCC"

**DEMPE Activities**:
- **Protection**: Chain of title protects IP ownership claim and supports enforcement
- **Development**: Chain demonstrates IOM development activities

**IOM Substance Evidence**:
- **Creation Records**: Project files, development logs, design documents created by IOM team (file metadata, version control commits by IOM employees)
- **Personnel**: Employment contracts and assignment agreements for IOM employees
- **Filings**: Trademark and patent applications filed by IPCC IOM (applicant address in IOM)
- **Registrations**: Certificates showing IPCC as registered owner

**Outputs**:
- `Documentation/IN PROCESS/phase_4/Chain_of_Title_Report.md` - Comprehensive chain of title analysis
- `Documentation/IN PROCESS/phase_4/IP_Register_Updated.xlsx` - Updated IP register with all assets
- `Documentation/IN PROCESS/phase_4/IP_Evidence_Dossier/` - Folder of supporting documents (copies of filings, employment contracts, creation records)

**Validation Checks**:
- [ ] Chain of title starts with IPCC creation (not UK transfer)
- [ ] No transfer/assignment language from UK to IPCC
- [ ] Creation records evidence IOM development
- [ ] IP assignments from employees/contractors to IPCC present
- [ ] IP Register shows IPCC as owner
- [ ] Registrations (if any) in name of IPCC

### Step 6: Governance Documentation (Board Resolutions, Shareholder Instruments)

**Agent**: contract-drafting (with governance-agent oversight)
**Duration**: 5-7 hours

**Tasks**:
1. Draft IPCC IOM Board Resolutions:
   - **Resolution 1: Approval of IP Creation Programme**: Board approves IP development project, budget, personnel allocation
   - **Resolution 2: Approval of Licensing Strategy**: Board approves licensing to UK client, royalty terms, territory
   - **Resolution 3: Approval of Service Agreements** (if Model A): Board approves service terms and fees
   - **Resolution 4: Execution Authority**: Board authorizes named director(s) to sign agreements on behalf of IPCC
   - **Resolution 5: Opening IOM Bank Account**: Board authorizes opening IOM bank account for royalty receipts
   - Each resolution: dated, signed by IOM directors present at board meeting in IOM, meeting held at IOM premises
2. Draft Shareholder Instruments (if PCC Model A):
   - Cell Creation Resolution: Shareholder(s) approve creation of Cells (AI Co, Marketing Co) within PCC Core
   - Cell Asset Allocation: Allocate specific IP assets to specific Cells
   - Dividend Policy: Define dividend distribution from Cells to Core
3. Update Corporate Registers:
   - Register of Directors: confirm IOM-resident directors appointed
   - Register of Shareholders: confirm shareholding structure
   - Register of Charges: register any security interests (if financing involved)
4. Prepare Board Meeting Minutes:
   - Minutes of board meeting(s) documenting:
     - Attendance: IOM directors present in IOM
     - Agenda: IP creation, licensing, service agreements, budget approval
     - Resolutions passed: numbered resolutions as above
     - Signature: minutes signed by IOM Chair and IOM Secretary
5. Document governance evidence:
   - Photos: photos of board meeting in IOM (directors seated at IPCC IOM office)
   - Attendance register: signed register of attendees with IOM addresses
   - Meeting pack: agenda, financial projections, contract summaries reviewed by board

**DEMPE Activities**:
- **All DEMPE functions**: Board resolutions evidence that IOM Board controls all DEMPE decisions (development budget, licensing strategy, service terms)

**IOM Substance Evidence**:
- **Process (ESR Requirement 3)**: Board meetings held in IOM demonstrate decision-making in IOM
- **People**: Directors are IOM-resident (director register, passport copies, utility bills as evidence of residence)
- **Premises**: Board meetings held at IPCC IOM office (meeting location documented, photos)
- **Proof**: Board minutes and resolutions are immutable audit trail of IOM control

**Outputs**:
- `Documentation/IN PROCESS/phase_4/Board_Resolution_IP_Creation_Programme.md` - Resolution approving IP project
- `Documentation/IN PROCESS/phase_4/Board_Resolution_Licensing_Strategy.md` - Resolution approving licensing
- `Documentation/IN PROCESS/phase_4/Board_Resolution_Execution_Authority.md` - Resolution authorizing signatures
- `Documentation/IN PROCESS/phase_4/Board_Minutes_2025-XX-XX.md` - Minutes of IOM board meeting
- `Documentation/IN PROCESS/phase_4/Corporate_Register_Updates.xlsx` - Updated director/shareholder registers

**Validation Checks**:
- [ ] Board resolutions demonstrate IOM Board controls DEMPE decisions
- [ ] Resolutions dated and signed by IOM directors in IOM
- [ ] Board meeting held at IOM premises (location documented)
- [ ] Execution authority delegated to IOM directors (not UK personnel)
- [ ] Corporate registers updated and accurate

### Step 7: Governance Validation

**Agent**: governance-agent
**Duration**: 5-7 hours

**Validation Checks**:
- [ ] All legal documents have complete YAML front matter with document_type: agreement|resolution|memo|report
- [ ] **Creation language throughout** (IPCC creates/owns, not acquires/receives transfer from UK)
- [ ] **IPCC positioned as licensor** (owner), UK as licensee in all IP agreements
- [ ] **DEMPE rights/obligations assigned to IPCC IOM** in all agreements (not UK)
- [ ] **Royalty and service fee terms align with Phase 3 Pricing Memorandum** (arm's-length)
- [ ] **Signature authority with IOM directors** (not UK personnel)
- [ ] **IOM bank account** for royalty/fee receipts (not UK bank account)
- [ ] **Chain of title starts with IPCC** (not UK transfer)
- [ ] **Board resolutions evidence IOM decision-making** (board meetings in IOM, IOM directors approve)
- [ ] **DPAs comply with GDPR/UK GDPR/IOM DPA**
- [ ] **Commercial purpose section** present in all major documents (licensing, service agreements)
- [ ] **Substance evidence documented**: IOM personnel deliver services, IOM directors sign, IOM board approves
- [ ] Compliance frameworks addressed:
   - **GAAR**: Contracts reflect genuine commercial arrangements (not artificial)
   - **CFC**: IPCC IOM performs DEMPE functions (evidenced in contracts)
   - **DPT**: UK entity appropriately remunerated as licensee (not under-remunerated)
   - **BEPS**: Contracts align DEMPE with value creation location (IOM)
   - **ESR**: Contracts evidence IOM people, premises, process (board meetings, signatures, bank accounts)

**Failure Actions**:
- If transfer language present (UK → IPCC): **BLOCK** (contradicts IPCC-as-originator model)
- If DEMPE obligations assigned to UK: **BLOCK** (contradicts IOM DEMPE allocation)
- If non-arm's-length pricing: **BLOCK** (CFC/DPT/TP risk)
- If UK personnel have signature authority: **BLOCK** (contradicts IOM control)
- If chain of title shows UK as originator: **BLOCK** (undermines IPCC ownership claim)
- If DPAs non-compliant: **BLOCK** (GDPR risk)
- Document all deviations in governance log
- Require governance reviewer override for any critical deviations
- Generate governance cover sheet on completion

## Outputs

**Primary Deliverables:**

### Outbound Licence Agreement (IPCC IOM → UK Client)
- **Template**: `templates/phase_4/Outbound_Licence_Agreement.md`
- **Agent**: licence-drafting
- **DEMPE Evidence**: IPCC is licensor (exploitation), UK is licensee; IPCC retains all DEMPE rights
- **Compliance**: Arm's-length royalty terms (BEPS, CFC, DPT); creation language (GAAR)
- **Location**: `Documentation/IN PROCESS/phase_4/Outbound_Licence_Agreement.md`

### Master Services Agreement (IP Creation)
- **Template**: `templates/phase_4/MSA_IP_Creation.md`
- **Agent**: contract-drafting
- **DEMPE Evidence**: IPCC IOM controls development; UK implements under IOM direction; IP assigned to IPCC from creation
- **Compliance**: IPCC as principal (DEMPE in IOM), UK as subcontractor (routine implementation)
- **Location**: `Documentation/IN PROCESS/phase_4/MSA_IP_Creation.md`

### Service Agreements (if Model A)
- **Template**: `templates/phase_4/Service_Agreement_Template.md`
- **Agent**: contract-drafting
- **DEMPE Evidence**: IOM service entities deliver services (maintenance, enhancement, marketing)
- **Compliance**: Arm's-length service fees (cost-plus), IOM personnel deliver
- **Location**: `Documentation/IN PROCESS/phase_4/Service_Agreement_AI_Co.md`, `Service_Agreement_Marketing_Co.md`

### Data Processing Agreement (DPA)
- **Template**: `templates/phase_4/DPA_Template.md`
- **Agent**: dpa-idta
- **DEMPE Evidence**: IPCC IOM is data controller/processor with GDPR obligations
- **Compliance**: GDPR/UK GDPR/IOM DPA compliant; DPIA conducted
- **Location**: `Documentation/IN PROCESS/phase_4/DPA_IPCC_to_UK.md`

### International Data Transfer Agreement (IDTA)
- **Template**: UK ICO IDTA template or EU SCCs
- **Agent**: dpa-idta
- **DEMPE Evidence**: IPCC IOM controls data transfers
- **Compliance**: UK GDPR/EU GDPR compliant data transfer mechanism
- **Location**: `Documentation/IN PROCESS/phase_4/IDTA_IOM_UK.md`

### Chain of Title Report
- **Template**: `templates/phase_4/Chain_of_Title_Report.md`
- **Agent**: chain-of-title
- **DEMPE Evidence**: IPCC created IP in IOM; chain starts with IPCC, not UK
- **Compliance**: Supports ownership claim (protection), no transfer language
- **Location**: `Documentation/IN PROCESS/phase_4/Chain_of_Title_Report.md`

### IP Register (Updated)
- **Template**: Excel/Google Sheets
- **Agent**: chain-of-title
- **DEMPE Evidence**: All IP registered in name of IPCC IOM
- **Compliance**: Demonstrates IPCC ownership
- **Location**: `Documentation/IN PROCESS/phase_4/IP_Register_Updated.xlsx`

### Board Resolutions
- **Template**: `templates/phase_4/Board_Resolution_Template.md`
- **Agent**: contract-drafting (with governance-agent)
- **DEMPE Evidence**: IOM Board approves all material DEMPE decisions (development, licensing, budgets)
- **Compliance**: ESR (process), IOM control documented
- **Location**: `Documentation/IN PROCESS/phase_4/Board_Resolution_*.md` (multiple resolutions)

### Board Meeting Minutes
- **Template**: `templates/phase_4/Board_Minutes_Template.md`
- **Agent**: contract-drafting (with governance-agent)
- **DEMPE Evidence**: Board meeting held in IOM, IOM directors present and decide
- **Compliance**: ESR (process, premises), audit trail
- **Location**: `Documentation/IN PROCESS/phase_4/Board_Minutes_2025-XX-XX.md`

**Governance Artifacts:**
- Control register entry (auto-generated on completion): timestamp, client, phase 4, documents, agent, status, reviewer, decision, deviations, SHA256
- Audit log entry with immutable timestamp and SHA256 hash
- Governance cover sheet (attached on completion): approvals, validation checks, deviations, sign-off

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] All legal documents generated (licensing agreement, service agreements, MSA, DPA, IDTA, chain of title, board resolutions, minutes)
   - [ ] All documents have complete YAML metadata with document_type
   - [ ] All documents pass governance validation (no critical deviations)
   - [ ] Execution-ready: documents ready for signature (no placeholders, all terms finalized)

2. **DEMPE Evidence**:
   - [ ] **Creation language throughout**: IPCC "has created and owns" (not "acquired" or "transferred from UK")
   - [ ] **IPCC positioned as licensor/owner**: UK positioned as licensee in all IP agreements
   - [ ] **DEMPE rights retained by IPCC**: Development, Enhancement, Maintenance, Protection, Exploitation rights assigned to IPCC IOM in contracts
   - [ ] **Chain of title starts with IPCC**: No transfer from UK documented; IPCC originates IP
   - [ ] **IOM personnel deliver services**: Service agreements evidence IOM team performance
   - [ ] **IOM directors sign**: Signature blocks show IOM directors with IOM addresses
   - [ ] **IOM bank accounts**: Royalties and fees paid to IOM accounts (not UK)
   - [ ] **Board resolutions evidence IOM control**: IOM Board approves DEMPE decisions (development, licensing, budgets)

3. **Compliance**:
   - [ ] **Commercial purpose** documented in agreements: licensing and services serve genuine business needs (not solely tax-driven)
   - [ ] **GAAR defense**: Contracts reflect genuine commercial arrangements with proportionate terms
   - [ ] **CFC defense**: Contracts evidence IOM DEMPE performance and substance
   - [ ] **DPT defense**: UK entity appropriately remunerated as licensee (arm's-length royalty burden); arrangements not contrived
   - [ ] **BEPS alignment**: Contracts align DEMPE with value creation (IOM); pricing arm's-length per OECD Transfer Pricing Guidelines
   - [ ] **ESR compliance**: Contracts evidence IOM people (signatories), premises (meeting locations), process (board approvals), proof (audit trail)
   - [ ] **GDPR compliance**: DPAs and IDTAs compliant; DPIA conducted; consent mechanisms documented
   - [ ] **Pricing arm's-length**: Royalty rates and service fees match Phase 3 Pricing Memorandum (benchmarking support)

4. **Governance**:
   - [ ] Governance cover sheets attached to all major documents
   - [ ] Control register updated with Phase 4 entries
   - [ ] Audit trail logged with immutable timestamp and SHA256 hash
   - [ ] Human reviewer (IOM Legal Counsel and Governance Reviewer) approval obtained for all agreements
   - [ ] Client legal counsel review completed (UK client satisfied with terms)
   - [ ] No BLOCKING deviations (or governance reviewer override if deviations present)

5. **Quality**:
   - [ ] All agreements professionally drafted (clear, unambiguous, enforceable)
   - [ ] No placeholder text, TODOs, or "[Insert X]" language
   - [ ] Specific terms: amounts (£X), dates (YYYY-MM-DD), parties (full legal names), jurisdictions
   - [ ] Signature blocks complete: party names, signatory names/titles, dates, addresses
   - [ ] Schedules and annexes complete (if any): IP lists, payment schedules, SLAs
   - [ ] Cross-references consistent: agreements reference each other correctly
   - [ ] Legal review passed: IOM Legal Counsel and UK client legal counsel approve

**Approval Authority**: IOM Legal Counsel (IPCC) must approve all agreements; IOM Board must approve licensing and service terms via board resolutions; UK client must approve as licensee. All approvals required before `/ipcc complete phase 4`.

## Gate Blockers

**This phase CANNOT proceed to completion if:**
- ❌ Transfer language present anywhere (UK → IPCC IP transfer documented)
- ❌ UK positioned as licensor/owner (must be licensee)
- ❌ DEMPE rights assigned to UK (must be IPCC IOM)
- ❌ Chain of title shows UK as originator (must show IPCC as creator)
- ❌ Non-arm's-length pricing (royalties or service fees outside benchmarking range)
- ❌ UK personnel have signature authority (must be IOM directors)
- ❌ UK bank accounts for royalty receipts (must be IOM accounts)
- ❌ Board resolutions missing or not evidencing IOM decision-making
- ❌ DPAs non-compliant with GDPR/UK GDPR/IOM DPA
- ❌ Commercial purpose insufficient or missing
- ❌ Previous phase (Phase 3) not completed and approved
- ❌ Required approvals not obtained (IOM Legal Counsel, IOM Board, UK client legal counsel)

**Remediation**: Address blocking issues, revise documents to use creation language only, reallocate DEMPE to IOM, obtain required approvals, re-run `/ipcc governance-check`, then retry phase completion.

## Next Phase Handoff

**Phase 5 (Compliance Validation & TP Study) requires:**
- Outbound Licence Agreement (supports TP study analysis of royalty arrangements)
- Service Agreements (supports TP study analysis of service fee arrangements, if applicable)
- MSA IP Creation (supports DEMPE allocation analysis)
- DPA/IDTA (supports data transfer and privacy compliance analysis)
- Chain of Title Report (supports IP ownership and protection analysis)
- Board Resolutions and Minutes (evidence IOM substance for CFC/DPT/ESR analysis)
- IP Register (list of IP assets for valuation and TP study)

**IOM Personnel Continuity**:
- IOM Legal Counsel continues to Phase 5 for legal compliance review
- IOM Finance Director continues to Phase 5 for transfer pricing study and CFC/DPT analysis
- IOM Tax Advisor continues to Phase 5 for WHT analysis and tax risk assessment
- Board resolutions and governance evidence from Phase 4 become foundational for Phase 5 compliance validation

**Critical Handoff Notes**:
- Phase 5 will analyze contracts drafted in Phase 4 for arm's-length compliance and tax risk
- Phase 5 Transfer Pricing Study will reference licensing agreement terms and benchmarking from Phase 3-4
- Phase 5 CFC/DPT analysis will rely on evidence of IOM substance (board minutes, signatures, bank accounts) from Phase 4
- Phase 5 WHT analysis will consider royalty payment terms and treaty applicability
- Any deficiencies identified in Phase 5 may require returning to Phase 4 to revise contracts

---
