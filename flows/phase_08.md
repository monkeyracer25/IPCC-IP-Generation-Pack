# Phase 8 — Governance, ESR & Audit Trail

## Overview

**Objective**: Maintain ongoing compliance, collect quarterly ESR evidence, and build an audit-ready archive demonstrating continuous IOM substance.

**Duration**: Ongoing (quarterly cadence for evidence collection, annual ESR return filing)

**Critical Success Factors**:
- Quarterly IOM board meetings held with photographic evidence
- Ongoing IOM operational expenditure documented (payroll, rent, services)
- Monthly activity logs collected (R&D, IP management, commercial activities)
- Annual ESR return filed with Isle of Man authorities
- Complete audit trail maintained (immutable records, hashes, timestamps)
- Continuous DEMPE evidence demonstrating all functions remain in IOM

## Prerequisites

**Required Inputs:**
- Creation dossier from Phase 7 (baseline evidence)
- IP register from Phase 7 (portfolio listing)
- Staff onboarding records from Phase 7 (personnel baseline)
- Premises documentation from Phase 7 (office baseline)
- Bank account confirmations from Phase 7 (financial infrastructure)
- Launch report from Phase 7 (go-live status)
- First invoices and payment records from Phase 7 (commercial baseline)

**Required Access:**
- IOM office premises (for quarterly photos and evidence collection)
- IOM personnel records (payroll, contracts, attendance)
- IOM bank accounts (for transaction records)
- IP docketing system (for renewal tracking)
- Accounting systems (for expenditure tracking)
- Supabase (for document storage and audit trail)

**Required Personnel:**
- IPCC Directors (Isle of Man) - quarterly board meetings, ongoing governance
- IOM IP Manager - portfolio management, evidence collection
- IOM Operations Manager - premises and admin evidence
- IOM Finance Manager - financial records and reporting
- Governance Reviewer - compliance validation

**Pre-Phase Checklist:**
- [ ] Phase 7 completed and approved
- [ ] Baseline ESR evidence established (Phase 7 outputs)
- [ ] Quarterly evidence collection procedures documented
- [ ] Annual ESR return filing calendar established
- [ ] Audit trail systems operational
- [ ] IOM operations fully live and stable

## Agents

This phase deploys the following agents:

### esr-evidence (`esr-evidence`)
- **Role**: Collect quarterly ESR evidence (people, premises, process, proof)
- **Category**: governance
- **Estimated Time**: 10-12 hours per quarter
- **Reads**: Prior ESR evidence files, Staff records, Premises documentation, Financial records, Board minutes
- **Writes**:
  - `Documentation/IN PROCESS/phase_8/ESR_Evidence_Q{N}_{YEAR}.md` (quarterly evidence bundle)
  - `Documentation/IN PROCESS/phase_8/ESR_Photos_Q{N}_{YEAR}/` (quarterly photos)
  - `Documentation/IN PROCESS/phase_8/ESR_Annual_Return_{YEAR}.md` (annual return)
- **DEMPE Focus**: All DEMPE functions (evidence of ongoing IOM-based activity)
- **IOM Validation**: Quarterly evidence proves continuous IOM substance

### audit-rights (`audit-rights`)
- **Role**: Maintain audit trail, document retention, prepare for potential HMRC/IOM enquiries
- **Category**: governance
- **Estimated Time**: 5-7 hours per quarter
- **Reads**: All Phase 7 outputs, Quarterly ESR evidence, Control register, Audit log
- **Writes**:
  - `Documentation/IN PROCESS/phase_8/Audit_Trail_Summary.md` (audit readiness)
  - `Documentation/IN PROCESS/phase_8/Document_Retention_Register.md` (retention schedule)
  - `Documentation/IN PROCESS/phase_8/Enquiry_Response_Pack.md` (template for responding to tax authority enquiries)
- **DEMPE Focus**: All DEMPE functions (audit trail demonstrates IOM allocation throughout lifecycle)
- **IOM Validation**: Immutable records prove ongoing IOM substance

### privacy-steward (`privacy-steward`)
- **Role**: Privacy compliance, GDPR adherence, DPIA maintenance, consent management
- **Category**: governance
- **Estimated Time**: 7-10 hours annually (ongoing monitoring)
- **Reads**: Data IP from Phase 7, DPAs from Phase 4, Client data processing records
- **Writes**:
  - `Documentation/IN PROCESS/phase_8/Privacy_Compliance_Report.md` (annual)
  - `Documentation/IN PROCESS/phase_8/DPIA_Updates.md` (as needed)
  - `Documentation/IN PROCESS/phase_8/Consent_Register.md` (ongoing)
  - `Documentation/IN PROCESS/phase_8/Data_Breach_Log.md` (if incidents occur)
- **DEMPE Focus**: Protection (data governance managed in IOM), Maintenance (data processing monitored in IOM)
- **IOM Validation**: Privacy policies approved by IOM board, data controllers in IOM

### governance-agent (Cross-Cutting)
- **Role**: Validate ongoing compliance, maintain control register, update governance artifacts
- **Category**: governance
- **Estimated Time**: 5-7 hours per quarter
- **Reads**: All quarterly evidence, Control register, Audit log, Compliance checklists
- **Writes**: Governance cover sheets (quarterly), Control register updates, Audit log entries
- **DEMPE Focus**: All DEMPE functions (ongoing validation of IOM allocation)
- **IOM Validation**: Quarterly governance checks confirm continuous IOM substance

## Workflow Steps

### Step 1: Quarterly ESR Evidence Collection (Ongoing)
**Agent**: esr-evidence
**Duration**: 2-3 days per quarter
**Cadence**: Four times annually (Q1, Q2, Q3, Q4)

**Tasks**:
1. **People Evidence (ESR Requirement 1)**:
   - Collect quarterly payroll records (showing IOM payroll and tax deductions)
   - Update personnel register (any new hires, departures, role changes)
   - Photograph IOM employees at work in IOM office
   - Document employee attendance records (confirming physical presence in IOM)
   - Review employment contracts for any changes
   - Confirm work permits valid (if non-resident employees)

2. **Premises Evidence (ESR Requirement 2)**:
   - Photograph IOM office (exterior and interior) quarterly
   - Collect utility bills (electricity, internet, phone) for the quarter
   - Review office lease (confirm ongoing occupancy)
   - Document building access logs (if available)
   - Photograph quarterly board meeting in IOM premises
   - Confirm registered office address unchanged

3. **Process Evidence (ESR Requirement 3)**:
   - Hold quarterly IOM board meeting (in IOM)
   - Document board meeting minutes (decisions, attendees, location)
   - Photograph board meeting (directors present in IOM)
   - Collect quarterly operational expenditure summary:
     - Payroll costs (£X for quarter)
     - Rent and utilities (£Y for quarter)
     - Professional fees (legal, accounting, IP renewal)
     - Technology and infrastructure costs
   - Document key decisions made by IOM directors during quarter:
     - IP management decisions
     - Commercial decisions (pricing, licensing terms)
     - Operational decisions (staffing, premises, expenditure)

4. **Proof Evidence (ESR Requirement 4)**:
   - Update control register with all activities during quarter
   - Generate SHA256 hashes of all quarterly evidence
   - Timestamp all evidence (immutable audit trail)
   - Prepare quarterly ESR evidence bundle (all evidence compiled)
   - Cross-reference with prior quarters (demonstrating continuity)

**DEMPE Activities**:
- **All DEMPE functions**: Evidence collected for development, enhancement, maintenance, protection, and exploitation activities during quarter

**IOM Substance Evidence**:
- People: Payroll, photos, attendance records
- Premises: Lease, utilities, photos, access logs
- Process: Board minutes, expenditure summary, decision records
- Proof: Control register, hashes, timestamps, evidence bundle

**Outputs**:
- `Documentation/IN PROCESS/phase_8/ESR_Evidence_Q{N}_{YEAR}.md` - Quarterly evidence bundle
- `Documentation/IN PROCESS/phase_8/ESR_Photos_Q{N}_{YEAR}/` - Photos of personnel, premises, board meetings
- `Documentation/IN PROCESS/phase_8/Board_Minutes_Q{N}_{YEAR}.md` - Quarterly board meeting minutes
- `Documentation/IN PROCESS/phase_8/Expenditure_Summary_Q{N}_{YEAR}.md` - Quarterly operational costs

### Step 2: Monthly Activity Logs (Ongoing)
**Agent**: esr-evidence
**Duration**: 1-2 hours per month
**Cadence**: Monthly

**Tasks**:
1. **R&D and Development Activities**:
   - Log any IP enhancements or new IP development
   - Document IOM personnel involvement in development
   - Collect git commits, design drafts, or other creation evidence
   - Record development hours and costs

2. **IP Management Activities**:
   - Log IP renewals, filings, or portfolio changes
   - Document IOM IP manager activities
   - Collect correspondence with IP offices or attorneys
   - Record IP management costs

3. **Commercial Activities**:
   - Log licensing activities (new licenses, amendments, terminations)
   - Document invoices issued and payments received
   - Record client interactions and commercial negotiations
   - Collect sales and marketing activities (if applicable)

4. **Operational Activities**:
   - Log staffing changes (hires, departures, promotions)
   - Document premises activities (maintenance, upgrades, moves)
   - Record technology changes (new systems, upgrades, migrations)
   - Collect vendor invoices and operational expenses

**DEMPE Activities**:
- **Development**: R&D activities logged
- **Enhancement**: IP improvements documented
- **Maintenance**: IP management and renewals tracked
- **Protection**: IP filings and legal activities logged
- **Exploitation**: Commercial activities and invoicing documented

**IOM Substance Evidence**:
- Activity logs show IOM-based work
- Personnel names confirm IOM employees
- Costs show IOM expenditure
- Timestamps prove ongoing IOM activity

**Outputs**:
- `Documentation/IN PROCESS/phase_8/Activity_Log_{MONTH}_{YEAR}.md` - Monthly activity summary
- `Documentation/IN PROCESS/phase_8/Development_Log_{MONTH}_{YEAR}.md` - R&D activities
- `Documentation/IN PROCESS/phase_8/Commercial_Log_{MONTH}_{YEAR}.md` - Licensing and sales activities

### Step 3: Annual ESR Return Preparation and Filing
**Agent**: esr-evidence
**Duration**: 1-2 weeks annually
**Cadence**: Annually (typically within 12 months of financial year-end)

**Tasks**:
1. Compile annual ESR evidence bundle:
   - All four quarterly ESR evidence files
   - Annual summary of people, premises, process, proof
   - Annual financial summary (total IOM expenditure)
   - Annual activity summary (all DEMPE activities)

2. Prepare IOM ESR return:
   - Complete IOM ESR return form (Economic Substance Return)
   - Attach supporting evidence (ESR evidence bundle)
   - Obtain IOM director sign-off on return
   - Review by IOM legal counsel or tax advisor

3. File ESR return with IOM authorities:
   - Submit ESR return to Isle of Man Financial Services Authority (FSA) or relevant authority
   - Obtain filing receipt and confirmation
   - Archive filed return and receipt

4. Prepare annual ESR compliance report:
   - Executive summary of ESR compliance
   - Summary of IOM substance (people, premises, expenditure)
   - Confirmation of ongoing DEMPE allocation to IOM
   - Any recommendations for next year (staffing, premises, expenditure)

**DEMPE Activities**:
- **All DEMPE functions**: Annual ESR return confirms all DEMPE in IOM

**IOM Substance Evidence**:
- Annual ESR return filed with IOM authorities
- Filing receipt confirms compliance
- ESR evidence bundle demonstrates substance
- Annual compliance report summarizes status

**Outputs**:
- `Documentation/IN PROCESS/phase_8/ESR_Annual_Return_{YEAR}.md` - Completed ESR return
- `Documentation/IN PROCESS/phase_8/ESR_Evidence_Bundle_{YEAR}.zip` - All annual evidence compiled
- `Documentation/IN PROCESS/phase_8/ESR_Filing_Receipt_{YEAR}.pdf` - IOM authority confirmation
- `Documentation/IN PROCESS/phase_8/Annual_ESR_Compliance_Report_{YEAR}.md` - Executive summary

### Step 4: Audit Trail Maintenance (Ongoing)
**Agent**: audit-rights
**Duration**: 1-2 hours per month
**Cadence**: Monthly (with quarterly reviews)

**Tasks**:
1. **Control Register Updates**:
   - Add entry for each new document created
   - Record timestamp, client, phase, document, agent, status
   - Generate SHA256 hash for each document
   - Link to Supabase storage location

2. **Audit Log Maintenance**:
   - Log all DEMPE activities during month
   - Record all governance decisions
   - Document all client interactions
   - Track all financial transactions (invoices, payments, expenses)

3. **Document Retention Management**:
   - Maintain document retention register (7 years for tax purposes)
   - Archive completed documents in immutable storage
   - Ensure Supabase backups are current
   - Test document retrieval procedures

4. **Quarterly Audit Readiness Review**:
   - Review completeness of quarterly evidence
   - Validate all hashes and timestamps
   - Check for any gaps in documentation
   - Prepare quarterly audit readiness summary

**DEMPE Activities**:
- **All DEMPE functions**: Audit trail documents all DEMPE activities

**IOM Substance Evidence**:
- Audit trail proves continuous IOM-based operations
- Immutable records demonstrate authenticity
- Retention register shows compliance with record-keeping requirements

**Outputs**:
- `Documentation/IN PROCESS/phase_8/Audit_Trail_Summary_Q{N}_{YEAR}.md` - Quarterly audit readiness
- `Documentation/IN PROCESS/phase_8/Document_Retention_Register.md` - Updated retention schedule
- `Documentation/IN PROCESS/phase_8/Control_Register_Quarterly_Review_Q{N}_{YEAR}.md` - Control register validation

### Step 5: Tax Authority Enquiry Preparedness (Proactive)
**Agent**: audit-rights
**Duration**: 5-7 hours initially, then 2-3 hours per quarter
**Cadence**: Initial setup, then quarterly updates

**Tasks**:
1. **Prepare Enquiry Response Pack**:
   - Template response letter for HMRC enquiry
   - Template response letter for IOM FSA enquiry
   - Summary of IP structure and commercial purpose
   - Summary of DEMPE allocation and IOM substance
   - Summary of compliance framework (GAAR, CFC, DPT, BEPS, ESR)
   - Index of all supporting documents (with Supabase references)

2. **DEMPE Evidence Summary**:
   - One-page summary of each DEMPE function (development, enhancement, maintenance, protection, exploitation)
   - Named IOM personnel for each function
   - Evidence references for each function
   - Timeline of DEMPE activities since inception

3. **Commercial Purpose Summary**:
   - Executive summary of commercial rationale
   - Quantified commercial benefits
   - Proportionality analysis (benefits vs. costs)
   - Independence from tax benefits (would do this even if tax-neutral)

4. **Substance Evidence Summary**:
   - One-page summary of ESR compliance (people, premises, process, proof)
   - Photos of IOM personnel and premises
   - Financial summary (IOM expenditure totals)
   - Decision-making evidence (IOM board minutes)

5. **Quarterly Updates**:
   - Update enquiry response pack with latest evidence
   - Add new DEMPE activities to evidence summary
   - Update financial totals with latest expenditure
   - Refresh photos and personnel register

**DEMPE Activities**:
- **All DEMPE functions**: Enquiry response pack demonstrates all DEMPE in IOM

**IOM Substance Evidence**:
- Complete evidence package ready for tax authority review
- No delays in responding to enquiries (all evidence pre-prepared)
- Demonstrates proactive compliance posture

**Outputs**:
- `Documentation/IN PROCESS/phase_8/Enquiry_Response_Pack.md` - Template response package
- `Documentation/IN PROCESS/phase_8/DEMPE_Evidence_Summary.md` - One-page DEMPE overview
- `Documentation/IN PROCESS/phase_8/Commercial_Purpose_Summary.md` - One-page commercial rationale
- `Documentation/IN PROCESS/phase_8/Substance_Evidence_Summary.md` - One-page ESR overview

### Step 6: Privacy Compliance (Ongoing)
**Agent**: privacy-steward
**Duration**: 2-3 hours per quarter, 7-10 hours annually
**Cadence**: Quarterly monitoring, annual comprehensive review

**Tasks**:
1. **Quarterly Privacy Monitoring**:
   - Review data processing activities during quarter
   - Confirm DPAs still current with all data processors
   - Check consent register (any new consents, withdrawals)
   - Monitor data breach incidents (log any breaches, no matter how minor)
   - Review privacy policy (any updates needed)

2. **Annual DPIA Review**:
   - Review Data Protection Impact Assessment (DPIA) from Phase 4
   - Update DPIA for any changes in data processing
   - Assess new privacy risks (technology changes, regulatory changes)
   - Recommend mitigations for identified risks
   - Obtain IOM board approval of updated DPIA

3. **Consent Management**:
   - Maintain consent register (all data subjects who consented to processing)
   - Document consent mechanisms (how consent obtained)
   - Track consent withdrawals and deletions
   - Ensure data retention policies followed

4. **Data Breach Procedures**:
   - Document data breach response procedures
   - Log any data breaches (even minor ones)
   - Report breaches to authorities if required (IOM ICO, UK ICO if applicable)
   - Notify affected data subjects if required
   - Document lessons learned and remediation

5. **Annual Privacy Compliance Report**:
   - Executive summary of privacy compliance during year
   - Summary of data processing activities
   - Summary of DPIA findings and mitigations
   - Consent register statistics
   - Data breach log (if any)
   - Recommendations for next year

**DEMPE Activities**:
- **Protection**: Data privacy managed by IOM board and IOM data protection officer
- **Maintenance**: Data processing monitored and controlled by IOM

**IOM Substance Evidence**:
- Privacy policies approved by IOM board
- DPIA signed by IOM directors
- Data protection decisions made in IOM
- Consent register maintained by IOM entity

**Outputs**:
- `Documentation/IN PROCESS/phase_8/Privacy_Compliance_Report_{YEAR}.md` - Annual privacy report
- `Documentation/IN PROCESS/phase_8/DPIA_Updates_{YEAR}.md` - Updated DPIA
- `Documentation/IN PROCESS/phase_8/Consent_Register.md` - Ongoing consent tracking
- `Documentation/IN PROCESS/phase_8/Data_Breach_Log.md` - Incident log (if applicable)

### Step 7: Transfer Pricing Study Refresh (Annual - links to Phase 9)
**Agent**: governance-agent (coordinates with Phase 9 tp-update agent)
**Duration**: 2-3 hours coordination (full TP refresh occurs in Phase 9)
**Cadence**: Annually

**Tasks**:
1. Coordinate with Phase 9 tp-update agent for annual TP study refresh
2. Provide Phase 8 evidence to support TP study:
   - Annual IOM expenditure totals (people, premises, process)
   - Annual activity logs (DEMPE activities during year)
   - Annual revenue and invoicing summary
   - Evidence of ongoing IOM substance

3. Review updated TP study for consistency with Phase 8 evidence
4. Obtain IOM board approval of updated TP study
5. Update compliance framework with any TP study findings

**DEMPE Activities**:
- **All DEMPE functions**: TP study refresh confirms ongoing IOM DEMPE allocation

**IOM Substance Evidence**:
- Annual expenditure supports TP study conclusions
- Activity logs prove ongoing IOM operations
- Revenue data shows commercial exploitation by IOM

**Outputs**:
- `Documentation/IN PROCESS/phase_8/TP_Study_Support_Evidence_{YEAR}.md` - Evidence for TP refresh
- Coordination with Phase 9 outputs (TP study refresh occurs there)

### Step 8: Governance Validation (Quarterly)
**Agent**: governance-agent
**Duration**: 2-3 hours per quarter
**Cadence**: Quarterly

**Validation Checks**:
- [ ] Quarterly ESR evidence collected (people, premises, process, proof)
- [ ] Quarterly IOM board meeting held (with minutes and photos)
- [ ] Monthly activity logs current (no gaps)
- [ ] Control register updated with all new documents
- [ ] Audit log current with all activities
- [ ] Document retention register updated
- [ ] Privacy compliance monitoring current
- [ ] All evidence hashed and timestamped (immutable audit trail)
- [ ] Enquiry response pack updated with latest evidence
- [ ] No DEMPE activities occurred in UK (all remain in IOM)
- [ ] IOM substance continues (personnel employed, premises occupied, expenditure ongoing)

**Failure Actions**:
- Document deviations in governance log
- BLOCK phase progression if critical issues (e.g., IOM substance lapse)
- Require governance reviewer override for any deviations

## Outputs

**Primary Deliverables:**

### Quarterly ESR Evidence Bundles
- **Template**: `templates/phase_8/ESR_Evidence_File.md`
- **Agent**: esr-evidence
- **DEMPE Evidence**: Quarterly evidence of ongoing IOM operations
- **Compliance**: ESR requirements met (people, premises, process, proof)
- **Location**: `Documentation/IN PROCESS/phase_8/ESR_Evidence_Q{N}_{YEAR}.md`
- **Cadence**: Four times annually (Q1, Q2, Q3, Q4)

### Annual ESR Return
- **Template**: `templates/phase_8/ESR_Annual_Return.md`
- **Agent**: esr-evidence
- **DEMPE Evidence**: Annual summary of IOM substance
- **Compliance**: IOM ESR return filed with authorities
- **Location**: `Documentation/IN PROCESS/phase_8/ESR_Annual_Return_{YEAR}.md`
- **Cadence**: Annually

### Monthly Activity Logs
- **Template**: N/A (activity tracking)
- **Agent**: esr-evidence
- **DEMPE Evidence**: Monthly DEMPE activities documented
- **Compliance**: Continuous operations demonstrated
- **Location**: `Documentation/IN PROCESS/phase_8/Activity_Log_{MONTH}_{YEAR}.md`
- **Cadence**: Monthly

### Quarterly Audit Trail Summaries
- **Template**: N/A (audit documentation)
- **Agent**: audit-rights
- **DEMPE Evidence**: Audit trail maintained continuously
- **Compliance**: Immutable records, document retention
- **Location**: `Documentation/IN PROCESS/phase_8/Audit_Trail_Summary_Q{N}_{YEAR}.md`
- **Cadence**: Quarterly

### Enquiry Response Pack
- **Template**: N/A (tax authority response)
- **Agent**: audit-rights
- **DEMPE Evidence**: Complete evidence package ready for enquiries
- **Compliance**: Proactive compliance posture
- **Location**: `Documentation/IN PROCESS/phase_8/Enquiry_Response_Pack.md`
- **Cadence**: Initial creation, then quarterly updates

### Annual Privacy Compliance Report
- **Template**: N/A (privacy report)
- **Agent**: privacy-steward
- **DEMPE Evidence**: Data governance managed in IOM
- **Compliance**: GDPR, DPIA, consent management
- **Location**: `Documentation/IN PROCESS/phase_8/Privacy_Compliance_Report_{YEAR}.md`
- **Cadence**: Annually

**Governance Artifacts:**
- Control register entries (ongoing, every document logged)
- Audit log entries (ongoing, all activities logged)
- Governance cover sheets (quarterly, attached to ESR evidence bundles)
- IOM board meeting minutes (quarterly, with photos)
- SHA256 hashes and timestamps (all evidence immutably recorded)

## Success Criteria (HITL Gate)

**This phase is considered current and compliant when:**

1. **Quarterly ESR Evidence**:
   - [ ] Four quarterly ESR evidence bundles per year
   - [ ] All four ESR requirements met each quarter (people, premises, process, proof)
   - [ ] Quarterly IOM board meetings held (with minutes and photos)
   - [ ] Quarterly operational expenditure documented

2. **Annual ESR Return**:
   - [ ] Annual ESR return prepared
   - [ ] ESR return filed with IOM authorities
   - [ ] Filing receipt obtained and archived
   - [ ] Annual compliance report prepared

3. **Monthly Activity Logs**:
   - [ ] Monthly activity logs current (no gaps)
   - [ ] DEMPE activities documented monthly
   - [ ] Commercial activities tracked
   - [ ] Operational activities logged

4. **Audit Trail**:
   - [ ] Control register updated with all new documents
   - [ ] Audit log current with all activities
   - [ ] All evidence hashed and timestamped (immutable)
   - [ ] Document retention register current (7 years)

5. **Enquiry Readiness**:
   - [ ] Enquiry response pack current (updated quarterly)
   - [ ] DEMPE evidence summary current
   - [ ] Commercial purpose summary current
   - [ ] Substance evidence summary current

6. **Privacy Compliance**:
   - [ ] Quarterly privacy monitoring current
   - [ ] Annual DPIA review completed
   - [ ] Consent register current
   - [ ] Data breach log current (if applicable)
   - [ ] Annual privacy compliance report prepared

7. **Ongoing DEMPE Evidence**:
   - [ ] All DEMPE functions remain in IOM (no UK-based activities)
   - [ ] IOM personnel continue employed (payroll ongoing)
   - [ ] IOM premises continue occupied (lease, utilities current)
   - [ ] IOM board meetings continue quarterly (decision-making in IOM)
   - [ ] IOM operational expenditure continues (demonstrating substance)

8. **Compliance**:
   - [ ] GAAR defense: Ongoing commercial operations (substance continues)
   - [ ] CFC compliance: Economic substance in IOM (ongoing)
   - [ ] DPT defense: Commercial arrangements continue
   - [ ] BEPS alignment: DEMPE continues in IOM
   - [ ] ESR compliance: Quarterly evidence collected and annual return filed

9. **Governance**:
   - [ ] Governance cover sheets attached to quarterly ESR evidence
   - [ ] Control register current
   - [ ] Audit trail current
   - [ ] Quarterly governance validation passed
   - [ ] No BLOCKING deviations

**Approval Authority**: IPCC Director (IOM) and Governance Reviewer must approve quarterly ESR evidence bundles and annual ESR return before archival

## Gate Blockers

**Phase 8 compliance is at risk if:**
- ❌ Quarterly ESR evidence not collected
- ❌ IOM board meetings not held quarterly (or not in IOM)
- ❌ IOM personnel not employed (payroll lapse)
- ❌ IOM premises not occupied (lease lapse, no utilities)
- ❌ IOM operational expenditure ceases
- ❌ DEMPE activities occur in UK (not IOM)
- ❌ Annual ESR return not filed
- ❌ Audit trail gaps or failures
- ❌ Privacy compliance lapse (DPIA, consent, breaches)

**Remediation**: Address issues immediately and re-establish compliance before next quarter

## Next Phase Handoff

**Phase 9 (Review, Stress-Test & Exit Readiness) requires:**
- Annual ESR evidence bundle from Phase 8
- Annual ESR return from Phase 8
- Annual activity logs from Phase 8
- Annual financial summary (IOM expenditure totals)
- Annual privacy compliance report from Phase 8
- Enquiry response pack (current version)
- Audit trail summary from Phase 8

**IOM Personnel Continuity**:
- IOM personnel continue in Phase 9 (ongoing employment)
- IOM office continues (ongoing occupancy)
- IOM board meetings continue (quarterly cadence)
- IOM operations continue (ongoing commercial activity)

**Critical Handoff Items**:
- Annual evidence baseline for Phase 9 revaluation
- Financial data for TP study refresh (Phase 9)
- Portfolio data for IP portfolio management (Phase 9)
- Compliance status for annual compliance report (Phase 9)

---

**Phase 8 Status**: Ongoing governance and ESR evidence collection
**Next Phase**: Phase 9 — Review, Stress-Test & Exit Readiness (annual)
**Cadence**: Quarterly evidence collection, annual ESR return filing
**Key Milestone**: Continuous IOM substance demonstrated through quarterly and annual evidence
