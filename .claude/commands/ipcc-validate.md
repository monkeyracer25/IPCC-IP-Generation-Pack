# IPCC Validate - Validate Workspace Structure

Validate client workspace structure, configuration files, and directory integrity.

## Purpose

This command verifies that the client workspace has all required directories, configuration files, and proper structure. Use this to:
- Verify workspace after initialization
- Troubleshoot workspace issues
- Confirm workspace integrity before starting phases

## Usage

`/ipcc validate`

OR

`/ipcc-validate --client-dir /path/to/client`

## What This Does

Runs the CLI validation tool `bin/validate.js` to check:

1. ✅ `.ipcc/` directory exists
2. ✅ `.ipcc/client.json` exists and valid
3. ✅ `.ipcc/control_register.csv` exists
4. ✅ `User Uploads/` directory exists
5. ✅ `Documentation/IN PROCESS/` directory exists
6. ✅ `Documentation/COMPLETED/` directory exists
7. ✅ `client.json` has required fields (slug, name)
8. ✅ (Optional) Supabase configuration if present

## Execution

```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" --client-dir .
```

## Expected Output (Success)

```
🔍 IPCC BMAD Pack - Workspace Validation

Validating: /Users/yourname/IPCC-Clients/acme-co

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DIRECTORY STRUCTURE:

✅ .ipcc directory
✅ .ipcc/client.json
✅ .ipcc/control_register.csv
✅ .ipcc/audit_log.csv
✅ User Uploads directory
✅ Documentation/IN PROCESS directory
✅ Documentation/COMPLETED directory

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONFIGURATION VALIDATION:

✅ client.json is valid JSON
✅ client.json has required field: slug
✅ client.json has required field: name
✅ client.json has required field: workspaceDir
✅ Supabase configuration found (.ipcc/supabase.json)
✅ IOM personnel file found (.ipcc/iom_personnel.json)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CLIENT METADATA:

Slug: acme-co
Name: Acme Corporation Ltd
Workspace: /Users/yourname/IPCC-Clients/acme-co
Created: 2025-01-15T10:30:00Z

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 RESULTS: 10 passed, 0 failed

✅ Workspace is valid and ready for use!

NEXT STEPS:
- Run: /ipcc phase 0 (if starting new client)
- Run: /ipcc status (to check current progress)
```

## Expected Output (Failures)

```
🔍 IPCC BMAD Pack - Workspace Validation

Validating: /Users/yourname/IPCC-Clients/broken-client

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DIRECTORY STRUCTURE:

✅ .ipcc directory
❌ .ipcc/client.json NOT FOUND
✅ .ipcc/control_register.csv
✅ .ipcc/audit_log.csv
✅ User Uploads directory
❌ Documentation/IN PROCESS directory NOT FOUND
✅ Documentation/COMPLETED directory

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 RESULTS: 5 passed, 2 failed

❌ Workspace validation FAILED

ISSUES FOUND:

1. Missing: .ipcc/client.json
   Impact: Client metadata not available
   Fix: Re-run /ipcc init OR manually create client.json

2. Missing: Documentation/IN PROCESS directory
   Impact: Cannot create draft documents
   Fix: mkdir -p "Documentation/IN PROCESS"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RECOMMENDATIONS:

Run: /ipcc init to reinitialize workspace
OR
Manually fix issues above
```

## Validation Checks Detail

### Directory Structure Checks

**Required Directories**:
- `.ipcc/` - Configuration and governance files
- `User Uploads/` - Client uploads documents here
- `Documentation/IN PROCESS/` - Draft documents
- `Documentation/COMPLETED/` - Finalized documents

**Optional Directories** (created during workflow):
- `Documentation/IN PROCESS/phase_{0-9}/` - Phase-specific drafts
- `Documentation/COMPLETED/phase_{0-9}/` - Phase-specific finals

### Configuration File Checks

**.ipcc/client.json**:
```json
{
  "slug": "client-slug",
  "name": "Client Full Name Ltd",
  "workspaceDir": "/path/to/workspace",
  "created": "2025-01-15T10:30:00Z",
  "updated": "2025-01-20T15:45:00Z"
}
```

Required fields:
- `slug` - Client identifier (lowercase, no spaces)
- `name` - Official client name
- `workspaceDir` - Full path to workspace
- `created` - ISO 8601 timestamp

**.ipcc/control_register.csv**:
```csv
timestamp,client,phase,document,agent,status,reviewer,decision,deviations,notes,hash
```

Must have header row.

**.ipcc/supabase.json** (optional):
```json
{
  "url": "https://xyz.supabase.co",
  "anonKey": "eyJ..."
}
```

### Integrity Checks

**File Permissions**:
- `.ipcc/` directory readable
- Configuration files readable
- Upload directories writable
- Documentation directories writable

**Data Integrity**:
- JSON files parse correctly
- CSV files have proper headers
- No corrupted files

## Common Issues

### Issue: "Not in client workspace"

```
❌ Current directory is not an IPCC client workspace

Current: /Users/yourname/Documents
Expected: Directory with .ipcc/ subdirectory

FIX:
1. cd /path/to/client-workspace
2. OR run /ipcc init to create new workspace
```

### Issue: "client.json invalid JSON"

```
❌ .ipcc/client.json contains invalid JSON

Error: Unexpected token } at position 45

FIX:
1. Open .ipcc/client.json in editor
2. Fix JSON syntax error
3. OR delete and re-run /ipcc init
```

### Issue: "Missing required field"

```
❌ .ipcc/client.json missing required field: slug

FIX:
Add "slug" field to client.json:
{
  "slug": "client-slug",
  "name": "Client Name Ltd",
  ...
}
```

## Advanced Validation

### Validate Specific Phase Documents

```bash
# Check Phase 1 document structure
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" \
  --client-dir . \
  --phase 1
```

### Validate Governance Files

```bash
# Check control register integrity
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" \
  --client-dir . \
  --check-governance
```

## Repair Recommendations

### Reinitialize Workspace (Safe)

If validation fails severely:

```bash
# Backup existing data
cp -r . ../client-backup

# Reinitialize
cd ..
rm -rf client-slug
/ipcc init

# Restore documents
cp -r ../client-backup/Documentation ./client-slug/
cp -r ../client-backup/User\ Uploads ./client-slug/
```

### Manual Repair (Advanced)

```bash
# Create missing directories
mkdir -p ".ipcc"
mkdir -p "User Uploads"
mkdir -p "Documentation/IN PROCESS"
mkdir -p "Documentation/COMPLETED"

# Create minimal client.json
cat > .ipcc/client.json <<EOF
{
  "slug": "client-slug",
  "name": "Client Name Ltd",
  "workspaceDir": "$(pwd)",
  "created": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
}
EOF

# Create empty control register
echo "timestamp,client,phase,document,agent,status,reviewer,decision,deviations,notes,hash" > .ipcc/control_register.csv

# Create empty audit log
echo "timestamp,event,user,details,hash" > .ipcc/audit_log.csv

# Validate
/ipcc validate
```

---

**Execute now: Run validation tool and report workspace integrity status.**
