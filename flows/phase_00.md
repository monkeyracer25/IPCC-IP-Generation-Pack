# Phase 0 — Intake & Setup

## Overview

**Objective**: Initialize client workspace, conduct KYC/AML compliance checks, establish governance framework, and prepare for discovery phase with all foundational infrastructure in the Isle of Man.

**Duration**: 8-12 hours

**Critical Success Factors**:
- Client workspace properly configured with secure IOM-based infrastructure
- KYC/AML clearance obtained under Isle of Man regulatory standards
- Initial governance register established with immutable audit trail
- IOM personnel assigned and ready for DEMPE activities
- Client data securely uploaded and normalized

## Prerequisites

**Required Inputs**:
- Completed intake questionnaire from prospective client
- Initial client documents (org chart, financials, existing IP register if any)
- Client contact information and authorized signatories
- Engagement letter signed (or draft for review)

**Required Access**:
- Supabase project URL and service key (for client-specific workspace)
- IPCC internal KYC/AML systems
- IOM company registry access (for corporate verification)
- Control register and audit log infrastructure

**Required Personnel**:
- **Sarah Mitchell, Compliance Officer** - IPCC IOM office, Douglas
- **David Thompson, Governance Lead** - IPCC IOM office, Douglas
- **Emma Roberts, Data Manager** - IPCC IOM office, Douglas

**Pre-Phase Checklist**:
- [ ] Client engagement letter drafted or signed
- [ ] Supabase workspace provisioned for client
- [ ] IOM personnel availability confirmed
- [ ] Governance cover sheet template ready
- [ ] Control register accessible

## Agents

This phase deploys the following agents:

### meeting-capture (`meeting-capture`)
- **Role**: Capture initial client intake call and structure information systematically
- **Category**: intake
- **Estimated Time**: 3-4 hours
- **Reads**: `User Uploads/intake_questionnaire.pdf`, `User Uploads/org_chart.pdf`
- **Writes**: `Documentation/IN PROCESS/phase_0/Client_Q_Pack_Phase0.md`
- **DEMPE Focus**: Initial documentation of client's business model to identify DEMPE opportunities
- **IOM Validation**: Confirms client understanding that all IP DEMPE will occur in IOM by IPCC personnel

### evidence-normaliser (`evidence-normaliser`)
- **Role**: Normalize and structure uploaded client documents into standardized formats
- **Category**: intake
- **Estimated Time**: 2-3 hours
- **Reads**: All files in `User Uploads/`
- **Writes**: `.ipcc/client.json`, `.ipcc/evidence_index.json`
- **DEMPE Focus**: Establishes baseline documentation for later DEMPE allocation decisions
- **IOM Validation**: Ensures all client data is processed and stored in IOM-based systems (Supabase IOM region)

### governance-agent (Cross-Cutting)
- **Role**: Validate all Phase 0 outputs for compliance with governance framework
- **Category**: governance
- **Estimated Time**: 2-3 hours
- **Reads**: All outputs from other agents
- **Writes**: `.ipcc/control_register.csv`, `.ipcc/audit_log.csv`, governance cover sheet
- **DEMPE Focus**: N/A (intake phase; DEMPE allocation begins Phase 1)
- **IOM Validation**: Confirms KYC/AML conducted per IOM standards, governance infrastructure in IOM
- **Checks**: KYC/AML compliance, document completeness, YAML metadata validation
- **Blocks**: If KYC/AML shows red flags, if required documents missing

## Workflow Steps

### Step 1: Workspace Initialization
**Agent**: evidence-normaliser
**Duration**: 1 hour

**Tasks**:
1. Execute `/ipcc init <client-name>` command
2. Create directory structure: `{client}/User Uploads/`, `{client}/Documentation/IN PROCESS/`, `{client}/Documentation/COMPLETED/`, `{client}/.ipcc/`
3. Generate `.ipcc/client.json` with client metadata
4. Configure Supabase connection in `.ipcc/supabase.json` (ensuring IOM region)
5. Initialize control register CSV with headers
6. Initialize audit log CSV with headers

**DEMPE Activities**:
- **Protection**: IPCC establishes secure workspace infrastructure in IOM-based systems
- **Maintenance**: IPCC configures ongoing document management processes

**IOM Substance Evidence**:
- Workspace creation timestamp logged from IOM server
- Supabase configuration shows IOM region selection
- Emma Roberts (IOM Data Manager) executes workspace setup

**Outputs**:
- `{client}/.ipcc/client.json` - Client metadata and configuration
- `{client}/.ipcc/supabase.json` - Database connection details
- `{client}/.ipcc/control_register.csv` - Empty governance register
- `{client}/.ipcc/audit_log.csv` - Empty audit trail

### Step 2: Document Upload and Normalization
**Agent**: evidence-normaliser
**Duration**: 2-3 hours

**Tasks**:
1. Client uploads documents to `{client}/User Uploads/` directory
2. Agent scans all uploaded files and catalogs them
3. Extract metadata (file type, size, date, author if available)
4. Validate file formats (PDF, DOCX, XLSX, PNG/JPG for org charts)
5. Create evidence index with SHA256 hashes for immutability
6. Flag any missing critical documents (financials, org chart, existing IP)

**DEMPE Activities**:
- **Maintenance**: IPCC processes and organizes client evidence
- **Protection**: IPCC secures client data with encryption and hashing

**IOM Substance Evidence**:
- Evidence normalization performed by Emma Roberts in Douglas, IOM
- File hashes computed on IOM-based infrastructure
- Metadata extraction logs show IOM timestamp and server

**Outputs**:
- `{client}/.ipcc/evidence_index.json` - Catalog of all uploaded files with hashes

### Step 3: Initial Intake Call
**Agent**: meeting-capture
**Duration**: 2 hours (1 hour call + 1 hour documentation)

**Tasks**:
1. Schedule intake call with client (Sarah Mitchell, Compliance Officer leads)
2. Review Client Q Pack Phase 0 template before call
3. Conduct call covering: business model, products/services, revenue model, distribution, existing IP, commercial objectives, UK/IOM entity structure
4. Document responses in structured format
5. Identify preliminary IP candidates
6. Explain DEMPE model: IPCC creates and owns IP in IOM, client licenses from IPCC
7. Confirm client understanding of substance requirements

**DEMPE Activities**:
- **Development**: Initial discussion of IP that IPCC will develop in IOM
- **Exploitation**: Preliminary identification of licensing opportunities

**IOM Substance Evidence**:
- Call conducted from IPCC Douglas office (Sarah Mitchell)
- Meeting minutes timestamped with IOM timezone
- Call recording stored on IOM-based Supabase
- Client verbally confirms understanding that DEMPE occurs in IOM

**Outputs**:
- `Documentation/IN PROCESS/phase_0/Client_Q_Pack_Phase0.md` - Completed intake questionnaire

### Step 4: KYC/AML Compliance Check
**Agent**: governance-agent
**Duration**: 2-4 hours

**Tasks**:
1. Review client org chart and beneficial ownership structure
2. Screen against OFAC, UK sanctions lists, IOM AML databases
3. Verify client company registration (UK Companies House or equivalent)
4. Check directors and beneficial owners for PEP (Politically Exposed Person) status
5. Assess AML risk rating (low/medium/high)
6. Escalate to IPCC Compliance Committee if high-risk
7. Document KYC/AML findings
8. Obtain internal approval to proceed (if low/medium risk)

**DEMPE Activities**:
- **Protection**: IPCC ensures compliance with IOM AML regulations to protect both parties

**IOM Substance Evidence**:
- KYC/AML checks conducted by Sarah Mitchell (IOM Compliance Officer)
- Screening performed using IOM-licensed AML software
- Approval documented in IOM governance register
- If escalation needed, IPCC IOM Compliance Committee reviews

**Outputs**:
- `.ipcc/control_register.csv` - Entry added for KYC/AML (timestamp, status, reviewer)
- `.ipcc/audit_log.csv` - Immutable log entry with KYC/AML decision and SHA256 hash

### Step 5: Discovery Planning
**Agent**: meeting-capture
**Duration**: 1 hour

**Tasks**:
1. Based on intake call, draft agenda for Phase 1 discovery meeting
2. Identify documents client must provide for Phase 1 (financial forecasts, competitor analysis if available, IP registrations, customer contracts)
3. Assign IOM personnel for Phase 1 agents (industry research, IP clearance, etc.)
4. Schedule Phase 1 discovery call (typically 1 week after Phase 0 completion)
5. Send client pre-work: document requests and discovery agenda

**DEMPE Activities**:
- **Development**: Planning for IP development activities in Phase 1+

**IOM Substance Evidence**:
- Meeting agenda prepared by Sarah Mitchell in IOM
- Phase 1 IOM personnel assignments documented
- Client communication sent from IPCC IOM office email domain

**Outputs**:
- `Documentation/IN PROCESS/phase_0/Discovery_Agenda_Phase1.md` - Meeting agenda and document request list

### Step 6: Governance Validation
**Agent**: governance-agent
**Duration**: 1-2 hours

**Tasks**:
1. Validate all Phase 0 documents have proper YAML front matter
2. Check Client Q Pack Phase 0 is complete (no blank sections)
3. Verify KYC/AML approval obtained
4. Confirm evidence index matches uploaded files
5. Ensure Supabase configuration is IOM-based
6. Check for any REGULATORY WARNINGs or BLOCKING issues
7. Prepare governance cover sheet for Phase 0
8. Update control register with Phase 0 completion status (pending HITL approval)

**DEMPE Activities**:
- **Maintenance**: IPCC maintains governance and compliance framework

**IOM Substance Evidence**:
- Governance checks performed by David Thompson (IOM Governance Lead)
- Control register and audit log hosted on IOM infrastructure
- Cover sheet signed electronically by IOM personnel

**Outputs**:
- `.ipcc/control_register.csv` - Updated with Phase 0 status
- `.ipcc/audit_log.csv` - Updated with validation timestamp and hash
- `Documentation/IN PROCESS/phase_0/GOVERNANCE_COVERSHEET_phase_0.md` - Draft cover sheet

## Outputs

**Primary Deliverables**:

### Client Q Pack Phase 0
- **Template**: `templates/phase_0/Client_Q_Pack_Phase0.md`
- **Agent**: meeting-capture
- **DEMPE Evidence**: Documents client's business model and preliminary IP identification; establishes IPCC as IP creator/owner
- **Compliance**: Establishes commercial purpose for engagement; lays foundation for GAAR defense
- **Location**: `Documentation/IN PROCESS/phase_0/Client_Q_Pack_Phase0.md`

### Discovery Agenda Phase 1
- **Template**: Custom document (not templated)
- **Agent**: meeting-capture
- **DEMPE Evidence**: Plans for IOM-based discovery activities in Phase 1
- **Compliance**: Demonstrates proactive planning and substance
- **Location**: `Documentation/IN PROCESS/phase_0/Discovery_Agenda_Phase1.md`

### Evidence Index
- **Template**: JSON schema
- **Agent**: evidence-normaliser
- **DEMPE Evidence**: Immutable record of client-provided documents for later DEMPE allocation
- **Compliance**: Establishes audit trail for all decisions
- **Location**: `.ipcc/evidence_index.json`

**Governance Artifacts**:
- Control register entry (Phase 0 initiated)
- Audit log entry with SHA256 hash of all Phase 0 outputs
- Governance cover sheet (draft, pending HITL approval)

## Success Criteria (HITL Gate)

**This phase is complete when:**

1. **Deliverables**:
   - [ ] Client Q Pack Phase 0 completed with all sections filled
   - [ ] Discovery Agenda Phase 1 prepared
   - [ ] Evidence index generated for all uploaded files
   - [ ] All documents have proper YAML metadata (doc, client, phase, agent, version, date, status)
   - [ ] Workspace directory structure created correctly

2. **DEMPE Evidence**:
   - [ ] Client acknowledges IPCC as IP creator/owner (not transferor)
   - [ ] IOM personnel assigned for Phase 1 activities (named individuals)
   - [ ] No language suggesting IP transfer from client to IPCC (creation model only)
   - [ ] Initial discussion establishes IPCC DEMPE functions will occur in IOM

3. **Compliance**:
   - [ ] Commercial purpose for engagement articulated (IP protection, licensing, growth)
   - [ ] GAAR defense foundation: legitimate business reasons documented
   - [ ] CFC defense foundation: IOM substance personnel identified
   - [ ] DPT defense foundation: commercial arrangements described
   - [ ] BEPS alignment: DEMPE activities planned for value creation location (IOM)
   - [ ] ESR compliance foundation: IOM personnel, premises confirmed

4. **Governance**:
   - [ ] KYC/AML clearance obtained (low or medium risk; high-risk escalated and approved)
   - [ ] Control register entry created for Phase 0
   - [ ] Audit trail logged with immutable timestamp and SHA256 hashes
   - [ ] Governance cover sheet drafted
   - [ ] Sarah Mitchell (Compliance Officer) approval obtained
   - [ ] No BLOCKING deviations or red flags

5. **Quality**:
   - [ ] Client Q Pack > 500 words of substantive content
   - [ ] No placeholder text (e.g., "[Client Name]" replaced with actual client)
   - [ ] Specific names, dates, amounts where applicable
   - [ ] Evidence index complete and matches uploaded files

**Approval Authority**: IPCC Compliance Officer (Sarah Mitchell) must approve before `/ipcc complete phase 0`

## Gate Blockers

**This phase CANNOT proceed if:**
- ❌ KYC/AML red flags unresolved (high-risk client without Compliance Committee approval)
- ❌ Client refuses to acknowledge IPCC as IP creator/owner
- ❌ Client demands IP transfer language (contradicts DEMPE model)
- ❌ Supabase configuration not IOM-based (data sovereignty failure)
- ❌ Required documents missing (no org chart, no financials, no engagement letter)
- ❌ Client Q Pack Phase 0 incomplete or has blank sections

**Remediation**: Address blocking issues and re-run `/ipcc governance-check` before retry. High-risk KYC/AML requires Compliance Committee meeting (IOM-based).

## Next Phase Handoff

**Phase 1 requires**:
- Client Q Pack Phase 0 (completed intake data)
- Discovery Agenda Phase 1 (meeting structure)
- Evidence index (catalog of client documents)
- KYC/AML clearance (from control register)
- Client's additional documents requested (financials, competitor info, existing IP registrations)

**IOM Personnel Continuity**:
- Sarah Mitchell continues as Compliance Officer into Phase 1
- David Thompson continues as Governance Lead
- Phase 1 adds: **James O'Brien (Industry Analyst)**, **Laura Hughes (IP Counsel)** for discovery work

**Governance**:
- Control register entry for Phase 0 marked "completed" with approval timestamp
- Phase 1 entry created in control register (status: "initiated")
- Audit log records Phase 0→1 transition

---

**Phase 0 establishes the foundation**: secure workspace in IOM, compliant client onboarding, governance framework, and a clear path to Phase 1 discovery where IPCC begins identifying IP for creation in the Isle of Man.
