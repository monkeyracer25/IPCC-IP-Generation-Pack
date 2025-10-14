# Phase 3: Structure Design & Financial Model

Execute Phase 3 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Structure Design & Financial Model
**Duration**: 10-15 hours
**Goal**: Design DEMPE-compliant structure with defensible pricing and financial projections

## Prerequisites

**CRITICAL**: Verify Phase 2 complete:
- Check `Documentation/COMPLETED/phase_2/` exists
- If not, BLOCK: `/ipcc complete phase 2`

## Agents to Spawn (Parallel Execution)

1. **concept-development** - IP structure concept and design
2. **pricing-seed** - Initial pricing and royalty rate determination
3. **royalty-engine** - Financial modeling and projections
4. **governance-agent** - CFC/DPT/GAAR stress testing

## Agent Instructions

### concept-development agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0, phase_1, phase_2]

TASKS:
1. Design IP structure showing IPCC as originator/owner, client as licensee
2. Map all DEMPE functions to specific IOM personnel with names + IOM addresses
3. Document structure rationale (commercial benefits, not just tax)
4. Create Structure Blueprint in Documentation/IN PROCESS/phase_3/

STRUCTURE BLUEPRINT MUST INCLUDE:
- Entity diagram (IPCC IOM entities, client UK entities)
- DEMPE allocation table (function → IOM personnel → IOM address)
- IP flow (how IPCC creates IP, how client licenses it)
- Commercial purpose (specific business benefits)
- Governance structure (IOM board, decision authority)

NO "TRANSFER" LANGUAGE: IPCC creates IP, client licenses IP

Output: Structure_Blueprint.md
```

### pricing-seed agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0, phase_1, phase_2]

TASKS:
1. Set royalty rates for each IP asset using Phase 2 benchmarks
2. Justify rate selection within arm's-length corridor
3. Document pricing methodology and calculations
4. Address CFC/DPT considerations
5. Create Transfer Pricing Policy Statements in Documentation/IN PROCESS/phase_3/

PRICING REQUIREMENTS:
- Each IP asset priced separately
- Rates within benchmark corridor from Phase 2
- Justification for rate selection
- Revenue allocation formula if multiple IP assets
- Adjustment mechanisms (revenue-based, profit-split, etc.)

Output: TP_Policy_Statements.md
```

### royalty-engine agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0, phase_1, phase_2]

TASKS:
1. Build financial model projecting 5-year royalty revenue
2. Calculate IPCC IOM entity P&L
3. Show cash flows, substance costs, returns
4. Stress-test for CFC/DPT implications
5. Create Financial Model in Documentation/IN PROCESS/phase_3/

FINANCIAL MODEL MUST INCLUDE:
- Revenue projections (royalty income by IP asset)
- Operating expenses (IOM payroll, rent, professional fees)
- Pre-tax profit margins
- Cash flow forecast
- Sensitivity analysis (revenue variations, expense increases)
- ESR substance costs explicitly shown

All amounts in GBP. Include assumptions and sources.

Output: Financial_Model.md (or .xlsx if complex)
```

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0, phase_1, phase_2]

TASKS:
1. Stress-test structure against GAAR, CFC, DPT, BEPS
2. Validate DEMPE allocation complete and specific
3. Confirm pricing defensible and at arm's length
4. Document compliance validation
5. Output: Compliance_Stress_Test.md in Documentation/IN PROCESS/phase_3/

STRESS TESTS:
- GAAR: Is commercial purpose clear beyond tax? (Yes/No + evidence)
- CFC: Does IOM entity have genuine substance? (Yes/No + evidence)
- DPT: Are arrangements arm's length and not contrived? (Yes/No + evidence)
- BEPS: Does nexus exist (value creation = IP ownership)? (Yes/No + evidence)

Output: Compliance_Stress_Test.md
```

## Execution

1. **Verify Phase 2**: `ls -la "Documentation/COMPLETED/phase_2/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_3"`
3. **Spawn all 4 agents in SINGLE message**
4. **Report**:
```
✅ Phase 3 agents spawned

AGENTS:
- concept-development: Structure design & DEMPE mapping
- pricing-seed: Royalty rate determination
- royalty-engine: Financial modeling & projections
- governance-agent: Compliance stress testing

OUTPUTS: Documentation/IN PROCESS/phase_3/
- Structure_Blueprint.md
- TP_Policy_Statements.md
- Financial_Model.md
- Compliance_Stress_Test.md

NEXT: Review financials, validate pricing, then /ipcc complete phase 3
```

## HITL Gate Criteria

- ✅ DEMPE allocation clear with named IOM personnel + addresses
- ✅ Pricing defensible within arm's-length corridor
- ✅ CFC/DPT/GAAR stress tests passed
- ✅ Financial model shows viable IOM entity economics
- ✅ Commercial purpose documented (not just tax benefits)
- ✅ Structure shows IPCC creates IP (no transfer language)

---

**Execute now: Verify Phase 2 complete, spawn Phase 3 agents.**
