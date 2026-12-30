import { PORTFOLIO } from '../data/portfolio.js';

export const ASSISTANT_SUGGESTIONS = [
  'Who is Emenalo Amarachi Cynthia?',
  'What tools does she use?',
  'Show her selected projects',
  'Explain her 6-stage approach',
  'How can I contact her or view her CV?',
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value) {
  return normalizeText(value)
    .split(' ')
    .filter((token) => token.length > 1);
}

function includesAny(text, phrases) {
  return phrases.some((phrase) => text.includes(phrase));
}

function findStudyByQuery(normalized) {
  const studies = PORTFOLIO.projects.items;

  if (/\b(study\s*0?1|first\s+project|project\s*0?1|margin|commercial|spreadsheet)\b/.test(normalized)) {
    return studies[0];
  }
  if (/\b(study\s*0?2|second\s+project|project\s*0?2|retention|cohort|customer)\b/.test(normalized)) {
    return studies[1];
  }
  if (/\b(study\s*0?3|third\s+project|project\s*0?3|kpi|dashboard|pbix|semantic|operations)\b/.test(normalized)) {
    return studies[2];
  }
  if (/\b(study\s*0?4|fourth\s+project|project\s*0?4|visualization\s+report|insight\s+report)\b/.test(normalized)) {
    return studies[3];
  }
  return null;
}

function findStageByQuery(normalized) {
  const stages = PORTFOLIO.approach.stages;
  const stageMatchers = [
    /\b(stage\s*0?1|step\s*0?1|stage\s+one|data\s+collection|collecting\s+data)\b/,
    /\b(stage\s*0?2|step\s*0?2|stage\s+two|data\s+cleaning|clean\s+data|duplicates|missing\s+values)\b/,
    /\b(stage\s*0?3|step\s*0?3|stage\s+three|data\s+transformation|transforming\s+data|normalizing)\b/,
    /\b(stage\s*0?4|step\s*0?4|stage\s+four|data\s+analysis|analyzing\s+data|patterns|variance)\b/,
    /\b(stage\s*0?5|step\s*0?5|stage\s+five|data\s+visualization|visualizing\s+data|charts)\b/,
    /\b(stage\s*0?6|step\s*0?6|stage\s+six|business\s+insights|recommendations|decision)\b/,
  ];

  for (let i = 0; i < stageMatchers.length; i += 1) {
    if (stageMatchers[i].test(normalized)) {
      return stages[i];
    }
  }
  return null;
}

function searchPortfolioCorpus(queryTokens) {
  if (!queryTokens.length) return null;

  const stopWords = new Set([
    'what', 'does', 'she', 'her', 'about', 'tell', 'me', 'the', 'and', 'for',
    'with', 'how', 'can', 'you', 'this', 'that', 'are', 'is', 'in', 'on',
    'of', 'to', 'do', 'has', 'have', 'any', 'from', 'into', 'your', 'please',
  ]);
  const meaningful = queryTokens.filter((t) => !stopWords.has(t));
  if (!meaningful.length) return null;

  const entries = [];

  for (const item of PORTFOLIO.expertise.items) {
    const haystack = normalizeText(
      `${item.name} ${item.description} ${item.focus.join(' ')}`
    );
    entries.push({
      type: 'expertise',
      score: scoreTokens(meaningful, haystack),
      item,
    });
  }

  for (const study of PORTFOLIO.projects.items) {
    const haystack = normalizeText(
      `${study.number} ${study.title} ${study.categoryLabel} ${study.tools.join(' ')} ${study.shortDescription} ${study.executiveSummary} ${study.methodology.join(' ')}`
    );
    entries.push({
      type: 'study',
      score: scoreTokens(meaningful, haystack),
      item: study,
    });
  }

  for (const stage of PORTFOLIO.approach.stages) {
    const haystack = normalizeText(`${stage.phase} ${stage.title} ${stage.description}`);
    entries.push({
      type: 'stage',
      score: scoreTokens(meaningful, haystack),
      item: stage,
    });
  }

  entries.sort((a, b) => b.score - a.score);
  return entries[0] && entries[0].score >= 1 ? entries[0] : null;
}

function scoreTokens(tokens, haystack) {
  let score = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) {
      score += token.length >= 4 ? 2 : 1;
    }
  }
  return score;
}

export function generateAssistantReply(rawQuery) {
  const query = String(rawQuery || '').trim();
  const normalized = normalizeText(query);
  const tokens = tokenize(query);

  if (!normalized) {
    return {
      answer:
        'Ask me anything about Emenalo Amarachi Cynthia—her background, Excel/SQL/Power BI/Power Query expertise, analytical studies, 6-stage process, CV, or how to get in touch.',
      followUps: ASSISTANT_SUGGESTIONS.slice(0, 3),
    };
  }

  // Greetings
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|greetings|yo)\b/.test(normalized) && tokens.length <= 4) {
    return {
      answer:
        `Hello. I am the portfolio assistant for ${PORTFOLIO.person.fullName}, ${PORTFOLIO.person.role}. How may I help you explore her analytical work, tools, or contact information?`,
      followUps: [
        'What tools does she use?',
        'Show her selected projects',
        'How can I contact her?',
      ],
    };
  }

  // Gratitude / Farewell
  if (/^(thanks|thank\s+you|appreciate|cheers|bye|goodbye|see\s+you)\b/.test(normalized)) {
    return {
      answer:
        'You are very welcome. Feel free to ask if you would like to inspect any research brief, preview her CV, or copy her contact email.',
      actions: [
        { label: 'SELECTED WORK →', type: 'nav', target: 'projects' },
        { label: 'CONTACT →', type: 'nav', target: 'contact' },
      ],
    };
  }

  // Capabilities / Meta question
  if (includesAny(normalized, ['what can you do', 'help me', 'who are you', 'are you ai', 'what are you'])) {
    return {
      answer:
        `I answer questions directly from ${PORTFOLIO.person.fullName}'s portfolio—covering her biography, core tools (Excel, SQL, Power BI, Power Query), four analytical study briefs, six-stage methodology, CV dossier, contact channels, and photo/screenshot management.`,
      followUps: [
        'Who is Emenalo Amarachi Cynthia?',
        'Explain her 6-stage approach',
        'How do I upload portfolio photos?',
      ],
    };
  }

  // Photo / Image upload & Media Manager
  if (
    includesAny(normalized, [
      'upload', 'photo', 'portrait', 'picture', 'image', 'screenshot', 'media manager', 'replace photo',
    ])
  ) {
    return {
      answer:
        'The portfolio reserves dedicated responsive frames for the Homepage Portrait, About Me Portrait, and screenshots across all four studies (Excel, SQL, Power BI, and Data Visualization Reports). You can upload JPG, PNG, or WebP files right in the browser with natural proportions preserved.',
      bullets: [
        'Instant preview: Open the Media Manager below to upload or replace any portrait or screenshot.',
        'Permanent hosting: Place final image files inside public/images/ and reference them in src/data/portfolio.js.',
      ],
      actions: [{ label: 'OPEN MEDIA MANAGER', type: 'media' }],
      followUps: ['Show her selected projects', 'How can I contact her?'],
    };
  }

  // Interactive background question
  if (includesAny(normalized, ['background', 'grid', 'canvas', 'motion', 'animation'])) {
    return {
      answer:
        'Each section features a subtle monochrome Swiss coordinate-grid canvas that responds to pointer movement, taps, and scrolling. Visitors can toggle motion on or off at any time using the INTERACTIVE GRID control in the footer.',
      actions: [{ label: 'TOGGLE GRID MOTION', type: 'toggle-bg' }],
    };
  }

  // CV / Resume
  if (/\b(cv|resume|curriculum\s+vitae|download\s+cv|pdf)\b/.test(normalized)) {
    return {
      answer:
        'A structured Curriculum Vitae placeholder dossier is built into the portfolio. You can preview it, download a plain-text summary immediately, or print/save it as a PDF—and replace it later with a finalized PDF file in public/Emenalo-Amarachi-Cynthia-CV.pdf.',
      actions: [
        { label: 'PREVIEW CV', type: 'cv' },
        { label: 'DOWNLOAD CV SUMMARY', type: 'download-cv' },
      ],
      followUps: ['How can I contact her?', 'What tools does she use?'],
    };
  }

  // Contact / Email / LinkedIn / GitHub / Hiring / Availability
  if (
    includesAny(normalized, [
      'contact', 'email', 'mail', 'linkedin', 'github', 'reach', 'hire', 'hiring',
      'available', 'availability', 'internship', 'job', 'role', 'opportunity', 'work with',
    ])
  ) {
    const emailChannel = PORTFOLIO.contact.channels.find((c) => c.id === 'email');
    return {
      answer: `${PORTFOLIO.contact.statement} The contact directory below provides placeholders for Email (${emailChannel?.value}), LinkedIn, GitHub, and her Curriculum Vitae.`,
      bullets: PORTFOLIO.contact.channels.map(
        (ch) => `${ch.label}: ${ch.value}`
      ),
      actions: [
        { label: 'COPY EMAIL', type: 'copy-email' },
        { label: 'PREVIEW CV', type: 'cv' },
        { label: 'GO TO CONTACT →', type: 'nav', target: 'contact' },
      ],
      followUps: ['Who is Emenalo Amarachi Cynthia?', 'What tools does she use?'],
    };
  }

  // Specific Study 01–04
  const matchedStudy = findStudyByQuery(normalized);
  if (matchedStudy) {
    return {
      answer: `${matchedStudy.number} — "${matchedStudy.title}" (${matchedStudy.tools.join(' · ')}). ${matchedStudy.shortDescription}`,
      bullets: [
        `Document Type: ${matchedStudy.specs.documentType}`,
        `Reserved Exhibit Space: ${matchedStudy.specs.imageSpace}`,
        `Current Status: ${matchedStudy.status}`,
      ],
      actions: [
        { label: `OPEN ${matchedStudy.number} →`, type: 'study', target: matchedStudy.id },
        { label: 'ALL SELECTED WORK →', type: 'nav', target: 'projects' },
      ],
      followUps: ['Show all selected projects', 'What tools does she use?'],
    };
  }

  // Specific Tool Deep-Dives (Power Query must be checked before Power BI)
  if (includesAny(normalized, ['power query', 'powerquery', 'etl', 'm language', 'unpivot'])) {
    const pq = PORTFOLIO.expertise.items.find((i) => i.name === 'Power Query');
    return {
      answer: `Power Query (${pq.num}): ${pq.description}`,
      bullets: pq.focus,
      actions: [
        { label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' },
        { label: 'OPEN STUDY 01 →', type: 'study', target: '01' },
      ],
      followUps: ['Tell me about her Power BI skills', 'Tell me about her Excel skills'],
    };
  }

  if (includesAny(normalized, ['power bi', 'powerbi', 'dax', 'star schema', 'semantic model'])) {
    const pbi = PORTFOLIO.expertise.items.find((i) => i.name === 'Power BI');
    return {
      answer: `Power BI (${pbi.num}): ${pbi.description}`,
      bullets: pbi.focus,
      actions: [
        { label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' },
        { label: 'OPEN STUDY 03 →', type: 'study', target: '03' },
      ],
      followUps: ['Tell me about her SQL skills', 'Explain her 6-stage approach'],
    };
  }

  if (/\b(sql|database|query|queries|cte|joins|relational|window\s+function)\b/.test(normalized)) {
    const sql = PORTFOLIO.expertise.items.find((i) => i.name === 'SQL');
    return {
      answer: `SQL (${sql.num}): ${sql.description}`,
      bullets: sql.focus,
      actions: [
        { label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' },
        { label: 'OPEN STUDY 02 →', type: 'study', target: '02' },
      ],
      followUps: ['Tell me about her Power BI skills', 'Show her selected projects'],
    };
  }

  if (/\b(excel|spreadsheet|workbook|pivot|formula|lookup|vlookup|xlookup)\b/.test(normalized)) {
    const excel = PORTFOLIO.expertise.items.find((i) => i.name === 'Excel');
    return {
      answer: `Microsoft Excel (${excel.num}): ${excel.description}`,
      bullets: excel.focus,
      actions: [
        { label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' },
        { label: 'OPEN STUDY 01 →', type: 'study', target: '01' },
      ],
      followUps: ['Tell me about her Power Query skills', 'Tell me about her SQL skills'],
    };
  }

  // General Expertise / Skills / Tools
  if (
    includesAny(normalized, [
      'skill', 'skills', 'tool', 'tools', 'expertise', 'stack', 'tech', 'software', 'capabilit', 'know', 'proficient',
    ])
  ) {
    return {
      answer:
        `${PORTFOLIO.person.fullName}'s core analytical toolkit centers on four foundational instruments: Excel, SQL, Power BI, and Power Query.`,
      bullets: PORTFOLIO.expertise.items.map(
        (item) => `${item.name} — ${item.focus[0]}; ${item.focus[1].toLowerCase()}.`
      ),
      actions: [{ label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' }],
      followUps: [
        'Tell me about her SQL skills',
        'Tell me about her Power BI skills',
        'Show her selected projects',
      ],
    };
  }

  // Specific stage of the 6-stage Analytical Approach
  const matchedStage = findStageByQuery(normalized);
  if (matchedStage) {
    return {
      answer: `${matchedStage.num} · ${matchedStage.title} (${matchedStage.phase}): ${matchedStage.description}`,
      actions: [{ label: 'VIEW FULL APPROACH →', type: 'nav', target: 'approach' }],
      followUps: ['Explain her 6-stage approach', 'What tools does she use?'],
    };
  }

  // Full 6-stage Analytical Approach
  if (
    includesAny(normalized, [
      'approach', 'process', 'methodology', 'method', 'workflow', 'stage', 'stages', 'how does she work', 'steps',
    ])
  ) {
    return {
      answer:
        'Cynthia applies a disciplined six-stage analytical methodology to move from raw operational records to decision clarity:',
      bullets: PORTFOLIO.approach.stages.map(
        (s) => `${s.num} ${s.title} — ${s.description}`
      ),
      actions: [{ label: 'VIEW ANALYTICAL APPROACH →', type: 'nav', target: 'approach' }],
      followUps: ['Show her selected projects', 'What tools does she use?'],
    };
  }

  // Selected Work / Projects overview
  if (includesAny(normalized, ['project', 'projects', 'work', 'portfolio', 'study', 'studies', 'case', 'brief', 'sample'])) {
    return {
      answer:
        'Selected Work is structured as four formal research publication placeholders—each with dedicated screenshot exhibits and a full detail brief—ready for authentic project artifacts (no fabricated metrics):',
      bullets: PORTFOLIO.projects.items.map(
        (p) => `${p.number}: ${p.title} (${p.tools.join(' / ')})`
      ),
      actions: [
        { label: 'EXPLORE SELECTED WORK →', type: 'nav', target: 'projects' },
        { label: 'OPEN STUDY 01 →', type: 'study', target: '01' },
      ],
      followUps: [
        'Tell me about Study 02',
        'Tell me about Study 03',
        'How do I upload project screenshots?',
      ],
    };
  }

  // About / Biography / Who is Cynthia
  if (
    includesAny(normalized, [
      'who is', 'about', 'bio', 'biography', 'cynthia', 'emenalo', 'amarachi',
      'background', 'profile', 'introduce', 'introduction', 'summary', 'mission',
    ])
  ) {
    return {
      answer: `${PORTFOLIO.person.fullName} is an ${PORTFOLIO.person.role} focused on Excel, SQL, Power BI, and Power Query. In her own words: "${PORTFOLIO.person.introduction}"`,
      bullets: [
        PORTFOLIO.about.paragraphs[0],
        'Focus: Data preparation, structured querying, restrained visual reporting, and decision clarity.',
      ],
      actions: [
        { label: 'READ FULL ABOUT →', type: 'nav', target: 'about' },
        { label: 'PREVIEW CV', type: 'cv' },
      ],
      followUps: [
        'What tools does she use?',
        'Explain her 6-stage approach',
        'How can I contact her?',
      ],
    };
  }

  // Dynamic corpus fallback (catches niche words inside descriptions/methodology)
  const corpusHit = searchPortfolioCorpus(tokens);
  if (corpusHit) {
    if (corpusHit.type === 'expertise') {
      const item = corpusHit.item;
      return {
        answer: `Related capability — ${item.name}: ${item.description}`,
        bullets: item.focus,
        actions: [{ label: 'VIEW EXPERTISE →', type: 'nav', target: 'expertise' }],
        followUps: ['What tools does she use?', 'Show her selected projects'],
      };
    }
    if (corpusHit.type === 'study') {
      const study = corpusHit.item;
      return {
        answer: `Related study — ${study.number}: "${study.title}" (${study.tools.join(' / ')}). ${study.shortDescription}`,
        actions: [
          { label: `OPEN ${study.number} →`, type: 'study', target: study.id },
          { label: 'ALL PROJECTS →', type: 'nav', target: 'projects' },
        ],
        followUps: ['Show her selected projects', 'Explain her 6-stage approach'],
      };
    }
    if (corpusHit.type === 'stage') {
      const stage = corpusHit.item;
      return {
        answer: `Related analytical stage — ${stage.num} ${stage.title}: ${stage.description}`,
        actions: [{ label: 'VIEW APPROACH →', type: 'nav', target: 'approach' }],
        followUps: ['Explain her 6-stage approach', 'What tools does she use?'],
      };
    }
  }

  // Honest out-of-scope fallback (zero fabricated info)
  return {
    answer:
      `That specific detail is not published on ${PORTFOLIO.person.fullName}'s portfolio yet, and I never fabricate credentials or project figures. I can answer questions about her biography, Excel/SQL/Power BI/Power Query capabilities, four analytical study placeholders, six-stage process, CV dossier, or contact channels.`,
    actions: [
      { label: 'ABOUT →', type: 'nav', target: 'about' },
      { label: 'EXPERTISE →', type: 'nav', target: 'expertise' },
      { label: 'CONTACT →', type: 'nav', target: 'contact' },
    ],
    followUps: [
      'Who is Emenalo Amarachi Cynthia?',
      'What tools does she use?',
      'How can I contact her?',
    ],
  };
}
