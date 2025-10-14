# Phase 1: Discovery & Business Case

Execute Phase 1 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Discovery & Business Case
**Duration**: 6-10 hours
**Goal**: Identify IP opportunities and build compelling business justification

## Prerequisites

**CRITICAL**: Verify Phase 0 is complete before proceeding:
- Check `Documentation/COMPLETED/phase_0/` exists and contains completed Phase 0 documents
- If Phase 0 not complete, BLOCK and instruct user to run `/ipcc complete phase 0` first

## Agents to Spawn

Spawn these agents concurrently using Claude Code's Task tool in a SINGLE message:

1. **industry-competitor** - Competitive analysis and industry research
2. **ip-opportunity-clearance** - IP opportunity identification and clearance
3. **uniqueness-validator** - Validate IP distinctiveness
4. **governance-agent** - Governance and compliance validation

## Context Required

Before spawning agents, read:

1. `.ipcc/client.json` - Client metadata
2. `Documentation/COMPLETED/phase_0/` - All Phase 0 outputs for context
3. `config.yaml` - Phase 1 agent assignments
4. `docs/reference/bible.md` - DEMPE principles

## Agent Instructions

### For industry-competitor agent:

```
You are the industry-competitor agent for Phase 1: Discovery & Business Case.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read all files from Documentation/COMPLETED/phase_0/]

YOUR TASKS:
1. Conduct industry and competitive analysis
2. Identify market trends relevant to client's IP
3. Document competitive positioning
4. Assess market size and opportunity
5. Create Business Case Memo in Documentation/IN PROCESS/phase_1/

REQUIREMENTS:
- Reference specific competitors by name
- Include market size data with sources
- Document client's unique value proposition
- Link to client's actual business model (from Phase 0)
- Include commercial purpose section (NOT just tax savings)
- Output: Business_Case_Memo.md

COMMERCIAL PURPOSE GUIDANCE:
✅ GOOD: "Protects £2M R&D investment, enables £5M financing, creates licensing revenue stream"
❌ BAD: "Tax efficient structure"

CRITICAL: All content must be in Documentation/IN PROCESS/phase_1/ directory
```

### For ip-opportunity-clearance agent:

```
You are the ip-opportunity-clearance agent for Phase 1: Discovery & Business Case.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read all files from Documentation/COMPLETED/phase_0/]

YOUR TASKS:
1. Identify ALL protectable IP assets (brands, software, content, data, patents)
2. Conduct preliminary clearance searches
3. Assess registrability and strength
4. Create IP Opportunity Register
5. Prioritize IP assets by strategic value

REQUIREMENTS:
- List SPECIFIC IP assets (e.g., "Acme Pro software platform" not "the software")
- Include preliminary clearance status for each asset
- Assign IOM personnel to each IP asset (name + IOM address)
- Document creation pathway for each asset (how IPCC will create it)
- Output: IP_Opportunity_Register.md

DEMPE ALLOCATION:
Every IP asset must have:
- Development: [IOM personnel name, IOM address]
- Enhancement: [IOM personnel name, IOM address]
- Maintenance: [IOM personnel name, IOM address]
- Protection: [IOM personnel name, IOM address]
- Exploitation: [IOM personnel name, IOM address]

CRITICAL: All content must be in Documentation/IN PROCESS/phase_1/ directory
```

### For uniqueness-validator agent:

```
You are the uniqueness-validator agent for Phase 1: Discovery & Business Case.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read all files from Documentation/COMPLETED/phase_0/]

YOUR TASKS:
1. Validate IP distinctiveness and uniqueness
2. Conduct conflict searches (trademark, domain, company name)
3. Assess freedom to operate
4. Flag potential conflicts or issues
5. Create Clearance Report

REQUIREMENTS:
- Search each identified IP asset
- Document search methodology and results
- Flag any conflicts or red flags
- Provide clearance recommendations
- Output: IP_Clearance_Report.md

CRITICAL: All content must be in Documentation/IN PROCESS/phase_1/ directory
```

### For governance-agent agent:

```
You are the governance-agent for Phase 1: Discovery & Business Case.

CLIENT: [Read from .ipcc/client.json]
PRIOR CONTEXT: [Read all files from Documentation/COMPLETED/phase_0/]

YOUR TASKS:
1. Create Risk Screen for compliance frameworks (GAAR, CFC, DPT, BEPS, ESR)
2. Validate commercial purpose is documented
3. Check DEMPE allocation is preliminary mapped
4. Flag any governance concerns
5. Output: Risk_Screen_Phase1.md

GOVERNANCE CHECKS:
- ✅ Commercial purpose clearly stated (not just tax)
- ✅ IOM personnel named for DEMPE functions
- ✅ Business model documented
- ✅ IP opportunities identified and specific
- ✅ No "transfer" language (IPCC creates, client licenses)

CRITICAL: All content must be in Documentation/IN PROCESS/phase_1/ directory
```

## Execution Pattern

1. **VERIFY Phase 0 complete**:
   ```bash
   ls -la "Documentation/COMPLETED/phase_0/"
   ```
   If empty or doesn't exist → BLOCK

2. Create output directory:
   ```bash
   mkdir -p "Documentation/IN PROCESS/phase_1"
   ```

3. Spawn all four agents in a SINGLE message using Task tool (parallel execution)

4. Report to user:
   ```
   ✅ Phase 1 agents spawned successfully

   AGENTS RUNNING:
   - industry-competitor: Business case and competitive analysis
   - ip-opportunity-clearance: IP identification and clearance
   - uniqueness-validator: Distinctiveness validation
   - governance-agent: Compliance risk screening

   OUTPUTS LOCATION: Documentation/IN PROCESS/phase_1/

   Expected outputs:
   - Business_Case_Memo.md
   - IP_Opportunity_Register.md
   - IP_Clearance_Report.md
   - Risk_Screen_Phase1.md

   NEXT STEPS:
   1. Review all documents in Documentation/IN PROCESS/phase_1/
   2. Conduct discovery call with client to validate findings
   3. Edit documents with client-specific insights
   4. Run: /ipcc complete phase 1
   ```

## Quality Checklist

Before considering Phase 1 complete, ensure:

- ✅ Commercial purpose clearly articulated (specific business benefits)
- ✅ All IP assets specifically named (no "the software" or "the brand")
- ✅ IOM personnel assigned to DEMPE functions (names + IOM addresses)
- ✅ Competitive analysis includes named competitors
- ✅ Market data includes sources
- ✅ No placeholder text like [TBD] or [CLIENT NAME]
- ✅ All files in correct directory (IN PROCESS/phase_1/)

## HITL Gate Criteria

Phase 1 is ready for completion when:

- ✅ Commercial purpose is clear and documented
- ✅ IP opportunities identified and prioritized
- ✅ DEMPE preliminary mapping complete
- ✅ Clearance searches conducted
- ✅ Business case compelling and evidence-based
- ✅ No critical governance red flags

## Non-Negotiables

- MUST verify Phase 0 complete before starting
- MUST read Phase 0 outputs for context
- MUST spawn all agents in parallel (single message)
- MUST include commercial purpose section in Business Case Memo
- MUST assign named IOM personnel to DEMPE functions
- MUST NOT use "transfer" language (IPCC creates IP, not transfer from client)
- MUST NOT auto-complete phase (human review required)

---

**Execute now: Verify Phase 0 complete, then spawn all Phase 1 agents and create draft documents.**
