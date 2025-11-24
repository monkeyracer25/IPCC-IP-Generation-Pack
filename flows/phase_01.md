# Phase 1 — Discovery & Business Case

## Overview

**Objective**: Conduct comprehensive fact-finding to identify IP creation opportunities, perform competitive analysis, validate commercial rationale, and establish eligibility for IPCC engagement. All analysis performed by IPCC personnel in the Isle of Man.

**Duration**: 18-24 hours

**Critical Success Factors**:
- IP opportunities clearly identified with commercial justification
- Competitive landscape analyzed to validate uniqueness and market positioning
- DEMPE allocation preliminarily mapped to IOM functions and personnel
- Business case articulates legitimate, non-tax-driven commercial purposes
- Risk screening identifies and addresses GAAR, CFC, DPT, BEPS concerns
- Structural model selected (Model A with ring-fencing or Model B baseline)

## Prerequisites

**Required Inputs**:
- Client Q Pack Phase 0 (completed intake questionnaire)
- KYC/AML clearance from Phase 0
- Client-provided documents:
  - Financial statements (2-3 years)
  - Revenue forecasts
  - Existing IP registrations (trademarks, patents, copyrights if any)
  - Customer contracts or sales materials
  - Competitor analysis (if available)
  - Organizational chart with personnel details
- Evidence index from Phase 0

**Required Access**:
- Supabase workspace (read: Phase 0 outputs; write: Phase 1 outputs)
- Public IP databases (USPTO, UKIPO, EUIPO, WIPO for clearance searches)
- Industry databases (market research, competitor financials if public)
- IPCC internal knowledge base (prior IP structures, valuation benchmarks)

**Required Personnel**:
- **James O'Brien, Industry Analyst** - IPCC IOM office, Douglas
- **Laura Hughes, IP Counsel** - IPCC IOM office, Douglas
- **Michael Chen, Strategy Consultant** - IPCC IOM office, Douglas
- **David Thompson, Governance Lead** - IPCC IOM office, Douglas (continuing)

**Pre-Phase Checklist**:
- [ ] Phase 0 completed and approved (HITL gate passed)
- [ ] Client provided all requested documents
- [ ] IOM personnel (James, Laura, Michael) briefed on client
- [ ] Discovery call scheduled with client
- [ ] Industry research tools accessible

## Agents

This phase deploys the following agents:

### industry-competitor (`industry-competitor`)
- **Role**: Conduct industry analysis and competitive landscape mapping
- **Category**: research
- **Estimated Time**: 5-7 hours
- **Reads**: `Documentation/COMPLETED/phase_0/Client_Q_Pack_Phase0.md`, `User Uploads/competitor_info.pdf`, public market data
- **Writes**: `Documentation/IN PROCESS/phase_1/Industry_Landscape_Report.md`
- **DEMPE Focus**: **Enhancement** - IPCC analyzes market to identify how to enhance client's competitive position through IP
- **IOM Validation**: James O'Brien (IOM Industry Analyst) performs all research from Douglas office, using IOM-based research tools and databases

### ip-opportunity-clearance (`ip-opportunity-clearance`)
- **Role**: Identify IP creation opportunities and perform preliminary clearance searches
- **Category**: research
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_0/Client_Q_Pack_Phase0.md`, `User Uploads/existing_ip.pdf`, public IP registries
- **Writes**: `Documentation/IN PROCESS/phase_1/IP_Opportunity_Map.md`
- **DEMPE Focus**: **Development** + **Protection** - IPCC identifies what IP to develop and conducts initial clearance to ensure protectability
- **IOM Validation**: Laura Hughes (IOM IP Counsel) conducts clearance searches from Douglas office, using IPCC's IOM-based IP research subscriptions

### uniqueness-validator (`uniqueness-validator`)
- **Role**: Validate that identified IP is unique, non-obvious, and defensible
- **Category**: validation
- **Estimated Time**: 5-7 hours
- **Reads**: `Documentation/IN PROCESS/phase_1/IP_Opportunity_Map.md`, `Documentation/IN PROCESS/phase_1/Industry_Landscape_Report.md`
- **Writes**: `Documentation/IN PROCESS/phase_1/Uniqueness_Analysis.md`
- **DEMPE Focus**: **Protection** - IPCC validates IP will be protectable and defensible
- **IOM Validation**: Laura Hughes and Michael Chen jointly perform analysis in IOM, ensuring technical and commercial uniqueness from IOM perspective

### governance-agent (Cross-Cutting)
- **Role**: Validate all Phase 1 outputs for compliance and commercial justification
- **Category**: governance
- **Estimated Time**: 3-4 hours
- **Reads**: All Phase 1 outputs
- **Writes**: `.ipcc/control_register.csv`, `.ipcc/audit_log.csv`, governance cover sheet
- **DEMPE Focus**: **Maintenance** - IPCC maintains governance oversight of IP program
- **IOM Validation**: David Thompson (IOM Governance Lead) validates all outputs meet compliance standards
- **Checks**: Commercial purpose articulated, DEMPE allocated to IOM, no transfer language, risk screening complete
- **Blocks**: If commercial purpose insufficient, if DEMPE not allocated to IOM, if high-risk unaddressed

## Workflow Steps

### Step 1: Discovery Call and Fact-Finding
**Agent**: ip-opportunity-clearance
**Duration**: 2-3 hours (1.5 hour call + documentation)

**Tasks**:
1. Michael Chen and Laura Hughes lead discovery call from IPCC Douglas office
2. Review client's business model in detail: products, services, customers, distribution, revenue streams
3. Explore IP already in use: brands, software, content, data, designs, processes, know-how
4. Identify gaps: what IP client needs but doesn't have
5. Discuss commercial objectives: market expansion, licensing opportunities, financing, exit planning
6. Map current DEMPE: where does IP creation/management happen today? (Often UK or ad hoc)
7. Document client's pain points: brand inconsistency, IP infringement risk, inability to license, valuation for financing
8. Establish timeline: when does client need IP operational?

**DEMPE Activities**:
- **Development**: IPCC identifies what IP to develop for client
- **Exploitation**: IPCC identifies licensing and commercialization opportunities

**IOM Substance Evidence**:
- Call conducted from IPCC Douglas office (Michael Chen, Laura Hughes)
- Meeting minutes recorded in IOM timezone, stored in IOM Supabase
- Client hears from IOM-based personnel (accents, office background, IOM phone numbers)
- Call recording file metadata shows IOM upload location

**Outputs**:
- Meeting minutes (embedded in IP Opportunity Map)

### Step 2: Industry and Competitive Analysis
**Agent**: industry-competitor
**Duration**: 5-7 hours

**Tasks**:
1. James O'Brien researches client's industry sector
2. Identify top 5-10 competitors and analyze their IP strategies:
   - Trademark portfolios (search USPTO, UKIPO, EUIPO)
   - Patent filings (search WIPO, Google Patents)
   - Licensing models (public announcements, SEC filings if listed)
   - Pricing strategies (website research, industry reports)
3. Benchmark royalty rates in client's sector (RoyaltyRange, Licensing Executives Society)
4. Assess market trends: IP-driven differentiation, consolidation, tech disruption
5. Identify white space: IP opportunities competitors haven't exploited
6. Quantify market size and growth rates (industry reports, public data)
7. Document findings in Industry Landscape Report

**DEMPE Activities**:
- **Enhancement**: IPCC performs market research to enhance client's IP positioning
- **Exploitation**: IPCC identifies how competitors monetize IP, informing IPCC's licensing strategy for client

**IOM Substance Evidence**:
- Research conducted by James O'Brien from IPCC Douglas office
- Database subscriptions (e.g., RoyaltyRange) billed to IPCC IOM entity
- Report generated on IOM-based systems (file metadata, timestamps)
- James's employment contract and payroll records confirm IOM location

**Outputs**:
- `Documentation/IN PROCESS/phase_1/Industry_Landscape_Report.md` - Competitive analysis and market benchmarking

### Step 3: IP Opportunity Identification
**Agent**: ip-opportunity-clearance
**Duration**: 4-5 hours

**Tasks**:
1. Laura Hughes identifies specific IP assets IPCC should create:
   - **Trademarks**: Brand names, logos, taglines (if client needs brand identity)
   - **Copyrights**: Software, marketing content, training materials, designs
   - **Trade Secrets**: Proprietary processes, customer data, algorithms
   - **Patents**: If client has patentable inventions (less common for SMEs)
   - **Data IP**: Customer databases, analytics models
2. For each IP asset, document:
   - What it is (description)
   - Why it's valuable (commercial benefit)
   - Who will use it (client as licensee)
   - How IPCC will create it (development plan)
3. Prioritize IP by commercial importance (must-have vs. nice-to-have)
4. Estimate creation costs and timelines

**DEMPE Activities**:
- **Development**: IPCC plans what IP to develop
- **Protection**: IPCC identifies registrable IP (TMs, patents)

**IOM Substance Evidence**:
- IP identification performed by Laura Hughes (IOM IP Counsel)
- Opportunity Map document created on IOM systems
- Development plans specify IOM personnel for creation (Phase 4+)

**Outputs**:
- `Documentation/IN PROCESS/phase_1/IP_Opportunity_Map.md` - Catalog of IP IPCC will create

### Step 4: Preliminary Clearance Searches
**Agent**: ip-opportunity-clearance
**Duration**: 3-5 hours

**Tasks**:
1. For each identified trademark, Laura Hughes conducts clearance searches:
   - Search USPTO (US market)
   - Search UKIPO (UK market)
   - Search EUIPO (EU market if applicable)
   - Google search for common-law use
2. Identify conflicts: prior registrations, similar marks in same class
3. Assess risk: high (direct conflict), medium (similar mark different class), low (clear)
4. For high-risk marks, suggest alternatives
5. For software/content, conduct copyright search (limited; mostly ensuring not copied)
6. Document clearance status in IP Opportunity Map

**DEMPE Activities**:
- **Protection**: IPCC conducts clearance to ensure IP is protectable
- **Development**: Clearance informs what IP IPCC can safely develop

**IOM Substance Evidence**:
- Clearance searches performed by Laura Hughes from IOM office
- Search logs (database access records) show IOM IP address and timestamp
- Laura's work product (clearance opinions) stored in IOM Supabase

**Outputs**:
- Clearance findings embedded in IP Opportunity Map

### Step 5: Uniqueness and Defensibility Validation
**Agent**: uniqueness-validator
**Duration**: 5-7 hours

**Tasks**:
1. Laura Hughes and Michael Chen review IP Opportunity Map and Industry Landscape Report
2. For each IP asset, validate uniqueness:
   - Is it distinct from competitors? (Refer to competitive analysis)
   - Is it non-obvious? (For patents, or for substantive copyright)
   - Does it provide genuine commercial differentiation?
3. Assess defensibility:
   - Can IPCC enforce it? (Trademark registration, copyright registration, trade secret protection)
   - What's the litigation risk? (Strong marks vs. weak descriptive marks)
4. Quantify value drivers: How much revenue does this IP protect? How much does it enable?
5. Document findings in Uniqueness Analysis report
6. Flag any IP that is insufficiently unique or defensible (recommend removing from scope)

**DEMPE Activities**:
- **Protection**: IPCC validates IP will be protectable and defensible
- **Enhancement**: IPCC ensures IP enhances client's competitive position

**IOM Substance Evidence**:
- Uniqueness analysis performed by Laura Hughes and Michael Chen in IOM Douglas office
- Joint working session documented (meeting minutes, collaborative editing logs)
- Report generated on IOM systems

**Outputs**:
- `Documentation/IN PROCESS/phase_1/Uniqueness_Analysis.md` - Validation that IP is unique and defensible

### Step 6: Business Case Development
**Agent**: industry-competitor (reused for business case writing)
**Duration**: 4-5 hours

**Tasks**:
1. Michael Chen drafts Business Case Memo synthesizing findings
2. **Commercial Purpose Section**: Articulate non-tax business reasons for IP structure:
   - IP protection: Client's brand/software at risk without formal IP
   - Licensing opportunity: Client wants to license to third parties (revenue diversification)
   - Financing: Client needs IP valuation for bank financing or investor fundraising
   - Market expansion: IP enables entry into new geographies or verticals
   - Exit planning: IP increases company valuation for future sale
3. Quantify benefits where possible:
   - Licensing revenue potential: £X annually
   - Valuation uplift: Y% increase in company value
   - Risk mitigation: £Z potential loss avoided (infringement risk)
4. **Proportionality**: Show benefits exceed costs (structure fees < commercial benefits)
5. **DEMPE Allocation**: Preliminary map of DEMPE functions to IOM personnel
6. **Risk Screening**: Identify GAAR, CFC, DPT, BEPS risks and mitigation strategies
7. **Recommended Model**: Select Model A (ring-fenced cell) or Model B (single entity) based on client's needs

**DEMPE Activities**:
- **Development**: Business case justifies what IPCC will develop
- **Exploitation**: Business case plans how IPCC will license IP to client and potentially third parties

**IOM Substance Evidence**:
- Business case drafted by Michael Chen in IOM
- Financial projections calculated using IOM-based financial models
- Approval to proceed comes from IPCC IOM board (if required)

**Outputs**:
- `Documentation/IN PROCESS/phase_1/Business_Case_Memo.md` - Commercial justification for IP structure

### Step 7: Risk Screening
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. David Thompson reviews all Phase 1 outputs for compliance risks
2. **GAAR (General Anti-Abuse Rule) Screening**:
   - Is there genuine commercial purpose? (Yes, documented in Business Case)
   - Are benefits proportionate to costs? (Yes, quantified in Business Case)
   - Are arrangements artificial? (No, IP genuinely created and exploited in IOM)
3. **CFC (Controlled Foreign Company) Screening**:
   - Will DEMPE occur in IOM (not UK)? (Yes, IOM personnel allocated)
   - Will IOM entity have substance? (Yes, personnel, premises, expenditure planned)
4. **DPT (Diverted Profits Tax) Screening**:
   - Are arrangements lacking economic substance? (No, IOM substance planned)
   - Is there tax mismatch exploitation? (No, arm's length pricing planned in Phase 3)
5. **BEPS (Base Erosion and Profit Shifting) Screening**:
   - Does DEMPE align with value creation? (Yes, DEMPE in IOM where IP owned)
   - Are transfer pricing docs planned? (Yes, Phase 5)
6. **ESR (Economic Substance Requirements) Screening**:
   - Will IOM entity meet ESR? (Yes, adequate people, premises, expenditure planned)
7. Document risk assessment and mitigation strategies
8. If high-risk, escalate to IPCC Compliance Committee

**DEMPE Activities**:
- **Maintenance**: IPCC maintains compliance oversight

**IOM Substance Evidence**:
- Risk screening performed by David Thompson (IOM Governance Lead)
- Compliance Committee (if needed) meets in IOM

**Outputs**:
- Risk screening summary embedded in Business Case Memo or separate risk memo

### Step 8: Structural Model Selection
**Agent**: governance-agent
**Duration**: 1 hour

**Tasks**:
1. Based on Business Case and risk screening, recommend structural model:
   - **Model A (Ring-Fenced Cell)**: If client needs separation (e.g., multiple business units, external investors, enhanced asset protection)
   - **Model B (Single Entity Baseline)**: If client structure is simple (single business, no external investors)
2. Document rationale for selection
3. Obtain client preliminary agreement on model

**DEMPE Activities**:
- **Development**: Structural planning for IP holding entity

**IOM Substance Evidence**:
- Model selection decision made by IPCC IOM personnel (Michael Chen, David Thompson)
- Decision documented in IOM governance register

**Outputs**:
- Model recommendation embedded in Business Case Memo

### Step 9: Governance Validation
**Agent**: governance-agent
**Duration**: 2 hours

**Tasks**:
1. Validate all Phase 1 documents have proper YAML front matter
2. Check Industry Landscape Report is substantive (>500 words, competitor analysis complete)
3. Check IP Opportunity Map identifies specific IP (not vague "brand IP")
4. Check Uniqueness Analysis validates each IP asset
5. Check Business Case Memo has Commercial Purpose and DEMPE sections
6. Ensure no transfer language (only creation language: IPCC creates, client licenses)
7. Verify IOM personnel named for all DEMPE functions
8. Check risk screening complete with no unaddressed high-risks
9. Prepare governance cover sheet for Phase 1
10. Update control register with Phase 1 completion status (pending HITL approval)

**DEMPE Activities**:
- **Maintenance**: IPCC maintains governance oversight

**IOM Substance Evidence**:
- Governance validation by David Thompson in IOM
- Cover sheet signed electronically by IOM personnel

**Outputs**:
- `.ipcc/control_register.csv` - Updated with Phase 1 status
- `.ipcc/audit_log.csv` - Updated with validation timestamp and SHA256 hashes
- `Documentation/IN PROCESS/phase_1/GOVERNANCE_COVERSHEET_phase_1.md` - Draft cover sheet

## Outputs

**Primary Deliverables**:

### Industry Landscape Report
- **Template**: `templates/phase_1/Industry_Landscape_Report.md`
- **Agent**: industry-competitor
- **DEMPE Evidence**: Documents IPCC's market research (Enhancement function) to inform IP development strategy
- **Compliance**: GAAR defense - demonstrates commercial market analysis underpinning IP decisions
- **Location**: `Documentation/IN PROCESS/phase_1/Industry_Landscape_Report.md`

### IP Opportunity Map
- **Template**: `templates/phase_1/IP_Opportunity_Map.md`
- **Agent**: ip-opportunity-clearance
- **DEMPE Evidence**: Documents IPCC's IP identification and clearance (Development + Protection functions)
- **Compliance**: BEPS alignment - DEMPE planning aligned with value creation; DPT defense - substantive IP activities planned
- **Location**: `Documentation/IN PROCESS/phase_1/IP_Opportunity_Map.md`

### Uniqueness Analysis
- **Template**: Custom template (Phase 1 specific)
- **Agent**: uniqueness-validator
- **DEMPE Evidence**: Documents IPCC's validation that IP is protectable (Protection function)
- **Compliance**: GAAR defense - demonstrates IP has genuine commercial value and differentiation
- **Location**: `Documentation/IN PROCESS/phase_1/Uniqueness_Analysis.md`

### Business Case Memo
- **Template**: Custom template (Phase 1 specific)
- **Agent**: industry-competitor (business case writing)
- **DEMPE Evidence**: Documents commercial rationale and preliminary DEMPE allocation to IOM
- **Compliance**: Addresses GAAR, CFC, DPT, BEPS, ESR comprehensively; establishes commercial purpose
- **Location**: `Documentation/IN PROCESS/phase_1/Business_Case_Memo.md`

**Governance Artifacts**:
- Control register entry (Phase 1 initiated and completed)
- Audit log entries with SHA256 hashes of all Phase 1 outputs
- Governance cover sheet (draft, pending HITL approval)

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] Industry Landscape Report generated (>500 words, 5+ competitors analyzed)
   - [ ] IP Opportunity Map generated (3+ IP assets identified with descriptions)
   - [ ] Uniqueness Analysis generated (each IP asset validated)
   - [ ] Business Case Memo generated (commercial purpose articulated, DEMPE allocated)
   - [ ] All documents have complete YAML metadata
   - [ ] All documents pass automated validation

2. **DEMPE Evidence**:
   - [ ] Development function: IPCC identified IP to develop (IP Opportunity Map)
   - [ ] Enhancement function: IPCC analyzed market to enhance client position (Industry Landscape Report)
   - [ ] Protection function: IPCC conducted clearance and validated protectability (IP Opportunity Map, Uniqueness Analysis)
   - [ ] Exploitation function: IPCC planned licensing strategy (Business Case Memo)
   - [ ] All DEMPE activities allocated to named IOM personnel (James O'Brien, Laura Hughes, Michael Chen)
   - [ ] No transfer language; only creation language (IPCC creates, client licenses from inception)

3. **Compliance**:
   - [ ] Commercial purpose documented in Business Case Memo with specific, quantified benefits
   - [ ] GAAR defense: Proportionate benefits demonstrated (£X benefits > £Y costs)
   - [ ] CFC defense: DEMPE allocated to IOM personnel, substance planned
   - [ ] DPT defense: Commercial arrangements justified, no artificial diversion
   - [ ] BEPS alignment: DEMPE = value creation location (IOM)
   - [ ] ESR compliance: IOM personnel, premises confirmed (from Phase 0), activities planned

4. **Governance**:
   - [ ] Risk screening complete (GAAR, CFC, DPT, BEPS, ESR) with no unaddressed high-risks
   - [ ] Structural model selected (A or B) with rationale documented
   - [ ] Governance cover sheet drafted
   - [ ] Control register updated with Phase 1 status
   - [ ] Audit trail logged with immutable timestamps and SHA256 hashes
   - [ ] Michael Chen (Strategy Consultant) or David Thompson (Governance Lead) approval obtained
   - [ ] No BLOCKING deviations

5. **Quality**:
   - [ ] All documents > 500 words of substantive content
   - [ ] No placeholder text (e.g., "[Client Name]" replaced with actual client)
   - [ ] Specific IP assets named (not vague "brand IP" but "Logo: TechCo Thunderbolt Design")
   - [ ] Competitor names and details included (not generic "competitors")
   - [ ] Commercial benefits quantified where possible (£X licensing revenue, Y% valuation uplift)

**Approval Authority**: IPCC Strategy Consultant (Michael Chen) must approve Business Case before `/ipcc complete phase 1`

## Gate Blockers

**This phase CANNOT proceed if:**
- ❌ Commercial purpose insufficient or purely tax-driven
- ❌ No genuine IP opportunities identified (client has no protectable IP)
- ❌ DEMPE not allocated to IOM (e.g., client insists on UK-based IP management)
- ❌ Transfer language present (client insists on "assigning" IP to IPCC rather than IPCC creating)
- ❌ High-risk unaddressed (e.g., GAAR risk unmitigated, CFC substance insufficient)
- ❌ Clearance shows fatal conflicts (proposed trademarks already registered by competitors)
- ❌ Client refuses recommended structural model without valid alternative

**Remediation**: Address blocking issues and re-run `/ipcc governance-check` before retry. Commercial purpose must be strengthened in Business Case Memo. DEMPE must be re-allocated to IOM. Transfer language must be removed and replaced with creation language.

## Next Phase Handoff

**Phase 2 requires**:
- IP Opportunity Map (defines what IP to value)
- Industry Landscape Report (provides benchmarking data for valuation)
- Business Case Memo (commercial context for valuation)
- Uniqueness Analysis (validates IP value drivers)
- Structural model selection (informs financial modeling)

**IOM Personnel Continuity**:
- Laura Hughes continues as IP Counsel into Phase 2 (valuation context)
- Michael Chen continues as Strategy Consultant (financial modeling oversight)
- Phase 2 adds: **Alison McKay (Valuation Specialist)**, **Richard Foster (Financial Analyst)** for detailed valuation work

**Governance**:
- Control register entry for Phase 1 marked "completed" with approval timestamp
- Phase 2 entry created in control register (status: "initiated")
- Audit log records Phase 1→2 transition
- Business Case Memo becomes foundational document for all subsequent phases

---

**Phase 1 establishes the strategic direction**: IPCC has identified what IP to create, validated its commercial value, allocated preliminary DEMPE to IOM personnel, and obtained client agreement to proceed. Phase 2 will benchmark and value this IP to set defensible pricing for licensing arrangements.
