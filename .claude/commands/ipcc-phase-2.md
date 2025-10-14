# Phase 2: Research & Valuation Foundations

Execute Phase 2 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Research & Valuation Foundations
**Duration**: 8-12 hours
**Goal**: Establish arm's-length pricing corridor and valuation methodology

## Prerequisites

**CRITICAL**: Verify Phase 1 is complete:
- Check `Documentation/COMPLETED/phase_1/` exists with all Phase 1 documents
- If Phase 1 not complete, BLOCK and instruct: `/ipcc complete phase 1`

## Agents to Spawn (Parallel Execution)

1. **benchmarking** - Market benchmarking and comparables analysis
2. **valuation** - IP valuation using Income, Market, and Cost approaches
3. **governance-agent** - Governance and ESR planning

## Agent Instructions

### benchmarking agent:
```
You are the benchmarking agent for Phase 2: Research & Valuation Foundations.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read Documentation/COMPLETED/phase_0/ and phase_1/]

YOUR TASKS:
1. Conduct market benchmarking for comparable IP licensing arrangements
2. Research industry-standard royalty rates for similar IP
3. Document comparable transactions with sources
4. Establish arm's-length pricing corridor
5. Create Benchmark Report in Documentation/IN PROCESS/phase_2/

REQUIREMENTS:
- Include minimum 3-5 comparable transactions
- Cite all data sources (databases, public filings, reports)
- Quantify royalty rate ranges (e.g., "3-7% of net sales")
- Justify chosen pricing within corridor
- Output: Benchmark_Report.md

CRITICAL: Output to Documentation/IN PROCESS/phase_2/
```

### valuation agent:
```
You are the valuation agent for Phase 2: Research & Valuation Foundations.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read Documentation/COMPLETED/phase_0/ and phase_1/]

YOUR TASKS:
1. Value each identified IP asset using appropriate methodology:
   - Income approach (DCF of future royalties)
   - Market approach (comparable transactions)
   - Cost approach (development cost + opportunity cost)
2. Document assumptions and methodology
3. Create Valuation Guardrails report
4. Output: Valuation_Guardrails.md in Documentation/IN PROCESS/phase_2/

REQUIREMENTS:
- Value EACH IP asset separately
- Show calculations and assumptions
- Justify methodology selection for each asset
- Include sensitivity analysis
- Address substance requirements (IOM DEMPE must justify value)
- All amounts in GBP

CRITICAL: Output to Documentation/IN PROCESS/phase_2/
```

### governance-agent:
```
You are the governance-agent for Phase 2: Research & Valuation Foundations.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read Documentation/COMPLETED/phase_0/ and phase_1/]

YOUR TASKS:
1. Create ESR Nexus Plan showing how IOM substance justifies IP value
2. Validate valuation methodology meets OECD BEPS requirements
3. Document ESR compliance planning (adequate substance for asset type)
4. Output: ESR_Nexus_Plan.md in Documentation/IN PROCESS/phase_2/

ESR SUBSTANCE REQUIREMENTS:
- Adequate employees (number, qualifications, IOM residence)
- Adequate premises (IOM office space, equipment)
- Adequate expenditure (IOM operating costs)
- Directed and managed from IOM (board meetings, decisions)

CRITICAL: Output to Documentation/IN PROCESS/phase_2/
```

## Execution

1. **Verify Phase 1 complete**: `ls -la "Documentation/COMPLETED/phase_1/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_2"`
3. **Spawn all agents in SINGLE message** (parallel execution)
4. **Report**:
```
✅ Phase 2 agents spawned

AGENTS:
- benchmarking: Market benchmarking & comparables
- valuation: IP valuation (Income/Market/Cost)
- governance-agent: ESR nexus planning

OUTPUTS: Documentation/IN PROCESS/phase_2/
- Benchmark_Report.md
- Valuation_Guardrails.md
- ESR_Nexus_Plan.md

NEXT: Review, refine, then run /ipcc complete phase 2
```

## HITL Gate Criteria

- ✅ Arm's-length pricing corridor established with comparable evidence
- ✅ Valuation methodology sound and defensible
- ✅ ESR substance plan addresses adequacy requirements
- ✅ All amounts quantified in GBP
- ✅ Sources cited for all benchmarking data

---

**Execute now: Verify Phase 1 complete, spawn Phase 2 agents.**
