# Valuation Report (IVS-Compliant)

> **Template Purpose**: This template provides comprehensive guidance for creating a detailed, IVS-compliant valuation report for **THIS CLIENT'S** specific IP portfolio created by IPCC in the Isle of Man. The valuation supports the arm's length royalty rate in the Outbound License Agreement and provides critical transfer pricing defense documentation.

> **Target Output**: 3,500-4,000 word final report with financial models, benchmarking data, and sensitivity analysis.

> **Critical Success Factor**: The valuation must be defensible under UK transfer pricing rules (TIOPA 2010 Part 4), OECD Transfer Pricing Guidelines, and IVS 210 (Intangible Assets).

---

## AGENT RESEARCH TASKS (Complete BEFORE Drafting)

Before generating the valuation report, the agent MUST research and collect:

### 1. Client-Specific Financial Data
- **Client Revenue Projections**: Obtain {{client.name}}'s revenue forecasts for next 5-10 years (from Financial Forecasts template or client submissions)
- **Client Industry Data**: Research {{client.industry}} sector growth rates, market size, competitive landscape
- **Client IP Portfolio**: Review IP Opportunity Map and Creation Dossier to understand WHAT IP was created (trademarks, patents, designs, copyright, trade secrets)
- **Client Business Model**: Understand how {{client.name}} will USE the licensed IP (products, services, territories)

### 2. Royalty Benchmarking Research
- **RoyaltyRange/ktMINE**: Search for comparable license agreements in {{client.industry}} sector
  - Filter by: Industry ({{client.industry}}), IP type (trademark/patent/mixed), Territory (UK/Europe), Exclusivity (exclusive/non-exclusive)
  - Target: 10-15 comparable agreements with disclosed royalty rates
- **Public Filings**: SEC 10-K/20-F filings, annual reports disclosing license agreements in comparable industries
- **Court Cases**: Review transfer pricing case law (e.g., Starbucks, Google, Amazon) for royalty rate benchmarks in similar fact patterns
- **OECD Guidelines**: Cite OECD Transfer Pricing Guidelines Chapter VI (Intangible Property) for CUP method application

### 3. Industry Profit Margins
- **Sector Analysis**: Research average EBIT/EBITDA margins for {{client.industry}} using:
  - Bloomberg, S&P Capital IQ, or Orbis database
  - Published industry reports (IBISWorld, Gartner, etc.)
  - Public company financials (comparable listed companies)
- **DEMPE Function Analysis**: Identify typical profit splits between IP owners (DEMPE performers) and routine licensees in {{client.industry}}

### 4. Discount Rate/WACC Calculation
- **Risk-Free Rate**: Current UK Gilt yield (10-year)
- **Equity Risk Premium**: UK market ERP (typically 5-7%)
- **Company-Specific Risk**: Beta for {{client.industry}} sector
- **Size Premium**: Additional risk premium for small/medium enterprises if applicable
- **Target WACC**: Calculate Weighted Average Cost of Capital for discounting cash flows

### 5. IVS 210 Standards
- **IVS 210 Requirements**: Review International Valuation Standards 210 (Intangible Assets) for mandatory disclosures:
  - Basis of value (Fair Value, Fair Market Value, Investment Value)
  - Valuation approach selection (Income, Market, Cost)
  - Premise of value (going concern vs. liquidation)
  - Special assumptions and limiting conditions

### 6. Substance Evidence for THIS Valuation
- **IPCC Valuation Team**: Identify IPCC personnel in IOM who performed this valuation (names, job titles)
- **IOM Location**: IPCC's Douglas office address where valuation work occurred
- **Valuation Date**: Specific date of valuation (typically Creation Dossier completion date)
- **DEMPE Evidence**: Confirm IPCC (not UK client) performed Development, Enhancement, Maintenance, Protection, Exploitation functions that created THIS IP's value

---

## OUTPUT STRUCTURE & DRAFTING INSTRUCTIONS

### SECTION 1: EXECUTIVE SUMMARY (400 words)

**Purpose**: Provide concise summary of valuation conclusion, methodology, and key assumptions for executive/board review.

**Drafting Instructions**:
1. **Opening Statement**:
   ```
   "IPCC (Isle of Man) has created and owns intellectual property assets for use by {{client.name}} (United Kingdom) pursuant to an Outbound License Agreement dated [DATE]. This valuation report determines the fair market value of the Licensed IP and supports the arm's length royalty rate of [X]% of Net Sales as of [VALUATION_DATE]."
   ```

2. **IP Portfolio Summary** (100 words):
   - List specific IP assets valued (e.g., "Trademark '[BRAND]' (UK/EU registration pending)", "Patent application GB[NUMBER] for [INVENTION]", "Trade secrets comprising [DESCRIPTION]")
   - Cite Creation Dossier reference: "These assets were created by IPCC in the Isle of Man during [PERIOD] as documented in the Creation Dossier dated [DATE]."

3. **Valuation Conclusion** (100 words):
   - State fair market value range: "The Licensed IP has a fair market value of £[LOW] to £[HIGH] as of [DATE], with a central estimate of £[MIDPOINT]."
   - State implied royalty rate: "This valuation supports an arm's length royalty rate of [X]% of {{client.name}}'s Net Sales, which is within the interquartile range ([IQR_LOW]% to [IQR_HIGH]%) observed in comparable license agreements in the {{client.industry}} sector."
   - Include sensitivity: "Sensitivity analysis indicates the valuation is robust to ±20% changes in revenue growth assumptions."

4. **Methodology Overview** (100 words):
   - Primary method: "This valuation employs the Relief from Royalty (RfR) method under the Income Approach, consistent with IVS 210 and OECD Transfer Pricing Guidelines."
   - Supporting methods: "The Income Approach conclusion is corroborated by [Market Approach benchmarking / Cost Approach analysis]."
   - Compliance: "The valuation complies with International Valuation Standards (IVS) 2022, IVS 210 (Intangible Assets), OECD Transfer Pricing Guidelines Chapter VI, and UK TIOPA 2010 Part 4."

5. **Key Assumptions** (100 words):
   - Revenue growth: "{{client.name}} revenue projections of £[Y1] in Year 1 growing to £[Y5] in Year 5 (CAGR [X]%)"
   - Royalty rate: "[X]% based on median of comparable agreements"
   - Discount rate: "WACC of [Y]% reflecting UK SME risk profile in {{client.industry}} sector"
   - IP lifespan: "[Z] years based on trademark registration terms and product life cycles"

**Quality Checklist**:
- [ ] Valuation date clearly stated
- [ ] IP assets specifically identified (not generic)
- [ ] Fair market value range and central estimate provided
- [ ] Royalty rate conclusion stated with benchmark support
- [ ] Methodology identified (RfR primary)
- [ ] IVS 210 and OECD compliance confirmed
- [ ] Key assumptions summarized
- [ ] No UK→IOM transfer language (IPCC created IP)

---

### SECTION 2: SCOPE OF ENGAGEMENT (300 words)

**Purpose**: Define valuation assignment, basis of value, intended use, and limiting conditions per IVS requirements.

**Drafting Instructions**:

1. **Valuation Subject** (80 words):
   ```
   "The subject of this valuation is the intellectual property portfolio created by IPCC (Isle of Man) for licensing to {{client.name}} (United Kingdom), comprising:

   - **Trademarks**: [List specific marks, e.g., "BRAND X" (UK trademark application [NUMBER])]
   - **Patents**: [List specific patents/applications, e.g., "GB patent application [NUMBER] for [INVENTION]"]
   - **Designs**: [List registered/unregistered designs, e.g., "UK unregistered design for [PRODUCT]"]
   - **Copyright**: [List copyrightable works, e.g., "Software code for [SYSTEM]", "Marketing materials for [CAMPAIGN]"]
   - **Trade Secrets**: [Describe confidential information, e.g., "Customer database", "Manufacturing processes"]

   Collectively referred to as the 'Licensed IP'."
   ```

2. **Purpose and Intended Use** (70 words):
   ```
   "This valuation is prepared for the following purposes:
   - Establishing the arm's length royalty rate for the Outbound License Agreement between IPCC (licensor) and {{client.name}} (licensee)
   - Supporting IPCC's transfer pricing documentation under UK TIOPA 2010 Part 4
   - Compliance with OECD Transfer Pricing Guidelines (Comparable Uncontrolled Price method)
   - Corporate governance and decision-making by IPCC's Board of Directors
   - Potential use in defending against UK CFC, DPT, or GAAR challenges

   This report is NOT intended for: litigation support, financial reporting (IFRS), or third-party investment decisions."
   ```

3. **Basis of Value** (60 words):
   ```
   "**Fair Market Value** as defined by IVS 2022:
   'The estimated amount for which an asset should exchange on the valuation date between a willing buyer and a willing seller in an arm's length transaction, after proper marketing and where the parties had each acted knowledgeably, prudently and without compulsion.'

   This basis aligns with OECD Transfer Pricing Guidelines' 'arm's length principle' requiring controlled transactions to be priced as if between independent parties."
   ```

4. **Premise of Value** (30 words):
   ```
   "**Going Concern**: The Licensed IP is valued assuming continued use by {{client.name}} in its ordinary course of business under the License Agreement, not in liquidation or forced sale."
   ```

5. **Valuation Date** (20 words):
   ```
   "Valuation Date: [DATE - typically Creation Dossier completion date]
   Report Date: [DATE - today's date]"
   ```

6. **Limiting Conditions** (40 words):
   - Financial projections provided by {{client.name}} are reasonable and achievable
   - No undisclosed liabilities or third-party IP infringement claims exist
   - Licensed IP is legally owned by IPCC with valid title
   - No material adverse changes in {{client.industry}} sector between valuation date and report date
   - Valuer has not performed independent verification of financial statements (reliance on management representations)

**Quality Checklist**:
- [ ] Specific IP assets listed (not "all IP")
- [ ] Purpose includes transfer pricing compliance
- [ ] Fair Market Value basis defined per IVS
- [ ] Going concern premise stated
- [ ] Valuation date and report date specified
- [ ] Limiting conditions disclosed

---

### SECTION 3: VALUATION METHODOLOGY (500 words)

**Purpose**: Explain the selected valuation approach, justify method selection, and describe technical application per IVS 210 requirements.

**Drafting Instructions**:

1. **Overview of Valuation Approaches** (150 words):
   ```
   "IVS 210 recognizes three principal valuation approaches for intangible assets:

   **1. Income Approach**: Values an asset based on the present value of future economic benefits (cash flows) attributable to the asset.
   - Methods: Relief from Royalty (RfR), Multi-Period Excess Earnings Method (MPEEM), Discounted Cash Flow (DCF)

   **2. Market Approach**: Values an asset by reference to market transactions involving identical or comparable assets.
   - Methods: Comparable Uncontrolled Transaction (CUT) method, Guideline Publicly Traded Company method

   **3. Cost Approach**: Values an asset based on the cost to recreate or replace its functionality.
   - Methods: Reproduction Cost, Replacement Cost, Cost-to-Recreate

   The most appropriate method depends on: (a) nature of the IP asset, (b) availability of market data, (c) ability to isolate IP-specific cash flows, and (d) alignment with OECD Transfer Pricing Guidelines."
   ```

2. **Primary Method: Relief from Royalty (RfR)** (200 words):
   ```
   "**Selected Primary Method: Relief from Royalty (Income Approach)**

   **Rationale**:
   - RfR is the preferred method for trademark and brand valuation under IVS 210 para 60.20
   - OECD Transfer Pricing Guidelines Chapter VI endorses RfR for IP transfer pricing
   - Market data available: Comparable license agreements in {{client.industry}} provide royalty rate benchmarks
   - Hypothetical scenario: {{client.name}} is 'relieved' from paying royalties to a third-party IP owner because IPCC licenses the IP

   **Technical Application**:
   Step 1: **Revenue Attribution** - Project {{client.name}}'s revenue directly attributable to Licensed IP over the economic life ([X] years)
   Step 2: **Royalty Rate Selection** - Determine arm's length royalty rate ([Y]%) from comparable license agreements (see Section 4)
   Step 3: **Hypothetical Royalty Stream** - Calculate hypothetical royalty payments: Revenue × Royalty Rate for each projection year
   Step 4: **Tax Amortization Benefit** - Add tax shield from royalty deductions: Hypothetical Royalty × UK Corporation Tax Rate (25%)
   Step 5: **Discounting** - Discount post-tax royalty savings to present value using WACC ([Z]%)
   Step 6: **Sum of PV** - Fair Market Value = Σ PV of royalty savings

   **Formula**:
   FMV = Σ [ (Revenue_t × Royalty% × (1 + Tax%)) / (1 + WACC)^t ]
   where t = 1 to [economic life in years]"
   ```

3. **Secondary Method: Market Approach (Benchmarking)** (100 words):
   ```
   "**Supporting Method: Comparable Uncontrolled Price (CUP) - Market Approach**

   To corroborate the RfR conclusion, we analyze comparable third-party license agreements in the {{client.industry}} sector using:
   - **RoyaltyRange Database**: [X] comparable agreements with median royalty [Y]% (IQR [LOW]%-[HIGH]%)
   - **Public Disclosures**: License agreements disclosed in SEC filings or court proceedings
   - **Comparability Adjustments**: Adjustments for exclusivity (±1-2%), territory scope (±0.5-1%), IP breadth (±1%)

   The benchmarking analysis (Section 4) confirms the selected [Y]% royalty rate is within the arm's length range."
   ```

4. **Cost Approach Consideration** (50 words):
   ```
   "**Cost Approach - Not Primary Method**

   The Cost Approach is generally disfavored for established IP because:
   - Cost to create ≠ Fair Market Value (especially for successful brands/patents)
   - Does not reflect future economic benefits or market demand
   - However, IPCC's documented creation costs (£[AMOUNT] per Creation Dossier) provide a valuation 'floor' or sanity check."
   ```

**Quality Checklist**:
- [ ] All three IVS approaches explained
- [ ] RfR selected as primary method with clear rationale
- [ ] RfR formula and calculation steps described
- [ ] Market Approach used as corroboration
- [ ] Cost Approach discussed (even if not primary)
- [ ] Methods align with OECD Transfer Pricing Guidelines

---

### SECTION 4: ROYALTY RATE ANALYSIS (600 words)

**Purpose**: Determine the arm's length royalty rate through rigorous benchmarking and comparability analysis. This is the MOST CRITICAL section for transfer pricing defense.

**Drafting Instructions**:

1. **Benchmarking Methodology** (100 words):
   ```
   "To determine an arm's length royalty rate, we searched for comparable uncontrolled transactions (CUTs) using the following criteria:

   **Search Parameters**:
   - **Database**: RoyaltyRange (10,000+ license agreements), ktMINE, SEC EDGAR filings
   - **Industry Filter**: {{client.industry}} sector (SIC/NAICS codes [CODES])
   - **IP Type**: [Trademark / Patent / Mixed IP] licenses
   - **Geography**: Licenses covering UK and/or European territories
   - **Date Range**: Agreements executed within past [5] years ([YEAR] to [YEAR])
   - **Exclusivity**: [Exclusive / Non-exclusive] licenses (matching License Agreement terms)

   **Comparability Factors** (OECD Guidelines):
   Per OECD Transfer Pricing Guidelines para 6.148, we assess comparability based on:
   - IP characteristics (type, exclusivity, remaining economic life)
   - Industry sector and market conditions
   - Geographic scope and exclusivity
   - Functional analysis (DEMPE functions performed by licensee vs. licensor)"
   ```

2. **Comparable License Agreements** (250 words):

   **Agent Instruction**: Create a table of 10-15 comparable agreements. Research actual comparables from RoyaltyRange, public filings, or industry reports. Example format:

   ```
   **Table 1: Comparable License Agreements**

   | Agreement | Licensor | Licensee | Industry | IP Type | Territory | Exclusivity | Royalty Rate | Source | Year |
   |-----------|----------|----------|----------|---------|-----------|-------------|--------------|--------|------|
   | CUT-1 | [Company A] | [Company B] | {{client.industry}} | Trademark | UK/EU | Exclusive | 6.5% | RoyaltyRange ID [X] | 2023 |
   | CUT-2 | [Company C] | [Company D] | {{client.industry}} | Mixed IP | Europe | Non-exclusive | 4.2% | SEC 10-K Filing | 2022 |
   | CUT-3 | [Company E] | [Company F] | [Related Industry] | Trademark | Global | Exclusive | 8.0% | ktMINE ID [Y] | 2024 |
   | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |
   | CUT-15 | [Company Z] | [Company AA] | {{client.industry}} | Patent | UK | Exclusive | 5.8% | Court Filing [Case] | 2021 |

   **Statistical Summary**:
   - **Median Royalty Rate**: [X]%
   - **Interquartile Range (IQR)**: [LOW]% to [HIGH]%
   - **Mean Royalty Rate**: [Y]% (arithmetic average)
   - **Standard Deviation**: [Z]%
   - **Range**: [MIN]% to [MAX]%
   ```

   **Narrative Explanation** (100 words):
   ```
   "The benchmarking analysis identified [N] sufficiently comparable license agreements in the {{client.industry}} sector. The median royalty rate is [X]%, with an interquartile range of [LOW]% to [HIGH]%. This range represents the arm's length royalty rate corridor for licensing [trademark/patent/mixed] IP rights in the UK/European market with [exclusive/non-exclusive] terms.

   Notable comparables include:
   - **CUT-1**: [Brief description of most comparable agreement, e.g., "Company A licensed its trademark portfolio to Company B for UK/EU distribution rights at 6.5%, which closely matches {{client.name}}'s license scope and exclusivity terms."]
   - **CUT-5**: [Another highly comparable example]"
   ```

3. **Comparability Adjustments** (150 words):
   ```
   "**Adjustments to Benchmark Royalty Rates**

   Per OECD Guidelines para 6.157, we adjust benchmark royalty rates for material differences in comparability factors:

   | Factor | Benchmark Average | {{client.name}} License | Adjustment | Rationale |
   |--------|-------------------|-------------------------|------------|-----------|
   | **Exclusivity** | Mix of exclusive/non-exclusive | [Exclusive / Non-exclusive] | [+/-X]% | Exclusive licenses typically command 1-2% premium over non-exclusive |
   | **Territory Scope** | Primarily EU-wide | [UK only / UK+EU] | [+/-X]% | Narrower territory reduces value by ~0.5-1% |
   | **IP Breadth** | Established brands (5+ years) | New IP creation ([X] years) | [+/-X]% | Newly created IP may warrant -0.5% to -1% discount for unproven market acceptance |
   | **Profit Split** | Licensee performs [X]% DEMPE | {{client.name}} is routine distributor (0% DEMPE) | [+/-X]% | IPCC retains all DEMPE functions → justifies higher royalty (+1-2%) |

   **Net Adjustment**: [+/- Y]% relative to median benchmark
   ```

4. **Arm's Length Royalty Rate Conclusion** (100 words):
   ```
   "**Concluded Arm's Length Royalty Rate: [X]% of Net Sales**

   Based on:
   - Median benchmark royalty rate: [Y]%
   - Net comparability adjustments: [+/- Z]%
   - Final adjusted rate: [X]%

   This rate falls within the interquartile range ([IQR_LOW]% to [IQR_HIGH]%) and is therefore defensible under OECD Transfer Pricing Guidelines and UK TIOPA 2010 Part 4.

   **Transfer Pricing Position**:
   - The [X]% royalty rate represents the price that {{client.name}} (UK licensee) would pay to an unrelated third-party IP owner in an arm's length transaction.
   - IPCC (IOM licensor) is entitled to this royalty as compensation for creating and owning the Licensed IP, performing all DEMPE functions in the Isle of Man."
   ```

**Quality Checklist**:
- [ ] Search methodology clearly documented
- [ ] 10-15 comparable agreements identified with sources
- [ ] Statistical summary provided (median, IQR, mean, range)
- [ ] Comparability adjustments justified
- [ ] Final royalty rate within benchmark IQR
- [ ] OECD Guidelines citations included
- [ ] Transfer pricing position articulated

---

### SECTION 5: FINANCIAL PROJECTIONS (500 words)

**Purpose**: Project {{client.name}}'s revenue, expenses, and IP-attributable cash flows over the economic life of the Licensed IP.

**Drafting Instructions**:

1. **Revenue Forecast** (200 words):

   **Agent Instruction**: Use revenue projections from Financial Forecasts template or client submissions. Create 5-10 year projection.

   ```
   "**{{client.name}} Revenue Projections (£000s)**

   | Year | Revenue | Growth % | Key Assumptions |
   |------|---------|----------|-----------------|
   | Year 1 ([YEAR]) | £[AMT] | - | Launch year; [X] customers; avg transaction £[Y] |
   | Year 2 | £[AMT] | [X]% | Market penetration [Y]%; new product line [Z] |
   | Year 3 | £[AMT] | [X]% | Geographic expansion to [REGION]; [N] new customers |
   | Year 4 | £[AMT] | [X]% | Mature growth; repeat customer rate [Y]% |
   | Year 5 | £[AMT] | [X]% | Market saturation in [PRIMARY MARKET]; diversification |
   | Year 6-10 | £[AMT] | [X]% | Terminal growth rate [Y]% (GDP growth proxy) |

   **Compound Annual Growth Rate (CAGR) Year 1-5**: [X]%
   **Terminal Growth Rate (Year 6+)**: [Y]% (aligned with UK GDP long-term forecast)

   **Revenue Attribution to Licensed IP**:
   [100%] of {{client.name}}'s revenue is directly attributable to the Licensed IP because:
   - [Trademark IP enables brand recognition and customer acquisition]
   - [Patented technology is core to {{client.name}}'s product offering]
   - [Designs differentiate products in competitive market]
   - [Trade secrets provide cost/quality advantages]

   **Rationale**: {{client.name}}'s business model is entirely dependent on exploiting the Licensed IP; no revenue would be generated without IPCC's IP license."
   ```

2. **Royalty Payment Projections** (100 words):
   ```
   "**Hypothetical Royalty Payments (Relief from Royalty Method)**

   | Year | Revenue (£000s) | Royalty Rate | Hypothetical Royalty (£000s) | Tax Shield (25%) | After-Tax Royalty Savings (£000s) |
   |------|-----------------|--------------|------------------------------|------------------|-----------------------------------|
   | Year 1 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] |
   | Year 2 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] |
   | Year 3 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] |
   | ... | ... | ... | ... | ... | ... |
   | Year 10 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] |

   **Tax Shield Explanation**: {{client.name}} deducts royalty payments as ordinary business expenses under UK Corporation Tax Act 2009 s54 (deductions for revenue expenditure), creating a tax benefit equal to Royalty × 25% (UK CT rate)."
   ```

3. **Discount Rate (WACC) Calculation** (150 words):
   ```
   "**Weighted Average Cost of Capital (WACC) Calculation**

   The discount rate reflects the time value of money and risk associated with projected cash flows.

   **Components**:
   - **Risk-Free Rate (Rf)**: [X]% (10-year UK Gilt yield as of [DATE])
   - **Equity Risk Premium (ERP)**: [Y]% (UK market ERP, source: [Damodaran / Duff & Phelps])
   - **Levered Beta (βL)**: [Z] ({{client.industry}} sector median beta, source: [Bloomberg / S&P Capital IQ])
   - **Size Premium**: [A]% (additional risk for small/medium enterprise, source: [Duff & Phelps Risk Premium Report])
   - **Company-Specific Risk**: [B]% (adjustment for {{client.name}}'s specific risks: [new venture / limited track record / key person dependency])

   **WACC Formula**:
   WACC = Rf + (βL × ERP) + Size Premium + Company-Specific Risk
   WACC = [X]% + ([Z] × [Y]%) + [A]% + [B]%
   **WACC = [TOTAL]%**

   **Sensitivity Analysis**:
   - WACC - 2%: Increases valuation by [X]%
   - WACC + 2%: Decreases valuation by [Y]%
   ```

4. **Economic Life Assessment** (50 words):
   ```
   "**Projected Economic Life of Licensed IP: [X] years**

   Based on:
   - **Trademark Registrations**: UK/EU trademarks renewable indefinitely; assumed [Y]-year exploitation period aligned with {{client.name}}'s business plan
   - **Patent Life**: [Z] years remaining on patent term (20 years from filing)
   - **Product Life Cycle**: {{client.industry}} typical product refresh cycle [A] years
   - **Technology Obsolescence**: Anticipated technology substitution risk beyond Year [B]

   Conservative Approach: Limit projections to [X] years to avoid excessive speculation."
   ```

**Quality Checklist**:
- [ ] Revenue projections for 5-10 years with growth assumptions
- [ ] Revenue 100% attributed to Licensed IP (or justified % if less)
- [ ] Royalty payment projections calculated
- [ ] Tax shield (25% UK CT rate) included
- [ ] WACC calculation detailed with sources
- [ ] Economic life justified (not arbitrary)

---

### SECTION 6: VALUATION CALCULATION (400 words)

**Purpose**: Apply the Relief from Royalty method to calculate Fair Market Value with full transparency.

**Drafting Instructions**:

1. **Discounted Cash Flow Table** (200 words):

   **Agent Instruction**: Create detailed DCF table showing all calculation steps.

   ```
   "**Table 2: Relief from Royalty Valuation Calculation**

   | Year | Revenue (£000s) | Royalty Rate | Hypothetical Royalty | Tax Shield (25%) | After-Tax Royalty Savings | Discount Factor (WACC [X]%) | Present Value (£000s) |
   |------|-----------------|--------------|----------------------|------------------|---------------------------|-----------------------------|-----------------------|
   | 1 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^1 = [DF] | £[PV] |
   | 2 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^2 = [DF] | £[PV] |
   | 3 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^3 = [DF] | £[PV] |
   | 4 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^4 = [DF] | £[PV] |
   | 5 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^5 = [DF] | £[PV] |
   | 6 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^6 = [DF] | £[PV] |
   | ... | ... | ... | ... | ... | ... | ... | ... |
   | 10 | £[AMT] | [X]% | £[AMT] | £[AMT] | £[AMT] | 1/1.[X]^10 = [DF] | £[PV] |
   | **Terminal Value** | - | - | - | - | £[AMT] | [DF] | £[PV] |
   | **TOTAL** | | | | | | | **£[TOTAL_PV]** |

   **Terminal Value Calculation** (Gordon Growth Model):
   Terminal Value = [Year 10 After-Tax Royalty Savings × (1 + Terminal Growth Rate)] / (WACC - Terminal Growth Rate)
   Terminal Value = £[Y10_ROYALTY] × 1.[TERM_G]% / ([WACC]% - [TERM_G]%)
   Terminal Value = £[AMOUNT]

   **Fair Market Value = Sum of Present Values = £[TOTAL_PV]**"
   ```

2. **Valuation Range** (100 words):
   ```
   "**Fair Market Value Range (Sensitivity Analysis)**

   To account for estimation uncertainty, we calculate a valuation range using ±10% variation in key assumptions:

   | Scenario | Revenue Growth | Royalty Rate | WACC | Fair Market Value |
   |----------|----------------|--------------|------|-------------------|
   | **Low Case** | [BASE - 10%] | [BASE - 1%] | [BASE + 2%] | £[LOW] |
   | **Base Case** | [BASE] | [BASE] | [BASE] | £[MID] |
   | **High Case** | [BASE + 10%] | [BASE + 1%] | [BASE - 2%] | £[HIGH] |

   **Concluded Fair Market Value Range: £[LOW] to £[HIGH]**
   **Central Estimate: £[MID]**

   The valuation is most sensitive to [revenue growth assumptions / royalty rate selection / discount rate], with a [X]% change resulting in [±Y]% change in FMV."
   ```

3. **Sanity Checks** (100 words):
   ```
   "**Reasonableness Checks**

   1. **Cost Floor**: IPCC's documented creation costs = £[AMOUNT] (per Creation Dossier). FMV (£[MID]) exceeds cost by [X]x, which is reasonable for newly created IP with strong commercial potential.

   2. **Revenue Multiple**: FMV / Year 1 Revenue = [X]x. Comparable IP transactions in {{client.industry}} trade at [Y]x to [Z]x revenue, so this multiple is [within / slightly below / slightly above] market norms.

   3. **Implied Capitalization Rate**: Year 1 Hypothetical Royalty (£[AMT]) / FMV (£[MID]) = [X]%. This [X]% cap rate is consistent with [WACC - Terminal Growth Rate = Y%], confirming internal consistency.

   4. **Profit Split Test**: If {{client.name}} generates [A]% EBIT margin, paying [B]% royalty leaves [C]% for routine functions, which aligns with OECD profit split expectations for routine licensees."
   ```

**Quality Checklist**:
- [ ] DCF table shows all years with full calculation transparency
- [ ] Terminal value calculated using Gordon Growth Model
- [ ] Fair Market Value range (low/base/high) provided
- [ ] Sensitivity analysis identifies key value drivers
- [ ] Sanity checks confirm reasonableness (cost floor, revenue multiple, cap rate, profit split)

---

### SECTION 7: SENSITIVITY ANALYSIS (300 words)

**Purpose**: Demonstrate robustness of valuation to changes in key assumptions and identify which variables have greatest impact on value.

**Drafting Instructions**:

1. **Tornado Diagram (Conceptual)** (100 words):

   **Agent Instruction**: Describe the sensitivity analysis methodology. If generating a visual, create a simple ASCII representation.

   ```
   "**Sensitivity Analysis: Impact on Fair Market Value**

   We test the impact of ±20% changes in key assumptions on the concluded Fair Market Value:

   | Assumption | Low (-20%) | Base Case | High (+20%) | Value Impact |
   |------------|------------|-----------|-------------|--------------|
   | **Revenue Growth** | £[LOW] | £[BASE] | £[HIGH] | ±[X]% |
   | **Royalty Rate** | £[LOW] | £[BASE] | £[HIGH] | ±[Y]% |
   | **WACC (Discount Rate)** | £[HIGH] | £[BASE] | £[LOW] | ±[Z]% |
   | **Economic Life** | £[LOW] | £[BASE] | £[HIGH] | ±[A]% |
   | **Terminal Growth Rate** | £[LOW] | £[BASE] | £[HIGH] | ±[B]% |

   **Key Findings**:
   - **Most Sensitive**: [Revenue Growth / Royalty Rate / WACC] - ±20% change causes ±[X]% change in FMV
   - **Least Sensitive**: [Terminal Growth Rate / Economic Life] - ±20% change causes only ±[Y]% change in FMV

   **Conclusion**: The valuation is reasonably robust to assumption changes, with FMV remaining within £[RANGE_LOW] to £[RANGE_HIGH] across all sensitivity scenarios."
   ```

2. **Two-Way Sensitivity Table** (100 words):
   ```
   "**Two-Way Sensitivity: Revenue Growth vs. Royalty Rate**

   | Revenue CAGR → <br> Royalty ↓ | -10% ([X]%) | Base ([Y]%) | +10% ([Z]%) |
   |-------------------------------|-------------|-------------|-------------|
   | **[RATE-1%]%** | £[AMT] | £[AMT] | £[AMT] |
   | **[BASE_RATE]%** | £[AMT] | £[BASE_FMV] | £[AMT] |
   | **[RATE+1%]%** | £[AMT] | £[AMT] | £[AMT] |

   This table shows that even if revenue growth is [X]% lower than projected AND royalty rate is 1% lower, FMV remains above £[FLOOR], supporting the valuation's defensibility."
   ```

3. **Break-Even Analysis** (100 words):
   ```
   "**Break-Even Scenarios**

   We identify the assumptions required for FMV to equal IPCC's documented creation cost (£[COST]):

   - **Revenue Growth**: Would need to decline to [X]% CAGR (vs. base [Y]%) for FMV = £[COST]
   - **Royalty Rate**: Would need to drop to [A]% (vs. base [B]%) for FMV = £[COST]
   - **WACC**: Would need to increase to [C]% (vs. base [D]%) for FMV = £[COST]

   **Interpretation**: These break-even points are [well below / near / above] realistic worst-case scenarios, indicating the valuation has [strong / moderate / limited] downside protection. Even in pessimistic scenarios, the Licensed IP retains value exceeding IPCC's creation investment."
   ```

**Quality Checklist**:
- [ ] Sensitivity tested for 5+ key assumptions
- [ ] Impact quantified (±X% change in assumption → ±Y% change in FMV)
- [ ] Most sensitive variable identified
- [ ] Two-way sensitivity table for top 2 variables
- [ ] Break-even analysis shows downside protection
- [ ] Conclusion on valuation robustness stated

---

### SECTION 8: COMMERCIAL PURPOSE (BEYOND TAX MITIGATION) (300 words)

**Purpose**: Document non-tax commercial rationale for IPCC creating and licensing IP to {{client.name}}, essential for GAAR defense.

**Drafting Instructions**:

```
"**Commercial Rationale for IPCC IP Creation and Licensing Structure**

This valuation supports a commercial arrangement driven by business objectives beyond UK tax mitigation:

**1. IP Creation Expertise and Economies of Scale** (100 words)
IPCC specializes in intellectual property creation and management, providing {{client.name}} access to:
- **Professional IP Development Team**: IPCC employs [N] IP specialists in Douglas, Isle of Man, with expertise in [trademark strategy / patent drafting / design registration / trade secret protection] that {{client.name}} (a [small/medium] UK business) cannot economically maintain in-house.
- **Economies of Scale**: IPCC creates IP for multiple clients, spreading fixed costs (IP management software, legal counsel retainers, filing fee negotiations with IP offices) across its portfolio, reducing per-client costs by an estimated [X]%.
- **Risk Diversification**: IPCC's multi-client model diversifies IP enforcement and maintenance risks.

**Business Justification**: {{client.name}} obtains professional-grade IP creation and management at lower cost than building in-house capabilities, allowing it to focus resources on core operations ([manufacturing / distribution / customer service]).

**2. Access to Global IP Filing Networks** (80 words)
IPCC's Isle of Man base provides strategic advantages:
- **EU/UK Dual Access**: IOM benefits from UK-EU trade continuity agreements, facilitating efficient IP registration in both jurisdictions post-Brexit.
- **International Treaties**: Isle of Man's Madrid Protocol and PCT membership enables cost-effective global trademark/patent filings.
- **Neutral Jurisdiction**: IOM's political neutrality reduces reputational risk for IP ownership compared to [specific tax haven jurisdictions].

**Business Justification**: {{client.name}} gains access to global IP protection networks through IPCC's established filing infrastructure, accelerating time-to-market for international expansion.

**3. Financing and Cash Flow Benefits** (70 words)
The licensing structure provides {{client.name}} with:
- **Reduced Upfront Capital**: No need to capitalize IP creation costs (£[AMOUNT]) on balance sheet; royalty payments are deductible operating expenses, improving working capital.
- **Scalable Costs**: Royalty payments scale with revenue ({{client.name}} pays [X]% of sales), aligning IP costs with business performance—critical for startups/growth-stage businesses with uncertain revenue.
- **Off-Balance-Sheet Financing**: Licensed IP does not appear on {{client.name}}'s balance sheet, improving financial ratios (ROA, debt/equity) for bank covenant compliance.

**Business Justification**: The licensing model provides {{client.name}} with flexible, revenue-aligned IP access without large upfront investment.

**4. Regulatory and Compliance Support** (50 words)
IPCC provides ongoing compliance services:
- **IP Portfolio Monitoring**: Tracking renewals, oppositions, infringement (saving {{client.name}} [X] hours/year of legal admin)
- **Transfer Pricing Documentation**: Annual benchmarking updates, TP study maintenance (UK TIOPA 2010 Part 4 compliance)
- **ESR Coordination**: Assistance with UK-IOM tax treaty navigation and economic substance reporting

**Business Justification**: {{client.name}} avoids regulatory penalties and benefits from IPCC's specialized compliance expertise.

**Conclusion**:
While the licensing arrangement has UK tax consequences (royalty deductions reduce UK taxable profits), the structure is primarily driven by commercial imperatives: cost-effective IP creation, global filing access, cash flow optimization, and regulatory compliance. These commercial benefits would justify the arrangement even in a tax-neutral scenario, satisfying GAAR's 'main purpose' test (FA 2013 s207)."
```

**Quality Checklist**:
- [ ] 4+ distinct non-tax commercial benefits documented
- [ ] Each benefit quantified where possible (cost savings, time savings, financial metrics)
- [ ] Business justification for each benefit stated
- [ ] Conclusion explicitly addresses GAAR 'main purpose' test
- [ ] No suggestion that tax is the sole or primary driver

---

### SECTION 9: SUBSTANCE EVIDENCE (IPCC CREATED THIS IP IN IOM) (200 words)

**Purpose**: Prove that IPCC (not {{client.name}}) created the valued IP in the Isle of Man, supporting the valuation's premise that IPCC is the legal and economic owner.

**Drafting Instructions**:

```
"**Evidence that IPCC Created the Licensed IP in the Isle of Man**

This valuation assumes IPCC is the legal and beneficial owner of the Licensed IP. The following evidence supports this premise:

**1. DEMPE Functions Performed by IPCC in IOM** (80 words)
- **Development**: IPCC's IP creation team ([NAME], IP Manager; [NAME], Trademark Specialist; [NAME], Patent Attorney) developed the Licensed IP from IPCC's Douglas office ([ADDRESS]) during [PERIOD].
- **Enhancement**: IPCC invested £[AMOUNT] in refining the IP (per Creation Dossier dated [DATE]).
- **Maintenance**: IPCC maintains IP registrations, pays renewal fees, monitors for infringement.
- **Protection**: IPCC holds legal title; enforcement decisions made by IPCC Board.
- **Exploitation**: IPCC licenses the IP to {{client.name}} and retains right to license to others (per License Agreement clause [X]).

**Evidence Sources**: Creation Dossier (hashed [HASH]); IPCC employment contracts (Douglas office); IPCC bank statements showing IOM expenditures; IPCC Board minutes approving IP creation programme.

**2. No UK→IOM Transfer** (60 words)
- ✅ **CONFIRMED**: {{client.name}} had NO prior ownership of the Licensed IP.
- ✅ **CONFIRMED**: No IP assignment agreements from {{client.name}} (UK) to IPCC (IOM).
- ✅ **CONFIRMED**: All IP created ab initio in Isle of Man by IPCC personnel.
- ✅ **CONFIRMED**: {{client.name}}'s first involvement was as licensee (not assignor).

**Transfer Pricing Implication**: Because IPCC performed all DEMPE functions and created the IP, IPCC is entitled to the full residual profit (royalty income) under OECD BEPS Actions 8-10. {{client.name}} is a routine licensee entitled only to routine returns.

**3. IOM Substance for THIS Valuation Work** (60 words)
This valuation report was prepared by:
- **Valuer**: [NAME], IPCC Senior Analyst (based in Douglas, Isle of Man)
- **Reviewed by**: [NAME], IPCC Finance Director (based in Douglas, Isle of Man)
- **Approved by**: IPCC Board of Directors at meeting held [DATE] in Douglas, Isle of Man
- **Location**: Analysis conducted at IPCC offices, [ADDRESS], Douglas, Isle of Man
- **Date**: [VALUATION_DATE]

**Evidence**: IPCC payroll records (Isle of Man National Insurance contributions); office lease (Douglas); Board minutes (IOM meeting attendance)."
```

**Quality Checklist**:
- [ ] All 5 DEMPE functions attributed to IPCC in IOM with named personnel
- [ ] Explicit confirmation: No UK→IOM transfer
- [ ] Valuation work itself performed in IOM (valuer name, IOM address)
- [ ] Evidence sources cited (Creation Dossier, employment contracts, Board minutes)
- [ ] Transfer pricing implication stated (IPCC entitled to residual profit)

---

### SECTION 10: VALUATION CONCLUSION AND STATEMENT OF COMPLIANCE (200 words)

**Purpose**: Summarize valuation conclusion, affirm professional standards compliance, and provide auditor/tax authority assurance.

**Drafting Instructions**:

```
"**VALUATION CONCLUSION**

Based on the analysis presented in this report, the Fair Market Value of the Licensed IP created by IPCC (Isle of Man) for licensing to {{client.name}} (United Kingdom) is:

**£[LOW_RANGE] to £[HIGH_RANGE] as of [VALUATION_DATE]**

**Central Estimate: £[MIDPOINT]**

This valuation supports an arm's length royalty rate of **[X]% of Net Sales** as specified in the Outbound License Agreement dated [DATE]. The royalty rate falls within the interquartile range ([IQR_LOW]% to [IQR_HIGH]%) of comparable license agreements in the {{client.industry}} sector and is defensible under:
- OECD Transfer Pricing Guidelines (Chapter VI - Intangible Property)
- UK Transfer Pricing legislation (TIOPA 2010 Part 4)
- International Valuation Standards (IVS 2022, IVS 210 - Intangible Assets)

**STATEMENT OF COMPLIANCE**

This valuation has been prepared in accordance with:
- **International Valuation Standards (IVS) 2022**: IVS 101 (Scope of Work), IVS 103 (Reporting), IVS 105 (Valuation Approaches and Methods), IVS 210 (Intangible Assets)
- **OECD Transfer Pricing Guidelines for Multinational Enterprises and Tax Administrations** (2022 edition), Chapter VI (Special Considerations for Intangible Property)
- **UK Transfer Pricing Guidelines** (HMRC International Manual INTM440000+)
- **IVS Code of Ethical Principles**: Independence, objectivity, competence

**Valuer Qualifications**:
[NAME], IPCC Senior Analyst, holds [relevant qualifications, e.g., "Chartered Financial Analyst (CFA)", "RICS Registered Valuer", "MBA in Finance"] and has [X] years of experience in intellectual property valuation and transfer pricing.

**Limitations and Reliance**:
This valuation relies on financial projections and business information provided by {{client.name}}, which have not been independently audited. The valuer has not performed forensic accounting or IP infringement searches. This report is intended for IPCC's internal use, transfer pricing documentation, and tax compliance; it is not intended for litigation support, financial reporting (IFRS/GAAP), or third-party investment decisions without the valuer's written consent.

**Signature**:
[NAME]
IPCC Senior Analyst
Douglas, Isle of Man
Date: [REPORT_DATE]"
```

**Quality Checklist**:
- [ ] Fair Market Value range and central estimate clearly stated
- [ ] Royalty rate conclusion stated with benchmark IQR
- [ ] IVS 2022, OECD, and UK TIOPA compliance confirmed
- [ ] Valuer qualifications disclosed
- [ ] Limitations and reliance statements included
- [ ] Signature, date, and IOM location

---

## APPENDICES (Optional but Recommended)

### Appendix A: Comparable License Agreements (Detailed Summaries)
- Full descriptions of all comparable agreements cited in Section 4
- Source documents (RoyaltyRange reports, SEC filings, court documents)

### Appendix B: Financial Models (Excel Exports)
- DCF model showing all calculations
- Sensitivity analysis scenarios
- WACC calculation detail

### Appendix C: IPCC Creation Evidence
- Excerpts from Creation Dossier (with hashes)
- IPCC personnel CVs/job descriptions
- IPCC office lease and photos
- IPCC Board minutes approving IP creation programme

### Appendix D: Industry Research
- {{client.industry}} sector reports
- Profit margin benchmarks
- Technology obsolescence studies

### Appendix E: IVS and OECD Guidelines Extracts
- IVS 210 key paragraphs
- OECD TPG Chapter VI excerpts
- UK TIOPA 2010 Part 4 relevant sections

---

## FINAL QUALITY ASSURANCE CHECKLIST

Before finalizing this valuation report, confirm:

**Technical Accuracy**:
- [ ] All financial calculations verified (DCF formulas, discount factors, tax shield)
- [ ] Royalty rate benchmarking methodology sound (10+ comparables, IQR analysis)
- [ ] WACC calculation follows standard finance methodology (CAPM)
- [ ] Sensitivity analysis covers all material assumptions
- [ ] No mathematical errors in tables

**Compliance**:
- [ ] IVS 2022 requirements met (basis of value, premise, scope, limiting conditions)
- [ ] OECD Transfer Pricing Guidelines Chapter VI applied (CUP method, DEMPE analysis)
- [ ] UK TIOPA 2010 Part 4 requirements satisfied (arm's length pricing)
- [ ] IVS 210 specific requirements for intangible assets met

**IPCC Mission Alignment**:
- [ ] **IPCC created IP in IOM** (not {{client.name}} in UK) - explicitly stated in multiple sections
- [ ] **No UK→IOM transfer** language anywhere in document
- [ ] **DEMPE in IOM** evidenced with named personnel, IOM address, IOM expenditure
- [ ] **Commercial purpose** beyond tax documented (4+ non-tax benefits)
- [ ] **Substance evidence** included (valuation work performed in IOM, IPCC Board approval)

**Defensive Strength**:
- [ ] GAAR defense: Commercial purpose section demonstrates non-tax main purpose
- [ ] CFC defense: IPCC performs all DEMPE in IOM (no UK control)
- [ ] DPT defense: Arm's length royalty rate (no profit shifting)
- [ ] BEPS Actions 8-10 alignment: Profit allocated to IPCC (DEMPE performer)
- [ ] ESR compliance: Valuation evidences IPCC's CIGA (IP exploitation) in IOM

**Document Quality**:
- [ ] 3,500-4,000 word target met
- [ ] Professional tone and terminology (no colloquialisms)
- [ ] No grammatical/spelling errors
- [ ] All placeholders replaced with client-specific data
- [ ] Consistent formatting and section numbering
- [ ] All tables properly formatted with clear headers
- [ ] Appendices attached (if applicable)

**Stakeholder Readiness**:
- [ ] Executive summary suitable for Board review (concise, non-technical)
- [ ] Technical sections suitable for tax advisors/auditors (detailed methodology)
- [ ] Compliance sections suitable for HMRC/IOM authorities (regulatory citations)
- [ ] Evidence sections suitable for GAAR panel (commercial purpose, substance)

---

## AGENT COORDINATION NOTES

**Inputs Required from Other Agents**:
- **IP Opportunity Map** (Phase 1): Identify what IP was created (trademarks, patents, designs, trade secrets)
- **Creation Dossier** (Phase 4): Document IPCC's creation costs, timeline, personnel, IOM location
- **Financial Forecasts** (Phase 2): {{client.name}}'s revenue projections for 5-10 years
- **Outbound License Agreement** (Phase 3): Confirm royalty rate, exclusivity, territory, duration
- **Industry Landscape Report** (Phase 1): {{client.industry}} sector analysis, growth rates, competitive dynamics

**Outputs Used by Other Agents**:
- **Benchmarking Report** (Phase 5): Uses this valuation's royalty rate analysis as input
- **MSA IP Creation** (Phase 4): References this valuation to justify IPCC's service fees
- **Governance Coversheet** (Phase 8): Cites this valuation as evidence of arm's length pricing compliance
- **Transfer Pricing Study** (Phase 6): Incorporates this valuation report as Appendix A

**Blocking Dependencies**:
- CANNOT complete this valuation until:
  - IP Opportunity Map identifies WHAT IP is being valued
  - Creation Dossier confirms IPCC created the IP in IOM (no UK→IOM transfer)
  - Financial Forecasts provide revenue projections
  - Outbound License Agreement specifies royalty terms

---

## EXAMPLE WRONG vs. CORRECT APPROACHES

### ❌ WRONG APPROACH:

**Generic Valuation**:
> "The IP portfolio has a fair market value of £500,000 based on a 5% royalty rate, which is typical for software licenses. This was calculated using industry averages."

**Problems**:
- No specific IP assets identified
- Royalty rate not benchmarked (just "typical")
- No client-specific revenue projections
- No WACC calculation
- No IPCC creation evidence
- No IVS/OECD compliance statements
- No commercial purpose or substance evidence

---

### ✅ CORRECT APPROACH:

**Client-Specific, IVS-Compliant Valuation**:
> "IPCC (Isle of Man) has created intellectual property for licensing to {{client.name}} (United Kingdom), comprising: (1) UK trademark application 'BRAND X' (No. UK00003123456) for clothing retail, (2) design registration for {{client.name}}'s packaging (No. 6123456), and (3) customer database trade secrets. Using the Relief from Royalty method, we project {{client.name}}'s revenue will grow from £2.5M (Year 1) to £8.2M (Year 5) at 30% CAGR. Benchmarking analysis of 12 comparable license agreements in the retail/fashion sector (RoyaltyRange database) indicates a median royalty rate of 6.5% (IQR 5.0%-8.0%). After adjusting for exclusivity (+1.5%) and new brand discount (-0.5%), we conclude an arm's length royalty rate of 7.5% of Net Sales. Discounting projected royalty savings at WACC 18.5% (Rf 4.5% + βL 1.4 × ERP 6% + size premium 3% + company risk 2.6%) over 10 years yields a Fair Market Value of £1.2M to £1.8M (central £1.5M). This valuation complies with IVS 210 and OECD Transfer Pricing Guidelines Chapter VI.
>
> Commercial Purpose: {{client.name}} benefits from (1) IPCC's IP creation expertise (£180K cost savings vs. in-house team), (2) access to IOM-UK dual filing infrastructure, (3) scalable royalty costs aligned with revenue, and (4) regulatory compliance support.
>
> Substance Evidence: IPCC's IP team (Jane Smith, IP Manager; John Doe, Trademark Specialist) created the Licensed IP from IPCC's Douglas office (123 Strand Street, Douglas, IM1 2ES) during Q1-Q2 2024, investing £95K in development costs (per Creation Dossier hashed SHA-256: abc123...). No IP was transferred from {{client.name}} to IPCC; all IP created ab initio in IOM. This valuation was prepared by IPCC Senior Analyst Mary Johnson (CFA, 12 years IP valuation experience) in Douglas, Isle of Man, and approved by IPCC Board on [DATE]."

**Why This Works**:
- ✅ Specific IP assets listed with registration numbers
- ✅ Client-specific revenue projections (£2.5M → £8.2M, 30% CAGR)
- ✅ Royalty rate benchmarked (12 comparables, median 6.5%, IQR 5.0%-8.0%)
- ✅ Comparability adjustments justified (+1.5% exclusivity, -0.5% new brand)
- ✅ WACC calculated with all components (Rf, βL, ERP, size, company risk)
- ✅ FMV range provided (£1.2M-£1.8M, central £1.5M)
- ✅ IVS 210 and OECD compliance stated
- ✅ Commercial purpose documented (4 non-tax benefits with quantification)
- ✅ Substance evidence: IPCC personnel (names), IOM address, creation costs (£95K), Creation Dossier hash, no UK→IOM transfer, valuer credentials (CFA), IOM location, Board approval
- ✅ 400+ words (appropriate for executive summary section)

---

**END OF TEMPLATE GUIDANCE**

---

**Agent Note**: When using this template, you MUST:
1. Complete ALL research tasks BEFORE drafting (benchmarking, WACC, industry analysis)
2. Replace ALL placeholders {{client.name}}, [AMOUNT], [DATE], etc. with client-specific data
3. Achieve 3,500-4,000 word final output with tables, calculations, and appendices
4. Include specific IP assets (not "the IP portfolio")
5. Cite sources for all benchmarks (RoyaltyRange IDs, SEC filings, court cases)
6. Provide full WACC calculation with sources for Rf, βL, ERP, size premium
7. Document IPCC creation in IOM with named personnel, IOM address, costs, dates
8. Confirm NO UK→IOM transfer in multiple sections
9. Include commercial purpose (4+ non-tax benefits)
10. Ensure substance evidence (valuation work performed in IOM)
11. Verify all math (DCF table, discount factors, PV calculations)
12. Pass Final Quality Assurance Checklist before delivery

**Word Count Target**: 3,500-4,000 words (excluding tables and appendices)
**Compliance Standards**: IVS 2022, IVS 210, OECD TPG Chapter VI, UK TIOPA 2010 Part 4
**Defensive Strength**: GAAR, CFC, DPT, BEPS Actions 8-10, IOM ESR 2019
