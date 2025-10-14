# IPCC BMAD Pack v6 - Production Readiness Checklist

**For New IPCC Staff Members - Complete Setup Verification**

This checklist ensures the IPCC BMAD Pack is correctly installed and ready for production use with new clients.

---

## ✅ Pre-Flight Checklist (Complete Before First Client)

### 1. System Requirements

- [ ] **Node.js 20+** installed
  ```bash
  node --version  # Should show v20.x.x or higher
  ```

- [ ] **npm 10+** installed
  ```bash
  npm --version  # Should show 10.x.x or higher
  ```

- [ ] **Git** installed (optional but recommended)
  ```bash
  git --version
  ```

- [ ] **Claude Code** installed and configured
  - Download from: https://claude.com/claude-code
  - Or compatible AI assistant with slash command support

---

### 2. Pack Installation

- [ ] **Pack directory** exists
  ```bash
  cd "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6"
  pwd  # Confirm you're in the correct directory
  ```

- [ ] **Dependencies installed**
  ```bash
  npm install
  # Should complete without errors
  # Check for "added X packages" message
  ```

- [ ] **Global linking** complete (optional)
  ```bash
  npm link
  # Makes ipcc-* commands available globally
  ```

- [ ] **CLI tools** work
  ```bash
  # Test with direct node execution
  node bin/install.js --help
  node bin/governance.js --help
  node bin/validate.js --help

  # OR test global commands (if npm link worked)
  which ipcc-install
  which ipcc-governance
  which ipcc-validate
  ```

---

### 3. Slash Commands Setup (CRITICAL)

- [ ] **.claude/commands/** directory exists
  ```bash
  ls -la .claude/commands/
  # Should show 18 .md files
  ```

- [ ] **All 18 slash command files** present
  ```bash
  ls .claude/commands/ | wc -l
  # Should output: 18

  # Files should include:
  # - ipcc.md (main orchestrator)
  # - ipcc-phase-0.md through ipcc-phase-9.md (10 phase commands)
  # - ipcc-init.md
  # - ipcc-complete.md
  # - ipcc-status.md
  # - ipcc-governance-check.md
  # - ipcc-assemble.md
  # - ipcc-validate.md
  # - ipcc-help.md
  ```

- [ ] **Slash commands work in Claude Code**
  - Open Claude Code
  - Navigate to pack directory
  - Type: `/ipcc help`
  - Verify: You see complete command reference
  - If not working: Restart Claude Code and try again

---

### 4. Repository Structure

- [ ] **All required directories** present
  ```bash
  # Check core directories exist
  ls -d agents/ flows/ templates/ governance/ docs/ bin/
  # All should exist without errors
  ```

- [ ] **All 33 agent files** present
  ```bash
  find agents/ -name "*.md" | wc -l
  # Should output: 33
  ```

- [ ] **All 10 phase flows** present
  ```bash
  ls flows/phase_*.md | wc -l
  # Should output: 10
  ```

- [ ] **config.yaml** exists and valid
  ```bash
  cat config.yaml | head -20
  # Should show BMAD v6 configuration
  # Check: slashPrefix: ipcc (line 15)
  ```

---

### 5. Documentation Completeness

- [ ] **README.md** includes .claude setup section
  ```bash
  grep -n "CRITICAL: Claude Code Setup" README.md
  # Should find the section at line ~17
  ```

- [ ] **INSTALL.md** exists
  ```bash
  wc -l INSTALL.md
  # Should show ~370+ lines
  ```

- [ ] **QUICKSTART.md** exists
  ```bash
  wc -l QUICKSTART.md
  # Should show ~150+ lines
  ```

- [ ] **HOW_TO_USE.md** exists
  ```bash
  wc -l docs/user-guide/HOW_TO_USE.md
  # Should show ~430+ lines
  ```

---

### 6. Test Workflow (Dry Run)

- [ ] **Create test client workspace**
  ```bash
  # Run installer
  node bin/install.js

  # Provide test data:
  # Slug: test-client
  # Name: Test Client Ltd
  # Directory: /tmp/test-client (or similar temp location)
  # Supabase: [Skip - press Enter twice]
  ```

- [ ] **Validate test workspace**
  ```bash
  cd /tmp/test-client  # Or wherever you created it
  node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js" --client-dir .
  # Should show: ✅ Workspace is valid!
  ```

- [ ] **Test Phase 0 in Claude Code**
  ```bash
  cd /tmp/test-client
  # In Claude Code, type: /ipcc phase 0
  # Should spawn 3 agents and create draft documents
  ```

- [ ] **Clean up test workspace**
  ```bash
  rm -rf /tmp/test-client
  ```

---

## ✅ Production Readiness Verification

### Final Checks Before Going Live

- [ ] **All checklist items above** completed
- [ ] **You understand the 10-phase workflow**
- [ ] **You understand HITL governance gates**
- [ ] **You understand DEMPE requirements** (all in IOM)
- [ ] **You know how to use `/ipcc help`** for command reference
- [ ] **You have read** INSTALL.md, QUICKSTART.md, HOW_TO_USE.md
- [ ] **You have reviewed** docs/reference/bible.md for DEMPE principles

---

## ✅ First Client Readiness

### Before Your First Real Client

- [ ] **Client intake materials** prepared
  - Client questionnaire ready
  - NDA signed
  - Engagement letter ready

- [ ] **Workspace location** decided
  ```bash
  # Recommended structure:
  mkdir -p ~/IPCC-Clients/
  # Each client gets own directory: ~/IPCC-Clients/client-slug/
  ```

- [ ] **Supabase integration** (optional)
  - Supabase project created (if using)
  - API keys available
  - Database ready

- [ ] **IOM personnel** roster available
  - Named IOM staff with roles
  - IOM addresses for all personnel
  - Contact information

---

## 🚀 You're Production Ready!

If all items above are checked, you're ready to:

1. Create first client workspace: `/ipcc init`
2. Start Phase 0: `/ipcc phase 0`
3. Follow the 10-phase workflow
4. Deliver compliant IP documentation

---

## 🆘 If Any Checklist Item Failed

### Slash Commands Missing

**Problem**: `.claude/commands/` directory empty or missing

**Solution**:
- Verify you cloned the complete repository
- Check git status: `git status`
- If files missing, re-clone repository or contact support

### Commands Don't Work in Claude Code

**Problem**: `/ipcc` commands not recognized

**Solution**:
1. Verify Claude Code is running
2. Confirm you're in the pack directory: `pwd`
3. Restart Claude Code
4. Check `.claude/commands/` files have .md extension (not .txt)
5. Try: `/ipcc help` (lowercase)

### CLI Tools Not Found

**Problem**: `ipcc-install` command not found

**Solution**:
```bash
# Use direct node execution instead:
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/install.js"
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/governance.js"
node "/Users/Jonny/IPCC/IPCC BMAD/IPCC-BMAD-V6/bin/validate.js"
```

### Dependencies Installation Failed

**Problem**: `npm install` errors

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# If permission errors, fix npm permissions (see INSTALL.md)
```

### Node Version Too Old

**Problem**: Node.js < 20.0.0

**Solution**:
```bash
# Install Node 20+ using nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
# Close and reopen terminal
nvm install 20
nvm use 20
node --version  # Verify v20.x.x
```

---

## 📞 Support

If issues persist after troubleshooting:

1. **Check** INSTALL.md "Common Issues" section
2. **Review** documentation in `docs/` directory
3. **Run** validation: `npm test` (if available)
4. **Contact** IPCC technical support
5. **Report** issues at: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues

---

## 📋 Quick Reference

**Essential Commands**:
```bash
# Verify setup
ls .claude/commands/
node bin/install.js --help

# Create client
/ipcc init

# Validate workspace
/ipcc validate

# Check status
/ipcc status

# Run phase
/ipcc phase 0

# Get help
/ipcc help
```

---

**VERSION**: 2.0.0 | **BMAD**: v6.0.0-alpha.0 | **STATUS**: ✅ Production Ready
**LAST UPDATED**: 2025-01-14

---

## ✅ Final Sign-Off

**I confirm that**:
- [ ] All checklist items completed
- [ ] Test client workflow successful
- [ ] All documentation reviewed
- [ ] Ready for first production client

**Name**: ________________
**Date**: ________________
**First Client**: ________________

---

**🎉 Welcome to the IPCC BMAD Pack v6! You're ready for production.**
