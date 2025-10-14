# Phase 4: Legal Documentation Drafting

Execute Phase 4 of the IPCC BMAD Pack workflow.

## Phase Overview

**Name**: Legal Documentation Drafting
**Duration**: 15-20 hours
**Goal**: Create execution-ready legal agreements and governance documentation

## Prerequisites

**CRITICAL**: Verify Phase 3 complete:
- Check `Documentation/COMPLETED/phase_3/` exists
- If not, BLOCK: `/ipcc complete phase 3`

## Agents to Spawn (Parallel Execution)

1. **contract-drafting** - Services agreements and NDAs
2. **licence-drafting** - IP license agreements
3. **chain-of-title** - Chain of title documentation
4. **dpa-idta** - Data processing agreements (GDPR/UK GDPR)
5. **governance-agent** - Board resolutions and governance pack

## Agent Instructions

### contract-drafting agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_3]

TASKS:
1. Draft Services Agreement (IPCC provides IP development services to itself)
2. Draft NDA (if needed for client interactions)
3. Include IOM governing law and jurisdiction
4. Output: Services_Agreement.md in Documentation/IN PROCESS/phase_4/

REQUIREMENTS:
- Parties: IPCC IOM entity (named) and specific counterparty
- Scope of services: IP development, enhancement, maintenance
- Fees: Based on financial model from Phase 3
- Term: Specified dates
- IOM governing law
- All named parties with IOM addresses

Output: Services_Agreement.md
```

### licence-drafting agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_3]

TASKS:
1. Draft IP License Agreement (IPCC IOM entity licenses IP to client UK entity)
2. Include all IP assets identified in Phase 1
3. Royalty terms from Phase 3 pricing
4. Restrictions, territory, exclusivity per commercial agreement
5. Output: IP_License_Agreement.md in Documentation/IN PROCESS/phase_4/

LICENSE AGREEMENT MUST INCLUDE:
- Licensor: IPCC IOM entity (named, IOM address)
- Licensee: Client UK entity (named, UK address)
- Licensed IP: Each asset listed specifically (from Phase 1 register)
- Royalty rate: % of net sales (from Phase 3)
- Payment terms: Quarterly/monthly, currency, bank details
- Territory: Worldwide or specified
- Term: Perpetual or specified term
- Governing law: IOM law
- Audit rights: IPCC can audit licensee's sales records

NO "TRANSFER" LANGUAGE: License only, not sale or transfer

Output: IP_License_Agreement.md
```

### chain-of-title agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_3]

TASKS:
1. Document chain of title for each IP asset
2. Show IPCC as originator (creation documentation)
3. Document creation process, dates, IOM creators
4. Output: Chain_of_Title.md in Documentation/IN PROCESS/phase_4/

CHAIN OF TITLE MUST SHOW:
- IP asset name
- Creation date (specific date)
- Creator(s): IOM personnel (names, IOM addresses)
- Creation process: Where and how IP was developed
- First use/publication date
- Evidence: Development records, budgets, meeting minutes
- Ownership: IPCC IOM entity owns from creation (not acquired/transferred)

Output: Chain_of_Title.md
```

### dpa-idta agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_3]

TASKS:
1. Draft Data Processing Agreement (DPA) if personal data involved
2. Use IDTA (International Data Transfer Agreement) if UK-IOM data flows
3. Address GDPR/UK GDPR compliance
4. Output: DPA_IDTA.md in Documentation/IN PROCESS/phase_4/

DPA REQUIREMENTS:
- Data controller: Client UK entity
- Data processor: IPCC IOM entity (if applicable)
- Processing purpose: IP licensing administration
- Data categories: Customer data, usage data, etc.
- Security measures: Encryption, access controls
- Data subject rights: Access, erasure, portability
- International transfers: IOM adequacy or safeguards

Output: DPA_IDTA.md
```

### governance-agent:
```
CLIENT: [.ipcc/client.json]
CONTEXT: [Read COMPLETED/phase_0 through phase_3]

TASKS:
1. Draft Board Resolutions for IPCC IOM entity approving:
   - IP creation decisions
   - Licensing strategy
   - Pricing approval
   - Service agreements
2. Create Governance Pack with meeting templates, approval forms
3. Output: Board_Resolutions.md and Governance_Pack.md in Documentation/IN PROCESS/phase_4/

BOARD RESOLUTIONS MUST INCLUDE:
- Resolution date (specific date, IOM board meeting)
- Directors present (names, IOM addresses)
- Decisions approved (IP creation, licensing terms, pricing)
- Commercial rationale documented
- Signatures

Output: Board_Resolutions.md, Governance_Pack.md
```

## Execution

1. **Verify Phase 3**: `ls -la "Documentation/COMPLETED/phase_3/"`
2. **Create directory**: `mkdir -p "Documentation/IN PROCESS/phase_4"`
3. **Spawn all 5 agents in SINGLE message**
4. **Report**:
```
✅ Phase 4 agents spawned

AGENTS:
- contract-drafting: Services agreements
- licence-drafting: IP license agreements
- chain-of-title: IP ownership documentation
- dpa-idta: Data processing agreements
- governance-agent: Board resolutions & governance pack

OUTPUTS: Documentation/IN PROCESS/phase_4/
- Services_Agreement.md
- IP_License_Agreement.md
- Chain_of_Title.md
- DPA_IDTA.md
- Board_Resolutions.md
- Governance_Pack.md

NEXT: Review all legal docs, then /ipcc complete phase 4
```

## HITL Gate Criteria

- ✅ All legal documents execution-ready
- ✅ Board resolutions drafted with IOM meeting details
- ✅ IP register updated with chain of title
- ✅ License terms match Phase 3 pricing
- ✅ All parties named with full addresses
- ✅ IOM governing law in all agreements
- ✅ NO transfer language (license only)

---

**Execute now: Verify Phase 3 complete, spawn Phase 4 agents.**
