# Phase 6 — Client Approval & Sign-Off

## Overview

**Objective**: Secure formal client approvals for implementation, finalize all documentation, and obtain board sign-off for go-live.

**Duration**: 2-4 weeks (client review cycles, legal comments, board scheduling)

**Critical Success Factors**:
- Complete documentation package ready for client review
- Clear presentation of structure, pricing, and compliance framework
- All legal comments tracked and resolved
- Board approvals from both client and IPCC
- Implementation timeline agreed and resourced

## Prerequisites

**Required Inputs:**
- Transfer Pricing Study from Phase 5
- CFC/DPT/GAAR defense bundle from Phase 5
- All legal agreements (MSA, licenses, DPAs) from Phase 4
- Valuation Report from Phase 5
- WHT/treaty analysis from Phase 5
- Financial model and royalty projections from Phase 3

**Required Access:**
- Client legal counsel contact details
- Client board meeting schedule
- IPCC board availability (IOM directors)
- Client banking contacts (for onboarding prep)

**Required Personnel:**
- IPCC Directors (Isle of Man) for presentation and approvals
- Client directors and shareholders for sign-off
- Legal counsel (client side and IPCC side)
- IPCC Governance Reviewer for final validation

**Pre-Phase Checklist:**
- [ ] Phase 5 completed and approved
- [ ] All compliance validation passed
- [ ] Legal documentation finalized (execution-ready versions)
- [ ] Client and IPCC board meetings scheduled
- [ ] Presentation materials prepared

## Agents

This phase deploys the following agents:

### governance-agent (Primary for Phase 6)
- **Role**: Coordinate approvals, track legal comments, prepare board materials, validate final documentation
- **Category**: governance
- **Estimated Time**: 10-15 hours (coordination intensive)
- **Reads**: All outputs from Phases 0-5
- **Writes**:
  - `Documentation/IN PROCESS/phase_6/Approval_Package.md`
  - `Documentation/IN PROCESS/phase_6/Board_Presentation.md`
  - `Documentation/IN PROCESS/phase_6/Legal_Comments_Tracker.md`
  - `Documentation/IN PROCESS/phase_6/Implementation_Gantt.md`
  - `Documentation/IN PROCESS/phase_6/Final_Sign_Off_Memo.md`
- **DEMPE Focus**: All DEMPE functions (final validation that all are allocated to IOM)
- **IOM Validation**: Confirm IOM directors are available, substance evidence complete, board approvals documented

## Workflow Steps

### Step 1: Prepare Approval Package
**Agent**: governance-agent
**Duration**: 3-4 hours

**Tasks**:
1. Compile complete documentation package from Phases 0-5
2. Create executive summary and index
3. Prepare board presentation deck (structure overview, commercial rationale, compliance framework)
4. Draft Implementation Gantt chart (phases 7-9 timeline)
5. Prepare approval forms and signature pages

**DEMPE Activities**:
- **All DEMPE functions**: Final review that development, enhancement, maintenance, protection, and exploitation are all allocated to named IOM personnel with evidence

**IOM Substance Evidence**:
- Personnel roster finalized (IOM employees confirmed)
- Premises confirmed (IOM office lease and photos)
- Board meeting schedule (IOM board meetings planned quarterly)
- Decision authority confirmed (IOM directors have approval authority)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Approval_Package.md` - Complete indexed document set
- `Documentation/IN PROCESS/phase_6/Board_Presentation.md` - Executive presentation for boards

### Step 2: Client Legal Review
**Agent**: governance-agent
**Duration**: 1-2 weeks (external dependency)

**Tasks**:
1. Submit documentation to client legal counsel
2. Schedule review call to walk through structure
3. Track comments and questions in Legal Comments Tracker
4. Coordinate with IPCC legal counsel on responses
5. Update documentation based on agreed changes
6. Prepare redlined versions showing changes

**DEMPE Activities**:
- **Protection**: Legal counsel (IOM-based or instructed by IOM) reviews IP protection strategy
- **Exploitation**: Legal review confirms licensing structure protects IOM exploitation rights

**IOM Substance Evidence**:
- Legal instructions issued from IOM (IPCC directors instruct legal counsel)
- Legal opinions addressed to IPCC (IOM entity)
- Legal fees paid by IPCC (IOM expenditure)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Legal_Comments_Tracker.md` - All comments logged and resolved
- Updated legal agreements (execution-ready versions)

### Step 3: Pricing and Financial Model Approval
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. Present financial model and royalty projections to client
2. Walk through transfer pricing methodology and benchmarking
3. Confirm pricing parameters (service fees, royalty rates, payment terms)
4. Document client approval of financial terms
5. Prepare payments calendar (invoicing schedule through implementation)

**DEMPE Activities**:
- **Exploitation**: Royalty rates and licensing fees approved by IOM directors (commercial decision-making in IOM)

**IOM Substance Evidence**:
- Board resolution (IOM) approving pricing structure
- Financial model signed by IOM CFO/Finance Director
- Payments calendar showing IOM invoicing schedule

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Pricing_Approval_Memo.md` - Documented approval of financial terms
- `Documentation/IN PROCESS/phase_6/Payments_Calendar.md` - Implementation invoicing schedule

### Step 4: Compliance Opinions Sign-Off
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. Review compliance validation with client (GAAR, CFC, DPT defenses)
2. Confirm substance commitments (IOM personnel, premises, expenditure)
3. Document client understanding of ESR requirements (ongoing obligations)
4. Obtain client sign-off on compliance framework
5. Confirm APA/ATR decision (if pursuing advance rulings)

**DEMPE Activities**:
- **All DEMPE functions**: Client acknowledges that all DEMPE will occur in IOM
- **Substance commitment**: Client confirms cooperation with ESR evidence collection

**IOM Substance Evidence**:
- Client acknowledgment letter (confirms IOM substance arrangements)
- Compliance opinion signed by IPCC tax advisor
- ESR commitment documented (quarterly evidence collection)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Compliance_Sign_Off.md` - Client acknowledgment of compliance framework
- `Documentation/IN PROCESS/phase_6/ESR_Commitment_Letter.md` - Client commitment to ESR cooperation

### Step 5: Client Board Approval
**Agent**: governance-agent
**Duration**: 3-5 hours (meeting prep + attendance)

**Tasks**:
1. Schedule client board meeting
2. Present structure, pricing, and compliance framework to board
3. Answer director questions and address concerns
4. Document board discussion and decisions
5. Obtain board resolution approving engagement and signing authority
6. Prepare execution-ready signature pages

**DEMPE Activities**:
- **Exploitation**: Client board approves licensing arrangement (client as licensee, not transferor)

**IOM Substance Evidence**:
- Client board minutes (documenting approval of IOM IP structure)
- Board resolution (client side) approving agreements

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Client_Board_Minutes.md` - Client board approval documented
- `Documentation/IN PROCESS/phase_6/Client_Board_Resolution.md` - Formal board resolution

### Step 6: IPCC Board Approval
**Agent**: governance-agent
**Duration**: 3-5 hours (meeting prep + attendance)

**Tasks**:
1. Schedule IPCC board meeting (in Isle of Man)
2. Present engagement to IPCC directors (IOM-based decision)
3. Review risk assessment and compliance validation
4. Obtain IPCC board resolution approving engagement
5. Document signing authority for IPCC directors
6. Photograph board meeting (IOM substance evidence)

**DEMPE Activities**:
- **All DEMPE functions**: IPCC board (in IOM) approves taking on all DEMPE responsibilities
- **Decision authority**: IOM directors approve structure, pricing, and implementation plan

**IOM Substance Evidence**:
- Board meeting held in IOM (photos, attendance records)
- Board minutes signed by IOM directors
- Board resolution showing IOM decision-making
- Photos of board meeting in IOM premises (ESR evidence)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/IPCC_Board_Minutes.md` - IPCC board approval (IOM meeting)
- `Documentation/IN PROCESS/phase_6/IPCC_Board_Resolution.md` - Formal board resolution (IOM)
- `Documentation/IN PROCESS/phase_6/Board_Meeting_Photos.jpg` - ESR evidence (IOM substance)

### Step 7: Bank Onboarding Preparation
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. Prepare bank onboarding documentation for IPCC accounts
2. Coordinate with IOM bank for account opening (if not already open)
3. Prepare client bank details for payments
4. Document payment flows (client to IPCC, IPCC to suppliers)
5. Prepare invoicing templates and billing procedures
6. Schedule bank onboarding meetings

**DEMPE Activities**:
- **Exploitation**: Payment infrastructure established (royalties flow to IOM entity)

**IOM Substance Evidence**:
- IPCC bank account in IOM (local bank relationship)
- Payment flow diagram (showing IOM as recipient)
- Invoicing procedures (IOM entity invoicing client)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Bank_Onboarding_Pack.md` - Bank documentation prepared
- `Documentation/IN PROCESS/phase_6/Payment_Flows.md` - Payment infrastructure documented

### Step 8: Implementation Planning
**Agent**: governance-agent
**Duration**: 3-4 hours

**Tasks**:
1. Create detailed Implementation Gantt chart (Phase 7 activities)
2. Assign responsibilities and deadlines
3. Identify critical path items (incorporation, bank accounts, filings)
4. Schedule regular check-in calls during implementation
5. Prepare Phase 7 kick-off agenda
6. Document go-live criteria and success metrics

**DEMPE Activities**:
- **All DEMPE functions**: Implementation plan assigns IOM personnel to all DEMPE activities in Phase 7

**IOM Substance Evidence**:
- Implementation Gantt shows IOM personnel assignments
- Phase 7 activities all allocated to IOM-based resources

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Implementation_Gantt.md` - Detailed project plan for Phase 7
- `Documentation/IN PROCESS/phase_6/Phase_7_Kickoff_Agenda.md` - Implementation planning

### Step 9: Final Sign-Off and Handover
**Agent**: governance-agent
**Duration**: 2-3 hours

**Tasks**:
1. Obtain final signatures on all agreements
2. Exchange executed copies between client and IPCC
3. Prepare final sign-off memo summarizing approvals
4. Archive all Phase 6 documentation
5. Prepare handover notes for Phase 7 implementation team
6. Update control register with Phase 6 completion

**DEMPE Activities**:
- **All DEMPE functions**: Agreements signed confirming IOM DEMPE allocation

**IOM Substance Evidence**:
- Executed agreements signed by IOM directors
- Signature pages showing IOM signing authority
- Document archive with immutable timestamps (audit trail)

**Outputs**:
- `Documentation/IN PROCESS/phase_6/Final_Sign_Off_Memo.md` - Phase 6 completion summary
- `Documentation/IN PROCESS/phase_6/Executed_Agreements/` - Fully signed agreements
- `Documentation/IN PROCESS/phase_6/Phase_7_Handover_Notes.md` - Transition planning

### Step 10: Governance Validation
**Agent**: governance-agent
**Duration**: 2-3 hours

**Validation Checks**:
- [ ] All documents have YAML front matter
- [ ] Client board approval obtained and documented
- [ ] IPCC board approval obtained (IOM board meeting)
- [ ] Legal comments tracked and resolved
- [ ] All agreements executed (signed by authorized signatories)
- [ ] Banking onboarding prepared
- [ ] Implementation Gantt chart complete
- [ ] Phase 7 handover notes prepared
- [ ] IOM directors signed all IPCC documents (not UK personnel)
- [ ] No transfer language in agreements (creation and licensing only)

**Failure Actions**:
- Document deviations in governance log
- BLOCK phase completion if critical approvals missing
- Require governance reviewer override for any deviations

## Outputs

**Primary Deliverables:**

### Approval Package
- **Template**: N/A (compilation of prior phases)
- **Agent**: governance-agent
- **DEMPE Evidence**: Complete package confirms all DEMPE in IOM
- **Compliance**: Full compliance validation across all frameworks
- **Location**: `Documentation/IN PROCESS/phase_6/Approval_Package.md`

### Board Presentation
- **Template**: N/A (custom presentation)
- **Agent**: governance-agent
- **DEMPE Evidence**: Presentation shows IOM DEMPE allocation
- **Compliance**: GAAR defense (commercial purpose), ESR commitment
- **Location**: `Documentation/IN PROCESS/phase_6/Board_Presentation.md`

### Legal Comments Tracker
- **Template**: N/A (tracking spreadsheet/document)
- **Agent**: governance-agent
- **DEMPE Evidence**: Legal review confirms IOM protection strategy
- **Compliance**: Legal due diligence documented
- **Location**: `Documentation/IN PROCESS/phase_6/Legal_Comments_Tracker.md`

### Implementation Gantt Chart
- **Template**: N/A (project plan)
- **Agent**: governance-agent
- **DEMPE Evidence**: All Phase 7 activities assigned to IOM personnel
- **Compliance**: Implementation timeline shows IOM-based execution
- **Location**: `Documentation/IN PROCESS/phase_6/Implementation_Gantt.md`

### Final Sign-Off Memo
- **Template**: N/A (executive summary)
- **Agent**: governance-agent
- **DEMPE Evidence**: Confirms all approvals obtained for IOM structure
- **Compliance**: Documents all governance approvals
- **Location**: `Documentation/IN PROCESS/phase_6/Final_Sign_Off_Memo.md`

### Executed Agreements
- **Template**: From Phase 4 (now signed)
- **Agent**: governance-agent
- **DEMPE Evidence**: Signed by IOM directors (IPCC side)
- **Compliance**: Execution evidences IOM decision-making
- **Location**: `Documentation/IN PROCESS/phase_6/Executed_Agreements/`

**Governance Artifacts:**
- Control register entry (auto-generated on completion)
- Audit log entry with SHA256 hash of all executed agreements
- Governance cover sheet (attached on completion)
- IPCC board minutes and resolution (IOM board meeting)
- Client board minutes and resolution

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] Approval package compiled and distributed
   - [ ] Board presentation delivered to both client and IPCC boards
   - [ ] Legal comments tracker shows all issues resolved
   - [ ] Implementation Gantt chart approved by client and IPCC
   - [ ] Final sign-off memo prepared
   - [ ] All agreements executed (fully signed)

2. **Approvals**:
   - [ ] Client legal counsel sign-off obtained
   - [ ] Client board approval documented (board minutes and resolution)
   - [ ] IPCC board approval obtained (IOM board meeting with photos)
   - [ ] Pricing and financial model approved by both parties
   - [ ] Compliance framework acknowledged by client
   - [ ] Banking onboarding prepared and scheduled

3. **DEMPE Evidence**:
   - [ ] IPCC board meeting held in IOM (photos and minutes)
   - [ ] IOM directors signed all IPCC agreements
   - [ ] Implementation plan assigns all DEMPE to IOM personnel
   - [ ] No transfer language in any agreements
   - [ ] Chain of title shows IPCC as originator (not transferee)

4. **Compliance**:
   - [ ] GAAR defense confirmed (commercial purpose, proportionality)
   - [ ] CFC compliance validated (IOM substance commitments)
   - [ ] DPT defense documented (commercial arrangements, arm's length pricing)
   - [ ] BEPS alignment confirmed (DEMPE = value creation = IOM)
   - [ ] ESR commitment documented (client agrees to cooperate with evidence collection)

5. **Governance**:
   - [ ] Governance cover sheets attached to all key documents
   - [ ] Control register updated with Phase 6 completion
   - [ ] Audit trail logged (immutable timestamp + hash of executed agreements)
   - [ ] Human reviewer approval obtained (Governance Reviewer)
   - [ ] No BLOCKING deviations

6. **Quality**:
   - [ ] All documents professional quality (ready for external review)
   - [ ] No placeholder text or TODOs
   - [ ] Specific names, dates, amounts (not vague)
   - [ ] Evidence references complete
   - [ ] Executed agreements properly bound and archived

**Approval Authority**: IPCC Director (IOM) and Governance Reviewer must approve before `/ipcc complete phase 6`

## Gate Blockers

**This phase CANNOT proceed if:**
- ❌ Client board approval not obtained
- ❌ IPCC board approval not obtained (or not held in IOM)
- ❌ Any critical legal comments unresolved
- ❌ Agreements not fully executed (missing signatures)
- ❌ Banking onboarding not prepared
- ❌ Implementation Gantt not approved
- ❌ IOM directors unavailable or not engaged
- ❌ Transfer language present in any agreement
- ❌ Previous phase not completed

**Remediation**: Fix issues and re-run `/ipcc governance-check` before retry

## Next Phase Handoff

**Phase 7 (Implementation & Go-Live) requires:**
- Executed agreements from Phase 6
- Implementation Gantt chart from Phase 6
- Bank onboarding pack from Phase 6
- IPCC board resolution (IOM) from Phase 6
- Client board resolution from Phase 6
- Payments calendar from Phase 6
- Phase 7 handover notes from Phase 6

**IOM Personnel Continuity**:
- IPCC directors continue into Phase 7 for implementation oversight
- IOM personnel assigned in Implementation Gantt take on DEMPE activities
- Banking relationships established for payment flows
- Board meeting cadence continues (quarterly IOM board meetings)

**Critical Handoff Items**:
- Signing authority confirmed (IOM directors authorized to execute Phase 7 activities)
- Budget approved (implementation costs and staffing approved by IOM board)
- Timeline agreed (client and IPCC aligned on go-live schedule)
- Risk register updated (any Phase 6 issues documented for Phase 7 mitigation)

---

**Phase 6 Status**: Ready for client approval and sign-off
**Next Phase**: Phase 7 — Implementation & Go-Live
**Estimated Duration**: 2-4 weeks
**Key Milestone**: Signed agreements and board approvals (both client and IOM)
