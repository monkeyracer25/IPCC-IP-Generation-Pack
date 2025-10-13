# Installation Guide - IPCC BMAD Pack v6

Complete installation instructions for the IPCC BMAD Pack on macOS, Linux, and Windows.

## System Requirements

### Minimum Requirements

- **Operating System**: macOS 10.15+, Ubuntu 20.04+, Windows 10+
- **Node.js**: 20.0.0 or higher (required)
- **npm**: 10.0.0 or higher
- **Memory**: 4GB RAM minimum, 8GB recommended
- **Disk Space**: 500MB for pack + 1GB per client project
- **AI Assistant**: Claude Code or compatible AI with slash command support

### Recommended Setup

- **Node.js**: 20.x LTS (latest stable)
- **Memory**: 16GB RAM for large client projects
- **Storage**: SSD for faster file operations
- **Display**: 1920x1080+ for comfortable document editing
- **Internet**: Stable connection for Supabase sync (optional)

## Installation Methods

### Method 1: NPM Package (Recommended)

```bash
# Install globally
npm install -g @monkeyracer25/ipcc-bmad-v6

# Verify installation
ipcc-install --version

# Should output: 2.0.0 or higher
```

**Pros**: Clean, updates easily, globally accessible
**Cons**: Requires npm registry access

### Method 2: GitHub Clone (Development)

```bash
# Clone the repository
git clone https://github.com/monkeyracer25/IPCC-BMAD-PACK.git
cd IPCC-BMAD-PACK

# Switch to v2 branch (new clean version)
git checkout v2

# Install dependencies
npm install

# Verify installation
npm run validate

# Expected output: All validation checks pass ✅
```

**Pros**: Full source access, easy to customize, latest features
**Cons**: Manual updates, requires git knowledge

### Method 3: Downloaded Archive

```bash
# Download from GitHub Releases
# https://github.com/monkeyracer25/IPCC-BMAD-PACK/releases/tag/v2.0.0

# Extract archive
unzip IPCC-BMAD-PACK-v2.0.0.zip
cd IPCC-BMAD-PACK-v2.0.0

# Install dependencies
npm install

# Verify installation
npm run validate
```

**Pros**: No git required, specific version control
**Cons**: Manual updates, larger download

## Node.js Version Management

The pack requires Node.js 20+. Use nvm (Node Version Manager) for easy version switching:

### Install nvm

**macOS/Linux:**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

**Windows:**
Download nvm-windows from https://github.com/coreybutler/nvm-windows/releases

### Use Correct Node Version

The pack includes `.nvmrc` file:

```bash
# Navigate to pack directory
cd IPCC-BMAD-PACK

# Install and use Node 20
nvm install
nvm use

# Verify version
node --version
# Should output: v20.x.x
```

## Validation Checks

After installation, run comprehensive validation:

```bash
npm run validate-all
```

This checks:
- ✅ Node.js version (must be 20+)
- ✅ config.yaml structure and syntax
- ✅ All 33 agents present with correct metadata
- ✅ All 10 flows present and complete
- ✅ All 28 templates present
- ✅ Governance framework complete
- ✅ File permissions correct
- ✅ Dependencies installed

**Expected output:**
```
✅ Node version: 20.x.x (valid)
✅ config.yaml: Valid YAML, all sections present
✅ Agents: 33/33 found, all IDs match config
✅ Flows: 10/10 found, all phases covered
✅ Templates: 28/28 found, 6 ENHANCED variants
✅ Governance: 4/4 files present
✅ Dependencies: All packages installed

🎉 IPCC BMAD Pack v6 is ready to use!
```

## Post-Installation Setup

### 1. Create Workspace Directory

Choose where to store client projects:

```bash
# Option A: Inside pack directory
cd IPCC-BMAD-PACK
mkdir clients
cd clients

# Option B: Separate workspace (recommended)
mkdir ~/IPCC-Projects
cd ~/IPCC-Projects
```

### 2. Configure AI Assistant

**For Claude Code:**
1. Open Claude Code preferences
2. Navigate to "Slash Commands" settings
3. Add pack directory to slash command search paths:
   ```
   /path/to/IPCC-BMAD-PACK/.claude/commands/
   ```

**Verify slash commands work:**
```bash
# In Claude Code, type:
/ipcc help

# Should show: IPCC BMAD Pack v6 help menu
```

### 3. Optional: Supabase Integration

For cloud storage and team collaboration:

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Get your project credentials from:
# https://app.supabase.com/project/YOUR_PROJECT/settings/api
```

You'll need:
- Project URL: `https://YOUR_PROJECT.supabase.co`
- Anon Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- Service Role Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (optional, for admin operations)

These will be requested during client initialization.

### 4. Optional: Git Configuration

For version control of client projects:

```bash
# Configure git for IPCC work
git config --global user.name "Your Name"
git config --global user.email "your.email@ipcc.com"

# Initialize git in client directory (done automatically by installer)
# Each client gets its own git repo with .gitignore configured
```

## Troubleshooting Installation

### Issue: "node: command not found"

**Solution:**
```bash
# Install Node.js from https://nodejs.org/
# Or use nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
```

### Issue: "npm ERR! EACCES: permission denied"

**Solution:**
```bash
# Don't use sudo! Instead, configure npm to use a different directory:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Now reinstall:
npm install -g @monkeyracer25/ipcc-bmad-v6
```

### Issue: "validation failed: agents not found"

**Solution:**
```bash
# You may be in wrong directory. Navigate to pack root:
cd IPCC-BMAD-PACK

# Verify you're in correct location:
ls -la
# Should see: agents/ flows/ templates/ governance/ config.yaml

# Re-run validation:
npm run validate
```

### Issue: "slash commands not recognized in Claude Code"

**Solution:**
1. Verify pack has `.claude/commands/` directory
2. Check Claude Code settings for custom slash command paths
3. Restart Claude Code after adding paths
4. Try `/ipcc help` - if still not working, check file permissions:
   ```bash
   chmod +x .claude/commands/*.sh
   ```

### Issue: "Supabase connection failed"

**Solution:**
- Verify Supabase project is active (not paused)
- Check URL format: must be `https://YOUR_PROJECT.supabase.co`
- Regenerate anon key if expired
- Ensure network firewall allows Supabase connections
- Supabase is optional - you can work entirely locally

### Issue: "YAML parse error in config.yaml"

**Solution:**
```bash
# Validate YAML syntax:
npm run validate-config

# If corrupted, restore from git:
git checkout config.yaml

# Or re-download from GitHub
```

## Updating the Pack

### Method 1: NPM Update (Global Install)

```bash
# Check current version
ipcc-install --version

# Update to latest
npm update -g @monkeyracer25/ipcc-bmad-v6

# Verify new version
ipcc-install --version
```

### Method 2: Git Pull (Cloned Repository)

```bash
cd IPCC-BMAD-PACK

# Stash any local changes
git stash

# Pull latest from v2 branch
git pull origin v2

# Reinstall dependencies
npm install

# Restore local changes if needed
git stash pop

# Validate
npm run validate-all
```

## Uninstalling

### Global NPM Install

```bash
npm uninstall -g @monkeyracer25/ipcc-bmad-v6
```

### Cloned Repository

```bash
# Remove directory
rm -rf /path/to/IPCC-BMAD-PACK

# Remove global links (if you ran npm link)
npm unlink -g @monkeyracer25/ipcc-bmad-v6
```

**Note:** Client projects are separate - uninstalling the pack does NOT delete your client data.

## Multi-User Installation (Teams)

For teams sharing the pack:

### Option 1: Shared Network Drive

```bash
# Install pack on shared drive
cd /mnt/shared/tools/
git clone https://github.com/monkeyracer25/IPCC-BMAD-PACK.git
cd IPCC-BMAD-PACK && npm install

# Each user adds to their PATH
echo 'export PATH=/mnt/shared/tools/IPCC-BMAD-PACK/bin:$PATH' >> ~/.bashrc

# Each user maintains separate client directories
```

### Option 2: Per-User Installation with Shared Templates

```bash
# Each user installs pack
npm install -g @monkeyracer25/ipcc-bmad-v6

# Share customized templates via git
git clone https://your-company.com/ipcc-custom-templates.git
ipcc-install --templates-dir ~/ipcc-custom-templates
```

### Option 3: Docker Container (Advanced)

```bash
# Build Docker image
docker build -t ipcc-bmad-v6 .

# Run with mounted workspace
docker run -v ~/IPCC-Projects:/workspace ipcc-bmad-v6
```

(Dockerfile provided in repository)

## Environment Variables

Optional environment variables for customization:

```bash
# Set default workspace directory
export IPCC_WORKSPACE=~/IPCC-Projects

# Set Supabase credentials (avoid prompts)
export SUPABASE_URL=https://your-project.supabase.co
export SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1...

# Set default governance reviewer
export IPCC_GOVERNANCE_REVIEWER="Your Name"

# Enable debug logging
export IPCC_DEBUG=true
```

Add to `~/.bashrc` or `~/.zshrc` to persist.

## Security Considerations

### File Permissions

Installer automatically sets secure permissions:

```bash
# Client directories: restricted to owner
chmod 700 ~/IPCC-Projects/*/

# Sensitive files: read/write for owner only
chmod 600 ~/IPCC-Projects/*/.ipcc/client.json
chmod 600 ~/IPCC-Projects/*/.ipcc/supabase.json

# Control register and audit log: append-only
chmod 644 ~/IPCC-Projects/*/.ipcc/control_register.csv
chmod 644 ~/IPCC-Projects/*/.ipcc/audit_log.csv
```

### Encryption at Rest

For sensitive client data:

```bash
# Use encrypted disk volumes
# macOS: FileVault
# Linux: LUKS
# Windows: BitLocker

# Or encrypt client directories:
brew install encfs  # macOS
apt install encfs   # Linux

encfs ~/IPCC-Projects/.encrypted ~/IPCC-Projects
```

### Access Control

For shared environments:

- Use file system ACLs to restrict access
- Implement audit logging for file access
- Use Supabase Row Level Security for cloud storage
- Require authentication for all client operations

## Next Steps

✅ Installation complete! Now:

1. **Initialize your first client**: See `getting-started.md`
2. **Review documentation**: See `docs/reference/bible.md` for DEMPE guidance
3. **Run example**: Try the `examples/startup-saas/` sample project
4. **Customize**: Adapt templates to your firm's standards

## Support

- **Documentation**: Full guides in `docs/` directory
- **Issues**: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues
- **Updates**: Watch the repository for new releases
- **Community**: Join discussions on GitHub Discussions

---

**Installation complete!** You're ready to create DEMPE-compliant IP structures. 🎉
