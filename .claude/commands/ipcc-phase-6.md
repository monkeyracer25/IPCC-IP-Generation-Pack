# Phase 6: Client Approval & Sign-Off

Execute Phase 6 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Client Approval & Sign-Off
**Duration**: 4-8 hours
**Goal**: Obtain client approval for all documentation and proceed to implementation

## Prerequisites

**CRITICAL**: Verify Phase 5 complete:
- Check `Documentation/COMPLETED/phase_5/` exists
- If not, BLOCK: `/ipcc complete phase 5`

## Agents to Spawn

1. **governance-agent** - Client approval package and sign-off coordination

## Agent Instructions

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read ALL COMPLETED phases 0-5]

TASKS:
1. Compile complete document package for client review including:
   - All completed documents from phases 0-5
   - Executive summary of structure and benefits
   - Implementation timeline (Gantt chart)
   - Budget and cost breakdown
   - Sign-off forms and approvals
2. Create Client Approval Package in Documentation/IN PROCESS/phase_6/
3. Create Implementation Gantt chart showing Phase 7-9 timeline
4. Output: Client_Approval_Package.md and Implementation_Gantt.md

CLIENT APPROVAL PACKAGE MUST INCLUDE:
- Executive Summary (1-2 pages)
  - Structure overview
  - Commercial benefits (specific, quantified)
  - Timeline to go-live
  - Budget and fees
- Document Index (list of all phase 0-5 documents)
- Implementation Plan (Phase 7-9 overview)
- Sign-off Form (client approval signature page)

IMPLEMENTATION GANTT:
- Phase 7: IP creation and filing (timeline, milestones)
- Phase 8: Governance and ESR setup (ongoing activities)
- Phase 9: Annual review cycle (quarterly/annual tasks)
- Key milestones with target dates
- Dependencies between tasks
- Resource requirements

Output: Client_Approval_Package.md, Implementation_Gantt.md, Sign_Off_Form.md
```

## Execution

1. **Verify Phase 5**: `ls -la "Documentation/COMPLETED/phase_5/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_6"`
3. **Spawn governance-agent** (single agent for this phase)
4. **Report**:
```
✅ Phase 6 agent spawned

AGENT:
- governance-agent: Client approval package compilation

OUTPUTS: Documentation/IN PROCESS/phase_6/
- Client_Approval_Package.md
- Implementation_Gantt.md
- Sign_Off_Form.md

NEXT STEPS:
1. Review approval package
2. Present to client
3. Collect client feedback and revisions
4. Obtain signed approvals
5. Run /ipcc complete phase 6 once client approves
```

## HITL Gate Criteria

- ✅ Client sign-off obtained (signed forms)
- ✅ All parties agree to proceed with implementation
- ✅ Implementation timeline agreed
- ✅ Budget and fees approved
- ✅ Any client feedback incorporated into final documents
- ✅ Approval logged to control register

## Important Notes

**This is a client-facing milestone.** Phase 6 completion requires:

1. Human presentation of package to client
2. Client review period (typically 1-2 weeks)
3. Client questions and clarifications addressed
4. Formal written approval obtained
5. Signed approval forms collected

**DO NOT auto-complete this phase.** Client approval is required before implementation (Phase 7).

---

**Execute now: Verify Phase 5 complete, spawn Phase 6 agent to create approval package.**
