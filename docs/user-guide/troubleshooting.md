# Troubleshooting Guide - IPCC BMAD Pack v6

Common issues and solutions when using the IPCC BMAD Pack.

## Table of Contents

1. [Installation Issues](#installation-issues)
2. [Client Initialization Problems](#client-initialization-problems)
3. [Phase Execution Errors](#phase-execution-errors)
4. [Governance Validation Failures](#governance-validation-failures)
5. [File and Permission Issues](#file-and-permission-issues)
6. [Supabase Integration Problems](#supabase-integration-problems)
7. [AI Assistant Integration](#ai-assistant-integration)
8. [Performance Issues](#performance-issues)

---

## Installation Issues

### Problem: "node: command not found"

**Cause**: Node.js not installed or not in PATH

**Solution**:
```bash
# Install Node.js 20+ from https://nodejs.org/
# Verify installation:
node --version
# Should show: v20.x.x or higher

# If installed but not found, add to PATH:
export PATH="/usr/local/bin:$PATH"
```

### Problem: "npm ERR! EACCES: permission denied"

**Cause**: Trying to install globally without proper permissions

**Solution** (never use `sudo`):
```bash
# Configure npm to use user directory:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Now retry installation:
npm install -g @monkeyracer25/ipcc-bmad-v6
```

### Problem: "validation failed: config.yaml not found"

**Cause**: Wrong directory or corrupted installation

**Solution**:
```bash
# Navigate to pack root:
cd IPCC-BMAD-PACK

# Verify structure:
ls -la
# Should see: config.yaml, agents/, flows/, templates/, governance/

# If config.yaml missing, restore:
git checkout config.yaml
# or reinstall the pack
```

---

## Client Initialization Problems

### Problem: Client directory already exists

**Error**: `Client directory 'acme-co' already exists`

**Solution**:
```bash
# Option 1: Use different slug
ipcc-install  # Choose different slug like "acme-co-2"

# Option 2: Remove existing (careful - deletes all data!)
rm -rf acme-co
ipcc-install

# Option 3: Continue with existing
cd acme-co
# Existing structure is preserved
```

### Problem: Invalid client slug format

**Error**: `Invalid client slug. Use lowercase letters, numbers, and hyphens only.`

**Solution**:
```bash
# ❌ Wrong: "Acme Co", "acme_co", "acme.co"
# ✅ Correct: "acme-co", "acme-corporation", "acme123"

# Slugs must:
# - Be lowercase
# - Use hyphens (not spaces or underscores)
# - Contain only letters, numbers, hyphens
# - Start with a letter
```

### Problem: Supabase credentials rejected

**Error**: `Supabase authentication failed`

**Solution**:
```bash
# Verify credentials at: https://app.supabase.com/project/YOUR_PROJECT/settings/api

# Check format:
# URL: https://YOUR_PROJECT.supabase.co (no trailing slash)
# Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Test connection:
curl https://YOUR_PROJECT.supabase.co/rest/v1/ \
  -H "apikey: YOUR_ANON_KEY"

# Should return: {"message":"..."}

# If still failing, skip Supabase (work locally):
ipcc-install  # Leave Supabase fields empty
```

---

## Phase Execution Errors

### Problem: "Required files not found in User Uploads/"

**Error**: `Phase 0 requires meeting recordings. No files found in User Uploads/`

**Solution**:
```bash
# Check what's expected:
cd acme-co
ls "User Uploads/"

# Upload required files:
# For Phase 0: meeting recordings, transcripts, KYC documents
# For Phase 1: business plans, product specs
# etc.

# Verify files are in correct location:
ls -la "User Uploads/"

# Retry phase:
/ipcc phase 0
```

### Problem: Phase generates incomplete documents

**Cause**: Insufficient input data or AI context limits

**Solution**:
1. **Provide more detailed inputs**: Add comprehensive notes, examples, context
2. **Break into smaller chunks**: Process complex sections separately
3. **Use Enhanced templates**: `/ipcc phase X --enhanced` for complex cases
4. **Review and supplement**: Edit generated documents to add missing details
5. **Re-run with additional context**: Add more files to User Uploads/ and retry

### Problem: "Cannot proceed: previous phase not completed"

**Error**: `Phase 1 requires Phase 0 to be completed first`

**Solution**:
```bash
# Check phase status:
/ipcc status

# Complete missing phases:
/ipcc complete phase 0
# (after reviewing and approving documents)

# Then proceed:
/ipcc phase 1
```

---

## Governance Validation Failures

### Problem: "BLOCKED: No IOM personnel named"

**Error**: `Governance validation failed: No Isle of Man personnel identified for DEMPE functions`

**Why it matters**: DEMPE functions must be performed by named IOM individuals. This is non-negotiable for substance compliance.

**Solution**:
1. Open the blocked document in `IN PROCESS/`
2. Add specific IOM personnel:
   ```
   ✅ CORRECT:
   "DEMPE Development function performed by Dr. Sarah Mitchell (IOM CTO,
   employed by IPCC Isle of Man, based in Douglas office)"

   ❌ WRONG:
   "Development performed by the IOM team"  # Too vague
   ```
3. Ensure each DEMPE function has named IOM person
4. Retry: `/ipcc complete phase X`

### Problem: "BLOCKED: Transfer language detected"

**Error**: `Document contains 'transfer IP' language - this contradicts IPCC creation model`

**Why it matters**: Transferring existing UK IP to IOM triggers CFC "high-risk IP company" classification. IPCC creates NEW IP, not transfers.

**Solution**:
1. Find and replace transfer language:
   ```
   ❌ Remove: "transfer", "assign existing IP", "move IP offshore"
   ✅ Replace with: "create new IP", "IPCC develops", "originate in IOM"
   ```
2. Clarify model:
   ```
   "IPCC will CREATE new trademark '[Brand-X]' in Isle of Man for
   [new market/product]. UK entity's existing IP remains in UK.
   UK entity will LICENSE the new IOM-created IP."
   ```
3. Retry: `/ipcc complete phase X`

### Problem: "BLOCKED: No commercial purpose documented"

**Error**: `GAAR defence requires commercial purpose beyond tax planning`

**Why it matters**: UK GAAR (General Anti-Abuse Rule) disallows structures with no commercial purpose. Must demonstrate business rationale.

**Solution**:
1. Add "Commercial Purpose" section to document
2. Include specific business drivers:
   - Customer requirements (e.g., "Enterprise clients require IP warranties")
   - Market expansion (e.g., "EU market entry requires local brand registration")
   - Financing needs (e.g., "IP-backed lending for growth capital")
   - Partnership opportunities (e.g., "Licensing revenue from Channel partners")
   - Competitive necessity (e.g., "Competitors have strong IP portfolios")
3. Quantify benefits:
   ```
   "Commercial rationale: EU expansion represents £5M incremental revenue
   opportunity. Registered EU trademark required to compete with established
   players [Competitor A, B] and secure partnership with [Partner X] worth
   £2M annually."
   ```
4. Retry: `/ipcc complete phase X`

### Problem: "BLOCKED: Insufficient substance evidence"

**Error**: `IOM Economic Substance Requirements not met - no evidence of premises, people, process, or proof`

**Solution**:
Add the "4 Ps" of IOM substance:

**People**: Named IOM personnel with roles and budgets
**Premises**: IOM office address and facilities description
**Process**: IOM operational activities and decision-making
**Proof**: Evidence collection plan (board minutes, timesheets, photos)

Example:
```markdown
## IOM Substance Evidence

### People
- Dr. Sarah Mitchell, CTO (IOM resident, full-time, £120k p.a.)
- James O'Brien, IP Manager (IOM resident, full-time, £80k p.a.)
- Budget: £250k annually for IOM DEMPE staff

### Premises
- Office: Suite 301, 1-5 Derby Square, Douglas, Isle of Man, IM1 2LY
- 150 sqm dedicated office space with R&D lab
- Lease: 3-year term, £30k p.a.

### Process
- Quarterly IOM board meetings (minimum 4 per year)
- IP development decisions made by IOM CTO
- R&D activities performed in IOM facilities
- IP registration and maintenance managed from IOM

### Proof
- Board minutes with attendance records
- Timesheets for IOM staff
- Photos of IOM office and team
- IP filing documents showing IOM ownership
- Bank statements showing IOM expenses
```

Retry: `/ipcc complete phase X`

---

## File and Permission Issues

### Problem: "Permission denied" when writing to Documentation/

**Solution**:
```bash
# Fix permissions on client directory:
chmod -R u+w acme-co/Documentation/

# Verify:
ls -la acme-co/Documentation/
# Should show: drwxr-xr-x (writable by user)
```

### Problem: Files appear in wrong directory

**Cause**: Working directory confusion

**Solution**:
```bash
# Always verify you're in client directory:
pwd
# Should show: /path/to/acme-co

# If in wrong location:
cd /path/to/acme-co

# Verify structure:
ls -la
# Should show: User Uploads/, Documentation/, .ipcc/

# Move misplaced files:
mv /wrong/location/*.md "Documentation/IN PROCESS/phase_X/"
```

### Problem: Cannot find completed documents

**Solution**:
```bash
# Completed documents move to COMPLETED/ after phase completion:
cd acme-co
find Documentation/COMPLETED/ -name "*.md"

# If not there, check IN PROCESS:
find Documentation/IN\ PROCESS/ -name "*.md"

# Phase may not be completed yet - run:
/ipcc complete phase X
```

---

## Supabase Integration Problems

### Problem: "Supabase sync failed"

**Error**: `Failed to sync to Supabase: connection timeout`

**Solution**:
```bash
# Test Supabase connection:
curl -v https://YOUR_PROJECT.supabase.co/rest/v1/ \
  -H "apikey: YOUR_ANON_KEY"

# Check status:
# - Project paused? Unpause at https://app.supabase.com
# - Network firewall blocking? Allow supabase.co domain
# - API key expired? Regenerate in project settings

# Work locally if Supabase unavailable:
# Disable sync in .ipcc/supabase.json:
echo '{"enabled": false}' > .ipcc/supabase.json
```

### Problem: "Row Level Security policy violated"

**Error**: `Supabase RLS policy: user not authorized`

**Solution**:
```bash
# Option 1: Use service role key (admin access)
# In .ipcc/supabase.json:
{
  "url": "...",
  "key": "SERVICE_ROLE_KEY_HERE",  # Not anon key
  "use_service_role": true
}

# Option 2: Disable RLS for development (not recommended for production)
# In Supabase dashboard: Table settings → RLS → Disable

# Option 3: Update RLS policies to allow operations
```

---

## AI Assistant Integration

### Problem: Slash commands not recognized

**Error**: Claude Code shows "Unknown command: /ipcc"

**Solution**:
```bash
# Verify slash commands directory exists:
ls -la .claude/commands/
# Should show: ipcc.sh, ipcc-*.sh files

# Make executable:
chmod +x .claude/commands/*.sh

# Add to Claude Code settings:
# Preferences → Slash Commands → Add Path → /path/to/IPCC-BMAD-PACK/.claude/commands/

# Restart Claude Code

# Test:
/ipcc help
```

### Problem: AI generates incorrect document format

**Cause**: AI not following template structure

**Solution**:
1. **Use explicit templates**: Specify template path in prompt
2. **Provide examples**: Reference `examples/` directory
3. **Check YAML headers**: Ensure agent prompts include required headers
4. **Manual correction**: Edit generated documents to match expected format
5. **Report**: If persistent, report as bug with example

---

## Performance Issues

### Problem: Phase execution is very slow

**Causes and Solutions**:

**Large input files**:
```bash
# Compress or split large files
# PDFs: Use lower resolution
# Videos: Provide transcript instead
# Limit file sizes to <50MB each
```

**Too many files in User Uploads/**:
```bash
# Organize into subdirectories
mkdir "User Uploads/phase_0/"
mkdir "User Uploads/phase_1/"
# Move phase-specific files to appropriate dirs
```

**Low system memory**:
```bash
# Check available memory:
free -h  # Linux
vm_stat # macOS

# Close other applications
# Increase Node.js memory:
export NODE_OPTIONS="--max-old-space-size=4096"  # 4GB
```

**Network latency (Supabase)**:
```bash
# Disable Supabase sync for better performance:
echo '{"enabled": false}' > .ipcc/supabase.json

# Work locally, sync manually later
```

### Problem: Documents take long to generate

**Expected times** (vary by complexity and AI speed):
- Phase 0: 5-15 minutes
- Phase 1: 15-30 minutes
- Phase 2-3: 30-60 minutes
- Phase 4-5: 60-120 minutes
- Phase 6-9: 15-45 minutes

**If significantly slower**:
- Check AI assistant connectivity
- Reduce input file sizes
- Use Standard templates (not Enhanced) for simple cases
- Break complex phases into smaller chunks

---

## Emergency Recovery

### Problem: Corrupted client directory

**Solution**:
```bash
# If git-enabled:
cd acme-co
git status
git restore .  # Restore all files
git clean -fd  # Remove untracked files

# If no git, restore from backup:
cp -r acme-co.backup/ acme-co/

# If no backup, reinitialize:
# (Only do this if data is lost!)
mv acme-co acme-co.broken
ipcc-install  # Create fresh client dir
# Manually recover any salvageable files from acme-co.broken/
```

### Problem: Lost work after crash

**Prevention**:
```bash
# Enable auto-commit (recommended):
cd acme-co
git init
git add .
git commit -m "Initial commit"

# Add git hook for auto-backup:
echo '#!/bin/bash
git add -A
git commit -m "Auto-backup $(date)"' > .git/hooks/post-checkout
chmod +x .git/hooks/post-checkout
```

**Recovery**:
```bash
# Check git history:
git log --oneline
git reflog  # Shows all commits, even "lost" ones

# Restore previous version:
git checkout <commit-hash>
```

---

## Getting Additional Help

### Self-Help Resources

1. **Search documentation**: `grep -r "your issue" docs/`
2. **Check examples**: `examples/` directory has complete sample projects
3. **Review Bible.md**: `docs/reference/bible.md` for DEMPE guidance
4. **Validate setup**: `npm run validate-all`

### Community Support

1. **GitHub Issues**: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues
   - Search existing issues first
   - Provide full error messages
   - Include system info: Node version, OS, pack version

2. **GitHub Discussions**: For questions, not bugs

3. **Documentation**: `docs/` directory for comprehensive guides

### Professional Support

For enterprise support, contact: support@ipcc.com

---

## Diagnostic Commands

Run these to gather information for support requests:

```bash
# System information:
node --version
npm --version
git --version

# Pack validation:
npm run validate-all

# Client directory structure:
cd acme-co
tree -L 3 -a  # or: find . -type f | head -50

# Recent errors:
tail -100 .ipcc/audit_log.csv

# Governance status:
cat .ipcc/control_register.csv | tail -10
```

Include output when reporting issues.

---

**Still stuck?** Open an issue with full details: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues/new
