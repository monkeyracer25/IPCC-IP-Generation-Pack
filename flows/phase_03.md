# Phase 3 — Structure Design & Financial Model

## Overview

**Objective**: Design tax-efficient IP holding structure and arm's-length pricing framework ensuring all DEMPE functions are allocated to IPCC in the Isle of Man, with comprehensive financial modeling and transfer pricing policy development.

**Duration**: 15-25 hours

**Critical Success Factors**:
- All DEMPE functions explicitly allocated to named IOM personnel at IPCC
- IPCC positioned as IP originator and owner, NOT transferee
- Arm's-length pricing established through robust comparables and benchmarking
- Financial model demonstrates commercial viability independent of tax benefits
- Structure defensible against GAAR, CFC, DPT, and BEPS challenges
- UK entities correctly positioned as licensees with routine functions only

## Prerequisites

**Required Inputs:**
- Business Case Memo from Phase 1 (with commercial justification)
- Preliminary IP Register & DEMPE map from Phase 1
- Industry Benchmark Report from Phase 2
- Functional & Risk Analysis (FAR) from Phase 2
- Valuation guardrails from Phase 2 (royalty corridors, fee ranges)
- Client financial projections from User Uploads/

**Required Access:**
- Supabase: Read/write access to client project database
- Client financial data: P&L forecasts, cash flow statements, budgets
- Market data: Comparable licensing agreements, industry royalty rates

**Required Personnel:**
- IOM Finance Director (IPCC) - pricing strategy and approval authority
- IOM Commercial Manager (IPCC) - royalty structure design
- IOM Tax Advisor (IPCC) - transfer pricing policy development
- IOM Legal Counsel (IPCC) - structure review and risk assessment
- UK Client CFO - financial data provision and UK impact analysis

**Pre-Phase Checklist:**
- [ ] Phase 2 completed and approved
- [ ] Valuation guardrails established (royalty rate ranges)
- [ ] Functional analysis confirms IOM DEMPE allocation is feasible
- [ ] Client financial data available for modeling
- [ ] IOM personnel assigned and available
- [ ] Model A vs Model B decision documented (baseline: Model B)

## Agents

This phase deploys the following agents:

### concept-development (`concept-development`)
- **Role**: Refine IP concepts and define scope of IP rights to be created/held by IPCC
- **Category**: design
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_1/Business_Case_Memo.md`, `Documentation/COMPLETED/phase_1/IP_Opportunity_Map.md`
- **Writes**: `Documentation/IN PROCESS/phase_3/IP_Concept_Blueprint.md`
- **DEMPE Focus**: Development (defining what IP will be created by IPCC in IOM)
- **IOM Validation**: Documents that IPCC personnel in IOM are responsible for IP concept development decisions, not UK client

### pricing-seed (`pricing-seed`)
- **Role**: Establish initial arm's-length pricing for royalties and service fees based on benchmarking
- **Category**: financial
- **Estimated Time**: 5-7 hours
- **Reads**: `Documentation/COMPLETED/phase_2/Benchmarking_Report.md`, `Documentation/COMPLETED/phase_2/Valuation_Report_IVS.md`
- **Writes**: `Documentation/IN PROCESS/phase_3/Pricing_Memorandum.md`
- **DEMPE Focus**: Exploitation (pricing strategy for IP licensing)
- **IOM Validation**: Confirms IOM personnel set pricing, not UK client; arm's-length methodology documented

### royalty-engine (`royalty-engine`)
- **Role**: Build integrated financial model showing royalty flows, service fees, and UK P&L impact
- **Category**: financial
- **Estimated Time**: 10-12 hours
- **Reads**: `Documentation/IN PROCESS/phase_3/Pricing_Memorandum.md`, `User Uploads/[Client]_Financial_Projections.xlsx`
- **Writes**: `Documentation/IN PROCESS/phase_3/Financial_Model_Royalty_v1.xlsx`, `Documentation/IN PROCESS/phase_3/TP_Policy_Draft.md`
- **DEMPE Focus**: Exploitation (commercial modeling and revenue forecasting)
- **IOM Validation**: Model demonstrates IOM entity profitability; UK entity retains appropriate routine returns

### governance-agent (Cross-Cutting)
- **Role**: Validate all outputs for compliance with DEMPE, substance, and tax risk requirements
- **Category**: governance
- **Estimated Time**: 5-7 hours
- **Checks**: GAAR (commercial purpose, proportionality), CFC (IOM substance), DPT (no contrived arrangements), BEPS (DEMPE = value creation location)
- **Blocks**: If DEMPE not in IOM, pricing non-arm's-length, commercial purpose insufficient, or transfer language present
- **Approvals**: Required before phase completion; generates governance cover sheet

## Workflow Steps

### Step 1: Structure Selection & DEMPE Allocation

**Agent**: concept-development
**Duration**: 7-10 hours

**Tasks**:
1. Confirm structural model (Model A: PCC Core + Cells for ring-fencing; Model B: single IOM entity - recommended baseline)
2. Map all DEMPE functions to specific IOM personnel at IPCC (names, titles, IOM addresses)
3. Define UK residual functions (implementation, local marketing - NOT DEMPE)
4. Document decision-making authority: IOM Board approves all material IP decisions
5. Create structure blueprint diagram showing legal entities, IP ownership, licensing flows, service relationships
6. Document substance requirements: IOM headcount, premises, budgets needed

**DEMPE Activities**:
- **Development**: IPCC IOM team defines IP scope, specifications, and creation plan
- **Enhancement**: IPCC IOM team plans enhancement roadmap and budget allocation
- **Maintenance**: IPCC IOM team establishes maintenance protocols and service standards
- **Protection**: IPCC IOM legal team designs IP protection strategy (registration, enforcement)
- **Exploitation**: IPCC IOM commercial team develops licensing strategy and market approach

**IOM Substance Evidence**:
- **Personnel**: List named IOM employees with DEMPE responsibilities (Development Manager, IP Counsel, Commercial Director, etc.)
- **Premises**: IPCC office address in IOM where DEMPE decisions are made
- **Board Authority**: IOM Board resolution delegating authority for IP development and exploitation decisions
- **Budget Allocation**: IOM entity budget for DEMPE activities (salaries, professional fees, filing costs)

**Outputs**:
- `Documentation/IN PROCESS/phase_3/IP_Concept_Blueprint.md` - IP scope, DEMPE allocation map, structure diagram
- `Documentation/IN PROCESS/phase_3/DEMPE_Allocation_Matrix.xlsx` - Function-by-function allocation to IOM personnel

**Validation Checks**:
- [ ] All DEMPE functions allocated to IOM personnel (not UK)
- [ ] UK functions limited to routine implementation and local services
- [ ] IPCC positioned as IP creator/owner, not transferee from UK
- [ ] Structure diagram shows IPCC → UK licensing (not UK → IPCC transfer)

### Step 2: Royalty Rate Determination

**Agent**: pricing-seed
**Duration**: 5-7 hours

**Tasks**:
1. Review benchmarking data from Phase 2 (comparable licensing agreements, industry royalty rates)
2. Apply OECD Transfer Pricing Guidelines (DEMPE framework, value creation analysis)
3. Define royalty base: revenue streams subject to royalty (territory-specific, product-specific)
4. Establish royalty rate ranges using benchmarking corridors (e.g., 3-8% for software, 5-12% for brand)
5. Document rate-setting methodology: Comparable Uncontrolled Price (CUP) or Transactional Net Margin Method (TNMM)
6. Define special terms: minimum guarantees, caps, adjustments for enhancements, audit rights
7. Stress-test pricing under CFC/DPT scenarios (ensure UK entity retains arm's-length profit margin)

**DEMPE Activities**:
- **Exploitation**: IOM Commercial Director determines pricing strategy and negotiates terms
- **Protection**: IOM Legal Counsel ensures pricing supports IP ownership claim and defensibility

**IOM Substance Evidence**:
- **Decision Minutes**: IOM Board meeting minutes documenting pricing approval
- **Expert Report**: IOM-based transfer pricing advisor's report supporting rate selection
- **Benchmarking Analysis**: Comparables database maintained by IOM finance team
- **Authority**: Pricing policy signed by IOM Finance Director, not UK CFO

**Outputs**:
- `Documentation/IN PROCESS/phase_3/Pricing_Memorandum.md` - Royalty rates, benchmarking support, methodology
- `Documentation/IN PROCESS/phase_3/Benchmarking_Comparables.xlsx` - Detailed comparable analysis

**Validation Checks**:
- [ ] Royalty rates within arm's-length range per benchmarking
- [ ] Pricing methodology complies with OECD Transfer Pricing Guidelines
- [ ] IOM entity sets prices (documented in minutes/approvals)
- [ ] UK entity treated as licensee, not licensor

### Step 3: Service Fee Structure

**Agent**: pricing-seed (continued)
**Duration**: 3-4 hours (within 5-7 hour estimate)

**Tasks**:
1. If Model A structure: Define service fees for AI Co and Marketing Co (IOM cells providing services to UK or other clients)
2. Apply cost-plus methodology: direct costs + markup (typically 5-10% for routine services)
3. Benchmark service markups against industry standards (Dunn & Bradstreet, Transfer Pricing databases)
4. Define service scope: detailed SLAs (deliverables, timelines, quality standards, KPIs)
5. Document that services are genuinely provided by IOM personnel (not UK personnel re-badged)
6. Ensure service fees are arm's-length and consistent with DEMPE allocation

**DEMPE Activities**:
- **Maintenance/Enhancement**: If services relate to IP maintenance, performed by IOM team
- **Exploitation**: If services relate to marketing/commercialization, directed by IOM Commercial team

**IOM Substance Evidence**:
- **Service Contracts**: Signed by IOM entity directors
- **Timesheets**: IOM employee time logs showing service delivery
- **Invoicing**: Invoices issued from IOM entity with IOM bank account
- **Performance Reports**: KPI tracking and client satisfaction reports prepared by IOM team

**Outputs**:
- `Documentation/IN PROCESS/phase_3/Service_Fee_Schedule.md` - Fee rates, cost-plus calculations, SLA definitions
- Updated `Documentation/IN PROCESS/phase_3/Pricing_Memorandum.md` - Expanded to include service fees

**Validation Checks**:
- [ ] Service fees calculated using cost-plus with arm's-length markup
- [ ] Services genuinely performed by IOM personnel (evidence required)
- [ ] SLAs define deliverables and accountability clearly
- [ ] Fees consistent with DEMPE allocation (IOM provides, UK receives)

### Step 4: Integrated Financial Model

**Agent**: royalty-engine
**Duration**: 10-12 hours

**Tasks**:
1. Build multi-year financial model (typically 5-year projection) in Excel/Google Sheets
2. Model royalty flows: UK licensee pays royalties to IPCC IOM based on defined base and rate
3. Model service fees: UK or external clients pay service fees to IOM entities (if Model A)
4. Model UK P&L impact:
   - Royalty expense reduces UK taxable profit
   - UK entity retains appropriate routine profit margin (typically 8-12% operating margin)
   - UK entity not left under-remunerated or loss-making
5. Model IOM entity P&L:
   - Royalty income received
   - DEMPE costs incurred (salaries, professional fees, R&D, filing costs)
   - IOM entity profitability demonstrates genuine economic activity
6. Model PCC structure (if Model A):
   - Core entity coordinates
   - Each Cell holds specific IP assets and generates cell-specific profits
   - Dividend flows to Core, then to shareholder
7. Model cash flows and working capital requirements
8. Sensitivity analysis: vary royalty rates, revenue growth, costs to test robustness
9. Stress-test under CFC/DPT scenarios:
   - **CFC**: Ensure IOM entity has genuine substance and income arises from active exploitation
   - **DPT**: Ensure arrangements have commercial purpose and are not contrived
10. Document assumptions and key drivers (revenue growth, cost inflation, FX rates, etc.)

**DEMPE Activities**:
- **Exploitation**: Financial model supports commercial exploitation decisions made by IOM team
- **Enhancement**: Model includes enhancement investments made by IOM entity
- **Protection**: Model includes IP protection costs (registration, enforcement) borne by IOM entity

**IOM Substance Evidence**:
- **Budget Approval**: IOM Board approves annual budgets reflected in model
- **Expenditure**: Model shows IOM entity incurs real DEMPE costs (not just passive income)
- **Profitability**: IOM entity generates profit commensurate with DEMPE functions performed
- **Decision-Making**: Model used by IOM directors to make commercial decisions (evidenced in board minutes)

**Outputs**:
- `Documentation/IN PROCESS/phase_3/Financial_Model_Royalty_v1.xlsx` - Integrated financial model with all scenarios
- `Documentation/IN PROCESS/phase_3/Cash_Flow_Projections.xlsx` - Detailed cash flow analysis
- `Documentation/IN PROCESS/phase_3/Sensitivity_Analysis_Report.md` - Stress-test results and risk analysis

**Validation Checks**:
- [ ] UK entity retains arm's-length profit margin (not stripped to zero)
- [ ] IOM entity shows genuine economic activity and profitability
- [ ] Royalty expense proportionate to UK revenue and commercial benefit
- [ ] Model assumptions reasonable and evidence-based
- [ ] CFC/DPT stress tests pass (no contrived avoidance)

### Step 5: Transfer Pricing Policy Drafting

**Agent**: royalty-engine (continued)
**Duration**: 4-5 hours (within 10-12 hour estimate)

**Tasks**:
1. Draft formal Transfer Pricing Policy document
2. Document intercompany transactions:
   - IP licensing: IPCC IOM → UK client (royalty payments)
   - Services (if applicable): IOM entities → UK/external (service fees)
3. Document pricing methodology for each transaction type (CUP, TNMM, cost-plus)
4. Reference benchmarking data and support for arm's-length pricing
5. Document DEMPE allocation and substance in IOM
6. Include review and adjustment mechanisms (annual TP study updates, pricing adjustments for material changes)
7. Define documentation and audit trail requirements (invoices, timesheets, board minutes, evidence of service delivery)
8. Address CFC/DPT/GAAR considerations:
   - **GAAR**: Document commercial purpose and proportionality
   - **CFC**: Document IOM substance and active exploitation
   - **DPT**: Document genuine commercial arrangements without artificial diversion
9. Align with OECD BEPS Action 8-10 (DEMPE) and Action 13 (documentation)

**DEMPE Activities**:
- **Protection**: TP Policy protects IP ownership claim and defensibility
- **Exploitation**: TP Policy governs commercial exploitation and ensures arm's-length returns

**IOM Substance Evidence**:
- **Policy Ownership**: TP Policy approved by IOM Board (documented in board minutes)
- **Implementation**: TP Policy implemented by IOM finance and legal teams
- **Monitoring**: IOM team monitors compliance and updates policy annually

**Outputs**:
- `Documentation/IN PROCESS/phase_3/TP_Policy_Draft.md` - Draft Transfer Pricing Policy
- `Documentation/IN PROCESS/phase_3/Intercompany_Transaction_Register.xlsx` - Register of all intercompany transactions with pricing

**Validation Checks**:
- [ ] TP Policy references OECD Transfer Pricing Guidelines
- [ ] DEMPE allocation clearly documented in policy
- [ ] Pricing methodologies defensible and benchmarked
- [ ] Policy includes review and adjustment mechanisms
- [ ] Policy addresses GAAR, CFC, DPT, BEPS

### Step 6: Governance Validation

**Agent**: governance-agent
**Duration**: 5-7 hours

**Validation Checks**:
- [ ] All outputs have complete YAML front matter with document_type
- [ ] Commercial purpose section present in all documents (independent of tax benefits)
- [ ] DEMPE allocated to IOM in all documents (no UK DEMPE functions)
- [ ] Substance evidence documented (IOM people, premises, budgets, decisions)
- [ ] No IP transfer language (IPCC creates/owns, UK licenses)
- [ ] Compliance frameworks addressed:
  - **GAAR**: Commercial purpose proportionate to costs
  - **CFC**: IOM substance documented; DEMPE in IOM
  - **DPT**: Arrangements have genuine commercial purpose
  - **BEPS**: DEMPE = value creation location (IOM)
  - **ESR**: IOM entity has people, premises, process, proof
- [ ] Pricing arm's-length (benchmarking support present)
- [ ] UK entity retains appropriate profit margin (not stripped)
- [ ] IOM entity demonstrates real economic activity (not passive holding company)
- [ ] Structure diagram shows IPCC as originator (not transferee)

**Failure Actions**:
- If DEMPE not allocated to IOM: **BLOCK** (critical deviation)
- If pricing not arm's-length: **BLOCK** (CFC/DPT/TP risk)
- If commercial purpose insufficient: **BLOCK** (GAAR risk)
- If transfer language present: **BLOCK** (contradicts IPCC-as-originator model)
- If UK entity under-remunerated: **BLOCK** (DPT risk)
- Document all deviations in governance log
- Require governance reviewer override for any critical deviations
- Generate governance cover sheet on completion

## Outputs

**Primary Deliverables:**

### IP Concept Blueprint
- **Template**: `templates/phase_3/IP_Concept_Blueprint.md`
- **Agent**: concept-development
- **DEMPE Evidence**: All DEMPE functions allocated to named IOM personnel; structure diagram shows IPCC as IP originator
- **Compliance**: Addresses GAAR (commercial purpose), CFC (IOM DEMPE), BEPS (DEMPE = value creation)
- **Location**: `Documentation/IN PROCESS/phase_3/IP_Concept_Blueprint.md`

### DEMPE Allocation Matrix
- **Template**: Excel/Google Sheets template
- **Agent**: concept-development
- **DEMPE Evidence**: Function-by-function allocation with IOM personnel names, titles, responsibilities
- **Compliance**: Demonstrates IOM substance (people)
- **Location**: `Documentation/IN PROCESS/phase_3/DEMPE_Allocation_Matrix.xlsx`

### Pricing Memorandum
- **Template**: `templates/phase_3/Pricing_Memorandum.md`
- **Agent**: pricing-seed
- **DEMPE Evidence**: IOM Commercial Director sets pricing; benchmarking analysis performed by IOM team
- **Compliance**: Addresses OECD Transfer Pricing Guidelines, BEPS Actions 8-10
- **Location**: `Documentation/IN PROCESS/phase_3/Pricing_Memorandum.md`

### Financial Model
- **Template**: Excel/Google Sheets template
- **Agent**: royalty-engine
- **DEMPE Evidence**: IOM entity incurs DEMPE costs and generates DEMPE-related income; UK entity treated as licensee
- **Compliance**: Demonstrates commercial viability (GAAR), arm's-length outcomes (CFC/DPT), proportionality
- **Location**: `Documentation/IN PROCESS/phase_3/Financial_Model_Royalty_v1.xlsx`

### Transfer Pricing Policy (Draft)
- **Template**: `templates/phase_3/TP_Policy_Draft.md`
- **Agent**: royalty-engine
- **DEMPE Evidence**: DEMPE allocation and IOM substance documented; pricing methodologies support arm's-length outcomes
- **Compliance**: Addresses OECD BEPS Actions 8-10, 13; CFC/DPT/GAAR considerations
- **Location**: `Documentation/IN PROCESS/phase_3/TP_Policy_Draft.md`

**Governance Artifacts:**
- Control register entry (auto-generated on completion): timestamp, client, phase 3, documents, agent, status, reviewer, decision, deviations, SHA256
- Audit log entry with immutable timestamp and SHA256 hash
- Governance cover sheet (attached on completion): approvals, validation checks, deviations, sign-off

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] All 5 primary documents generated (Blueprint, DEMPE Matrix, Pricing Memo, Financial Model, TP Policy Draft)
   - [ ] All documents have complete YAML metadata with document_type
   - [ ] All documents pass governance validation (no critical deviations)

2. **DEMPE Evidence**:
   - [ ] All DEMPE functions (Development, Enhancement, Maintenance, Protection, Exploitation) allocated to named IOM personnel at IPCC
   - [ ] UK functions limited to routine implementation and local support (not DEMPE)
   - [ ] IPCC positioned as IP originator and owner from inception (not transferee from UK)
   - [ ] IOM substance evidence documented: people (names, titles), premises (IPCC IOM office), budgets (DEMPE expenditure)
   - [ ] No IP transfer language anywhere (creation language only)

3. **Compliance**:
   - [ ] **Commercial purpose** documented in all docs: specific business benefits quantified (£X revenue protection, Y% market share growth, etc.)
   - [ ] **GAAR defense**: Commercial benefits proportionate to structure costs; structure makes business sense even if tax-neutral
   - [ ] **CFC defense**: IOM entity has substance (people, premises, budgets); DEMPE in IOM; income from active exploitation not passive holding
   - [ ] **DPT defense**: Arrangements have genuine commercial purpose; no artificial diversion of UK profits; UK entity retains arm's-length margin
   - [ ] **BEPS alignment**: DEMPE = value creation location (IOM); pricing follows OECD Transfer Pricing Guidelines; documentation complies with Action 13
   - [ ] **ESR compliance**: IOM entity meets 4 requirements (people, premises, process, proof)
   - [ ] **Pricing arm's-length**: Royalty rates and service fees benchmarked; UK entity not under-remunerated
   - [ ] **UK entity appropriately remunerated**: Operating margin typically 8-12%; not loss-making or stripped to zero profit

4. **Governance**:
   - [ ] Governance cover sheets attached to all documents
   - [ ] Control register updated with Phase 3 entries
   - [ ] Audit trail logged with immutable timestamp and SHA256 hash
   - [ ] Human reviewer (Governance Reviewer or IOM Finance Director) approval obtained for pricing and structure
   - [ ] No BLOCKING deviations (or governance reviewer override if deviations present)

5. **Quality**:
   - [ ] All substantial documents > 500 words (minimum)
   - [ ] No placeholder text, TODOs, or "[Insert X]" language
   - [ ] Specific names, dates, amounts (not vague generalities)
   - [ ] Evidence references complete and traceable
   - [ ] Financial model calculations verified (formulas correct, no circular references, scenarios logical)
   - [ ] Pricing Memorandum includes benchmarking support (comparables identified with sources)

**Approval Authority**: IOM Finance Director (IPCC) must approve pricing and financial model; Governance Reviewer must approve DEMPE allocation and compliance. Both approvals required before `/ipcc complete phase 3`.

## Gate Blockers

**This phase CANNOT proceed to completion if:**
- ❌ Any DEMPE function allocated to UK (must be IOM only)
- ❌ Commercial purpose missing, insufficient, or solely tax-driven
- ❌ Substance evidence inadequate (IOM people, premises, budgets not documented)
- ❌ IP transfer language present (must be creation language: IPCC originates, UK licenses)
- ❌ Pricing non-arm's-length (outside benchmarking range without strong justification)
- ❌ UK entity under-remunerated (loss-making or stripped to zero profit → DPT risk)
- ❌ IOM entity purely passive (no genuine economic activity → CFC risk)
- ❌ Financial model assumptions unreasonable or unsupported
- ❌ Previous phase (Phase 2) not completed and approved
- ❌ Required approvals (IOM Finance Director, Governance Reviewer) not obtained

**Remediation**: Address blocking issues, update documents, re-run `/ipcc governance-check`, obtain required approvals, then retry phase completion.

## Next Phase Handoff

**Phase 4 (Legal Documentation Drafting) requires:**
- IP Concept Blueprint (defines IP scope for contract drafting)
- DEMPE Allocation Matrix (informs contract party roles and responsibilities)
- Pricing Memorandum (provides royalty rates and service fees for agreements)
- Financial Model (supports contract economics and payment terms)
- TP Policy Draft (guides intercompany agreement terms and audit rights)

**IOM Personnel Continuity**:
- IOM Finance Director continues to Phase 4 for contract financial review
- IOM Commercial Manager continues to Phase 4 for licensing agreement negotiation and execution
- IOM Legal Counsel continues to Phase 4 for contract drafting and review
- DEMPE evidence from Phase 3 becomes foundational for Phase 4 contract language (IPCC creates and owns, UK licenses)

**Critical Handoff Notes**:
- Phase 4 must use **creation language only** (not transfer language): contracts document that IPCC creates/owns IP from inception
- Phase 4 contracts must reference Phase 3 pricing: royalty rates and service fees incorporated into agreements
- Phase 4 must reflect Phase 3 DEMPE allocation: contracts assign DEMPE obligations to IPCC IOM, routine implementation to UK licensee

---
