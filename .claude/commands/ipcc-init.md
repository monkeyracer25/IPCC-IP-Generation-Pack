# IPCC Initialize - Create New Client Workspace

Initialize a new client workspace with complete directory structure and metadata.

## Purpose

This command creates a new client workspace with all required directories, configuration files, and governance structures. This is typically the FIRST command you run for any new client.

## What This Does

1. Prompts for client information
2. Creates workspace directory structure
3. Initializes `.ipcc/` configuration directory
4. Creates control register and audit log
5. Sets up Supabase integration (optional)

## Execution

**IMPORTANT**: This command wraps the CLI tool `bin/install.js`. Before executing slash command, check if user is in client directory or needs to create new workspace.

### If Creating New Workspace:

```bash
# Run the CLI installer
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/install.js"
```

The installer will prompt for:
1. **Client slug**: Lowercase identifier (e.g., "acme-co")
2. **Client full name**: Official name (e.g., "Acme Corporation Ltd")
3. **Workspace directory**: Where to create workspace (or current directory)
4. **Supabase URL**: Optional integration (press Enter to skip)
5. **Supabase API key**: Optional integration (press Enter to skip)

### What Gets Created:

```
client-slug/
├── User Uploads/              # Client uploads documents here
├── Documentation/
│   ├── IN PROCESS/           # Work-in-progress documents
│   └── COMPLETED/            # Finalized, approved documents
└── .ipcc/
    ├── client.json           # Client metadata
    ├── supabase.json         # Integration config (if provided)
    ├── control_register.csv  # Governance audit log
    └── audit_log.csv         # Immutable audit trail
```

## After Initialization

Once workspace is created:

1. Navigate to client directory: `cd client-slug`
2. Validate workspace: `/ipcc-validate` or `node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" --client-dir .`
3. Start Phase 0: `/ipcc phase 0`

## Example Interaction

**User**: `/ipcc init`

**AI executes**:
```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/install.js"
```

**User is prompted**:
- Client slug: `test-client`
- Client name: `Test Client Ltd`
- Directory: [Press Enter for current directory]
- Supabase URL: [Press Enter to skip]
- Supabase key: [Press Enter to skip]

**Result**:
```
✅ Client workspace initialised at /path/to/test-client

Created:
- User Uploads/ directory
- Documentation/IN PROCESS/ directory
- Documentation/COMPLETED/ directory
- .ipcc/client.json
- .ipcc/control_register.csv
- .ipcc/audit_log.csv

Next steps:
1. cd test-client
2. Upload client documents to User Uploads/
3. Run: /ipcc phase 0
```

## Validation

After initialization, validate workspace:

```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" --client-dir .
```

Expected output:
```
✅ .ipcc directory
✅ client.json
✅ control register
✅ User Uploads directory
✅ IN PROCESS directory
✅ COMPLETED directory
✅ client.json has required fields (slug, name)

📊 Results: 7 passed, 0 failed
✅ Workspace is valid!
```

## Troubleshooting

### "Command not found: node"
- Install Node.js 20+ from https://nodejs.org/

### "Permission denied"
- Check directory permissions
- Try: `mkdir client-slug && cd client-slug`

### "Directory already exists"
- Choose different client slug
- Or navigate to existing workspace and skip init

---

**Execute now: Run bin/install.js to create new client workspace.**
