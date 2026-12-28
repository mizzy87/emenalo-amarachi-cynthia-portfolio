/**
 * Portfolio Content Repository — Emenalo Amarachi Cynthia
 * ---------------------------------------------------------------------------
 * Update biography copy, portrait image, contact URLs, CV link, and real
 * project case studies directly in this file without modifying layout code.
 */

export const PORTFOLIO = {
  person: {
    fullName: 'Emenalo Amarachi Cynthia',
    initials: 'E · A · C',
    role: 'Aspiring Data Analyst',
    toolsLine: ['Excel', 'SQL', 'Power BI'],
    introduction:
      'I am passionate about transforming raw data into meaningful insights that support better business decisions.',
    portraitSrc: null, // Replace null with e.g. '/images/portrait.jpg' when supplied
    portraitAlt: 'Portrait of Emenalo Amarachi Cynthia',
  },

  navigation: [
    { id: 'home', label: 'HOME', href: '#home' },
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'expertise', label: 'EXPERTISE', href: '#expertise' },
    { id: 'projects', label: 'PROJECTS', href: '#projects' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ],

  /**
   * ABOUT / BIOGRAPHY
   * Preserves the supplied statement verbatim without fabricating unverified
   * credentials. Replace `paragraphs` with the full supplied biography text
   * whenever final copy is ready.
   */
  about: {
    folioNum: '01',
    folioLabel: 'ABOUT',
    heading: 'Disciplined Inquiry, Grounded in Evidence.',
    lead:
      'I am passionate about transforming raw data into meaningful insights that support better business decisions.',
    paragraphs: [
      'As an aspiring Data Analyst, Emenalo Amarachi Cynthia focuses on bringing structure, clarity, and analytical rigor to business information. Her practice centers on bridging raw operational records and clear executive understanding through disciplined data preparation, structured querying, and restrained visual reporting.',
      'Working across Microsoft Excel, SQL, Power BI, and Power Query, she approaches every dataset with methodical attention to accuracy, context, and proportion—ensuring that findings remain transparent, verifiable, and directly useful to decision-makers.',
    ],
    editorialNote:
      'Biography copy placeholder: Replace the paragraphs above in src/data/portfolio.js with your full supplied biography text; the editorial typography and proportions will adapt automatically.',
    ledger: [
      { label: 'Name', value: 'Emenalo Amarachi Cynthia' },
      { label: 'Focus', value: 'Aspiring Data Analyst' },
      { label: 'Core Tools', value: 'Excel, SQL, Power BI, Power Query' },
      { label: 'Orientation', value: 'Data Preparation, Reporting & Business Insight' },
    ],
  },

  /**
   * EXPERTISE
   * Strictly typographic layout — no progress bars, percentages, or skill cards.
   */
  expertise: {
    folioNum: '02',
    folioLabel: 'EXPERTISE',
    heading: 'Core Analytical Capabilities',
    subtitle:
      'Four foundational instruments for cleaning, modeling, interrogating, and communicating structured business data.',
    items: [
      {
        num: '01',
        name: 'Excel',
        description:
          'Structured analytical workbooks, lookup and logical formulas, pivot-table summaries, variance reconciliation, and clear management reporting.',
        focus: [
          'Structured formulas & dynamic lookups',
          'Pivot tables & multi-dimensional summaries',
          'Financial & operational variance tables',
        ],
      },
      {
        num: '02',
        name: 'SQL',
        description:
          'Relational database querying, multi-table joins, aggregations, common table expressions, and reproducible extraction for downstream analysis.',
        focus: [
          'Relational joins & schema interrogation',
          'Aggregations, CTEs & window calculations',
          'Data validation & exception auditing',
        ],
      },
      {
        num: '03',
        name: 'Power BI',
        description:
          'Relational data modeling, star-schema architecture, DAX measures, and composed executive reports built for legibility and business alignment.',
        focus: [
          'Star-schema modeling & relationships',
          'DAX measures & time-intelligence logic',
          'Executive reporting & drill-through views',
        ],
      },
      {
        num: '04',
        name: 'Power Query',
        description:
          'Repeatable data ingestion and transformation workflows that standardize raw files, resolve structural inconsistencies, and automate refresh pipelines.',
        focus: [
          'Automated ETL & source consolidation',
          'Schema normalization & unpivoting',
          'Auditable step-by-step data cleaning',
        ],
      },
    ],
  },

  /**
   * SELECTED WORK (RESEARCH PUBLICATION PLACEHOLDERS)
   * Honest structural placeholders ready for real project files, datasets,
   * findings, and screenshots when supplied.
   */
  projects: {
    folioNum: '03',
    folioLabel: 'SELECTED WORK',
    heading: 'Analytical Studies & Research Briefs',
    subtitle:
      'Structured as formal analytical publications. Each entry currently serves as an architectural placeholder awaiting finalized datasets, workbooks, and verified findings.',
    noticeTag: 'ARCHIVE STATUS — PLACEHOLDER EDITION',
    noticeText:
      'No fabricated metrics or invented results are shown. Replace each brief in src/data/portfolio.js once project materials are supplied.',
    items: [
      {
        id: '01',
        number: 'STUDY 01',
        plateType: 'excel-diagnostic',
        status: 'Placeholder · Ready for Project Material',
        title: 'Commercial Performance & Margin Diagnostic Study',
        tools: ['Excel', 'Power Query'],
        shortDescription:
          'Publication placeholder for an end-to-end spreadsheet and Power Query analysis examining revenue composition, cost variance, and operational performance across reporting periods.',
        specs: {
          documentType: 'Analytical Workbook & Brief',
          primaryTools: 'Microsoft Excel, Power Query',
          datasetStatus: 'Awaiting supplied dataset',
          deliverables: 'Cleaned workbook, pivot ledger, executive summary',
        },
        executiveSummary:
          'This research brief is reserved for an upcoming Excel and Power Query analytical project. Once actual source data is supplied, this section will summarize the core business problem, the analytical scope, and the principal commercial conclusions supported by the workbook.',
        businessQuestions: [
          {
            label: 'Primary Objective',
            text: '[Reserved] Define the operational or revenue question guiding the spreadsheet investigation.',
          },
          {
            label: 'Variance Scope',
            text: '[Reserved] Identify which segments, regions, or product lines account for the largest performance shifts.',
          },
          {
            label: 'Decision Outcome',
            text: '[Reserved] State how management can act upon the reconciled summary tables.',
          },
        ],
        methodology: [
          'Ingest raw tabular source files using Power Query with documented column-type enforcement and deduplication rules.',
          'Construct normalized lookup tables and structured Excel ranges to eliminate manual formula fragility.',
          'Build multi-period summary tables and variance schedules formatted with clear visual hierarchy.',
        ],
        findingsPlaceholder: [
          {
            title: 'Key Finding I — Pending Verified Analysis',
            detail:
              'Reserved for verified quantitative evidence extracted directly from the completed Excel workbook.',
          },
          {
            title: 'Key Finding II — Pending Verified Analysis',
            detail:
              'Reserved for segment-level comparison, concentration analysis, or seasonal trend commentary.',
          },
          {
            title: 'Business Recommendation — Pending Verified Analysis',
            detail:
              'Reserved for a concise, evidence-backed operational recommendation tied to the analytical ledger.',
          },
        ],
        appendixLabel: 'POWER QUERY / FORMULA EXHIBIT — TEMPLATE',
        appendixCode: `// Placeholder M transformation structure (replace with project query)
let
    Source = Csv.Document(File.Contents("source_dataset.csv"), [Delimiter=",", Encoding=65001]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    CleanedTypes = Table.TransformColumnTypes(PromotedHeaders, {
        {"Report_Date", type date},
        {"Segment", type text},
        {"Revenue", Currency.Type},
        {"Direct_Cost", Currency.Type}
    }),
    RemovedNulls = Table.SelectRows(CleanedTypes, each [Revenue] <> null)
in
    RemovedNulls`,
        links: [
          { label: 'Workbook File (Pending)', href: null },
          { label: 'GitHub Repository (Pending)', href: null },
        ],
      },
      {
        id: '02',
        number: 'STUDY 02',
        plateType: 'sql-cohort',
        status: 'Placeholder · Ready for Project Material',
        title: 'Relational Customer Retention & Cohort Investigation',
        tools: ['SQL', 'Excel'],
        shortDescription:
          'Publication placeholder for a SQL-driven relational database study investigating customer ordering behavior, retention intervals, and segment concentration.',
        specs: {
          documentType: 'SQL Investigation & Findings Memo',
          primaryTools: 'SQL, Microsoft Excel',
          datasetStatus: 'Awaiting supplied relational schema',
          deliverables: 'Documented SQL scripts, cohort matrix, analytical memo',
        },
        executiveSummary:
          'This research brief is reserved for a relational SQL case study. Upon supplying the project repository and verified query outputs, this monograph will present the database schema, cohort definitions, and empirically grounded findings on customer activity.',
        businessQuestions: [
          {
            label: 'Retention Dynamics',
            text: '[Reserved] Measure how customer activity evolves across consecutive periods following initial acquisition.',
          },
          {
            label: 'Concentration Analysis',
            text: '[Reserved] Determine the share of total volume attributable to recurring versus single-transaction accounts.',
          },
          {
            label: 'Data Integrity Audit',
            text: '[Reserved] Document orphaned keys, null attributes, or duplicate transaction records resolved prior to aggregation.',
          },
        ],
        methodology: [
          'Inspect relational tables, primary/foreign key integrity, date ranges, and record completeness.',
          'Author modular Common Table Expressions (CTEs) and window functions to compute cohort periods cleanly.',
          'Validate aggregated query outputs against raw row counts before compiling summary exhibits.',
        ],
        findingsPlaceholder: [
          {
            title: 'Cohort Observation I — Pending Verified Query Output',
            detail:
              'Reserved for exact retention rates and period-over-period comparisons derived from SQL queries.',
          },
          {
            title: 'Segment Pattern II — Pending Verified Query Output',
            detail:
              'Reserved for behavioral differences across customer tiers, channels, or geographic cohorts.',
          },
          {
            title: 'Strategic Implication — Pending Verified Query Output',
            detail:
              'Reserved for targeted retention or lifecycle recommendations grounded in the relational analysis.',
          },
        ],
        appendixLabel: 'SQL QUERY EXHIBIT — TEMPLATE',
        appendixCode: `-- Placeholder CTE structure (replace with verified project SQL)
WITH first_activity AS (
    SELECT
        customer_id,
        MIN(order_date) AS cohort_date
    FROM orders
    WHERE order_status = 'Completed'
    GROUP BY customer_id
),
cohort_activity AS (
    SELECT
        f.cohort_date,
        o.order_date,
        COUNT(DISTINCT o.customer_id) AS active_customers
    FROM first_activity f
    JOIN orders o ON f.customer_id = o.customer_id
    GROUP BY f.cohort_date, o.order_date
)
SELECT *
FROM cohort_activity
ORDER BY cohort_date, order_date;`,
        links: [
          { label: 'SQL Script Archive (Pending)', href: null },
          { label: 'Schema Documentation (Pending)', href: null },
        ],
      },
      {
        id: '03',
        number: 'STUDY 03',
        plateType: 'powerbi-model',
        status: 'Placeholder · Ready for Project Material',
        title: 'Executive Operations & KPI Reporting Architecture',
        tools: ['Power BI', 'Power Query', 'DAX'],
        shortDescription:
          'Publication placeholder for an interactive Power BI semantic model and multi-page executive report designed for unambiguous operational oversight.',
        specs: {
          documentType: 'Semantic Model & Executive Report',
          primaryTools: 'Power BI, Power Query, DAX',
          datasetStatus: 'Awaiting supplied PBIX & screenshots',
          deliverables: 'Star-schema model, DAX library, executive report pages',
        },
        executiveSummary:
          'This research brief is reserved for a Power BI reporting project. When actual project artifacts are added, this page will showcase the underlying star schema, documented DAX measures, high-resolution report plates, and executive takeaways.',
        businessQuestions: [
          {
            label: 'Executive Visibility',
            text: '[Reserved] Consolidate disparate operational metrics into a single, reconciled reporting cadence.',
          },
          {
            label: 'Time-Intelligence Tracking',
            text: '[Reserved] Compare current-period performance against prior periods and planned targets.',
          },
          {
            label: 'Root-Cause Drill-Through',
            text: '[Reserved] Enable decision-makers to inspect underlying transactional drivers without visual overload.',
          },
        ],
        methodology: [
          'Shape fact and dimension tables in Power Query to establish a clean one-to-many star schema.',
          'Implement explicit DAX measures for period totals, year-over-year variance, and contribution ratios.',
          'Design restrained, grid-aligned report pages prioritizing typographic hierarchy and scannable comparisons.',
        ],
        findingsPlaceholder: [
          {
            title: 'Model Design Highlight — Pending Supplied PBIX',
            detail:
              'Reserved for notes on table granularity, relationship direction, and refresh performance.',
          },
          {
            title: 'Headline Analytical Finding — Pending Supplied PBIX',
            detail:
              'Reserved for verified operational trends surfaced through the completed Power BI report.',
          },
          {
            title: 'Decision Impact — Pending Supplied PBIX',
            detail:
              'Reserved for concrete ways stakeholders use the executive views to guide business actions.',
          },
        ],
        appendixLabel: 'DAX MEASURE EXHIBIT — TEMPLATE',
        appendixCode: `-- Placeholder DAX measure pattern (replace with project DAX)
Operating Margin % :=
VAR TotalRevenue = SUM ( FactPerformance[Revenue] )
VAR TotalCost    = SUM ( FactPerformance[DirectCost] )
RETURN
    DIVIDE ( TotalRevenue - TotalCost, TotalRevenue, BLANK () )`,
        links: [
          { label: 'Interactive Power BI Report (Pending)', href: null },
          { label: 'PBIX Repository (Pending)', href: null },
        ],
      },
    ],
  },

  /**
   * ANALYTICAL APPROACH — SIX STAGES
   */
  approach: {
    folioNum: '04',
    folioLabel: 'ANALYTICAL APPROACH',
    heading: 'Six Stages From Raw Records to Decision Clarity',
    subtitle:
      'A disciplined, repeatable workflow applied to every analytical engagement—from initial acquisition to executive synthesis.',
    stages: [
      {
        num: '01',
        phase: 'Stage One',
        title: 'Data Collection',
        description:
          'Clarifying the business objective, defining required fields, and gathering structured or tabular datasets from trustworthy operational sources.',
      },
      {
        num: '02',
        phase: 'Stage Two',
        title: 'Data Cleaning',
        description:
          'Auditing completeness, resolving duplicates and missing values, reconciling inconsistent formatting, and verifying record-level accuracy.',
      },
      {
        num: '03',
        phase: 'Stage Three',
        title: 'Data Transformation',
        description:
          'Shaping, normalizing, merging, and modeling tables through Power Query and SQL into reproducible structures fit for interrogation.',
      },
      {
        num: '04',
        phase: 'Stage Four',
        title: 'Data Analysis',
        description:
          'Examining patterns, distributions, variances, and underlying relationships using structured queries, aggregations, and comparative baselines.',
      },
      {
        num: '05',
        phase: 'Stage Five',
        title: 'Data Visualization',
        description:
          'Presenting quantitative findings through restrained, properly proportioned charts and tables that favor precision over decorative clutter.',
      },
      {
        num: '06',
        phase: 'Stage Six',
        title: 'Business Insights',
        description:
          'Synthesizing analytical evidence into clear, grounded recommendations that directly inform operational and strategic business decisions.',
      },
    ],
  },

  /**
   * CONTACT & CORRESPONDENCE PLACEHOLDERS
   */
  contact: {
    folioNum: '05',
    folioLabel: 'CONTACT',
    heading: 'Correspondence & Professional Inquiries',
    statement:
      'Available for entry-level Data Analyst roles, internships, and collaborative analytical projects.',
    note:
      'Contact details and curriculum vitae below are structured placeholders—update them in src/data/portfolio.js when ready to publish.',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'cynthia.emenalo@example.com',
        note: 'Placeholder address · Click to copy',
        actionLabel: 'COPY ADDRESS',
        href: 'mailto:cynthia.emenalo@example.com',
        type: 'email',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/emenalo-amarachi-cynthia',
        note: 'Placeholder profile link',
        actionLabel: 'OPEN PROFILE →',
        href: 'https://www.linkedin.com',
        type: 'external',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/emenalo-amarachi-cynthia',
        note: 'Placeholder repository link',
        actionLabel: 'VIEW ARCHIVE →',
        href: 'https://github.com',
        type: 'external',
      },
      {
        id: 'cv',
        label: 'Curriculum Vitae',
        value: 'Emenalo Amarachi Cynthia — CV',
        note: 'Placeholder PDF dossier · Preview or print',
        actionLabel: 'PREVIEW CV →',
        href: null,
        type: 'cv',
      },
    ],
  },
};
