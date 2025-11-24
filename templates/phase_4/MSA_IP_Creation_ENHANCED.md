---
doc: MSA_IP_Creation_ENHANCED
document_type: agreement
client: "{{client.name}}"
phase: 4
agent: contract-drafting
version: 1.0
date: 2025-11-24
requires: ["Phase 3 outputs", "Structure Blueprint"]
status: draft
inbox_dir: "User Uploads"
work_dir: "Documentation/IN PROCESS"
out_dir: "Documentation/COMPLETED"
word_count_target: 3500
---

# Master Services Agreement (IP Creation Services)

> **Template Purpose**: This template provides comprehensive guidance for drafting a Master Services Agreement (MSA) between IPCC (service provider) and {{client.name}} (client) for IP creation services. This agreement governs the 3-meeting discovery and creation process, establishing IPCC's role as the IP creator and {{client.name}}'s role as the information provider and future licensee.

> **Target Output**: 3,000-3,500 word final MSA with detailed service descriptions, deliverables, fees, intellectual property ownership provisions, and governance terms.

> **Critical Success Factor**: This MSA must establish that IPCC (NOT {{client.name}}) is creating the IP from the outset, preventing any UK→IOM transfer narrative. The agreement should document commercial rationale for engaging IPCC's services and prove IPCC performs DEMPE functions in the Isle of Man.

---

## AGENT RESEARCH TASKS (Complete BEFORE Drafting)

Before generating the MSA, the agent MUST research and collect:

### 1. Client Engagement Profile
- **Client Identity**: {{client.name}}, {{client.jurisdiction}}, {{client.company_number}}, {{client.industry}}
- **Engagement Scope**: Review Engagement Letter and KYC/AML materials to understand:
  - What services {{client.name}} is purchasing from IPCC (IP opportunity analysis, IP creation, filing support, etc.)
  - Estimated timeline for 3-meeting process (typically 6-12 weeks)
  - Which IPCC personnel will deliver services (IP Manager, Trademark Specialist, Patent Attorney, etc.)

### 2. IPCC Service Offerings
- **Standard Service Catalog**: Review IPCC's IP creation services:
  - IP Opportunity Mapping (Meeting 1 deliverable)
  - Trademark creation and filing
  - Patent application drafting
  - Design registration
  - Trade secret identification and protection protocols
  - Copyright documentation
  - Industry research and competitive analysis
- **Pricing Structure**: Research IPCC's standard pricing (e.g., fixed fee per service, hourly rates, success-based fees)
  - Benchmark against market rates for IP creation consultancies
  - Ensure arm's length pricing for transfer pricing compliance

### 3. Arm's Length Benchmarking
- **Comparable Service Agreements**: Search for IP consultancy/creation service agreements to benchmark IPCC's fees:
  - IP law firms' creation services (trademark development, patent drafting)
  - Brand strategy consultancies (brand architecture, naming)
  - Innovation consultancies (R&D, product development)
- **Target**: Establish IPCC's fees are within arm's length range (e.g., £15,000-£50,000 for comprehensive IP creation programme for SME)

### 4. UK-IOM Service Agreement Precedents
- **Cross-Border Services**: Review typical provisions for UK entity purchasing services from IOM provider:
  - Withholding tax implications (UK-IOM tax treaty)
  - VAT/GST treatment (IOM is outside UK VAT scope but special rules apply)
  - Data protection (UK GDPR vs. IOM DPA 2018)
  - Governing law and jurisdiction (typically English law, IOM courts for IPCC, or arbitration)

### 5. DEMPE Allocation Evidence
- **Service Descriptions**: Ensure MSA explicitly documents that IPCC performs all DEMPE functions:
  - **Development**: IPCC's team develops IP concepts, conducts research, drafts applications
  - **Enhancement**: IPCC refines IP based on feedback (not {{client.name}} creating IP)
  - **Maintenance**: IPCC manages filings, renewals, monitoring (future service, often separate agreement)
  - **Protection**: IPCC holds legal title, makes enforcement decisions (per Outbound License Agreement)
  - **Exploitation**: IPCC licenses IP to {{client.name}} and potentially others (per License Agreement)

### 6. Substance Evidence for THIS MSA
- **IPCC Signatories**: Identify IPCC director(s) who will sign MSA (names, titles, IOM address)
- **IPCC Delivery Location**: IPCC's Douglas office address where services will be performed
- **IPCC Personnel**: Names and roles of IPCC staff delivering services (e.g., "Jane Smith, IP Manager, will lead the IP opportunity mapping process")
- **Execution Date**: Date MSA will be signed (typically before Meeting 1)

---

## OUTPUT STRUCTURE & DRAFTING INSTRUCTIONS

### SECTION 1: PARTIES AND RECITALS (300 words)

**Purpose**: Identify contracting parties, establish IPCC's expertise in IP creation, and document {{client.name}}'s need for IP services.

**Drafting Instructions**:

1. **Parties** (100 words):
   ```
   "THIS MASTER SERVICES AGREEMENT ('Agreement') is made on [DATE] ('Effective Date')

   BETWEEN:

   (1) **IPCC [FULL LEGAL NAME]**, a company incorporated in the Isle of Man (company number [IOM_NUMBER]), with its registered office at [IOM_ADDRESS], Douglas, Isle of Man ('IPCC' or 'Service Provider'); and

   (2) **{{client.name}}**, a company incorporated in {{client.jurisdiction}} (company number {{client.company_number}}), with its registered office at {{client.address}} ('Client').

   IPCC and Client are individually referred to as a 'Party' and collectively as the 'Parties'."
   ```

2. **Recitals (Background)** (200 words):
   ```
   "**WHEREAS**:

   **A. IPCC's Business**
   IPCC is engaged in the business of creating, developing, and managing intellectual property in the Isle of Man. IPCC provides specialized IP creation services to UK and international businesses, including:
   - Intellectual property opportunity analysis and strategy development
   - Trademark creation, brand architecture design, and filing services
   - Patent invention identification, prior art searching, and application drafting
   - Design creation and registration
   - Trade secret identification and protection protocols
   - Copyright documentation and registration
   - IP portfolio management and commercialization

   IPCC employs a dedicated team of IP professionals based in Douglas, Isle of Man, including:
   - [NAME], IP Manager (10+ years IP creation experience)
   - [NAME], Trademark Specialist (UK Chartered Trademark Attorney)
   - [NAME], Patent Attorney (UK/European Patent Attorney, [technical field] expertise)
   - [NAME], Legal Counsel (Isle of Man and UK qualified)

   **B. Client's Requirements**
   Client is a {{client.industry}} business operating in {{client.jurisdiction}}. Client requires professional IP creation services to:
   - Identify and develop intellectual property assets to support Client's business model and growth strategy
   - Create trademarks, patents, designs, and other IP rights to protect Client's innovations and brand equity
   - Obtain cost-effective, professional-grade IP creation services without building in-house IP capabilities

   **C. Commercial Rationale for Engaging IPCC**
   Client has determined that engaging IPCC provides commercial benefits including:
   - Access to specialized IP creation expertise not available in-house
   - Economies of scale (IPCC's multi-client model reduces per-client costs)
   - Faster time-to-market through IPCC's established IP filing infrastructure
   - Risk diversification (IPCC's portfolio approach spreads IP maintenance and enforcement risks)
   - Focus on core business (Client can allocate resources to [manufacturing/sales/customer service] rather than IP admin)

   **D. Arm's Length Engagement**
   The Parties are independent entities operating at arm's length. This Agreement reflects terms that would be agreed between unrelated parties in comparable circumstances, consistent with OECD Transfer Pricing Guidelines.

   **E. Agreement Scope**
   The Parties wish to enter into this Agreement to govern IPCC's provision of IP creation services to Client on the terms and conditions set forth below.

   **NOW, THEREFORE**, in consideration of the mutual covenants and agreements contained herein, and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the Parties agree as follows:"
   ```

**Quality Checklist**:
- [ ] IPCC's IOM incorporation and address stated
- [ ] {{client.name}}'s UK incorporation and address stated
- [ ] IPCC's IP creation business described (not "IP transfer" or "IP management")
- [ ] IPCC personnel named with IOM location
- [ ] Client's business need for IP services documented
- [ ] Commercial rationale (non-tax benefits) stated in Recitals
- [ ] Arm's length nature of engagement confirmed
- [ ] No suggestion Client is "transferring" IP to IPCC

---

### SECTION 2: DEFINITIONS (200 words)

**Purpose**: Define key terms used throughout the MSA to avoid ambiguity.

**Drafting Instructions**:

```
"**1. DEFINITIONS**

In this Agreement, unless the context otherwise requires:

**'Client Information'** means all business information, data, materials, and documents provided by Client to IPCC for the purpose of performing the Services, including but not limited to: business plans, financial forecasts, product specifications, customer data, marketing materials, technical documentation, and trade secrets. Client Information remains Client's confidential property and does not constitute intellectual property created by IPCC.

**'Created IP'** means all intellectual property rights created, developed, or generated by IPCC in the course of performing the Services, including but not limited to: trademark concepts and applications, patent invention disclosures and applications, design registrations, copyright works, trade secret documentation, and IP strategy reports. Created IP is owned by IPCC (not Client) and may be licensed to Client pursuant to a separate Outbound License Agreement.

**'Deliverables'** means the work product specified in each Statement of Work, including reports, analyses, applications, and other documents created by IPCC in performing the Services.

**'Services'** means the IP creation and related services provided by IPCC to Client as described in Section 3 and detailed in Statements of Work.

**'Statement of Work' or 'SOW'** means a written document executed by both Parties specifying: (a) specific Services to be performed, (b) Deliverables to be provided, (c) timeline and milestones, (d) fees and payment terms, and (e) any additional terms specific to that engagement. Each SOW is governed by this Agreement.

**'DEMPE Functions'** means the functions of Development, Enhancement, Maintenance, Protection, and Exploitation of intellectual property, as defined in OECD Transfer Pricing Guidelines Chapter VI.

**'Intellectual Property Rights' or 'IP'** means all intellectual property rights worldwide, including: trademarks, service marks, trade names, brand names, logos, trade dress; patents, utility models, invention disclosures; designs (registered and unregistered); copyright, database rights, moral rights; trade secrets, confidential information, know-how; domain names; and all applications, renewals, extensions, and registrations of the foregoing.

**'UK-IOM Tax Treaty'** means the Agreement between the Government of the United Kingdom and the Government of the Isle of Man for the Avoidance of Double Taxation and the Prevention of Fiscal Evasion with respect to Taxes on Income (as amended)."
```

**Quality Checklist**:
- [ ] "Client Information" defined (Client's data provided TO IPCC, NOT owned by IPCC)
- [ ] "Created IP" defined (IP created BY IPCC, owned by IPCC)
- [ ] Clear distinction: Client Information ≠ Created IP
- [ ] "Services" defined as IP creation (not IP transfer)
- [ ] "DEMPE Functions" defined with OECD reference
- [ ] All key contract terms defined

---

### SECTION 3: SERVICES AND DELIVERABLES (500 words)

**Purpose**: Describe the IP creation services IPCC will provide, the 3-meeting discovery process, and typical deliverables.

**Drafting Instructions**:

1. **Overview of Services** (100 words):
   ```
   "**2. SERVICES**

   **2.1 IP Creation Services**
   IPCC shall provide Client with intellectual property creation and development services ('Services') as specified in Statements of Work executed by both Parties. The Services are designed to assist Client in identifying, creating, and securing IP rights to support Client's business objectives.

   **2.2 Standard Service Offerings**
   IPCC's Services typically include (but are not limited to):
   (a) **IP Opportunity Mapping**: Analysis of Client's business model to identify IP creation opportunities (trademarks, patents, designs, trade secrets)
   (b) **Trademark Creation**: Development of brand names, logos, slogans; trademark clearance searches; application drafting and filing
   (c) **Patent Development**: Invention identification, prior art searching, patent application drafting, prosecution support
   (d) **Design Creation**: Product design development, design registration applications
   (e) **Trade Secret Protection**: Identification of confidential information; implementation of protection protocols
   (f) **Copyright Documentation**: Documentation of copyrightable works; registration where applicable
   (g) **IP Strategy Consulting**: Industry research, competitive analysis, IP portfolio planning
   (h) **Filing and Recordal Services**: Coordination with IP offices (UKIPO, EUIPO, etc.) for application filing and registration

   All Services are performed by IPCC personnel based in Douglas, Isle of Man."
   ```

2. **Three-Meeting Discovery Process** (200 words):
   ```
   "**2.3 IP Creation Programme - Three-Meeting Process**

   IPCC's standard IP creation engagement follows a structured three-meeting process:

   **Meeting 1: Discovery and Opportunity Identification (Week 1-2)**
   - **Purpose**: Understand Client's business, identify IP opportunities
   - **IPCC Activities (BEFORE Meeting 1)**:
     - Review Client Information (business plan, financial forecasts, product specs)
     - Conduct preliminary industry research
     - Prepare Client Questionnaire (Meeting 1 Q Pack)
   - **During Meeting 1**: IPCC personnel interview Client to gather information on business model, products/services, competitive landscape, growth plans
   - **IPCC Activities (AFTER Meeting 1)**:
     - Analyze responses and Client Information
     - Conduct trademark clearance searches, patent prior art searches
     - Draft IP Opportunity Map (Phase 1 Deliverable)
     - Prepare detailed follow-up questions (Meeting 2 Q Pack)
   - **Deliverable**: IP Opportunity Map report (3,500+ words) identifying specific IP creation opportunities

   **Meeting 2: Deep Dive and Creation Planning (Week 4-6)**
   - **Purpose**: Validate IP opportunities, refine creation strategy, gather detailed information for IP applications
   - **IPCC Activities (BEFORE Meeting 2)**:
     - Research industry landscape, competitor IP portfolios
     - Prepare draft trademark concepts, patent invention disclosures
     - Conduct benchmarking for royalty rate analysis
   - **During Meeting 2**: IPCC personnel review findings from Meeting 1, present draft IP concepts, gather detailed technical/commercial information for IP applications
   - **IPCC Activities (AFTER Meeting 2)**:
     - Finalize trademark applications, patent applications, design registrations
     - Draft IP Creation Dossier documenting IPCC's creation process
     - Prepare Creation Programme implementation plan
     - Prepare Meeting 3 Q Pack (final validation questions)
   - **Deliverables**: Draft IP applications, Creation Dossier, IP Creation Programme plan

   **Meeting 3: Finalization and Go-Live (Week 8-12)**
   - **Purpose**: Finalize IP applications, execute License Agreement, commence filings
   - **IPCC Activities (BEFORE Meeting 3)**:
     - Complete final IP applications (ready for filing)
     - Draft Outbound License Agreement and ancillary documents
     - Prepare valuation report and transfer pricing study
   - **During Meeting 3**: IPCC presents final IP portfolio, executes License Agreement, obtains Client approvals
   - **IPCC Activities (AFTER Meeting 3)**:
     - File IP applications with relevant IP offices
     - Provide Client with recordal confirmations
     - Deliver final documentation package (Creation Dossier, License Agreement, TP Study, Governance materials)
   - **Deliverables**: Executed License Agreement, filed IP applications, recordal confirmations, final documentation

   **Total Timeline**: Typically 8-12 weeks from Effective Date to Go-Live, depending on complexity and Client responsiveness."
   ```

3. **DEMPE Function Allocation** (100 words):
   ```
   "**2.4 DEMPE Functions Performed by IPCC**

   The Parties acknowledge and agree that IPCC (not Client) performs all DEMPE Functions with respect to the Created IP:
   - **Development**: IPCC's personnel develop IP concepts, conduct research, draft applications (Client provides information but does not create IP)
   - **Enhancement**: IPCC refines and improves IP based on feedback and market research
   - **Maintenance**: IPCC manages IP registrations, renewals, and portfolio administration (typically under separate ongoing services agreement)
   - **Protection**: IPCC holds legal title to Created IP and makes decisions regarding enforcement, licensing, and exploitation
   - **Exploitation**: IPCC licenses Created IP to Client (and potentially others) and retains economic ownership

   Client's role is limited to: (a) providing Client Information, (b) responding to IPCC's questions and review requests, and (c) licensing (not owning) the Created IP for use in Client's business."
   ```

4. **Statements of Work** (100 words):
   ```
   "**2.5 Statements of Work**

   Specific Services for each engagement shall be set forth in a Statement of Work ('SOW') executed by authorized representatives of both Parties. Each SOW shall specify:
   - Description of Services to be performed
   - Deliverables and acceptance criteria
   - Timeline and milestones
   - Fees and payment schedule
   - Any additional terms specific to that SOW

   In the event of conflict between this Agreement and an SOW, the SOW shall control with respect to the specific Services covered by that SOW, but this Agreement shall govern all other matters.

   The initial SOW for Client's IP creation engagement is attached as **Appendix A** [Agent Note: SOW would detail specific services for {{client.name}}, e.g., "Create 3 trademarks, 1 patent application, 2 designs"]."
   ```

**Quality Checklist**:
- [ ] Services described as "IP creation" (not "IP transfer" or "IP acquisition")
- [ ] 3-meeting process detailed with IPCC activities before, during, and after each meeting
- [ ] Clear timeline (8-12 weeks typical)
- [ ] DEMPE functions explicitly allocated to IPCC (not Client)
- [ ] Client's role limited to information provider (not IP creator)
- [ ] Services performed in Douglas, Isle of Man (stated)
- [ ] SOW mechanism established for specific engagements

---

### SECTION 4: FEES AND PAYMENT TERMS (400 words)

**Purpose**: Establish arm's length pricing for IPCC's services, payment schedule, and expenses policy.

**Drafting Instructions**:

1. **Service Fees** (150 words):
   ```
   "**3. FEES AND PAYMENT**

   **3.1 Service Fees**
   Client shall pay IPCC for the Services in accordance with the fees specified in each SOW ('Service Fees'). Unless otherwise specified in an SOW, IPCC's standard pricing is as follows:

   | Service Category | Standard Fee (£ GBP) | Basis |
   |------------------|----------------------|-------|
   | **IP Opportunity Mapping** | £[5,000 - 10,000] | Fixed fee per engagement |
   | **Trademark Creation & Filing** | £[2,000 - 5,000] per mark | Fixed fee per mark (includes search, application drafting, filing in 1 jurisdiction) |
   | **Patent Application Drafting** | £[8,000 - 15,000] per application | Fixed fee per application (includes prior art search, drafting, filing in 1 jurisdiction) |
   | **Design Registration** | £[1,500 - 3,000] per design | Fixed fee per design (includes application and filing) |
   | **Trade Secret Protection** | £[3,000 - 6,000] | Fixed fee for protocol documentation |
   | **Hourly Consulting** | £[150 - 250] per hour | For ad hoc advisory services |
   | **IP Creation Programme (Comprehensive)** | £[25,000 - 50,000] | Fixed fee for 3-meeting process including multiple IP types |

   **Arm's Length Pricing**: The above fees are based on IPCC's standard pricing for all clients and are consistent with fees charged by comparable IP creation consultancies and law firms in the UK and Isle of Man. [Agent Note: Cite benchmarking sources if available, e.g., "IPCC's fees are benchmarked against IP law firm rates published in the Legal 500 UK guide and IP consultancy rates reported in industry surveys."]

   All fees are denominated in British Pounds Sterling (GBP) and exclude VAT or other applicable taxes (see Section 3.4)."
   ```

2. **Payment Terms** (100 words):
   ```
   "**3.2 Payment Terms**

   Unless otherwise specified in an SOW:
   - **Payment Schedule**: Service Fees are payable in installments as follows:
     - 30% upon execution of SOW (engagement deposit)
     - 40% upon delivery of draft deliverables (e.g., IP Opportunity Map, draft applications)
     - 30% upon final delivery and acceptance of all Deliverables
   - **Payment Method**: Invoices shall be paid by bank transfer to IPCC's designated Isle of Man bank account within 14 days of invoice date.
   - **Currency**: All payments in GBP unless otherwise agreed in writing.
   - **Late Payment**: Overdue amounts shall accrue interest at [Bank of England base rate + 4%] per annum from the due date until paid in full.

   IPCC shall provide itemized invoices detailing Services performed, Deliverables provided, and fees due."
   ```

3. **Expenses** (80 words):
   ```
   "**3.3 Expenses**

   Client shall reimburse IPCC for reasonable out-of-pocket expenses incurred in performing the Services, including:
   - Official filing fees charged by IP offices (UKIPO, EUIPO, national patent offices, etc.)
   - Professional search fees (trademark clearance searches, patent prior art searches)
   - Translation costs for international filings
   - Travel expenses for meetings with Client (if meetings held outside Isle of Man)

   Expenses are billed at cost without markup. IPCC shall obtain Client's pre-approval for expenses exceeding £[1,000] per item. Expenses are invoiced monthly with supporting receipts."
   ```

4. **Taxes and Withholding** (70 words):
   ```
   "**3.4 Taxes and Withholding**

   **Withholding Tax**: The Parties acknowledge that the UK-IOM Tax Treaty (Article [X]) may provide relief from UK withholding tax on payments for professional services. Client shall consult its tax advisors regarding withholding obligations and provide IPCC with any required tax documentation.

   **VAT**: IPCC is [registered / not registered] for Isle of Man GST. Services provided by IPCC to UK clients are generally [zero-rated / outside the scope of] UK VAT, but Client should confirm VAT treatment with its advisors.

   **Gross-Up**: If Client is required to withhold tax, Client shall gross-up the payment such that IPCC receives the full invoiced amount net of withholding."
   ```

**Quality Checklist**:
- [ ] Fee schedule provided with price ranges for each service type
- [ ] Fees stated as arm's length (benchmarked against comparables)
- [ ] Payment schedule clear (e.g., 30% / 40% / 30% installments)
- [ ] Late payment interest specified
- [ ] Expense reimbursement policy defined (at cost, pre-approval for large items)
- [ ] Tax and withholding provisions included (UK-IOM tax treaty reference)
- [ ] All amounts in GBP

---

### SECTION 5: INTELLECTUAL PROPERTY OWNERSHIP (400 words)

**Purpose**: Establish that IPCC (not Client) owns all Created IP. This is THE MOST CRITICAL SECTION for preventing UK→IOM transfer narrative.

**Drafting Instructions**:

1. **Ownership of Created IP** (150 words):
   ```
   "**4. INTELLECTUAL PROPERTY OWNERSHIP**

   **4.1 Created IP Owned by IPCC**
   The Parties expressly agree that:
   (a) All Created IP (as defined in Section 1) is and shall remain the sole and exclusive property of IPCC.
   (b) IPCC is the legal and beneficial owner of all IP rights created, developed, or generated by IPCC in the course of performing the Services, including all trademarks, patents, designs, copyrights, and trade secrets created under this Agreement.
   (c) Client acquires NO ownership rights in the Created IP under this Agreement.
   (d) Client's right to use the Created IP is ONLY as licensed to Client under a separate Outbound License Agreement between IPCC (licensor) and Client (licensee).

   **Rationale**: IPCC creates the IP using IPCC's personnel, resources, expertise, and know-how in the Isle of Man. IPCC performs all DEMPE Functions (Development, Enhancement, Maintenance, Protection, Exploitation) with respect to the Created IP. Accordingly, IPCC is entitled to ownership of the Created IP under OECD Transfer Pricing Guidelines Chapter VI and Isle of Man law.

   **No Assignment from Client**: The Parties confirm that Client is NOT assigning, transferring, or conveying any pre-existing IP rights to IPCC. Client has no pre-existing ownership of the Created IP because the Created IP is newly created by IPCC (not transferred from Client)."
   ```

2. **Client Information Ownership** (100 words):
   ```
   "**4.2 Client Information Remains Client Property**
   Client retains all ownership rights in Client Information (business plans, financial data, product specifications, customer lists, etc.) provided to IPCC. IPCC's use of Client Information is limited to performing the Services and creating the Created IP.

   **Distinction**: Client Information ≠ Created IP.
   - **Client Information**: Data about Client's business provided BY Client TO IPCC (Client owns)
   - **Created IP**: Trademarks, patents, designs, etc. created BY IPCC FOR licensing to Client (IPCC owns)

   Example: Client provides IPCC with a product specification (Client Information). IPCC creates a trademark for that product (Created IP owned by IPCC). Client may use the trademark ONLY under a License Agreement."
   ```

3. **Work Product and Deliverables** (80 words):
   ```
   "**4.3 Deliverables and Reports**
   Deliverables (reports, analyses, IP applications, etc.) provided by IPCC to Client under this Agreement are provided for Client's internal business use and evaluation only. Deliverables do not constitute a transfer of IP ownership.

   Client may use Deliverables for:
   - Understanding the Created IP and IP creation process
   - Compliance and tax documentation (e.g., attaching IP Opportunity Map to tax filings)
   - Internal decision-making regarding whether to license the Created IP

   Client may NOT: Reproduce, distribute, or commercialize Deliverables without IPCC's written consent."
   ```

4. **Assignment and Moral Rights** (70 words):
   ```
   "**4.4 Assignment of Rights Created by IPCC Personnel**
   IPCC represents and warrants that:
   (a) All IPCC personnel who contribute to the Services are employed by IPCC or engaged under contracts that assign all IP rights to IPCC.
   (b) IPCC has obtained waivers of moral rights (where applicable) from all contributors.
   (c) IPCC has full right and authority to own the Created IP and license it to Client.

   [Agent Note: This ensures IPCC's employees' work product belongs to IPCC, not the individual employees]"
   ```

**Quality Checklist**:
- [ ] **CRITICAL**: Created IP owned by IPCC (not Client) - stated explicitly
- [ ] Client acquires NO ownership (only license rights under separate agreement)
- [ ] Rationale provided: IPCC performs DEMPE in IOM
- [ ] **CRITICAL**: Confirmation that Client is NOT assigning IP to IPCC (no UK→IOM transfer)
- [ ] Client Information ownership distinguished from Created IP ownership
- [ ] Deliverables usage rights defined (internal use, not commercial exploitation)
- [ ] IPCC's personnel assignment and moral rights waiver confirmed

---

### SECTION 6: CONFIDENTIALITY AND DATA PROTECTION (300 words)

**Purpose**: Protect Client Information and comply with UK GDPR / IOM DPA 2018.

**Drafting Instructions**:

1. **Confidentiality Obligations** (150 words):
   ```
   "**5. CONFIDENTIALITY**

   **5.1 Confidential Information**
   Each Party ('Receiving Party') shall keep confidential all Confidential Information disclosed by the other Party ('Disclosing Party') and shall not disclose such Confidential Information to third parties without the Disclosing Party's prior written consent.

   'Confidential Information' means:
   - For IPCC: Client Information, Client's business plans, financial data, trade secrets
   - For Client: IPCC's proprietary methodologies, pricing, business strategies (but NOT the Created IP, which is owned by IPCC and may be disclosed as IPCC determines)

   **Exceptions**: Confidential Information does not include information that:
   (a) Is or becomes publicly available through no breach of this Agreement
   (b) Was rightfully known to Receiving Party prior to disclosure
   (c) Is independently developed by Receiving Party without use of Confidential Information
   (d) Is required to be disclosed by law, regulation, or court order (provided Receiving Party gives prompt notice to Disclosing Party)

   **Use Restriction**: Receiving Party shall use Confidential Information solely for the purpose of performing or receiving the Services under this Agreement.

   **Survival**: Confidentiality obligations survive termination of this Agreement for [5] years."
   ```

2. **Data Protection** (150 words):
   ```
   "**5.2 Data Protection and Privacy**

   **Personal Data**: To the extent IPCC processes personal data (as defined in UK GDPR and IOM Data Protection Act 2018) on behalf of Client in performing the Services, the Parties agree:
   (a) IPCC acts as a data processor (not controller) with respect to personal data contained in Client Information
   (b) IPCC shall process personal data only on Client's documented instructions and for the purpose of performing the Services
   (c) IPCC shall implement appropriate technical and organizational measures to protect personal data (encryption, access controls, staff training)
   (d) IPCC shall assist Client with data subject rights requests (access, deletion, etc.) to the extent feasible
   (e) IPCC shall notify Client promptly of any data breach affecting personal data

   **Data Transfer**: Client consents to IPCC processing personal data in the Isle of Man. The Parties acknowledge that the Isle of Man has been recognized by the UK as providing adequate data protection (UK GDPR Article 45) [Agent Note: Verify current adequacy decision status].

   **Sub-Processors**: IPCC may engage sub-processors (e.g., third-party search providers, translation services) provided IPCC imposes equivalent data protection obligations on such sub-processors.

   **Detailed Data Processing Terms**: [If extensive personal data processing is anticipated, attach a Data Processing Addendum as Appendix B incorporating UK GDPR Article 28 requirements]"
   ```

**Quality Checklist**:
- [ ] Confidential Information defined for both parties
- [ ] Exceptions to confidentiality listed (public domain, prior knowledge, legal requirement)
- [ ] Use restriction stated (only for Services purposes)
- [ ] Survival period specified (5 years)
- [ ] Personal data processing addressed (IPCC as processor, Client as controller)
- [ ] Data protection measures referenced (encryption, access controls)
- [ ] Data transfer to IOM authorized (UK adequacy decision noted)
- [ ] Sub-processor rights included

---

### SECTION 7: REPRESENTATIONS, WARRANTIES, AND LIABILITY (400 words)

**Purpose**: Establish mutual warranties and limit liability to commercially reasonable levels.

**Drafting Instructions**:

1. **IPCC Warranties** (120 words):
   ```
   "**6. REPRESENTATIONS AND WARRANTIES**

   **6.1 IPCC Warranties**
   IPCC represents and warrants that:
   (a) **Authority**: IPCC has full power and authority to enter into this Agreement and perform the Services.
   (b) **Professional Standards**: Services will be performed in a professional and workmanlike manner consistent with industry standards for IP creation consultancies.
   (c) **Ownership**: IPCC owns or has rights to all Created IP and Deliverables provided under this Agreement.
   (d) **No Conflicts**: Performing the Services does not violate any agreement, law, or third-party rights.
   (e) **Personnel**: IPCC personnel assigned to the Services have appropriate qualifications and experience.

   **DISCLAIMER**: EXCEPT AS EXPRESSLY SET FORTH ABOVE, IPCC MAKES NO WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE. IPCC does not warrant that Created IP will be successfully registered by IP offices or that Client's use of Created IP will not infringe third-party rights (Client is responsible for clearance and infringement risk)."
   ```

2. **Client Warranties** (80 words):
   ```
   "**6.2 Client Warranties**
   Client represents and warrants that:
   (a) **Authority**: Client has full power and authority to enter into this Agreement.
   (b) **Client Information Accuracy**: Client Information provided to IPCC is accurate, complete, and not misleading. IPCC is entitled to rely on Client Information without independent verification.
   (c) **No Infringement**: Client's business activities and products/services do not infringe third-party IP rights to Client's knowledge.
   (d) **Compliance**: Client complies with all applicable laws, including data protection, tax, and commercial regulations."
   ```

3. **Limitation of Liability** (150 words):
   ```
   "**7. LIMITATION OF LIABILITY**

   **7.1 Exclusion of Consequential Damages**
   NEITHER PARTY SHALL BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES (INCLUDING LOST PROFITS, LOST REVENUE, OR LOST DATA) ARISING OUT OF OR RELATED TO THIS AGREEMENT, WHETHER IN CONTRACT, TORT, OR OTHERWISE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

   **7.2 Cap on Direct Damages**
   IPCC'S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT (WHETHER IN CONTRACT, TORT, OR OTHERWISE) SHALL NOT EXCEED THE TOTAL FEES PAID BY CLIENT TO IPCC IN THE 12 MONTHS PRECEDING THE CLAIM.

   **7.3 Exceptions**
   The above limitations do not apply to:
   (a) Either Party's breach of confidentiality obligations (Section 5)
   (b) Either Party's indemnification obligations (Section 8)
   (c) Either Party's gross negligence, willful misconduct, or fraud
   (d) Either Party's violation of applicable law

   **7.4 Basis of Bargain**
   The Parties acknowledge that the fees reflect the allocation of risk set forth in this Section 7 and that neither Party would enter into this Agreement without these limitations."
   ```

4. **Indemnification** (50 words):
   ```
   "**8. INDEMNIFICATION**

   **8.1 IPCC Indemnification**
   IPCC shall indemnify Client against third-party claims that Created IP owned by IPCC infringes third-party IP rights, provided Client promptly notifies IPCC and cooperates in defense. IPCC's remedy shall be to: (i) modify the infringing IP, (ii) obtain a license for Client, or (iii) refund fees paid.

   **8.2 Client Indemnification**
   Client shall indemnify IPCC against third-party claims arising from: (a) Client's breach of this Agreement, (b) Client's misuse of Created IP, or (c) inaccuracy of Client Information provided to IPCC."
   ```

**Quality Checklist**:
- [ ] IPCC warranties: Authority, professional standards, ownership, no conflicts
- [ ] Client warranties: Authority, Client Information accuracy, compliance
- [ ] Disclaimer of implied warranties included
- [ ] Exclusion of consequential damages (both parties)
- [ ] Liability cap stated (typically fees paid in prior 12 months)
- [ ] Exceptions to liability cap listed (confidentiality breach, gross negligence, fraud)
- [ ] Indemnification provisions (IP infringement, breach, misuse)

---

### SECTION 8: TERM, TERMINATION, AND SURVIVAL (200 words)

**Purpose**: Define agreement duration and termination rights.

**Drafting Instructions**:

```
"**9. TERM AND TERMINATION**

**9.1 Term**
This Agreement commences on the Effective Date and continues until all Services under executed SOWs are completed or the Agreement is terminated in accordance with Section 9.2 ('Term').

**9.2 Termination**
Either Party may terminate this Agreement:
(a) **For Convenience**: Upon [30] days' prior written notice to the other Party (provided all outstanding SOWs shall remain in effect and be completed or terminated separately)
(b) **For Cause**: Immediately upon written notice if the other Party materially breaches this Agreement and fails to cure within [14] days of written notice
(c) **Insolvency**: Immediately upon written notice if the other Party becomes insolvent, enters bankruptcy/administration, or ceases business operations

**9.3 Effect of Termination**
Upon termination:
(a) Client shall pay IPCC for all Services performed and Deliverables provided up to the termination date
(b) IPCC shall deliver all completed Deliverables and Client Information to Client
(c) IPCC retains ownership of all Created IP (Section 4.1 survives)
(d) Each Party shall return or destroy the other Party's Confidential Information (except as required by law or professional standards)

**9.4 Survival**
The following provisions survive termination: Intellectual Property Ownership (Section 4), Confidentiality (Section 5), Limitation of Liability (Section 7), Indemnification (Section 8), Governing Law (Section 10), and any payment obligations accrued prior to termination."
```

**Quality Checklist**:
- [ ] Term defined (continues until SOWs completed or termination)
- [ ] Termination for convenience (30 days' notice)
- [ ] Termination for cause (material breach, 14 days to cure)
- [ ] Termination for insolvency
- [ ] Effect of termination: Payment for services rendered, delivery of work product, return of Confidential Information
- [ ] **CRITICAL**: IPCC retains Created IP ownership upon termination (Section 4.1 survives)
- [ ] Survival provisions listed (IP ownership, confidentiality, liability, payment obligations)

---

### SECTION 9: GENERAL PROVISIONS (300 words)

**Purpose**: Standard contractual boilerplate including governing law, dispute resolution, and miscellaneous terms.

**Drafting Instructions**:

```
"**10. GENERAL PROVISIONS**

**10.1 Governing Law**
This Agreement shall be governed by and construed in accordance with the laws of [England and Wales / Isle of Man], without regard to conflict of laws principles.
[Agent Note: Typically English law for commercial contracts, but parties may choose IOM law or include choice-of-law provision allowing each party to elect]

**10.2 Dispute Resolution**
**Negotiation**: In the event of any dispute arising out of or relating to this Agreement, the Parties shall first attempt to resolve the dispute through good faith negotiations between senior executives within [30] days.
**Arbitration**: If negotiations fail, the dispute shall be resolved by binding arbitration administered by [London Court of International Arbitration (LCIA) / ICC International Court of Arbitration] in accordance with its rules. The arbitration shall be conducted in [London / Douglas, Isle of Man] in English. The arbitrator's award shall be final and binding.
**Court Jurisdiction**: [Alternative to arbitration: "The Parties submit to the exclusive jurisdiction of the courts of England and Wales / Isle of Man for resolution of disputes."]

**10.3 Notices**
All notices under this Agreement shall be in writing and delivered to:
- **IPCC**: [Name], [Title], [IOM Address], Email: [email]
- **Client**: {{client.contact_name}}, {{client.contact_title}}, {{client.address}}, Email: {{client.email}}

Notices are effective upon delivery (email with read receipt, courier with signature, registered mail).

**10.4 Assignment**
Neither Party may assign this Agreement without the other Party's prior written consent, except that IPCC may assign to an affiliate or successor in connection with a merger, acquisition, or sale of substantially all assets.

**10.5 Independent Contractors**
The Parties are independent contractors. This Agreement does not create a partnership, joint venture, agency, or employment relationship.

**10.6 Entire Agreement**
This Agreement (including all SOWs and Appendices) constitutes the entire agreement between the Parties regarding the subject matter and supersedes all prior agreements, understandings, and representations.

**10.7 Amendments**
This Agreement may be amended only by written agreement signed by authorized representatives of both Parties.

**10.8 Severability**
If any provision is found invalid or unenforceable, the remaining provisions shall remain in full force and effect.

**10.9 Waiver**
No waiver of any provision shall constitute a waiver of any other provision or subsequent breach.

**10.10 Counterparts**
This Agreement may be executed in counterparts (including electronic signatures), each of which is an original and all of which constitute one agreement."
```

**Quality Checklist**:
- [ ] Governing law specified (English law or IOM law)
- [ ] Dispute resolution mechanism (arbitration or court jurisdiction)
- [ ] Notice addresses provided (IPCC IOM address, Client UK address)
- [ ] Assignment restrictions (requires consent except for M&A)
- [ ] Independent contractor status confirmed
- [ ] Entire agreement clause
- [ ] Amendment procedure (written agreement required)
- [ ] Severability and waiver provisions
- [ ] Counterparts and electronic signature provision

---

### SECTION 10: EXECUTION AND SIGNATURES (100 words)

**Purpose**: Formalize agreement execution with authorized signatories.

**Drafting Instructions**:

```
"**IN WITNESS WHEREOF**, the Parties have executed this Master Services Agreement as of the Effective Date.

**IPCC [FULL LEGAL NAME]**

By: ___________________________
Name: [NAME]
Title: [Director / Authorized Signatory]
Date: [DATE]
Address: [IOM_ADDRESS], Douglas, Isle of Man

**{{client.name}}**

By: ___________________________
Name: {{client.director_name}}
Title: {{client.director_title}}
Date: [DATE]
Address: {{client.address}}, {{client.jurisdiction}}"
```

**Quality Checklist**:
- [ ] Signature blocks for both parties
- [ ] Signatory names and titles (Director or authorized signatory)
- [ ] Execution date
- [ ] IPCC signatory based in IOM (IOM address)
- [ ] Client signatory based in UK (UK address)

---

## APPENDIX A: INITIAL STATEMENT OF WORK (EXAMPLE)

**Purpose**: Provide example SOW for {{client.name}}'s IP creation engagement.

**Drafting Instructions**:

```
"**STATEMENT OF WORK NO. 1**
**IP Creation Programme for {{client.name}}**

**Effective Date**: [DATE]
**Client**: {{client.name}}
**IPCC Project Lead**: [NAME], IP Manager

**1. Services to be Performed**:
IPCC shall perform the following IP creation services for Client:
- Conduct IP Opportunity Mapping analysis (3-meeting process)
- Create and file [3] UK trademark applications for brands [BRAND_1], [BRAND_2], [BRAND_3]
- Create and file [1] UK patent application for [INVENTION_DESCRIPTION]
- Create and file [2] UK unregistered design rights for [PRODUCT_DESIGNS]
- Develop trade secret protection protocols for Client's [CONFIDENTIAL_INFO]
- Prepare IP Creation Dossier documenting IPCC's creation process
- Draft Outbound License Agreement between IPCC (licensor) and Client (licensee)
- Prepare Valuation Report and Transfer Pricing Study

**2. Deliverables**:
- IP Opportunity Map (Phase 1 deliverable, 3,500+ words)
- Creation Dossier (Phase 4 deliverable, 4,000+ words)
- Trademark applications (filed with UKIPO)
- Patent application (filed with UKIPO)
- Design registration documents
- Trade Secret Protection Manual
- Outbound License Agreement (executed)
- Valuation Report (IVS-compliant, 3,500+ words)
- Transfer Pricing Study (OECD-compliant, 2,500+ words)

**3. Timeline**:
- Week 1-2: Meeting 1 (Discovery) + IP Opportunity Map
- Week 3-6: Research, drafting, Meeting 2 (Deep Dive)
- Week 7-10: Finalization, Meeting 3 (Go-Live), filings
- Total Duration: 10 weeks from Effective Date

**4. Fees**:
- Total Fixed Fee: £[35,000] (covers all Services and Deliverables above)
- Payment Schedule:
  - £[10,500] (30%) upon SOW execution
  - £[14,000] (40%) upon delivery of IP Opportunity Map and draft applications (Week 6)
  - £[10,500] (30%) upon final delivery and License Agreement execution (Week 10)
- Official Filing Fees (reimbursable expenses): Estimated £[3,000-5,000] for UKIPO fees (billed at cost)

**5. IPCC Personnel**:
- [NAME], IP Manager (project lead, IOM-based)
- [NAME], Trademark Specialist (trademark creation, IOM-based)
- [NAME], Patent Attorney (patent drafting, IOM-based)
- [NAME], Legal Counsel (licensing, IOM-based)

**6. Client Responsibilities**:
- Provide Client Information (business plan, product specs, financial forecasts) by [DATE]
- Participate in 3 meetings (in-person or video conference)
- Respond to IPCC questionnaires within [5] business days
- Review and approve draft Deliverables within [7] business days
- Execute License Agreement and provide payment per schedule above

**Acceptance**:

**IPCC [FULL LEGAL NAME]**
By: ___________________________ Date: ________

**{{client.name}}**
By: ___________________________ Date: ________"
```

---

## SECTION 11: COMMERCIAL PURPOSE (BEYOND TAX MITIGATION) (200 words)

**Purpose**: Document non-tax commercial rationale for {{client.name}} engaging IPCC's services (GAAR defense).

**Drafting Instructions**:

```
"**COMMERCIAL PURPOSE STATEMENT**

{{client.name}}'s decision to engage IPCC for IP creation services is driven by commercial objectives beyond UK tax considerations:

**1. Access to Specialized Expertise** (60 words)
{{client.name}} is a [small/medium] {{client.industry}} business with [X] employees. Building in-house IP creation capabilities would require hiring:
- Full-time IP Manager (£60K-80K/year + benefits)
- Trademark Attorney (£50K-70K/year)
- Patent Attorney (£70K-100K/year)
- Legal Counsel for licensing (£60K-80K/year)
**Total annual cost: £240K-330K** vs. IPCC's one-time engagement fee of £[35,000] — **90% cost savings**.

**2. Faster Time-to-Market** (50 words)
IPCC's established IP filing infrastructure (relationships with UKIPO, EUIPO, national offices) and experienced personnel enable filing within [10] weeks, compared to [6-12] months for {{client.name}} to build in-house capabilities. Speed-to-market is critical for {{client.name}}'s [product launch / market entry / competitive positioning].

**3. Risk Diversification** (40 words)
IPCC's multi-client portfolio model spreads IP enforcement and maintenance risks. If {{client.name}}'s business fails, IPCC can re-license the IP to other clients, reducing total IP creation investment risk compared to {{client.name}} owning IP outright.

**4. Focus on Core Business** (50 words)
{{client.name}}'s management can allocate resources to core operations ([manufacturing / sales / customer service / R&D]) rather than IP administration. Engaging IPCC for IP services frees [X] hours/year of management time, allowing focus on revenue-generating activities.

**Conclusion**: The commercial benefits of engaging IPCC would justify this arrangement even in a tax-neutral scenario, satisfying GAAR's 'main purpose' test."
```

**Quality Checklist**:
- [ ] 4+ distinct non-tax commercial benefits
- [ ] Cost savings quantified (in-house team cost vs. IPCC fee)
- [ ] Time-to-market advantage stated
- [ ] Risk diversification explained
- [ ] Core business focus benefit
- [ ] Conclusion addresses GAAR 'main purpose' test

---

## SECTION 12: SUBSTANCE EVIDENCE (IPCC PERFORMS SERVICES IN IOM) (150 words)

**Purpose**: Prove IPCC performs Services in the Isle of Man, supporting DEMPE allocation.

**Drafting Instructions**:

```
"**SUBSTANCE EVIDENCE: IPCC SERVICES PERFORMED IN ISLE OF MAN**

This Master Services Agreement documents that IPCC performs all Services in the Isle of Man:

**1. IPCC Personnel (IOM-Based)** (50 words)
All IPCC personnel assigned to {{client.name}}'s engagement are based in Douglas, Isle of Man:
- [NAME], IP Manager ([IOM_ADDRESS], Douglas, IM1 [POSTCODE])
- [NAME], Trademark Specialist ([IOM_ADDRESS], Douglas, IM1 [POSTCODE])
- [NAME], Patent Attorney ([IOM_ADDRESS], Douglas, IM1 [POSTCODE])
- [NAME], Legal Counsel ([IOM_ADDRESS], Douglas, IM1 [POSTCODE])

**Evidence**: IPCC employment contracts (IOM employer), Isle of Man National Insurance contributions, payroll records.

**2. Service Delivery Location** (40 words)
All IP creation work (research, drafting, analysis, meetings) is performed at IPCC's Douglas office:
- **Address**: [IPCC_IOM_ADDRESS], Douglas, Isle of Man, IM1 [POSTCODE]
- **Office Lease**: [Landlord name], lease term [dates]
- **Utilities**: [Electric, internet, phone in IPCC's name]

**3. IPCC Board Oversight** (30 words)
IPCC's Board of Directors (meeting in Douglas, Isle of Man) approves all material IP creation decisions, including:
- Engagement of {{client.name}} (Board resolution dated [DATE])
- IP Creation Programme scope and pricing (Board minutes [DATE])
- License Agreement terms (Board approval [DATE])

**4. IOM Expenditure** (30 words)
IPCC incurs expenditure in the Isle of Man for Services:
- Payroll for IOM-based personnel: £[AMOUNT]/year
- Office rent and utilities (Douglas): £[AMOUNT]/year
- Professional services (IOM legal counsel, accountants): £[AMOUNT]/year
- IP filing coordination (payments to UKIPO via IOM bank account): £[AMOUNT]

**Evidence**: IPCC bank statements (Isle of Man bank account), vendor invoices (IOM suppliers), expense reports."
```

**Quality Checklist**:
- [ ] IPCC personnel named with IOM addresses
- [ ] Service delivery location specified (IPCC's Douglas office, IOM address)
- [ ] Office lease and utilities documented
- [ ] IPCC Board oversight evidenced (meeting location: Douglas, IOM)
- [ ] IOM expenditure quantified (payroll, rent, professional services)
- [ ] Evidence sources cited (employment contracts, bank statements, Board minutes)

---

## FINAL QUALITY ASSURANCE CHECKLIST

Before finalizing this MSA, confirm:

**Technical Accuracy**:
- [ ] All legal provisions correctly drafted (IP ownership, liability, termination)
- [ ] Fee schedule reflects arm's length pricing (benchmarked)
- [ ] Payment terms clear and commercially reasonable
- [ ] Data protection provisions comply with UK GDPR and IOM DPA 2018

**Compliance**:
- [ ] OECD Transfer Pricing Guidelines Chapter VI alignment (DEMPE to IPCC)
- [ ] UK-IOM tax treaty referenced (withholding tax provisions)
- [ ] Arm's length pricing demonstrated (comparable service fees)
- [ ] No suggestion of UK→IOM IP transfer

**IPCC Mission Alignment**:
- [ ] **IPCC creates IP** (not Client creating and assigning to IPCC)
- [ ] **IPCC owns Created IP** (Client only licenses under separate agreement)
- [ ] **No UK→IOM transfer** language anywhere
- [ ] **DEMPE in IOM** explicitly allocated to IPCC (Section 2.4)
- [ ] **Services performed in IOM** (IPCC personnel, Douglas office)
- [ ] **Commercial purpose** documented (4+ non-tax benefits)
- [ ] **Substance evidence** included (IOM personnel, address, expenditure)

**Defensive Strength**:
- [ ] GAAR defense: Commercial purpose section demonstrates non-tax main purpose
- [ ] CFC defense: Services performed in IOM by IPCC (no UK control)
- [ ] DPT defense: Arm's length service fees (no profit shifting)
- [ ] BEPS Actions 8-10 alignment: DEMPE to IPCC documented

**Document Quality**:
- [ ] 3,000-3,500 word target met
- [ ] Professional legal drafting tone
- [ ] No grammatical/spelling errors
- [ ] All placeholders replaced with client-specific data
- [ ] Consistent formatting and section numbering
- [ ] Example SOW included (Appendix A)

**Stakeholder Readiness**:
- [ ] Client can execute MSA before Meeting 1 (clear terms)
- [ ] Legal advisors can review IP ownership provisions (Section 4)
- [ ] Tax advisors can verify arm's length pricing and DEMPE allocation
- [ ] HMRC/IOM authorities can confirm no UK→IOM transfer

---

## AGENT COORDINATION NOTES

**Inputs Required from Other Agents**:
- **Engagement Letter** (Phase 0): Confirms {{client.name}} is engaging IPCC, establishes overall commercial relationship
- **Client Questionnaire** (Phase 0-2): Provides Client Information used in Services
- **IP Opportunity Map** (Phase 1): Identifies what IP will be created (informs SOW scope)

**Outputs Used by Other Agents**:
- **Creation Dossier** (Phase 4): References this MSA as the contractual basis for IPCC creating IP
- **Outbound License Agreement** (Phase 3): Implements the "separate License Agreement" contemplated in Section 4.1
- **Valuation Report** (Phase 5): May reference MSA service fees as cost basis for IP valuation
- **Transfer Pricing Study** (Phase 6): Cites this MSA to demonstrate arm's length service pricing and DEMPE allocation

**Blocking Dependencies**:
- MUST be executed BEFORE Meeting 1 (establishes contractual relationship)
- MUST precede Creation Dossier (Creation Dossier documents work performed under this MSA)

---

**END OF TEMPLATE GUIDANCE**

**Agent Note**: When using this template:
1. Replace ALL placeholders {{client.name}}, [AMOUNT], [DATE], [NAME], etc.
2. Achieve 3,000-3,500 word final MSA
3. Include example SOW (Appendix A) specific to {{client.name}}
4. Ensure Section 4 (IP Ownership) is crystal clear: IPCC owns Created IP, Client does NOT
5. Document commercial purpose (non-tax benefits) in Commercial Purpose Statement
6. Include substance evidence (IPCC IOM personnel, address, expenditure)
7. Pass Final Quality Assurance Checklist before delivery

**Word Count Target**: 3,000-3,500 words (including SOW example)
**Compliance Standards**: OECD TPG Chapter VI, UK TIOPA 2010 Part 4, UK-IOM Tax Treaty, UK GDPR, IOM DPA 2018
**Defensive Strength**: GAAR, CFC, DPT, BEPS Actions 8-10, IOM ESR 2019
