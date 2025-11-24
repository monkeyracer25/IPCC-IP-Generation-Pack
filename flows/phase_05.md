# Phase 5 — Compliance Validation & TP Study

## Overview

**Objective**: Prove arm's-length pricing and legislative compliance through comprehensive transfer pricing study, controlled foreign company (CFC) analysis, diverted profits tax (DPT) defense, general anti-abuse rule (GAAR) compliance, and withholding tax (WHT) treaty optimization.

**Duration**: 20-35 hours

**Critical Success Factors**:
- Transfer Pricing (TP) Study demonstrates arm's-length royalty rates and service fees using OECD Transfer Pricing Guidelines
- CFC analysis proves IOM entity has genuine substance and avoids UK CFC charge
- DPT analysis demonstrates arrangements have commercial purpose and are not contrived
- GAAR defense proves proportionate benefits and business purpose independent of tax
- WHT analysis optimizes UK→IOM royalty payments under UK-IOM tax treaty
- All analyses support DEMPE allocation to IOM (not UK)
- Economic Substance Requirements (ESR) compliance evidence complete
- Tax risk assessment identifies and mitigates all material risks

## Prerequisites

**Required Inputs:**
- Outbound Licence Agreement from Phase 4 (royalty terms, IP scope)
- Service Agreements from Phase 4 (service fee terms, if applicable)
- MSA IP Creation from Phase 4 (IP assignment, development arrangements)
- Financial Model from Phase 3 (projections, profitability analysis)
- Pricing Memorandum from Phase 3 (benchmarking data, methodology)
- DEMPE Allocation Matrix from Phase 3 (function allocation to IOM personnel)
- Board Resolutions and Minutes from Phase 4 (IOM decision-making evidence)
- Chain of Title Report from Phase 4 (IP ownership evidence)
- UK client financial data: historical P&Ls, forecasts, tax returns (if available)
- IPCC IOM entity data: personnel records, premises evidence, expenditure records

**Required Access:**
- Transfer pricing databases (BvD Osiris, RoyaltyRange, Royalty Stat, S&P Capital IQ)
- OECD Transfer Pricing Guidelines (latest edition)
- UK tax legislation: TIOPA 2010 Part 9A (CFC), Finance Act 2015 (DPT), Finance Act 2013 (GAAR)
- IOM tax legislation: Income Tax Act 1970, Economic Substance Act 2019
- UK-IOM Double Tax Treaty (2019)
- HMRC guidance: CFC guidance notes, DPT guidance, GAAR guidance panel opinions

**Required Personnel:**
- IOM Tax Advisor (IPCC) - lead transfer pricing and tax risk analysis
- IOM Finance Director (IPCC) - financial analysis and profitability review
- IOM Legal Counsel (IPCC) - legal compliance review
- UK Tax Advisor (client or external) - UK tax position review
- Transfer Pricing Specialist (external if needed) - TP study preparation and sign-off
- Economic Substance Officer (IPCC/IOM) - ESR compliance evidence gathering

**Pre-Phase Checklist:**
- [ ] Phase 4 completed and approved (all legal documentation finalized)
- [ ] Financial model and pricing methodology from Phase 3 available
- [ ] DEMPE allocation to IOM documented and evidenced
- [ ] Access to transfer pricing databases arranged
- [ ] IOM entity substance evidence gathered (personnel, premises, expenditure)
- [ ] UK client willing to provide financial data for TP study

## Agents

This phase deploys the following agents:

### wht-treaty (`wht-treaty`)
- **Role**: Analyze withholding tax on UK→IOM royalty payments and optimize under UK-IOM tax treaty
- **Category**: tax
- **Estimated Time**: 7-10 hours
- **Reads**: `Documentation/COMPLETED/phase_4/Outbound_Licence_Agreement.md`, UK-IOM Double Tax Treaty (2019), UK domestic WHT legislation
- **Writes**: `Documentation/IN PROCESS/phase_5/WHT_Analysis_Memo.md`, `Documentation/IN PROCESS/phase_5/Treaty_Relief_Application_Draft.md`
- **DEMPE Focus**: Exploitation (royalty payments are exploitation income)
- **IOM Validation**: Confirms royalties flow UK→IOM; IOM entity is beneficial owner entitled to treaty relief

### tax-risk (`tax-risk`)
- **Role**: Comprehensive tax risk assessment covering CFC, DPT, GAAR, BEPS, and ESR
- **Category**: tax
- **Estimated Time**: 10-12 hours
- **Reads**: All Phase 3-4 outputs, DEMPE evidence, substance evidence
- **Writes**: `Documentation/IN PROCESS/phase_5/Tax_Risk_Assessment_Report.md`, `Documentation/IN PROCESS/phase_5/CFC_Analysis_Memo.md`, `Documentation/IN PROCESS/phase_5/DPT_Defense_Memo.md`, `Documentation/IN PROCESS/phase_5/GAAR_Defense_Memo.md`
- **DEMPE Focus**: All DEMPE (analyzes whether DEMPE in IOM is defensible under UK/IOM tax law)
- **IOM Validation**: Confirms IOM substance sufficient for CFC exemption, DPT defense, GAAR compliance, ESR compliance

### transfer-pricing-specialist (External or Cross-Cutting Agent)
- **Role**: Prepare OECD-compliant transfer pricing study with local file, master file, and country-by-country reporting considerations
- **Category**: tax
- **Estimated Time**: 15-20 hours (largest component of Phase 5)
- **Reads**: All Phase 3-4 outputs, financial data, benchmarking databases
- **Writes**: `Documentation/IN PROCESS/phase_5/Transfer_Pricing_Study.md`, `Documentation/IN PROCESS/phase_5/TP_Study_Appendices/` (benchmarking data, financial analysis, functional analysis)
- **DEMPE Focus**: All DEMPE (TP study validates arm's-length allocation of profits based on DEMPE)
- **IOM Validation**: TP study demonstrates IOM entity performs DEMPE and deserves associated profits

### governance-agent (Cross-Cutting)
- **Role**: Validate all compliance analyses for completeness, accuracy, and alignment with DEMPE allocation
- **Category**: governance
- **Estimated Time**: 5-7 hours
- **Checks**: TP study OECD-compliant, CFC/DPT/GAAR defenses robust, WHT analysis correct, ESR compliance demonstrated, all tax risks identified and mitigated
- **Blocks**: If arm's-length pricing not proven, substance evidence inadequate, tax risks unmitigated, or DEMPE allocation unsupported
- **Approvals**: Required before phase completion; generates governance cover sheet

## Workflow Steps

### Step 1: Transfer Pricing Study Preparation

**Agent**: transfer-pricing-specialist
**Duration**: 15-20 hours

**Tasks**:
1. **Functional Analysis (DEMPE-Focused)**:
   - Identify functions performed by IPCC IOM and UK client (use DEMPE Allocation Matrix from Phase 3)
   - Assess assets employed: IP assets (owned by IOM), tangible assets (UK operations), financial assets
   - Evaluate risks assumed: IP development risk (IOM), market risk (UK), credit risk (shared)
   - Conclusion: IOM entity performs strategic DEMPE functions (high value); UK entity performs routine implementation (limited risk)

2. **Economic Analysis**:
   - Industry analysis: market conditions, competitive landscape, profit drivers
   - Business strategy: client's business model, IP's role in value creation
   - Review financial model from Phase 3: revenue projections, cost structure, profitability
   - Identify tested party: typically UK licensee (as routine party)
   - Identify appropriate transfer pricing method for each transaction type:
     - **Royalty payments (IP license)**: Comparable Uncontrolled Price (CUP) method preferred; Transactional Net Margin Method (TNMM) as alternative
     - **Service fees (if applicable)**: Cost-plus method typical for routine services

3. **Benchmarking Analysis (Royalty Rates)**:
   - Search transfer pricing databases (RoyaltyRange, Royalty Stat, BvD Osiris) for comparable license agreements
   - Search filters:
     - Industry: same or similar (e.g., software, pharmaceuticals, consumer goods)
     - IP type: same (e.g., trademark, software, patent)
     - Geographic scope: similar territories (UK, Europe)
     - Agreement type: outbound licenses (licensor to licensee)
     - Date: recent agreements (last 5 years preferred)
   - Extract royalty rates from comparables: median rate, interquartile range
   - Apply comparability adjustments if needed (e.g., adjust for exclusivity, scope, term)
   - Compare client's royalty rate (from Phase 3 Pricing Memorandum) to benchmark range
   - Conclusion: Client's royalty rate is within arm's-length range (or adjust if outside range)

4. **Benchmarking Analysis (Service Fees, if applicable)**:
   - If Model A with service entities (AI Co, Marketing Co):
     - Search for comparable service providers performing similar functions
     - Extract cost-plus markups or net profit margins
     - Compare to client's service fee markup (from Phase 3)
     - Conclusion: Service fees are arm's-length

5. **Financial Analysis**:
   - Profitability analysis: Calculate profit margins for IPCC IOM and UK client
     - UK client: Operating margin (EBIT/Revenue) should be appropriate for routine licensee (typically 8-15%)
     - IOM entity: Operating margin should reflect DEMPE functions (higher margin, residual profit)
   - Consistency check: IOM entity's profitability consistent with DEMPE functions performed
   - UK entity's profitability consistent with routine licensee status
   - Conclusion: Profit allocation arm's-length and aligned with DEMPE

6. **OECD BEPS Action 8-10 (Intangibles) Analysis**:
   - Identify intangibles: IP assets owned by IOM entity
   - Perform DEMPE analysis: All DEMPE functions in IOM (documented in DEMPE Allocation Matrix)
   - Legal ownership: IPCC IOM (documented in Chain of Title Report)
   - Economic ownership: IPCC IOM (performs DEMPE, assumes risks, funds development)
   - Conclusion: IOM entity entitled to intangible-related returns per BEPS Actions 8-10

7. **Draft Transfer Pricing Study**:
   Structure per OECD Transfer Pricing Guidelines and BEPS Action 13 (Documentation):
   - **Executive Summary**: Key findings, arm's-length conclusion
   - **Chapter 1: Introduction**: Scope, purpose, entities, transactions
   - **Chapter 2: Business Overview**: Industry, business model, IP's role
   - **Chapter 3: Organizational Structure**: Legal structure, DEMPE allocation, IOM substance
   - **Chapter 4: Controlled Transactions**: Description of royalty and service fee transactions
   - **Chapter 5: Functional Analysis**: DEMPE functions, assets, risks for IOM and UK entities
   - **Chapter 6: Economic Analysis**: Industry analysis, financial review
   - **Chapter 7: Comparability Analysis**: Benchmarking methodology, search criteria
   - **Chapter 8: Benchmarking Results**: Comparable agreements, royalty rate range, conclusion
   - **Chapter 9: Conclusion**: Arm's-length pricing confirmed
   - **Appendices**: Benchmarking data, financial statements, DEMPE evidence, organizational charts

8. **TP Study Sign-Off**:
   - TP study reviewed and signed by qualified transfer pricing specialist (external or IOM Tax Advisor with credentials)
   - IPCC IOM Board approves TP study (board resolution)
   - UK client acknowledges TP study (for UK tax filing purposes)

**DEMPE Activities**:
- **All DEMPE**: TP study validates that IOM entity performs DEMPE and is entitled to associated profits

**IOM Substance Evidence**:
- **TP Study Section on Substance**: Dedicated section documenting IOM personnel, premises, expenditure, decision-making
- **ESR Compliance**: TP study cross-references ESR evidence (people, premises, process, proof)

**Outputs**:
- `Documentation/IN PROCESS/phase_5/Transfer_Pricing_Study.md` - Complete TP study (50-100 pages typical)
- `Documentation/IN PROCESS/phase_5/TP_Study_Appendices/` - Supporting data (benchmarking results, financial analysis, org charts)
- `Documentation/IN PROCESS/phase_5/TP_Study_Executive_Summary.pdf` - Summary for board/client review

**Validation Checks**:
- [ ] TP study follows OECD Transfer Pricing Guidelines structure
- [ ] Functional analysis aligns with DEMPE Allocation Matrix (IOM performs DEMPE)
- [ ] Benchmarking methodology robust (sufficient comparables, proper adjustments)
- [ ] Royalty rate within arm's-length range per benchmarking
- [ ] UK entity profitability appropriate for routine licensee (not stripped)
- [ ] IOM entity profitability reflects DEMPE functions (residual profit)
- [ ] BEPS Action 8-10 analysis confirms IOM entity entitled to intangible-related returns
- [ ] TP study signed by qualified specialist

### Step 2: Controlled Foreign Company (CFC) Analysis

**Agent**: tax-risk
**Duration**: 4-5 hours (within 10-12 hour estimate)

**Tasks**:
1. **CFC Legislation Overview**:
   - UK CFC rules: Taxation (International and Other Provisions) Act 2010 (TIOPA 2010) Part 9A
   - CFC charge applies if:
     - Foreign company (IPCC IOM) controlled by UK resident (if client owns IPCC, or if IPCC has UK parent)
     - CFC profits arise (non-trading finance profits, trading profits from assets/risks connected to UK)
     - No exemption applies
   - If CFC charge applies: UK parent taxed on apportioned CFC profits at UK corporation tax rate (25% from April 2023)

2. **CFC Gateway Tests**:
   - **Gateway 1: Interests from qualifying loan relationships**: Does IPCC IOM have interest income from loans to UK? Assess if applies.
   - **Gateway 2: Other finance profits**: Does IPCC IOM have other finance profits (e.g., hedging gains)? Assess if applies.
   - **Gateway 3: Trading profits attributable to UK activities**: Does IOM entity's trading profit arise from UK people/premises/functions? Critical gateway for IP companies.
   - **Gateway 4: Captive insurance**: Not applicable (IPCC not insurance company).
   - **Gateway 5: Solo consolidation**: Not applicable (rare).
   - **Gateway 6: Non-trading finance profits from UK activities**: Similar to Gateway 3 for non-trading income.
   - Conclusion: Likely Gateway 3 applies (IP royalty income potentially attributable to UK if UK performs DEMPE).

3. **CFC Exemptions Analysis**:
   If Gateway 3 applies, assess exemptions:
   - **Excluded territories exemption**: IOM not on excluded list (exemption not available).
   - **Low profits exemption**: CFC's accounting profits ≤ £500k or profit margin ≤ 10%. If applies, exemption available.
   - **Low profit margin exemption**: Tax-adjusted profit margin ≤ 10% (rare).
   - **Tax exemption**: CFC's local tax paid ≥ 75% of UK tax (unlikely for IOM 0% rate).
   - **Full economic substance exemption**: CFC has significant people, premises, and assets in IOM for carrying on business. Critical exemption for IP companies.
   - Conclusion: Likely rely on **Full Economic Substance Exemption** if low profits exemption not available.

4. **Economic Substance Test (for Full Exemption)**:
   - **Test 1: IOM entity has adequate premises and employees in IOM**: Evidence from Phase 4 (IOM office, IOM employees)
   - **Test 2: IOM entity's main business activities carried on in IOM**: DEMPE performed in IOM (evidenced by DEMPE Allocation Matrix, board minutes, employment contracts)
   - **Test 3: IOM entity's income generation activities predominantly in IOM**: Licensing decisions, IP strategy, exploitation planning all in IOM (not UK)
   - **Test 4: Senior management in IOM makes strategic decisions**: IOM Board (resident directors in IOM) approves licensing, pricing, development (board resolutions from Phase 4)
   - Conclusion: If all tests met, Full Economic Substance Exemption available → CFC charge avoided.

5. **CFC Risk Mitigation**:
   - If substance not sufficient: **Immediate remediation required**:
     - Hire more IOM employees
     - Increase IOM premises (larger office, dedicated IP team space)
     - Transfer more decision-making to IOM (ensure IOM Board approves all material IP decisions)
     - Increase IOM operating expenditure (more DEMPE costs in IOM)
   - Document substance evidence (ESR evidence from Phase 8 flows forward to this analysis)
   - Obtain IOM legal opinion confirming ESR compliance
   - Consider UK tax counsel opinion confirming CFC exemption available

6. **Draft CFC Analysis Memo**:
   - Summary of CFC rules
   - Gateway analysis: Which gateways apply?
   - Exemption analysis: Which exemptions available?
   - Substance test: Evidence IOM entity meets economic substance test
   - Conclusion: CFC charge does not apply (exemption available) OR CFC charge may apply (risk identified, mitigation required)
   - Recommendations: Actions to strengthen substance if needed

**DEMPE Activities**:
- **All DEMPE**: CFC analysis assesses whether DEMPE in IOM is sufficient to avoid UK CFC charge

**IOM Substance Evidence**:
- **Economic Substance Test Evidence**:
  - People: IOM employment contracts, payroll records, photos of employees at IOM office
  - Premises: IOM office lease, utility bills, photos of premises
  - Process: IOM Board meeting minutes, decision logs, approval authorities
  - Proof: ESR return filed with IOM authorities, control register, audit trail

**Outputs**:
- `Documentation/IN PROCESS/phase_5/CFC_Analysis_Memo.md` - CFC gateway and exemption analysis (15-25 pages)
- `Documentation/IN PROCESS/phase_5/CFC_Substance_Evidence_Checklist.xlsx` - Substance evidence tracker

**Validation Checks**:
- [ ] CFC gateway analysis complete and accurate
- [ ] Exemptions analyzed (Full Economic Substance Exemption focus)
- [ ] Substance evidence documented (people, premises, process, proof)
- [ ] IOM entity meets economic substance test (all 4 tests)
- [ ] Conclusion: CFC charge avoided OR risk identified with mitigation plan
- [ ] Recommendations actionable and specific

### Step 3: Diverted Profits Tax (DPT) Analysis

**Agent**: tax-risk (continued)
**Duration**: 3-4 hours (within 10-12 hour estimate)

**Tasks**:
1. **DPT Legislation Overview**:
   - UK DPT: Finance Act 2015, effective April 2015
   - DPT rate: 25% (higher than standard UK corporation tax to penalize artificial profit diversion)
   - DPT applies if:
     - UK company (or UK PE) enters into arrangements with non-UK entity
     - Arrangements lack commercial substance OR are designed to avoid UK tax
     - UK entity under-remunerated (insufficient profit retained in UK)
     - Mismatch in tax outcomes (UK deduction, IOM low/no tax)
   - HMRC has 12 months to issue DPT notice; review period allows HMRC to challenge arrangements

2. **DPT Section 86 Test (Avoided PE)**:
   - Section 86: Does IOM entity have UK permanent establishment (PE) that is avoided?
   - Analysis:
     - Does IPCC IOM have dependent agent in UK? (e.g., UK employees habitually conclude contracts on behalf of IOM entity)
     - Does IPCC IOM have fixed place of business in UK? (e.g., UK office used by IOM entity)
   - Conclusion: Likely no UK PE if UK client is independent licensee (not agent of IOM entity) and IOM entity has no UK fixed place.
   - Mitigation: Ensure UK client acts in own name and for own account (licensee, not agent); no IOM entity control over UK client operations.

3. **DPT Section 80 Test (Insufficient Economic Substance)**:
   - Section 80: Do arrangements lack commercial substance and result in UK tax advantage?
   - **Commercial Substance Test**:
     - Do arrangements have genuine commercial purpose independent of tax? (Yes: IP protection, licensing, market expansion - documented in Phase 1 Business Case and Phase 3 Commercial Purpose sections)
     - Are arrangements proportionate to commercial benefits? (Yes: benefits > costs per Phase 3 Financial Model)
   - **Insufficient Economic Substance Test**:
     - Does IOM entity have adequate people/premises/functions for business? (Yes: IOM employees, IOM office, DEMPE in IOM per Phase 3-4)
     - Is IOM entity actively engaged in business? (Yes: licensing, IP management, exploitation decisions all in IOM)
   - **UK Entity Remuneration Test**:
     - Is UK entity appropriately remunerated for functions performed? (Yes: UK entity retains 8-15% operating margin per TP study, arm's-length)
     - Is UK entity stripped to zero profit? (No: UK entity profitable per Financial Model)
   - Conclusion: Arrangements have commercial substance; IOM entity has economic substance; UK entity appropriately remunerated → DPT does not apply.

4. **DPT Risk Mitigation**:
   - If DPT risk identified:
     - **Increase UK entity profitability**: Adjust royalty rate downward to leave more profit in UK (re-run Phase 3 pricing)
     - **Strengthen IOM substance**: More IOM employees, more DEMPE in IOM (same as CFC mitigation)
     - **Document commercial purpose**: Enhance Business Case to show non-tax benefits (market protection, financing, IP security)
     - **Obtain HMRC clearance**: Consider HMRC Advance Clearance (not legally binding but indicative)

5. **Draft DPT Defense Memo**:
   - Summary of DPT rules
   - Section 86 analysis: UK PE avoidance risk? (Likely no)
   - Section 80 analysis: Commercial substance and UK entity remuneration analysis
   - Evidence: Commercial purpose (Business Case), substance (DEMPE evidence), arm's-length pricing (TP study)
   - Conclusion: DPT does not apply OR DPT risk identified (mitigation required)
   - Recommendations: Actions to mitigate DPT risk if identified

**DEMPE Activities**:
- **All DEMPE**: DPT analysis assesses whether IOM entity has genuine economic substance (DEMPE in IOM)

**IOM Substance Evidence**:
- **Section 80 Evidence**:
  - Commercial purpose: Business Case Memo (Phase 1), Commercial Purpose sections in all Phase 3-4 documents
  - Economic substance: DEMPE Allocation Matrix, IOM employment contracts, IOM Board minutes, IOM office evidence
  - UK entity remuneration: Financial Model (Phase 3), TP Study (Phase 5)

**Outputs**:
- `Documentation/IN PROCESS/phase_5/DPT_Defense_Memo.md` - DPT analysis and defense (10-20 pages)
- `Documentation/IN PROCESS/phase_5/DPT_Risk_Assessment.xlsx` - DPT risk factors and mitigation tracker

**Validation Checks**:
- [ ] DPT Section 86 and 80 analyzed
- [ ] Commercial purpose documented and robust
- [ ] IOM substance evidence sufficient (DEMPE in IOM)
- [ ] UK entity appropriately remunerated (not stripped)
- [ ] Conclusion: DPT does not apply OR risk identified with mitigation plan
- [ ] Recommendations actionable and specific

### Step 4: GAAR (General Anti-Abuse Rule) Analysis

**Agent**: tax-risk (continued)
**Duration**: 3-4 hours (within 10-12 hour estimate)

**Tasks**:
1. **GAAR Legislation Overview**:
   - UK GAAR: Finance Act 2013, effective 2013
   - GAAR applies if tax arrangements are "abusive"
   - **Abusive test**: Arrangements cannot reasonably be regarded as a reasonable course of action having regard to:
     - Tax legislation principles
     - Policy objectives of tax provisions
     - Double taxation agreements
   - **Consequences**: Tax advantage counteracted; penalties may apply
   - **GAAR Advisory Panel**: HMRC may refer case to independent panel for opinion (not binding but influential)

2. **Abusive Arrangements Test**:
   - Are arrangements abusive? Apply multi-factor test:
     - **Factor 1: Substantive results vs form**: Do arrangements have genuine commercial substance or are they artificial? (Genuine: IOM entity performs DEMPE, has substance, conducts real business)
     - **Factor 2: Contrived or abnormal steps**: Are steps contrived to obtain tax advantage? (No: IP holding structure common in industry; licensing arm's-length)
     - **Factor 3: Use of tax reliefs/provisions in way inconsistent with policy**: Are treaty benefits/exemptions used inconsistently with policy? (No: UK-IOM treaty intended to facilitate trade/investment; IOM ESR regime ensures substance)
     - **Factor 4: Proportionality**: Are tax benefits disproportionate to economic/commercial effects? (No: tax benefits proportionate to genuine commercial benefits per Phase 3 Financial Model)
     - **Factor 5: Contrived compensation or losses**: Are artificial losses or compensation arrangements involved? (No: UK entity profitable at arm's-length margin)
   - Conclusion: Arrangements are not abusive under GAAR.

3. **Commercial Purpose Defense**:
   - Document commercial purpose independent of tax:
     - **IP protection**: Centralize IP ownership in stable jurisdiction (IOM) with robust IP protection laws
     - **Licensing efficiency**: Single licensor (IOM entity) licenses to multiple territories/licensees (scalability)
     - **Financing optimization**: IP assets in IOM facilitate financing (IP as collateral) and investor confidence
     - **Market expansion**: IOM structure supports international expansion (not just UK)
     - **Risk mitigation**: IOM reduces UK operational risk; IOM substance ensures business continuity
   - Quantify benefits: £X revenue protected, Y% cost reduction, Z% financing cost savings (from Phase 3 Financial Model)
   - Proportionality: Total structure costs (setup + ongoing) < commercial benefits (demonstrate benefit > cost ratio)

4. **GAAR Precedents and Panel Opinions**:
   - Review GAAR Advisory Panel opinions on similar IP structures (if available publicly)
   - Identify favorable opinions supporting genuine IP holding structures with substance
   - Distinguish unfavorable opinions (typically artificial structures lacking substance, contrived steps)

5. **Draft GAAR Defense Memo**:
   - Summary of GAAR rules
   - Abusive test analysis: Multi-factor assessment
   - Commercial purpose defense: Detailed documentation with quantified benefits
   - Proportionality analysis: Benefits > costs (benefit-to-cost ratio calculated)
   - Conclusion: Arrangements are not abusive under GAAR
   - Recommendations: Maintain commercial substance; document non-tax benefits; avoid artificial steps

**DEMPE Activities**:
- **All DEMPE**: GAAR analysis confirms arrangements have genuine commercial substance (DEMPE in IOM) and are not abusive

**IOM Substance Evidence**:
- **Commercial Purpose Evidence**: Business Case Memo (Phase 1), Financial Model (Phase 3), Commercial Purpose sections in all documents
- **Substance Evidence**: DEMPE Allocation Matrix, IOM employment/premises/expenditure evidence, Board governance

**Outputs**:
- `Documentation/IN PROCESS/phase_5/GAAR_Defense_Memo.md` - GAAR analysis and defense (10-15 pages)
- `Documentation/IN PROCESS/phase_5/GAAR_Proportionality_Analysis.xlsx` - Benefit-cost analysis

**Validation Checks**:
- [ ] Abusive test analyzed (multi-factor)
- [ ] Commercial purpose documented and quantified
- [ ] Proportionality demonstrated (benefits > costs)
- [ ] GAAR precedents reviewed (if applicable)
- [ ] Conclusion: Arrangements not abusive
- [ ] Recommendations actionable and specific

### Step 5: Withholding Tax (WHT) Analysis and Treaty Relief

**Agent**: wht-treaty
**Duration**: 7-10 hours

**Tasks**:
1. **UK WHT on Royalties (Domestic Law)**:
   - UK domestic law: Income Tax Act 2007 (ITA 2007) Part 15 Chapter 6
   - UK WHT on royalty payments to non-residents: **20%** (unless reduced by treaty)
   - Royalty definition (UK law): Payments for use of IP (trademarks, copyrights, patents, know-how)
   - Withholding obligation: UK payer (client) must withhold 20% and remit to HMRC unless treaty relief applies
   - Penalties: Failure to withhold → UK payer liable for tax + penalties

2. **UK-IOM Double Tax Treaty (2019)**:
   - UK-IOM DTT entered into force: December 2019
   - Article 12 (Royalties): Royalties arising in UK and paid to IOM resident may be taxed in IOM (residence state)
   - **Treaty WHT rate**: 0% (royalties exempt from UK WHT if beneficial owner resident in IOM and treaty conditions met)
   - Conditions for treaty relief:
     - **Beneficial ownership**: IOM entity (IPCC) is beneficial owner of royalty income (not mere conduit)
     - **Residence**: IPCC is resident in IOM for tax purposes (IOM Tax Residency Certificate required)
     - **Treaty entitlement**: No treaty abuse provisions apply (principal purpose test, limitation on benefits)
   - Conclusion: If conditions met, UK→IOM royalties exempt from UK WHT (0% rate).

3. **Beneficial Ownership Test**:
   - Is IPCC IOM the beneficial owner of royalty income?
     - **Yes** if:
       - IPCC has legal ownership of IP (Chain of Title Report shows IPCC owns IP)
       - IPCC has economic substance and performs DEMPE (DEMPE Allocation Matrix, substance evidence)
       - IPCC has discretion over royalty income (IOM Board decides how to use income, not obligated to pass through to parent)
       - IPCC bears risks associated with IP ownership (development risk, market risk, enforcement risk)
     - **No** (red flag) if:
       - IPCC is mere conduit (receives royalties and immediately passes to another entity without discretion)
       - IPCC lacks substance (no IOM employees, no IOM decision-making)
   - Conclusion: IPCC is beneficial owner if substance present (Phase 4 governance evidence supports).

4. **IOM Tax Residency**:
   - IOM tax residency for companies: managed and controlled in IOM (IOM Companies Act 2006)
   - Evidence of management and control in IOM:
     - IOM Board meetings held in IOM (Phase 4 Board minutes)
     - IOM-resident directors constitute majority of board
     - Strategic decisions made by IOM Board (board resolutions)
   - Obtain IOM Tax Residency Certificate from IOM Assessor of Income Tax (required for treaty claim)

5. **Treaty Relief Application Process (UK)**:
   - UK treaty relief claim: Form "ROYALTIES-1" (HMRC form for treaty relief on royalties)
   - Supporting documents:
     - IOM Tax Residency Certificate (from IOM authorities)
     - Royalty agreement (Outbound Licence Agreement from Phase 4)
     - Beneficial ownership declaration (IPCC declares it is beneficial owner)
     - Substance evidence (summary of IOM employees, premises, DEMPE functions)
   - Submission: UK payer (client) submits to HMRC before making first royalty payment (or applies for relief retrospectively)
   - HMRC decision: If approved, UK payer authorized to pay royalties without WHT (0% rate)

6. **Alternative: Gross Payment Without WHT (if treaty relief pre-approved)**:
   - If HMRC approves treaty relief in advance, UK client pays royalties gross (no WHT deduction)
   - If treaty relief not pre-approved, UK client must withhold 20%, then IPCC reclaims from HMRC (refund process, slower)

7. **WHT Planning Recommendations**:
   - **Recommendation 1**: Obtain IOM Tax Residency Certificate immediately (before first royalty payment)
   - **Recommendation 2**: Submit HMRC treaty relief application before first payment (avoid withholding and refund process)
   - **Recommendation 3**: Maintain beneficial ownership substance (continue IOM DEMPE, avoid conduit arrangements)
   - **Recommendation 4**: Document treaty entitlement (maintain substance evidence, review annually)

8. **Draft WHT Analysis Memo**:
   - Summary of UK WHT rules (domestic law: 20% rate)
   - UK-IOM Treaty Article 12 analysis (0% treaty rate available)
   - Beneficial ownership test: Evidence IPCC is beneficial owner
   - IOM tax residency: Evidence and certificate requirement
   - Treaty relief application process: Steps and timeline
   - Conclusion: Treaty relief available; WHT rate 0% if conditions met
   - Recommendations: Actions to claim treaty relief

9. **Draft Treaty Relief Application** (for HMRC):
   - Complete HMRC Form ROYALTIES-1 (or equivalent)
   - Attach supporting documents: IOM Tax Residency Certificate, beneficial ownership declaration, royalty agreement summary
   - Ready for UK client to submit to HMRC

**DEMPE Activities**:
- **Exploitation**: Royalty payments are exploitation income; WHT analysis ensures efficient royalty flow UK→IOM

**IOM Substance Evidence**:
- **Beneficial Ownership Evidence**: DEMPE in IOM, legal ownership (Chain of Title), economic substance (DEMPE Allocation Matrix, employment contracts, board governance)
- **Tax Residency Evidence**: IOM Board meetings in IOM, IOM-resident directors, IOM Tax Residency Certificate

**Outputs**:
- `Documentation/IN PROCESS/phase_5/WHT_Analysis_Memo.md` - WHT and treaty analysis (15-20 pages)
- `Documentation/IN PROCESS/phase_5/Treaty_Relief_Application_Draft.md` - Completed HMRC Form ROYALTIES-1 with supporting docs
- `Documentation/IN PROCESS/phase_5/Beneficial_Ownership_Declaration.pdf` - Declaration for treaty claim

**Validation Checks**:
- [ ] UK WHT domestic rate identified (20%)
- [ ] UK-IOM Treaty Article 12 analyzed (0% treaty rate)
- [ ] Beneficial ownership test met (IPCC is beneficial owner)
- [ ] IOM tax residency confirmed (certificate obtained or process initiated)
- [ ] Treaty relief application drafted and ready for submission
- [ ] Conclusion: 0% WHT available under treaty
- [ ] Recommendations actionable (obtain certificate, submit application)

### Step 6: Comprehensive Tax Risk Assessment

**Agent**: tax-risk (consolidation)
**Duration**: 2-3 hours (within 10-12 hour estimate)

**Tasks**:
1. **Consolidate Tax Risk Analyses**:
   - Compile findings from CFC, DPT, GAAR, WHT analyses
   - Identify all tax risks:
     - CFC risk: High/Medium/Low based on substance adequacy
     - DPT risk: High/Medium/Low based on commercial purpose and UK entity remuneration
     - GAAR risk: High/Medium/Low based on commercial substance and proportionality
     - WHT risk: High/Medium/Low based on beneficial ownership and treaty entitlement
     - BEPS risk: Compliance with Actions 5, 8-10, 13 (substance, DEMPE, documentation)
     - ESR risk: Compliance with IOM Economic Substance Requirements

2. **Risk Rating Matrix**:
   Create risk matrix:
   - **High risk**: Immediate remediation required; could result in tax charge/penalties
   - **Medium risk**: Mitigation recommended; monitor and strengthen
   - **Low risk**: Acceptable; maintain current position

   Example:
   | Risk Factor | Current Position | Risk Rating | Mitigation |
   |------------|------------------|-------------|------------|
   | CFC charge | Substance present; exemption likely available | Low | Maintain IOM substance; obtain IOM legal opinion |
   | DPT charge | Commercial purpose documented; UK entity profitable | Low | Document commercial benefits annually |
   | GAAR challenge | Proportionate benefits; genuine substance | Low | Maintain commercial purpose documentation |
   | WHT (treaty relief) | Beneficial ownership conditions met | Low-Medium | Obtain IOM Tax Residency Certificate; submit treaty claim |
   | BEPS compliance | DEMPE in IOM; TP study complete | Low | Update TP study annually |
   | ESR compliance | People, premises, process, proof present | Low | File ESR return annually; maintain evidence |

3. **Mitigation Recommendations**:
   For each medium/high risk:
   - Specific action required (e.g., "Hire 2 additional IOM employees in IP management roles")
   - Responsible party (e.g., "IOM Finance Director")
   - Timeline (e.g., "Within 6 months")
   - Success criteria (e.g., "CFC economic substance test clearly met")

4. **Optional: Advance Tax Rulings**:
   - Consider applying for:
     - **UK HMRC Advance Clearance** (non-statutory, indicative): Confirm HMRC view on CFC/DPT/GAAR
     - **IOM Advance Tax Ruling**: Confirm IOM tax treatment
     - **UK-IOM Advance Pricing Agreement (APA)**: Confirm arm's-length pricing for royalties/fees (bilateral APA, involves both UK HMRC and IOM tax authorities)
   - Pros: Certainty, reduced dispute risk
   - Cons: Time-consuming (6-24 months), expensive, not legally binding (except APA)
   - Recommendation: Consider APA if material royalty amounts (e.g., >£5M annually) or high tax risk

5. **Draft Tax Risk Assessment Report**:
   - Executive summary: Overall tax risk rating, key findings
   - CFC analysis summary: Gateway, exemptions, substance, conclusion
   - DPT analysis summary: Commercial substance, UK entity remuneration, conclusion
   - GAAR analysis summary: Abusive test, commercial purpose, proportionality, conclusion
   - WHT analysis summary: Treaty entitlement, beneficial ownership, conclusion
   - BEPS compliance summary: Actions 5, 8-10, 13 compliance
   - ESR compliance summary: IOM Economic Substance Requirements met
   - Risk matrix: All risks rated with mitigation plans
   - Recommendations: Prioritized actions
   - Conclusion: Overall assessment (low/medium/high risk) and path forward

**DEMPE Activities**:
- **All DEMPE**: Tax risk assessment validates overall DEMPE allocation to IOM is defensible under all relevant tax regimes

**IOM Substance Evidence**:
- **Cross-Cutting Evidence**: All substance evidence from Phases 3-4 consolidated and validated

**Outputs**:
- `Documentation/IN PROCESS/phase_5/Tax_Risk_Assessment_Report.md` - Comprehensive tax risk report (25-40 pages)
- `Documentation/IN PROCESS/phase_5/Tax_Risk_Matrix.xlsx` - Risk rating matrix with mitigations
- `Documentation/IN PROCESS/phase_5/Mitigation_Action_Plan.xlsx` - Prioritized mitigation actions with timeline

**Validation Checks**:
- [ ] All tax risks identified (CFC, DPT, GAAR, WHT, BEPS, ESR)
- [ ] Each risk rated (High/Medium/Low)
- [ ] Mitigation plans specific and actionable
- [ ] Overall risk assessment clear (low/medium/high)
- [ ] Recommendations prioritized
- [ ] Path forward defined (maintain, mitigate, or restructure)

### Step 7: Governance Validation

**Agent**: governance-agent
**Duration**: 5-7 hours

**Validation Checks**:
- [ ] All compliance documents have complete YAML front matter with document_type: report|memo|analysis
- [ ] **Transfer Pricing Study complete and OECD-compliant**:
  - Functional analysis aligns with DEMPE Allocation Matrix (IOM performs DEMPE)
  - Benchmarking robust (sufficient comparables, proper methodology)
  - Royalty rate within arm's-length range
  - UK entity profitability appropriate (not stripped)
  - IOM entity profitability reflects DEMPE functions
  - TP study signed by qualified specialist
- [ ] **CFC analysis complete**:
  - Gateway and exemption analysis accurate
  - Economic substance evidence sufficient (people, premises, process, proof)
  - Conclusion clear: CFC charge avoided OR risk identified with mitigation
- [ ] **DPT analysis complete**:
  - Commercial substance demonstrated
  - UK entity appropriately remunerated
  - Conclusion clear: DPT does not apply OR risk identified with mitigation
- [ ] **GAAR analysis complete**:
  - Abusive test analyzed (not abusive)
  - Commercial purpose documented and quantified
  - Proportionality demonstrated (benefits > costs)
- [ ] **WHT analysis complete**:
  - Treaty entitlement confirmed
  - Beneficial ownership test met
  - IOM tax residency process initiated
  - Treaty relief application drafted
- [ ] **Tax risk assessment comprehensive**:
  - All risks identified and rated
  - Mitigation plans actionable
  - Overall risk rating clear
- [ ] **Commercial purpose documented** in all analyses (not solely tax-driven)
- [ ] **Substance evidence referenced** throughout (IOM DEMPE, governance, ESR)
- [ ] **DEMPE allocation validated**: All analyses support IOM DEMPE allocation
- [ ] **Arm's-length pricing validated**: TP study confirms pricing arm's-length
- [ ] Compliance frameworks addressed:
  - **GAAR**: Arrangements not abusive; commercial substance present
  - **CFC**: IOM substance sufficient; exemption available
  - **DPT**: Commercial purpose; UK entity remunerated
  - **BEPS**: DEMPE = value creation (IOM); documentation compliant
  - **ESR**: IOM entity meets 4 requirements (people, premises, process, proof)

**Failure Actions**:
- If TP study shows non-arm's-length pricing: **BLOCK** (return to Phase 3 to adjust pricing)
- If CFC substance insufficient: **BLOCK** (remediate IOM substance before proceeding)
- If DPT risk high (UK entity stripped): **BLOCK** (adjust pricing to increase UK profitability)
- If GAAR risk high (arrangements abusive): **BLOCK** (restructure or document commercial purpose)
- If WHT treaty relief unavailable (beneficial ownership test fails): **BLOCK** (strengthen substance)
- If ESR compliance inadequate: **BLOCK** (gather evidence or increase IOM activity)
- Document all deviations in governance log
- Require governance reviewer override for any critical deviations
- Generate governance cover sheet on completion

## Outputs

**Primary Deliverables:**

### Transfer Pricing Study
- **Template**: OECD TP Guidelines + BEPS Action 13 structure
- **Agent**: transfer-pricing-specialist
- **DEMPE Evidence**: IOM entity performs DEMPE and is entitled to intangible-related returns
- **Compliance**: OECD compliant, BEPS Actions 8-10 and 13 compliant, arm's-length pricing validated
- **Location**: `Documentation/IN PROCESS/phase_5/Transfer_Pricing_Study.md` + appendices

### CFC Analysis Memo
- **Template**: UK TIOPA 2010 Part 9A analysis structure
- **Agent**: tax-risk
- **DEMPE Evidence**: IOM substance sufficient for CFC exemption
- **Compliance**: CFC gateway and exemption analysis; economic substance test
- **Location**: `Documentation/IN PROCESS/phase_5/CFC_Analysis_Memo.md`

### DPT Defense Memo
- **Template**: UK Finance Act 2015 analysis structure
- **Agent**: tax-risk
- **DEMPE Evidence**: Commercial substance, IOM DEMPE, UK entity remuneration
- **Compliance**: DPT Section 80 and 86 analysis; commercial purpose defense
- **Location**: `Documentation/IN PROCESS/phase_5/DPT_Defense_Memo.md`

### GAAR Defense Memo
- **Template**: UK Finance Act 2013 analysis structure
- **Agent**: tax-risk
- **DEMPE Evidence**: Commercial purpose, proportionality, genuine substance
- **Compliance**: GAAR abusive test; commercial purpose defense
- **Location**: `Documentation/IN PROCESS/phase_5/GAAR_Defense_Memo.md`

### WHT Analysis Memo
- **Template**: UK-IOM DTT Article 12 analysis structure
- **Agent**: wht-treaty
- **DEMPE Evidence**: Beneficial ownership, IOM tax residency
- **Compliance**: Treaty entitlement; 0% WHT rate available
- **Location**: `Documentation/IN PROCESS/phase_5/WHT_Analysis_Memo.md`

### Treaty Relief Application
- **Template**: HMRC Form ROYALTIES-1 (or equivalent)
- **Agent**: wht-treaty
- **DEMPE Evidence**: Beneficial ownership declaration, IOM substance summary
- **Compliance**: Treaty claim documentation for HMRC submission
- **Location**: `Documentation/IN PROCESS/phase_5/Treaty_Relief_Application_Draft.md`

### Tax Risk Assessment Report
- **Template**: Comprehensive risk matrix template
- **Agent**: tax-risk
- **DEMPE Evidence**: Consolidates all substance evidence and compliance analyses
- **Compliance**: CFC, DPT, GAAR, WHT, BEPS, ESR compliance validated
- **Location**: `Documentation/IN PROCESS/phase_5/Tax_Risk_Assessment_Report.md`

**Governance Artifacts:**
- Control register entry (auto-generated on completion): timestamp, client, phase 5, documents, agent, status, reviewer, decision, deviations, SHA256
- Audit log entry with immutable timestamp and SHA256 hash
- Governance cover sheet (attached on completion): approvals, validation checks, deviations, sign-off

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] Transfer Pricing Study complete and signed (50-100 pages)
   - [ ] CFC Analysis Memo complete (15-25 pages)
   - [ ] DPT Defense Memo complete (10-20 pages)
   - [ ] GAAR Defense Memo complete (10-15 pages)
   - [ ] WHT Analysis Memo complete (15-20 pages)
   - [ ] Treaty Relief Application drafted and ready for submission
   - [ ] Tax Risk Assessment Report complete (25-40 pages)
   - [ ] All documents have complete YAML metadata with document_type
   - [ ] All documents pass governance validation (no critical deviations)

2. **DEMPE Evidence**:
   - [ ] **TP Study validates IOM DEMPE**: Functional analysis shows IOM performs DEMPE; IOM entity entitled to residual profits
   - [ ] **CFC analysis confirms IOM substance**: Economic substance test met (people, premises, process, proof in IOM)
   - [ ] **DPT analysis confirms commercial arrangements**: IOM entity has genuine substance; UK entity appropriately remunerated
   - [ ] **GAAR analysis confirms genuine structure**: Commercial purpose documented; proportionality demonstrated; substance present
   - [ ] **WHT analysis confirms beneficial ownership**: IPCC IOM is beneficial owner; IOM tax residency confirmed
   - [ ] **All analyses support IOM DEMPE allocation**: No analysis contradicts Phase 3 DEMPE allocation

3. **Compliance**:
   - [ ] **Arm's-length pricing validated**: TP study confirms royalty rates and service fees within arm's-length range per benchmarking
   - [ ] **CFC exemption available**: Full Economic Substance Exemption or Low Profits Exemption confirmed; CFC charge avoided
   - [ ] **DPT does not apply**: Commercial substance demonstrated; UK entity retains appropriate profit margin; arrangements not contrived
   - [ ] **GAAR not triggered**: Arrangements not abusive; commercial purpose independent of tax; proportionate benefits
   - [ ] **WHT treaty relief available**: 0% WHT rate under UK-IOM Treaty; beneficial ownership and tax residency conditions met
   - [ ] **BEPS compliant**: Actions 5 (substance), 8-10 (DEMPE), 13 (documentation) addressed
   - [ ] **ESR compliant**: IOM entity meets Economic Substance Requirements (4 tests passed)
   - [ ] **Overall tax risk**: Low to medium (acceptable for client); high risks mitigated with action plan

4. **Governance**:
   - [ ] Governance cover sheets attached to all major documents
   - [ ] Control register updated with Phase 5 entries
   - [ ] Audit trail logged with immutable timestamp and SHA256 hash
   - [ ] Human reviewer (IOM Tax Advisor, IOM Finance Director, and Governance Reviewer) approval obtained for all analyses
   - [ ] Client tax advisor review completed (UK client satisfied with tax position)
   - [ ] TP study signed by qualified transfer pricing specialist
   - [ ] IOM Board approves TP study and tax position (board resolution)
   - [ ] No BLOCKING deviations (or governance reviewer override if deviations present)

5. **Quality**:
   - [ ] All analyses professionally prepared (robust, evidence-based, legally defensible)
   - [ ] No placeholder text, TODOs, or "[Insert X]" language
   - [ ] Specific references: legislation sections cited, case law referenced (if applicable), benchmarking sources named
   - [ ] Quantitative analysis: Financial data, profitability metrics, royalty rates, tax rates calculated and verified
   - [ ] Risk ratings justified: Each risk rated with clear rationale
   - [ ] Recommendations actionable: Specific actions, responsible parties, timelines defined
   - [ ] External specialist review (if required): TP specialist, tax counsel, ESR advisor sign-off

**Approval Authority**: IOM Tax Advisor (IPCC) must approve all tax analyses; IOM Finance Director must approve TP study financial analysis; IOM Board must approve TP study and overall tax position via board resolution; UK client tax advisor must review and accept (for UK tax filing purposes). All approvals required before `/ipcc complete phase 5`.

## Gate Blockers

**This phase CANNOT proceed to completion if:**
- ❌ TP study shows royalty rate non-arm's-length (outside benchmarking range without justification)
- ❌ UK entity under-remunerated (loss-making or zero profit → DPT risk)
- ❌ IOM entity lacks substance (CFC exemption unavailable → CFC charge applies)
- ❌ Commercial purpose insufficient or missing (GAAR risk)
- ❌ Beneficial ownership test fails (WHT treaty relief unavailable → 20% WHT applies)
- ❌ ESR compliance inadequate (IOM regulatory risk)
- ❌ High tax risks identified without mitigation plan
- ❌ TP study not signed by qualified specialist
- ❌ IOM Tax Residency Certificate not obtained (for WHT treaty claim)
- ❌ Previous phase (Phase 4) not completed and approved
- ❌ Required approvals not obtained (IOM Tax Advisor, IOM Board, UK client tax advisor)

**Remediation**:
- If pricing non-arm's-length: Return to Phase 3, adjust royalty rates/service fees, re-run financial model, update Phase 4 licensing agreement
- If substance insufficient: Hire more IOM employees, expand IOM premises, increase IOM expenditure, enhance IOM Board governance
- If commercial purpose weak: Enhance Business Case documentation, quantify non-tax benefits, demonstrate proportionality
- If beneficial ownership fails: Strengthen IOM DEMPE, avoid conduit arrangements, ensure IOM discretion over royalty income
- If ESR non-compliant: Gather additional evidence or increase IOM activity (people, premises, process)
- Re-run governance checks after remediation, then retry phase completion

## Next Phase Handoff

**Phase 6 (Client Approval & Sign-Off) requires:**
- Transfer Pricing Study (for client review and board approval)
- Tax Risk Assessment Report (for client understanding of tax position and risks)
- CFC, DPT, GAAR, WHT analyses (for client tax advisor review)
- Treaty Relief Application (for client to submit to HMRC)
- All Phase 5 outputs demonstrating tax compliance and defensibility

**IOM Personnel Continuity**:
- IOM Tax Advisor continues to Phase 6 for client presentation and Q&A
- IOM Finance Director continues to Phase 6 for financial review with client CFO
- IOM Legal Counsel continues to Phase 6 for legal compliance confirmation
- All Phase 5 compliance work becomes foundation for ongoing monitoring in Phases 8-9

**Critical Handoff Notes**:
- Phase 6 client approval dependent on satisfactory tax position (low to medium risk)
- If high tax risks remain, client may decline to proceed (Phase 6 gate failure)
- Client tax advisor must review and accept TP study and tax analyses
- Client board must approve structure and tax position before implementation (Phase 7)
- IOM Tax Residency Certificate must be obtained before Phase 7 go-live (for WHT treaty claim)
- Any post-Phase 5 changes to pricing/structure require re-analysis (return to Phase 3 or 5)

---
