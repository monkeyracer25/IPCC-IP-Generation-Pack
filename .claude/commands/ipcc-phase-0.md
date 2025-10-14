# Phase 0: Intake & Setup

Execute Phase 0 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Intake & Setup
**Duration**: 2-4 hours
**Goal**: Initialize client relationship and gather foundational information

## Agents to Spawn

Spawn these agents concurrently using Claude Code's Task tool in a SINGLE message:

1. **meeting-capture** - Capture client intake data and initial meetings
2. **evidence-normaliser** - Structure and normalize client-provided evidence
3. **governance-agent** - Validate compliance and governance requirements

## Context Required

Before spawning agents, read:

1. `.ipcc/client.json` - Get client name, slug, and metadata
2. `User Uploads/` directory - Check what client has provided
3. `config.yaml` - Confirm phase 0 agent assignments
4. `docs/reference/bible.md` - DEMPE principles for context

## Agent Instructions

### For meeting-capture agent:

```
You are the meeting-capture agent for Phase 0: Intake & Setup.

CLIENT: [Read from .ipcc/client.json]
WORKSPACE: [Current directory]

YOUR TASKS:
1. Read all files in User Uploads/ directory
2. Create Client Q Pack (Phase 0) with intake questions in Documentation/IN PROCESS/phase_0/
3. Document client's business model, industry, revenue sources
4. Identify initial IP opportunities
5. Prepare discovery agenda for Phase 1

REQUIREMENTS:
- Use client's actual name from .ipcc/client.json
- Be specific, no vague language
- Include preliminary commercial purpose assessment
- Output: Client_Q_Pack_Phase0.md

CRITICAL: All content must be in Documentation/IN PROCESS/phase_0/ directory
```

### For evidence-normaliser agent:

```
You are the evidence-normaliser agent for Phase 0: Intake & Setup.

CLIENT: [Read from .ipcc/client.json]
WORKSPACE: [Current directory]

YOUR TASKS:
1. Review client uploads in User Uploads/
2. Normalize evidence into structured format
3. Create evidence inventory
4. Identify gaps in provided information
5. Prepare evidence request list for client

REQUIREMENTS:
- Categorize evidence by type (financial, legal, technical, commercial)
- Note what's missing for later phases
- Output: Evidence_Inventory_Phase0.md

CRITICAL: All content must be in Documentation/IN PROCESS/phase_0/ directory
```

### For governance-agent agent:

```
You are the governance-agent for Phase 0: Intake & Setup.

CLIENT: [Read from .ipcc/client.json]
WORKSPACE: [Current directory]

YOUR TASKS:
1. Create KYC/AML intake form in Documentation/IN PROCESS/phase_0/
2. Validate client information completeness
3. Check for regulatory red flags
4. Prepare preliminary governance assessment
5. Output: KYC_AML_Form.md

REQUIREMENTS:
- Include all standard KYC/AML fields
- Flag any high-risk indicators
- Document consent and data processing agreements
- Ensure GDPR compliance from day one

CRITICAL: All content must be in Documentation/IN PROCESS/phase_0/ directory
```

## Execution Pattern

1. Create output directory if it doesn't exist:
   ```bash
   mkdir -p "Documentation/IN PROCESS/phase_0"
   ```

2. Spawn all three agents in a SINGLE message using Task tool (parallel execution)

3. Monitor agent progress and ensure all outputs created

4. Report to user:
   ```
   ✅ Phase 0 agents spawned successfully

   AGENTS RUNNING:
   - meeting-capture: Creating Client Q Pack
   - evidence-normaliser: Structuring evidence inventory
   - governance-agent: Preparing KYC/AML forms

   OUTPUTS LOCATION: Documentation/IN PROCESS/phase_0/

   Expected outputs:
   - Client_Q_Pack_Phase0.md
   - Evidence_Inventory_Phase0.md
   - KYC_AML_Form.md

   NEXT STEPS:
   1. Review all documents in Documentation/IN PROCESS/phase_0/
   2. Edit as needed to add client-specific details
   3. Run: /ipcc complete phase 0
   ```

## Quality Checklist

Before considering Phase 0 complete, ensure:

- ✅ Client name used correctly throughout (from .ipcc/client.json)
- ✅ No placeholder text like [CLIENT NAME] or [TBD]
- ✅ KYC/AML form has all required fields
- ✅ Evidence gaps clearly documented
- ✅ Discovery agenda prepared for Phase 1
- ✅ All files in correct directory (IN PROCESS/phase_0/)

## HITL Gate Criteria

Phase 0 is ready for completion when:

- ✅ Workspace initialized and validated
- ✅ KYC/AML process started (forms created)
- ✅ No immediate regulatory warnings flagged
- ✅ Client business model documented
- ✅ Phase 1 discovery agenda prepared

## Non-Negotiables

- MUST create directory structure if missing
- MUST read client.json before spawning agents
- MUST spawn all agents in parallel (single message)
- MUST output to IN PROCESS/phase_0/ directory
- MUST NOT auto-complete phase (human review required)

---

**Execute now: Spawn all Phase 0 agents and create draft documents.**
