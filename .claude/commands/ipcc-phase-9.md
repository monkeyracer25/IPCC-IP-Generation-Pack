# Phase 9: Review, Stress-Test & Exit Readiness

Execute Phase 9 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Review, Stress-Test & Exit Readiness
**Duration**: 8-12 hours annually
**Goal**: Annual compliance review, structure stress-testing, and exit planning

## Prerequisites

**CRITICAL**: Verify Phase 8 active:
- Check `Documentation/COMPLETED/phase_8/` exists with at least one quarterly period
- If not, BLOCK: `/ipcc complete phase 8` for at least one quarter first

## Agents to Spawn (Parallel Execution)

1. **portfolio-manager** - IP portfolio management and optimization
2. **enhancement-tracker** - IP enhancement tracking and documentation
3. **revaluation** - Annual IP revaluation
4. **tp-update** - Transfer pricing study update
5. **governance-agent** - Annual compliance review and exit planning

## Agent Instructions

### portfolio-manager agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_8]

TASKS:
1. Review entire IP portfolio status
2. Assess IP performance (revenue generated, market position)
3. Identify optimization opportunities
4. Recommend new IP opportunities or divestment
5. Output: Annual_Portfolio_Review_2025.md in Documentation/IN PROCESS/phase_9/

PORTFOLIO REVIEW:
- Each IP asset status (active, generating revenue, market position)
- Revenue per asset (royalty income by IP)
- Competitive landscape changes
- New IP opportunities identified
- Underperforming assets flagged for review
- Portfolio optimization recommendations

Output: Annual_Portfolio_Review_2025.md
```

### enhancement-tracker agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_8]

TASKS:
1. Document all IP enhancements during the year
2. Track IOM enhancement activities (personnel, dates, budgets)
3. Update IP valuation for enhancements
4. Output: IP_Enhancement_Tracker_2025.md in Documentation/IN PROCESS/phase_9/

ENHANCEMENT TRACKING:
- Each enhancement (description, date, IOM personnel)
- Enhancement budget and expenditure
- Impact on IP value
- Evidence (development records, testing, deployment)
- All IOM-based with named personnel

Output: IP_Enhancement_Tracker_2025.md
```

### revaluation agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_8]

TASKS:
1. Conduct annual IP revaluation
2. Update valuation based on:
   - Actual revenue performance
   - Market changes
   - Enhancements and improvements
   - Competitive landscape
3. Compare to original valuation (Phase 2)
4. Output: Annual_IP_Revaluation_2025.md in Documentation/IN PROCESS/phase_9/

REVALUATION:
- Each IP asset revalued
- Valuation methodology (same as Phase 2)
- Updated assumptions (actual revenue, market data)
- Comparison to prior valuation (variance analysis)
- Impact on transfer pricing (if material change)

Output: Annual_IP_Revaluation_2025.md
```

### tp-update agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_5 TP Study, phase_8 quarterly data]

TASKS:
1. Update Transfer Pricing Study with annual data:
   - Actual royalty revenue vs. projections
   - Actual IOM substance costs vs. budget
   - Actual DEMPE activities vs. plan
   - Updated benchmarking (if available)
2. Confirm pricing remains within arm's length range
3. Output: TP_Study_Update_2025.md in Documentation/IN PROCESS/phase_9/

TP STUDY UPDATE:
- Actual vs. projected revenue
- Actual vs. projected costs
- Pricing still within benchmark range? (Yes/No + analysis)
- Material changes requiring rate adjustment
- Updated economic analysis (if needed)
- Conclusion: Pricing remains arm's length (or adjustment recommended)

Output: TP_Study_Update_2025.md
```

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read ALL COMPLETED phases, IN PROCESS/phase_9]

TASKS:
1. Compile Annual Compliance Report covering:
   - ESR compliance status (all quarters)
   - DEMPE substance maintenance
   - Governance activities (board meetings held)
   - Tax compliance (returns filed)
   - IP compliance (registrations maintained)
2. Create Exit Playbook documenting:
   - How to wind down structure if needed
   - Asset disposal options
   - Tax implications of exit
   - Timeline for orderly exit
3. Identify any risk remediation needed
4. Output: Annual_Compliance_Report_2025.md and Exit_Playbook.md

ANNUAL COMPLIANCE REPORT:
- ESR: Evidence collected all quarters (Yes/No for each requirement)
- DEMPE: All functions maintained in IOM (evidence summary)
- Governance: All board meetings held (dates, attendees)
- Tax: All returns filed (UK, IOM)
- IP: All registrations renewed (status for each)
- Risk Assessment: Any new risks identified
- Remediation Plan: Actions needed to address gaps

EXIT PLAYBOOK:
- Exit triggers (what events would cause exit)
- Exit options:
  1. IP sale to third party
  2. IP licensing cessation (client builds alternative)
  3. Structure wind-down (entity closure)
- Tax implications of each exit option
- Timeline for orderly exit (6-12 months typically)
- Stakeholder communications plan

Output: Annual_Compliance_Report_2025.md, Exit_Playbook.md, Risk_Remediation_Plan_2025.md
```

## Execution

1. **Verify Phase 8 active**: Check at least one quarterly period complete
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_9"`
3. **Spawn all 5 agents in SINGLE message**
4. **Report**:
```
✅ Phase 9 agents spawned (annual review activities)

AGENTS:
- portfolio-manager: IP portfolio optimization
- enhancement-tracker: IP enhancement documentation
- revaluation: Annual IP revaluation
- tp-update: TP study annual update
- governance-agent: Annual compliance report & exit planning

OUTPUTS: Documentation/IN PROCESS/phase_9/
- Annual_Portfolio_Review_2025.md
- IP_Enhancement_Tracker_2025.md
- Annual_IP_Revaluation_2025.md
- TP_Study_Update_2025.md
- Annual_Compliance_Report_2025.md
- Exit_Playbook.md
- Risk_Remediation_Plan_2025.md

IMPORTANT: Phase 9 is ANNUAL. Run once per year.

NEXT: Review annual reports, address any remediation items, then /ipcc complete phase 9
```

## HITL Gate Criteria

- ✅ Annual review complete for all areas
- ✅ Exit strategy defined and documented
- ✅ TP study updated with actual performance
- ✅ Compliance status confirmed (all requirements met)
- ✅ Risk assessment current
- ✅ Any identified issues have remediation plans

## Important Notes

**Phase 9 is ANNUAL.**

- Run once per year (typically aligned with IOM entity financial year-end)
- Comprehensive review of entire structure
- Forward-looking planning and risk management
- Exit readiness ensures clean wind-down if needed

---

**Execute now: Verify Phase 8 active, spawn Phase 9 agents for annual review.**
