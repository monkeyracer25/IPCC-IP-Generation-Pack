# Phase 5: Compliance Validation & TP Study

Execute Phase 5 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Compliance Validation & Transfer Pricing Study
**Duration**: 12-18 hours
**Goal**: Complete transfer pricing study and validate compliance defences

## Prerequisites

**CRITICAL**: Verify Phase 4 complete:
- Check `Documentation/COMPLETED/phase_4/` exists
- If not, BLOCK: `/ipcc complete phase 4`

## Agents to Spawn (Parallel Execution)

1. **wht-treaty** - Withholding tax and treaty analysis
2. **tax-risk** - Tax risk assessment (GAAR, CFC, DPT, BEPS)
3. **governance-agent** - Transfer pricing study coordination

## Agent Instructions

### wht-treaty agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_4]

TASKS:
1. Analyze withholding tax implications of royalty payments (UK → IOM)
2. Review applicable tax treaties (UK-IOM treaty provisions)
3. Determine WHT rates and exemptions
4. Document treaty benefits and filing requirements
5. Output: WHT_Treaty_Analysis.md in Documentation/IN PROCESS/phase_5/

WHT ANALYSIS MUST INCLUDE:
- Payment type: Royalties for IP use
- Payor: Client UK entity (named)
- Payee: IPCC IOM entity (named, IOM tax resident)
- UK WHT rate: Standard rate and treaty rate (if applicable)
- Treaty: UK-IOM provisions for royalties
- Exemptions/reductions: Conditions and documentation requirements
- Filing obligations: Forms, certificates, deadlines

All rates and treaty articles cited with sources.

Output: WHT_Treaty_Analysis.md
```

### tax-risk agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_4]

TASKS:
1. Conduct comprehensive tax risk assessment for UK risks:
   - UK GAAR (General Anti-Abuse Rule)
   - UK CFC (Controlled Foreign Company) rules
   - UK DPT (Diverted Profits Tax)
   - OECD BEPS Action 5 (harmful tax practices)
2. Document defences and compliance evidence
3. Assess risk rating (Low/Medium/High) with mitigation strategies
4. Output: Tax_Risk_Assessment.md in Documentation/IN PROCESS/phase_5/

TAX RISK ASSESSMENT FORMAT:
For EACH framework (GAAR, CFC, DPT, BEPS):
- Risk description: What's the potential challenge?
- Risk rating: Low/Medium/High
- Defence: How structure complies (evidence-based)
- Mitigation: Actions to reduce risk
- Evidence: Specific documents/facts supporting defence

Output: Tax_Risk_Assessment.md
```

### governance-agent (TP Study Coordinator):
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_5]

TASKS:
1. Compile comprehensive Transfer Pricing Study including:
   - Executive summary
   - Business description (client operations)
   - IP description (all assets from Phase 1)
   - DEMPE analysis (Phase 3 allocation)
   - Functional analysis (IOM functions, assets, risks)
   - Economic analysis (Phase 2 benchmarks)
   - Pricing methodology (Phase 3 pricing)
   - Comparables (Phase 2 benchmark transactions)
   - Conclusion (pricing at arm's length)
2. Output: Transfer_Pricing_Study.md in Documentation/IN PROCESS/phase_5/

TP STUDY STRUCTURE (OECD-compliant):
1. Executive Summary
2. Background and Business Description
3. IP Assets and Ownership
4. DEMPE Analysis and Substance
5. Functional Analysis (functions, assets, risks)
6. Economic Analysis (benchmarking)
7. Transfer Pricing Method Selection
8. Arm's Length Range and Rate Determination
9. Documentation and Evidence
10. Conclusion

Minimum 3000 words with substantive analysis.

Output: Transfer_Pricing_Study.md
```

## Execution

1. **Verify Phase 4**: `ls -la "Documentation/COMPLETED/phase_4/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_5"`
3. **Spawn all 3 agents in SINGLE message**
4. **Report**:
```
✅ Phase 5 agents spawned

AGENTS:
- wht-treaty: WHT and treaty analysis
- tax-risk: GAAR/CFC/DPT/BEPS risk assessment
- governance-agent: Transfer pricing study compilation

OUTPUTS: Documentation/IN PROCESS/phase_5/
- WHT_Treaty_Analysis.md
- Tax_Risk_Assessment.md
- Transfer_Pricing_Study.md

NEXT: Review TP study thoroughly, then /ipcc complete phase 5
```

## HITL Gate Criteria

- ✅ TP study complete and OECD-compliant
- ✅ CFC/DPT/GAAR defences documented with evidence
- ✅ WHT treaty analysis complete with rates and filing requirements
- ✅ All compliance risks identified with mitigation strategies
- ✅ Benchmarking data supports pricing (from Phase 2)
- ✅ DEMPE analysis comprehensive (from Phase 3)
- ✅ No unmitigated high-risk findings

---

**Execute now: Verify Phase 4 complete, spawn Phase 5 agents.**
