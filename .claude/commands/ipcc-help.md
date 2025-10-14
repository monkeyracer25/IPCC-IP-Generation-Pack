# IPCC Help - Complete Command Reference

Display all available IPCC BMAD Pack slash commands with usage examples.

## All Available Commands

### Core Workflow Commands

**`/ipcc phase {0-9}`** - Run specific phase workflow
- `/ipcc phase 0` - Intake & Setup
- `/ipcc phase 1` - Discovery & Business Case
- `/ipcc phase 2` - Research & Valuation Foundations
- `/ipcc phase 3` - Structure Design & Financial Model
- `/ipcc phase 4` - Legal Documentation Drafting
- `/ipcc phase 5` - Compliance Validation & TP Study
- `/ipcc phase 6` - Client Approval & Sign-Off
- `/ipcc phase 7` - Implementation & Go-Live
- `/ipcc phase 8` - Governance, ESR & Audit Trail (quarterly)
- `/ipcc phase 9` - Review, Stress-Test & Exit Readiness (annual)

**`/ipcc init`** - Initialize new client workspace
- Creates directory structure
- Sets up configuration files
- Initializes governance system

**`/ipcc complete phase {N}`** - Complete phase with governance validation
- Runs HITL governance checks
- Generates cover sheets
- Moves documents to COMPLETED
- Logs to control register

**`/ipcc status`** - Show current project status
- Lists completed phases
- Shows in-progress phases
- Recommends next actions

### Governance & Quality Commands

**`/ipcc governance-check`** - Dry-run validation (no side effects)
- Validates documents against governance rules
- Reports deviations
- Does NOT move files or log changes

**`/ipcc assemble`** - Create final deliverable package
- Collects all completed documents
- Includes governance cover sheets
- Creates ZIP file for client delivery

**`/ipcc validate`** - Validate workspace structure
- Checks directory structure
- Validates configuration files
- Verifies data integrity

**`/ipcc help`** - Show this help message

## Command Usage Patterns

### Starting New Client

```bash
# Step 1: Initialize workspace
/ipcc init

# Step 2: Validate workspace
/ipcc validate

# Step 3: Start Phase 0
/ipcc phase 0
```

### Standard Phase Workflow

```bash
# Step 1: Run phase
/ipcc phase {N}

# Step 2: Review outputs in Documentation/IN PROCESS/phase_{N}/

# Step 3: Optional - dry-run governance check
/ipcc governance-check

# Step 4: Complete phase
/ipcc complete phase {N}

# Step 5: Check status
/ipcc status

# Step 6: Proceed to next phase
/ipcc phase {N+1}
```

### Quality Assurance Workflow

```bash
# Check governance before attempting completion
/ipcc governance-check

# If issues found, edit documents and re-check
/ipcc governance-check

# Once passing, complete phase
/ipcc complete phase {N}
```

### Project Monitoring

```bash
# Check current status
/ipcc status

# Validate workspace integrity
/ipcc validate

# Review control register
cat .ipcc/control_register.csv
```

### Final Delivery

```bash
# After all phases complete
/ipcc assemble

# Creates: {client-slug}_IP_Dossier_{date}.zip
```

## Phase-by-Phase Guide

### Phase 0: Intake & Setup (2-4 hours)
**Command**: `/ipcc phase 0`
**Outputs**: Client Q Pack, KYC/AML forms, Phase 1 agenda
**Gate**: Workspace initialized, KYC/AML started

### Phase 1: Discovery & Business Case (6-10 hours)
**Command**: `/ipcc phase 1`
**Outputs**: Business Case Memo, IP Opportunity Register, Clearance Report, Risk Screen
**Gate**: Commercial purpose clear, IP opportunities identified

### Phase 2: Research & Valuation (8-12 hours)
**Command**: `/ipcc phase 2`
**Outputs**: Benchmark Report, Valuation Guardrails, ESR Nexus Plan
**Gate**: Arm's-length pricing corridor established

### Phase 3: Structure Design (10-15 hours)
**Command**: `/ipcc phase 3`
**Outputs**: Structure Blueprint, TP Policy Statements, Financial Model, Compliance Stress Test
**Gate**: DEMPE allocated, pricing defensible

### Phase 4: Legal Documentation (15-20 hours)
**Command**: `/ipcc phase 4`
**Outputs**: Services Agreement, IP License Agreement, Chain of Title, DPA/IDTA, Board Resolutions, Governance Pack
**Gate**: All legal docs execution-ready

### Phase 5: Compliance Validation (12-18 hours)
**Command**: `/ipcc phase 5`
**Outputs**: WHT Treaty Analysis, Tax Risk Assessment, Transfer Pricing Study
**Gate**: TP study complete, defences documented

### Phase 6: Client Approval (4-8 hours)
**Command**: `/ipcc phase 6`
**Outputs**: Client Approval Package, Implementation Gantt, Sign-Off Form
**Gate**: Client sign-off obtained

### Phase 7: Implementation (20-30 hours)
**Command**: `/ipcc phase 7`
**Outputs**: IP Creation Dossiers (brand, software, content, data), Patent Filing Strategy, IP Filing Records, IP Docketing Schedule, Go-Live Checklist, Implementation Validation
**Gate**: IP created, entities incorporated, billing commenced

### Phase 8: Governance & ESR (Ongoing quarterly, 4-6 hours)
**Command**: `/ipcc phase 8`
**Outputs**: ESR Evidence Bundle, Quarterly Audit Report, Privacy Compliance Report, Quarterly Board Minutes, Governance Pack
**Gate**: Substance evidence collected, ESR compliance maintained

### Phase 9: Annual Review (8-12 hours annually)
**Command**: `/ipcc phase 9`
**Outputs**: Annual Portfolio Review, IP Enhancement Tracker, Annual IP Revaluation, TP Study Update, Annual Compliance Report, Exit Playbook, Risk Remediation Plan
**Gate**: Annual review complete, exit strategy defined

## Critical Governance Rules

Every document must comply with:

✅ **DEMPE in IOM**: All five functions in Isle of Man with specific personnel
✅ **Named Personnel**: Full names + IOM addresses (not "the team")
✅ **Commercial Purpose**: Specific business benefits (not just tax)
✅ **No Transfer Language**: "IPCC creates" never "transfer from client"
✅ **Specific Dates**: e.g., "15 March 2025" not "Q1" or "recently"
✅ **Quantified Amounts**: GBP amounts with specific figures
✅ **Evidence Citations**: All claims supported by sources
✅ **Compliance Addressed**: GAAR, CFC, DPT, BEPS, ESR explicitly covered

## Compliance Frameworks

**UK GAAR**: Commercial purpose beyond tax savings
**UK CFC**: Genuine IOM substance and management
**UK DPT**: Arm's length commercial arrangements
**OECD BEPS**: IP ownership aligns with substantial activity
**IOM ESR**: Adequate employees, premises, expenditure, directed-and-managed

## DEMPE Functions

All IP must have:
- **Development**: IOM personnel creating IP
- **Enhancement**: IOM personnel improving IP
- **Maintenance**: IOM personnel maintaining IP
- **Protection**: IOM personnel filing and enforcing IP rights
- **Exploitation**: IOM personnel managing licensing and commercialization

## Common Mistakes to Avoid

❌ Using vague references: "the team", "staff", "personnel"
✅ Use specific names: "Sarah Johnson (CTO, IPCC Douglas IOM, 123 Main St, Douglas IM1 2AB)"

❌ Generic commercial purpose: "tax efficient structure"
✅ Specific benefits: "Protects £2M R&D investment, enables £5M financing, creates £500K licensing revenue"

❌ Transfer language: "client transfers IP to IPCC"
✅ Creation language: "IPCC creates new IP in Isle of Man"

❌ Vague dates: "Q1 2025", "recently"
✅ Specific dates: "15 March 2025"

❌ Incomplete DEMPE: Only Development listed
✅ Complete DEMPE: All five functions with IOM personnel

## Troubleshooting

### "Command not found"
- Ensure you're in Claude Code (or compatible AI assistant)
- Commands are slash commands, not shell commands
- Check `.claude/commands/` directory exists

### "Not in client workspace"
- Navigate to client directory: `cd /path/to/client`
- Or initialize new workspace: `/ipcc init`

### "Phase N not complete"
- Complete prior phases first: `/ipcc complete phase {N-1}`
- Check status: `/ipcc status`

### "Governance check failed"
- Read deviation messages carefully
- Edit documents to fix issues
- Re-run: `/ipcc governance-check`
- Once passing: `/ipcc complete phase {N}`

## Support & Documentation

- **Full README**: `README.md` in pack root
- **Installation Guide**: `INSTALL.md`
- **Quick Start**: `QUICKSTART.md`
- **User Guide**: `docs/user-guide/HOW_TO_USE.md`
- **Bible**: `docs/reference/bible.md` (DEMPE principles)
- **Glossary**: `docs/reference/glossary.md`
- **Compliance Frameworks**: `docs/reference/compliance-frameworks.md`

## Version Information

**Pack Version**: 2.0.0
**BMAD Compatibility**: v6.0.0-alpha.0
**Node.js Required**: 20.0.0+

## Quick Reference Card

```
INIT WORKSPACE:        /ipcc init
VALIDATE WORKSPACE:    /ipcc validate
CHECK STATUS:          /ipcc status

RUN PHASE:             /ipcc phase {0-9}
CHECK GOVERNANCE:      /ipcc governance-check
COMPLETE PHASE:        /ipcc complete phase {N}

CREATE DELIVERABLE:    /ipcc assemble
SHOW HELP:             /ipcc help
```

---

**For detailed information on any command, see individual command files in `.claude/commands/` directory.**
