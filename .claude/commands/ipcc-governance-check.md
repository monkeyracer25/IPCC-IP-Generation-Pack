# IPCC Governance Check - Dry-Run Validation

Run governance validation WITHOUT finalizing phase. Use this to identify issues before attempting `/ipcc complete`.

## Purpose

This command performs the same governance checks as `/ipcc complete phase {N}` but WITHOUT:
- Moving files to COMPLETED
- Generating cover sheets
- Logging to control register

**Use this to catch governance issues EARLY before attempting phase completion.**

## Usage

`/ipcc governance-check`

Automatically detects current phase from `IN PROCESS/` directory.

OR

`/ipcc governance-check phase {N}`

Explicitly check specific phase.

## What This Does

1. Identifies phase to check (current IN PROCESS or specified)
2. Reads all documents in `Documentation/IN PROCESS/phase_{N}/`
3. Validates against governance checklist (same as `/ipcc complete`)
4. Reports compliance status and deviations
5. **DOES NOT modify any files or logs**

## Governance Validation Rules

### Universal Checks (All Phases):

✅ **DEMPE in IOM**: All five functions assigned to specific IOM personnel
✅ **Named Personnel**: Full name + IOM address (not vague "team" or "staff")
✅ **Commercial Purpose**: Specific business benefits (not generic tax savings)
✅ **No Transfer Language**: "IPCC creates" never "transfer from client"
✅ **Specific Dates**: e.g., "15 March 2025" not "recently" or "Q1 2025"
✅ **Quantified Amounts**: GBP amounts with specific figures, not ranges
✅ **Evidence Citations**: All claims supported by cited sources

### Phase-Specific Checks:

**Phase 0**:
- Workspace structure complete
- KYC/AML forms present
- No regulatory warnings flagged

**Phase 1**:
- Commercial purpose section present and substantive
- IP assets specifically identified (not generic "software")
- DEMPE preliminary allocation with named IOM personnel
- Competitor analysis with named competitors
- Business case includes quantified benefits

**Phase 2**:
- Benchmarking data with cited sources
- Arm's-length pricing corridor established
- Valuation methodology documented
- ESR nexus plan with substance requirements

**Phase 3**:
- DEMPE allocation complete and specific
- All personnel named with IOM addresses
- Pricing within benchmark corridor
- Financial model with substance costs shown
- CFC/DPT/GAAR stress test results documented

**Phase 4**:
- All legal agreements present
- Board resolutions with IOM meeting details
- License agreement (not sale/transfer)
- Chain of title showing IPCC as originator
- IOM governing law in all agreements

**Phase 5**:
- Transfer pricing study complete (min 3000 words)
- WHT analysis with treaty provisions
- Tax risk assessment for GAAR/CFC/DPT/BEPS
- All defences evidence-based

**Phase 6**:
- Client approval package complete
- Implementation Gantt chart present
- Sign-off forms prepared

**Phase 7**:
- IP creation evidence for all assets
- Filing records with application numbers
- IOM entity incorporated
- Contracts executed
- First billing commenced

**Phase 8**:
- ESR evidence for current period
- Board minutes with IOM meeting
- Substance evidence (employees, premises, expenditure, directed-managed)
- Audit trail updated

**Phase 9**:
- Annual review complete
- TP study updated
- Exit playbook present
- Compliance report comprehensive

## Execution

### Step 1: Identify Phase

```bash
# Find current IN PROCESS phase
ls -d "Documentation/IN PROCESS/phase_"* 2>/dev/null | sort | tail -1
```

### Step 2: Read All Phase Documents

```bash
# List documents
ls "Documentation/IN PROCESS/phase_{N}/"
```

### Step 3: Validate Each Document

For EACH document, check against rules above.

### Step 4: Report Results

**IF ALL PASS**:
```
✅ Governance Check - Phase {N}

All documents validated successfully:

✅ Business_Case_Memo.md
   - Commercial purpose: Present and substantive
   - IOM personnel: Named with addresses
   - No transfer language
   - Evidence citations: Present

✅ IP_Opportunity_Register.md
   - IP assets: Specifically identified
   - DEMPE allocation: Complete with names
   - IOM addresses: All present

✅ IP_Clearance_Report.md
   - Clearance searches: Documented
   - Results: Specific

✅ Risk_Screen_Phase1.md
   - Compliance frameworks: Addressed
   - Risk assessment: Complete

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Phase {N} ready for completion

Run: /ipcc complete phase {N}
```

**IF ANY FAIL**:
```
❌ Governance Check - Phase {N} FAILED

Deviations identified:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Document: Business_Case_Memo.md

❌ CRITICAL: Missing commercial purpose section
   Location: Expected after business model description
   Fix: Add section documenting specific business benefits (not tax savings)
   Example: "Protects £2M R&D, enables £5M financing, creates licensing revenue"

❌ CRITICAL: Vague personnel reference
   Found: "the development team will create the IP"
   Fix: "Sarah Johnson (CTO, IPCC Douglas IOM, 123 Main St, Douglas IM1 2AB) will create the IP"

❌ CRITICAL: Transfer language detected
   Found: "client transfers existing IP to IPCC"
   Fix: "IPCC creates new IP in Isle of Man"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Document: IP_Opportunity_Register.md

❌ WARNING: DEMPE allocation incomplete
   IP Asset: "Acme Pro Software"
   Missing: IOM personnel assignments for Protection and Exploitation
   Fix: Assign named IOM personnel with addresses to all DEMPE functions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY: 4 issues found (3 critical, 1 warning)

NEXT STEPS:
1. Fix all critical issues in documents
2. Re-run: /ipcc governance-check
3. Once passing, run: /ipcc complete phase {N}
```

## Severity Levels

- **CRITICAL**: MUST fix before phase completion (will block `/ipcc complete`)
- **WARNING**: Should fix (best practice) but won't block completion
- **INFO**: Recommendation (optional improvement)

## Common Fixes

### Missing Commercial Purpose

**Add section like**:
```markdown
## Commercial Purpose

This IP structure delivers specific business benefits:

1. **IP Protection Value**: £2M invested in R&D requires formal IP protection to secure competitive advantage and prevent competitor replication.

2. **Financing Enablement**: Formal IP ownership enables £5M Series B funding round, as investors require clear IP ownership and protection.

3. **Licensing Revenue**: Creates new £500K annual licensing revenue stream from international expansion markets.

4. **Exit Value Enhancement**: Formal IP registration increases exit valuation by estimated 30-40% (£15-20M incremental value).

These benefits justify structure costs and demonstrate proportionality beyond tax savings.
```

### Vague Personnel References

**Find and replace**:
- ❌ "the team" → ✅ "Sarah Johnson (CTO) and James Smith (Senior Engineer), both at IPCC Douglas IOM, 123 Main Street, Douglas IM1 2AB"
- ❌ "staff will manage" → ✅ "Jane Doe (Commercial Director, IPCC IOM, address) will manage"
- ❌ "developers create" → ✅ "Development team led by John Smith (Lead Developer, IPCC IOM, address) creates"

### Transfer Language

**Find and replace**:
- ❌ "client transfers IP" → ✅ "IPCC creates new IP"
- ❌ "IP acquired from client" → ✅ "IP developed by IPCC in Isle of Man"
- ❌ "migration of IP" → ✅ "creation of IP by IPCC"

## Benefits of Dry-Run Check

1. **Catch issues early** - Fix before attempting completion
2. **Iterative improvement** - Run multiple times while editing
3. **No side effects** - Doesn't move files or log changes
4. **Educational** - Learn governance requirements
5. **Saves time** - Avoid blocked completion attempts

---

**Execute now: Identify current phase, validate all documents, report governance compliance status.**
