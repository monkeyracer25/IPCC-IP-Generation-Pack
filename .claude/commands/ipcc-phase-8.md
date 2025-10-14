# Phase 8: Governance, ESR & Audit Trail

Execute Phase 8 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Governance, ESR & Audit Trail
**Duration**: Ongoing (4-6 hours quarterly)
**Goal**: Maintain IOM substance and collect ESR evidence continuously

## Prerequisites

**CRITICAL**: Verify Phase 7 complete:
- Check `Documentation/COMPLETED/phase_7/` exists (implementation complete)
- If not, BLOCK: `/ipcc complete phase 7`

## Agents to Spawn (Parallel Execution)

1. **esr-evidence** - Economic Substance Requirements evidence collection
2. **audit-rights** - Audit trail and documentation
3. **privacy-steward** - Privacy compliance and DPIA
4. **governance-agent** - Quarterly governance coordination

## Agent Instructions

### esr-evidence agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_7]

TASKS:
1. Collect quarterly ESR evidence for IOM entity:
   - Adequate employees (payroll records, work evidence)
   - Adequate premises (lease, photos, utility bills)
   - Adequate expenditure (operating costs, receipts)
   - Directed and managed from IOM (board minutes, decisions)
2. Create ESR Evidence Bundle for current quarter
3. Output: ESR_Evidence_Bundle_Q[N]_2025.md in Documentation/IN PROCESS/phase_8/

ESR EVIDENCE CHECKLIST:
- [ ] IOM personnel records (names, roles, IOM addresses, payroll evidence)
- [ ] IOM board meeting minutes (date, attendees, location IOM, decisions)
- [ ] IOM premises evidence (photos, lease agreement, utility bills)
- [ ] IOM operating expenditure (receipts for rent, salaries, professional fees)
- [ ] DEMPE activity evidence (development logs, IP enhancement records, maintenance activities)
- [ ] All evidence dated and specific (no vague references)

Output: ESR_Evidence_Bundle_Q[N]_2025.md
```

### audit-rights agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_7]

TASKS:
1. Document audit rights exercised (if any)
2. Maintain comprehensive audit trail for all transactions
3. Update control register with quarterly activities
4. Output: Quarterly_Audit_Report_Q[N]_2025.md in Documentation/IN PROCESS/phase_8/

AUDIT TRAIL MUST INCLUDE:
- All royalty invoices issued (invoice numbers, dates, amounts)
- All payments received (dates, amounts, bank records)
- All IOM operating expenses (vendor, amount, date, purpose)
- All IP maintenance activities (renewals, updates, filings)
- All board decisions (meeting dates, resolutions)

Output: Quarterly_Audit_Report_Q[N]_2025.md
```

### privacy-steward agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_7]

TASKS:
1. Maintain GDPR/UK GDPR compliance
2. Conduct Data Protection Impact Assessment (DPIA) if needed
3. Document privacy compliance activities
4. Output: Privacy_Compliance_Report_Q[N]_2025.md in Documentation/IN PROCESS/phase_8/

PRIVACY COMPLIANCE:
- Data processing inventory (what personal data, why, legal basis)
- Data subject rights fulfillment (access requests, erasure, etc.)
- Security measures (encryption, access controls, backups)
- Breach log (if any breaches, notification procedures)
- DPIA (if high-risk processing)

Output: Privacy_Compliance_Report_Q[N]_2025.md
```

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_7, IN PROCESS/phase_8]

TASKS:
1. Coordinate quarterly board meeting preparation
2. Draft quarterly board minutes template
3. Compile quarterly governance pack
4. Prepare annual ESR return (if annual period)
5. Output: Quarterly_Board_Minutes_Q[N]_2025.md and Governance_Pack_Q[N]_2025.md

QUARTERLY BOARD MINUTES TEMPLATE:
- Meeting date (specific date, IOM location)
- Directors present (names, IOM addresses)
- Matters discussed:
  - Quarterly financial results (royalty income, expenses)
  - IP portfolio update (new filings, renewals, disputes)
  - DEMPE activities review (development, enhancement, maintenance)
  - ESR compliance status
  - Upcoming decisions
- Resolutions approved
- Next meeting date

ANNUAL ESR RETURN (if applicable):
- Financial year summary
- Full ESR evidence compilation
- Submission to IOM tax authority

Output: Quarterly_Board_Minutes_Q[N]_2025.md, Governance_Pack_Q[N]_2025.md
```

## Execution

1. **Verify Phase 7**: `ls -la "Documentation/COMPLETED/phase_7/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_8"`
3. **Spawn all 4 agents in SINGLE message**
4. **Report**:
```
✅ Phase 8 agents spawned (quarterly ongoing activities)

AGENTS:
- esr-evidence: ESR evidence collection
- audit-rights: Audit trail and transaction records
- privacy-steward: GDPR/UK GDPR compliance
- governance-agent: Quarterly board coordination

OUTPUTS: Documentation/IN PROCESS/phase_8/
- ESR_Evidence_Bundle_Q[N]_2025.md
- Quarterly_Audit_Report_Q[N]_2025.md
- Privacy_Compliance_Report_Q[N]_2025.md
- Quarterly_Board_Minutes_Q[N]_2025.md
- Governance_Pack_Q[N]_2025.md

IMPORTANT: Phase 8 is ONGOING. Run quarterly to maintain compliance.

NEXT: Review quarterly outputs, conduct IOM board meeting, then /ipcc complete phase 8 for this quarter
```

## HITL Gate Criteria

- ✅ Substance evidence collected for current period
- ✅ Quarterly board meeting held in IOM
- ✅ Board minutes documenting decisions
- ✅ ESR evidence bundle complete (employees, premises, expenditure, directed-and-managed)
- ✅ Audit trail updated
- ✅ Privacy compliance maintained
- ✅ Annual ESR return filed (if annual period)

## Important Notes

**Phase 8 is ONGOING and RECURRING.**

- Run quarterly for quarterly governance activities
- Run annually for annual ESR return
- Maintain continuous substance evidence collection
- Never let governance lapse

---

**Execute now: Verify Phase 7 complete, spawn Phase 8 agents for current period.**
