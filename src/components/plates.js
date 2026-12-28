/**
 * Editorial SVG Analytical Plates
 * ---------------------------------------------------------------------------
 * Precision print-inspired Swiss editorial graphics for the hero specimen
 * report and Selected Work research publication previews.
 * Palette strictly follows:
 *   Warm Ivory (#F5F2EA / #FAF8F3), Deep Midnight Navy (#172536),
 *   Charcoal (#242424), Muted Antique Gold (#A68A59).
 */

export function renderHeroPlateContent(view = 'variance') {
  if (view === 'channels') {
    return `
      <div class="report-plate__heading">
        <div>
          <h2 class="report-plate__title">Regional Contribution &amp; Channel Variance</h2>
          <p class="report-plate__sub">Illustrative specimen comparing baseline plan against observed segment share</p>
        </div>
        <span class="report-plate__unit tabular">INDEX · BASE 100</span>
      </div>

      <div class="plate-canvas">
        <svg viewBox="0 0 560 236" role="img" aria-label="Illustrative editorial dot-and-range chart showing channel variance across four segments">
          <!-- Subtle grid hairlines -->
          <line x1="138" y1="22" x2="138" y2="196" stroke="#242424" stroke-opacity="0.14" stroke-width="1" />
          <line x1="230" y1="22" x2="230" y2="196" stroke="#242424" stroke-opacity="0.12" stroke-width="1" />
          <line x1="322" y1="22" x2="322" y2="196" stroke="#A68A59" stroke-opacity="0.65" stroke-width="1" stroke-dasharray="3 3" />
          <line x1="414" y1="22" x2="414" y2="196" stroke="#242424" stroke-opacity="0.12" stroke-width="1" />
          <line x1="506" y1="22" x2="506" y2="196" stroke="#242424" stroke-opacity="0.14" stroke-width="1" />

          <!-- Benchmark annotation -->
          <text x="322" y="13" text-anchor="middle" fill="#A68A59" font-family="Inter, sans-serif" font-size="9" font-weight="600" letter-spacing="1.2">BENCHMARK 100</text>

          <!-- Horizontal category rows -->
          <!-- Row 1: Direct Institutional -->
          <line x1="0" y1="54" x2="560" y2="54" stroke="#242424" stroke-opacity="0.08" />
          <text x="0" y="51" fill="#242424" font-family="Inter, sans-serif" font-size="11" font-weight="500">Direct Accounts</text>
          <text x="0" y="65" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">Primary recurring channel</text>
          <line x1="322" y1="54" x2="454" y2="54" stroke="#172536" stroke-width="2.5" />
          <circle cx="322" cy="54" r="3.5" fill="#FAF8F3" stroke="#A68A59" stroke-width="1.5" />
          <circle cx="454" cy="54" r="4.5" fill="#172536" />
          <text x="466" y="57.5" fill="#172536" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">114.3</text>

          <!-- Row 2: Enterprise Advisory -->
          <line x1="0" y1="98" x2="560" y2="98" stroke="#242424" stroke-opacity="0.08" />
          <text x="0" y="95" fill="#242424" font-family="Inter, sans-serif" font-size="11" font-weight="500">Regional Retail</text>
          <text x="0" y="109" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">High-volume transactions</text>
          <line x1="322" y1="98" x2="402" y2="98" stroke="#172536" stroke-width="2.5" />
          <circle cx="322" cy="98" r="3.5" fill="#FAF8F3" stroke="#A68A59" stroke-width="1.5" />
          <circle cx="402" cy="98" r="4.5" fill="#172536" />
          <text x="414" y="101.5" fill="#172536" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">108.7</text>

          <!-- Row 3: Wholesale Partners -->
          <line x1="0" y1="142" x2="560" y2="142" stroke="#242424" stroke-opacity="0.08" />
          <text x="0" y="139" fill="#242424" font-family="Inter, sans-serif" font-size="11" font-weight="500">Partner Network</text>
          <text x="0" y="153" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">Contracted distribution</text>
          <line x1="278" y1="142" x2="322" y2="142" stroke="#A68A59" stroke-width="2.5" />
          <circle cx="322" cy="142" r="3.5" fill="#FAF8F3" stroke="#A68A59" stroke-width="1.5" />
          <circle cx="278" cy="142" r="4.5" fill="#A68A59" />
          <text x="268" y="145.5" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">95.2</text>

          <!-- Row 4: Digital Inbound -->
          <line x1="0" y1="186" x2="560" y2="186" stroke="#242424" stroke-opacity="0.08" />
          <text x="0" y="183" fill="#242424" font-family="Inter, sans-serif" font-size="11" font-weight="500">Digital Inbound</text>
          <text x="0" y="197" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">Self-serve acquisition</text>
          <line x1="322" y1="186" x2="371" y2="186" stroke="#172536" stroke-width="2.5" />
          <circle cx="322" cy="186" r="3.5" fill="#FAF8F3" stroke="#A68A59" stroke-width="1.5" />
          <circle cx="371" cy="186" r="4.5" fill="#172536" />
          <text x="383" y="189.5" fill="#172536" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">105.3</text>

          <!-- X Axis Labels -->
          <line x1="138" y1="208" x2="506" y2="208" stroke="#242424" stroke-opacity="0.34" />
          <text x="138" y="224" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">80</text>
          <text x="230" y="224" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">90</text>
          <text x="322" y="224" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">100</text>
          <text x="414" y="224" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">110</text>
          <text x="506" y="224" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">120</text>
        </svg>
      </div>

      <table class="plate-ledger">
        <thead>
          <tr>
            <th>Channel Segment</th>
            <th>Plan Index</th>
            <th>Observed</th>
            <th>Variance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Direct Accounts</td>
            <td>100.0</td>
            <td>114.3</td>
            <td class="plate-ledger__delta">+14.3</td>
          </tr>
          <tr>
            <td>Regional Retail</td>
            <td>100.0</td>
            <td>108.7</td>
            <td class="plate-ledger__delta">+8.7</td>
          </tr>
          <tr>
            <td>Partner Network</td>
            <td>100.0</td>
            <td>95.2</td>
            <td class="plate-ledger__highlight">&minus;4.8</td>
          </tr>
        </tbody>
      </table>
    `;
  }

  if (view === 'ledger') {
    return `
      <div class="report-plate__heading">
        <div>
          <h2 class="report-plate__title">Structured Analytical Reconciliation</h2>
          <p class="report-plate__sub">Illustrative audit ledger illustrating stage-by-stage record integrity from ingestion to reporting</p>
        </div>
        <span class="report-plate__unit tabular">AUDIT SPECIMEN</span>
      </div>

      <div class="plate-canvas">
        <table class="plate-ledger" style="margin-top: 0;">
          <thead>
            <tr>
              <th>Pipeline Stage</th>
              <th>Records</th>
              <th>Exceptions</th>
              <th>Retention</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01 · Raw Source Extract</td>
              <td>48,620</td>
              <td>—</td>
              <td>100.0%</td>
            </tr>
            <tr>
              <td>02 · Deduplication &amp; Null Audit</td>
              <td>47,910</td>
              <td>710</td>
              <td>98.5%</td>
            </tr>
            <tr>
              <td>03 · Schema &amp; Date Normalization</td>
              <td>47,845</td>
              <td>65</td>
              <td>98.4%</td>
            </tr>
            <tr>
              <td>04 · Relational Key Validation</td>
              <td>47,845</td>
              <td>0</td>
              <td class="plate-ledger__delta">98.4%</td>
            </tr>
            <tr>
              <td>05 · Analytical Star Schema</td>
              <td>47,845</td>
              <td>0</td>
              <td class="plate-ledger__highlight">Reconciled</td>
            </tr>
          </tbody>
        </table>

        <div style="margin-top: 1.4rem; padding-top: 1.1rem; border-top: 1px solid rgba(36,36,36,0.14); display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
          <div>
            <div style="font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: #58554F;">Control Check</div>
            <div style="font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; color: #172536; margin-top: 0.2rem;">0 Unmatched Keys</div>
          </div>
          <div>
            <div style="font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: #58554F;">Transformation</div>
            <div style="font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; color: #172536; margin-top: 0.2rem;">Power Query + SQL</div>
          </div>
          <div>
            <div style="font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: #58554F;">Output Standard</div>
            <div style="font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; color: #A68A59; margin-top: 0.2rem;">Executive Ready</div>
          </div>
        </div>
      </div>
    `;
  }

  // Default: 'variance' — Quarterly Revenue & Operating Margin Editorial Plate
  return `
    <div class="report-plate__heading">
      <div>
        <h2 class="report-plate__title">Quarterly Volume Index &amp; Margin Trajectory</h2>
        <p class="report-plate__sub">Illustrative dual-series analytical plate demonstrating editorial data hierarchy</p>
      </div>
      <span class="report-plate__unit tabular">Q1 &ndash; Q4 SPECIMEN</span>
    </div>

    <div class="plate-canvas">
      <svg viewBox="0 0 560 242" role="img" aria-label="Illustrative editorial bar and line chart comparing quarterly volume index against target operating margin">
        <!-- Legend Row (Quiet, typographic, direct) -->
        <rect x="0" y="6" width="12" height="8" fill="#172536" />
        <text x="18" y="13.5" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="500" letter-spacing="0.6">VOLUME INDEX (BARS)</text>

        <line x1="176" y1="10" x2="196" y2="10" stroke="#A68A59" stroke-width="2" />
        <circle cx="186" cy="10" r="3" fill="#A68A59" />
        <text x="203" y="13.5" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="500" letter-spacing="0.6">OPERATING MARGIN % (LINE)</text>

        <line x1="398" y1="10" x2="416" y2="10" stroke="#58554F" stroke-width="1" stroke-dasharray="3 3" />
        <text x="422" y="13.5" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5" letter-spacing="0.5">TARGET (24%)</text>

        <!-- Horizontal Reference Hairlines -->
        <line x1="34" y1="42" x2="526" y2="42" stroke="#242424" stroke-opacity="0.11" />
        <line x1="34" y1="84" x2="526" y2="84" stroke="#242424" stroke-opacity="0.11" />
        <line x1="34" y1="126" x2="526" y2="126" stroke="#242424" stroke-opacity="0.11" />
        <line x1="34" y1="168" x2="526" y2="168" stroke="#242424" stroke-opacity="0.11" />
        <line x1="34" y1="210" x2="526" y2="210" stroke="#242424" stroke-opacity="0.36" />

        <!-- Target benchmark hairline (24% margin) -->
        <line x1="34" y1="99" x2="526" y2="99" stroke="#A68A59" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 3" />

        <!-- Left Y-Axis Labels (Index) -->
        <text x="26" y="45" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">140</text>
        <text x="26" y="87" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">120</text>
        <text x="26" y="129" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">100</text>
        <text x="26" y="171" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">80</text>
        <text x="26" y="213" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="9.5">60</text>

        <!-- Right Y-Axis Labels (Margin %) -->
        <text x="534" y="45" fill="#A68A59" font-family="Inter, sans-serif" font-size="9.5">30%</text>
        <text x="534" y="99" fill="#A68A59" font-family="Inter, sans-serif" font-size="9.5">24%</text>
        <text x="534" y="154" fill="#A68A59" font-family="Inter, sans-serif" font-size="9.5">18%</text>
        <text x="534" y="213" fill="#A68A59" font-family="Inter, sans-serif" font-size="9.5">12%</text>

        <!-- Deep Midnight Navy Architectural Bars (Q1=94, Q2=106, Q3=118, Q4=129) -->
        <!-- Q1 -->
        <rect x="78" y="138" width="44" height="72" fill="#172536" fill-opacity="0.88" />
        <text x="100" y="198" text-anchor="middle" fill="#F5F2EA" font-family="Inter, sans-serif" font-size="9.5" font-weight="500">94.2</text>

        <!-- Q2 -->
        <rect x="198" y="113" width="44" height="97" fill="#172536" fill-opacity="0.92" />
        <text x="220" y="198" text-anchor="middle" fill="#F5F2EA" font-family="Inter, sans-serif" font-size="9.5" font-weight="500">106.4</text>

        <!-- Q3 -->
        <rect x="318" y="88" width="44" height="122" fill="#172536" fill-opacity="0.96" />
        <text x="340" y="198" text-anchor="middle" fill="#F5F2EA" font-family="Inter, sans-serif" font-size="9.5" font-weight="500">118.1</text>

        <!-- Q4 -->
        <rect x="438" y="65" width="44" height="145" fill="#172536" />
        <text x="460" y="198" text-anchor="middle" fill="#F5F2EA" font-family="Inter, sans-serif" font-size="9.5" font-weight="500">129.0</text>

        <!-- Antique Gold Margin Line Series (Q1=21.4%, Q2=23.2%, Q3=25.6%, Q4=27.8%) -->
        <polyline
          fill="none"
          stroke="#A68A59"
          stroke-width="2"
          points="100,122 220,106 340,84 460,64"
        />

        <!-- Line Nodes & Direct Value Annotations -->
        <circle cx="100" cy="122" r="4" fill="#FAF8F3" stroke="#A68A59" stroke-width="2" />
        <text x="100" y="111" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">21.4%</text>

        <circle cx="220" cy="106" r="4" fill="#FAF8F3" stroke="#A68A59" stroke-width="2" />
        <text x="220" y="95" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">23.2%</text>

        <circle cx="340" cy="84" r="4" fill="#FAF8F3" stroke="#A68A59" stroke-width="2" />
        <text x="340" y="73" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">25.6%</text>

        <circle cx="460" cy="64" r="4.5" fill="#A68A59" stroke="#FAF8F3" stroke-width="1.5" />
        <text x="460" y="52" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">27.8%</text>

        <!-- X-Axis Quarter Labels -->
        <text x="100" y="229" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500" letter-spacing="0.8">Q1</text>
        <text x="220" y="229" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500" letter-spacing="0.8">Q2</text>
        <text x="340" y="229" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500" letter-spacing="0.8">Q3</text>
        <text x="460" y="229" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500" letter-spacing="0.8">Q4</text>
      </svg>
    </div>

    <table class="plate-ledger">
      <thead>
        <tr>
          <th>Analytical Dimension</th>
          <th>Q1 Baseline</th>
          <th>Q4 Observed</th>
          <th>Change</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Composite Volume Index</td>
          <td>94.2</td>
          <td>129.0</td>
          <td class="plate-ledger__delta">+36.9%</td>
        </tr>
        <tr>
          <td>Operating Margin Ratio</td>
          <td>21.4%</td>
          <td>27.8%</td>
          <td class="plate-ledger__highlight">+6.4 pts</td>
        </tr>
        <tr>
          <td>Benchmark Variance (vs. 24%)</td>
          <td>&minus;2.6 pts</td>
          <td>+3.8 pts</td>
          <td class="plate-ledger__delta">Above Plan</td>
        </tr>
      </tbody>
    </table>
  `;
}

/**
 * Structural placeholder plates for Selected Work entries & dedicated study pages.
 * Clearly designed as architectural research publication wireframes awaiting
 * actual project charts, workbook excerpts, or Power BI visuals.
 */
export function renderProjectPlate(type) {
  const height = 232;

  if (type === 'sql-cohort') {
    return `
      <svg viewBox="0 0 560 ${height}" role="img" aria-label="Placeholder structural preview for relational SQL cohort matrix study">
        <rect x="0" y="0" width="560" height="${height}" fill="#FAF8F3" />
        <text x="0" y="16" fill="#58554F" font-family="Inter, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4">RELATIONAL COHORT MATRIX · LAYOUT PLACEHOLDER</text>
        <line x1="0" y1="26" x2="560" y2="26" stroke="#242424" stroke-opacity="0.22" />

        <!-- Cohort header columns -->
        <text x="0" y="46" fill="#58554F" font-family="Inter, sans-serif" font-size="9" font-weight="600">COHORT</text>
        <text x="155" y="46" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9">M0</text>
        <text x="235" y="46" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9">M1</text>
        <text x="315" y="46" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9">M2</text>
        <text x="395" y="46" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9">M3</text>
        <text x="475" y="46" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="9">M4</text>

        <!-- Matrix tonal rows (Midnight Navy opacity scale, no fabricated figures) -->
        ${[
          { label: 'Period 01', cols: [0.92, 0.7, 0.54, 0.42, 0.34] },
          { label: 'Period 02', cols: [0.92, 0.66, 0.5, 0.38] },
          { label: 'Period 03', cols: [0.92, 0.72, 0.58] },
          { label: 'Period 04', cols: [0.92, 0.68] },
        ]
          .map((row, rIdx) => {
            const y = 60 + rIdx * 34;
            return `
              <text x="0" y="${y + 18}" fill="#242424" font-family="Inter, sans-serif" font-size="10">${row.label}</text>
              ${row.cols
                .map((op, cIdx) => {
                  const x = 120 + cIdx * 80;
                  return `<rect x="${x}" y="${y}" width="70" height="26" fill="#172536" fill-opacity="${op}" />
                          <line x1="${x + 14}" y1="${y + 13}" x2="${x + 56}" y2="${y + 13}" stroke="#F5F2EA" stroke-opacity="0.45" stroke-width="1" />`;
                })
                .join('')}
            `;
          })
          .join('')}

        <line x1="0" y1="${height - 26}" x2="560" y2="${height - 26}" stroke="#242424" stroke-opacity="0.16" />
        <text x="0" y="${height - 9}" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.2">AWAITING VERIFIED SQL COHORT OUTPUTS</text>
        <text x="560" y="${height - 9}" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">PLATE 02</text>
      </svg>
    `;
  }

  if (type === 'powerbi-model') {
    return `
      <svg viewBox="0 0 560 ${height}" role="img" aria-label="Placeholder structural preview for Power BI star schema and executive report layout">
        <rect x="0" y="0" width="560" height="${height}" fill="#FAF8F3" />
        <text x="0" y="16" fill="#58554F" font-family="Inter, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4">STAR SCHEMA &amp; EXECUTIVE REPORT ARCHITECTURE · PLACEHOLDER</text>
        <line x1="0" y1="26" x2="560" y2="26" stroke="#242424" stroke-opacity="0.22" />

        <!-- Star Schema Diagram -->
        <!-- Connection lines -->
        <line x1="140" y1="74" x2="220" y2="114" stroke="#242424" stroke-opacity="0.35" stroke-width="1" />
        <line x1="140" y1="164" x2="220" y2="128" stroke="#242424" stroke-opacity="0.35" stroke-width="1" />
        <line x1="420" y1="74" x2="340" y2="114" stroke="#242424" stroke-opacity="0.35" stroke-width="1" />
        <line x1="420" y1="164" x2="340" y2="128" stroke="#242424" stroke-opacity="0.35" stroke-width="1" />

        <!-- Central Fact Table -->
        <rect x="210" y="88" width="140" height="68" fill="#172536" />
        <text x="280" y="114" text-anchor="middle" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.2">FACT TABLE</text>
        <text x="280" y="134" text-anchor="middle" fill="#F5F2EA" font-family="Cormorant Garamond, serif" font-size="16">FactTransactions</text>

        <!-- Dimension Nodes -->
        <rect x="20" y="52" width="124" height="44" fill="#EDE8DC" stroke="#242424" stroke-opacity="0.28" />
        <text x="82" y="78" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500">DimCalendar</text>

        <rect x="20" y="142" width="124" height="44" fill="#EDE8DC" stroke="#242424" stroke-opacity="0.28" />
        <text x="82" y="168" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500">DimRegion</text>

        <rect x="416" y="52" width="124" height="44" fill="#EDE8DC" stroke="#242424" stroke-opacity="0.28" />
        <text x="478" y="78" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500">DimProduct</text>

        <rect x="416" y="142" width="124" height="44" fill="#EDE8DC" stroke="#242424" stroke-opacity="0.28" />
        <text x="478" y="168" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="10" font-weight="500">DimCustomer</text>

        <!-- Cardinality indicators -->
        <text x="160" y="84" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600">1 : *</text>
        <text x="160" y="156" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600">1 : *</text>
        <text x="380" y="84" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600">* : 1</text>
        <text x="380" y="156" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600">* : 1</text>

        <line x1="0" y1="${height - 26}" x2="560" y2="${height - 26}" stroke="#242424" stroke-opacity="0.16" />
        <text x="0" y="${height - 9}" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.2">AWAITING POWER BI REPORT PLATES &amp; DAX MEASURES</text>
        <text x="560" y="${height - 9}" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">PLATE 03</text>
      </svg>
    `;
  }

  // Default: 'excel-diagnostic'
  return `
    <svg viewBox="0 0 560 ${height}" role="img" aria-label="Placeholder structural preview for Excel commercial diagnostic study">
      <rect x="0" y="0" width="560" height="${height}" fill="#FAF8F3" />
      <text x="0" y="16" fill="#58554F" font-family="Inter, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4">WORKBOOK VARIANCE STRUCTURE · LAYOUT PLACEHOLDER</text>
      <line x1="0" y1="26" x2="560" y2="26" stroke="#242424" stroke-opacity="0.22" />

      <!-- Horizontal gridlines -->
      <line x1="0" y1="62" x2="560" y2="62" stroke="#242424" stroke-opacity="0.09" />
      <line x1="0" y1="100" x2="560" y2="100" stroke="#242424" stroke-opacity="0.09" />
      <line x1="0" y1="138" x2="560" y2="138" stroke="#242424" stroke-opacity="0.09" />
      <line x1="0" y1="176" x2="560" y2="176" stroke="#242424" stroke-opacity="0.28" />

      <!-- Structural waterfall bars (unlabeled placeholders) -->
      <rect x="26" y="76" width="58" height="100" fill="#172536" />
      <rect x="114" y="54" width="58" height="22" fill="#A68A59" />
      <line x1="84" y1="76" x2="114" y2="76" stroke="#242424" stroke-opacity="0.3" stroke-dasharray="2 2" />

      <rect x="202" y="54" width="58" height="34" fill="#EDE8DC" stroke="#172536" stroke-width="1" />
      <line x1="172" y1="54" x2="202" y2="54" stroke="#242424" stroke-opacity="0.3" stroke-dasharray="2 2" />

      <rect x="290" y="88" width="58" height="26" fill="#A68A59" fill-opacity="0.72" />
      <line x1="260" y1="88" x2="290" y2="88" stroke="#242424" stroke-opacity="0.3" stroke-dasharray="2 2" />

      <rect x="378" y="64" width="58" height="24" fill="#172536" fill-opacity="0.65" />
      <line x1="348" y1="88" x2="378" y2="88" stroke="#242424" stroke-opacity="0.3" stroke-dasharray="2 2" />

      <rect x="466" y="64" width="68" height="112" fill="#172536" />
      <line x1="436" y1="64" x2="466" y2="64" stroke="#242424" stroke-opacity="0.3" stroke-dasharray="2 2" />

      <!-- Axis labels -->
      <text x="55" y="191" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">BASE</text>
      <text x="143" y="191" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">VOLUME</text>
      <text x="231" y="191" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">COST</text>
      <text x="319" y="191" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">MIX</text>
      <text x="407" y="191" text-anchor="middle" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">PRICE</text>
      <text x="500" y="191" text-anchor="middle" fill="#242424" font-family="Inter, sans-serif" font-size="8.5" font-weight="600">NET</text>

      <line x1="0" y1="${height - 26}" x2="560" y2="${height - 26}" stroke="#242424" stroke-opacity="0.16" />
      <text x="0" y="${height - 9}" fill="#A68A59" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.2">AWAITING FINAL EXCEL WORKBOOK &amp; VERIFIED FIGURES</text>
      <text x="560" y="${height - 9}" text-anchor="end" fill="#58554F" font-family="Inter, sans-serif" font-size="8.5">PLATE 01</text>
    </svg>
  `;
}
