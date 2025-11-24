# Phase 2 — Research & Valuation Foundations

## Overview

**Objective**: Establish defendable valuation methodology, conduct comprehensive benchmarking for royalty rates and service fees, perform functional analysis to allocate profits, and identify Economic Substance Requirements (ESR) nexus. All research and analysis conducted by IPCC personnel in the Isle of Man.

**Duration**: 20-28 hours

**Critical Success Factors**:
- Robust valuation methodology selected (Income, Market, or Cost approach) with defensible rationale
- Royalty rate benchmarking completed using comparable transactions and industry data
- Functional analysis documents who performs what DEMPE functions with what risks and assets
- ESR nexus established: qualifying expenditures identified for ESR compliance
- Transfer pricing (TP) scoping prepared for Phase 5 TP study
- Valuation guardrails set: acceptable ranges for royalty rates, service fees, and IP valuations

## Prerequisites

**Required Inputs**:
- IP Opportunity Map from Phase 1 (defines what IP to value)
- Industry Landscape Report from Phase 1 (competitor benchmarking)
- Business Case Memo from Phase 1 (commercial context)
- Uniqueness Analysis from Phase 1 (validates IP value drivers)
- Client financial data:
  - Historical financials (3 years P&L, balance sheet, cash flow)
  - Revenue forecasts (3-5 years)
  - Product/service margin analysis
  - Customer concentration and retention data
- Structural model selection (Model A or B from Phase 1)

**Required Access**:
- Supabase workspace (read: Phase 0-1 outputs; write: Phase 2 outputs)
- Valuation databases (RoyaltyRange, ktMINE, Royalty Stat for comparable royalty rates)
- Transfer pricing databases (TPex, TP Navigator for functional benchmarks)
- Financial modeling tools (Excel, IOM-based financial software)
- ESR guidance (IOM government ESR regulations and guidance notes)

**Required Personnel**:
- **Alison McKay, Valuation Specialist** - IPCC IOM office, Douglas
- **Richard Foster, Financial Analyst** - IPCC IOM office, Douglas
- **Michael Chen, Strategy Consultant** - IPCC IOM office, Douglas (continuing)
- **Laura Hughes, IP Counsel** - IPCC IOM office, Douglas (continuing, for functional analysis)
- **David Thompson, Governance Lead** - IPCC IOM office, Douglas (continuing)

**Pre-Phase Checklist**:
- [ ] Phase 1 completed and approved (HITL gate passed)
- [ ] Client provided historical financials and forecasts
- [ ] IOM personnel (Alison, Richard) briefed on client and Phase 1 findings
- [ ] Valuation database subscriptions active
- [ ] ESR regulations reviewed (IOM current guidance)

## Agents

This phase deploys the following agents:

### benchmarking (`benchmarking`)
- **Role**: Conduct market benchmarking for royalty rates, service fees, and comparable transactions
- **Category**: valuation
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_1/Industry_Landscape_Report.md`, `Documentation/COMPLETED/phase_1/IP_Opportunity_Map.md`, valuation databases
- **Writes**: `Documentation/IN PROCESS/phase_2/Benchmarking_Report.md`
- **DEMPE Focus**: **Exploitation** - IPCC researches market pricing for IP licensing to inform exploitation strategy
- **IOM Validation**: Alison McKay (IOM Valuation Specialist) performs all benchmarking research from Douglas office using IPCC's IOM-licensed databases

### valuation (`valuation`)
- **Role**: Apply valuation methodology (Income, Market, Cost) to determine IP value and royalty guardrails
- **Category**: valuation
- **Estimated Time**: 12-15 hours
- **Reads**: `Documentation/COMPLETED/phase_1/IP_Opportunity_Map.md`, `Documentation/IN PROCESS/phase_2/Benchmarking_Report.md`, `User Uploads/client_financials.xlsx`
- **Writes**: `Documentation/IN PROCESS/phase_2/Valuation_Report_IVS.md`, `Documentation/IN PROCESS/phase_2/Royalty_Rate_Analysis.md`
- **DEMPE Focus**: **Exploitation** - IPCC determines fair market value for IP licensing
- **IOM Validation**: Alison McKay and Richard Foster jointly perform valuation in IOM Douglas office; financial models built on IOM systems

### governance-agent (Cross-Cutting)
- **Role**: Validate all Phase 2 outputs for compliance, ESR nexus, and transfer pricing defensibility
- **Category**: governance
- **Estimated Time**: 3-4 hours
- **Reads**: All Phase 2 outputs
- **Writes**: `.ipcc/control_register.csv`, `.ipcc/audit_log.csv`, governance cover sheet
- **DEMPE Focus**: **Maintenance** - IPCC maintains governance oversight and ensures ESR compliance
- **IOM Validation**: David Thompson (IOM Governance Lead) validates all outputs meet compliance and ESR standards
- **Checks**: Valuation methodology defensible, royalty rates within industry norms, ESR nexus documented, functional analysis complete
- **Blocks**: If valuation methodology flawed, if royalty rates extreme (outside benchmarked range), if ESR nexus insufficient

## Workflow Steps

### Step 1: Functional Analysis (DEMPE Mapping)
**Agent**: governance-agent (initial); then benchmarking (documentation)
**Duration**: 5-6 hours

**Tasks**:
1. Laura Hughes, Michael Chen, and Alison McKay conduct functional analysis workshop (in IOM Douglas office)
2. Map DEMPE functions comprehensively:
   - **Development**: Who develops the IP? (IPCC IOM personnel: designers, developers, strategists)
   - **Enhancement**: Who enhances it over time? (IPCC IOM personnel: product managers, R&D team)
   - **Maintenance**: Who maintains it? (IPCC IOM personnel: support staff, legal for IP renewals)
   - **Protection**: Who protects it? (IPCC IOM legal counsel, trademark agents)
   - **Exploitation**: Who exploits it commercially? (IPCC IOM commercial team negotiates licenses)
3. For each DEMPE function, document:
   - **People**: Named IOM individuals with roles and skills
   - **Assets**: What resources/tools used (IOM office, IOM systems, IOM budgets)
   - **Risks**: Who bears risk? (IPCC bears IP development risk, client bears operational risk as licensee)
4. Document UK entity's role (if any): Licensee only; performs operational functions using licensed IP; pays royalty to IPCC
5. Ensure no transfer language: UK entity does NOT transfer IP to IPCC; IPCC creates IP from scratch
6. Quantify effort: estimate hours/FTEs for each DEMPE function in IOM
7. Document findings in Functional & Risk Analysis (FAR) report

**DEMPE Activities**:
- **Development, Enhancement, Maintenance, Protection, Exploitation**: All five DEMPE functions explicitly allocated to named IPCC IOM personnel

**IOM Substance Evidence**:
- Functional analysis workshop held in IPCC Douglas office (meeting minutes, attendee photos)
- Workshop participants: Laura Hughes, Michael Chen, Alison McKay (all IOM personnel)
- FAR report documents IOM personnel names, IOM office location, IOM resources
- IOM payroll records support personnel allocation

**Outputs**:
- `Documentation/IN PROCESS/phase_2/Functional_Risk_Analysis.md` - DEMPE allocation to IOM

### Step 2: Royalty Rate Benchmarking
**Agent**: benchmarking
**Duration**: 4-5 hours

**Tasks**:
1. Alison McKay searches valuation databases for comparable royalty rates:
   - **RoyaltyRange**: Filter by industry (client's sector), IP type (trademark, software, etc.), geography (UK/EU/US)
   - **ktMINE**: Search licensing agreements with similar IP
   - **Royalty Stat**: Analyze public company royalty disclosures
2. Identify 10-20 comparable transactions
3. Extract royalty rates: typically 1-15% of licensee revenue, varies by industry
4. Adjust for differences: client's IP may be stronger (higher rate) or weaker (lower rate) than comparables
5. Calculate interquartile range (IQR) and median royalty rate
6. Recommend royalty corridor: e.g., 3-7% for software license, 5-10% for brand license
7. Document findings in Benchmarking Report

**DEMPE Activities**:
- **Exploitation**: IPCC researches market pricing to set commercial terms for IP licensing

**IOM Substance Evidence**:
- Benchmarking conducted by Alison McKay from IPCC Douglas office
- Database access logs show IOM IP address and timestamp
- Database subscriptions billed to IPCC IOM entity
- Benchmarking Report generated on IOM systems (file metadata confirms IOM creation)

**Outputs**:
- `Documentation/IN PROCESS/phase_2/Benchmarking_Report.md` (includes royalty rate section)

### Step 3: Service Fee Benchmarking
**Agent**: benchmarking
**Duration**: 3-4 hours

**Tasks**:
1. If IPCC will provide services to client (e.g., brand guidelines, software maintenance, IP management), benchmark service fees
2. Search databases for comparable service agreements:
   - Marketing services: 5-15% markup on costs
   - Software development services: 10-25% markup
   - IP management services: fixed annual fee or % of IP value
3. Identify 5-10 comparable service fee structures
4. Recommend service fee corridor: e.g., cost + 10-20% markup
5. Document findings in Benchmarking Report

**DEMPE Activities**:
- **Maintenance**: IPCC plans service provision to maintain IP (e.g., brand guideline updates)
- **Exploitation**: IPCC sets pricing for services

**IOM Substance Evidence**:
- Service fee benchmarking conducted by Alison McKay in IOM
- Findings support ESR compliance (services provided by IOM entity, fee covers IOM costs + profit)

**Outputs**:
- Service fee benchmarking section in Benchmarking Report

### Step 4: ESR Nexus Identification
**Agent**: benchmarking (ESR research); governance-agent (ESR validation)
**Duration**: 3-4 hours

**Tasks**:
1. David Thompson and Alison McKay review IOM ESR regulations
2. Identify **qualifying expenditures** for ESR compliance (IOM Economic Substance Act):
   - Employee payroll in IOM
   - Office rent in IOM
   - Professional fees paid to IOM providers
   - R&D expenditure in IOM
   - Marketing expenditure managed from IOM
3. Map client's IP to ESR "Core Income-Generating Activities" (CIGA):
   - For IP business: CIGA = management and exploitation of IP assets
   - IPCC must demonstrate adequate people, premises, expenditure in IOM for these activities
4. Quantify planned IOM expenditure:
   - Example: 2 FTE employees (£80k/year each), office rent (£15k/year), professional fees (£20k/year) = £195k/year IOM expenditure
5. Compare to IP income: ESR requires expenditure proportionate to income (no fixed %, but typically 5-15% of IP income is adequate for SME IP)
6. Document ESR nexus plan in separate ESR Evidence Plan document

**DEMPE Activities**:
- **Maintenance**: IPCC plans ongoing IOM expenditure to maintain ESR compliance
- **Exploitation**: IPCC ensures exploitation activities (licensing) managed from IOM

**IOM Substance Evidence**:
- ESR nexus identification performed by David Thompson and Alison McKay in IOM
- Personnel allocation and expenditure plans confirm IOM substance
- ESR Evidence Plan references specific IOM addresses, IOM employees, IOM bank accounts for expenditure

**Outputs**:
- `Documentation/IN PROCESS/phase_2/ESR_Evidence_Plan.md` - Nexus and compliance planning

### Step 5: Valuation Methodology Selection
**Agent**: valuation
**Duration**: 2-3 hours

**Tasks**:
1. Alison McKay selects valuation methodology based on IP type and data availability:
   - **Income Approach**: If client has revenue forecasts and can allocate revenue to IP (preferred for brands, software licenses)
     - Methods: Relief from Royalty, Profit Split, Excess Earnings
   - **Market Approach**: If comparable IP sales/licenses available (less common for unique IP)
     - Methods: Comparable Transactions
   - **Cost Approach**: If IP development costs known (least preferred, used for early-stage IP)
     - Methods: Replacement Cost, Reproduction Cost
2. For most IPCC clients, **Income Approach - Relief from Royalty** is appropriate:
   - Forecast client revenue attributable to IP
   - Apply benchmarked royalty rate
   - Discount to present value using WACC (Weighted Average Cost of Capital)
   - Result: IP value in £
3. Document methodology selection rationale in Valuation Report

**DEMPE Activities**:
- **Exploitation**: IPCC determines IP value to inform licensing terms and future exit valuation

**IOM Substance Evidence**:
- Methodology selection by Alison McKay in IOM
- Valuation work performed on IOM-based financial modeling tools

**Outputs**:
- Methodology selection section in Valuation Report

### Step 6: IP Valuation (Income Approach)
**Agent**: valuation
**Duration**: 6-8 hours

**Tasks**:
1. Richard Foster builds financial model (Excel or IOM financial software):
   - Input: Client revenue forecast (3-5 years) from client financials
   - Allocate revenue to IP: % of revenue dependent on IP (e.g., 80% of revenue depends on brand)
   - Apply royalty rate: Use median from benchmarking (e.g., 5%)
   - Calculate annual royalty stream: Revenue × IP allocation % × Royalty rate
   - Example: £1M revenue × 80% × 5% = £40k/year royalty
2. Discount to present value:
   - Determine discount rate (WACC): typically 10-15% for SME IP (risk-adjusted)
   - Discount each year's royalty: PV = Royalty / (1 + WACC)^n
   - Sum PV of all years: Total IP value
3. Perform sensitivity analysis:
   - Low scenario: Lower revenue, higher discount rate
   - Base scenario: Expected revenue, mid discount rate
   - High scenario: Higher revenue, lower discount rate
4. Document valuation in Valuation Report (IVS-compliant format)
5. Alison McKay reviews and approves valuation

**DEMPE Activities**:
- **Exploitation**: IPCC values IP to set fair market value for licensing and future transactions

**IOM Substance Evidence**:
- Financial modeling performed by Richard Foster in IPCC Douglas office
- Model files stored on IOM Supabase (file metadata confirms IOM creation)
- Alison McKay (IOM Valuation Specialist) reviews and signs off on valuation
- Valuation report includes statement: "This valuation prepared by IPCC IOM personnel in Douglas, Isle of Man, in accordance with IVS"

**Outputs**:
- `Documentation/IN PROCESS/phase_2/Valuation_Report_IVS.md` - Formal valuation report

### Step 7: Royalty Rate Analysis and Guardrails
**Agent**: valuation
**Duration**: 2-3 hours

**Tasks**:
1. Alison McKay synthesizes benchmarking and valuation findings
2. Set royalty rate guardrails for Phase 3 pricing:
   - Recommended royalty rate: e.g., 5% of licensee revenue (within benchmarked 3-7% range)
   - Rationale: Median of comparables, adjusted for client's IP strength
3. Set service fee guardrails (if applicable):
   - Recommended service fee: e.g., cost + 15% markup (within benchmarked 10-20% range)
4. Set IP valuation guardrails:
   - IP value range: £X to £Y (low to high scenario from valuation)
5. Document guardrails in Royalty Rate Analysis memo
6. These guardrails inform Phase 3 financial modeling and Phase 4 license agreement drafting

**DEMPE Activities**:
- **Exploitation**: IPCC sets commercial terms for IP licensing

**IOM Substance Evidence**:
- Guardrails set by Alison McKay in IOM
- Decision documented in IOM governance register (control register entry)

**Outputs**:
- `Documentation/IN PROCESS/phase_2/Royalty_Rate_Analysis.md` - Guardrails for pricing

### Step 8: Transfer Pricing (TP) Scoping
**Agent**: governance-agent
**Duration**: 2 hours

**Tasks**:
1. David Thompson and Alison McKay draft TP scoping memo for Phase 5 TP study
2. Identify related-party transactions requiring TP documentation:
   - IPCC (IOM) licenses IP to UK entity (client): **Royalty**
   - IPCC (IOM) provides services to UK entity (if applicable): **Service fee**
   - (Potentially) UK entity provides data to IPCC for IP development: **Data contribution** (usually no fee if client is licensee)
3. List data needed for TP study:
   - Functional analysis (from Step 1 above)
   - Benchmarking (from Steps 2-3 above)
   - Intercompany agreements (will be drafted Phase 4)
   - Financial projections (from Step 6 above)
4. Identify TP methods:
   - For royalty: **CUP (Comparable Uncontrolled Price)** using benchmarked royalty rates
   - For service fee: **Cost Plus** using benchmarked markups
5. Document TP scoping in separate memo
6. This scoping informs Phase 5 full TP study

**DEMPE Activities**:
- **Exploitation**: IPCC plans for arm's length pricing compliance
- **Maintenance**: IPCC ensures ongoing TP compliance

**IOM Substance Evidence**:
- TP scoping by David Thompson and Alison McKay in IOM
- TP study (Phase 5) will be prepared by IOM-based tax advisors

**Outputs**:
- `Documentation/IN PROCESS/phase_2/TP_Scoping_Memo.md` - Data needs and methods for Phase 5

### Step 9: Governance Validation
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. David Thompson validates all Phase 2 documents:
   - Functional & Risk Analysis complete with named IOM personnel
   - Benchmarking Report substantive (10+ comparables for royalty rates)
   - Valuation Report IVS-compliant with clear methodology
   - ESR Evidence Plan identifies adequate IOM expenditure
   - TP Scoping Memo covers all related-party transactions
2. Check compliance:
   - DEMPE allocated to IOM in Functional Analysis
   - Royalty rates within benchmarked range (not extreme)
   - Valuation methodology defensible (Income Approach with market benchmarking)
   - ESR nexus sufficient (personnel, expenditure proportionate to income)
3. Ensure no transfer language (IPCC creates IP, not receives IP from client)
4. Verify IOM substance evidence in all documents
5. Prepare governance cover sheet for Phase 2
6. Update control register with Phase 2 completion status (pending HITL approval)

**DEMPE Activities**:
- **Maintenance**: IPCC maintains governance oversight

**IOM Substance Evidence**:
- Governance validation by David Thompson in IOM
- Cover sheet signed electronically by David Thompson (IOM Governance Lead)

**Outputs**:
- `.ipcc/control_register.csv` - Updated with Phase 2 status
- `.ipcc/audit_log.csv` - Updated with validation timestamp and SHA256 hashes of all Phase 2 outputs
- `Documentation/IN PROCESS/phase_2/GOVERNANCE_COVERSHEET_phase_2.md` - Draft cover sheet

## Outputs

**Primary Deliverables**:

### Functional & Risk Analysis (FAR)
- **Template**: Custom template (Phase 2 specific)
- **Agent**: benchmarking (documentation)
- **DEMPE Evidence**: Comprehensively allocates all five DEMPE functions to named IPCC IOM personnel; documents personnel, assets, risks
- **Compliance**: BEPS alignment - DEMPE = value creation location (IOM); CFC defense - substance in IOM; DPT defense - genuine functions in IOM
- **Location**: `Documentation/IN PROCESS/phase_2/Functional_Risk_Analysis.md`

### Benchmarking Report
- **Template**: `templates/phase_6/Benchmarking_Report.md` (reused in Phase 2)
- **Agent**: benchmarking
- **DEMPE Evidence**: Documents IPCC's market research (Exploitation function) to set arm's length pricing
- **Compliance**: Transfer pricing defensibility - royalty rates and service fees within market range; GAAR defense - market-based pricing demonstrates commercial substance
- **Location**: `Documentation/IN PROCESS/phase_2/Benchmarking_Report.md`

### Valuation Report (IVS-Compliant)
- **Template**: `templates/phase_6/Valuation_Report_IVS.md` (reused in Phase 2)
- **Agent**: valuation
- **DEMPE Evidence**: Documents IPCC's valuation work (Exploitation function) to determine fair market value of IP
- **Compliance**: Transfer pricing defensibility - arm's length valuation; financing/exit readiness - credible valuation for banks/investors
- **Location**: `Documentation/IN PROCESS/phase_2/Valuation_Report_IVS.md`

### Royalty Rate Analysis
- **Template**: Custom template (Phase 2 specific)
- **Agent**: valuation
- **DEMPE Evidence**: Documents IPCC's pricing decisions (Exploitation function) with guardrails for license agreements
- **Compliance**: Transfer pricing defensibility - pricing within benchmarked range; ESR compliance - demonstrates commercial pricing
- **Location**: `Documentation/IN PROCESS/phase_2/Royalty_Rate_Analysis.md`

### ESR Evidence Plan
- **Template**: Custom template (Phase 2 specific)
- **Agent**: governance-agent (ESR research)
- **DEMPE Evidence**: Documents IOM expenditure and personnel allocation for ESR compliance
- **Compliance**: ESR compliance - adequate people, premises, expenditure in IOM; demonstrates IOM substance for CFC and DPT defenses
- **Location**: `Documentation/IN PROCESS/phase_2/ESR_Evidence_Plan.md`

### TP Scoping Memo
- **Template**: Custom template (Phase 2 specific)
- **Agent**: governance-agent (TP planning)
- **DEMPE Evidence**: Plans for Phase 5 transfer pricing study; identifies related-party transactions and TP methods
- **Compliance**: Transfer pricing preparation - ensures Phase 5 TP study will be comprehensive and defensible
- **Location**: `Documentation/IN PROCESS/phase_2/TP_Scoping_Memo.md`

**Governance Artifacts**:
- Control register entry (Phase 2 initiated and completed)
- Audit log entries with SHA256 hashes of all Phase 2 outputs
- Governance cover sheet (draft, pending HITL approval)

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] Functional & Risk Analysis generated (DEMPE functions allocated to named IOM personnel)
   - [ ] Benchmarking Report generated (10+ comparable royalty rates, 5+ service fee comparables)
   - [ ] Valuation Report generated (IVS-compliant, Income Approach, sensitivity analysis)
   - [ ] Royalty Rate Analysis generated (guardrails set for Phase 3)
   - [ ] ESR Evidence Plan generated (IOM expenditure quantified, ESR nexus established)
   - [ ] TP Scoping Memo generated (related-party transactions identified, TP methods selected)
   - [ ] All documents have complete YAML metadata
   - [ ] All documents pass automated validation

2. **DEMPE Evidence**:
   - [ ] Development: Functional analysis documents IOM personnel for IP development
   - [ ] Enhancement: Functional analysis documents IOM personnel for IP enhancement
   - [ ] Maintenance: Functional analysis documents IOM personnel for IP maintenance
   - [ ] Protection: Functional analysis documents IOM legal counsel for IP protection
   - [ ] Exploitation: Valuation, benchmarking, and royalty analysis document IOM commercial team's exploitation strategy
   - [ ] All DEMPE activities allocated to named IOM personnel (Alison McKay, Richard Foster, Laura Hughes, Michael Chen, David Thompson)
   - [ ] No transfer language; Functional Analysis confirms IPCC creates IP from scratch (not receives from client)

3. **Compliance**:
   - [ ] GAAR defense: Royalty rates market-based (within benchmarked range), demonstrating commercial substance
   - [ ] CFC defense: Functional analysis shows DEMPE in IOM, ESR Evidence Plan confirms IOM substance
   - [ ] DPT defense: Functional analysis shows genuine activities in IOM, valuation shows arm's length pricing
   - [ ] BEPS alignment: Functional analysis aligns DEMPE with value creation (IOM), benchmarking ensures arm's length pricing (Action 8-10), TP scoping prepares for Action 13 documentation
   - [ ] ESR compliance: ESR Evidence Plan documents adequate people (2+ FTE), premises (IOM office), expenditure (£100k+/year), and process (quarterly board meetings in IOM)

4. **Governance**:
   - [ ] Valuation methodology defensible (Income Approach justified, benchmarking supports assumptions)
   - [ ] Royalty rates not extreme (within industry IQR, median preferred)
   - [ ] ESR nexus sufficient (expenditure proportionate to expected IP income)
   - [ ] Governance cover sheet drafted
   - [ ] Control register updated with Phase 2 status
   - [ ] Audit trail logged with immutable timestamps and SHA256 hashes
   - [ ] Alison McKay (Valuation Specialist) approval obtained
   - [ ] No BLOCKING deviations

5. **Quality**:
   - [ ] All documents > 500 words of substantive content
   - [ ] Benchmarking Report includes specific comparable transactions (names, dates, royalty rates)
   - [ ] Valuation Report includes detailed financial model (revenue, royalty, discount rate, NPV calculation)
   - [ ] Functional Analysis names specific IOM personnel (not generic "IPCC team")
   - [ ] ESR Evidence Plan quantifies IOM expenditure (£X/year) and personnel (Y FTEs)
   - [ ] No placeholder text

**Approval Authority**: IPCC Valuation Specialist (Alison McKay) must approve Valuation Report and Royalty Rate Analysis before `/ipcc complete phase 2`

## Gate Blockers

**This phase CANNOT proceed if:**
- ❌ Valuation methodology flawed (e.g., Cost Approach with no costs data, Income Approach with no revenue forecast)
- ❌ Royalty rates extreme (e.g., 25% when benchmarking shows 3-7% industry range) - indicates aggressive tax planning, not arm's length
- ❌ ESR nexus insufficient (e.g., no IOM personnel planned, or expenditure trivial relative to IP income)
- ❌ Functional analysis shows DEMPE in UK (not IOM) - contradicts core model
- ❌ Transfer language present (Functional Analysis suggests UK entity "assigns" or "transfers" IP to IPCC)
- ❌ Benchmarking inadequate (fewer than 5 comparable transactions, or comparables not truly comparable)
- ❌ Client financials missing or unreliable (cannot perform Income Approach valuation)

**Remediation**: Address blocking issues and re-run `/ipcc governance-check` before retry. If royalty rates extreme, revisit benchmarking and adjust to industry norms. If ESR nexus insufficient, increase planned IOM personnel/expenditure. If functional analysis shows UK DEMPE, re-allocate all DEMPE to IOM.

## Next Phase Handoff

**Phase 3 requires**:
- Functional & Risk Analysis (informs structure design and profit allocation)
- Benchmarking Report (informs pricing model)
- Valuation Report (sets IP valuation for financial projections)
- Royalty Rate Analysis (provides guardrails for license agreement pricing)
- ESR Evidence Plan (informs Phase 3 financial modeling - IOM costs must be funded)
- TP Scoping Memo (informs Phase 3 intercompany agreement structure)

**IOM Personnel Continuity**:
- Alison McKay continues as Valuation Specialist into Phase 3 (review financial model)
- Richard Foster continues as Financial Analyst into Phase 3 (build detailed financial projections)
- Michael Chen continues as Strategy Consultant into Phase 3 (structure design)
- Laura Hughes continues as IP Counsel into Phase 4 (legal documentation)
- Phase 3 adds: **Catherine Moore (Corporate Structuring Specialist)** for PCC/entity structuring

**Governance**:
- Control register entry for Phase 2 marked "completed" with approval timestamp
- Phase 3 entry created in control register (status: "initiated")
- Audit log records Phase 2→3 transition
- Valuation Report and Royalty Rate Analysis become foundational documents for Phase 3 financial modeling and Phase 4 license agreements

---

**Phase 2 establishes the financial foundation**: IPCC has valued the IP using defensible methodology, benchmarked royalty rates to ensure arm's length pricing, allocated all DEMPE functions to IOM personnel, and confirmed ESR compliance. Phase 3 will design the detailed structure (entity, pricing model, financial projections) and Phase 4 will draft legal agreements incorporating these valuations and pricing.
