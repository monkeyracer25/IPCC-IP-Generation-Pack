# IPCC Complete Phase - Finalize Phase with Governance Validation

Complete a phase by running governance checks and moving documents to COMPLETED directory.

## Purpose

This command performs HITL (Human-in-the-Loop) governance validation before finalizing a phase. It is the CRITICAL quality gate ensuring compliance before proceeding.

## Usage

`/ipcc complete phase {N}`

Where `{N}` is the phase number (0-9).

## What This Does

1. **Reads all documents** in `Documentation/IN PROCESS/phase_{N}/`
2. **Validates against governance checklist**:
   - ✅ DEMPE requirements (all in IOM)
   - ✅ Commercial purpose section present
   - ✅ Substance evidence documented
   - ✅ Named IOM personnel (no vague references)
   - ✅ Compliance frameworks addressed (GAAR, CFC, DPT, BEPS, ESR)
   - ✅ Evidence sufficiency
   - ✅ No "transfer" language (IPCC creates, not transfers)
3. **IF ANY FAIL**: Report deviations and BLOCK completion
4. **IF ALL PASS**:
   - Generate governance cover sheet for each document
   - Move documents from `IN PROCESS/phase_{N}/` to `COMPLETED/phase_{N}/`
   - Log to `.ipcc/control_register.csv`
   - Confirm phase complete

## Governance Checks

### Universal Checks (All Phases):

- ✅ **DEMPE in IOM**: All five functions (Development, Enhancement, Maintenance, Protection, Exploitation) assigned to specific IOM personnel
- ✅ **Named Personnel**: Every person mentioned has full name + IOM address (not "the team" or "staff")
- ✅ **Commercial Purpose**: Specific business benefits documented (not just "tax efficient")
- ✅ **No Transfer Language**: Always "IPCC creates" never "transfer from client"
- ✅ **Dates**: Specific dates (e.g., "15 March 2025") not ranges or vague terms
- ✅ **Amounts**: All monetary amounts in GBP with specific figures
- ✅ **Evidence**: Claims supported by cited evidence

### Phase-Specific Checks:

**Phase 0**: Workspace initialized, KYC/AML started, no regulatory warnings
**Phase 1**: Commercial purpose clear, IP opportunities identified, DEMPE preliminary mapped
**Phase 2**: Arm's-length pricing corridor established, valuation methodology sound
**Phase 3**: DEMPE allocated, pricing defensible, CFC/DPT/GAAR stress-tested
**Phase 4**: All legal docs execution-ready, board resolutions drafted
**Phase 5**: TP study complete, compliance defences documented
**Phase 6**: Client sign-off obtained
**Phase 7**: IP created, entities incorporated, billing commenced
**Phase 8**: Substance evidence collected, ESR compliance maintained
**Phase 9**: Annual review complete, exit strategy defined

## Execution Pattern

### Step 1: Read Phase Documents

```bash
# List all documents in IN PROCESS for this phase
ls -la "Documentation/IN PROCESS/phase_{N}/"
```

### Step 2: Validate Each Document

For EACH document in the phase directory:

1. Read full contents
2. Check for:
   - Commercial purpose section (if required)
   - Substance evidence section (if required)
   - Named IOM personnel with addresses
   - Specific dates and amounts
   - No "transfer" language
   - DEMPE evidence (if applicable)
   - Compliance framework references (if applicable)

### Step 3: Report Results

**IF PASSES**:
```
✅ Phase {N} governance checks passed

All documents validated:
- Document1.md: ✅ Passed
- Document2.md: ✅ Passed
- Document3.md: ✅ Passed

Generating governance cover sheets...
Moving documents to COMPLETED/phase_{N}/...
Logging to control register...

✅ Phase {N} complete. Ready for Phase {N+1}.
```

**IF FAILS**:
```
❌ BLOCKING: Phase {N} governance check failed

Deviations found:

Document: Business_Case_Memo.md
- ❌ Missing commercial purpose section
- ❌ Vague personnel reference: "the team" (should be specific names + IOM addresses)
- ❌ Transfer language found: "client transfers IP" (should be "IPCC creates IP")

Document: IP_Opportunity_Register.md
- ❌ No IOM personnel assigned to DEMPE functions
- ❌ Missing IOM addresses for personnel

STATUS: BLOCKED - Human governance review required

FIX:
1. Edit documents to address deviations above
2. Re-run: /ipcc complete phase {N}
```

### Step 4: Generate Cover Sheets (If Passing)

Use CLI tool for each document:

```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/governance.js" coversheet \
  --client-dir . \
  --doc "Documentation/IN PROCESS/phase_{N}/Document_Name.md" \
  --phase {N}
```

### Step 5: Move to COMPLETED

```bash
mkdir -p "Documentation/COMPLETED/phase_{N}"
mv "Documentation/IN PROCESS/phase_{N}"/* "Documentation/COMPLETED/phase_{N}/"
```

### Step 6: Log to Control Register

```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/governance.js" log \
  --client-dir . \
  --doc "Document_Name.md" \
  --phase {N} \
  --agent "agent-name" \
  --status "complete" \
  --decision "approved"
```

## Common Governance Failures

### Missing Commercial Purpose

❌ BAD: "Tax efficient structure"
✅ GOOD: "Protects £2M R&D investment, enables £5M financing round, creates licensing revenue stream estimated at £500K annually"

### Vague Personnel References

❌ BAD: "The team will develop the IP"
✅ GOOD: "Sarah Johnson (Software Engineer, IPCC Douglas IOM, 123 Main Street, Douglas IM1 2AB) will develop the IP"

### Transfer Language

❌ BAD: "Client transfers existing IP to IPCC"
✅ GOOD: "IPCC creates new IP assets in Isle of Man"

### Missing DEMPE Evidence

❌ BAD: "IP will be managed in IOM"
✅ GOOD:
- Development: John Smith (CTO, IPCC IOM, address) - £150K budget, Q1 2025
- Enhancement: Jane Doe (Senior Engineer, IPCC IOM, address) - ongoing
- Maintenance: IT Team Lead (name, IPCC IOM, address) - £50K annual
- Protection: Legal Counsel (name, IPCC IOM, address) - filing strategy
- Exploitation: Commercial Director (name, IPCC IOM, address) - licensing terms

## Override (Use with Extreme Caution)

If governance checks fail but you have approval to override:

```
/ipcc dangerously-force-complete phase {N}
```

**⚠️ WARNING**: This bypasses ALL validation. Only use if:
- Critical blocker (e.g., technical error, not content error)
- Governance reviewer explicitly approved override
- You will manually review and fix later

All overrides are logged to audit trail with reason required.

---

**Execute now: Validate all Phase {N} documents, run governance checks, and complete phase if passing.**
