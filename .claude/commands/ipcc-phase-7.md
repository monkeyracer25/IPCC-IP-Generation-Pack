# Phase 7: Implementation & Go-Live

Execute Phase 7 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Implementation & Go-Live
**Duration**: 20-30 hours
**Goal**: Execute structure - create IP, incorporate entities, file registrations, commence operations

## Prerequisites

**CRITICAL**: Verify Phase 6 complete:
- Check `Documentation/COMPLETED/phase_6/` exists with signed client approval
- If not, BLOCK: `/ipcc complete phase 6` and obtain client sign-off first

## Agents to Spawn (Parallel Execution)

1. **brand-studio** - Brand identity creation
2. **software-creation** - Software IP creation
3. **content-studio** - Content creation
4. **data-ip** - Data IP structuring
5. **patentability** - Patent search and filing strategy
6. **creation-dossier** - IP creation evidence compilation
7. **filing-agent** - IP registration and filing
8. **recordal-docketing** - IP recordal and docketing
9. **launch-orchestrator** - Go-live coordination
10. **governance-agent** - Implementation governance

## Agent Instructions

### brand-studio agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Create brand identities identified in Phase 1 IP Register
2. Design logos, color schemes, brand guidelines
3. Document creation process with IOM personnel, dates, budgets
4. Output: Brand_Creation_Dossier.md in Documentation/IN PROCESS/phase_7/

REQUIREMENTS:
- Each brand asset listed from Phase 1
- Creation date, IOM creators (names + IOM addresses)
- Design rationale and commercial purpose
- Brand guidelines document
- Evidence: Design files, approval records, budgets

Output: Brand_Creation_Dossier.md
```

### software-creation agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Document software IP creation (code, algorithms, databases)
2. Record IOM development team, dates, budgets
3. Software architecture and documentation
4. Output: Software_Creation_Dossier.md in Documentation/IN PROCESS/phase_7/

REQUIREMENTS:
- Each software asset from Phase 1
- Development dates, IOM developers (names + addresses)
- Code repository information
- Architecture documentation
- Development budget evidence

Output: Software_Creation_Dossier.md
```

### content-studio agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Create content IP (marketing materials, manuals, documentation)
2. Document creation with IOM personnel
3. Output: Content_Creation_Dossier.md in Documentation/IN PROCESS/phase_7/

Output: Content_Creation_Dossier.md
```

### data-ip agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Structure data IP assets (databases, datasets, algorithms)
2. Document creation and compilation process
3. Output: Data_IP_Dossier.md in Documentation/IN PROCESS/phase_7/

Output: Data_IP_Dossier.md
```

### patentability agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Conduct patent searches for patentable inventions
2. Assess patentability of identified innovations
3. Prepare filing strategy
4. Output: Patent_Filing_Strategy.md in Documentation/IN PROCESS/phase_7/

Output: Patent_Filing_Strategy.md
```

### creation-dossier agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_7 IN PROCESS outputs]

TASKS:
1. Compile comprehensive IP Creation Evidence Dossier
2. Collect all creation records, budgets, personnel assignments
3. Output: IP_Creation_Evidence_Dossier.md in Documentation/IN PROCESS/phase_7/

Output: IP_Creation_Evidence_Dossier.md
```

### filing-agent agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6, IN PROCESS/phase_7 creation dossiers]

TASKS:
1. File trademark applications for brands
2. File copyright registrations for software and content
3. File patent applications (if applicable)
4. Document all filing details (dates, offices, application numbers)
5. Output: IP_Filing_Records.md in Documentation/IN PROCESS/phase_7/

FILING RECORDS:
- Asset name
- Filing date
- IP office (UKIPO, EUIPO, IPONZ, USPTO, etc.)
- Application number
- Status

Output: IP_Filing_Records.md
```

### recordal-docketing agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read IN PROCESS/phase_7/IP_Filing_Records.md]

TASKS:
1. Create IP docketing system with renewal dates
2. Set up reminder system for renewals and deadlines
3. Output: IP_Docketing_Schedule.md in Documentation/IN PROCESS/phase_7/

Output: IP_Docketing_Schedule.md
```

### launch-orchestrator agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_6]

TASKS:
1. Coordinate go-live activities:
   - IPCC IOM entity incorporation (if needed)
   - IOM bank account opening
   - IOM office lease execution
   - IOM personnel hiring/assignment
   - Contracts execution (license agreements from Phase 4)
   - First invoice issuance
2. Output: Go_Live_Checklist.md in Documentation/IN PROCESS/phase_7/

GO-LIVE CHECKLIST:
- [ ] IPCC IOM entity incorporated (company number, date)
- [ ] IOM bank account opened (bank, account details)
- [ ] IOM office premises secured (address, lease term)
- [ ] IOM personnel hired/assigned (names, roles, addresses)
- [ ] IP License Agreement executed (signed, dated)
- [ ] Services Agreement executed (signed, dated)
- [ ] First royalty invoice issued (invoice number, date, amount)
- [ ] Payment received confirmation

Output: Go_Live_Checklist.md
```

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read ALL COMPLETED phases, IN PROCESS/phase_7]

TASKS:
1. Validate implementation governance
2. Confirm all entities incorporated
3. Confirm IP created and filed
4. Confirm contracts executed
5. Confirm billing commenced
6. Output: Implementation_Validation.md in Documentation/IN PROCESS/phase_7/

Output: Implementation_Validation.md
```

## Execution

1. **Verify Phase 6 and client approval**: Check signed approval forms
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_7"`
3. **Spawn ALL 10 agents in SINGLE message** (massive parallel execution)
4. **Report**:
```
✅ Phase 7 agents spawned (10 agents - largest phase)

AGENTS:
- brand-studio, software-creation, content-studio, data-ip: IP creation
- patentability: Patent filing strategy
- creation-dossier: Evidence compilation
- filing-agent: IP registrations
- recordal-docketing: IP docketing system
- launch-orchestrator: Go-live coordination
- governance-agent: Implementation validation

OUTPUTS: Documentation/IN PROCESS/phase_7/ (10 documents)

NEXT: Execute implementation tasks, then /ipcc complete phase 7
```

## HITL Gate Criteria

- ✅ All IOM entities incorporated
- ✅ IP created with evidence dossiers
- ✅ IP filed/registered with application numbers
- ✅ IOM staff hired/assigned
- ✅ Contracts executed and signed
- ✅ First billing commenced (invoice issued)
- ✅ IOM bank account opened
- ✅ IOM office premises secured

---

**Execute now: Verify Phase 6 complete with client approval, spawn all Phase 7 agents.**
