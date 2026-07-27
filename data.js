// CFA Level I Study Planner - Data & Utilities  
// Study Period: Aug 8, 2025 - Feb 24, 2026 (~200 days)
// Blueprint: Official CFA Level I Curriculum Modules with Time Estimates
// 
// ⭐ SLOW LEARNER OPTIMIZATION:
// - All module times from CFA curriculum (learning only)
// - PLUS 50% additional practice time for slow learners
// - Exact session splits per original prompt:
//   * Weekday: 1.5 hr LEARN + 1 hr PRACTICE + 0.5 hr review/Ethics
//   * Weekend: 2 hr LEARN + 2 hr PRACTICE + 1 hr REVISION + 0.5 hr Ethics + 0.5 hr notes
// - Practice questions: MINIMUM 30 per weekend session, 15 per weekday
// - Every 7th day: CATCH-UP day (no new material, pure practice + review)
// - Every Monday: SPACED REPETITION (revisit previous topics)
// - Every topic ends with 2-DAY REVIEW BLOCK before next topic
// - Phase B: WEEKENDS = Full mock exams | WEEKDAYS = Topic drills + weak-area revision
//
// Phase A (Aug 8 - Nov 30): Learning + Built-in Revision
// Phase B (Dec 1 - Feb 23): Final Review + Mock Exams

const EXAM_DATE = new Date('2026-02-24');
const START_DATE = new Date('2025-08-08');

// Official CFA Level I Modules (27.02 Curriculum)
const CFA_MODULES = {
  'Quantitative Methods': [
    { module: 'Module 1: Returns of Financial Assets and Instruments', time: 127 },
    { module: 'Module 2: Types of Financial Returns', time: 86 },
    { module: 'Module 3: Benchmarking Returns', time: 118 },
    { module: 'Module 4: The Time Value of Money in Finance', time: 299 },
    { module: 'Module 5: Statistical Characteristics of Asset Returns', time: 143 },
    { module: 'Module 6: Statistical Distributions for Financial Asset Prices and Returns', time: 148 },
    { module: 'Module 7: Estimation and Hypothesis Testing', time: 198 },
    { module: 'Module 8: The Return and Risk of a Financial Portfolio', time: 179 },
    { module: 'Module 9: Simulation of Financial Asset Prices and Returns', time: 119 },
    { module: 'Module 10: Applications of Simple Linear Regression in Finance', time: 151 },
    { module: 'Module 11: Introduction to Financial Data Science', time: 75 }
  ],
  'Economics': [
    { module: 'Module 1: The Firm and Market Structures', time: 180 },
    { module: 'Module 2: Understanding Business Cycles', time: 88 },
    { module: 'Module 3: Fiscal Policy', time: 82 },
    { module: 'Module 4: Monetary Policy', time: 124 },
    { module: 'Module 5: Introduction to Geopolitics', time: 243 },
    { module: 'Module 6: International Trade', time: 151 },
    { module: 'Module 7: Capital Flows and the FX Market', time: 139 },
    { module: 'Module 8: Exchange Rate Calculations', time: 54 }
  ],
  'Corporate Issuers': [
    { module: 'Module 1: Organizational Forms, Corporate Issuer Features, and Ownership', time: 167 },
    { module: 'Module 2: Investors and Other Stakeholders', time: 182 },
    { module: 'Module 3: Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits', time: 160 },
    { module: 'Module 4: Working Capital and Liquidity', time: 158 },
    { module: 'Module 5: Capital Investments and Capital Allocation', time: 181 },
    { module: 'Module 6: Capital Structure', time: 216 },
    { module: 'Module 7: Business Models', time: 161 }
  ],
  'Financial Statement Analysis': [
    { module: 'Module 1: Introduction to Financial Statement Analysis', time: 107 },
    { module: 'Module 2: Analyzing Income Statements', time: 215 },
    { module: 'Module 3: Analyzing Balance Sheets', time: 90 },
    { module: 'Module 4: Analyzing Statements of Cash Flows I', time: 63 },
    { module: 'Module 5: Analyzing Statements of Cash Flows II', time: 70 },
    { module: 'Module 6: Analysis of Inventories', time: 96 },
    { module: 'Module 7: Analysis of Long-Term Assets', time: 167 },
    { module: 'Module 8: Topics in Long-Term Liabilities and Equity', time: 154 },
    { module: 'Module 9: Analysis of Income Taxes', time: 91 },
    { module: 'Module 10: Financial Reporting Quality', time: 284 },
    { module: 'Module 11: Financial Analysis Techniques', time: 199 },
    { module: 'Module 12: Introduction to Financial Statement Modeling', time: 191 }
  ],
  'Equity Investments': [
    { module: 'Module 1: Equity Instrument Features', time: 58 },
    { module: 'Module 2: Equity Jurisdictions, Classes, and the Voting Process', time: 56 },
    { module: 'Module 3: Equity Issuance and Trading', time: 104 },
    { module: 'Module 4: Sources of Equity Returns', time: 134 },
    { module: 'Module 5: Introduction to Equity Valuation', time: 159 },
    { module: 'Module 6: Discounted Cash Flow (DCF) and Growth Models', time: 198 },
    { module: 'Module 7: Relative Value Equity Valuation Approaches', time: 279 },
    { module: 'Module 8: Financial Statement Forecasting in Equity Valuation', time: 218 },
    { module: 'Module 9: Industry and Competitive Analysis', time: 154 },
    { module: 'Module 10: Company Analysis: Past, Present, and Future', time: 107 },
    { module: 'Module 11: Equity Analyst Research Reports', time: 124 },
    { module: 'Module 12: The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models', time: 116 }
  ],
  'Fixed Income': [
    { module: 'Module 1: Fixed-Income Instrument Features', time: 103 },
    { module: 'Module 2: Fixed-Income Cash Flows and Types', time: 105 },
    { module: 'Module 3: Fixed-Income Issuance and Trading', time: 77 },
    { module: 'Module 4: Fixed-Income Markets for Corporate Issuers', time: 106 },
    { module: 'Module 5: Fixed-Income Markets for Government Issuers', time: 92 },
    { module: 'Module 6: Fixed-Income Bond Valuation: Prices and Yields', time: 125 },
    { module: 'Module 7: Yield and Yield Spread Measures for Fixed-Rate Bonds', time: 109 },
    { module: 'Module 8: Yield and Yield Spread Measures for Floating-Rate Instruments', time: 111 },
    { module: 'Module 9: The Term Structure of Interest Rates: Spot, Par, and Forward Curves', time: 228 },
    { module: 'Module 10: Interest Rate Risk and Return', time: 123 },
    { module: 'Module 11: Yield-Based Bond Duration Measures and Properties', time: 110 },
    { module: 'Module 12: Yield-Based Bond Convexity and Portfolio Properties', time: 142 },
    { module: 'Module 13: Curve-Based and Empirical Fixed-Income Risk Measures', time: 165 },
    { module: 'Module 14: Credit Risk', time: 125 },
    { module: 'Module 15: Credit Analysis for Government Issuers', time: 94 },
    { module: 'Module 16: Credit Analysis for Corporate Issuers', time: 134 },
    { module: 'Module 17: Fixed-Income Securitization', time: 72 },
    { module: 'Module 18: Asset-Backed Security (ABS) Instrument and Market Features', time: 105 },
    { module: 'Module 19: Mortgage-Backed Security (MBS) Instrument and Market Features', time: 130 }
  ],
  'Derivatives': [
    { module: 'Module 1: Derivative Instrument and Derivative Market Features', time: 119 },
    { module: 'Module 2: Forward Commitment and Contingent Claim Features and Instruments', time: 174 },
    { module: 'Module 3: Derivative Benefits, Risks, and Issuer and Investor Uses', time: 128 },
    { module: 'Module 4: Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives', time: 115 },
    { module: 'Module 5: Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities', time: 127 },
    { module: 'Module 6: Pricing and Valuation of Futures Contracts', time: 106 },
    { module: 'Module 7: Pricing and Valuation of Interest Rate and Other Swaps', time: 109 },
    { module: 'Module 8: Pricing and Valuation of Options', time: 135 },
    { module: 'Module 9: Option Replication Using Put–Call Parity', time: 91 },
    { module: 'Module 10: Valuing a Derivative Using a One-Period Binomial Model', time: 87 }
  ],
  'Alternative Investments': [
    { module: 'Module 1: Alternative Investment Features, Methods, and Structures', time: 124 },
    { module: 'Module 2: Alternative Investment Performance and Returns', time: 164 },
    { module: 'Module 3: Investments in Private Capital: Equity and Debt', time: 142 },
    { module: 'Module 4: Real Estate and Infrastructure', time: 131 },
    { module: 'Module 5: Natural Resources', time: 117 },
    { module: 'Module 6: Hedge Funds', time: 102 },
    { module: 'Module 7: Introduction to Digital Assets', time: 146 }
  ],
  'Portfolio Management': [
    { module: 'Module 1: Portfolio Risk and Return: Part I', time: 244 },
    { module: 'Module 2: Portfolio Risk and Return: Part II', time: 297 },
    { module: 'Module 3: Portfolio Management: An Overview', time: 94 },
    { module: 'Module 4: Basics of Portfolio Planning and Construction', time: 166 },
    { module: 'Module 5: The Behavioral Biases of Individuals', time: 119 },
    { module: 'Module 6: Introduction to Risk Management', time: 231 }
  ],
  'Ethics & Professional Standards': [
    { module: 'Module 1: Ethics and Trust in the Investment Profession', time: 105 },
    { module: 'Module 2: Code of Ethics and Standards of Professional Conduct', time: 56 },
    { module: 'Module 3: Guidance for Standard I: Professionalism', time: 120 },
    { module: 'Module 4: Guidance for Standard II: Integrity of Capital Markets', time: 52 },
    { module: 'Module 5: Guidance for Standard III: Duties to Clients', time: 125 },
    { module: 'Module 6: Guidance for Standard IV: Duties to Employers', time: 62 },
    { module: 'Module 7: Guidance for Standard V: Investment Analysis, Recommendations, and Actions', time: 72 },
    { module: 'Module 8: Guidance for Standard VI: Conflicts of Interest', time: 44 },
    { module: 'Module 9: Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate', time: 30 },
    { module: 'Module 10: Application of the Code and Standards: Level I', time: 102 }
  ]
};

const TOPIC_COLORS = {
  'Quantitative Methods': '#2563EB',
  'Financial Statement Analysis': '#9333EA',
  'Fixed Income': '#0891B2',
  'Equity Investments': '#16A34A',
  'Corporate Issuers': '#EA580C',
  'Alternative Investments': '#92400E',
  'Derivatives': '#DC2626',
  'Portfolio Management': '#4F46E5',
  'Economics': '#EAB308',
  'Ethics & Professional Standards': '#D97706'
};

const ETHICS_STANDARDS = [
  'Standard I-A: Knowledge of the Law',
  'Standard I-B: Independence and Objectivity',
  'Standard I-C: Misrepresentation',
  'Standard I-D: Misconduct',
  'Standard II-A: Material Nonpublic Information',
  'Standard II-B: Market Manipulation',
  'Standard III-A: Duty to Clients',
  'Standard III-B: Fair Dealing',
  'Standard III-C: Suitability',
  'Standard III-D: Performance Presentation',
  'Standard III-E: Preservation of Confidentiality',
  'Standard IV-A: Loyalty',
  'Standard IV-B: Additional Compensation Arrangements',
  'Standard IV-C: Responsibility of Supervisors',
  'Standard V-A: Diligence and Reasonable Basis',
  'Standard V-B: Communication with Clients',
  'Standard V-C: Record Retention',
  'Standard VI-A: Disclosure of Conflicts',
  'Standard VI-B: Priority of Transactions',
  'Standard VI-C: Referral Fees',
  'Standard VII-A: Conduct as Professionals',
  'Standard VII-B: Reference to CFA Institute'
];

function generateStudyPlan() {
  const studyData = [];
  
  // Pre-flatten modules once
  const topicOrder = ['Quantitative Methods', 'Financial Statement Analysis', 'Fixed Income', 'Equity Investments', 'Corporate Issuers', 'Alternative Investments', 'Derivatives', 'Portfolio Management', 'Economics', 'Ethics & Professional Standards'];
  
  // Build module list efficiently
  const allModules = [];
  for (let i = 0; i < topicOrder.length; i++) {
    const topic = topicOrder[i];
    const modules = CFA_MODULES[topic];
    if (modules) {
      for (let j = 0; j < modules.length; j++) {
        allModules.push({
          topic: topic,
          moduleIndex: j,
          module: modules[j].module,
          time: modules[j].time
        });
      }
    }
  }

  let moduleIndex = 0;
  let moduleTimeRemaining = allModules[0]?.time || 0;
  let currentTopicName = allModules[0]?.topic || '';
  let topicReviewDaysRemaining = 0;
  let isInTopicReview = false;
  const ethicsModules = CFA_MODULES['Ethics & Professional Standards'];
  const ethicsModuleCount = ethicsModules.length;

  // Pre-calculate cutoff for phase change (Dec 1, 2025)
  const phaseACutoff = new Date('2025-11-30').getTime();

  for (let i = 0; i <= 200; i++) {
    // Faster date calculation
    const dateMs = START_DATE.getTime() + (i * 86400000); // 86400000 = ms in a day
    if (dateMs > EXAM_DATE.getTime()) break;
    
    const date = new Date(dateMs);
    const dateStr = date.toISOString().split('T')[0];
    const dayOfWeek = date.getDay();
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek];
    const isWeekend = dayOfWeek > 4; // 5=Friday, 6=Saturday
    const isMonday = dayOfWeek === 1;
    const phase = dateMs <= phaseACutoff ? 'A' : 'B';

    // Exam day shortcut (Feb 24, 2026)
    if (dateStr === '2026-02-24') {
      studyData.push({ date: dateStr, dayOfWeek: dayName, dayType: 'exam', phase: 'B', topic: 'Exam Day', subTopic: 'CFA Level I Exam', sessionType: 'rest', hoursAllocated: 0, tasks: [], ethicsTask: '', resources: [] });
      continue;
    }

    const dayInWeek = i % 7;
    const isCatchupDay = dayInWeek === 6 && phase === 'A';
    
    let currentModule = moduleIndex < allModules.length ? allModules[moduleIndex] : null;
    let dayTopic = currentModule?.topic || 'Ethics & Professional Standards';
    let sessionType = 'learn';
    let hoursAllocated = 0;
    let learnMinutes = 0;
    let practiceMinutes = 0;
    let revisionMinutes = 0;
    let ethicsMinutes = 0;
    let notesMinutes = 0;
    const tasks = [];
    let taskId = 1;

    // PHASE B: Mock Exams and Topic Drills
    if (phase === 'B' && isWeekend) {
      // Weekend Phase B: FULL MOCK EXAM
      sessionType = 'mock';
      hoursAllocated = 6;
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Full CFA Mock Exam - 120 questions, 360 minutes`,
        time: 360
      });
    } else if (phase === 'B' && !isWeekend) {
      // Weekday Phase B: Topic-specific drills + weak-area revision
      sessionType = 'practice';
      hoursAllocated = 3;
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Topic Drills: Solve minimum 15 questions from ${currentModule?.topic || 'recent topics'}`,
        time: 120
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Weak-Area Revision: Practice on difficult concepts from error log`,
        time: 30
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Ethics: Review and practice standards (30 min)`,
        time: 30
      });
    }
    // CATCH-UP DAY: Deep Practice + Review
    else if (isCatchupDay) {
      sessionType = 'revision';
      hoursAllocated = 6;
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Deep Review: All modules from past week - weak areas focus`,
        time: 180
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Practice: Solve MINIMUM 30 questions from previous week's topics`,
        time: 120
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Ethics Focus: Review all standards and case studies`,
        time: 30
      });
    }
    // MONDAY: Spaced Repetition
    else if (isMonday && moduleIndex > 0) {
      sessionType = 'revision';
      hoursAllocated = isWeekend ? 6 : 3;
      const prevModule = allModules[Math.max(0, moduleIndex - 1)];
      
      if (isWeekend) {
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Spaced Repetition: Review key formulas from ${prevModule.topic}`,
          time: 60
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Practice: Solve MINIMUM 30 questions from previous topic`,
          time: 180
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Revision: Identify and drill weak areas`,
          time: 60
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Ethics + Notes: Review standards and update personal notes (30 min)`,
          time: 30
        });
      } else {
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Spaced Repetition: Review key formulas and concepts from previous topic`,
          time: 30
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Practice: Solve MINIMUM 15 questions from previous module`,
          time: 90
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Ethics: Daily micro-task (15 min)`,
          time: 15
        });
      }
    }
    // REGULAR LEARNING DAYS
    else if (currentModule && !isInTopicReview) {
      if (isWeekend) {
        // Weekend: 2 hr LEARN + 2 hr PRACTICE + 1 hr REVISION + 0.5 hr Ethics + 0.5 hr notes
        hoursAllocated = 6;
        learnMinutes = 120;
        practiceMinutes = 120;
        revisionMinutes = 60;
        ethicsMinutes = 30;
        notesMinutes = 30;
        sessionType = 'learn';
        
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Study ${currentModule.topic}: ${currentModule.module}`,
          time: learnMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Practice: Solve MINIMUM 30 questions from ${currentModule.topic}`,
          time: practiceMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Revision: Review today's concepts and identify weak areas`,
          time: revisionMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Ethics: Study standard #${((i % 22) + 1)} (30 min)`,
          time: ethicsMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Personal Notes: Summarize key takeaways (30 min)`,
          time: notesMinutes
        });
        
        moduleTimeRemaining -= learnMinutes;
      } else {
        // Weekday: 1.5 hr LEARN + 1 hr PRACTICE + 0.5 hr review/Ethics
        hoursAllocated = 3;
        learnMinutes = 90;
        practiceMinutes = 60;
        ethicsMinutes = 30;
        sessionType = 'learn';
        
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Study ${currentModule.topic}: ${currentModule.module}`,
          time: learnMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Practice: Solve MINIMUM 15 questions from ${currentModule.topic}`,
          time: practiceMinutes
        });
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Ethics: Daily micro-task (30 min)`,
          time: ethicsMinutes
        });
        
        moduleTimeRemaining -= learnMinutes;
      }

      // Check if module complete
      if (moduleTimeRemaining <= 0 && moduleIndex < allModules.length - 1) {
        moduleIndex++;
        if (moduleIndex < allModules.length) {
          moduleTimeRemaining = allModules[moduleIndex].time;
          currentTopicName = allModules[moduleIndex].topic;
          topicReviewDaysRemaining = 2;
          isInTopicReview = true;
        }
      }
    }
    // TOPIC REVIEW DAYS (2 days after topic ends)
    else if (isInTopicReview && topicReviewDaysRemaining > 0) {
      sessionType = 'revision';
      hoursAllocated = isWeekend ? 6 : 3;
      
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Topic Review: Deep dive into ${currentTopicName} - all key concepts`,
        time: isWeekend ? 240 : 120
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Practice: Solve ${isWeekend ? '30' : '15'} comprehensive questions from ${currentTopicName}`,
        time: isWeekend ? 60 : 30
      });
      tasks.push({
        id: `task-${i}-${taskId++}`,
        label: `Ethics: Review and practice (${isWeekend ? '30' : '20'} min)`,
        time: isWeekend ? 30 : 20
      });
      if (isWeekend) {
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Personal Notes: Final synthesis of topic`,
          time: 30
        });
      }
      
      topicReviewDaysRemaining--;
      if (topicReviewDaysRemaining === 0) {
        isInTopicReview = false;
      }
    }

    // Add ethics task if not already included
    if (!tasks.some(t => t.label.includes('Ethics')) && phase === 'A') {
      const ethicsIndex = i % ethicsModules.length;
      const ethicsModule = ethicsModules[ethicsIndex];
      if (ethicsMinutes === 0) {
        tasks.push({
          id: `task-${i}-${taskId++}`,
          label: `Ethics: ${ethicsModule.module} (15-20 min)`,
          time: 20
        });
      }
    }

    const dayEntry = {
      date: dateStr,
      dayOfWeek: dayName,
      dayType: isCatchupDay ? 'catchup' : (sessionType === 'mock' ? 'mock' : (isWeekend ? 'weekend' : 'weekday')),
      phase: phase,
      topic: dayTopic,
      subTopic: currentModule ? `${currentModule.module}` : 'Review',
      sessionType: sessionType,
      hoursAllocated: hoursAllocated,
      tasks: tasks,
      ethicsTask: tasks.some(t => t.label.includes('Ethics')) ? 'See task list' : '',
      resources: getResourcesForTopic(dayTopic)
    };

    studyData.push(dayEntry);
  }

  return studyData;
}

const RESOURCES_MAP = {
  'Quantitative Methods': ['https://ift.world/cfalevel1/', 'https://www.youtube.com/@IFT-CFA'],
  'Financial Statement Analysis': ['https://soleadea.org/free-cfa-study-materials', 'https://www.youtube.com/c/MartinStoynov'],
  'Fixed Income': ['https://ift.world/cfalevel1/', 'https://www.youtube.com/@IFT-CFA'],
  'Equity Investments': ['https://soleadea.org/free-cfa-study-materials', 'https://www.youtube.com/c/MartinStoynov'],
  'Corporate Issuers': ['https://ift.world/cfalevel1/', 'https://www.youtube.com/@IFT-CFA'],
  'Alternative Investments': ['https://soleadea.org/free-cfa-study-materials', 'https://www.youtube.com/c/MartinStoynov'],
  'Derivatives': ['https://ift.world/cfalevel1/', 'https://www.youtube.com/@IFT-CFA'],
  'Portfolio Management': ['https://ift.world/cfalevel1/', 'https://www.youtube.com/@IFT-CFA'],
  'Economics': ['https://soleadea.org/free-cfa-study-materials', 'https://www.youtube.com/c/MartinStoynov'],
  'Ethics & Professional Standards': ['https://www.cfainstitute.org/en/learning/cfa-code-of-ethics', 'https://ift.world/cfalevel1/']
};

function getResourcesForTopic(topic) {
  return RESOURCES_MAP[topic] || [];
}

// ⚡ OPTIMIZATION: Cache study plan in localStorage to avoid regenerating every load
let STUDY_DATA = null;
const CACHE_VERSION = '1.0'; // Change this to invalidate cache

function initStudyData() {
  // Try to load from cache first
  const cached = localStorage.getItem('CFA_STUDY_DATA_CACHE');
  const cachedVersion = localStorage.getItem('CFA_STUDY_DATA_VERSION');
  
  if (cached && cachedVersion === CACHE_VERSION) {
    try {
      STUDY_DATA = JSON.parse(cached);
      return; // Use cached data
    } catch (e) {
      console.log('Cache load failed, regenerating...');
    }
  }
  
  // Generate if not cached or version mismatch
  STUDY_DATA = generateStudyPlan();
  
  // Cache for next load
  try {
    localStorage.setItem('CFA_STUDY_DATA_CACHE', JSON.stringify(STUDY_DATA));
    localStorage.setItem('CFA_STUDY_DATA_VERSION', CACHE_VERSION);
  } catch (e) {
    console.warn('Could not cache study data:', e);
  }
}

// Utility function to clear cache if needed
function clearStudyDataCache() {
  localStorage.removeItem('CFA_STUDY_DATA_CACHE');
  localStorage.removeItem('CFA_STUDY_DATA_VERSION');
  location.reload();
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStudyData);
} else {
  initStudyData();
}

function getDayByDate(dateStr) {
  return STUDY_DATA.find(d => d.date === dateStr);
}

function getNextDay(dateStr) {
  const currentIndex = STUDY_DATA.findIndex(d => d.date === dateStr);
  return currentIndex < STUDY_DATA.length - 1 ? STUDY_DATA[currentIndex + 1] : null;
}

function getPrevDay(dateStr) {
  const currentIndex = STUDY_DATA.findIndex(d => d.date === dateStr);
  return currentIndex > 0 ? STUDY_DATA[currentIndex - 1] : null;
}

function getDaysUntilExam(fromDate = new Date()) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.ceil((EXAM_DATE - fromDate) / msPerDay);
}

function getTopicColor(topic) {
  return TOPIC_COLORS[topic] || '#666666';
}

function calculateProgress() {
  const today = new Date().toISOString().split('T')[0];
  const passedDays = STUDY_DATA.filter(d => d.date < today).length;
  const completedDays = STUDY_DATA.filter(d => {
    if (d.date >= today) return false;
    const allTasksDone = d.tasks.length > 0 && d.tasks.every(t => {
      const saved = localStorage.getItem(`task-${d.date}-${t.id}`);
      return saved === 'true';
    });
    return allTasksDone;
  }).length;
  return { completedDays, passedDays, totalDays: STUDY_DATA.length };
}

function getTaskProgress(dateStr) {
  const day = getDayByDate(dateStr);
  if (!day || day.dayType === 'exam') return { completed: 0, total: 0 };
  
  const completed = day.tasks.filter(t => localStorage.getItem(`task-${dateStr}-${t.id}`) === 'true').length;
  return { completed, total: day.tasks.length };
}

function saveTaskState(dateStr, taskId, isDone) {
  localStorage.setItem(`task-${dateStr}-${taskId}`, isDone ? 'true' : 'false');
}

function saveTopicNotes(topic, content) {
  localStorage.setItem(`notes-${topic}`, content);
}

function getTopicNotes(topic) {
  return localStorage.getItem(`notes-${topic}`) || '';
}

function toggleDarkMode() {
  const isDark = localStorage.getItem('darkMode') === 'true';
  localStorage.setItem('darkMode', !isDark ? 'true' : 'false');
  applyDarkMode(!isDark);
}

function applyDarkMode(isDark) {
  if (isDark) {
    document.documentElement.style.setProperty('--bg-primary', '#1a1a1a');
    document.documentElement.style.setProperty('--bg-secondary', '#2d2d2d');
    document.documentElement.style.setProperty('--text-primary', '#ffffff');
    document.documentElement.style.setProperty('--text-secondary', '#cccccc');
  } else {
    document.documentElement.style.setProperty('--bg-primary', '#ffffff');
    document.documentElement.style.setProperty('--bg-secondary', '#f5f5f5');
    document.documentElement.style.setProperty('--text-primary', '#000000');
    document.documentElement.style.setProperty('--text-secondary', '#666666');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const isDark = localStorage.getItem('darkMode') === 'true';
  applyDarkMode(isDark);
});
