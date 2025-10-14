# IPCC Status - Show Project Progress

Display current project status, phase completion, and next actions.

## Purpose

This command provides a comprehensive overview of the current client project status, showing which phases are complete, in progress, or pending.

## Usage

`/ipcc status`

## What This Does

1. Reads `.ipcc/client.json` for client metadata
2. Checks `Documentation/COMPLETED/` for completed phases
3. Checks `Documentation/IN PROCESS/` for active phases
4. Reads `.ipcc/control_register.csv` for completion dates
5. Reports progress and recommends next action

## Execution

### Step 1: Read Client Info

```bash
cat .ipcc/client.json
```

Extract:
- Client slug
- Client full name
- Workspace directory
- Creation date

### Step 2: Check Completed Phases

```bash
ls -d Documentation/COMPLETED/phase_* 2>/dev/null | sort
```

For each phase directory found:
- Phase number
- Documents count
- Completion date (from control register)

### Step 3: Check In-Progress Phases

```bash
ls -d "Documentation/IN PROCESS/phase_*" 2>/dev/null | sort
```

For each phase directory found:
- Phase number
- Documents count
- Status: In Progress

### Step 4: Check Pending Phases

Phases 0-9 that have neither COMPLETED nor IN PROCESS directories.

## Output Format

```
📊 IPCC BMAD Pack - Project Status

CLIENT: Acme Corporation Ltd (acme-co)
WORKSPACE: /Users/yourname/IPCC-Clients/acme-co
INITIALIZED: 2025-01-15

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHASES:

Phase 0: Intake & Setup
  Status: ✅ Completed (2025-01-15)
  Documents: 3 completed
  Location: Documentation/COMPLETED/phase_0/

Phase 1: Discovery & Business Case
  Status: ✅ Completed (2025-01-20)
  Documents: 4 completed
  Location: Documentation/COMPLETED/phase_1/

Phase 2: Research & Valuation Foundations
  Status: 🚧 In Progress
  Documents: 2/3 documents in progress
  Location: Documentation/IN PROCESS/phase_2/

Phase 3: Structure Design & Financial Model
  Status: ⏳ Pending
  Prerequisites: Complete Phase 2

Phase 4: Legal Documentation Drafting
  Status: ⏳ Pending
  Prerequisites: Complete Phase 3

Phase 5: Compliance Validation & TP Study
  Status: ⏳ Pending
  Prerequisites: Complete Phase 4

Phase 6: Client Approval & Sign-Off
  Status: ⏳ Pending
  Prerequisites: Complete Phase 5

Phase 7: Implementation & Go-Live
  Status: ⏳ Pending
  Prerequisites: Complete Phase 6

Phase 8: Governance, ESR & Audit Trail
  Status: ⏳ Pending
  Prerequisites: Complete Phase 7

Phase 9: Review, Stress-Test & Exit Readiness
  Status: ⏳ Pending
  Prerequisites: Phase 8 active (at least one quarter)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROGRESS: 2/10 phases complete (20%)

CURRENT PHASE: Phase 2 (In Progress)

NEXT ACTIONS:
1. Review documents in Documentation/IN PROCESS/phase_2/
2. Complete remaining Phase 2 agent outputs
3. Run: /ipcc complete phase 2

Once Phase 2 complete, proceed to Phase 3:
4. Run: /ipcc phase 3

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RECENT ACTIVITY (from control register):
- 2025-01-20: Phase 1 completed - Business Case Memo approved
- 2025-01-20: Phase 1 completed - IP Opportunity Register approved
- 2025-01-20: Phase 1 completed - IP Clearance Report approved
- 2025-01-20: Phase 1 completed - Risk Screen approved
- 2025-01-22: Phase 2 started - Benchmark Report in progress

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Status Indicators

- ✅ **Completed**: Phase finished, all documents in COMPLETED directory
- 🚧 **In Progress**: Phase started, documents in IN PROCESS directory
- ⏳ **Pending**: Phase not yet started, awaiting prior phase completion
- ❌ **Blocked**: Phase has governance issues preventing completion

## Edge Cases

### No Phases Started

```
📊 IPCC BMAD Pack - Project Status

CLIENT: New Client Ltd (new-client)
WORKSPACE: /path/to/new-client
INITIALIZED: 2025-01-25

All phases pending. Ready to start Phase 0.

NEXT ACTION: Run /ipcc phase 0 to begin intake
```

### All Phases Complete

```
📊 IPCC BMAD Pack - Project Status

CLIENT: Completed Client Ltd (completed-client)

PROGRESS: 10/10 phases complete (100%)

✅ All phases complete!

Phase 8 is ONGOING - run quarterly
Phase 9 is ANNUAL - run once per year

NEXT ACTIONS:
- Maintain quarterly Phase 8 governance
- Conduct annual Phase 9 review
```

### Phase 8 Ongoing (Multiple Quarters)

```
Phase 8: Governance, ESR & Audit Trail
  Status: 🔄 Ongoing (Active)
  Quarters completed: Q1 2025, Q2 2025
  Next quarter: Q3 2025 (target: July 2025)
  Location: Documentation/COMPLETED/phase_8/Q1_2025/, Q2_2025/

REMINDER: Phase 8 is quarterly. Next run: /ipcc phase 8 in Q3 2025
```

## Troubleshooting

### "Cannot find .ipcc/client.json"

You're not in a client workspace directory.

**Solution**:
1. Navigate to client directory: `cd /path/to/client`
2. Or run `/ipcc init` to create new workspace

### "No phases found"

Workspace initialized but no phases started.

**Solution**: Run `/ipcc phase 0` to start Phase 0

---

**Execute now: Check client workspace status and report progress.**
