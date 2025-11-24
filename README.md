# IPCC BMAD Pack v6 - Production Ready

**Version**: 2.0.0 | **BMAD**: v6.0.0-alpha.0 | **Node.js**: 20.0.0+ | **Status**: ✅ Production Ready

---

## 🚀 Get Started in 5 Minutes

**New to the pack?** Follow one of these guides:

- **[QUICKSTART.md](./QUICKSTART.md)** - 5-minute setup guide (recommended for first-time users)
- **[INSTALL.md](./INSTALL.md)** - Complete installation guide with troubleshooting
- **[HOW_TO_USE.md](./docs/user-guide/HOW_TO_USE.md)** - Full workflow documentation

---

## ⚡ CRITICAL: Claude Code Setup (First-Time Users)

**BEFORE using slash commands, verify `.claude/commands/` exists:**

```bash
# Check if slash commands are installed
ls -la .claude/commands/

# You should see 18 command files:
# ipcc.md, ipcc-phase-0.md through ipcc-phase-9.md,
# ipcc-init.md, ipcc-complete.md, ipcc-status.md,
# ipcc-governance-check.md, ipcc-assemble.md,
# ipcc-validate.md, ipcc-help.md
```

**If `.claude/commands/` is missing or empty:**

The slash commands are included in this repository. They should already be present at `.claude/commands/`. If you cloned/downloaded this repo correctly, you're ready to use slash commands in Claude Code.

**Verify slash commands work:**

1. Open Claude Code
2. Navigate to this directory: `cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"`
3. Type `/ipcc help` in Claude Code
4. You should see the complete command reference

**If commands don't work:**
- Ensure you're using Claude Code (https://claude.com/claude-code)
- Ensure you're in the correct directory (this repo root)
- Check `.claude/commands/` exists and contains .md files
- Restart Claude Code if needed

---

## For IPCC Staff: Quick Start with New Client

**You have a new client. Here's what to do:**

### Prerequisites (One-Time Setup)

**📖 COMPLETE INSTALLATION GUIDE: See [INSTALL.md](./INSTALL.md) for step-by-step instructions.**

**Quick version:**

```bash
# 1. Ensure Node.js 20+ installed
node --version  # Should show v20.x.x or higher

# 2. Navigate to the pack directory
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"

# 3. Install dependencies
npm install

# 4. Link globally (makes commands available everywhere)
npm link

# 5. Verify installation
which ipcc-install  # Should show a path
```

**⚠️ If commands don't work, use alternatives:**
```bash
# Instead of: ipcc-install
# Use: node bin/install.js

# Instead of: ipcc-governance
# Use: node bin/governance.js

# Instead of: ipcc-validate
# Use: node bin/validate.js
```

### New Client Workflow (Step-by-Step)

#### Step 1: Initialize Client Workspace

**In Claude Code, use the slash command:**
```bash
/ipcc-init
```

**You'll be prompted for:**
- Client slug (e.g., "acme-co")
- Client full name (e.g., "Acme Corporation Ltd")
- Workspace directory (e.g., "/Users/you/IPCC-Clients/acme-co")
- Supabase project URL (optional)
- Supabase API key (optional)

**Alternative (if slash commands unavailable):**
```bash
node bin/install.js
```

**This creates:**
```
acme-co/
├── User Uploads/              # Client uploads documents here
├── Documentation/
│   ├── IN PROCESS/           # Your work-in-progress
│   └── COMPLETED/            # HITL-approved finals
└── .ipcc/
    ├── client.json           # Client metadata
    ├── supabase.json         # Integration config
    ├── control_register.csv  # Governance log
    └── audit_log.csv         # Immutable audit trail
```

#### Step 2: Start Phase 0 (Intake & Setup)
```bash
cd acme-co

# In Claude Code or your AI assistant, use slash command:
/ipcc phase 0
```

**What This Does:**
- Spawns Phase 0 agents (meeting-capture, evidence-normaliser, governance-agent)
- Creates intake documents in `Documentation/IN PROCESS/phase_0/`
- Starts KYC/AML process
- Prepares Phase 1 discovery agenda

**Your Task:**
- Review generated intake documents
- Upload client materials to `User Uploads/`
- Schedule discovery call

#### Step 3: Complete Phase 0 (HITL Gate)
```bash
# Review all documents in Documentation/IN PROCESS/phase_0/
# Make any necessary edits
# Then in Claude Code:

/ipcc complete phase 0
```

**What This Does:**
- Validates Phase 0 outputs against governance checklist
- Moves approved documents to `Documentation/COMPLETED/phase_0/`
- Generates Governance Cover Sheet
- Logs completion to control register
- **BLOCKS** if governance checks fail (human override required)

#### Step 4: Run Phase 1 (Discovery & Business Case)
```bash
/ipcc phase 1
```

**Agents Spawned:**
- industry-competitor (competitive analysis)
- ip-opportunity-clearance (IP identification)
- uniqueness-validator (distinctiveness check)
- governance-agent (compliance validation)

**Outputs:**
- Business Case Memo
- IP Opportunity Register
- Clearance Report
- Risk Screen

**Your Task:**
- Conduct discovery call with client
- Review and refine business case
- Validate IP opportunities
- Complete `/ipcc complete phase 1` when ready

#### Step 5: Continue Through All 10 Phases

**Phase Sequence:**
1. Phase 0: Intake & Setup ✅
2. Phase 1: Discovery & Business Case ✅
3. **Phase 2**: Research & Valuation Foundations
4. **Phase 3**: Structure Design & Financial Model
5. **Phase 4**: Legal Documentation Drafting
6. **Phase 5**: Compliance Validation & TP Study
7. **Phase 6**: Client Approval & Sign-Off
8. **Phase 7**: Implementation & Go-Live
9. **Phase 8**: Governance, ESR & Audit Trail
10. **Phase 9**: Review, Stress-Test & Exit Readiness

**Pattern for Each Phase:**
```bash
# 1. Run phase
/ipcc phase {N}

# 2. Review outputs in Documentation/IN PROCESS/phase_{N}/
# 3. Edit as needed
# 4. Run governance check (optional)
/ipcc governance-check

# 5. Complete phase (HITL gate)
/ipcc complete phase {N}
```

#### Step 6: Final Assembly & Client Delivery
```bash
# After completing all phases, assemble final dossier:
/ipcc assemble

# This creates:
# - acme-co_IP_Dossier_2025-10-13.zip
# - Contains all COMPLETED documents
# - Governance cover sheets attached
# - Control register included
# - Audit trail included
```

**Deliverable Ready**: Send zip file to client for review.

---

## Complete Slash Commands Reference

All commands are used within Claude Code (or compatible AI assistant) while in the client directory.

### Core Workflow Commands

#### `/ipcc init`
**Alias**: `/init`
**Purpose**: Initialize new client workspace
**Usage**:
```
/ipcc init <client-slug> --name "Client Name Ltd" --supabase-url <url> --supabase-key <key>
```
**Example**:
```
/ipcc init acme-co --name "Acme Corporation Ltd" --supabase-url https://xyz.supabase.co --supabase-key anon_key_here
```
**Creates**:
- Client directory structure
- `.ipcc/client.json` with metadata
- `.ipcc/supabase.json` (if Supabase credentials provided)
- Empty control register
- Initial governance setup

**When to Use**: First step with any new client

---

#### `/ipcc phase {0-9}`
**Alias**: `/phase {N}`
**Purpose**: Run specific phase workflow
**Usage**:
```
/ipcc phase 0  # Intake & Setup
/ipcc phase 1  # Discovery & Business Case
/ipcc phase 2  # Research & Valuation Foundations
/ipcc phase 3  # Structure Design & Financial Model
/ipcc phase 4  # Legal Documentation Drafting
/ipcc phase 5  # Compliance Validation & TP Study
/ipcc phase 6  # Client Approval & Sign-Off
/ipcc phase 7  # Implementation & Go-Live
/ipcc phase 8  # Governance, ESR & Audit Trail
/ipcc phase 9  # Review, Stress-Test & Exit Readiness
```

**What Happens**:
1. AI spawns all agents for that phase (from config.yaml)
2. Agents read context from prior phases
3. Agents generate documents in `Documentation/IN PROCESS/phase_{N}/`
4. Governance agent validates compliance
5. You review and refine outputs

**Example**:
```
/ipcc phase 1

# AI Response:
# "Running Phase 1: Discovery & Business Case"
# "Spawning agents: industry-competitor, ip-opportunity-clearance, uniqueness-validator, governance-agent"
# "Reading context from Phase 0 outputs..."
# "Generating Business Case Memo..."
# "Generating IP Opportunity Register..."
# "Phase 1 draft outputs ready for review in Documentation/IN PROCESS/phase_1/"
```

**When to Use**: Start of each phase, after completing prior phase

---

#### `/ipcc complete phase {N}`
**Alias**: `/complete phase {N}`
**Purpose**: Finalize phase and pass HITL gate
**Usage**:
```
/ipcc complete phase 1
```

**What Happens**:
1. Runs governance checks on all phase outputs
2. Validates against:
   - DEMPE requirements
   - Compliance frameworks (GAAR, CFC, DPT, BEPS, ESR)
   - Evidence sufficiency
   - Commercial purpose clarity
   - Substance documentation
3. **BLOCKS** if any critical checks fail
4. Generates Governance Cover Sheet for each document
5. Moves documents from `IN PROCESS/phase_{N}/` to `COMPLETED/phase_{N}/`
6. Logs to control register with timestamp, hash, approvals
7. Clears phase for next phase to proceed

**Example**:
```
/ipcc complete phase 1

# AI Response (if passing):
# "✅ Phase 1 governance checks passed"
# "✅ All DEMPE requirements met"
# "✅ Commercial purpose documented"
# "✅ Compliance frameworks addressed"
# "Generating governance cover sheets..."
# "Moving documents to COMPLETED/phase_1/"
# "Logging to control register..."
# "Phase 1 complete. Ready for Phase 2."

# AI Response (if failing):
# "❌ BLOCKING: Phase 1 governance check failed"
# "Deviation: Business Case Memo missing commercial purpose section"
# "Deviation: IP Opportunity Register lacks IOM personnel assignments"
# "Status: BLOCKED - Human governance review required"
# "Fix deviations and run /ipcc complete phase 1 again"
```

**When to Use**: After reviewing and approving all phase outputs

---

#### `/ipcc governance-check`
**Alias**: `/governance-check`
**Purpose**: Run governance validation without finalizing
**Usage**:
```
/ipcc governance-check
```

**What Happens**:
- Validates latest documents in `IN PROCESS/`
- Reports compliance status
- Identifies deviations
- Does NOT move files or log to register
- Dry-run mode for `/ipcc complete`

**When to Use**: Before completing a phase, to identify issues early

---

#### `/ipcc assemble`
**Alias**: `/assemble`
**Purpose**: Create final deliverable package
**Usage**:
```
/ipcc assemble
```

**What Happens**:
1. Zips all `Documentation/COMPLETED/` contents
2. Includes all governance cover sheets
3. Includes control register
4. Includes audit log
5. Names file: `{client-slug}_IP_Dossier_{date}.zip`

**Example Output**:
```
acme-co_IP_Dossier_2025-10-13.zip
├── phase_0/
│   ├── Client_Q_Pack_Phase0.md (with coversheet)
│   ├── KYC_AML_Form.md (with coversheet)
├── phase_1/
│   ├── Business_Case_Memo.md (with coversheet)
│   ├── IP_Opportunity_Register.md (with coversheet)
...
├── control_register.csv
└── audit_log.csv
```

**When to Use**: After completing all phases, before client delivery

---

### Advanced Commands

#### `/ipcc help`
**Purpose**: Show all available commands
**Usage**:
```
/ipcc help
```

---

#### `/ipcc status`
**Purpose**: Show current phase status and progress
**Usage**:
```
/ipcc status

# AI Response:
# "Client: Acme Corporation Ltd (acme-co)"
# "Phase 0: ✅ Completed (2025-10-13)"
# "Phase 1: ✅ Completed (2025-10-14)"
# "Phase 2: 🚧 In Progress (3/5 agents complete)"
# "Phase 3-9: ⏳ Pending"
# "Next action: Complete Phase 2 agents, then /ipcc complete phase 2"
```

**When to Use**: Check progress, identify what's done and what's next

---

#### `/ipcc validate`
**Purpose**: Run all validation tests
**Usage**:
```
/ipcc validate
```

**What Happens**:
- Validates all documents against templates
- Checks cross-references
- Verifies YAML headers
- Reports any errors

**When to Use**: Before finalizing any phase, or if documents seem inconsistent

---

### Dangerous Commands (Use with Caution)

#### `/ipcc dangerously-skip-permissions`
**Purpose**: Bypass HITL approval gates
**Usage**:
```
/ipcc dangerously-skip-permissions
```

**⚠️ WARNING**: This disables governance checks. Only use if:
- Emergency deadline
- Governance reviewer approved override
- You understand the compliance risks

**Logs**: All skip events are logged to audit trail

---

#### `/ipcc dangerously-force-complete phase {N}`
**Purpose**: Force phase completion without governance checks
**Usage**:
```
/ipcc dangerously-force-complete phase 2
```

**⚠️ WARNING**: Bypasses all validation. Use ONLY if:
- Critical blocker (e.g., agent error, not content error)
- Governance reviewer approved
- You will manually review later

**Logs**: All force events are logged with reason required

---

## Phase-by-Phase Workflow Details

### Phase 0: Intake & Setup
**Duration**: 2-4 hours
**Agents**: meeting-capture, evidence-normaliser, governance-agent
**Inputs**: Client intake form, org chart, financial snapshots
**Outputs**: Client Q Pack, KYC/AML forms, Phase 1 agenda
**HITL Gate**: Workspace initialized, KYC/AML started, no regulatory warnings

---

### Phase 1: Discovery & Business Case
**Duration**: 6-10 hours
**Agents**: industry-competitor, ip-opportunity-clearance, uniqueness-validator, governance-agent
**Inputs**: Phase 0 outputs, discovery call notes, client materials
**Outputs**: Business Case Memo, IP Opportunity Register, Clearance Report, Risk Screen
**HITL Gate**: Commercial purpose clear, IP opportunities identified, DEMPE preliminary map

---

### Phase 2: Research & Valuation Foundations
**Duration**: 8-12 hours
**Agents**: benchmarking, valuation, governance-agent
**Inputs**: Phase 1 outputs, industry data, comparables
**Outputs**: Benchmark Report, Valuation Guardrails, ESR Nexus Plan
**HITL Gate**: Arm's-length pricing corridor established, valuation methodology sound

---

### Phase 3: Structure Design & Financial Model
**Duration**: 10-15 hours
**Agents**: concept-development, pricing-seed, royalty-engine, governance-agent
**Inputs**: Phase 2 outputs, client financial model, IOM resource availability
**Outputs**: Structure Blueprint, Financial Model, TP Policy Statements
**HITL Gate**: DEMPE allocation clear, pricing defensible, CFC/DPT/GAAR stress-tested

---

### Phase 4: Legal Documentation Drafting
**Duration**: 15-20 hours
**Agents**: contract-drafting, licence-drafting, chain-of-title, dpa-idta, governance-agent
**Inputs**: Phase 3 outputs, legal requirements, client preferences
**Outputs**: Execution-ready agreements (royalty, services, IP creation), governance pack
**HITL Gate**: All legal docs complete, board resolutions drafted, IP register updated

---

### Phase 5: Compliance Validation & TP Study
**Duration**: 12-18 hours
**Agents**: wht-treaty, tax-risk, governance-agent
**Inputs**: Phase 4 outputs, financial data, benchmarking
**Outputs**: Transfer Pricing Study, CFC/DPT/GAAR defence memos, APA decision
**HITL Gate**: TP study signed off, compliance defences documented, no red flags

---

### Phase 6: Client Approval & Sign-Off
**Duration**: 4-8 hours
**Agents**: governance-agent
**Inputs**: All prior phases, client feedback
**Outputs**: Signed approvals, final document set, implementation Gantt
**HITL Gate**: Client sign-off obtained, all parties agree to proceed

---

### Phase 7: Implementation & Go-Live
**Duration**: 20-30 hours
**Agents**: brand-studio, software-creation, content-studio, data-ip, patentability, creation-dossier, filing-agent, recordal-docketing, launch-orchestrator, governance-agent
**Inputs**: Phase 6 outputs, implementation plan
**Outputs**: IP created, companies registered, staff hired, contracts executed, first invoices
**HITL Gate**: All entities incorporated, IP filed, billing commenced, IOM staff onboarded

---

### Phase 8: Governance, ESR & Audit Trail
**Duration**: Ongoing (4-6 hours quarterly)
**Agents**: esr-evidence, audit-rights, privacy-steward, governance-agent
**Inputs**: Phase 7 outputs, quarterly activity logs
**Outputs**: ESR evidence bundle, quarterly board minutes, annual ESR return
**HITL Gate**: Substance evidence collected, ESR return filed, governance cadence established

---

### Phase 9: Review, Stress-Test & Exit Readiness
**Duration**: 8-12 hours annually
**Agents**: portfolio-manager, enhancement-tracker, revaluation, tp-update, governance-agent
**Inputs**: Annual performance data, market changes
**Outputs**: Annual Compliance Report, Exit Playbook, TP refresh, risk remediation plan
**HITL Gate**: Annual review complete, exit strategy defined, compliance current

---

## Troubleshooting

### "Command not found: ipcc-install"
**Solution**: Install the package globally or use npx:
```bash
npm install -g @monkeyracer25/ipcc-bmad-v6
# OR
npx -p @monkeyracer25/ipcc-bmad-v6 ipcc-install
```

### "Node version too old"
**Solution**: Upgrade to Node.js 20+:
```bash
# Using nvm (recommended)
nvm install 20
nvm use 20

# Verify
node --version  # Should show v20.x.x
```

### "Governance check failed"
**What to do**:
1. Read the specific deviation message
2. Fix the identified issue in the document
3. Re-run `/ipcc governance-check` to verify fix
4. Once passing, run `/ipcc complete phase {N}`

**Common failures**:
- Missing commercial purpose section → Add specific business drivers
- Vague personnel references → Add names, titles, IOM addresses
- No DEMPE evidence → Add Development, Enhancement, Maintenance, Protection, Exploitation evidence
- Transfer language used → Replace "transfer" with "IPCC creates"

### "Slash command not recognized"
**Solution**: Ensure you're using Claude Code (or compatible AI assistant) that supports custom slash commands. If using a different tool, use the CLI equivalents:
```bash
# Instead of /ipcc phase 1
claude-flow run phase-1-flow

# Instead of /ipcc complete phase 1
ipcc-governance coversheet --phase 1
```

### "Client directory not found"
**Solution**: Ensure you're in the client directory:
```bash
pwd  # Check current directory
cd /path/to/acme-co  # Navigate to client dir
/ipcc phase 1  # Now command will work
```

---

## Best Practices

### 1. Always Review Before Completing
- Read EVERY generated document thoroughly
- Check for vague language (replace "the team" with names)
- Verify all IOM personnel are named with addresses
- Ensure specific dates (not "recently" or "soon")
- Validate commercial purpose is clear and specific

### 2. Maintain IOM Substance
- Every DEMPE function must have named IOM personnel
- Include quarterly board meeting evidence (photos, minutes, attendees)
- Track IOM expenditure (payroll, rent, professional fees)
- Collect substance evidence continuously (don't wait for Phase 8)

### 3. Use Enhanced Templates for Complex Clients
- Standard templates: Quick drafts, simple use cases
- Enhanced templates: Comprehensive guidance, high-risk clients
- See `templates/README.md` for guidance on which to use

### 4. Document Commercial Purpose Rigorously
- Specific business benefits (not generic tax savings)
- Quantified where possible (£X financing, Y% protection value)
- Link to client's actual business model
- Demonstrate proportionality (costs justified by benefits)

### 5. Run Governance Checks Early and Often
- `/ipcc governance-check` before completing each phase
- Fix issues incrementally (don't wait until the end)
- Seek human governance review for complex cases
- Document all deviation resolutions

---

## Support & Resources

### Documentation
- **User Guide**: `docs/user-guide/` - Detailed instructions
- **Reference**: `docs/reference/` - Bible, glossary, compliance frameworks
- **Architecture**: `docs/architecture/` - System design, data flow
- **Legal**: `docs/legal/` - Compliance requirements, risk assessment

### Examples
- **Simple Project**: `examples/simple-project/` - Straightforward IP structure
- **Complex Project**: `examples/complex-project/` - Multi-asset, high-risk scenario
- **Governance Workflow**: `examples/governance-workflow/` - ESR evidence collection

### Issues & Support
- **GitHub Issues**: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues
- **Documentation**: All docs in `docs/` directory
- **Validation**: Run `npm test` to check all files

---

## Technical Information

### Requirements
- **Node.js**: 20.0.0 or higher
- **npm**: 10.0.0 or higher
- **Git**: For version control (recommended)
- **Claude Code**: For slash command support (or compatible AI assistant)

### Installation
```bash
# GitHub Packages (private)
npm install -g @monkeyracer25/ipcc-bmad-v6

# From source
git clone -b v2 https://github.com/monkeyracer25/IPCC-BMAD-PACK.git
cd IPCC-BMAD-PACK
npm install
npm link  # Makes ipcc-* commands available globally
```

### Architecture
- **33 Agents**: Organized by category (intake, research, valuation, legal, compliance, creation, governance, management)
- **10 Phases**: Sequential workflow with HITL gates
- **BMAD v6**: Scale-adaptive methodology compliance
- **Governance**: Automated cover sheets, control register, audit trails

### File Structure
```
IPCC-BMAD-V6/
├── config.yaml              # BMAD v6 configuration
├── package.json            # npm configuration
├── agents/                 # 33 specialized agents
├── flows/                  # 10 phase workflows
├── templates/              # Document templates
├── governance/             # Governance framework
├── docs/                   # Comprehensive documentation
├── bin/                    # CLI tools
├── tests/                  # Validation tests
└── examples/               # Usage examples
```

---

## License

MIT License - See LICENSE file for full details.

**IMPORTANT**: This software does NOT provide legal, tax, or financial advice. All generated documentation MUST be reviewed by qualified professionals before use.

---

## Version

**Current Version**: 2.0.0
**BMAD Compatibility**: v6.0.0-alpha.0
**Last Updated**: 2025-10-13

---

**Ready to start?** Run `ipcc-install` and create your first client workspace!
