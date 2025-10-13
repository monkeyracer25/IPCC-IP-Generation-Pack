# Flows

10-phase workflow with HITL (Human-in-the-Loop) gates for DEMPE-compliant IP structures.

## Phase Overview

| Phase | Name | Duration | Agents | Gate Criteria |
|-------|------|----------|--------|---------------|
| 0 | Intake & Setup | 2-4h | 3 | Workspace initialized, KYC/AML started |
| 1 | Discovery & Business Case | 6-10h | 4 | Commercial purpose clear, IP identified |
| 2 | Research & Valuation | 8-12h | 2 | Pricing corridor established |
| 3 | Structure Design | 10-15h | 3 | DEMPE allocated, pricing defensible |
| 4 | Legal Documentation | 15-20h | 5 | All contracts execution-ready |
| 5 | Compliance Validation | 12-18h | 3 | TP study complete, defences documented |
| 6 | Client Approval | 4-8h | 1 | Client sign-off obtained |
| 7 | Implementation | 20-30h | 10 | IP created, entities live, staff hired |
| 8 | Governance & ESR | Ongoing | 4 | Substance evidence collected |
| 9 | Review & Exit | Annual | 5 | Compliance current, exit strategy defined |

## Flow Files

- `phase_00_intake.md` - Intake & Setup
- `phase_01_discovery.md` - Discovery & Business Case
- `phase_02_research.md` - Research & Valuation Foundations
- `phase_03_structure.md` - Structure Design & Financial Model
- `phase_04_legal.md` - Legal Documentation Drafting
- `phase_05_compliance.md` - Compliance Validation & TP Study
- `phase_06_approval.md` - Client Approval & Sign-Off
- `phase_07_implementation.md` - Implementation & Go-Live
- `phase_08_governance.md` - Governance, ESR & Audit Trail
- `phase_09_review.md` - Review, Stress-Test & Exit Readiness

## HITL Gate Pattern

Every phase follows this pattern:
1. **Run**: `/ipcc phase {N}` - AI generates draft outputs
2. **Review**: Human reviews all documents in `IN PROCESS/phase_{N}/`
3. **Refine**: Edit documents as needed
4. **Validate**: `/ipcc governance-check` (optional)
5. **Complete**: `/ipcc complete phase {N}` - HITL gate with validation
6. **Block**: If governance fails, fix and retry
7. **Proceed**: Once passed, move to next phase

## Non-Negotiables

All phases must comply with:
- ✅ DEMPE in Isle of Man (named IOM personnel)
- ✅ IPCC is originator/owner (not transfer from UK)
- ✅ Commercial purpose documented
- ✅ Substance evidence (IOM people, premises, process, proof)
- ✅ Compliance frameworks addressed (GAAR, CFC, DPT, BEPS, ESR)
- ✅ Governance validation passed

## Session Status

✅ **Session 1**: Directory structure and README created
⏳ **Session 2**: All 10 flow files will be copied and standardized

Current: Directory ready. Flow files coming in Session 2.
