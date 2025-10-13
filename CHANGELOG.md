# Changelog

All notable changes to the IPCC BMAD Pack will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-10-13

### Added - BMAD v6 Compatibility Release

#### Core Configuration
- **config.yaml**: Comprehensive BMAD v6 configuration (387 lines)
  - All 33 agents with rich metadata (role, category, time estimates)
  - 10 phase definitions with gates and agent assignments
  - Governance configuration (control register, approvals, audit trails)
  - Compliance frameworks (GAAR, CFC, DPT, BEPS, ESR)
  - DEMPE principles codification
  - Integration configuration (Supabase, privacy, security)

#### Directory Structure
- **agents/**: Organized by category (intake, research, valuation, legal, compliance, creation, governance, management)
- **flows/**: 10 phase workflows standardized
- **templates/**: Templates by phase (standard + enhanced variants)
- **governance/**: Complete governance framework
- **docs/**: Comprehensive documentation (user-guide, reference, architecture, legal)
- **examples/**: Realistic usage examples
- **tests/**: Validation test suite
- **bin/**: CLI tools (install, governance, validate)

#### Documentation
- **README.md**: Production-ready IPCC staff guide with complete workflow
- **PRD_MULTI_SESSION_BUILD.md**: Multi-session implementation plan
- **Slash commands**: Complete documentation with examples
- **IPCC Staff Workflow**: Step-by-step guide for new client onboarding

#### Quality & Validation
- Validation test suite for agents, flows, templates, governance
- Cross-reference validation
- Legal review preparation framework
- Production readiness checklist

#### Technical Requirements
- Node.js 20.0.0+ (was 16.0.0+)
- npm 10.0.0+
- .nvmrc for version management
- BMAD v6-alpha compatibility

### Changed

#### From v1.0.0
- **Configuration format**: pack.yml → config.yaml (v6 schema)
- **Agent organization**: Flat list → Categorized by function
- **Documentation structure**: Single files → Comprehensive docs/ hierarchy
- **Validation**: Manual → Automated test suite
- **Governance**: Embedded → Standalone framework

### Deprecated
- **expansion-pack/pack.yml**: Replaced by config.yaml (will be removed in v3.0.0)

### Fixed
- Duplicate Bible.md files (consolidated to single authoritative version)
- Inconsistent agent YAML headers (standardized)
- Missing legal compliance sections (added to all agents)
- Broken cross-references (validated and corrected)

### Security
- Enhanced governance framework with audit trails
- Immutable document hashing
- GDPR/DPIA compliance built-in
- Role-based access patterns

---

## [1.0.0] - 2025-09-23

### Initial Release

#### Features
- 33 specialized agents for IP documentation
- 10-phase HITL workflow
- DEMPE-compliant documentation templates
- Governance framework (cover sheets, control register)
- Client workspace installer
- Basic CLI tools (install, governance)

#### Agents
Phase 0-1 (Intake): meeting-capture, evidence-normaliser, industry-competitor, ip-opportunity-clearance, uniqueness-validator

Phase 2-3 (Valuation): benchmarking, valuation, concept-development, pricing-seed, royalty-engine

Phase 4 (Legal): contract-drafting, licence-drafting, chain-of-title, dpa-idta

Phase 5 (Compliance): wht-treaty, tax-risk

Phase 7 (Creation): brand-studio, software-creation, content-studio, data-ip, patentability, creation-dossier, filing-agent, recordal-docketing, launch-orchestrator

Phase 8 (Governance): esr-evidence, audit-rights, privacy-steward, governance-agent

Phase 9 (Management): portfolio-manager, enhancement-tracker, revaluation, tp-update

#### Documentation
- Bible.md: DEMPE principles and compliance frameworks
- HOW_TO_USE.md: User guide for IPCC staff
- PACK_REVIEW.md: Comprehensive pack analysis

#### Technical
- Node.js 16.0.0+ requirement
- GitHub Packages distribution
- Private package (@monkeyracer25/ipcc-bmad-pack)

---

## Version History Summary

- **v2.0.0** (2025-10-13): BMAD v6 compatibility, comprehensive restructure
- **v1.0.0** (2025-09-23): Initial release with 33 agents and 10 phases

---

## Upgrade Guides

### Upgrading from v1.0.0 to v2.0.0

**Requirements**:
1. Upgrade Node.js to version 20.0.0 or higher
2. Review new directory structure
3. Update any custom scripts to use new config.yaml

**Breaking Changes**: None (fully backward compatible)

**Recommended Actions**:
1. Read docs/V6_UPGRADE_GUIDE.md
2. Review new slash command documentation
3. Explore enhanced governance framework
4. Test validation scripts

**Migration Time**: 15-30 minutes

For detailed upgrade instructions, see `docs/V6_UPGRADE_GUIDE.md`

---

## Support & Contributing

- **Issues**: https://github.com/monkeyracer25/IPCC-BMAD-PACK/issues
- **Documentation**: See docs/ directory
- **Discussions**: GitHub Discussions

---

## License

MIT License - See LICENSE file for details
