# IPCC BMAD Pack - Complete User Guide

This guide covers the complete workflow from client intake to final delivery.

## Prerequisites

Before you begin, ensure you have:

1. ✅ **Node.js 20+** installed (`node --version`)
2. ✅ **IPCC BMAD Pack** installed (see [INSTALL.md](../../INSTALL.md))
3. ✅ **Client workspace** created (`ipcc-install`)
4. ✅ **Claude Code** (or compatible AI assistant) for slash commands

## Complete Workflow: 10 Phases

### Phase 0: Intake & Setup
**Duration**: 2-4 hours
**Goal**: Initialize client relationship and gather basic information

**Steps:**
1. Create client workspace: `ipcc-install`
2. Have client upload documents to `User Uploads/`
3. In Claude Code: `/ipcc phase 0`
4. Review generated documents in `Documentation/IN PROCESS/phase_0/`
5. Complete phase: `/ipcc complete phase 0`

**Outputs:**
- Client Q Pack
- KYC/AML forms
- Phase 1 discovery agenda

---

### Phase 1: Discovery & Business Case
**Duration**: 6-10 hours
**Goal**: Identify IP opportunities and build business justification

**Steps:**
1. Conduct discovery call with client
2. In Claude Code: `/ipcc phase 1`
3. Review and refine business case
4. Validate IP opportunities
5. Complete phase: `/ipcc complete phase 1`

**Outputs:**
- Business Case Memo
- IP Opportunity Register
- Clearance Report
- Risk Screen

---

### Phase 2: Research & Valuation Foundations
**Duration**: 8-12 hours
**Goal**: Establish arm's-length pricing and valuation methodology

**Steps:**
1. Gather industry benchmarking data
2. In Claude Code: `/ipcc phase 2`
3. Review valuation guardrails
4. Refine ESR nexus plan
5. Complete phase: `/ipcc complete phase 2`

**Outputs:**
- Benchmark Report
- Valuation Guardrails
- ESR Nexus Plan

---

### Phase 3: Structure Design & Financial Model
**Duration**: 10-15 hours
**Goal**: Design DEMPE-compliant structure with defensible pricing

**Steps:**
1. Confirm IOM resource availability
2. In Claude Code: `/ipcc phase 3`
3. Review structure blueprint
4. Validate financial model
5. Complete phase: `/ipcc complete phase 3`

**Outputs:**
- Structure Blueprint
- Financial Model
- Transfer Pricing Policy Statements

---

### Phase 4: Legal Documentation Drafting
**Duration**: 15-20 hours
**Goal**: Create execution-ready legal agreements

**Steps:**
1. Review legal requirements
2. In Claude Code: `/ipcc phase 4`
3. Review all draft agreements
4. Customize for client specifics
5. Complete phase: `/ipcc complete phase 4`

**Outputs:**
- Royalty License Agreement
- Services Agreement
- IP Creation Agreements
- Board Resolutions
- Governance Pack

---

### Phase 5: Compliance Validation & TP Study
**Duration**: 12-18 hours
**Goal**: Complete transfer pricing study and compliance defences

**Steps:**
1. Gather financial data
2. In Claude Code: `/ipcc phase 5`
3. Review TP study
4. Validate compliance defences
5. Complete phase: `/ipcc complete phase 5`

**Outputs:**
- Transfer Pricing Study
- CFC/DPT/GAAR defence memos
- APA decision brief
- WHT treaty analysis

---

### Phase 6: Client Approval & Sign-Off
**Duration**: 4-8 hours
**Goal**: Obtain client approval for implementation

**Steps:**
1. Package all documents for client review
2. Present to client
3. Collect feedback
4. In Claude Code: `/ipcc phase 6`
5. Complete phase: `/ipcc complete phase 6`

**Outputs:**
- Signed client approvals
- Final document set
- Implementation Gantt chart

---

### Phase 7: Implementation & Go-Live
**Duration**: 20-30 hours
**Goal**: Execute structure and commence operations

**Steps:**
1. Incorporate IOM entities
2. Create IP assets
3. In Claude Code: `/ipcc phase 7`
4. File IP registrations
5. Execute agreements
6. Issue first invoices
7. Complete phase: `/ipcc complete phase 7`

**Outputs:**
- IP created and filed
- Companies registered
- IOM staff hired
- Contracts executed
- First billing commenced

---

### Phase 8: Governance, ESR & Audit Trail
**Duration**: Ongoing (4-6 hours quarterly)
**Goal**: Maintain IOM substance and collect ESR evidence

**Steps:**
1. Conduct quarterly board meetings (in IOM)
2. Collect substance evidence
3. In Claude Code: `/ipcc phase 8`
4. Prepare quarterly governance pack
5. Complete phase: `/ipcc complete phase 8`

**Outputs:**
- ESR evidence bundle
- Quarterly board minutes
- Annual ESR return
- Governance cadence established

---

### Phase 9: Review, Stress-Test & Exit Readiness
**Duration**: 8-12 hours annually
**Goal**: Annual compliance review and exit planning

**Steps:**
1. Gather annual performance data
2. In Claude Code: `/ipcc phase 9`
3. Review compliance status
4. Update exit playbook
5. Complete phase: `/ipcc complete phase 9`

**Outputs:**
- Annual Compliance Report
- Exit Playbook
- TP study refresh
- Risk remediation plan

---

## Governance Controls

### HITL (Human-in-the-Loop) Gates

Every phase completion triggers governance checks:

```bash
/ipcc complete phase {N}
```

**What's checked:**
- ✅ DEMPE requirements met (all functions in IOM)
- ✅ Commercial purpose documented
- ✅ IOM substance evidence collected
- ✅ Compliance frameworks addressed (GAAR, CFC, DPT, BEPS, ESR)
- ✅ Personnel named with IOM addresses
- ✅ Evidence sufficiency

**If checks fail:**
- ❌ Phase is BLOCKED
- ❌ Specific deviations listed
- ❌ Human governance review required

### Governance Cover Sheets

Automatically generated on phase completion:

```bash
ipcc-governance coversheet --client-dir . --doc document.md --phase 1
```

**Contains:**
- Document metadata
- SHA256 hash (immutable)
- Agent responsible
- Reviewer approval
- Deviations (if any)
- Evidence references

### Control Register

All completions logged to `.ipcc/control_register.csv`:

- Timestamp
- Client
- Phase
- Document
- Agent
- Status
- Reviewer
- Decision
- Deviations
- Notes
- SHA256 hash

**Provides audit trail for:**
- Tax authority reviews
- Internal audits
- Client due diligence
- Quality assurance

---

## Best Practices

### 1. Always Review Before Completing

- Read EVERY generated document thoroughly
- Replace vague language with specifics
- Name all IOM personnel with addresses
- Use specific dates (not "recently" or "soon")
- Validate commercial purpose is clear

### 2. Maintain IOM Substance

Every DEMPE function needs:
- ✅ Named IOM personnel
- ✅ IOM office address
- ✅ Quarterly board meeting evidence
- ✅ IOM expenditure tracking

### 3. Document Commercial Purpose

Must include:
- ✅ Specific business benefits (not just tax savings)
- ✅ Quantified where possible (£X financing, Y% protection)
- ✅ Link to client's actual business model
- ✅ Proportionality (costs justified by benefits)

### 4. Use Enhanced Templates for Complex Clients

- **Standard templates**: Quick drafts, simple structures
- **Enhanced templates**: Comprehensive guidance, high-risk clients

See `templates/README.md` for guidance.

### 5. Run Governance Checks Early

```bash
/ipcc governance-check
```

- Fix issues incrementally
- Don't wait until phase end
- Seek human review for complex cases

---

## Slash Commands Reference

### Core Commands

```bash
/ipcc phase {0-9}           # Run specific phase
/ipcc complete phase {N}    # Finalize phase (HITL gate)
/ipcc governance-check      # Dry-run governance validation
/ipcc assemble              # Create final deliverable ZIP
/ipcc status                # Show progress
/ipcc validate              # Validate documents
```

### Advanced Commands

```bash
/ipcc help                  # Show all commands
```

### Dangerous Commands (Use with Caution)

```bash
/ipcc dangerously-skip-permissions
/ipcc dangerously-force-complete phase {N}
```

**⚠️ WARNING**: These bypass governance checks. Only use with approval.

---

## Final Assembly & Delivery

After completing all phases:

```bash
/ipcc assemble
```

**Creates:**
```
{client-slug}_IP_Dossier_{date}.zip
├── phase_0/ ... phase_9/
│   └── (all completed documents with governance cover sheets)
├── control_register.csv
└── audit_log.csv
```

**Deliver to client** for final review.

---

## Troubleshooting

### Governance Check Failed

**Read the deviation message carefully:**
- Missing commercial purpose → Add specific business drivers
- Vague personnel → Add names, titles, IOM addresses
- No DEMPE evidence → Add Development, Enhancement, Maintenance, Protection, Exploitation details
- Transfer language → Replace with "IPCC creates"

**Fix and re-run:**
```bash
/ipcc governance-check  # Verify fix
/ipcc complete phase {N}  # Try again
```

### Phase Won't Complete

**Common issues:**
1. Documents still in draft status
2. YAML headers missing required fields
3. Cross-references broken
4. Evidence insufficiency

**Solutions:**
```bash
/ipcc validate  # Identify specific issues
```

### Client Wants Changes After Completion

**Don't re-open completed phases.** Instead:
1. Create amendment document in current phase
2. Reference prior document
3. Log change in control register
4. Maintain audit trail

---

## Quality Standards

Every document must meet:

- ✅ **Specificity**: No vague language
- ✅ **Evidence**: All claims supported
- ✅ **IOM Substance**: Personnel named
- ✅ **Commercial Purpose**: Clear business justification
- ✅ **Compliance**: GAAR, CFC, DPT, BEPS, ESR addressed
- ✅ **DEMPE**: All functions in IOM

**See Bible.md for detailed quality requirements.**

---

## Support & Resources

- **Installation**: [INSTALL.md](../../INSTALL.md)
- **Quick Start**: [QUICKSTART.md](../../QUICKSTART.md)
- **Bible**: [Bible.md](../reference/Bible.md)
- **Templates**: `../../templates/`
- **Examples**: `../../examples/`

---

## You're Ready!

Follow this guide phase by phase. Use the slash commands in Claude Code. Review everything carefully. Maintain governance discipline.

**Start with Phase 0 for your first client.**
