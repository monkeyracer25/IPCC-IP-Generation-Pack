# Getting Started with IPCC BMAD Pack v6

Welcome to the IPCC BMAD (Business Model, Asset Development) Expansion Pack v6! This guide will help you get started with your first client project.

## What is IPCC BMAD Pack?

The IPCC BMAD Pack is a comprehensive AI-assisted documentation system for creating Isle of Man IP holding company structures that are DEMPE-compliant and tax-defensible.

**Key Principles:**
- ✅ IPCC **creates NEW IP** in Isle of Man from inception
- ✅ UK entity is **licensee**, not owner
- ✅ All DEMPE functions performed in IOM
- ✅ Commercial purpose drives structure (not just tax planning)
- ✅ Substance over form with IOM personnel, premises, and operations

## Prerequisites

Before you begin, ensure you have:

- [ ] **Node.js 20+** installed (check: `node --version`)
- [ ] **Claude Code** or compatible AI assistant with slash commands
- [ ] **Git** installed (for version control)
- [ ] **Access to this pack** (cloned from GitHub or installed via npm)
- [ ] **Client engagement letter** signed
- [ ] **KYC/AML clearance** completed
- [ ] **Supabase project** (optional, for cloud storage)

## Quick Start (5 Minutes)

### Step 1: Install the Pack

```bash
# Clone the repository
git clone https://github.com/monkeyracer25/IPCC-BMAD-PACK.git
cd IPCC-BMAD-PACK

# Install dependencies
npm install

# Verify installation
npm run validate
```

### Step 2: Initialize Your First Client

```bash
# Run the installer
npm run install-client

# Follow the prompts:
# - Client slug (e.g., "acme-co")
# - Client full name (e.g., "Acme Corporation Ltd")
# - Directory path (or use default)
# - Supabase credentials (optional)
```

This creates:
```
acme-co/
  ├── User Uploads/           # Client uploads go here
  ├── Documentation/
  │   ├── IN PROCESS/         # Draft documents
  │   └── COMPLETED/          # Final approved documents
  └── .ipcc/
      ├── client.json         # Client metadata
      ├── supabase.json       # Cloud config (if enabled)
      ├── control_register.csv # Governance log
      └── audit_log.csv       # Immutable audit trail
```

### Step 3: Open Claude Code

```bash
# Navigate to client directory
cd acme-co

# Open in Claude Code
code .
# or
open -a "Claude Code" .
```

### Step 4: Start Phase 0

In Claude Code, use the slash command:

```
/ipcc phase 0
```

Claude will:
1. Read the client.json configuration
2. Load Phase 0 agents (meeting-capture, evidence-normaliser)
3. Prompt you for inputs (meeting recordings, KYC documents)
4. Generate initial documentation in `Documentation/IN PROCESS/phase_0/`

### Step 5: Review and Complete Phase 0

1. **Review** all documents generated in `IN PROCESS/phase_0/`
2. **Edit** as needed (you're in the loop!)
3. **Run governance check** (optional):
   ```
   /ipcc governance-check
   ```
4. **Complete the phase** when satisfied:
   ```
   /ipcc complete phase 0
   ```

Documents move to `Documentation/COMPLETED/phase_0/` with governance cover sheets attached.

## The 10-Phase Workflow

The BMAD Pack follows a systematic 10-phase workflow:

| Phase | Name | Duration | Key Outputs |
|-------|------|----------|-------------|
| 0 | Intake & Setup | 2-4h | Meeting notes, KYC, client profile |
| 1 | Discovery & Business Case | 6-10h | Business case, IP opportunities, risk screen |
| 2 | Research & Valuation | 8-12h | Benchmarking, valuation guardrails |
| 3 | Structure Design | 10-15h | Structure blueprint, financial model, DEMPE allocation |
| 4 | Legal Documentation | 15-20h | Agreements, chain of title, board resolutions |
| 5 | Compliance Validation | 12-18h | TP study, CFC/DPT/GAAR defence memos |
| 6 | Client Approval | 4-8h | Approval pack, implementation plan |
| 7 | Implementation | 20-30h | IP creation, entity setup, go-live |
| 8 | Governance & ESR | Ongoing | ESR evidence, board minutes, substance reports |
| 9 | Review & Exit | Annual | Compliance report, exit playbook, enhancements |

**Total Time:** ~100-150 hours for complete lifecycle

## HITL (Human-in-the-Loop) Gates

Every phase has a **mandatory HITL gate** before completion:

```
AI generates drafts → You review & edit → Governance validates → Phase complete
```

**HITL ensures:**
- Human judgment on critical decisions
- Quality control before finalization
- Compliance validation
- Professional oversight
- Audit trail integrity

**Never skip HITL gates** - they're your quality assurance.

## Key Slash Commands

Quick reference (see main README.md for full list):

```bash
# Initialize client
/ipcc init <client-slug> --name "Client Name Ltd"

# Run a phase
/ipcc phase {0-9}

# Complete phase (HITL gate)
/ipcc complete phase {N}

# Check governance compliance (dry run)
/ipcc governance-check

# Show current status
/ipcc status

# Get help
/ipcc help
```

## Your First Real Client: Typical Timeline

**Week 1: Discovery (Phases 0-1)**
- Day 1: Initial meeting, KYC collection
- Day 2-3: Process meeting notes, run Phase 0
- Day 4-5: Discovery deep-dive, run Phase 1

**Week 2: Research & Design (Phases 2-3)**
- Day 1-2: Benchmarking and valuation research
- Day 3-5: Structure design and financial modeling

**Week 3: Documentation (Phases 4-5)**
- Day 1-3: Legal documentation drafting
- Day 4-5: Compliance validation (TP study, tax defences)

**Week 4: Approval & Implementation (Phases 6-7)**
- Day 1-2: Client approval process
- Day 3-5: Implementation (IP creation, entity setup)

**Ongoing: Governance (Phases 8-9)**
- Quarterly: ESR evidence collection, board meetings
- Annually: Compliance review, exit readiness check

## Common First-Time Questions

### Q: What if I make a mistake in an early phase?

**A:** No problem! You can:
1. Edit documents in `IN PROCESS/` before completing phase
2. Use `git` to revert if you've committed
3. Re-run a phase with updated inputs
4. Governance checks will catch critical errors

### Q: Can I skip phases?

**A:** No. Phases are sequential because later phases depend on earlier outputs. However, you can move quickly through phases if you already have information.

### Q: What if governance check fails?

**A:** The governance agent will:
1. **BLOCK** the phase completion
2. Provide specific reasons for failure
3. List required corrections

Fix the issues and re-run `/ipcc complete phase {N}`.

### Q: Can I work on multiple clients simultaneously?

**A:** Yes! Each client has its own directory. Just `cd` to the appropriate client directory before running slash commands.

### Q: What if client provides incomplete information?

**A:** Use the **Client Q Pack** templates in each phase. These are questionnaires designed to extract exactly what you need from the client.

### Q: How do I handle sensitive client data?

**A:** The pack is **privacy-first**:
- Client data stays local (unless you enable Supabase)
- `.gitignore` excludes all client workspaces by default
- DPIA (Data Processing Impact Assessment) required for all engagements
- Consent documentation mandatory

See `docs/legal/data-privacy.md` for full guidance.

## Next Steps

✅ **You're ready to go!** Here's what to do next:

1. **Read**: Review `docs/reference/bible.md` for authoritative DEMPE guidance
2. **Practice**: Run through all 10 phases with a test client
3. **Customize**: Adapt templates to your firm's house style
4. **Explore**: Check out `examples/` for sample completed projects
5. **Learn**: Review `docs/architecture/` to understand the system

## Getting Help

- **Documentation**: See `docs/` directory for comprehensive guides
- **Troubleshooting**: See `docs/user-guide/troubleshooting.md` for common issues
- **Reference**: See `docs/reference/` for DEMPE, compliance, and glossary
- **Issues**: Report bugs at https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues

## Remember the Mission

> **IPCC creates NEW intellectual property in the Isle of Man. UK entities are licensees.**

This is not about transferring existing IP offshore. This is about creating new IP assets that support genuine business expansion, with proper IOM substance and commercial purpose.

**Substance over form. Always.**

---

Ready to create your first DEMPE-compliant IP structure? Let's go! 🚀
