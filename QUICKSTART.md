# IPCC BMAD Pack - 5-Minute Quickstart

Follow these exact steps. No prior knowledge required.

## Step 0: Verify Slash Commands (30 seconds)

**FIRST: Ensure slash commands are ready for Claude Code**

```bash
# Check slash commands exist
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
ls -la .claude/commands/ | wc -l

# Should show 21 (18 command files + 3 directory entries)
```

**✅ If `.claude/commands/` exists with 18 .md files, you're ready!**

**❌ If missing, contact support - slash commands required for workflow**

## Step 1: Install (2 minutes)

```bash
# Open Terminal and run these commands one by one:

# Go to the pack directory
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"

# Install
npm install

# Make commands available globally
npm link
```

**Expected result:** You should see "added X packages" and no errors.

## Step 2: Create Client Workspace (2 minutes)

```bash
# Run the installer
ipcc-install
```

**⚠️ If that doesn't work, try:** `node bin/install.js`

**Answer the prompts:**
- Client slug: `test-client`
- Client name: `Test Client Ltd`
- Directory: Press Enter (uses current directory)
- Supabase URL: Press Enter (skip)
- Supabase key: Press Enter (skip)

**Expected result:**
```
✅ Client workspace initialised at /path/to/test-client
```

## Step 3: Verify (1 minute)

```bash
# Navigate to your new client workspace
cd test-client

# Check the structure
ls -la

# You should see:
# - User Uploads/
# - Documentation/
# - .ipcc/

# Validate the workspace
ipcc-validate --client-dir .
```

**⚠️ If that doesn't work, try:**
```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" --client-dir .
```

**Expected result:**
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

## Step 4: Test Slash Commands in Claude Code (1 minute)

**CRITICAL: Verify slash commands work before starting client work**

```bash
# In Claude Code, while in test-client directory:
/ipcc help
```

**Expected result**: Complete command reference displayed

**If commands don't work:**
- Navigate back to pack directory: `cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"`
- Check `.claude/commands/` exists
- Restart Claude Code
- Try again: `/ipcc help`

**✅ Once `/ipcc help` works, you're production ready!**

## You're Done! 🎉

**What you just did:**
1. ✅ Verified slash commands present
2. ✅ Installed the IPCC BMAD Pack
3. ✅ Created a client workspace with proper structure
4. ✅ Verified workspace structure
5. ✅ Tested slash commands in Claude Code

## Next Steps

Now you can start the 10-phase workflow:

```bash
# In Claude Code (or your AI assistant), while in the test-client directory:
/ipcc phase 0
```

This will start Phase 0 (Intake & Setup) and spawn the necessary agents.

**For full workflow details:** See [HOW_TO_USE.md](./docs/user-guide/HOW_TO_USE.md)

**For production checklist:** See [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)

## Troubleshooting

### "Command not found: ipcc-install"

Use the direct node command instead:

```bash
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/install.js"
```

### "Node version too old"

Install Node.js 20+:

```bash
# Using NVM (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
# Close and reopen terminal, then:
nvm install 20
nvm use 20
```

### "Permission denied"

Fix npm permissions:

```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc  # or ~/.bashrc
source ~/.zshrc  # or source ~/.bashrc
```

### Still having issues?

See [INSTALL.md](./INSTALL.md) for comprehensive troubleshooting.

## Summary of Commands

```bash
# Installation
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
npm install && npm link

# Create client workspace
ipcc-install
# OR: node bin/install.js

# Validate workspace
ipcc-validate --client-dir /path/to/client
# OR: node bin/validate.js --client-dir /path/to/client

# Governance operations
ipcc-governance coversheet --client-dir . --doc file.md --phase 1
# OR: node bin/governance.js coversheet --client-dir . --doc file.md --phase 1
```

**That's it! You're ready to use the pack.**
