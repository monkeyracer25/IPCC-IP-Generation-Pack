# Example Project: FinServe IOM Ltd - ESR Evidence Collection (Phase 8 Focus)

## Scenario Overview

**Client**: FinServe IOM Ltd
**Jurisdiction**: Isle of Man
**Business**: Fintech software licensing (payment processing IP)
**Annual Revenue**: £8M (licensing to UK/EU fintech companies)
**IOM Employees**: 3 full-time staff
**Focus**: Economic Substance Return (ESR) evidence collection for ongoing compliance

## Learning Objectives

This example demonstrates:

1. **Phase 8 (ESR Evidence)**: Quarterly substance evidence collection for IOM tax compliance
2. **Ongoing Governance**: Regular control register updates, audit trail maintenance
3. **Substance Proof**: Practical examples of personnel, premises, process, and proof documentation
4. **Real-World Evidence**: Actual types of documents needed for ESR compliance
5. **Governance Workflow**: How governance artifacts flow through the IPCC BMAD Pack system

## Scenario Context

FinServe IOM Ltd owns valuable payment processing IP (patents, software, trade secrets) and licenses to UK/EU fintech companies. As an IOM company earning IP income, FinServe must:

- File annual Economic Substance Return (ESR) to IOM Treasury
- Demonstrate adequate IOM substance (people, premises, process)
- Maintain evidence for UK tax authority scrutiny (CFC risk for UK licensees)
- Collect quarterly evidence to support ESR filing

This example shows **Q1 2025 ESR evidence collection** (Phase 8), with completed governance artifacts.

## Key Compliance Points

### IOM Economic Substance Act Requirements

FinServe IOM Ltd is an **IP holding company** under IOM law, requiring:

1. **Adequate employees**: 3 IOM employees (meets minimum requirement)
2. **Adequate premises**: Office lease in IOM (Fort Anne, Douglas)
3. **Adequate expenditure**: £250k annual operating expenditure (payroll, rent, professional fees)
4. **CIGA (Core Income Generating Activities)**: IP management decisions made in IOM

### UK CFC Considerations

UK licensees (fintech companies) could face CFC charges if FinServe lacks substance. Evidence bundle demonstrates:
- IOM Directors make IP licensing decisions
- Quarterly Board meetings held in IOM
- Budget authority with IOM-based CFO
- External counsel instructions from IOM office

## File Structure

```
governance-workflow/
├── README.md (this file)
├── ESR_Evidence_Bundle/
│   ├── 01_Personnel/
│   │   ├── Employment_Contracts_Summary.txt (3 IOM employees)
│   │   ├── Payroll_Summary_Q1_2025.txt (quarterly payroll evidence)
│   │   ├── Employee_Photos_Description.txt (IOM office presence)
│   │   └── Personnel_Register.txt (detailed roster)
│   ├── 02_Premises/
│   │   ├── Office_Lease_Summary.txt (Fort Anne lease)
│   │   ├── Utility_Bills_Summary.txt (Q1 2025 bills)
│   │   └── Board_Meeting_Photo_Description.txt (physical meetings)
│   ├── 03_Process/
│   │   ├── Board_Minutes_Q1_2025.txt (quarterly meeting minutes)
│   │   ├── Decision_Register.txt (IP licensing decisions)
│   │   └── Expenditure_Summary.txt (Q1 2025 operating costs)
│   └── 04_Proof/
│       ├── ESR_Return_2025_Summary.txt (annual ESR filing)
│       ├── Control_Register_Excerpt.txt (governance tracking)
│       └── Audit_Trail_Hashes.txt (immutable records)
├── Documentation/
│   └── COMPLETED/
│       └── phase_8/
│           ├── ESR_Evidence_File_Q1_2025.md (complete example)
│           └── GOVERNANCE_COVERSHEET_phase_8.md (governance review)
└── .ipcc/
    ├── control_register.csv (governance tracking)
    └── audit_log.csv (immutable audit trail)
```

## Key Personnel (IOM)

### 1. **Catherine Quayle** - Managing Director (IOM Director)
- IOM tax resident
- Decision authority for licensing strategy
- Board chair (quarterly meetings, Fort Anne)
- Annual compensation: £85k + 20% bonus

### 2. **Liam Corlett** - IP Manager
- IOM tax resident
- License agreement administration
- Patent/trademark coordination
- Annual compensation: £55k + 10% bonus

### 3. **Sophie Kelly** - Finance & Compliance Officer
- IOM tax resident
- Royalty tracking, ESR evidence collection
- Annual ESR return preparation
- Annual compensation: £48k + 10% bonus

## Evidence Collection Workflow

### Quarterly Cycle (Phase 8)

**Q1 2025 Collection** (January-March 2025):

1. **Personnel Evidence** (Sophie Kelly):
   - Payroll records (Q1 2025, 3 employees, £48k total)
   - Employment contract confirmations (all 3 employees)
   - Office presence photos (staff at Fort Anne desks)

2. **Premises Evidence** (Sophie Kelly):
   - Office lease confirmation (Fort Anne, £12k annual, FinServe name)
   - Utility bills (electricity, internet, phone - Q1 2025)
   - Board meeting room photos (March 2025 meeting)

3. **Process Evidence** (Catherine Quayle):
   - Board minutes (Q1 2025 meeting, Fort Anne, March 28)
   - IP licensing decisions (2 new licenses approved)
   - Budget allocation (Q1 expenditure: £62k)

4. **Proof Evidence** (Sophie Kelly):
   - Control register updates (Phase 8 evidence logged)
   - Audit trail entries (Q1 2025 activities)
   - SHA256 hashes (document immutability)

### Annual ESR Filing

**IOM Treasury Deadline**: 12 months post-financial year-end (FinServe: 31 March FYE → 31 March 2026 ESR deadline)

**Evidence Supporting ESR Return**:
- 4 quarterly evidence bundles (Q1-Q4 2025)
- Annual payroll summary (£195k total compensation, 3 employees)
- Annual premises evidence (Fort Anne lease, 12 months utility bills)
- 4 Board meeting minutes (quarterly meetings, all IOM)
- Annual expenditure summary (£250k operating costs)

## Governance Artifacts

### Control Register Entry (Phase 8, Q1 2025)

```csv
timestamp,client_id,client_name,phase,document_name,agent_id,status,reviewer,decision,deviations,notes,sha256,file_path
2025-03-31T16:00:00Z,IPCC-FS-2024-005,FinServe IOM Ltd,8,ESR_Evidence_File_Q1_2025.md,esr-evidence,final,Catherine Quayle,PASS,None,Q1 2025 ESR evidence collected. 3 IOM employees confirmed. Fort Anne premises evidenced. Board meeting March 28 2025 (IOM).,c8f1a2b3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1,Documentation/COMPLETED/phase_8/ESR_Evidence_File_Q1_2025.md
```

### Audit Log Entries (Q1 2025)

- **2025-01-02**: phase_start (Phase 8 Q1 collection commenced)
- **2025-03-28**: board_meeting_held (IOM Board meeting, Fort Anne)
- **2025-03-30**: esr_evidence_collected (Q1 bundle compiled by Sophie Kelly)
- **2025-03-31**: control_register_entry (Phase 8 Q1 entry added)
- **2025-03-31**: hitl_review (Catherine Quayle review: PASS)

## Substance Metrics (Q1 2025)

| Metric | Q1 2025 Actual | IOM Requirement | Status |
|--------|----------------|-----------------|--------|
| IOM employees | 3 | Minimum 2 (adequate for IP company) | ✅ PASS |
| IOM Directors | 1 | Minimum 1 | ✅ PASS |
| IOM premises | Fort Anne office (leased) | Adequate premises required | ✅ PASS |
| IOM expenditure (quarterly) | £62k | £50k+ quarterly (adequate) | ✅ PASS |
| Board meetings (quarterly) | 1 (March 28, 2025, IOM) | Minimum 1 per quarter | ✅ PASS |
| Decision authority (IOM) | Catherine Quayle (MD, IOM) | IOM-based decision-making | ✅ PASS |

## How to Use This Example

1. **Review ESR Evidence Bundle**: Examine the 4 categories (Personnel, Premises, Process, Proof) to understand what constitutes "substance" evidence.

2. **Study Phase 8 Document**: Read `ESR_Evidence_File_Q1_2025.md` to see how evidence is compiled and documented.

3. **Check Governance Coversheet**: Review how Phase 8 completion is governed (HITL review, control register entry).

4. **Compare Quarterly Evidence**: Note how evidence is collected quarterly (not annually at last minute).

5. **Understand IOM Compliance**: See how ESR evidence supports both IOM Treasury filing and UK tax defense.

## Commands to Replicate

From the IPCC BMAD Pack CLI:

```bash
# Initialize FinServe IOM Ltd project
/init "FinServe IOM Ltd" --name "FinServe IOM Ltd" --jurisdiction "Isle of Man"

# Start Phase 8 (ESR evidence collection)
/phase 8

# Complete Phase 8 Q1 evidence
/complete phase 8

# Check governance status
/governance-check

# Repeat quarterly (Q2, Q3, Q4)
/phase 8  # (Q2 collection)
/complete phase 8
# ... (Q3, Q4)

# Annual ESR filing (after Q4 collection)
# Compile 4 quarterly bundles + annual summary
```

## Learning Notes

### What Makes Good ESR Evidence?

**Personnel**:
- Employment contracts (IOM employment law)
- Payroll records (quarterly, IOM payroll provider)
- Photos (staff at IOM office desks, not stock photos)
- Personnel register (names, roles, IOM residency confirmed)

**Premises**:
- Lease agreement (in company name, IOM address)
- Utility bills (quarterly, company name, IOM address)
- Photos (office space, Board meeting room, actual meetings)
- Physical presence (not virtual office, not mailbox)

**Process**:
- Board minutes (quarterly, IOM location, signed by IOM Directors)
- Decision logs (licensing approvals, budget allocations, strategic decisions)
- Expenditure summaries (quarterly operating costs, £50k+ per quarter)

**Proof**:
- ESR return (annual filing to IOM Treasury)
- Control register (governance tracking, immutable records)
- Audit trail (SHA256 hashes, timestamped logs)
- Bank statements (IOM bank accounts, payroll/rent payments)

### Common Pitfalls to Avoid

❌ **Virtual office only** (no physical presence)
❌ **Board meetings held remotely** (should be IOM location)
❌ **External service providers** (not IOM employees)
❌ **Minimal expenditure** (must be adequate, £200k+ annual)
❌ **Decisions made elsewhere** (UK licensee shouldn't control IP strategy)
❌ **No evidence collection** (retroactive ESR filing is risky)

✅ **Physical IOM office** (leased, staff present 5 days/week)
✅ **IOM Board meetings** (quarterly, Fort Anne office)
✅ **IOM employees** (3 full-time, IOM tax residents)
✅ **Adequate expenditure** (£250k annual, demonstrable)
✅ **IOM decision authority** (MD approves licenses, budgets)
✅ **Quarterly evidence** (proactive, not reactive)

---

**Version**: 2025-03-31
**Last Updated**: Q1 2025 ESR evidence collection complete
**Next Action**: Q2 2025 evidence collection (April-June 2025)
**Contact**: IPCC Business Model Advisory & Design Team
