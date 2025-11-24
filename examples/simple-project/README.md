# Simple Project Example: TechFlow Solutions Ltd

## Overview

This is a complete, realistic example of Phase 0 (Initial Client Discovery) for a UK software company establishing brand IP through IPCC BMAD services.

**Client**: TechFlow Solutions Ltd
**Scenario**: UK-based software company creating trademark and brand guidelines through IPCC Isle of Man
**Phase**: Phase 0 - Initial Client Discovery & Assessment
**Status**: COMPLETED with Governance Approval

## Learning Objectives

This example demonstrates:

1. **Complete Client Onboarding** - How real client information flows into the IPCC BMAD system
2. **Realistic Documentation** - Actual business context, not placeholders
3. **IOM Substance Requirements** - How IPCC personnel in Douglas control DEMPE functions
4. **Governance Process** - Complete governance coversheet showing PASS decision
5. **Compliance Artifacts** - Control register and audit log entries
6. **Folder Structure** - Standard IPCC BMAD directory organization

## The TechFlow Scenario

**Company Background**:
- **Legal Name**: TechFlow Solutions Ltd
- **Registration**: England & Wales (Company No. 08765432)
- **Business**: SaaS project management platform for creative agencies
- **Stage**: Growing scale-up (15 employees, £2M annual revenue)
- **Location**: Manchester, UK

**IP Requirements**:
- Register "TechFlow" trademark (UK, EU, US)
- Develop comprehensive brand guidelines
- Create design system for product UI
- Establish licensing framework for UK operations

**IPCC Team (IOM-based)**:
- **Sarah O'Neill** - Project Manager, IPCC Douglas (10 years IP management)
- **Michael Corrin** - IP Attorney, IPCC Douglas (CIPA qualified, 15 years experience)
- **Rachel Quayle** - Compliance Manager, IPCC Douglas (7 years governance)

## File Structure

```
examples/simple-project/
├── README.md                              ← You are here
├── User Uploads/                          ← Client-provided materials
│   ├── TechFlow_Company_Info.txt         ← Company details & registration
│   ├── TechFlow_Business_Plan.txt        ← Business context & strategy
│   └── TechFlow_Brand_Assets.txt         ← Existing brand materials
├── Documentation/
│   ├── IN PROCESS/
│   │   └── phase_0/                       ← Draft documents during Phase 0
│   │       └── Client_Q_Pack_Phase0.md   ← Completed questionnaire (draft)
│   └── COMPLETED/
│       └── phase_0/                       ← Final approved documents
│           ├── Client_Q_Pack_Phase0.md   ← Final questionnaire
│           └── GOVERNANCE_COVERSHEET_phase_0.md  ← Governance approval
└── .ipcc/                                 ← System metadata & compliance
    ├── client.json                        ← Client configuration
    ├── supabase.json                      ← Database connection (dummy)
    ├── control_register.csv               ← Compliance tracking
    └── audit_log.csv                      ← Detailed audit trail
```

## How to Use This Example

### For IPCC Staff

1. **Study the Client Materials** (User Uploads/)
   - Review how clients provide initial information
   - Note the level of detail required for effective service delivery

2. **Examine the Questionnaire** (Documentation/COMPLETED/phase_0/)
   - See how client responses feed into IP creation workflow
   - Understand IOM substance requirements in responses

3. **Review Governance Process** (GOVERNANCE_COVERSHEET_phase_0.md)
   - Learn the governance checklist evaluation criteria
   - Understand how PASS/FAIL decisions are made

4. **Check Compliance Records** (.ipcc/)
   - View control register format and entries
   - Understand audit trail requirements

### For New Agent Development

1. **Input Sources**: Read from `User Uploads/` and prior `COMPLETED/` phases
2. **Working Directory**: Write drafts to `IN PROCESS/phase_{n}/`
3. **Output Location**: Final documents go to `COMPLETED/phase_{n}/` after HITL approval
4. **Required Metadata**: Every document needs YAML header (see examples)

### Running Commands (Example)

```bash
# Initialize client
/init TechFlow --name "TechFlow Solutions Ltd"

# Start Phase 0
/phase 0

# After HITL review, complete phase
/complete phase 0

# Check governance compliance
/governance-check
```

## Key Compliance Points Demonstrated

### 1. DEMPE in IOM
- All decision-making personnel (Sarah, Michael, Rachel) are IOM-based
- Client questionnaire documents IOM control of IP creation
- Substance evidence clearly shows IPCC Douglas as functional center

### 2. IPCC as Originator
- Questionnaire establishes IPCC will CREATE the IP (not just register existing IP)
- Client is positioned as future LICENSEE of IPCC-owned IP
- Commercial relationship structured correctly from day one

### 3. Governance Controls
- Comprehensive checklist evaluation (13 criteria)
- Blocking governance on compliance failures
- Documented decision trail with reviewer signatures

### 4. Immutable Records
- SHA-256 hashes for document integrity
- Timestamped audit entries
- Version-controlled documentation

### 5. Privacy & Data Protection
- Client consent documented
- DPIA requirements noted (to be completed in Phase 1)
- UK GDPR compliance considerations

## What This Example Does NOT Cover

This simple example focuses on Phase 0 only. It does NOT demonstrate:

- Full 10-phase workflow (see `examples/full-lifecycle/` for that)
- Complex multi-jurisdiction IP portfolios
- Transfer pricing models or valuations
- Patent or technical IP creation (trademark/brand only)
- Multi-year engagement management

## Next Steps After Studying This Example

1. **Review Full Lifecycle Example** - See all 10 phases in `examples/full-lifecycle/`
2. **Examine Agent Specifications** - Study individual agent PRDs in `/expansion-pack/agents/`
3. **Read Governance Framework** - Deep dive into `/expansion-pack/governance/`
4. **Try the Pack** - Initialize your own test client and run Phase 0

## Questions or Issues?

- Review the main pack documentation: `/IPCC-BMAD-PACK/README.md`
- Check agent specifications: `/expansion-pack/agents/*/README.md`
- Consult governance framework: `/expansion-pack/governance/README.md`

## Example Metadata

- **Created**: 2025-09-23
- **Version**: 1.0
- **Client**: TechFlow Solutions Ltd (example only)
- **IOM Personnel**: Sarah O'Neill, Michael Corrin, Rachel Quayle (fictional)
- **Status**: Complete reference example
- **Governance Status**: PASS with zero deviations

---

**Note**: All names, companies, and details in this example are fictional and for demonstration purposes only. Any resemblance to real entities is coincidental.
