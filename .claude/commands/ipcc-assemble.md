# IPCC Assemble - Create Final Deliverable Package

Create complete deliverable ZIP file with all completed documents, governance cover sheets, and audit trails for client delivery.

## Purpose

After completing all phases (or at project milestones), this command packages all finalized documentation into a single deliverable file ready for client handoff.

## Usage

`/ipcc assemble`

## What This Does

1. Verifies at least some phases are complete
2. Collects all documents from `Documentation/COMPLETED/`
3. Includes all governance cover sheets
4. Includes control register (`.ipcc/control_register.csv`)
5. Includes audit log (`.ipcc/audit_log.csv`)
6. Creates ZIP file: `{client-slug}_IP_Dossier_{date}.zip`

## Prerequisites

- At least Phase 0 must be complete
- Recommended: All phases 0-7 complete before first delivery

## Execution

### Step 1: Verify Completions

```bash
# Check what's complete
ls -d Documentation/COMPLETED/phase_* 2>/dev/null | wc -l
```

If no phases complete → BLOCK and instruct to complete at least Phase 0

### Step 2: Collect All Completed Documents

```bash
# Create temporary assembly directory
mkdir -p /tmp/ipcc-assembly

# Copy all completed phases
cp -r Documentation/COMPLETED/* /tmp/ipcc-assembly/

# Copy governance files
cp .ipcc/control_register.csv /tmp/ipcc-assembly/
cp .ipcc/audit_log.csv /tmp/ipcc-assembly/
cp .ipcc/client.json /tmp/ipcc-assembly/
```

### Step 3: Generate Assembly Manifest

Create `MANIFEST.md` listing all included files:

```markdown
# IPCC IP Dossier - [Client Name]

**Client**: [Client Full Name]
**Client Slug**: [client-slug]
**Assembly Date**: [YYYY-MM-DD]
**Phases Complete**: [N/10]

## Included Documents

### Phase 0: Intake & Setup
- Client_Q_Pack_Phase0.md (with governance cover sheet)
- Evidence_Inventory_Phase0.md (with governance cover sheet)
- KYC_AML_Form.md (with governance cover sheet)

### Phase 1: Discovery & Business Case
- Business_Case_Memo.md (with governance cover sheet)
- IP_Opportunity_Register.md (with governance cover sheet)
- IP_Clearance_Report.md (with governance cover sheet)
- Risk_Screen_Phase1.md (with governance cover sheet)

[... continue for all completed phases ...]

## Governance & Audit

- control_register.csv - Complete audit trail of all phase completions
- audit_log.csv - Immutable log of all system events
- client.json - Client metadata and workspace configuration

## Usage

This dossier contains all documentation for the IPCC IP structure. Documents are organized by phase and include governance validation cover sheets.

For questions or clarifications, contact IPCC governance team.
```

### Step 4: Create ZIP Archive

```bash
# Get client info
CLIENT_SLUG=$(cat .ipcc/client.json | grep '"slug"' | cut -d'"' -f4)
DATE=$(date +%Y-%m-%d)

# Create ZIP
cd /tmp/ipcc-assembly
zip -r "${CLIENT_SLUG}_IP_Dossier_${DATE}.zip" ./*

# Move to client directory
mv "${CLIENT_SLUG}_IP_Dossier_${DATE}.zip" [client-workspace-root]/

# Cleanup
rm -rf /tmp/ipcc-assembly
```

### Step 5: Report Completion

```
✅ IPCC IP Dossier assembled successfully

FILE: acme-co_IP_Dossier_2025-01-25.zip
LOCATION: /Users/yourname/IPCC-Clients/acme-co/
SIZE: 15.2 MB

CONTENTS:
- Phase 0: 3 documents
- Phase 1: 4 documents
- Phase 2: 3 documents
- Phase 3: 4 documents
- Phase 4: 6 documents
- Phase 5: 3 documents
- Phase 6: 3 documents
- Phase 7: 10 documents
- Phase 8: 5 documents (Q1-Q2 2025)
- Phase 9: 7 documents (2025 Annual Review)

GOVERNANCE:
- control_register.csv: 45 entries
- audit_log.csv: 127 events
- All documents include governance cover sheets

NEXT STEPS:
1. Review ZIP contents for completeness
2. Upload to secure client portal OR
3. Send via encrypted email to client
4. Await client feedback
5. Archive deliverable for records
```

## ZIP Structure

```
acme-co_IP_Dossier_2025-01-25.zip
├── MANIFEST.md                        # Assembly summary
├── phase_0/
│   ├── Client_Q_Pack_Phase0.md
│   ├── Client_Q_Pack_Phase0_COVERSHEET.md
│   ├── Evidence_Inventory_Phase0.md
│   ├── Evidence_Inventory_Phase0_COVERSHEET.md
│   └── KYC_AML_Form.md
│       └── KYC_AML_Form_COVERSHEET.md
├── phase_1/
│   ├── Business_Case_Memo.md
│   ├── Business_Case_Memo_COVERSHEET.md
│   └── [... other phase 1 documents ...]
├── [... phases 2-9 ...]
├── control_register.csv
├── audit_log.csv
└── client.json
```

## Assembly Variations

### Partial Assembly (Phases 0-3 only)

```bash
# Assemble only completed phases through Phase 3
cp -r Documentation/COMPLETED/phase_{0,1,2,3} /tmp/ipcc-assembly/
```

Useful for:
- Interim client review
- Milestone deliveries
- Approval gates

### Phase 8 Quarterly Updates

```bash
# Assemble only Phase 8 quarterly update
CLIENT_SLUG=$(cat .ipcc/client.json | grep '"slug"' | cut -d'"' -f4)
QUARTER="Q2_2025"
DATE=$(date +%Y-%m-%d)

mkdir -p /tmp/ipcc-assembly/phase_8_${QUARTER}
cp -r Documentation/COMPLETED/phase_8/${QUARTER}/* /tmp/ipcc-assembly/phase_8_${QUARTER}/
cp .ipcc/control_register.csv /tmp/ipcc-assembly/

cd /tmp/ipcc-assembly
zip -r "${CLIENT_SLUG}_Phase8_${QUARTER}_${DATE}.zip" ./*
```

### Annual Phase 9 Update

Similar to quarterly but for Phase 9 annual review.

## Security Considerations

- **Encryption**: Consider encrypting ZIP with password for sensitive clients
- **Secure Transfer**: Use encrypted channels (secure portal, encrypted email)
- **Access Logging**: Log who receives deliverable and when
- **Retention**: Archive deliverable for regulatory compliance (7+ years)

## Troubleshooting

### "No phases complete"

**Solution**: Complete at least Phase 0:
```
/ipcc phase 0
[Review and edit documents]
/ipcc complete phase 0
/ipcc assemble
```

### "ZIP command not found"

**Solution**: Install zip utility:
```bash
# macOS (usually pre-installed)
brew install zip

# Linux
sudo apt-get install zip
```

### "Permission denied"

**Solution**: Check directory permissions:
```bash
ls -la Documentation/COMPLETED/
chmod -R u+r Documentation/COMPLETED/
```

---

**Execute now: Collect all completed documents, create manifest, generate ZIP deliverable.**
