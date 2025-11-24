# Phase 9 — Review, Stress-Test & Exit Readiness

## Overview

**Objective**: Conduct annual compliance review, update valuation and TP study, stress-test the structure against regulatory challenges, and maintain exit readiness.

**Duration**: Annual cycle (2-4 weeks of intensive work per year)

**Critical Success Factors**:
- Annual compliance report assessing GAAR, CFC, DPT, BEPS, ESR
- IP portfolio revaluation (market value update)
- Transfer pricing study refresh (benchmarking, arm's length pricing)
- Stress-testing against HMRC enquiry scenarios
- Exit strategy updated (sale, restructure, continuity options)
- IHT/CGT planning for beneficial owners
- Remediation plan for any identified risks

## Prerequisites

**Required Inputs:**
- Annual ESR evidence bundle from Phase 8
- Annual ESR return from Phase 8
- Annual activity logs from Phase 8
- Annual financial summary (IOM expenditure, revenue, costs)
- IP register (current portfolio listing)
- Transfer pricing study from Phase 5 (original baseline)
- Valuation report from Phase 5 (original valuation)
- Client financial statements (latest year)
- Market data (industry benchmarks, comparables, rates)

**Required Access:**
- IP docketing system (portfolio status)
- Financial systems (P&L, balance sheet, cash flow)
- Benchmarking databases (RoyaltyStat, BvD, S&P Capital IQ)
- Legal and tax research databases
- Client strategic planning documents (if available)

**Required Personnel:**
- IPCC Directors (Isle of Man) - annual review and strategy
- IOM IP Manager - portfolio management
- IOM Finance Manager - financial analysis
- External valuation advisor - IP revaluation
- External TP advisor - TP study refresh
- External tax counsel - compliance review
- Governance Reviewer - annual sign-off

**Pre-Phase Checklist:**
- [ ] Phase 8 annual outputs completed (ESR return, compliance report)
- [ ] One full year of operations completed (for meaningful annual review)
- [ ] Annual financial statements finalized
- [ ] Market data collected (benchmarks, comparables)
- [ ] External advisors engaged (valuation, TP, tax)
- [ ] IOM board meeting scheduled for annual review

## Agents

This phase deploys the following agents:

### portfolio-manager (`portfolio-manager`)
- **Role**: Review IP portfolio, assess additions/disposals, manage lifecycle
- **Category**: management
- **Estimated Time**: 5-7 hours annually
- **Reads**: IP register, Renewal calendar, Filing status, Market trends, Client IP strategy
- **Writes**:
  - `Documentation/IN PROCESS/phase_9/IP_Portfolio_Review_{YEAR}.md` (annual portfolio report)
  - `Documentation/IN PROCESS/phase_9/IP_Lifecycle_Plan_{YEAR}.md` (portfolio strategy)
  - `Documentation/IN PROCESS/phase_9/Portfolio_Recommendations_{YEAR}.md` (suggestions for optimization)
- **DEMPE Focus**: Maintenance (portfolio managed in IOM), Protection (filings and renewals managed in IOM)
- **IOM Validation**: Portfolio decisions made by IOM directors, IP manager in IOM

### enhancement-tracker (`enhancement-tracker`)
- **Role**: Track IP enhancements and improvements, document value-add activities
- **Category**: management
- **Estimated Time**: 3-5 hours annually
- **Reads**: Development logs from Phase 8, Software updates, Brand evolution, Content additions
- **Writes**:
  - `Documentation/IN PROCESS/phase_9/IP_Enhancements_{YEAR}.md` (annual enhancements log)
  - `Documentation/IN PROCESS/phase_9/Enhancement_Value_Assessment_{YEAR}.md` (value added by enhancements)
- **DEMPE Focus**: Enhancement (all improvements occurred in IOM)
- **IOM Validation**: Enhancement activities documented, IOM personnel performed enhancements

### revaluation (`revaluation`)
- **Role**: Conduct annual IP revaluation (market value update)
- **Category**: valuation
- **Estimated Time**: 10-12 hours annually
- **Reads**: Original valuation report (Phase 5), Financial performance, Market data, IP enhancements, Comparable transactions
- **Writes**:
  - `Documentation/IN PROCESS/phase_9/Revaluation_Report_{YEAR}.md` (updated IP valuation)
  - `Documentation/IN PROCESS/phase_9/Valuation_Movement_Analysis_{YEAR}.md` (change analysis vs. prior year)
- **DEMPE Focus**: All DEMPE functions (valuation reflects value creation in IOM)
- **IOM Validation**: Valuation performed for IOM entity, IOM board commissioned valuation

### tp-update (`tp-update`)
- **Role**: Refresh transfer pricing study annually
- **Category**: tax
- **Estimated Time**: 7-10 hours annually
- **Reads**: Original TP study (Phase 5), Annual financial data, Benchmarking data, OECD guidelines, HMRC guidance
- **Writes**:
  - `Documentation/IN PROCESS/phase_9/TP_Study_Update_{YEAR}.md` (refreshed TP study)
  - `Documentation/IN PROCESS/phase_9/Benchmarking_Update_{YEAR}.md` (updated comparables and rates)
  - `Documentation/IN PROCESS/phase_9/Arm_Length_Analysis_{YEAR}.md` (pricing validation)
- **DEMPE Focus**: Exploitation (arm's length pricing for licensing)
- **IOM Validation**: TP study confirms IOM substance and DEMPE allocation

### governance-agent (Cross-Cutting)
- **Role**: Conduct annual compliance review, stress-test structure, prepare remediation plan
- **Category**: governance
- **Estimated Time**: 10-12 hours annually
- **Reads**: All Phase 8 and Phase 9 outputs, Compliance frameworks, HMRC guidance, Case law
- **Writes**:
  - `Documentation/IN PROCESS/phase_9/Annual_Compliance_Report_{YEAR}.md` (comprehensive compliance review)
  - `Documentation/IN PROCESS/phase_9/Risk_Matrix_{YEAR}.md` (risk assessment)
  - `Documentation/IN PROCESS/phase_9/Stress_Test_Report_{YEAR}.md` (HMRC enquiry simulation)
  - `Documentation/IN PROCESS/phase_9/Remediation_Plan_{YEAR}.md` (risk mitigation)
  - `Documentation/IN PROCESS/phase_9/Exit_Playbook_{YEAR}.md` (exit strategy update)
- **DEMPE Focus**: All DEMPE functions (compliance review validates ongoing IOM allocation)
- **IOM Validation**: Annual review signed by IOM directors

## Workflow Steps

### Step 1: IP Portfolio Review
**Agent**: portfolio-manager
**Duration**: 1-2 days annually
**Cadence**: Annually

**Tasks**:
1. **Portfolio Status Review**:
   - Review IP register (all registered and unregistered IP)
   - Check filing status (pending applications, granted registrations, oppositions, appeals)
   - Review renewal calendar (upcoming renewals in next 12 months)
   - Assess portfolio coverage (jurisdictions, asset types, protection scope)

2. **Portfolio Performance Assessment**:
   - Review revenue by IP asset (which assets generating most licensing income)
   - Assess utilization (which assets actively used vs. dormant)
   - Identify underperforming assets (low revenue, high costs, unused)
   - Document new IP created during year (Phase 8 activity logs)

3. **Portfolio Recommendations**:
   - Additions: Recommend new IP to create or acquire
   - Disposals: Recommend IP to abandon, sell, or license-out
   - Renewals: Recommend which IP to renew vs. let lapse
   - Jurisdictions: Recommend geographic expansion or contraction
   - Budget: Recommend IP budget for next year (filing, renewal, enforcement costs)

4. **Competitive Landscape**:
   - Review competitor IP filings (new threats or opportunities)
   - Assess freedom-to-operate (any new competitor IP blocking commercialization)
   - Document industry trends (technology changes, market shifts)

**DEMPE Activities**:
- **Maintenance**: Portfolio review and management performed by IOM IP manager
- **Protection**: Filing and renewal decisions made by IOM directors

**IOM Substance Evidence**:
- Portfolio review conducted by IOM IP manager
- Recommendations approved by IOM board
- Budget allocation decided by IOM directors

**Outputs**:
- `Documentation/IN PROCESS/phase_9/IP_Portfolio_Review_{YEAR}.md` - Annual portfolio report
- `Documentation/IN PROCESS/phase_9/IP_Lifecycle_Plan_{YEAR}.md` - Portfolio strategy for next 3-5 years
- `Documentation/IN PROCESS/phase_9/Portfolio_Recommendations_{YEAR}.md` - Actionable recommendations
- `Documentation/IN PROCESS/phase_9/Competitive_Landscape_{YEAR}.md` - Market and competitor analysis

### Step 2: IP Enhancement Tracking
**Agent**: enhancement-tracker
**Duration**: 1 day annually
**Cadence**: Annually

**Tasks**:
1. **Compile Annual Enhancements**:
   - Review development logs from Phase 8 (all R&D activities during year)
   - Document software updates (new features, bug fixes, performance improvements)
   - Document brand evolution (new brand assets, brand extensions, rebranding)
   - Document content additions (new marketing materials, training content, documentation)
   - Document data improvements (new datasets, data quality improvements, governance enhancements)

2. **Enhancement Value Assessment**:
   - Estimate value added by enhancements (contribution to revenue, cost savings, competitive advantage)
   - Quantify enhancement costs (IOM development hours, contractor costs, technology costs)
   - Calculate enhancement ROI (value added vs. costs)
   - Document commercial impact (customer adoption, market feedback, sales impact)

3. **Enhancement Evidence**:
   - Collect evidence of IOM-based enhancements (git commits, design drafts, meeting minutes)
   - Document IOM personnel involved (developers, designers, managers)
   - Timestamp all enhancements (proof of continuous IOM development)

4. **Future Enhancement Pipeline**:
   - Document planned enhancements for next year (product roadmap, feature backlog)
   - Estimate enhancement budget for next year (IOM development costs)
   - Assign IOM personnel to planned enhancements

**DEMPE Activities**:
- **Enhancement**: All enhancements performed by IOM personnel (continuous IOM development)

**IOM Substance Evidence**:
- Enhancement logs show IOM-based work
- IOM personnel documented as enhancers
- Enhancement costs show IOM expenditure
- Enhancement decisions made by IOM product managers/directors

**Outputs**:
- `Documentation/IN PROCESS/phase_9/IP_Enhancements_{YEAR}.md` - Annual enhancements log
- `Documentation/IN PROCESS/phase_9/Enhancement_Value_Assessment_{YEAR}.md` - Value analysis
- `Documentation/IN PROCESS/phase_9/Enhancement_ROI_Analysis_{YEAR}.md` - ROI calculation
- `Documentation/IN PROCESS/phase_9/Enhancement_Pipeline_{YEAR}.md` - Next year's planned enhancements

### Step 3: IP Revaluation
**Agent**: revaluation
**Duration**: 2-3 weeks annually
**Cadence**: Annually

**Tasks**:
1. **Collect Valuation Inputs**:
   - Financial performance (revenue, EBITDA, cash flow) for past year
   - IP enhancements during year (from enhancement-tracker)
   - Market data (industry multiples, royalty rates, comparable transactions)
   - Risk factors (competitive landscape, regulatory changes, technology disruption)
   - Client strategic plans (growth plans, exit plans, M&A activity)

2. **Apply Valuation Methodologies**:
   - **Income approach**: Update DCF model with actual financial performance, revised projections
   - **Market approach**: Update comparable transactions and multiples (any new deals in market)
   - **Cost approach**: Update replacement cost based on actual enhancement costs incurred
   - Reconcile valuations across approaches
   - Select appropriate valuation conclusion

3. **Valuation Movement Analysis**:
   - Compare current valuation to prior year valuation
   - Explain valuation changes (performance, enhancements, market conditions)
   - Quantify value added during year (breakdown by driver)
   - Document assumptions and sensitivities

4. **Valuation Governance**:
   - External valuation advisor review (independent validation)
   - IOM board review and approval
   - Document for financial reporting (balance sheet, amortization)
   - Document for tax purposes (TP study, exit planning)

**DEMPE Activities**:
- **All DEMPE functions**: Valuation reflects value created by IOM DEMPE activities

**IOM Substance Evidence**:
- Valuation commissioned by IOM board
- Valuation reflects IOM-created value
- Valuation used for IOM financial reporting and tax compliance

**Outputs**:
- `Documentation/IN PROCESS/phase_9/Revaluation_Report_{YEAR}.md` - Updated IP valuation
- `Documentation/IN PROCESS/phase_9/Valuation_Movement_Analysis_{YEAR}.md` - Change analysis
- `Documentation/IN PROCESS/phase_9/Valuation_Assumptions_{YEAR}.md` - Inputs and assumptions
- `Documentation/IN PROCESS/phase_9/Valuation_Sensitivities_{YEAR}.md` - Sensitivity analysis

### Step 4: Transfer Pricing Study Refresh
**Agent**: tp-update
**Duration**: 2-3 weeks annually
**Cadence**: Annually

**Tasks**:
1. **Update Benchmarking Analysis**:
   - Refresh comparable company search (any new comparables in market)
   - Update royalty rate benchmarking (latest industry rates)
   - Update service fee benchmarking (for IP creation services, if applicable)
   - Document updated comparables and statistical analysis (quartiles, median, mean)

2. **Update Functional Analysis**:
   - Review DEMPE allocation (confirm all DEMPE still in IOM)
   - Document IOM substance during year (from Phase 8 evidence)
   - Update FAR analysis (functions, assets, risks allocated to IOM vs. UK)
   - Confirm arm's length pricing still appropriate given updated FAR

3. **Update Financial Analysis**:
   - Analyze actual financial results vs. TP study projections
   - Calculate actual royalty rates and margins (vs. benchmarked rates)
   - Test arm's length pricing (are actual results within arm's length range?)
   - Document any pricing adjustments needed

4. **Update Compliance Framework**:
   - Review CFC implications (any changes to CFC rules or client circumstances)
   - Review DPT implications (any changes to DPT rules or pricing)
   - Review BEPS implications (any new OECD guidance or local law changes)
   - Document compliance with OECD TP Guidelines and HMRC guidance

5. **TP Study Governance**:
   - External TP advisor review (independent validation)
   - IOM board review and approval
   - Document for UK tax return (TP disclosure, master file/local file)
   - Update TP documentation repository

**DEMPE Activities**:
- **All DEMPE functions**: TP study confirms ongoing IOM DEMPE allocation

**IOM Substance Evidence**:
- TP study documents IOM substance (people, premises, expenditure)
- TP study evidences IOM decision-making and risk-bearing
- TP study shows arm's length pricing reflects IOM value creation

**Outputs**:
- `Documentation/IN PROCESS/phase_9/TP_Study_Update_{YEAR}.md` - Refreshed TP study
- `Documentation/IN PROCESS/phase_9/Benchmarking_Update_{YEAR}.md` - Updated benchmarking analysis
- `Documentation/IN PROCESS/phase_9/Arm_Length_Analysis_{YEAR}.md` - Pricing validation
- `Documentation/IN PROCESS/phase_9/TP_Documentation_Package_{YEAR}.md` - Complete TP documentation

### Step 5: Annual Compliance Review
**Agent**: governance-agent
**Duration**: 3-5 days annually
**Cadence**: Annually

**Tasks**:
1. **GAAR Compliance Review**:
   - Review commercial purpose (still valid and evidenced)
   - Review proportionality (benefits still exceed costs)
   - Review substance (IOM operations still real and substantial)
   - Document GAAR defense (updated for latest year)
   - Assess GAAR risk (low/medium/high and rationale)

2. **CFC Compliance Review**:
   - Review CFC status (is IPCC a CFC of UK client?)
   - Review CFC exemptions (which exemptions apply?)
   - Review CFC surplus attribution (if any CFC charge, calculate amount)
   - Document CFC defense (substance, exempt categories, safe harbors)
   - Assess CFC risk (low/medium/high and rationale)

3. **DPT Compliance Review**:
   - Review DPT applicability (any contrived arrangements?)
   - Review UK PE position (does IPCC have UK PE?)
   - Review arm's length pricing (updated TP study)
   - Document DPT defense (commercial arrangements, substance, pricing)
   - Assess DPT risk (low/medium/high and rationale)

4. **BEPS Compliance Review**:
   - Review Action 5 (Harmful Tax Practices - IOM substance)
   - Review Action 8-10 (Transfer Pricing - DEMPE alignment)
   - Review Action 13 (TP Documentation - master file/local file)
   - Document BEPS alignment (DEMPE = value creation = IOM)
   - Assess BEPS risk (low/medium/high and rationale)

5. **ESR Compliance Review**:
   - Review ESR evidence (from Phase 8 annual ESR return)
   - Confirm ESR filing (annual return filed with IOM authorities)
   - Assess ESR adequacy (sufficient people, premises, expenditure?)
   - Document ESR compliance (meets IOM requirements)
   - Assess ESR risk (low/medium/high and rationale)

6. **Overall Compliance Assessment**:
   - Summary of all compliance frameworks (GAAR, CFC, DPT, BEPS, ESR)
   - Overall risk rating (low/medium/high)
   - Trends vs. prior year (improving, stable, deteriorating)
   - Recommendations for next year (maintain, enhance, remediate)

**DEMPE Activities**:
- **All DEMPE functions**: Compliance review validates ongoing IOM DEMPE allocation

**IOM Substance Evidence**:
- Compliance review conducted by IOM-instructed advisors
- Compliance opinions addressed to IOM entity
- Compliance decisions made by IOM board

**Outputs**:
- `Documentation/IN PROCESS/phase_9/Annual_Compliance_Report_{YEAR}.md` - Comprehensive compliance review
- `Documentation/IN PROCESS/phase_9/GAAR_Review_{YEAR}.md` - GAAR defense update
- `Documentation/IN PROCESS/phase_9/CFC_Review_{YEAR}.md` - CFC compliance analysis
- `Documentation/IN PROCESS/phase_9/DPT_Review_{YEAR}.md` - DPT defense update
- `Documentation/IN PROCESS/phase_9/BEPS_Review_{YEAR}.md` - BEPS alignment validation
- `Documentation/IN PROCESS/phase_9/ESR_Review_{YEAR}.md` - ESR compliance confirmation

### Step 6: Stress-Testing and Risk Assessment
**Agent**: governance-agent
**Duration**: 2-3 days annually
**Cadence**: Annually

**Tasks**:
1. **HMRC Enquiry Simulation**:
   - Scenario 1: HMRC challenges commercial purpose (GAAR attack)
     - How would we respond?
     - What evidence would we provide?
     - What are our weaknesses?
   - Scenario 2: HMRC challenges IOM substance (CFC/DPT attack)
     - How would we respond?
     - What evidence would we provide?
     - What are our weaknesses?
   - Scenario 3: HMRC challenges arm's length pricing (TP attack)
     - How would we respond?
     - What evidence would we provide?
     - What are our weaknesses?
   - Scenario 4: HMRC raises UK PE argument (DPT/PE attack)
     - How would we respond?
     - What evidence would we provide?
     - What are our weaknesses?

2. **Risk Matrix Update**:
   - List all identified risks (GAAR, CFC, DPT, BEPS, ESR, operational, commercial)
   - Assess likelihood and impact of each risk (low/medium/high)
   - Prioritize risks (which need urgent attention)
   - Document mitigations for each risk (what can be done to reduce risk)
   - Assign ownership for risk mitigation (IOM directors, managers, advisors)

3. **Remediation Planning**:
   - For high-priority risks, prepare detailed remediation plans
   - Identify specific actions needed (strengthen substance, improve documentation, adjust pricing, etc.)
   - Assign responsibilities and deadlines
   - Estimate costs of remediation
   - Obtain IOM board approval of remediation plan
   - Schedule follow-up review (quarterly check on remediation progress)

4. **External Review**:
   - Engage external tax counsel for independent review (red team exercise)
   - Present structure and evidence to external counsel
   - Obtain written opinion on compliance and risks
   - Document counsel recommendations
   - Implement counsel recommendations (or document reasons for not implementing)

**DEMPE Activities**:
- **All DEMPE functions**: Stress-testing validates robustness of IOM DEMPE allocation

**IOM Substance Evidence**:
- Stress-testing identifies any substance gaps
- Remediation plan strengthens IOM substance
- External opinions validate IOM-based structure

**Outputs**:
- `Documentation/IN PROCESS/phase_9/Stress_Test_Report_{YEAR}.md` - HMRC enquiry simulation results
- `Documentation/IN PROCESS/phase_9/Risk_Matrix_{YEAR}.md` - Updated risk assessment
- `Documentation/IN PROCESS/phase_9/Remediation_Plan_{YEAR}.md` - Risk mitigation actions
- `Documentation/IN PROCESS/phase_9/External_Opinion_{YEAR}.pdf` - Independent tax counsel opinion

### Step 7: Exit Strategy and Succession Planning
**Agent**: governance-agent
**Duration**: 2-3 days annually
**Cadence**: Annually

**Tasks**:
1. **Exit Options Analysis**:
   - **Option 1: Sale of UK OpCo (client business)**
     - IP licensing continues (buyer steps into client's shoes as licensee)
     - Continuity provisions in license agreement
     - Valuation impact on UK OpCo sale price (licensing costs reduce OpCo value but IP value in IPCC)
     - Tax treatment: UK OpCo sale taxable, IPCC unaffected

   - **Option 2: Sale of IPCC (IP holding company)**
     - Buyer acquires IOM entity with IP assets and licensing income
     - IOM substance must continue (buyer must maintain IOM operations)
     - Valuation based on IP value and licensing income stream
     - Tax treatment: IOM sale proceeds to beneficial owners, potential CGT (depending on holding structure)

   - **Option 3: Sale of IP Assets (IP portfolio sale)**
     - IPCC sells IP to buyer, license to UK OpCo continues or terminates
     - Valuation based on IP market value (updated in Step 3)
     - Tax treatment: IPCC realizes gain on IP sale (IOM corporate tax), beneficial owners may have CGT on distributions

   - **Option 4: Buy-back (IP repatriation to UK)**
     - UK OpCo buys IP from IPCC
     - Valuation must be arm's length (updated in Step 3)
     - Tax treatment: IPCC realizes gain (IOM corporate tax), UK OpCo has acquisition cost basis
     - WHT implications if structured as license termination payment

   - **Option 5: Continuity (maintain structure indefinitely)**
     - Ongoing IOM operations and licensing
     - Succession planning for beneficial owners (IHT/CGT planning)
     - Long-term substance maintenance (IOM personnel, premises, expenditure)

2. **Tax Modeling for Each Exit Option**:
   - Calculate total tax leakage (IOM corporate tax + UK CGT/IHT + any WHT)
   - Compare after-tax proceeds across options
   - Optimize exit structure (timing, sequencing, holding structure)
   - Document exit tax planning strategies

3. **IHT and CGT Planning for Beneficial Owners**:
   - Review beneficial owner circumstances (age, residence, estate planning goals)
   - Assess IHT exposure (value of IPCC shares in estate)
   - Assess CGT exposure (unrealized gains on IPCC shares)
   - Recommend IHT mitigations (life insurance, trusts, gifting, BPR strategies)
   - Recommend CGT mitigations (holdover relief, timing of disposals, rebasing)
   - Update estate planning documents (wills, trusts, powers of attorney)

4. **Succession Planning**:
   - Identify successors for IOM directors and key personnel
   - Document succession procedures (board appointments, signing authority, knowledge transfer)
   - Prepare business continuity plan (if key person leaves or dies)
   - Update shareholder agreements (transfer restrictions, buy-sell provisions)

5. **Exit Playbook Update**:
   - Compile all exit analysis into comprehensive playbook
   - Update annually with latest valuations, tax rules, and client circumstances
   - Make available to client for strategic planning
   - Review with client annually (part of annual board meeting)

**DEMPE Activities**:
- **Exploitation**: Exit planning ensures value realization from IOM-created IP

**IOM Substance Evidence**:
- Exit planning conducted by IOM board
- Exit decisions reserved for IOM directors
- Exit playbook shows IOM entity value

**Outputs**:
- `Documentation/IN PROCESS/phase_9/Exit_Playbook_{YEAR}.md` - Comprehensive exit strategy
- `Documentation/IN PROCESS/phase_9/Exit_Options_Analysis_{YEAR}.md` - Comparison of exit scenarios
- `Documentation/IN PROCESS/phase_9/Exit_Tax_Modeling_{YEAR}.md` - Tax calculations for each option
- `Documentation/IN PROCESS/phase_9/IHT_CGT_Planning_{YEAR}.md` - Personal tax planning for beneficial owners
- `Documentation/IN PROCESS/phase_9/Succession_Plan_{YEAR}.md` - Business continuity planning

### Step 8: Annual Strategic Planning
**Agent**: governance-agent (coordinating with portfolio-manager)
**Duration**: 1-2 days (IOM board meeting + documentation)
**Cadence**: Annually

**Tasks**:
1. **Annual IOM Board Meeting**:
   - Schedule annual strategy meeting (in IOM, with photos for ESR evidence)
   - Review all Phase 9 outputs:
     - IP portfolio review
     - IP enhancements
     - Revaluation
     - TP study update
     - Compliance review
     - Stress-testing and risk assessment
     - Exit strategy
   - Discuss strategic priorities for next year
   - Approve budgets for next year (IOM operational costs, IP costs, development costs)
   - Make strategic decisions (IP additions/disposals, pricing adjustments, structural changes)
   - Document board discussion and decisions

2. **Annual Strategic Plan**:
   - Document 3-5 year strategic plan for IP structure
   - Set objectives for next year (revenue targets, cost targets, IP portfolio targets)
   - Assign responsibilities (IOM directors, managers, advisors)
   - Schedule quarterly check-ins (Phase 8 quarterly board meetings)
   - Update governance framework (any procedural changes)

3. **Client Reporting**:
   - Prepare annual report for client:
     - Executive summary of year's activities
     - Financial performance (revenue, costs, profitability)
     - IP portfolio status (filings, renewals, new IP)
     - Compliance status (all frameworks)
     - Valuation update
     - Strategic recommendations for next year
   - Present annual report to client (client board meeting or management meeting)
   - Obtain client feedback and input for next year

4. **Documentation and Archival**:
   - Complete all Phase 9 deliverables
   - Update control register with all Phase 9 documents
   - Generate SHA256 hashes and timestamps (immutable audit trail)
   - Archive annual evidence (retain for 7 years minimum)
   - Prepare handover to next year's Phase 9 cycle

**DEMPE Activities**:
- **All DEMPE functions**: Annual strategic planning confirms ongoing IOM control and management

**IOM Substance Evidence**:
- Annual board meeting held in IOM (photos, minutes, attendance records)
- Strategic decisions made by IOM directors
- Annual plan approved by IOM board

**Outputs**:
- `Documentation/IN PROCESS/phase_9/Annual_Board_Minutes_{YEAR}.md` - IOM board strategic meeting
- `Documentation/IN PROCESS/phase_9/Annual_Strategic_Plan_{YEAR}.md` - 3-5 year strategy
- `Documentation/IN PROCESS/phase_9/Annual_Budget_{YEAR}.md` - Next year's approved budgets
- `Documentation/IN PROCESS/phase_9/Client_Annual_Report_{YEAR}.md` - Report to client
- `Documentation/IN PROCESS/phase_9/Board_Meeting_Photos_{YEAR}.jpg` - ESR evidence

### Step 9: Governance Validation
**Agent**: governance-agent
**Duration**: 2-3 hours

**Validation Checks**:
- [ ] IP portfolio review completed
- [ ] IP enhancements tracked and valued
- [ ] Revaluation completed (updated IP value)
- [ ] TP study refreshed (arm's length pricing validated)
- [ ] Annual compliance review completed (GAAR, CFC, DPT, BEPS, ESR)
- [ ] Stress-testing completed (HMRC enquiry scenarios simulated)
- [ ] Risk matrix updated (all risks assessed and prioritized)
- [ ] Remediation plan prepared (for high-priority risks)
- [ ] Exit playbook updated (all exit options analyzed)
- [ ] Annual IOM board meeting held (in IOM, with photos)
- [ ] Annual strategic plan prepared and approved
- [ ] Client annual report prepared and delivered
- [ ] All documents hashed and timestamped (immutable audit trail)
- [ ] Control register updated
- [ ] No BLOCKING deviations

**Failure Actions**:
- Document deviations in governance log
- BLOCK phase completion if critical issues (e.g., compliance failures, high risks without remediation)
- Require governance reviewer override for any deviations

## Outputs

**Primary Deliverables:**

### IP Portfolio Review
- **Template**: N/A (portfolio analysis)
- **Agent**: portfolio-manager
- **DEMPE Evidence**: Portfolio managed by IOM IP manager
- **Compliance**: Portfolio decisions made by IOM board
- **Location**: `Documentation/IN PROCESS/phase_9/IP_Portfolio_Review_{YEAR}.md`

### IP Enhancements Log
- **Template**: N/A (enhancement tracking)
- **Agent**: enhancement-tracker
- **DEMPE Evidence**: All enhancements performed in IOM
- **Compliance**: Enhancement activities documented
- **Location**: `Documentation/IN PROCESS/phase_9/IP_Enhancements_{YEAR}.md`

### Revaluation Report
- **Template**: Based on `templates/phase_6/Valuation_Report_IVS.md` (updated)
- **Agent**: revaluation
- **DEMPE Evidence**: Valuation reflects IOM-created value
- **Compliance**: Valuation commissioned by IOM board
- **Location**: `Documentation/IN PROCESS/phase_9/Revaluation_Report_{YEAR}.md`

### TP Study Update
- **Template**: Based on Phase 5 TP study (updated)
- **Agent**: tp-update
- **DEMPE Evidence**: TP study confirms ongoing IOM DEMPE
- **Compliance**: Arm's length pricing validated
- **Location**: `Documentation/IN PROCESS/phase_9/TP_Study_Update_{YEAR}.md`

### Annual Compliance Report
- **Template**: `templates/phase_9/Enhancement_Report.md` (adapted for annual compliance)
- **Agent**: governance-agent
- **DEMPE Evidence**: Compliance review validates IOM structure
- **Compliance**: All frameworks assessed (GAAR, CFC, DPT, BEPS, ESR)
- **Location**: `Documentation/IN PROCESS/phase_9/Annual_Compliance_Report_{YEAR}.md`

### Stress-Test Report
- **Template**: N/A (risk analysis)
- **Agent**: governance-agent
- **DEMPE Evidence**: Stress-testing validates IOM DEMPE robustness
- **Compliance**: HMRC enquiry scenarios simulated
- **Location**: `Documentation/IN PROCESS/phase_9/Stress_Test_Report_{YEAR}.md`

### Risk Matrix
- **Template**: N/A (risk register)
- **Agent**: governance-agent
- **DEMPE Evidence**: Risks assessed and mitigated
- **Compliance**: Risk management performed by IOM board
- **Location**: `Documentation/IN PROCESS/phase_9/Risk_Matrix_{YEAR}.md`

### Remediation Plan
- **Template**: N/A (action plan)
- **Agent**: governance-agent
- **DEMPE Evidence**: Remediation actions strengthen IOM substance
- **Compliance**: Risk mitigation planned
- **Location**: `Documentation/IN PROCESS/phase_9/Remediation_Plan_{YEAR}.md`

### Exit Playbook
- **Template**: N/A (exit strategy)
- **Agent**: governance-agent
- **DEMPE Evidence**: Exit planning by IOM board
- **Compliance**: All exit options analyzed
- **Location**: `Documentation/IN PROCESS/phase_9/Exit_Playbook_{YEAR}.md`

### Annual Strategic Plan
- **Template**: N/A (strategic planning)
- **Agent**: governance-agent
- **DEMPE Evidence**: Strategy developed by IOM board
- **Compliance**: Strategic decisions made in IOM
- **Location**: `Documentation/IN PROCESS/phase_9/Annual_Strategic_Plan_{YEAR}.md`

### Client Annual Report
- **Template**: N/A (client reporting)
- **Agent**: governance-agent
- **DEMPE Evidence**: Annual report prepared for client
- **Compliance**: Transparent reporting to licensee
- **Location**: `Documentation/IN PROCESS/phase_9/Client_Annual_Report_{YEAR}.md`

**Governance Artifacts:**
- Control register entries (all Phase 9 documents logged)
- Audit log entries (all activities logged)
- Governance cover sheet (attached to annual compliance report)
- IOM board meeting minutes (annual strategic meeting, with photos)
- SHA256 hashes and timestamps (all evidence immutably recorded)

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **IP Portfolio Management**:
   - [ ] IP portfolio review completed
   - [ ] IP enhancements tracked and valued
   - [ ] Portfolio recommendations documented
   - [ ] Budget approved for next year's IP activities

2. **Valuation and Pricing**:
   - [ ] IP revaluation completed (updated market value)
   - [ ] TP study refreshed (arm's length pricing validated)
   - [ ] Benchmarking updated (latest comparables and rates)
   - [ ] External advisors validated valuations

3. **Compliance Review**:
   - [ ] GAAR compliance confirmed
   - [ ] CFC compliance confirmed
   - [ ] DPT compliance confirmed
   - [ ] BEPS alignment confirmed
   - [ ] ESR compliance confirmed
   - [ ] Annual compliance report prepared

4. **Risk Management**:
   - [ ] Stress-testing completed (HMRC enquiry simulations)
   - [ ] Risk matrix updated (all risks assessed)
   - [ ] Remediation plan prepared (for high-priority risks)
   - [ ] External opinion obtained (independent validation)

5. **Exit Readiness**:
   - [ ] Exit playbook updated (all exit options analyzed)
   - [ ] Exit tax modeling completed (for each option)
   - [ ] IHT/CGT planning updated (for beneficial owners)
   - [ ] Succession planning completed

6. **Strategic Planning**:
   - [ ] Annual IOM board meeting held (in IOM, with photos)
   - [ ] Annual strategic plan prepared and approved
   - [ ] Annual budget approved (next year's IOM costs)
   - [ ] Client annual report delivered

7. **DEMPE Evidence**:
   - [ ] All DEMPE functions remain in IOM (no drift to UK)
   - [ ] IOM substance continues (personnel, premises, expenditure)
   - [ ] IOM board actively managing structure (strategic decisions)
   - [ ] Continuous value creation in IOM (enhancements documented)

8. **Governance**:
   - [ ] Governance cover sheet attached to annual compliance report
   - [ ] Control register updated with all Phase 9 documents
   - [ ] Audit trail current (all activities logged and hashed)
   - [ ] Human reviewer approval obtained (Governance Reviewer and IOM directors)
   - [ ] No BLOCKING deviations

**Approval Authority**: IPCC Directors (IOM) and Governance Reviewer must approve annual compliance report and strategic plan before `/ipcc complete phase 9`

## Gate Blockers

**Phase 9 cannot be completed if:**
- ❌ Annual compliance review not completed
- ❌ Critical compliance risks identified without remediation plan
- ❌ Revaluation or TP study not completed
- ❌ IOM board meeting not held (or not in IOM)
- ❌ DEMPE allocation shifted to UK (substance lapse)
- ❌ High-priority risks without mitigation
- ❌ Previous Phase 8 annual outputs incomplete

**Remediation**: Address issues and re-run `/ipcc governance-check` before retry

## Next Phase Handoff

**Phase 8 (next year) requires:**
- Annual strategic plan from Phase 9 (objectives for next year)
- Annual budget from Phase 9 (approved IOM expenditure)
- Portfolio recommendations from Phase 9 (IP additions/disposals)
- Remediation plan from Phase 9 (risk mitigation actions to implement)
- Updated TP study from Phase 9 (baseline for next year's monitoring)

**Cycle Continuity**:
- Phase 9 is the annual review phase
- After Phase 9 completion, structure continues in Phase 8 (ongoing operations)
- Next annual Phase 9 cycle occurs in following year
- Continuous improvement: each annual cycle builds on prior year's lessons

---

**Phase 9 Status**: Annual review, stress-testing, and exit readiness
**Cycle**: Annually (2-4 weeks of intensive work)
**Key Milestone**: Structure validated, compliant, resilient, and exit-ready
**Return to**: Phase 8 (ongoing governance and operations)
