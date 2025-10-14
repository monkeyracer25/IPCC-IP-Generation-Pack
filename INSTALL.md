# IPCC BMAD Pack v6 - Installation Guide for Complete Beginners

This guide assumes **zero prior knowledge**. Follow each step exactly as written.

---

## What You're Installing

The IPCC BMAD Pack is a tool that helps you create compliant IP documentation for Isle of Man structures. Think of it as a sophisticated document generator with built-in compliance checks.

---

## Prerequisites (Do This First!)

### Step 1: Check if Node.js is Installed

Open your **Terminal** (Mac/Linux) or **Command Prompt** (Windows) and type:

```bash
node --version
```

**What you should see:**
- ✅ Something like `v20.0.0` or higher = **GOOD! Skip to Step 3**
- ❌ `command not found` or version less than v20 = **Continue to Step 2**

### Step 2: Install Node.js (If Needed)

**Option A: Using NVM (Recommended for Developers)**

```bash
# Install NVM (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Close and reopen your terminal, then:
nvm install 20
nvm use 20

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x or higher
```

**Option B: Direct Download (Easier for Non-Developers)**

1. Go to https://nodejs.org/
2. Download the **LTS version** (20.x.x or higher)
3. Run the installer
4. Restart your terminal
5. Verify: `node --version` should show v20.x.x

### Step 3: Choose Your Installation Method

You have **two options**:

- **Option A**: Install from source (local development)
- **Option B**: Install as global package (simpler, but requires GitHub Packages access)

**We recommend Option A for now** since Option B requires GitHub authentication setup.

---

## Option A: Install from Source (Recommended)

### Step 1: Download the Code

```bash
# Navigate to where you want to keep the pack
cd ~/Documents  # Or any location you prefer

# Clone the repository
git clone https://github.com/monkeyracer25/IPCC-BMAD-PACK.git

# Navigate into the v6 directory
cd IPCC-BMAD-PACK
```

### Step 2: Install Dependencies

```bash
# Make sure you're in the IPCC-BMAD-V6 directory
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"  # Adjust path as needed

# Install required packages
npm install

# This will take 30-60 seconds and show progress
```

### Step 3: Link the Package Globally

This makes the `ipcc-install` command available everywhere on your computer:

```bash
npm link
```

**What this does:** Creates global shortcuts so you can type `ipcc-install` from any directory.

### Step 4: Verify Installation

```bash
# Check if commands are available
which ipcc-install
which ipcc-governance
which ipcc-validate

# You should see paths like:
# /usr/local/bin/ipcc-install
# /usr/local/bin/ipcc-governance
# /usr/local/bin/ipcc-validate
```

### Step 5: Verify Slash Commands (CRITICAL for Claude Code)

**The pack includes 18 slash commands for use in Claude Code.**

```bash
# Check slash commands are present
ls -la .claude/commands/

# You should see 18 .md files:
# ipcc.md, ipcc-phase-0.md through ipcc-phase-9.md,
# ipcc-init.md, ipcc-complete.md, ipcc-status.md,
# ipcc-governance-check.md, ipcc-assemble.md,
# ipcc-validate.md, ipcc-help.md
```

**Test in Claude Code:**

1. Open Claude Code
2. Navigate to pack directory: `cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"`
3. Type: `/ipcc help`
4. You should see complete command reference

**If slash commands don't work:**
- Ensure `.claude/commands/` directory exists
- Ensure all 18 .md files are present
- Restart Claude Code
- Verify you're in the pack root directory

**✅ If you see the help message, slash commands are working!**

---

## Option B: Install as Global Package (Alternative Method)

**⚠️ This method requires GitHub Packages authentication. Only use if you have access.**

### Step 1: Configure npm for GitHub Packages

Create or edit `~/.npmrc`:

```bash
echo "@monkeyracer25:registry=https://npm.pkg.github.com" >> ~/.npmrc
echo "//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN" >> ~/.npmrc
```

Replace `YOUR_GITHUB_TOKEN` with your GitHub Personal Access Token (with `read:packages` permission).

### Step 2: Install the Package

```bash
npm install -g @monkeyracer25/ipcc-bmad-v6
```

---

## Using the Pack (Same for Both Options)

### Create Your First Client Workspace

```bash
# Run the installer
ipcc-install
```

**You'll be asked for:**

1. **Client slug** (example: `acme-co`)
   - Use lowercase, no spaces, hyphens allowed
   - Example: `acme-co`, `bigcorp-ltd`, `startup-inc`

2. **Client full name** (example: `Acme Corporation Ltd`)
   - The official legal name
   - Example: `Acme Corporation Ltd`, `Big Corp Holdings Inc`

3. **Workspace directory** (example: `/Users/yourname/IPCC-Clients/acme-co`)
   - Where to create the client folder
   - Press Enter to use current directory
   - Or provide full path: `/Users/yourname/Projects/acme-co`

4. **Supabase URL** (optional, press Enter to skip)
   - Only needed if integrating with Supabase database
   - Example: `https://abcdefg.supabase.co`

5. **Supabase API key** (optional, press Enter to skip)
   - Only needed if integrating with Supabase
   - Example: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### What Gets Created

After running `ipcc-install`, you'll have:

```
acme-co/
├── User Uploads/              # Put client documents here
├── Documentation/
│   ├── IN PROCESS/           # Your work-in-progress documents
│   └── COMPLETED/            # Finalized, approved documents
└── .ipcc/
    ├── client.json           # Client metadata
    ├── supabase.json         # Integration config (if provided)
    ├── control_register.csv  # Governance audit log
    └── iom_personnel.json    # IOM substance evidence template
```

### Validate Your Workspace

```bash
# Navigate to your client directory
cd acme-co  # Or whatever you named it

# Run validation
ipcc-validate --client-dir .
```

**Expected output:**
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

---

## Common Issues and Solutions

### Issue 1: "command not found: ipcc-install"

**Cause:** The package isn't linked globally or npm's bin directory isn't in your PATH.

**Solutions:**

1. **Try using npx instead:**
   ```bash
   cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
   npx ipcc-install
   ```

2. **Or use node directly:**
   ```bash
   cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
   node bin/install.js
   ```

3. **Re-link the package:**
   ```bash
   cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
   npm unlink
   npm link
   ```

### Issue 2: "node: No such file or directory"

**Cause:** Node.js isn't installed or not in PATH.

**Solution:** Go back to Prerequisites Step 1 and install Node.js.

### Issue 3: "npm ERR! code EACCES"

**Cause:** Permission issues.

**Solution:** Use sudo (not recommended) or fix npm permissions:

```bash
# Fix npm permissions (recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc  # or ~/.zshrc
source ~/.bashrc  # or source ~/.zshrc
```

Then try installation again.

### Issue 4: "Error: Cannot find module 'inquirer'"

**Cause:** Dependencies not installed.

**Solution:**

```bash
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
npm install
```

### Issue 5: "Template not found" when running governance commands

**Cause:** Governance template files missing.

**Solution:**

```bash
# Check if governance directory exists
ls -la "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/governance/"

# If missing, copy from original pack
cp -r "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-PACK/expansion-pack/governance/" \
      "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/governance/"
```

---

## Quick Reference Card

### Installation Commands

```bash
# Check prerequisites
node --version   # Should be v20.0.0+
npm --version    # Should be 10.0.0+

# Install from source
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
npm install
npm link

# Verify installation
which ipcc-install
```

### Usage Commands

```bash
# Create new client workspace
ipcc-install

# Validate workspace
ipcc-validate --client-dir /path/to/client

# Generate governance cover sheet
ipcc-governance coversheet --client-dir /path/to/client --doc document.md --phase 1

# Add control register entry
ipcc-governance log --client-dir /path/to/client --doc document.md --phase 1 --agent agent-name
```

### Alternative Usage (If global commands don't work)

```bash
# Using npx
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
npx ipcc-install

# Using node directly
cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
node bin/install.js
node bin/governance.js coversheet --client-dir . --doc test.md
node bin/validate.js --client-dir .
```

---

## Next Steps

Once installation is complete and validated:

1. **Read HOW_TO_USE.md** for complete workflow guidance
2. **Review Bible.md** for DEMPE principles and compliance requirements
3. **Start Phase 0** with your first client using Claude Code slash commands

---

## Getting Help

- **Installation Issues**: Check "Common Issues" section above
- **Usage Questions**: See HOW_TO_USE.md
- **GitHub Issues**: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues
- **Documentation**: All docs in `/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/docs/`

---

## What You Just Installed

- ✅ **33 specialized agents** for IP documentation
- ✅ **10-phase workflow** with governance gates
- ✅ **Compliance frameworks** (GAAR, CFC, DPT, BEPS, ESR)
- ✅ **Automated governance** (cover sheets, control register)
- ✅ **Document templates** (standard and enhanced versions)
- ✅ **CLI tools** (installer, governance, validator)

**You're ready to create compliant IP documentation!**
