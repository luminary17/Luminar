'use strict';

window.luminaryAppLoaded = true;

const THEMES = {
  coffee: { name: 'Cappuccino White', bg: '#fbfaf8', surface: '#ffffff', surfaceRaised: '#f7f3ef', sidebar: '#514137', sidebarSurface: '#665247', text: '#292522', textSoft: '#756c66', textMuted: '#a39b95', line: '#ebe6e2', accent: '#a97758', accentHover: '#855a41', accentSoft: '#f3eae4', onAccent: '#ffffff', sideText: '#fffdfb', sideMuted: '#e4d9d2', success: '#47745b', danger: '#b34f45' },
  dark: { name: 'Dark', bg: '#171717', surface: '#222222', surfaceRaised: '#2b2b2b', sidebar: '#101010', sidebarSurface: '#303030', text: '#f7f3ed', textSoft: '#c2bbb1', textMuted: '#938b82', line: '#42403d', accent: '#d3a75a', accentHover: '#e2bb73', accentSoft: '#40331e', onAccent: '#241b10', sideText: '#faf7f1', sideMuted: '#bdb6ad', success: '#69bb8c', danger: '#ed8279' },
  navy: { name: 'Dark Blue', bg: '#ffffff', surface: '#ffffff', surfaceRaised: '#ffffff', sidebar: '#101c30', sidebarSurface: '#1d304d', text: '#17263e', textSoft: '#60718a', textMuted: '#8593a6', line: '#dfe5ec', accent: '#357fc4', accentHover: '#2467a8', accentSoft: '#dcecfb', onAccent: '#ffffff', sideText: '#f8fbff', sideMuted: '#bdcbe0', success: '#287a58', danger: '#bf504d' },
  navyFull: { name: 'Dark Blue Fully', bg: '#0a1628', surface: '#0f2035', surfaceRaised: '#162840', sidebar: '#07101e', sidebarSurface: '#172b45', text: '#edf5ff', textSoft: '#b8c9dc', textMuted: '#8199b3', line: '#29415d', accent: '#4a9eda', accentHover: '#70b8e8', accentSoft: '#183d5c', onAccent: '#ffffff', sideText: '#f8fbff', sideMuted: '#a9bfd7', success: '#69bb8c', danger: '#ed8279' },
  purple: { name: 'Dark Purple', bg: '#1b1422', surface: '#251b30', surfaceRaised: '#30223d', sidebar: '#120d18', sidebarSurface: '#372744', text: '#faf4ff', textSoft: '#d2c1dc', textMuted: '#a791b2', line: '#4b395b', accent: '#c69ce6', accentHover: '#dcbaef', accentSoft: '#442c58', onAccent: '#281537', sideText: '#fff8ff', sideMuted: '#d0bfd9', success: '#75bd9b', danger: '#ef92a0' },
  forest: { name: 'Forest', bg: '#15211c', surface: '#1d2d25', surfaceRaised: '#283b30', sidebar: '#0e1813', sidebarSurface: '#2a4535', text: '#f4fbf5', textSoft: '#c1d2c4', textMuted: '#91a896', line: '#3c5445', accent: '#88c99e', accentHover: '#aadab9', accentSoft: '#224d37', onAccent: '#0d2d1c', sideText: '#f6fff7', sideMuted: '#bdd2c1', success: '#8ad0a0', danger: '#f2948b' },
  sunset: { name: 'Sunset', bg: '#2a1b18', surface: '#38231e', surfaceRaised: '#482c24', sidebar: '#1d110f', sidebarSurface: '#4f2f25', text: '#fff6ed', textSoft: '#dec7b5', textMuted: '#b59680', line: '#624237', accent: '#ec8c57', accentHover: '#f2a06f', accentSoft: '#603222', onAccent: '#3a170d', sideText: '#fff7f0', sideMuted: '#dbc3b1', success: '#92c48d', danger: '#f08077' }
};

const DEFAULT_STATE = {
  profile: { name: '', exam: 'sat', target: '', date: '', goals: { sat: { target: '', date: '' }, ielts: { target: '', date: '' } }, theme: 'navy', planPreferences: { currentScore: '', currentRw: '', currentMath: '', minutes: 60, weakTopics: [] } },
  progress: { sessions: 0, streak: 0, lastSessionDate: '', answers: {}, marked: {}, eliminated: {}, questionHistory: [], mockResults: [], satLessons: {} },
  studyPlan: { setup: null, generatedAt: 0, tasks: [] }
};

const SAT_DATES = ['2026-08-22', '2026-09-12', '2026-10-03', '2026-11-07', '2026-12-05', '2027-03-06', '2027-05-01', '2027-06-05', '2027-08-28', '2027-09-18', '2027-10-02', '2027-11-06', '2027-12-04', '2028-03-04', '2028-05-06', '2028-06-03'];
const SAT_TOPIC_GROUPS = window.SatCurriculum.groups;
const SAT_CATEGORIES = Object.fromEntries(Object.entries(SAT_TOPIC_GROUPS).map(([set, groups]) => [set, groups.map((group) => group.title)]));
const LUMINARY_QUOTES = [
  'Make today small enough to start and meaningful enough to finish.',
  'Your score changes when your habits become more precise.',
  'One honest correction is worth more than ten rushed answers.',
  'Train the reason you missed it, not only the question you missed.',
  'Consistency makes difficult work feel familiar.',
  'A focused twenty minutes can redirect an entire week.',
  'Every mistake is useful once you name its cause.',
  'Do the next clear thing. Momentum will handle the rest.',
  'Accuracy first. Speed follows understanding.',
  'Progress hides inside the questions you once avoided.',
  'You do not need a perfect day to build a better result.',
  'The strongest study plan changes when the evidence changes.',
  'Confidence grows from keeping promises to yourself.',
  'Slow thinking today creates fast decisions on test day.',
  'Review is where practice turns into skill.',
  'A weak area is simply a direction for your next session.',
  'Small wins are how ambitious scores are built.',
  'The question that frustrates you can become the one that teaches you most.',
  'Your future score is being shaped by this ordinary session.',
  'Learn the pattern, then make the pattern automatic.',
  'Clarity beats intensity when intensity has no direction.',
  'You are not behind; you are collecting the data needed to improve.',
  'Repeat the skill, not the same mistake.',
  'A calm mind notices what a hurried mind skips.',
  'Today’s work only needs to be real, not impressive.',
  'Measure progress by what has become easier to explain.',
  'The best strategy is the one you can repeat tomorrow.',
  'Difficult questions become manageable when the process stays simple.',
  'Your mistakes are a map, not a verdict.',
  'Practice with attention and the score will follow.',
  'Mastery begins when you stop guessing why you were wrong.',
  'Protect your focus; it is your fastest route forward.',
  'A better method can save more points than more effort.',
  'Each corrected misconception removes many future errors.',
  'The goal is not more questions. The goal is fewer repeated mistakes.',
  'Give one skill your full attention before asking for another.',
  'Good preparation feels deliberate, not frantic.',
  'Turn uncertainty into a question, then answer it.',
  'The work you repeat becomes the confidence you carry.',
  'You improve fastest when feedback changes your next move.',
  'The score is an outcome; the system is what you control.',
  'Finish one focused set before judging the whole journey.',
  'Strong students are built by strong review loops.',
  'What you understand deeply stays available under pressure.',
  'The next five questions deserve more attention than the last fifty.',
  'Practice is successful when tomorrow’s mistake becomes less likely.',
  'Precision today becomes speed when the clock starts.',
  'Your plan should follow your errors, not your mood.',
  'A clear reason for studying makes starting easier.',
  'Keep the session focused enough to learn from it.'
];

const STATHAM_QUOTES = [
  'One mistake, and the answer is wrong.',
  'If the question looks difficult, look at it until it becomes easier.',
  'A wrong answer is only dangerous when you learn nothing from it.',
  'The clock does not rush you. You rush yourself.',
  'Read twice. Answer once.',
  'If you guessed correctly, you still guessed.',
  'A strong student does not fear mistakes. A strong student reviews them.',
  'When the timer starts, excuses stop.',
  'A hard question is an easy question you have not understood yet.',
  'Vocabulary is like muscle: use it or lose it.',
  'Do not chase the score. Chase the reason.',
  'Your pen knows nothing until your mind decides.',
  'If you skip the passage, the passage skips your points.',
  'The answer is often simple. The distraction is complicated.',
  'Speak clearly. Silence has no band score.',
  'Grammar respects the student who checks it.',
  'Confidence without practice is just loud guessing.',
  'A minute of focus defeats an hour of panic.',
  'If you know why, you will remember what.',
  'Every wrong option has one job: to test your attention.',
  'The best shortcut is knowing the method.',
  'You cannot lose points you refuse to give away.',
  'Train calmly so pressure feels familiar.',
  'The question changes. The discipline stays.',
  'A blank page fears the first sentence.',
  'Start with one sentence. Finish with an argument.',
  'The word you learn today may save you tomorrow.',
  'If the evidence is weak, the answer is weaker.',
  'Do not argue with the text. Read what it says.',
  'A careless comma can fight harder than a difficult word.',
  'Fluency begins when fear stops editing every sentence.',
  'Listen for meaning, not only words.',
  'If you missed the detail, return with attention.',
  'The examiner hears preparation before confidence.',
  'Strong answers do not need unnecessary words.',
  'Before choosing quickly, eliminate slowly.',
  'Improvement starts where excuses end.',
  'A difficult module is a gym for the mind.',
  'Review the mistake before it becomes a habit.',
  'The right answer survives every check.',
  'Your target score does not care about your mood.',
  'Do the practice. Motivation can arrive later.',
  'The test has four choices. Your focus has one job.',
  'When in doubt, find the evidence.',
  'A prepared mind makes the timer nervous.',
  'You do not need luck when your process is strong.',
  'Finish the session you promised yourself.',
  'Progress is quiet until the score announces it.',
  'Study like the result already has your name on it.',
  'Remember: the question is not your enemy. Inattention is.'
];

const DAILY_QUOTES = [
  ...LUMINARY_QUOTES,
  ...STATHAM_QUOTES
];

const MATERIAL_DATABASE_URL = 'https://dataluminary-default-rtdb.europe-west1.firebasedatabase.app';
const QUESTION_DATABASE_URL = 'https://luminary-46748-default-rtdb.europe-west1.firebasedatabase.app';
const LUMINARY_AI_SERVICE_URL = 'https://lsatieltsai.crazy-dinow.workers.dev';
let aiMockAnalysisAvailable = null;
const IELTS_SKILL_DETAILS = {
  Listening: 'Train comprehension, vocabulary and attention to spoken detail.',
  Reading: 'Build speed, accuracy and control across IELTS text types.',
  Writing: 'Practise task response, structure, vocabulary and clear argument.',
  Speaking: 'Develop fluent, confident answers in a realistic interview flow.'
};
const createIeltsSpeakingTest = () => window.IeltsSpeaking.createTest();
const IELTS_PODCASTS = {
  Listening: [
    ['Everyday detail', 'Short conversations with changing speakers and practical information.'],
    ['Following a lecture', 'Longer academic speech with signposting and note-taking focus.'],
    ['Names, numbers & places', 'Precision practice for details that are easy to miss.']
  ],
  Reading: [
    ['Ideas in context', 'Audio discussions that build background knowledge for common IELTS themes.'],
    ['Author’s purpose', 'Hear how tone, position and evidence shape a message.'],
    ['Academic vocabulary', 'Meet useful words naturally before seeing them in a passage.']
  ],
  Writing: [
    ['Ideas for Task 2', 'Balanced discussions of education, technology and society.'],
    ['Describe the trend', 'Language for change, comparison and important features.'],
    ['Clear arguments', 'How strong speakers organise claims, reasons and examples.']
  ],
  Speaking: [
    ['Natural fluency', 'Notice how speakers extend answers without sounding memorised.'],
    ['Topic vocabulary', 'Useful language for familiar Part 1 and Part 2 themes.'],
    ['Deeper discussion', 'Follow opinions, comparisons and abstract ideas for Part 3.']
  ]
};
const HACK_SECTIONS = [
  { id: 'geo-problems', title: 'SAT Must-Solve Geometry Problems', set: 'math' },
  { id: 'desmos-solutions', title: 'Desmos Solutions for Hardest Questions', set: 'math' },
  { id: 'inference', title: 'Inference: All Hardest Questions', set: 'rw' },
  { id: 'desmos-guide', title: 'Desmos Guide', set: 'math' },
  { id: 'desmos-tips', title: '10 Desmos Tips', set: 'math' }
];

let state = structuredClone(DEFAULT_STATE);
let currentPage = 'home';
let satRoute = null;
let practiceReturnRoute = '/sat';
let activeHomeQuoteIndex = -1;
let currentSkill = '';
let currentSet = 'math';
let currentQuestion = 0;
let questionBankView = 'sections';
let selectedQuestionTopics = [];
let practiceQuestions = [];
let materialContext = { category: 'rules', id: '' };
let timerSeconds = 0;
let timerRunning = false;
let timerHidden = false;
let timerHandle = null;
let toastTimer;
let goalSaveTimer;
let draftAnswers = {};
let checkedAnswers = {};
let answerAttempts = {};
let retryWrongAnswers = {};
let practiceMode = 'bank';
let activePlanTaskId = '';
let activeMockMeta = null;
let questionOpenedAt = 0;
let explanationOpen = false;
const mistakeAnalysisCache = new Map();
const mistakeAnalysisRequests = new Map();
const remoteMaterials = {};
const remoteMaterialLoads = {};
const remotePractice = { questions: { sat:{status:'idle',items:[]}, ielts:{status:'idle',items:[]} }, mocks: {}, fullMocks: {}, prep: {} };
const dailyQuestionStore = { sat: { status: 'idle', question: null }, ielts: { status: 'idle', question: null } };
const questionTopicCache = { sat: {}, ielts: {} };
const questionBankLoads = {};
let questionSetLoading = false;
const QUESTION_CACHE_DB = 'luminary-question-cache';
const QUESTION_CACHE_MAX_AGE = 12 * 60 * 60 * 1000;
const MATERIAL_CACHE_PREFIX = 'luminary-material-cache:';
const MATERIAL_CACHE_MAX_AGE = 24 * 60 * 60 * 1000;
const ACTIVE_PRACTICE_KEY = 'luminary-active-practice';
const ONBOARDING_KEY = 'luminary-onboarding-v3-complete';
let activeAccountId = '';
let onboardingStep = 1;
let onboardingExam = '';
let practiceXp = 0;
let practiceStreak = 0;
const vocabularyStores = {
  sat: { folders: [], words: [], status: 'idle' },
  ielts: { folders: [], words: [], status: 'idle' }
};
let vocabularyContext = { exam: 'sat', folder: '', query: '', page: 0 };
let vocabularyReview = { words: [], index: 0, known: 0, revealed: false };
let voiceLab = {
  recognition: null,
  listening: false,
  pending: false,
  speaking: false,
  active: false,
  preparing: false,
  stage: 'briefing',
  questionIndex: 0,
  testId: '',
  questions: createIeltsSpeakingTest().questions,
  answers: [],
  finalText: '',
  interimText: '',
  transcriptEdited: false,
  aiVoiceUnavailable: false,
  messages: [],
  restartTimer: null,
  silenceTimer: null,
  preparationTimer: null,
  preparationTicker: null,
  answerLimitTimer: null,
  answerTicker: null,
  answerRemaining: 0,
  answerStartedAt: 0,
  answerLimitReached: false,
  answerInterrupted: false,
  answeringFollowUp: false,
  finalizeAnswer: false,
  examinerTurn: false,
  utterance: null,
  mediaStream: null,
  mediaRecorder: null,
  audioChunks: [],
  recordingPromise: null,
  resolveRecording: null,
  assessmentRequestId: 0
};

const $ = (id) => document.getElementById(id);
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
const dateText = (date) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
const escapeHtml = (value) => String(value || '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const compactDisplayText = (value) => String(value || '').replace(/\s+/g, ' ').trim();

async function api(path, options = {}) {
  const isLocalServer = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  if (!isLocalServer) throw new Error('The local API is unavailable on the published site.');
  const response = await fetch(path, { headers: { 'Content-Type': 'application/json' }, keepalive: true, ...options });
  if (!response.ok) throw new Error('Request failed');
  return response.json();
}

function mergeState(next) {
  const progress = next?.progress || {};
  state = {
    profile: { ...DEFAULT_STATE.profile, ...(next?.profile || {}) },
    progress: {
      ...DEFAULT_STATE.progress,
      ...progress,
      lastSessionDate: String(progress.lastSessionDate || ''),
      answers: { ...DEFAULT_STATE.progress.answers, ...(progress.answers || {}) },
      marked: { ...DEFAULT_STATE.progress.marked, ...(progress.marked || {}) },
      eliminated: { ...DEFAULT_STATE.progress.eliminated, ...(progress.eliminated || {}) },
      questionHistory: Array.isArray(progress.questionHistory) ? progress.questionHistory.slice(-600) : [],
      mockResults: Array.isArray(progress.mockResults) ? progress.mockResults.slice(-30) : [],
      satLessons: progress.satLessons && typeof progress.satLessons === 'object' ? { ...progress.satLessons } : {}
    },
    studyPlan: {
      ...DEFAULT_STATE.studyPlan,
      ...(next?.studyPlan || {}),
      tasks: Array.isArray(next?.studyPlan?.tasks) ? next.studyPlan.tasks : []
    }
  };
  state.profile.planPreferences = { ...DEFAULT_STATE.profile.planPreferences, ...(next?.profile?.planPreferences || {}) };
  if (!THEMES[state.profile.theme]) state.profile.theme = 'navy';
  if (!['sat', 'ielts'].includes(state.profile.exam)) state.profile.exam = 'sat';
  const savedGoals = next?.profile?.goals || {};
  state.profile.goals = {
    sat: { ...DEFAULT_STATE.profile.goals.sat, ...(savedGoals.sat || {}) },
    ielts: { ...DEFAULT_STATE.profile.goals.ielts, ...(savedGoals.ielts || {}) }
  };
  if (!savedGoals.sat && !savedGoals.ielts) {
    state.profile.goals[state.profile.exam] = { target: state.profile.target || '', date: state.profile.date || '' };
  }
  const goal = state.profile.goals[state.profile.exam];
  state.profile.target = goal.target;
  state.profile.date = goal.date;
}

function activeGoal() {
  return state.profile.goals[state.profile.exam];
}

function setActiveGoal(target, date) {
  state.profile.goals[state.profile.exam] = { target, date };
  state.profile.target = target;
  state.profile.date = date;
}

async function persist() {
  const savedState = structuredClone(state);
  localStorage.setItem(stateStorageKey(), JSON.stringify(savedState));
  if (activeAccountId) return;
  try { await api('/api/state', { method: 'PUT', body: JSON.stringify(savedState) }); }
  catch { /* Published accounts use the account-scoped browser store. */ }
}

function stateStorageKey(accountId = activeAccountId) {
  return accountId ? `luminary-state:${accountId}` : 'luminary-state';
}

function applyTheme(themeId) {
  const id = THEMES[themeId] ? themeId : 'navy';
  state.profile.theme = id;
  document.documentElement.dataset.theme = id;
  const palette = THEMES[id];
  Object.entries(palette).forEach(([key, value]) => {
    if (key !== 'name') document.documentElement.style.setProperty(`--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, value);
  });
  document.querySelector('meta[name="theme-color"]').content = palette.bg;
  renderThemes();
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2800);
}

function setMobileDrawer(open) {
  const sidebar = $('sidebar');
  const backdrop = $('mobile-drawer-backdrop');
  if (!sidebar || !backdrop) return;
  sidebar.classList.toggle('is-open', open);
  backdrop.classList.toggle('is-visible', open);
  $('mobile-menu-button').setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('is-drawer-open', open);
}

function setExam(exam, returnLanding = true) {
  state.profile.exam = exam === 'ielts' ? 'ielts' : 'sat';
  const goal = activeGoal();
  state.profile.target = goal.target;
  state.profile.date = goal.date;
  currentSkill = '';
  questionBankView='sections';selectedQuestionTopics=[];currentSet=state.profile.exam==='sat'?'math':'listening';
  document.querySelectorAll('[data-exam]').forEach((button) => button.classList.toggle('is-active', button.dataset.exam === state.profile.exam));
  document.querySelectorAll('.sat-only').forEach((item) => { item.hidden = state.profile.exam !== 'sat'; });
  document.querySelectorAll('.ielts-only').forEach((item) => { item.hidden = state.profile.exam !== 'ielts'; });
  renderQuestionBank();
  renderHomeControls();
  renderSettings();
  renderHome();
  renderLearn();
  renderVocab();
  renderProblems();
  renderMocks();
  renderIeltsSkillHub();
  renderPodcasts();
  renderStudyPlan();
  if (returnLanding) navigate(state.profile.exam === 'sat' ? '/sat' : '/ielts-practice');
}

function renderHomeQuote(chooseNew = false) {
  const pool = state.profile.exam === 'sat'
    ? DAILY_QUOTES.filter((quote) => !/band score|fluency|examiner|listen|speak/i.test(quote))
    : DAILY_QUOTES;
  if (chooseNew || activeHomeQuoteIndex < 0 || activeHomeQuoteIndex >= pool.length) {
    let nextIndex = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && nextIndex === activeHomeQuoteIndex) nextIndex = (nextIndex + 1) % pool.length;
    activeHomeQuoteIndex = nextIndex;
  }
  $('daily-quote').textContent = pool[activeHomeQuoteIndex];
  $('daily-quote-day').textContent = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
}

function personalRecommendations() {
  const exam = state.profile.exam;
  const history = (state.progress.questionHistory || []).filter((entry) => entry.exam === exam).slice(-160);
  const groups = new Map();
  history.forEach((entry, index) => {
    const topic = compactDisplayText(entry.domain || entry.skill || entry.set || 'Practice');
    const key = `${entry.set || ''}:${topic}`;
    const item = groups.get(key) || { topic, set: entry.set || (exam === 'sat' ? 'math' : 'reading'), attempts: 0, errors: 0, recentErrors: 0 };
    item.attempts += 1;
    if (!entry.correct) {
      item.errors += 1;
      if (index >= history.length - 40) item.recentErrors += 1;
    }
    groups.set(key, item);
  });
  const ranked = [...groups.values()]
    .filter((item) => item.errors > 0)
    .map((item) => ({ ...item, accuracy: Math.round(((item.attempts - item.errors) / item.attempts) * 100), priority: item.errors * 2 + item.recentErrors * 3 + Math.max(0, 5 - item.attempts) }))
    .sort((left, right) => right.priority - left.priority)
    .slice(0, exam === 'ielts' ? 4 : 3);
  if (exam === 'sat') {
    if (ranked.length) return ranked;
    return [
      { topic: 'Standard English Conventions', set: 'rw', attempts: 0, errors: 0 },
      { topic: 'Algebra', set: 'math', attempts: 0, errors: 0 },
      { topic: 'Information and Ideas', set: 'rw', attempts: 0, errors: 0 }
    ];
  }

  const isSpeaking = (item) => `${item.topic} ${item.set}`.toLowerCase().includes('speaking');
  const speakingFocus = ranked.find(isSpeaking) || { topic: 'Speaking', set: 'speaking', attempts: 0, errors: 0 };
  const recommendations = ranked.filter((item) => !isSpeaking(item)).slice(0, 3);
  ['Listening', 'Reading', 'Writing'].forEach((topic) => {
    const alreadyIncluded = recommendations.some((item) => `${item.topic} ${item.set}`.toLowerCase().includes(topic.toLowerCase()));
    if (recommendations.length < 3 && !alreadyIncluded) recommendations.push({ topic, set: topic.toLowerCase(), attempts: 0, errors: 0 });
  });
  return [...recommendations.slice(0, 3), speakingFocus];
}

function renderRecommendations() {
  const recommendations = personalRecommendations();
  const hasEvidence = recommendations.some((item) => item.attempts > 0);
  $('recommendation-copy').textContent = hasEvidence
    ? 'Built from your recent wrong answers. Completing a set updates the order automatically.'
    : 'Complete a few questions and Luminary will replace these starters with your personal weak areas.';
  const recommendationGrid = $('recommendation-grid');
  recommendationGrid.classList.toggle('is-four-column', state.profile.exam === 'ielts');
  recommendationGrid.innerHTML = recommendations.map((item, index) => {
    const evidence = item.attempts ? `${item.accuracy}% accuracy · ${item.errors} ${item.errors === 1 ? 'error' : 'errors'}` : 'Starter diagnostic';
    return `<article class="recommendation-card"><span>${index === 0 && hasEvidence ? 'Highest priority' : `Focus ${index + 1}`}</span><strong>${escapeHtml(item.topic)}</strong><p>${escapeHtml(evidence)}</p><div class="recommendation-actions"><button class="button button-primary" data-train-topic="${escapeHtml(item.topic)}" data-train-set="${escapeHtml(item.set)}" type="button">Train now</button>${state.profile.exam === 'sat' ? `<button class="recommendation-link" data-review-topic="${escapeHtml(item.topic)}" type="button">Review</button>` : ''}</div></article>`;
  }).join('');
}

async function startRecommendedTraining(topic, set) {
  if (state.profile.exam === 'ielts' && (String(topic).toLowerCase() === 'speaking' || String(set).toLowerCase() === 'speaking')) {
    currentSkill = 'Speaking';
    resetSpeakingMock();
    openPage('speaking-ai');
    return;
  }
  showToast(`Building a focused ${topic} set...`);
  let questions = await loadQuestionTopics(state.profile.exam, [topic]);
  if (!questions.length) {
    try {
      const query = `orderBy=${encodeURIComponent('"$key"')}&limitToFirst=60`;
      const data = await fetchDatabaseData(QUESTION_DATABASE_URL, `question-bank/${state.profile.exam}?${query}`, 18000);
      const starterQuestions = Object.entries(data || {}).map(([id, item]) => remoteQuestion(id, item, `${state.profile.exam}-starter`)).filter(validRemoteQuestion);
      questions = starterQuestions.filter((question) => question.set === set);
      if (!questions.length) questions = starterQuestions;
    } catch { questions = []; }
  }
  const recentIds = new Set((state.progress.questionHistory || []).slice(-120).map((entry) => entry.id));
  const ordered = [...questions.filter((question) => !recentIds.has(question.id)), ...questions.filter((question) => recentIds.has(question.id))].slice(0, 10);
  if (!ordered.length) { showToast('No questions are available for this focus yet.'); return; }
  startPractice(set || ordered[0].set, 0, ordered, 'adaptive');
}

async function openRecommendedMaterial(topic) {
  await loadRemoteMaterials('rules');
  const words = topic.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3);
  const material = getMaterials('rules').find((item) => {
    const searchable = `${item.title} ${(item.body || []).map((block) => `${block.heading} ${block.text}`).join(' ')}`.toLowerCase();
    return words.some((word) => searchable.includes(word));
  });
  if (material) openMaterial('rules', material.id);
  else { currentSkill = ''; openPage('learn'); renderLearn(); showToast('Opening the closest available rule library.'); }
}

function mockScoreLabel(result) {
  if (result.exam === 'sat') return result.estimatedScore ? `${result.estimatedScore}` : `${result.correct} / ${result.total}`;
  return `${result.correct} / ${result.total}`;
}

function selectedWeakTopics() {
  const profileTopics = state.profile.planPreferences?.weakTopics || [];
  const planTopics = state.studyPlan.setup?.weakTopics || [];
  return [...new Set([...profileTopics, ...planTopics])].filter(Boolean);
}

function recentMockWeaknesses() {
  const results = (state.progress.mockResults || []).filter((result) => result.analyzedAt && result.analysis?.weaknesses?.length).slice(-3).reverse();
  const seen = new Set();
  return results.flatMap((result) => result.analysis.weaknesses).filter((item) => {
    const key = `${item.domain}::${item.skill || ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 3);
}

function suggestionTopic(value) {
  const [domain, skill = ''] = String(value || '').split('::');
  return { domain, skill, set: SAT_CATEGORIES.rw.includes(domain) ? 'rw' : SAT_CATEGORIES.math.includes(domain) ? 'math' : String(domain || '').toLowerCase() };
}

function renderHomeGuidance() {
  const results = state.progress.mockResults || [];
  if (state.profile.exam === 'sat') {
    $('home-guidance-kicker').textContent = 'SAT practice';
    $('home-guidance-title').textContent = 'Build confidence one question at a time.';
    $('home-guidance-description').textContent = 'Choose Reading & Writing or Math in the Question Bank, then review each explanation.';
    $('home-guidance-metrics').innerHTML = '';
    $('home-guidance-actions').innerHTML = '<button class="button button-primary" data-sat-route="/sat" type="button">Explore SAT</button><button class="button button-quiet" data-page="questions" type="button">Question Bank</button>';
    return;
  }
  const latest = [...results].reverse().find((result) => result.exam === 'ielts' && result.skill !== 'Speaking' && result.total > 0);
  const pending = latest && !latest.analyzedAt ? latest : null;
  const metrics = $('home-guidance-metrics');
  const actions = $('home-guidance-actions');
  metrics.innerHTML = '';
  actions.innerHTML = '';
  const savedExam = window.FullExamEngine?.savedSummary();
  if (savedExam) {
    $('home-guidance-kicker').textContent = 'Continue your IELTS practice';
    $('home-guidance-title').textContent = savedExam.title;
    $('home-guidance-description').textContent = `Your ${savedExam.section} section is paused. Continue where you left off.`;
    actions.innerHTML = '<button class="button button-primary" data-resume-full-mock type="button">Resume practice</button>';
    return;
  }

  if (pending) {
    $('home-guidance-kicker').textContent = 'Your last score';
    $('home-guidance-title').textContent = `${mockScoreLabel(pending)} correct`;
    $('home-guidance-description').textContent = aiMockAnalysisAvailable === false
      ? 'Your result is saved. Detailed mock analysis is temporarily unavailable.'
      : pending.analyzing
        ? 'Luminary is turning this result into a focused study plan.'
        : `${pending.title || 'Practice mock'} · ${dateText(localDateKey(new Date(pending.completedAt)))}. Analyse it before your next session.`;
    metrics.innerHTML = `<article><strong>${pending.correct}/${pending.total}</strong><span>Correct</span></article><article><strong>${pending.accuracy}%</strong><span>Accuracy</span></article>`;
    actions.innerHTML = aiMockAnalysisAvailable === false
      ? '<button class="button button-primary" data-open-mocks type="button">Continue IELTS practice</button>'
      : `<button class="button button-primary" data-analyze-mock="${escapeHtml(pending.id)}" type="button" ${pending.analyzing ? 'disabled' : ''}>${pending.analyzing ? 'Analyzing…' : 'Analyze with Luminary'}</button>`;
    return;
  }

  const mockWeaknesses = recentMockWeaknesses();
  const hasCompletedMock = results.some((result) => result.exam === state.profile.exam && result.skill !== 'Speaking' && result.total > 0);
  const selected = selectedWeakTopics().map(suggestionTopic).filter((item) => item.domain);
  const suggestions = mockWeaknesses.length ? mockWeaknesses : (!hasCompletedMock ? selected.slice(0, 3) : []);
  if (suggestions.length) {
    const fromMocks = mockWeaknesses.length > 0;
    $('home-guidance-kicker').textContent = fromMocks ? 'From your recent mocks' : 'Based on your settings';
    const latestAnalysis = [...results].reverse().find((result) => result.exam === state.profile.exam && result.analysis?.summary)?.analysis;
    $('home-guidance-title').textContent = fromMocks ? 'Turn recent errors into your next wins.' : 'Start with the topics you find difficult.';
    $('home-guidance-description').textContent = fromMocks ? (latestAnalysis.summary || 'Luminary found the areas costing you the most points.') : 'These materials match the weak areas you selected.';
    actions.innerHTML = suggestions.map((item) => {
      const whatToDo = item.whatToDo || item.skill || 'Open recommended material';
      const howToDo = item.howToDo ? `<em>How: ${escapeHtml(item.howToDo)}</em>` : '';
      return `<button class="home-suggestion-button" data-review-topic="${escapeHtml(item.skill || item.domain)}" type="button"><span>${escapeHtml(item.domain)}</span><small>${escapeHtml(whatToDo)}</small>${howToDo}<b>Review →</b></button>`;
    }).join('');
    return;
  }

  $('home-guidance-kicker').textContent = hasCompletedMock ? 'Ready for the next step' : 'Build your baseline';
  $('home-guidance-title').textContent = hasCompletedMock ? 'Take another mock when you are ready.' : 'Start with a mock test.';
  $('home-guidance-description').textContent = hasCompletedMock ? 'A new result will show whether your recent review worked.' : 'Luminary needs a result or selected weak areas before it can personalise your materials.';
  actions.innerHTML = '<button class="button button-primary" data-open-mocks type="button">Open mocks</button>';
}

function renderHomeTodo() {
  const panel = $('home-todo');
  const list = $('home-todo-list');
  const progress = $('home-todo-progress');
  const isSat = state.profile.exam === 'sat';
  panel.hidden = !isSat;
  if (!isSat) return;
  const plan = state.studyPlan;
  if (!plan.setup) {
    progress.textContent = 'Plan not created';
    list.innerHTML = '<div class="home-todo-empty"><div><strong>Your study plan will become your to-do list.</strong><span>Set your scores, exam date and weak topics once. Luminary will build the tasks.</span></div><button class="button button-primary" data-page="plan" type="button">Create study plan</button></div>';
    return;
  }
  const tasks = plan.tasks.filter((task) => task.status !== 'skipped');
  const completed = tasks.filter((task) => task.status === 'completed').length;
  progress.textContent = `${completed} of ${tasks.length} completed`;
  const active = tasks.filter((task) => task.status !== 'completed').sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(0, 7);
  const recentlyCompleted = tasks.filter((task) => task.status === 'completed').sort((a, b) => Number(b.completedAt || 0) - Number(a.completedAt || 0)).slice(0, 2);
  const visible = [...active, ...recentlyCompleted];
  list.innerHTML = visible.length ? visible.map((task) => {
    const done = task.status === 'completed';
    const status = task.status === 'in_progress' ? 'Continue' : 'Start';
    const performance = done && task.performance?.total ? ` · ${task.performance.correct}/${task.performance.total} correct` : '';
    return `<article class="home-todo-item ${done ? 'is-complete' : ''}"><span class="home-todo-check" aria-hidden="true">${done ? '✓' : ''}</span><div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.date === localDateKey(new Date()) ? 'Today' : dateText(task.date))} · ${task.minutes} min${performance}</small></div>${done ? '<span class="home-todo-done">Done</span>' : `<button type="button" data-plan-task="${escapeHtml(task.id)}">${status}</button>`}</article>`;
  }).join('') : '<div class="home-todo-empty"><div><strong>Your list is clear.</strong><span>Luminary will add the next tasks when your plan refreshes.</span></div></div>';
}

function renderIeltsProgress() {
  const panel = $('ielts-progress');
  const chart = $('ielts-progress-chart');
  const stats = $('ielts-progress-stats');
  const isIelts = state.profile.exam === 'ielts';
  panel.hidden = !isIelts;
  if (!isIelts) return;
  const results = (state.progress.mockResults || []).filter((result) => result.exam === 'ielts' && result.total > 0).slice(-8);
  if (!results.length) {
    stats.innerHTML = '';
    chart.innerHTML = '<div class="ielts-progress-empty"><strong>Your graph starts after your first IELTS mock.</strong><span>Complete a mock and Luminary will add the result here automatically.</span><button class="button button-primary" data-open-mocks type="button">Start a mock</button></div>';
    return;
  }
  const latest = results[results.length - 1];
  const best = Math.max(...results.map((result) => result.accuracy));
  stats.innerHTML = `<article><strong>${latest.accuracy}%</strong><span>Latest</span></article><article><strong>${best}%</strong><span>Best</span></article><article><strong>${results.length}</strong><span>Mocks</span></article>`;
  const left = 52, right = 772, top = 20, bottom = 184;
  const xFor = (index) => results.length === 1 ? (left + right) / 2 : left + (right - left) * index / (results.length - 1);
  const yFor = (accuracy) => bottom - (bottom - top) * Math.max(0, Math.min(100, accuracy)) / 100;
  const points = results.map((result, index) => `${xFor(index)},${yFor(result.accuracy)}`).join(' ');
  const grid = [100, 75, 50, 25, 0].map((value) => { const y = yFor(value); return `<g><line x1="${left}" y1="${y}" x2="${right}" y2="${y}"></line><text x="8" y="${y + 4}">${value}%</text></g>`; }).join('');
  const dots = results.map((result, index) => { const x=xFor(index),y=yFor(result.accuracy),label=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(result.completedAt));return `<g class="ielts-progress-point"><circle cx="${x}" cy="${y}" r="6"><title>${escapeHtml(result.title || 'IELTS mock')}: ${result.correct}/${result.total} correct (${result.accuracy}%)</title></circle><text x="${x}" y="214" text-anchor="middle">${escapeHtml(label)}</text></g>`; }).join('');
  chart.innerHTML = `<svg viewBox="0 0 800 226" role="img" aria-label="IELTS mock accuracy over time"><g class="ielts-progress-grid">${grid}</g>${results.length > 1 ? `<polyline class="ielts-progress-line-glow" points="${points}"></polyline><polyline class="ielts-progress-line" points="${points}"></polyline>` : ''}${dots}</svg>`;
}

function mockAnalysisPayload(result) {
  return {
    exam: result.exam,
    title: result.title || 'Practice mock',
    correct: result.correct,
    total: result.total,
    accuracy: result.accuracy,
    answers: (result.answers || []).slice(0, 100).map((answer) => {
      const total = Number(answer.total);
      const attempts = Number.isFinite(total) && total > 0 ? total : 1;
      const numericCorrect = Number(answer.correct);
      const correct = Number.isFinite(numericCorrect) && numericCorrect >= 0 && numericCorrect <= attempts
        ? numericCorrect
        : answer.correct ? 1 : 0;
      return { set: answer.set || '', domain: answer.domain || answer.set || 'Practice', skill: answer.skill || '', attempts, correct };
    })
  };
}

function saveMockQuestionHistory(result) {
  const history = state.progress.questionHistory || (state.progress.questionHistory = []);
  (result.answers || []).forEach((answer) => {
    if (history.some((entry) => entry.mockResultId === result.id && entry.id === answer.id)) return;
    if (typeof answer.correct !== 'boolean') return;
    history.push({ id: answer.id, exam: result.exam, set: answer.set || '', domain: answer.domain || '', skill: answer.skill || '', difficulty: answer.difficulty || '', correct: answer.correct, responseSeconds: 0, answeredAt: result.completedAt, activePlanTaskId: '', mockResultId: result.id });
  });
  if (history.length > 600) history.splice(0, history.length - 600);
}

async function analyzeMockResult(resultId) {
  const result = (state.progress.mockResults || []).find((item) => item.id === resultId);
  if (!result || result.analyzedAt || result.analyzing) return;
  result.analyzing = true;
  renderHome();
  try {
    const response = await fetch(`${LUMINARY_AI_SERVICE_URL}/mocks/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mockAnalysisPayload(result))
    });
    const body = await response.json().catch(() => ({}));
    if (response.status === 404) {
      aiMockAnalysisAvailable = false;
      throw new Error('Mock analysis is temporarily unavailable. Your result is saved.');
    }
    if (!response.ok || !body.analysis) throw new Error(body.error || 'Mock analysis is unavailable.');
    result.analysis = body.analysis;
    result.analyzedAt = Date.now();
    saveMockQuestionHistory(result);
    persist();
    renderHome();
    showToast('Mock analysed. Your next steps are ready.');
  } catch (error) {
    result.analyzing = false;
    renderHome();
    showToast(error.message || 'Mock analysis is unavailable. Please try again.');
  }
}

async function checkAiCapabilities() {
  try {
    const response = await fetch(`${LUMINARY_AI_SERVICE_URL}/`, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return;
    const status = await response.json();
    aiMockAnalysisAvailable = status.mockAnalysis === 'ready';
    renderHome();
  } catch { /* Keep the action available when the status check cannot run. */ }
}

function renderHome() {
  const isIelts = state.profile.exam === 'ielts';
  const { target, date } = activeGoal();
  renderHomeQuote();
  $('home-kicker').textContent = isIelts ? 'IELTS thought of the day' : 'SAT thought of the day';
  $('goal-score').textContent = target || '--';
  const latestResult = [...(state.progress.mockResults || [])].reverse().find((result) => result.exam === state.profile.exam);
  if (!latestResult) $('latest-mock-score').textContent = 'No mock yet';
  else if (isIelts) {
    if (latestResult.skill === 'Speaking') {
      const band = latestResult.answers?.find((answer) => answer.id === 'speaking')?.band;
      $('latest-mock-score').textContent = band != null && Number.isFinite(Number(band)) ? `Speaking ${Number(band).toFixed(1)}` : 'Speaking completed';
    } else {
      const bands = (latestResult.answers || []).filter((answer) => ['listening', 'reading'].includes(answer.id) && answer.band != null && Number.isFinite(Number(answer.band)));
      $('latest-mock-score').textContent = bands.length ? bands.map((answer) => `${answer.id === 'listening' ? 'L' : 'R'} ${Number(answer.band).toFixed(1)}`).join(' · ') : `${mockScoreLabel(latestResult)} correct`;
    }
  } else $('latest-mock-score').textContent = latestResult.estimatedScore ? `Estimated ${latestResult.estimatedScore}` : `${mockScoreLabel(latestResult)} correct`;
  $('goal-date').textContent = date ? dateText(date) : 'Not selected';
  if (date) {
    const days = Math.ceil((new Date(`${date}T12:00:00`) - new Date()) / 86400000);
    $('goal-countdown').textContent = days > 0 ? plural(days, 'day') : days === 0 ? 'Today' : 'Date passed';
  } else $('goal-countdown').textContent = 'Set your date';
  const daily = dailyQuestionStore[state.profile.exam];
  if (daily.status === 'idle') loadDailyQuestion(state.profile.exam);
  $('daily-heading').hidden = !daily.question;
  $('daily-card').hidden = !daily.question;
  $('daily-title').textContent = isIelts ? 'Daily IELTS question' : 'Daily SAT question';
  if (daily.question) {
    $('daily-copy').textContent = 'Available for today only.';
    $('daily-action').disabled = false;
    $('daily-action').textContent = 'Start daily question';
  }
  $('stat-focus').textContent = isIelts ? 'IELTS' : 'SAT';
  $('stat-sessions').textContent = state.progress.sessions || 0;
  $('stat-streak').textContent = state.progress.streak || 0;
  $('sidebar-name').textContent = state.profile.name || 'Learner';
  renderHomeGuidance();
  renderHomeTodo();
  renderIeltsProgress();
  renderRecommendations();
}

function localDateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function planDayOffset(date, days) {
  const copy = new Date(`${date}T12:00:00`);
  copy.setDate(copy.getDate() + days);
  return localDateKey(copy);
}

function satGoalOptions() {
  return Array.from({ length: 121 }, (_, index) => String(400 + index * 10));
}

function balancedSectionScore(total, preferred = 0) {
  const value = Math.max(400, Math.min(1600, Number(total) || 400));
  const split = preferred || Math.round(value / 20) * 10;
  return Math.max(200, Math.min(800, split));
}

function emptyPlanSetup() {
  const goal = state.profile.goals.sat || {};
  const target = goal.target || '';
  const targetRw = target ? balancedSectionScore(target) : '';
  return { currentTotal: '', currentRw: '', currentMath: '', target, targetRw, targetMath: target ? String(Number(target) - Number(targetRw)) : '', weakTopics: [], date: goal.date || '', minutes: 60 };
}

let planStepIndex = 0;

function renderPlanStep(index, focus = false) {
  const steps = [...document.querySelectorAll('[data-plan-step]')];
  planStepIndex = Math.max(0, Math.min(index, steps.length - 1));
  steps.forEach((step, position) => { step.hidden = position !== planStepIndex; });
  $('plan-step-count').textContent = `Question ${planStepIndex + 1} of ${steps.length}`;
  $('plan-setup').querySelector('[role="progressbar"]').setAttribute('aria-valuenow', String(planStepIndex + 1));
  $('plan-progress-fill').style.width = `${(planStepIndex + 1) / steps.length * 100}%`;
  $('plan-step-back').hidden = planStepIndex === 0;
  $('plan-step-next').hidden = planStepIndex === steps.length - 1;
  $('create-study-plan').hidden = planStepIndex !== steps.length - 1;
  $('plan-step-error').hidden = true;
  if (focus) steps[planStepIndex].querySelector('h2').focus();
}

function validatePlanStep(index) {
  const values = planSetupFromForm();
  const required = [values.currentTotal, values.currentRw, values.currentMath, values.target, values.targetRw, values.targetMath, null, values.date, values.minutes];
  if (index !== 6 && !required[index]) return 'Choose an answer to continue.';
  if (index === 2 && Number(values.currentRw) + Number(values.currentMath) !== Number(values.currentTotal)) return 'Your section scores must add up to your total score.';
  if (index === 3 && Number(values.target) <= Number(values.currentTotal)) return 'Choose a target above your current score.';
  if (index === 5 && Number(values.targetRw) + Number(values.targetMath) !== Number(values.target)) return 'Your section targets must add up to your target score.';
  return '';
}

function showPlanStepError(message) {
  $('plan-step-error').textContent = message;
  $('plan-step-error').hidden = false;
}

function onboardingOptionList(items, label) {
  return `<option value="">${label}</option>${items.map((value) => `<option value="${value}">${value}</option>`).join('')}`;
}

function populateOnboarding(exam) {
  const totals = satGoalOptions();
  const bands = Array.from({ length: 19 }, (_, index) => (index / 2).toFixed(1));
  const futureSatDates = SAT_DATES.filter((date) => date >= localDateKey(new Date()));
  $('onboarding-goal').innerHTML = exam === 'sat' ? onboardingOptionList(totals, 'Choose target score') : onboardingOptionList(bands, 'Choose target band');
  $('onboarding-sat-date').innerHTML = `<option value="">Choose test date</option>${futureSatDates.map((date) => `<option value="${date}">${dateText(date)}</option>`).join('')}`;
  $('onboarding-ielts-date').min = localDateKey(new Date());
  $('onboarding-current-total').innerHTML = onboardingOptionList(totals, 'Choose current score');
  $('onboarding-current-band').innerHTML = onboardingOptionList(bands, 'Choose current band');
  $('onboarding-sat-date-wrap').hidden = exam !== 'sat';
  $('onboarding-ielts-date-wrap').hidden = exam === 'sat';
  $('onboarding-current-total-wrap').hidden = exam !== 'sat';
  $('onboarding-current-band-wrap').hidden = exam === 'sat';
  $('onboarding-sat-weaknesses').hidden = exam !== 'sat';
  $('onboarding-ielts-weaknesses').hidden = exam === 'sat';
  if (!$('onboarding-sat-weaknesses').children.length) {
    $('onboarding-sat-weaknesses').innerHTML = ['rw', 'math'].flatMap((set) => (SAT_TOPIC_GROUPS[set] || []).map((group) => `<label><input type="checkbox" data-onboarding-weak="${escapeHtml(group.title)}"><span>${escapeHtml(group.title)}</span></label>`)).join('');
  }
  if (!$('onboarding-ielts-weaknesses').children.length) {
    $('onboarding-ielts-weaknesses').innerHTML = ['Listening', 'Reading', 'Writing', 'Speaking'].map((skill) => `<label><input type="checkbox" data-onboarding-weak="${skill}"><span>${skill}</span></label>`).join('');
  }
  updateOnboardingGoalPreview();
}

function updateOnboardingGoalPreview() {
  /* Individual onboarding screens no longer need a combined preview. */
}

function showOnboardingStep(step) {
  onboardingStep = Math.max(0, Math.min(6, step));
  const content = {
    0: ['1 of 7', 'Hello! What should I call you?', 'I’m your Luminary study companion. Let’s make this workspace yours.', 'Your name'],
    1: ['2 of 7', 'Which exam are we preparing for?', 'I’ll help you practise, one step at a time.', 'Exam'],
    2: ['3 of 7', 'Set a score to aim for.', 'A clear target helps Luminary measure useful progress.', 'Target'],
    3: ['4 of 7', 'When will you take it?', 'Choose the date that sets your pace.', 'Date'],
    4: ['5 of 7', 'Where are you today?', 'A starting point keeps recommendations realistic.', 'Current level'],
    5: ['6 of 7', 'What needs more attention?', 'Pick any areas you want to strengthen first.', 'Focus'],
    6: ['7 of 7', 'How much time feels sustainable?', 'Choose a daily rhythm you can actually keep.', 'Time']
  }[onboardingStep];
  $('onboarding-kicker').textContent = content[0];
  $('onboarding-title').textContent = content[1];
  $('onboarding-copy').textContent = content[2];
  const guide = document.querySelector('.onboarding-mascot');
  if (guide) guide.dataset.state = onboardingStep === 0 ? 'welcome' : onboardingStep === 4 || onboardingStep === 5 ? 'listening' : 'speaking';
  $('onboarding-step-label').textContent = content[3];
  $('onboarding-error').textContent = '';
  document.querySelectorAll('[data-onboarding-step]').forEach((section) => { section.hidden = Number(section.dataset.onboardingStep) !== onboardingStep; });
  $('onboarding-progress-fill').style.width = `${(onboardingStep + 1) / 7 * 100}%`;
  $('onboarding-back').hidden = onboardingStep === 0;
  $('onboarding-next').textContent = onboardingStep === 6 ? 'Finish setup' : 'Continue';
  $('onboarding-main')?.scrollTo?.({ top: 0, behavior: 'smooth' });
}

function startOnboarding() {
  if (localStorage.getItem(ONBOARDING_KEY) === '1') return;
  onboardingStep = 0;
  $('onboarding-name').value = state.profile.name || '';
  onboardingExam = '';
  document.querySelectorAll('[data-onboarding-exam]').forEach((button) => button.classList.remove('is-selected'));
  $('onboarding-view').hidden = false;
  document.body.classList.add('is-onboarding-open');
  showOnboardingStep(0);
}

function skipOnboarding() {
  localStorage.setItem(ONBOARDING_KEY, '1');
  $('onboarding-view').hidden = true;
  document.body.classList.remove('is-onboarding-open');
  openPage('home');
  showToast('Onboarding skipped. You can set your exam and goal anytime.');
}

function validateOnboardingStep() {
  if (onboardingStep === 0 && !$('onboarding-name').value.trim()) return 'Tell me your name to continue.';
  if (onboardingStep === 1 && !onboardingExam) return 'Choose SAT or IELTS to continue.';
  if (onboardingStep === 2 && !$('onboarding-goal').value) return 'Choose your target score.';
  if (onboardingStep === 3 && !(onboardingExam === 'sat' ? $('onboarding-sat-date').value : $('onboarding-ielts-date').value)) return 'Choose your exam date.';
  if (onboardingStep === 4 && onboardingExam === 'sat') {
    const currentTotal = Number($('onboarding-current-total').value);
    const target = Number($('onboarding-goal').value);
    if (!currentTotal) return 'Choose your current SAT score.';
    if (target <= currentTotal) return 'Your target score should be above your current score.';
  }
  if (onboardingStep === 4 && onboardingExam === 'ielts') {
    const current = Number($('onboarding-current-band').value);
    const target = Number($('onboarding-goal').value);
    if (!$('onboarding-current-band').value) return 'Choose your current IELTS band.';
    if (target <= current) return 'Your target band should be above your current band.';
  }
  return '';
}

async function completeOnboarding() {
  state.profile.name = $('onboarding-name').value.trim().slice(0, 36);
  const goal = $('onboarding-goal').value;
  const date = onboardingExam === 'sat' ? $('onboarding-sat-date').value : $('onboarding-ielts-date').value;
  const weakRoot = onboardingExam === 'sat' ? $('onboarding-sat-weaknesses') : $('onboarding-ielts-weaknesses');
  const weakTopics = [...weakRoot.querySelectorAll('[data-onboarding-weak]:checked')].map((input) => input.dataset.onboardingWeak);
  const minutes = Number($('onboarding-minutes').value);
  const currentTotal = onboardingExam === 'sat' ? $('onboarding-current-total').value : '';
  const currentRw = currentTotal ? String(balancedSectionScore(currentTotal)) : '';
  const currentMath = currentTotal ? String(Number(currentTotal) - Number(currentRw)) : '';
  const targetRw = onboardingExam === 'sat' ? String(balancedSectionScore(goal)) : '';
  const targetMath = onboardingExam === 'sat' ? String(Number(goal) - Number(targetRw)) : '';
  state.profile.exam = onboardingExam;
  state.profile.goals[onboardingExam] = { target: goal, date };
  state.profile.target = goal;
  state.profile.date = date;
  state.profile.planPreferences = {
    currentScore: onboardingExam === 'sat' ? currentTotal : $('onboarding-current-band').value,
    currentRw,
    currentMath,
    minutes,
    weakTopics
  };
  if (onboardingExam === 'sat') {
    generateStudyPlan({
      currentTotal,
      currentRw,
      currentMath,
      target: goal,
      targetRw,
      targetMath,
      weakTopics,
      date,
      minutes
    }, false);
  }
  localStorage.setItem(ONBOARDING_KEY, '1');
  await persist();
  $('onboarding-view').hidden = true;
  document.body.classList.remove('is-onboarding-open');
  setExam(onboardingExam, false);
  openPage('home');
  if (window.luminaryAuthUser) showToast('Your personalised workspace is ready.');
  else window.dispatchEvent(new CustomEvent('luminary:open-auth', { detail: { mode: 'register' } }));
}

function estimateDomainStats() {
  const history = state.progress.questionHistory || [];
  const domains = SAT_CATEGORIES.rw.concat(SAT_CATEGORIES.math);
  return Object.fromEntries(domains.map((domain) => {
    const attempts = history.filter((entry) => entry.exam === 'sat' && entry.domain === domain);
    const correct = attempts.filter((entry) => entry.correct).length;
    const recent = attempts.slice(-30);
    const recentCorrect = recent.filter((entry) => entry.correct).length;
    const responseSeconds = recent.map((entry) => Number(entry.responseSeconds) || 0).filter(Boolean);
    return [domain, { attempts: attempts.length, accuracy: attempts.length ? correct / attempts.length : null, recentAccuracy: recent.length ? recentCorrect / recent.length : null, repeatedErrors: recent.filter((entry) => !entry.correct).length, averageSeconds: responseSeconds.length ? responseSeconds.reduce((sum, value) => sum + value, 0) / responseSeconds.length : null }];
  }));
}

function planPhase(daysLeft) {
  if (daysLeft <= 10) return 'Final review';
  if (daysLeft <= 30) return 'Performance phase';
  if (daysLeft <= 75) return 'Skill-building phase';
  return 'Foundation phase';
}

function rankedPlanDomains(setup) {
  const stats = estimateDomainStats();
  const rwGap = Math.max(0, Number(setup.targetRw || 0) - Number(setup.currentRw || 0));
  const mathGap = Math.max(0, Number(setup.targetMath || 0) - Number(setup.currentMath || 0));
  const selected = new Set(setup.weakTopics || []);
  const defaults = ['Standard English Conventions', 'Information and Ideas', 'Advanced Math', 'Algebra', 'Problem-Solving and Data Analysis', 'Craft and Structure', 'Expression of Ideas', 'Geometry and Trigonometry'];
  return [...SAT_CATEGORIES.rw, ...SAT_CATEGORIES.math].sort((a, b) => {
    const score = (domain) => {
      const item = stats[domain];
      const selectedDomain = [...selected].some((topic) => topic === domain || topic.startsWith(`${domain}::`));
      const goalGap = SAT_CATEGORIES.rw.includes(domain) ? rwGap : mathGap;
      const observed = item?.recentAccuracy ?? item?.accuracy;
      const weakness = observed === null || observed === undefined ? 55 : (1 - observed) * 100;
      const recentDecline = item?.recentAccuracy !== null && item?.accuracy !== null ? Math.max(0, item.accuracy - item.recentAccuracy) * 45 : 0;
      const repeatWeight = Math.min(item?.repeatedErrors || 0, 8) * 2;
      const paceWeight = item?.averageSeconds && item.averageSeconds > 75 ? Math.min(12, (item.averageSeconds - 75) / 8) : 0;
      const selfReport = selectedDomain ? 24 : 0;
      const exposure = Math.min(item?.attempts || 0, 20) * .25;
      return -(weakness + goalGap * .13 + recentDecline + repeatWeight + paceWeight + selfReport - exposure) + defaults.indexOf(domain) * .01;
    };
    return score(a) - score(b);
  });
}

function makePlanTask(date, domain, index, setup, phase) {
  const set = SAT_CATEGORIES.rw.includes(domain) ? 'rw' : 'math';
  const minutes = Number(setup.minutes) || 60;
  const selectedSkills = (setup.weakTopics || []).filter((topic) => topic.startsWith(`${domain}::`)).map((topic) => topic.split('::')[1]);
  const skill = selectedSkills[index % Math.max(1, selectedSkills.length)] || '';
  const stats = estimateDomainStats()[domain];
  const weaknessFactor = stats?.recentAccuracy === null || stats?.recentAccuracy === undefined ? 1 : Math.max(.7, 1.45 - stats.recentAccuracy);
  const accuracy = stats?.recentAccuracy ?? stats?.accuracy;
  const difficulty = accuracy === null || accuracy === undefined ? '' : accuracy >= .82 ? 'Hard' : accuracy <= .62 ? 'Easy' : 'Medium';
  const count = Math.max(4, Math.min(18, Math.round((minutes / 7) * weaknessFactor)));
  return {
    id: `plan-${date}-${domain.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${index}`,
    date,
    type: 'practice',
    set,
    domain,
    skill,
    difficulty,
    title: skill ? `${domain}: ${skill}` : `${domain} practice`,
    minutes: Math.min(minutes, Math.max(20, count * 5)),
    questionCount: count,
    phase,
    status: 'not_started',
    createdAt: Date.now(),
    completedAt: 0,
    performance: null
  };
}

function generateStudyPlan(setup, preserveCompleted = true) {
  const savedTasks = preserveCompleted ? state.studyPlan.tasks.filter((task) => task.status === 'completed' || task.status === 'skipped' || task.status === 'in_progress') : [];
  const today = localDateKey(new Date());
  const daysLeft = setup.date ? Math.max(1, Math.ceil((new Date(`${setup.date}T12:00:00`) - new Date()) / 86400000)) : 28;
  const horizon = Math.min(21, Math.max(7, daysLeft));
  const phase = planPhase(daysLeft);
  const domains = rankedPlanDomains(setup);
  const tasks = [];
  for (let index = 0; index < horizon; index += 1) {
    const date = planDayOffset(today, index);
    const completedForDay = savedTasks.find((task) => task.date === date);
    if (completedForDay) continue;
    tasks.push(makePlanTask(date, domains[index % domains.length], index, setup, phase));
  }
  state.studyPlan = { setup: { ...setup }, generatedAt: Date.now(), tasks: [...savedTasks, ...tasks] };
  persist();
}

function renderStudyPlan() {
  const page = $('plan-page');
  const isSat = state.profile.exam === 'sat';
  page.querySelector('.plan-sat-only').hidden = !isSat;
  page.querySelector('.plan-unsupported').hidden = isSat;
  if (!isSat) return;
  const plan = state.studyPlan;
  const setup = plan.setup;
  $('plan-setup').hidden = Boolean(setup);
  $('plan-dashboard').hidden = !setup;
  if (!setup) {
    const draft = emptyPlanSetup();
    const scores = satGoalOptions();
    const sectionScores = Array.from({ length: 61 }, (_, index) => String(200 + index * 10));
    const optionList = (items, label) => `<option value="">${label}</option>${items.map((value) => `<option value="${value}">${value}</option>`).join('')}`;
    $('plan-current-total').innerHTML = optionList(scores, 'Choose score');
    $('plan-current-rw').innerHTML = optionList(sectionScores, 'Optional');
    $('plan-current-math').innerHTML = optionList(sectionScores, 'Optional');
    $('plan-target').innerHTML = optionList(scores, 'Choose target');
    $('plan-target-rw').innerHTML = optionList(sectionScores, 'Choose target');
    $('plan-target-math').innerHTML = optionList(sectionScores, 'Choose target');
    $('plan-date').innerHTML = `<option value="">Choose test date</option>${SAT_DATES.filter((date) => date >= localDateKey(new Date())).map((date) => `<option value="${date}">${dateText(date)}</option>`).join('')}`;
    $('plan-current-total').value = draft.currentTotal;
    $('plan-current-rw').value = draft.currentRw;
    $('plan-current-math').value = draft.currentMath;
    $('plan-target').value = draft.target;
    $('plan-target-rw').value = draft.targetRw;
    $('plan-target-math').value = draft.targetMath;
    $('plan-date').value = draft.date;
    $('plan-minutes').value = String(draft.minutes);
    $('plan-weaknesses').innerHTML = ['rw', 'math'].map((set) => `<section class="plan-weakness-set"><h3>${questionSetName(set)}</h3>${(SAT_TOPIC_GROUPS[set] || []).map((group) => `<div class="plan-weakness-group"><label><input type="checkbox" data-plan-weak="${escapeHtml(group.title)}"><strong>${escapeHtml(group.title)}</strong></label><div>${group.topics.map((topic) => `<label><input type="checkbox" data-plan-weak="${escapeHtml(`${group.title}::${topic}`)}">${escapeHtml(topic)}</label>`).join('')}</div></div>`).join('')}</section>`).join('');
    renderPlanStep(0);
    return;
  }
  const today = localDateKey(new Date());
  const daysLeft = setup.date ? Math.max(0, Math.ceil((new Date(`${setup.date}T12:00:00`) - new Date()) / 86400000)) : null;
  const todayTask = plan.tasks.find((task) => task.date === today && task.status !== 'completed' && task.status !== 'skipped');
  const completed = plan.tasks.filter((task) => task.status === 'completed').length;
  $('plan-phase').textContent = planPhase(daysLeft ?? 999);
  $('plan-summary').textContent = `${setup.currentTotal || 'Current score not set'} to ${setup.target || 'target not set'}${daysLeft !== null ? ` · ${plural(daysLeft, 'day')} left` : ''}`;
  $('plan-completion').textContent = `${completed} completed`;
  $('plan-today').innerHTML = todayTask ? renderPlanTask(todayTask, true) : '<article class="plan-empty"><strong>Nothing left for today.</strong><span>Your next focused task is already scheduled.</span></article>';
  const upcoming = plan.tasks.filter((task) => task.date > today && task.status !== 'skipped').slice(0, 6);
  $('plan-upcoming').innerHTML = upcoming.length ? upcoming.map((task) => renderPlanTask(task)).join('') : '<article class="plan-empty"><strong>Your schedule is clear.</strong></article>';
  const week = Array.from({ length: 7 }, (_, index) => planDayOffset(today, index));
  $('plan-calendar').innerHTML = week.map((date) => {
    const task = plan.tasks.find((item) => item.date === date && item.status !== 'skipped');
    return `<article class="plan-day ${task?.status === 'completed' ? 'is-complete' : ''}"><span>${dateText(date).replace(/, \d{4}/, '')}</span><strong>${task ? escapeHtml(task.domain) : 'Recovery'}</strong><small>${task ? `${task.minutes} min` : 'No task'}</small></article>`;
  }).join('');
}

function renderPlanTask(task, featured = false) {
  const status = task.status === 'completed' ? 'Completed' : task.status === 'in_progress' ? 'In progress' : `${task.questionCount} questions · ${task.minutes} min${task.difficulty ? ` · ${task.difficulty}` : ''}`;
  return `<article class="plan-task ${featured ? 'is-featured' : ''} ${task.status === 'completed' ? 'is-complete' : ''}"><div><p>${escapeHtml(task.date === localDateKey(new Date()) ? 'Today' : dateText(task.date))}</p><h3>${escapeHtml(task.title)}</h3><span>${escapeHtml(task.phase)} · ${status}</span></div>${task.status === 'completed' ? '<strong class="task-complete">Completed</strong>' : `<div class="plan-task-actions"><button class="button button-quiet" data-plan-skip="${escapeHtml(task.id)}" type="button">Skip</button><button class="button button-primary" data-plan-task="${escapeHtml(task.id)}" type="button">Start</button></div>`}</article>`;
}

function syncTargetSections(changed) {
  const total = Number($('plan-target').value);
  if (!total) return;
  const changedValue = Number($(changed).value);
  const otherId = changed === 'plan-target-rw' ? 'plan-target-math' : 'plan-target-rw';
  const other = total - changedValue;
  if (changedValue < 200 || changedValue > 800 || other < 200 || other > 800 || changedValue % 10 !== 0 || other % 10 !== 0) {
    const fallbackRw = balancedSectionScore(total, Number($('plan-target-rw').value));
    $('plan-target-rw').value = String(fallbackRw);
    $('plan-target-math').value = String(total - fallbackRw);
  } else {
    $(otherId).value = String(other);
  }
  $('plan-target-note').textContent = `Reading & Writing ${$('plan-target-rw').value} + Math ${$('plan-target-math').value} = ${total}.`;
}

function syncCurrentTotal(changed) {
  if (changed === 'plan-current-rw' || changed === 'plan-current-math') {
    const total = Number($('plan-current-total').value);
    const score = Number($(changed).value);
    const complement = total - score;
    if (score >= 200 && score <= 800 && complement >= 200 && complement <= 800) {
      $(changed === 'plan-current-rw' ? 'plan-current-math' : 'plan-current-rw').value = String(complement);
    } else {
      const rw = balancedSectionScore(total);
      $('plan-current-rw').value = String(rw);
      $('plan-current-math').value = String(total - rw);
      showPlanStepError('That section score cannot add up to your total. Choose another score.');
    }
  } else {
    const total = Number($('plan-current-total').value);
    if (!total) return;
    const rw = balancedSectionScore(total, Number($('plan-current-rw').value));
    $('plan-current-rw').value = String(rw);
    $('plan-current-math').value = String(total - rw);
  }
}

function planSetupFromForm() {
  const weakTopics = [...document.querySelectorAll('[data-plan-weak]:checked')].map((input) => input.dataset.planWeak);
  return {
    currentTotal: $('plan-current-total').value,
    currentRw: $('plan-current-rw').value,
    currentMath: $('plan-current-math').value,
    target: $('plan-target').value,
    targetRw: $('plan-target-rw').value,
    targetMath: $('plan-target-math').value,
    weakTopics,
    date: $('plan-date').value,
    minutes: Number($('plan-minutes').value)
  };
}

async function startPlanTask(taskId) {
  const task = state.studyPlan.tasks.find((item) => item.id === taskId);
  if (!task || task.status === 'completed') return;
  const loaded = await loadQuestionTopics('sat', [task.domain]);
  const seen = new Set((state.progress.questionHistory || []).filter((entry) => entry.exam === 'sat').map((entry) => entry.id));
  const unseen = loaded.filter((question) => !seen.has(question.id));
  const matchingSkill = task.skill ? loaded.filter((question) => String(question.skill || question.domain).toLowerCase() === task.skill.toLowerCase()) : [];
  const skillPool = matchingSkill.length ? matchingSkill : loaded;
  const matchingDifficulty = task.difficulty ? skillPool.filter((question) => String(question.difficulty || '').toLowerCase() === task.difficulty.toLowerCase()) : [];
  const pool = matchingDifficulty.length ? matchingDifficulty : skillPool;
  const unseenPool = pool.filter((question) => !seen.has(question.id));
  const questions = (unseenPool.length ? unseenPool : pool).slice(0, task.questionCount);
  if (!questions.length) { showToast('No Question Bank questions are available for this topic yet.'); return; }
  task.status = 'in_progress';
  activePlanTaskId = task.id;
  await persist();
  startPractice(task.set, 0, questions, 'plan', task.id);
}

function skipPlanTask(taskId) {
  const task = state.studyPlan.tasks.find((item) => item.id === taskId);
  if (!task || task.status === 'completed') return;
  task.status = 'skipped';
  task.completedAt = Date.now();
  persist();
  renderStudyPlan();
  renderHome();
}

function completePlanTask() {
  const task = state.studyPlan.tasks.find((item) => item.id === activePlanTaskId);
  if (!task) return;
  const checked = practiceQuestions.filter((question) => checkedAnswers[question.id] !== undefined);
  const correct = checked.filter((question) => checkedAnswers[question.id] === question.correct).length;
  task.status = 'completed';
  task.completedAt = Date.now();
  task.performance = { correct, total: checked.length };
  activePlanTaskId = '';
}

async function loadDailyQuestion(exam) {
  const store = dailyQuestionStore[exam];
  if (store.status === 'loading' || store.status === 'ready') return;
  store.status = 'loading';
  try {
    const item = await fetchDatabaseData(QUESTION_DATABASE_URL, `daily-questions/${exam}/current`, 12000);
    const expiresAt = Number(item?.expiresAt || 0);
    if (!item || !expiresAt || expiresAt <= Date.now()) {
      store.question = null;
      store.status = 'expired';
      return;
    }
    const question = remoteQuestion('current', item, `daily-${exam}-${Number(item.publishedAt || expiresAt)}`);
    store.question = validRemoteQuestion(question) ? question : null;
    store.status = store.question ? 'ready' : 'error';
  } catch {
    store.question = null;
    store.status = 'error';
  } finally {
    if (state.profile.exam === exam) renderHome();
  }
}

function getMaterials(category) {
  return remoteMaterials[category] || [];
}

async function fetchMaterialData(path) {
  const key = `${MATERIAL_CACHE_PREFIX}${path}`;
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(key) || 'null');
    if (cached && Date.now() - cached.savedAt < MATERIAL_CACHE_MAX_AGE) return cached.data;
  } catch { /* Ignore a malformed cache entry. */ }
  try {
    const data = await fetchDatabaseData(MATERIAL_DATABASE_URL, path);
    try { localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data })); } catch { /* Large image collections may exceed browser storage. */ }
    return data;
  } catch (error) {
    if (cached?.data) return cached.data;
    throw error;
  }
}

function openQuestionCache() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    const request = indexedDB.open(QUESTION_CACHE_DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('banks', { keyPath: 'exam' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
}

async function readQuestionCache(exam) {
  const database = await openQuestionCache();
  if (!database) return null;
  return new Promise((resolve) => {
    const request = database.transaction('banks').objectStore('banks').get(exam);
    request.onsuccess = () => {
      const saved = request.result;
      resolve(saved && Date.now() - saved.savedAt < QUESTION_CACHE_MAX_AGE ? saved.items : null);
    };
    request.onerror = () => resolve(null);
  });
}

async function writeQuestionCache(exam, items) {
  const database = await openQuestionCache();
  if (!database) return;
  database.transaction('banks', 'readwrite').objectStore('banks').put({ exam, items, savedAt: Date.now() });
}

async function fetchDatabaseData(baseUrl, path, timeoutMs = 12000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const [resource, query = ''] = path.split('?');
    const response = await fetch(`${baseUrl}/${resource}.json${query ? `?${query}` : ''}`, { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error(`Could not load ${path}`);
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function sortByTitle(items) {
  return [...items].sort((a, b) => {
    const left = Number((String(a.title || '').match(/^\d+/) || ['9999'])[0]);
    const right = Number((String(b.title || '').match(/^\d+/) || ['9999'])[0]);
    return left - right || String(a.title || '').localeCompare(String(b.title || ''));
  });
}

function ruleMaterialsFromRemote(data) {
  const folders = new Map();
  Object.entries(data || {}).forEach(([id, item]) => {
    const folder = item.folderName || 'SAT Rules';
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder).push({ id, title: item.title || 'Untitled rule', text: item.body || '' });
  });
  return [...folders.entries()].map(([folder, items]) => ({
    id: `rules-${folder.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
    label: 'Rules',
    title: folder,
    copy: `${items.length} rules from your Luminary material library.`,
    set: 'rw',
    body: sortByTitle(items).map((item) => ({ heading: item.title, text: item.text }))
  }));
}

function hackMaterialsFromRemote(groups) {
  return groups.map(({ section, data }) => {
    const entries = Object.entries(data || {}).map(([id, item]) => ({ id, title: item.title || '', text: item.body || '', addedAt: item.addedAt || 0 })).sort((a, b) => a.addedAt - b.addedAt);
    return {
      id: `hacks-${section.id}`,
      label: 'Study material',
      title: section.title,
      copy: entries.length ? `${entries.length} material${entries.length === 1 ? '' : 's'} from your Luminary library.` : '',
      set: section.set,
      imagePath: `photo-sections/${section.id}`,
      images: [],
      imageStatus: 'idle',
      body: entries.map((entry, index) => ({ heading: entry.title || `Part ${index + 1}`, text: entry.text }))
    };
  });
}

function hackMaterialShell(section) {
  return {
    id: `hacks-${section.id}`,
    label: 'Study material',
    title: section.title,
    copy: '',
    set: section.set,
    imagePath: `photo-sections/${section.id}`,
    images: [],
    imageStatus: 'idle',
    body: []
  };
}

function refreshMaterialCategory(category) {
  if (category === 'rules' && currentPage === 'learn') renderLearn();
  if (category === 'problems' && currentPage === 'problems') renderProblems();
  if (category === 'rules' && currentPage === 'home') renderRecommendations();
}

function loadRemoteMaterials(category) {
  if (state.profile.exam !== 'sat') return Promise.resolve();
  if (remoteMaterialLoads[category]) return remoteMaterialLoads[category];
  remoteMaterialLoads[category] = (async () => {
    try {
      if (category === 'rules') {
        const data = await fetchMaterialData('sat-rules-items');
        const materials = ruleMaterialsFromRemote(data);
        if (materials.length) remoteMaterials.rules = materials;
      }
      if (category === 'problems') {
        remoteMaterials.problems = HACK_SECTIONS.map(hackMaterialShell);
        refreshMaterialCategory(category);
        HACK_SECTIONS.forEach((section) => {
          fetchMaterialData(`photo-sections-text/${section.id}`).then((data) => {
            const material = hackMaterialsFromRemote([{ section, data }])[0];
            remoteMaterials.problems = remoteMaterials.problems.map((item) => item.id === material.id ? material : item);
            refreshMaterialCategory(category);
          }).catch(() => {
            const fallback = remoteMaterials.problems.find((item) => item.id === `hacks-${section.id}`);
            if (fallback) fallback.copy = 'This chapter is temporarily unavailable. Try opening it again later.';
            refreshMaterialCategory(category);
          });
        });
      }
      refreshMaterialCategory(category);
    } catch {
      // The connected material database is temporarily unavailable.
    }
  })();
  return remoteMaterialLoads[category];
}

function resourceCards(items, target, category, emptyCopy = 'Loading your Luminary material library...') {
  $(target).innerHTML = items.length ? items.map((item) => `<button class="resource-card" type="button" data-open-material="${escapeHtml(category)}" data-material-id="${escapeHtml(item.id)}"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.copy)}</small></button>`).join('') : `<p class="empty-state">${escapeHtml(emptyCopy)}</p>`;
}

function renderIeltsPractice() {
  let fullResults = [];
  try {
    const savedResults = JSON.parse(localStorage.getItem('luminary-full-exam-results-v1') || '[]');
    fullResults = Array.isArray(savedResults) ? savedResults : [];
  }
  catch { fullResults = []; }
  const skills = [
    { name: 'Reading', icon: '📚', copy: 'Improve comprehension with academic passages.' },
    { name: 'Writing', icon: '✍️', copy: 'Build stronger essays and Task 1 responses.' },
    { name: 'Listening', icon: '🎧', copy: 'Train your ear with focused audio practice.' },
    { name: 'Speaking', icon: '🎙️', copy: 'Complete a guided interview and receive AI feedback.' }
  ];
  $('ielts-practice-grid').innerHTML = skills.map(({ name, icon, copy }) => {
    const completed = name === 'Speaking'
      ? (state.progress.mockResults || []).filter((result) => result.exam === 'ielts' && result.skill === 'Speaking').length
      : new Set(fullResults.filter((result) => result.exam === 'ielts-academic' && result.sections?.some((section) => section.id === name.toLowerCase() && (section.total > 0 || section.writingTasks?.length > 0))).map((result) => result.mockId)).size;
    const progress = name === 'Speaking' ? (completed ? 100 : 0) : Math.min(completed, 10) * 10;
    const unit = name === 'Speaking' ? completed === 1 ? 'session' : 'sessions' : completed === 1 ? 'mock' : 'mocks';
    return `<button class="ielts-practice-card" type="button" data-ielts-practice-skill="${name}" aria-label="Practise IELTS ${name}"><span class="ielts-practice-card-top"><span class="ielts-practice-icon" aria-hidden="true">${icon}</span><span class="ielts-practice-ring" style="--ring-progress:${progress}%" aria-hidden="true"><strong>${completed}</strong><small>${unit}</small></span></span><strong class="ielts-practice-name">${name}</strong><span class="ielts-practice-description">${copy}</span><span class="ielts-practice-cta">Practice now <span aria-hidden="true">→</span></span></button>`;
  }).join('');
}

function renderIeltsSkillHub() {
  const skill = currentSkill || 'Listening';
  $('ielts-skill-kicker').textContent = 'IELTS';
  $('ielts-skill-title').textContent = skill;
  $('ielts-skill-copy').textContent = IELTS_SKILL_DETAILS[skill] || 'Choose how you want to practise.';
  const mockCopy = skill === 'Speaking'
    ? 'A guided three-part interview with feedback on your recorded answers.'
    : `Timed ${skill.toLowerCase()} practice in the IELTS format.`;
  $('ielts-path-grid').innerHTML = [
    { id: 'mocks', label: skill === 'Speaking' ? 'Guided interview' : 'Exam practice', title: 'Mocks', copy: mockCopy },
    { id: 'vocab', label: 'Word power', title: 'Vocabulary', copy: `Review vocabulary selected for IELTS ${skill.toLowerCase()}.` },
    { id: 'podcasts', label: 'Listen & learn', title: 'Podcasts', copy: `Audio episodes chosen to support IELTS ${skill.toLowerCase()}.` }
  ].map((item) => `<button class="ielts-path-card" type="button" data-ielts-path="${item.id}"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.copy)}</p><b>Open →</b></button>`).join('');
  const history = $('speaking-history');
  const speakingResults = skill === 'Speaking' ? [...(state.progress.mockResults || [])].reverse().filter((result) => result.exam === 'ielts' && result.skill === 'Speaking').slice(0, 5) : [];
  history.hidden = !speakingResults.length;
  $('speaking-history-list').innerHTML = speakingResults.map((result) => {
    const rawBand = result.answers?.find((answer) => answer.id === 'speaking')?.band;
    const band = rawBand != null && Number.isFinite(Number(rawBand)) ? `Estimated band ${Number(rawBand).toFixed(1)}` : 'Assessment unavailable';
    const timestamp = Number(result.completedAt);
    const date = Number.isFinite(timestamp) && timestamp > 0 ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(timestamp)) : 'Previous session';
    const summary = result.analysis?.summary;
    const feedback = result.analysis?.criteria || {};
    const criteria = ['fluency', 'vocabulary', 'grammar', 'pronunciation'].map((key) => {
      const item = feedback[key];
      return item ? `<li><strong>${key.charAt(0).toUpperCase() + key.slice(1)}${Number.isFinite(Number(item.band)) ? ` · ${Number(item.band).toFixed(1)}` : ''}</strong><span>${escapeHtml(item.feedback || '')}</span></li>` : '';
    }).join('');
    return `<article class="speaking-history-item"><div><strong>${escapeHtml(band)}</strong><span>${escapeHtml(date)} · ${Number(result.answers?.[0]?.questions) || 0} answers</span></div>${summary ? `<details><summary>View feedback</summary><p>${escapeHtml(summary)}</p>${criteria ? `<ul>${criteria}</ul>` : ''}</details>` : ''}</article>`;
  }).join('');
}

function openIeltsPath(path) {
  if (path === 'mocks' && currentSkill === 'Speaking') {
    resetSpeakingMock();
    openPage('speaking-ai');
    return;
  }
  if (path === 'mocks') {
    openPage('mocks');
    renderMocks();
    return;
  }
  if (path === 'vocab') {
    openPage('vocab');
    renderVocab();
    return;
  }
  if (path === 'podcasts') {
    openPage('podcasts');
    renderPodcasts();
  }
}

function renderPodcasts() {
  const skill = currentSkill || 'Listening';
  $('podcasts-kicker').textContent = `IELTS ${skill}`;
  $('podcasts-title').textContent = 'Podcasts';
  $('podcasts-copy').textContent = `Focused listening that supports your ${skill.toLowerCase()} practice.`;
  $('podcast-grid').innerHTML = (IELTS_PODCASTS[skill] || []).map(([title, copy], index) => `<article class="podcast-card"><span>Episode ${String(index + 1).padStart(2, '0')}</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(copy)}</p></article>`).join('');
}

function renderLearn() {
  const isIelts = state.profile.exam === 'ielts';
  const skill = currentSkill || 'Listening';
  $('learn-kicker').textContent = isIelts ? 'IELTS learn' : 'SAT learn';
  $('learn-title').textContent = isIelts ? skill : 'Rules';
  $('learn-copy').textContent = isIelts ? `${skill} materials appear here when connected to the library.` : 'Rules from your Luminary material library.';
  if(isIelts){
    const store=remotePractice.prep[skill.toLowerCase()];
    if(!store){$('learn-grid').innerHTML='<p class="empty-state">Loading IELTS preparation materials...</p>';loadIeltsPrep(skill);return;}
    $('learn-grid').innerHTML=store.items.map(item=>`<button class="resource-card" type="button" data-open-prep="${escapeHtml(skill.toLowerCase())}" data-prep-id="${escapeHtml(item.id)}">${safeImageSource(item.image)?`<img class="mock-cover" src="${escapeHtml(safeImageSource(item.image))}" alt="">`:''}<span>IELTS ${escapeHtml(skill)}</span><strong>${escapeHtml(item.title||'Preparation material')}</strong><small>${escapeHtml(item.desc||item.description||'Open material')}</small></button>`).join('')||`<p class="empty-state">${store.status==='error'?'Materials could not be loaded right now.':'No materials have been added for this skill yet.'}</p>`;
  } else {resourceCards(getMaterials('rules'), 'learn-grid', 'rules', 'Loading SAT Rules from your Luminary library...');loadRemoteMaterials('rules');}
}

function openIeltsPrep(skill,id){
  const item=remotePractice.prep[skill]?.items.find(entry=>entry.id===id);if(!item)return;
  if(Array.isArray(item.questions)&&item.questions.length){startRemoteQuestions(`ielts-${skill}-${id}`,item.questions,'rw');return;}
  remoteMaterials.prep=[{id:`prep-${id}`,label:`IELTS ${skill}`,title:item.title||'Preparation material',copy:item.desc||item.description||'',body:[{heading:item.title||'Lesson',text:item.body||item.content||''}],images:safeImageSource(item.image)?[{data:item.image,title:item.title||''}]:[],imageStatus:'loaded'}];
  openMaterial('prep',`prep-${id}`);
}

function renderVocab() {
  const exam = state.profile.exam;
  const store = vocabularyStores[exam];
  $('vocab-kicker').textContent = `${exam.toUpperCase()} vocabulary`;
  $('vocab-title').textContent = 'Vocabulary';
  $('vocab-copy').textContent = store.status === 'ready' ? `${store.words.length.toLocaleString('en-US')} words from your Luminary vocabulary database.` : `Loading ${exam.toUpperCase()} vocabulary from your Luminary database.`;
  if (store.status === 'ready') renderVocabularyFolders(exam);
  else $('vocab-grid').innerHTML = `<p class="empty-state">${store.status === 'error' ? 'Vocabulary could not be loaded right now.' : 'Loading vocabulary folders...'}</p>`;
  if (currentPage === 'vocab' || currentPage === 'vocab-study') loadVocabulary(exam);
}

function renderProblems() {
  resourceCards(getMaterials('problems'), 'problems-grid', 'problems', 'Loading Hacks / Problems / Solutions from your Luminary library...');
  loadRemoteMaterials('problems');
}

function renderVocabularyFolders(exam) {
  const store = vocabularyStores[exam];
  const countByFolder = store.words.reduce((counts, word) => {
    const id = word.folder || 'unassigned';
    counts[id] = (counts[id] || 0) + 1;
    return counts;
  }, {});
  const folders = [...store.folders].sort((left, right) => (left.createdAt || 0) - (right.createdAt || 0));
  $('vocab-grid').innerHTML = folders.map((folder) => `<button class="resource-card" type="button" data-open-vocab="${exam}" data-vocab-folder="${escapeHtml(folder.id)}"><span>${exam.toUpperCase()} vocabulary</span><strong>${escapeHtml(folder.name || 'Untitled folder')}</strong><small>${(countByFolder[folder.id] || 0).toLocaleString('en-US')} words</small></button>`).join('') || '<p class="empty-state">No vocabulary folders were found in the connected database.</p>';
}

async function loadVocabulary(exam) {
  const store = vocabularyStores[exam];
  if (store.status === 'loading' || store.status === 'ready') return;
  store.status = 'loading';
  try {
    const [foldersData, wordsData] = await Promise.all([fetchMaterialData(`${exam}-folders`), fetchMaterialData(`${exam}-words`)]);
    store.folders = Object.entries(foldersData || {}).map(([id, folder]) => ({ id, ...folder }));
    store.words = Object.entries(wordsData || {}).map(([id, word]) => ({ id, ...word }));
    store.status = 'ready';
  } catch {
    store.status = 'error';
  }
  if (state.profile.exam === exam && currentPage === 'vocab') renderVocab();
}

function vocabularyFolder(exam, folderId) {
  return vocabularyStores[exam].folders.find((folder) => folder.id === folderId);
}

function visibleVocabularyWords() {
  const { exam, folder, query } = vocabularyContext;
  const normalized = query.trim().toLowerCase();
  return vocabularyStores[exam].words.filter((word) => {
    if (word.folder !== folder) return false;
    if (!normalized) return true;
    return [word.w, word.d, word.ant, word.ex].some((value) => String(value || '').toLowerCase().includes(normalized));
  }).sort((left, right) => String(left.w || '').localeCompare(String(right.w || '')));
}

function renderVocabularyStudy() {
  const { exam, folder, page } = vocabularyContext;
  const activeFolder = vocabularyFolder(exam, folder);
  const words = visibleVocabularyWords();
  const pageSize = 60;
  const pageCount = Math.max(1, Math.ceil(words.length / pageSize));
  vocabularyContext.page = Math.min(page, pageCount - 1);
  const start = vocabularyContext.page * pageSize;
  const currentWords = words.slice(start, start + pageSize);
  $('vocab-study-kicker').textContent = `${exam.toUpperCase()} vocabulary`;
  $('vocab-study-title').textContent = activeFolder?.name || 'Vocabulary';
  $('vocab-study-copy').textContent = `${words.length.toLocaleString('en-US')} words in this folder.`;
  $('vocab-results').textContent = `${words.length.toLocaleString('en-US')} results`;
  $('vocab-list').innerHTML = currentWords.map((word) => `<article class="vocab-entry"><div><h2>${escapeHtml(word.w)}</h2><p>${escapeHtml(word.d)}</p></div>${word.ex ? `<p class="vocab-example">${escapeHtml(word.ex)}</p>` : ''}${word.ant ? `<p class="vocab-antonyms">Antonyms: ${escapeHtml(word.ant)}</p>` : ''}</article>`).join('') || '<p class="empty-state">No words match this search.</p>';
  $('vocab-page-count').textContent = `${vocabularyContext.page + 1} / ${pageCount}`;
  $('vocab-previous').disabled = vocabularyContext.page === 0;
  $('vocab-next').disabled = vocabularyContext.page >= pageCount - 1;
  $('start-vocab-review').disabled = words.length === 0;
}

function openVocabularyFolder(exam, folder) {
  if (vocabularyStores[exam].status !== 'ready') return;
  vocabularyContext = { exam, folder, query: '', page: 0 };
  $('vocab-search').value = '';
  renderVocabularyStudy();
  openPage('vocab-study');
}

function openVocabularyReview() {
  const words = visibleVocabularyWords();
  if (!words.length) return;
  vocabularyReview = { words: words.slice(0, 12), index: 0, known: 0, revealed: false };
  renderVocabularyReview();
  openPage('vocab-review');
}

function renderVocabularyReview() {
  const { words, index, known, revealed } = vocabularyReview;
  const activeFolder = vocabularyFolder(vocabularyContext.exam, vocabularyContext.folder);
  $('vocab-review-kicker').textContent = `${vocabularyContext.exam.toUpperCase()} focused review`;
  $('vocab-review-title').textContent = activeFolder?.name || 'Vocabulary';

  if (index >= words.length) {
    $('vocab-review-count').textContent = `${words.length} reviewed`;
    $('vocab-review-card').innerHTML = `<p class="kicker">Review complete</p><h2>${known} of ${words.length} words felt familiar.</h2><p>Come back tomorrow and make the difficult ones easier.</p>`;
    $('vocab-review-actions').innerHTML = '<button class="button button-quiet" type="button" data-vocab-review="restart">Review this set again</button>';
    return;
  }

  const word = words[index];
  $('vocab-review-count').textContent = `${index + 1} / ${words.length}`;
  $('vocab-review-card').innerHTML = `<p class="kicker">${revealed ? 'Meaning' : 'New word'}</p><h2>${escapeHtml(word.w)}</h2>${revealed ? `<p class="vocab-review-definition">${escapeHtml(word.d)}</p>${word.ex ? `<p class="vocab-example">${escapeHtml(word.ex)}</p>` : ''}${word.ant ? `<p class="vocab-antonyms">Antonyms: ${escapeHtml(word.ant)}</p>` : ''}` : '<p class="vocab-review-hint">Take a moment to recall the meaning before you reveal it.</p>'}`;
  $('vocab-review-actions').innerHTML = revealed
    ? '<button class="button button-quiet" type="button" data-vocab-review="again">Review again</button><button class="button button-primary" type="button" data-vocab-review="know">I know this</button>'
    : '<button class="button button-primary" type="button" data-vocab-review="reveal">Reveal meaning</button>';
}

function respondVocabularyReview(action) {
  if (action === 'restart') {
    vocabularyReview = { ...vocabularyReview, index: 0, known: 0, revealed: false };
  } else if (action === 'reveal') {
    vocabularyReview.revealed = true;
  } else {
    if (action === 'know') vocabularyReview.known += 1;
    vocabularyReview.index += 1;
    vocabularyReview.revealed = false;
  }
  renderVocabularyReview();
}

function splitQuestionText(text) {
  const source = String(text || '').trim();
  const lastQuestionMark = source.lastIndexOf('?');
  if (lastQuestionMark < 0 && source.includes('\n')) return { passage: source, prompt: '' };
  const lineStart = lastQuestionMark >= 0 ? source.lastIndexOf('\n', lastQuestionMark) : -1;
  if (lineStart >= 0) return { passage: source.slice(0, lineStart).trim(), prompt: source.slice(lineStart + 1).trim() };
  return { passage: '', prompt: source };
}

function assignedQuestionDifficulty(value, key = '') {
  const normalized = String(value || '').trim().toLowerCase();
  if (['easy', 'medium', 'hard'].includes(normalized)) return normalized[0].toUpperCase() + normalized.slice(1);
  let hash = 2166136261;
  for (const character of String(key)) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return ['Easy', 'Medium', 'Hard'][(hash >>> 0) % 3];
}

function remoteQuestion(id, item, prefix = 'firebase') {
  const options = item.options || item.answers || {};
  const answers = Array.isArray(options) ? options : ['A', 'B', 'C', 'D'].map((key) => options[key]);
  const rawCorrect = item.correct ?? item.answer;
  const correct = typeof rawCorrect === 'number' ? rawCorrect : 'ABCD'.indexOf(String(rawCorrect || '').toUpperCase());
  const domain=item.tag || item.domain || item.topic || 'Practice';const declared=String(item.set||item.section||'').toLowerCase();
  const set=prefix.startsWith('ielts')?(declared||'reading'):declared.includes('math')?'math':declared.includes('read')||declared==='rw'?'rw':/algebra|math|geometry|data|problem solving/i.test(domain)?'math':'rw';
  const providedPassage = item.passage || item.reference || item.text || item.stimulus || '';
  const rawQuestion = item.q || '';
  const split = providedPassage ? { passage: providedPassage, prompt: item.question || item.prompt || rawQuestion } : splitQuestionText(rawQuestion);
  const difficulty = assignedQuestionDifficulty(item.difficulty || item.level || item.difficultyLevel || item.difficulty_level || item.metadata?.difficulty, `${prefix}-${id}`);
  const question = { id: `${prefix}-${id}`, domain, skill: compactDisplayText(item.skill || item.subtopic || item.subSkill || ''), difficulty: compactDisplayText(difficulty), set, prompt: compactDisplayText(split.prompt || item.question || item.prompt || ''), passage: compactDisplayText(split.passage), answers: answers.map((answer) => compactDisplayText(answer)), correct, image: item.image || item.imageUrl || item.picture || '', explanation: compactDisplayText(item.explain || item.explanation || '') };
  if (examFromQuestion(question) === 'sat') {
    const quality = window.SatQuestionQuality;
    question.prompt = quality.clean(question.prompt);
    question.passage = quality.clean(question.passage);
    question.answers = question.answers.map(quality.clean);
    question.explanation = quality.clean(question.explanation);
    question.skill ||= quality.inferSkill(question);
    question.qualityIssues = quality.issues(question);
  }
  return question;
}

function examFromQuestion(question) { return question.id.startsWith('sat-') ? 'sat' : 'ielts'; }

function validRemoteQuestion(question) {
  return question.prompt && question.answers.length === 4 && question.answers.every(Boolean) && question.correct >= 0 && question.correct < 4 && !question.qualityIssues?.length;
}

async function loadRemoteQuestionBank(exam = state.profile.exam) {
  const store = remotePractice.questions[exam];
  if (store.status === 'ready') return store.items;
  if (questionBankLoads[exam]) return questionBankLoads[exam];

  store.status = 'loading';
  questionBankLoads[exam] = (async () => {
    try {
      const data = await fetchDatabaseData(QUESTION_DATABASE_URL, `question-bank/${exam}`, 60000);
      store.items = Object.entries(data || {}).map(([id, item]) => remoteQuestion(id, item, `${exam}-bank`)).filter(validRemoteQuestion);
      store.status = 'ready';
      writeQuestionCache(exam, store.items);
      return store.items;
    } catch {
      const cachedItems = await readQuestionCache(exam);
      if (cachedItems?.length) {
        store.items = cachedItems.map((question) => {
          const restored = { ...question, difficulty: assignedQuestionDifficulty(question.difficulty, question.id) };
          if (exam === 'sat') {
            restored.skill ||= window.SatQuestionQuality.inferSkill(restored);
            restored.qualityIssues = window.SatQuestionQuality.issues(restored);
          }
          return restored;
        }).filter(validRemoteQuestion);
        store.status = 'ready';
        return store.items;
      }
      store.status = 'error';
      return [];
    } finally {
      delete questionBankLoads[exam];
      if (currentPage === 'questions') renderQuestionBank();
    }
  })();
  return questionBankLoads[exam];
}

async function loadQuestionTopics(exam, topics) {
  const cache = questionTopicCache[exam];
  if (exam === 'sat') {
    if (!remotePractice.questions.sat.items.length) await loadRemoteQuestionBank('sat');
    const available = remotePractice.questions.sat.items;
    const selected = new Set(topics);
    return available.filter((question) => selected.has(question.domain) || selected.has(`${question.domain}::${question.skill}`));
  }
  const databaseTopics = topics;
  const missingTopics = databaseTopics.filter((topic) => !cache[topic]);
  if (!missingTopics.length) return databaseTopics.flatMap((topic) => cache[topic]);
  await Promise.all(missingTopics.map(async (topic) => {
    try {
      const query = `orderBy=${encodeURIComponent('"tag"')}&equalTo=${encodeURIComponent(JSON.stringify(topic))}`;
      const data = await fetchDatabaseData(QUESTION_DATABASE_URL, `question-bank/${exam}?${query}`, 18000);
      cache[topic] = Object.entries(data || {}).map(([id, item]) => remoteQuestion(id, item, `${exam}-topic`)).filter(validRemoteQuestion);
      if (!cache[topic].length) cache[topic] = remotePractice.questions[exam].items.filter((question) => question.domain === topic);
    } catch {
      const available = remotePractice.questions[exam].items.length ? remotePractice.questions[exam].items : (await readQuestionCache(exam)) || [];
      cache[topic] = available.filter((question) => question.domain === topic);
    }
  }));
  const loaded = databaseTopics.flatMap((topic) => cache[topic] || []);
  return loaded;
}

function currentMockKey(){return currentSkill?`ielts/${currentSkill.toLowerCase()}`:'ielts/all';}
async function loadRemoteMocks(){
  if(state.profile.exam!=='ielts')return;
  const key=currentMockKey();if(remotePractice.mocks[key]?.status==='loading'||remotePractice.mocks[key]?.status==='ready')return;
  remotePractice.mocks[key]={status:'loading',items:[]};renderMocks();
  const examKey='ielts-academic';
  remotePractice.fullMocks[examKey]={status:'loading',items:[]};
  try { let groups;
    if(key==='ielts/all')groups=[];
    else {const skill=key.split('/')[1];groups=[[skill,await fetchMaterialData(`mocks/ielts/${skill}`)]];}
    remotePractice.mocks[key]={status:'ready',items:groups.flatMap(([skill,data])=>Object.entries(data||{}).map(([id,item])=>({id,skill,...item})))};
  } catch {remotePractice.mocks[key]={status:'error',items:[]};}
  try {
    const items=await window.FullExamEngine.list(examKey);
    remotePractice.fullMocks[examKey]={status:'ready',items};
  } catch {remotePractice.fullMocks[examKey]={status:'error',items:[]};}
  if(currentPage==='mocks')renderMocks();
}

function startRemoteQuestions(sourceId, questions, set='math', mockMeta=null){
  const normalized=(questions||[]).map((item,index)=>remoteQuestion(`${sourceId}-${index}`,item,sourceId)).filter(validRemoteQuestion);
  if(!normalized.length){showToast('This material has no valid test questions yet.');return;}const mode=sourceId.startsWith('mock-')?'mock':'bank';startPractice(set,0,normalized,mode,'',mode==='mock'?{sourceId,...(mockMeta||{})}:null);
}

function renderMocks() {
  if(state.profile.exam!=='ielts')return;
  const skill = currentSkill || 'Listening';
  $('mocks-kicker').textContent = 'IELTS practice';
  $('mocks-title').textContent = currentSkill ? `${skill} Mocks` : 'IELTS Mocks';
  const store=remotePractice.mocks[currentMockKey()];
  const fullStore=remotePractice.fullMocks['ielts-academic'];
  if(!store){$('mock-list').innerHTML='<article class="empty-state"><strong>Loading mocks...</strong></article>';loadRemoteMocks();return;}
  if(store.status==='loading'||fullStore?.status==='loading'){$('mock-list').innerHTML='<article class="empty-state"><strong>Loading mocks...</strong></article>';return;}
  const fullItems=fullStore?.items||[];
  const skillItems=!currentSkill?[]:store.items;
  if(!skillItems.length&&!fullItems.length){$('mock-list').innerHTML=store.status==='error'&&fullStore?.status==='error'?'<article class="empty-state"><strong>IELTS mocks could not be loaded.</strong><p>Check your connection and try again.</p><button class="button button-primary" data-retry-mocks type="button">Try again</button></article>':'<article class="empty-state"><strong>No IELTS mocks are available yet.</strong><p>New practice exams will appear here when published.</p></article>';return;}
  const fullCards=fullItems.map((mock,index)=>{
    const moduleCount=mock.sections.reduce((total,section)=>total+section.modules.length,0);
    const audioPending=mock.sections.some(section=>section.id==='listening'&&section.modules.some(module=>module.parts.some(part=>!part.audioUrl)));
    return `<article class="mock-card"><div><span class="full-mock-card-badge">IELTS Academic</span><strong>${escapeHtml(mock.title||`Practice ${index+1}`)}</strong><small>${escapeHtml(mock.description||'Complete timed practice')}</small></div><div class="mock-spec"><b>L · R · W</b><small>${audioPending?'Listening audio pending':`${moduleCount} timed modules · autosaved`}</small></div><button class="button button-primary" data-start-full-mock="${escapeHtml(mock.id)}" type="button">Start practice</button></article>`;
  }).join('');
  const skillCards=skillItems.map((mock,index)=>`<article>${safeImageSource(mock.image)?`<img class="mock-cover" src="${escapeHtml(safeImageSource(mock.image))}" alt="">`:''}<div><span>${escapeHtml(mock.skill)} practice</span><strong>${escapeHtml(mock.title||`Mock ${index+1}`)}</strong><small>${escapeHtml(mock.desc||'Timed practice')}</small></div>${Array.isArray(mock.questions)&&mock.questions.length?`<button class="button button-primary" data-start-mock="${escapeHtml(currentMockKey())}" data-mock-id="${escapeHtml(mock.id)}" type="button">Start test</button>`:`<a class="button button-primary" href="${escapeHtml(mock.url||'#')}" target="_blank" rel="noopener">Open</a>`}</article>`).join('');
  $('mock-list').innerHTML=fullCards+skillCards;
}

async function loadIeltsPrep(skill){
  const key=skill.toLowerCase();if(remotePractice.prep[key]?.status==='loading'||remotePractice.prep[key]?.status==='ready')return;
  remotePractice.prep[key]={status:'loading',items:[]};
  try {const data=await fetchMaterialData(`ielts-prep/${key}`);remotePractice.prep[key]={status:'ready',items:Object.entries(data||{}).map(([id,item])=>({id,...item}))};}
  catch {remotePractice.prep[key]={status:'error',items:[]};}
  if(currentPage==='learn')renderLearn();
}

function safeImageSource(value) {
  const source = String(value || '');
  return /^(data:image\/(png|jpe?g|webp|gif);base64,|https?:\/\/)/i.test(source) ? source : '';
}

function renderMaterial(material) {
  const isReadingMaterial = materialContext.category === 'problems';
  $('material-page').classList.toggle('is-reading-material', isReadingMaterial);
  $('material-kicker').textContent = `${state.profile.exam.toUpperCase()} material`;
  $('material-title').textContent = material.title;
  $('material-copy').textContent = material.copy;
  const blocks = material.body.map((block, index) => isReadingMaterial
    ? `<article class="reading-block"><p class="reading-index">${String(index + 1).padStart(2, '0')}</p><h2>${escapeHtml(block.heading)}</h2><p>${escapeHtml(block.text)}</p></article>`
    : `<article><span>${String(index + 1).padStart(2, '0')}</span><div><h2>${escapeHtml(block.heading)}</h2><p>${escapeHtml(block.text)}</p></div></article>`).join('');
  const images = (material.images || []).map((image) => {
    const source = safeImageSource(image.data);
    return source ? `<figure${isReadingMaterial ? ' class="reading-visual"' : ''}><img src="${escapeHtml(source)}" alt="${escapeHtml(image.title || material.title)}" loading="lazy">${image.title ? `<figcaption>${escapeHtml(image.title)}</figcaption>` : ''}</figure>` : '';
  }).join('');
  const loading = material.imageStatus === 'loading' ? '<p class="material-status">Loading visual material...</p>' : material.imageStatus === 'unavailable' ? '<p class="material-status">This chapter could not be loaded right now.</p>' : '';
  $('material-list').innerHTML = `${blocks}${images ? `<div class="material-images">${images}</div>` : ''}${loading}`;
}

function loadMaterialImages(material) {
  if (!material.imagePath || material.imageStatus === 'loading' || material.imageStatus === 'loaded' || material.imageStatus === 'unavailable') return;
  material.imageStatus = 'loading';
  renderMaterial(material);
  fetchMaterialData(material.imagePath).then((data) => {
    material.images = Object.entries(data || {}).map(([id, item]) => ({ id, title: item.title || '', data: item.data || '' })).filter((image) => safeImageSource(image.data));
    material.imageStatus = material.images.length ? 'loaded' : 'unavailable';
    if (material.images.length) {
      material.copy = `${material.images.length} visual material${material.images.length === 1 ? '' : 's'} from your Luminary library.`;
    }
    if (currentPage === 'material' && materialContext.id === material.id) renderMaterial(material);
  }).catch(() => {
    material.imageStatus = 'unavailable';
    if (currentPage === 'material' && materialContext.id === material.id) renderMaterial(material);
  });
}

function openMaterial(category, id) {
  const material = getMaterials(category).find((item) => item.id === id);
  if (!material) return;
  materialContext = { category, id };
  renderMaterial(material);
  openPage('material');
  loadMaterialImages(material);
}

function backToMaterials() {
  const page = materialContext.category === 'rules' ? 'learn' : materialContext.category === 'vocab' ? 'vocab' : 'problems';
  openPage(page);
}

function renderThemes() {
  const swatches = Object.entries(THEMES).map(([id, theme]) => `<button class="mini-theme ${id === state.profile.theme ? 'is-selected' : ''}" type="button" data-theme="${id}" title="${escapeHtml(theme.name)}" aria-label="${escapeHtml(theme.name)}" style="--preview-sidebar:${theme.sidebar};--preview-accent:${theme.accent}"></button>`).join('');
  ['theme-grid', 'auth-theme-grid', 'settings-theme-grid'].forEach((id) => { if ($(id)) $(id).innerHTML = swatches; });
  const current = THEMES[state.profile.theme] || THEMES.navy;
  const icon = $('current-theme-icon');
  if (icon) {
    icon.style.setProperty('--preview-sidebar', current.sidebar);
    icon.style.setProperty('--preview-accent', current.accent);
  }
  if ($('current-theme-name')) $('current-theme-name').textContent = current.name;
  if ($('auth-current-theme-name')) $('auth-current-theme-name').textContent = current.name;
  if ($('settings-theme-name')) $('settings-theme-name').textContent = current.name;
}

function formatTimer() {
  const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const seconds = String(timerSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function renderTimer() {
  $('test-timer').textContent = formatTimer();
  $('test-timer').classList.toggle('is-hidden-timer', timerHidden);
  $('hide-timer').textContent = timerHidden ? 'Show' : 'Hide';
  $('pause-timer').textContent = timerRunning ? 'Stop' : 'Continue';
  $('pause-timer').title = timerRunning ? 'Stop timer' : 'Continue timer';
  $('pause-timer').setAttribute('aria-label', $('pause-timer').title);
}

function startTimer() {
  clearInterval(timerHandle);
  timerSeconds = 0;
  timerRunning = true;
  timerHidden = false;
  renderTimer();
  timerHandle = setInterval(() => {
    if (!timerRunning) return;
    timerSeconds += 1;
    renderTimer();
  }, 1000);
}

function saveActivePractice() {
  if (!practiceQuestions.length || $('test-experience').classList.contains('is-hidden')) return;
  try {
    sessionStorage.setItem(ACTIVE_PRACTICE_KEY, JSON.stringify({
      questions: practiceQuestions,
      exam: state.profile.exam,
      returnRoute: practiceReturnRoute,
      set: currentSet,
      question: currentQuestion,
      mode: practiceMode,
      planTaskId: activePlanTaskId,
      mockMeta: activeMockMeta,
      draftAnswers,
      checkedAnswers,
      answerAttempts,
      retryWrongAnswers,
      practiceXp,
      practiceStreak,
      timerSeconds,
      timerRunning,
      timerHidden
    }));
  } catch {
    // A very large image-based set may exceed session storage.
  }
}

function clearActivePractice() {
  sessionStorage.removeItem(ACTIVE_PRACTICE_KEY);
}

function restoreActivePractice() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(ACTIVE_PRACTICE_KEY) || 'null');
    if (!saved?.questions?.length || saved.exam !== state.profile.exam) return false;
    practiceReturnRoute = saved.returnRoute || (state.profile.exam === 'sat' ? '/sat/questions' : '/ielts-practice');
    practiceQuestions = saved.questions.map((question) => ({ ...question, difficulty: assignedQuestionDifficulty(question.difficulty, question.id) }));
    currentSet = saved.set || 'math';
    currentQuestion = Math.max(0, Math.min(Number(saved.question) || 0, practiceQuestions.length - 1));
    practiceMode = ['mock', 'plan', 'adaptive'].includes(saved.mode) ? saved.mode : 'bank';
    activePlanTaskId = saved.planTaskId || '';
    activeMockMeta = practiceMode === 'mock' ? (saved.mockMeta || null) : null;
    draftAnswers = saved.draftAnswers || {};
    checkedAnswers = saved.checkedAnswers || {};
    answerAttempts = saved.answerAttempts || {};
    retryWrongAnswers = saved.retryWrongAnswers || {};
    practiceXp = Math.max(0, Number(saved.practiceXp) || 0);
    practiceStreak = Math.max(0, Number(saved.practiceStreak) || 0);
    timerSeconds = Math.max(0, Number(saved.timerSeconds) || 0);
    timerRunning = saved.timerRunning !== false;
    timerHidden = Boolean(saved.timerHidden);
    openPage('questions', true);
    $('test-experience').classList.remove('is-hidden');
    $('test-experience').classList.toggle('is-mock-mode', practiceMode === 'mock');
    clearInterval(timerHandle);
    renderTimer();
    timerHandle = setInterval(() => {
      if (!timerRunning) return;
      timerSeconds += 1;
      renderTimer();
    }, 1000);
    renderQuestion();
    return true;
  } catch {
    clearActivePractice();
    return false;
  }
}

function stopTimer() {
  clearInterval(timerHandle);
  timerHandle = null;
  timerRunning = false;
}

function toggleTimer() {
  timerRunning = !timerRunning;
  renderTimer();
}

function toggleTimerVisibility() {
  timerHidden = !timerHidden;
  renderTimer();
}

function questionSetName(set) {
  return ({rw:'Reading & Writing',math:'Math',listening:'Listening',reading:'Reading',writing:'Writing',speaking:'Speaking'})[set]||set;
}

function renderQuestionBank() {
  const library = $('question-library');
  library.classList.toggle('question-topic-list', questionBankView === 'topics');
  const exam=state.profile.exam,store=remotePractice.questions[exam];
  const satTopics = exam === 'sat' && questionBankView === 'topics';
  $('questions-page').classList.toggle('sat-identity-math', satTopics && currentSet === 'math');
  $('questions-page').classList.toggle('sat-identity-rw', satTopics && currentSet === 'rw');
  $('question-bank-breadcrumbs').hidden = exam !== 'sat';
  if (exam === 'sat') renderSatBreadcrumbs('question-bank-breadcrumbs', [{ label: 'Home', path: '/home' }, { label: 'SAT', path: '/sat' }, ...(satTopics ? [{ label: window.SatCurriculum.sectionTitle(currentSet), path: `/sat/${currentSet}` }, { label: 'Question Bank' }] : [{ label: 'Question Bank' }])]);
  $('question-bank-kicker').textContent = exam === 'sat' ? `SAT${satTopics ? ` / ${window.SatCurriculum.sectionTitle(currentSet)}` : ''}` : 'IELTS practice';
  $('question-bank-title').textContent = satTopics ? `SAT ${window.SatCurriculum.sectionTitle(currentSet)} Question Bank` : exam === 'sat' ? 'SAT Question Bank' : 'Question Bank';
  if(store.status === 'idle' && currentPage === 'questions') loadRemoteQuestionBank(exam);
  if(store.status === 'error' && !store.items.length) {
    library.innerHTML = '<div class="empty-state"><strong>Question Bank is unavailable right now.</strong><p>Check your connection and try again. Your saved progress is still here.</p><button class="button button-primary" data-retry-question-bank type="button">Try again</button></div>';
    return;
  }
  if(store.status === 'loading' && !store.items.length) {
    library.innerHTML = '<div class="empty-state" role="status"><strong>Loading questions…</strong><p>Preparing your practice sections.</p></div>';
    return;
  }
  const sections=exam==='sat'?['rw','math']:['listening','reading','writing','speaking'];
  const questionsForSet=(set)=>store.items.filter(question=>question.set===set);

  if (questionBankView === 'sections') {
    $('question-bank-copy').textContent = exam==='sat'?'Choose a section. If you miss a question, Luminary will explain the reasoning immediately.':'Choose an IELTS section and turn every mistake into a clear next step.';
    const sectionDetails = {
      rw: ['R&W', 'SAT Reading & Writing', 'Evidence, structure, expression and English conventions.'],
      math: ['∑', 'SAT Math', 'Algebra, advanced math, data analysis and geometry.'],
      listening: ['L', 'Listening', 'Comprehension, detail and academic listening.'],
      reading: ['R', 'Reading', 'Accuracy, speed and evidence across text types.'],
      writing: ['W', 'Writing', 'Task response, structure and language control.'],
      speaking: ['S', 'Speaking', 'Fluency, vocabulary, grammar and pronunciation.']
    };
    library.innerHTML = sections.map((set) => {
      const [mark, title, copy] = sectionDetails[set] || [questionSetName(set).slice(0, 1), questionSetName(set), 'Focused exam practice.'];
      const count = questionsForSet(set).length;
      const unavailable = store.status === 'ready' && count === 0;
      const availability = store.status === 'ready' ? (count ? `${count.toLocaleString('en-US')} question${count === 1 ? '' : 's'}` : 'Coming soon') : 'Loading questions';
      return `<button class="library-card qbank-section qbank-section-${set}" data-select-set="${set}" type="button" ${unavailable ? 'disabled' : ''}><span class="qbank-section-mark" aria-hidden="true">${escapeHtml(mark)}</span><span class="qbank-section-copy"><small>${escapeHtml(availability)}</small><strong>${escapeHtml(title)}</strong><p>${escapeHtml(copy)}</p></span><b>${unavailable ? 'Questions are being prepared' : 'Choose topics'} <i aria-hidden="true">${unavailable ? '' : '→'}</i></b></button>`;
    }).join('');
    return;
  }

  const preferred=SAT_CATEGORIES[currentSet]||[];
  const questions = questionsForSet(currentSet);
  const availableTopics = new Set(questions.map((question) => question.domain));
  const topics = exam === 'sat' ? preferred : [...preferred.filter((topic) => availableTopics.has(topic)), ...[...availableTopics].filter((topic) => !preferred.includes(topic))];
  $('question-bank-copy').textContent = `${questionSetName(currentSet)}: choose a topic or a skill with matched questions. Each set contains up to 10 questions.`;
  const topicList = exam === 'sat'
    ? (SAT_TOPIC_GROUPS[currentSet] || []).map((group) => {
      const groupQuestions = questions.filter((question) => question.domain === group.title);
      const skills = group.topics.map((topic) => ({ topic, count: groupQuestions.filter((question) => question.skill === topic).length })).filter((item) => item.count >= 3);
      return `<section class="topic-group"><button class="topic-choice ${selectedQuestionTopics.includes(group.title) ? 'is-selected' : ''}" data-toggle-topic="${escapeHtml(group.title)}" type="button" aria-pressed="${selectedQuestionTopics.includes(group.title)}"><span class="topic-circle" aria-hidden="true"></span><span><strong>${escapeHtml(group.title)} · ${groupQuestions.length}</strong><small>${escapeHtml(group.description)}</small></span></button>${skills.length ? `<div class="topic-skill-list"><span>Matched skills</span>${skills.map(({ topic, count }) => { const key = `${group.title}::${topic}`; return `<button type="button" data-toggle-topic="${escapeHtml(key)}" aria-pressed="${selectedQuestionTopics.includes(key)}" class="topic-skill ${selectedQuestionTopics.includes(key) ? 'is-selected' : ''}">${escapeHtml(topic)} <small>${count}</small></button>`; }).join('')}</div>` : ''}</section>`;
    }).join('')
    : topics.map((topic) => {
      const selected = selectedQuestionTopics.includes(topic);
      return `<button class="topic-choice ${selected ? 'is-selected' : ''}" data-toggle-topic="${escapeHtml(topic)}" type="button"><span class="topic-circle" aria-hidden="true"></span><span><strong>${escapeHtml(topic)}</strong></span></button>`;
    }).join('');
  library.innerHTML = `<button class="library-back" data-question-bank-back type="button">Back to sections</button><div class="topic-selection ${exam === 'sat' ? 'is-grouped' : ''}">${topicList}</div><div class="topic-actions"><button class="button button-primary" data-start-selected-topics type="button" ${selectedQuestionTopics.length > 0 && !questionSetLoading ? '' : 'disabled'}>${questionSetLoading ? 'Loading questions...' : 'Start practice · up to 10 questions'}</button></div>`;
}

function focusedQuestionSet(questions, limit = 10) {
  const recentIds = new Set((state.progress.questionHistory || []).slice(-120).map((entry) => entry.id));
  return [...questions.filter((question) => !recentIds.has(question.id)), ...questions.filter((question) => recentIds.has(question.id))].slice(0, limit);
}

function toggleQuestionTopic(topic) {
  if (selectedQuestionTopics.includes(topic)) {
    selectedQuestionTopics = selectedQuestionTopics.filter((item) => item !== topic);
  } else {
    const domain = topic.split('::')[0];
    selectedQuestionTopics = selectedQuestionTopics.filter((item) => item !== domain && !(topic === domain && item.startsWith(`${domain}::`)));
    selectedQuestionTopics = [...selectedQuestionTopics, topic];
  }
  renderQuestionBank();
}

async function startSelectedTopics() {
  if (!selectedQuestionTopics.length || questionSetLoading) return;
  questionSetLoading = true;
  renderQuestionBank();
  try {
    const questions = await loadQuestionTopics(state.profile.exam, selectedQuestionTopics);
    if (questions.length) startPractice(currentSet, 0, focusedQuestionSet(questions));
    else showToast('No questions are available for these topics yet.');
  } catch {
    showToast('Questions could not be loaded right now.');
  } finally {
    questionSetLoading = false;
    if (currentPage === 'questions') renderQuestionBank();
  }
}

function mistakeAnalysisKey(question, choice) {
  return `${question.id}:${choice}`;
}

function conciseAnalysisText(value, fallback) {
  const text = compactDisplayText(value);
  return (text || fallback).slice(0, 520);
}

function fallbackMistakeAnalysis(question, choice) {
  const selectedLetter = 'ABCD'[choice];
  const correctLetter = 'ABCD'[question.correct];
  const selectedText = question.answers[choice];
  const correctText = question.answers[question.correct];
  const mathQuestion = (question.set || currentSet) === 'math';
  const selectedSnippet = compactDisplayText(selectedText).replace(/[.!?]+$/, '').slice(0, 230);
  return {
    title: 'Let’s repair the reasoning.',
    whyWrong: `Choice ${selectedLetter} does not satisfy the exact task. It leads you toward “${selectedSnippet},” but that conclusion is not fully supported by the information given.`,
    whyCorrect: conciseAnalysisText(question.explanation, `Choice ${correctLetter} — “${correctText}” — best matches the evidence and the wording of the question.`),
    evidence: '',
    takeaway: mathQuestion
      ? 'Translate the question into one clear mathematical condition, then test each choice against that condition.'
      : 'Return to the exact claim being tested and require every part of your choice to be supported by the text.'
  };
}

function normalizeMistakeAnalysis(raw, fallback) {
  return {
    title: conciseAnalysisText(raw?.title, fallback.title),
    whyWrong: conciseAnalysisText(raw?.whyWrong, fallback.whyWrong),
    whyCorrect: conciseAnalysisText(raw?.whyCorrect, fallback.whyCorrect),
    evidence: conciseAnalysisText(raw?.evidence || raw?.evidenceQuote || raw?.supportingText, fallback.evidence || ''),
    takeaway: conciseAnalysisText(raw?.takeaway, fallback.takeaway)
  };
}

function mistakeEvidenceSnippet(question, analysis) {
  const passage = compactDisplayText(question.passage);
  if (!passage) return '';
  const supplied = compactDisplayText(analysis?.evidence);
  if (supplied) {
    const index = passage.toLowerCase().indexOf(supplied.toLowerCase());
    if (index >= 0) return passage.slice(index, index + supplied.length);
  }
  const keywords = `${question.answers[question.correct] || ''} ${analysis?.whyCorrect || ''}`.toLowerCase().match(/[a-z]{4,}/g) || [];
  const ignored = new Set(['that','this','with','from','have','because','choice','answer','correct','question','which','their','there','would','could','should']);
  const useful = new Set(keywords.filter((word) => !ignored.has(word)));
  const sentences = passage.match(/[^.!?]+[.!?]?/g) || [passage];
  const ranked = sentences.map((sentence) => ({ sentence: sentence.trim(), score: [...useful].filter((word) => sentence.toLowerCase().includes(word)).length })).sort((a, b) => b.score - a.score);
  return ranked[0]?.score ? ranked[0].sentence : '';
}

function passageWithEvidence(text, evidence) {
  const source = compactDisplayText(text);
  if (!source || !evidence) return escapeHtml(source);
  const index = source.toLowerCase().indexOf(evidence.toLowerCase());
  if (index < 0) return escapeHtml(source);
  return `${escapeHtml(source.slice(0, index))}<mark class="ai-evidence-highlight">${escapeHtml(source.slice(index, index + evidence.length))}</mark>${escapeHtml(source.slice(index + evidence.length))}`;
}

function renderMistakeAnalysis(question, answer, isMock) {
  const panel = $('mistake-analysis');
  const wrongAnswer = !isMock && answer !== undefined && answer !== question.correct;
  const entry = wrongAnswer ? mistakeAnalysisCache.get(mistakeAnalysisKey(question, answer)) : null;
  const ready = entry?.status === 'ready';
  panel.classList.toggle('is-hidden', !wrongAnswer || ready);
  if (!wrongAnswer) return;
  $('mistake-analysis-loading').hidden = ready;
  $('mistake-analysis-content').hidden = !ready;
  $('mistake-analysis-state').textContent = ready ? 'Ready' : 'Analysing';
  panel.classList.toggle('is-loading', !ready);
  if (!ready) return;

  $('mistake-analysis-title').textContent = entry.analysis.title;
  $('mistake-analysis-why').textContent = entry.analysis.whyWrong;
  $('mistake-analysis-correct').textContent = entry.analysis.whyCorrect;
  $('mistake-analysis-takeaway').textContent = entry.analysis.takeaway;
}

function revealMistakeAnalysis() {
  const panel = $('mistake-analysis');
  const column = panel.closest('.answer-column');
  if (!column) return;
  const target = column.querySelector('.inline-ai-note') || (!panel.classList.contains('is-hidden') ? panel : null);
  if (!target) return;
  column.scrollTo({ top: Math.max(0, target.offsetTop - 18), behavior: 'smooth' });
}

async function requestMistakeAnalysis(question, choice) {
  const key = mistakeAnalysisKey(question, choice);
  if (mistakeAnalysisCache.get(key)?.status === 'ready' || mistakeAnalysisRequests.has(key)) return;
  const fallback = fallbackMistakeAnalysis(question, choice);
  mistakeAnalysisCache.set(key, { status: 'loading' });

  const request = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 28_000);
    try {
      const response = await fetch(`${LUMINARY_AI_SERVICE_URL}/questions/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          exam: state.profile.exam,
          set: question.set || currentSet,
          domain: question.domain || '',
          skill: question.skill || '',
          prompt: question.prompt,
          passage: question.passage || '',
          answers: question.answers,
          selectedIndex: choice,
          correctIndex: question.correct,
          referenceExplanation: question.explanation || ''
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.analysis) throw new Error(data.error || 'Analysis unavailable.');
      mistakeAnalysisCache.set(key, { status: 'ready', analysis: normalizeMistakeAnalysis(data.analysis, fallback) });
    } catch {
      // Until the reviewed Worker is published, the local preview uses the question bank's own explanation.
      mistakeAnalysisCache.set(key, { status: 'ready', analysis: fallback });
    } finally {
      clearTimeout(timeout);
      mistakeAnalysisRequests.delete(key);
      const current = practiceQuestions[currentQuestion];
      if (current?.id === question.id) {
        renderQuestion();
        requestAnimationFrame(revealMistakeAnalysis);
      }
    }
  })();
  mistakeAnalysisRequests.set(key, request);
}

function renderQuestion() {
  const question = practiceQuestions[currentQuestion];
  $('open-desmos').hidden = !(state.profile.exam === 'sat' && currentSet === 'math');
  const isMock = practiceMode === 'mock';
  const answer = checkedAnswers[question.id];
  const selectedAnswer = answer ?? draftAnswers[question.id];
  const isChecked = !isMock && answer !== undefined;
  const wrongAnswer = isChecked && answer !== question.correct;
  const retryWrongAnswer = retryWrongAnswers[question.id];
  const isRetry = !isChecked && retryWrongAnswer !== undefined;
  const analysisEntry = wrongAnswer ? mistakeAnalysisCache.get(mistakeAnalysisKey(question, answer)) : null;
  const inlineAnalysis = analysisEntry?.status === 'ready' ? analysisEntry.analysis : null;
  const eliminated = state.progress.eliminated[question.id] || [];
  const marked = Boolean(state.progress.marked[question.id]);
  const section = questionSetName(currentSet);
  $('question-counter').textContent = `Question ${currentQuestion + 1} of ${practiceQuestions.length}`;
  $('mock-question-number').textContent = String(currentQuestion + 1);
  $('test-module').textContent = state.profile.exam === 'sat' ? `SAT ${section}` : `${section} practice`;
  $('test-domain').textContent = question.domain;
  $('test-experience').classList.toggle('sat-identity-math', state.profile.exam === 'sat' && currentSet === 'math');
  $('test-experience').classList.toggle('sat-identity-rw', state.profile.exam === 'sat' && currentSet === 'rw');
  const completed = practiceMode === 'mock' ? Object.keys(draftAnswers).length : Object.keys(checkedAnswers).length;
  $('test-progress-fill').style.width = `${Math.min(100, Math.round((completed / Math.max(1, practiceQuestions.length)) * 100))}%`;
  $('test-xp').textContent = `${practiceXp} XP`;
  $('test-streak').textContent = practiceStreak ? `${practiceStreak} correct in a row` : 'Start your streak';
  $('question-domain-label').textContent = state.profile.exam === 'sat' ? `SAT ${section} · ${question.skill || question.domain}` : question.domain;
  $('question-prompt').textContent = compactDisplayText(question.prompt);
  const passage = compactDisplayText(question.passage);
  const evidence = inlineAnalysis ? mistakeEvidenceSnippet(question, inlineAnalysis) : '';
  $('question-passage').innerHTML = passageWithEvidence(passage, evidence);
  const questionImage=$('question-image'),imageSource=safeImageSource(question.image);
  questionImage.hidden=!imageSource;questionImage.src=imageSource||'';
  const hasContext = Boolean(passage || imageSource);
  $('passage-copy').hidden = !hasContext;
  $('question-workspace').classList.toggle('is-with-passage', hasContext);
  $('mark-question').innerHTML = `<span class="mark-indicator" aria-hidden="true"></span>${marked ? 'Marked for review' : 'Mark for review'}`;
  $('mark-question').classList.toggle('is-marked', marked);
  $('mark-question').setAttribute('aria-pressed', String(marked));
  $('mock-mark-question').innerHTML = `<span class="mark-indicator" aria-hidden="true"></span>${marked ? 'Marked for Review' : 'Mark for Review'}`;
  $('mock-mark-question').classList.toggle('is-marked', marked);
  $('mock-mark-question').setAttribute('aria-pressed', String(marked));
  const answerOptions = question.answers.map((text, index) => {
    const isWrongChoice = index === retryWrongAnswer || (wrongAnswer && index === answer);
    const resultClass = isChecked && index === question.correct ? 'is-correct' : (isRetry || isChecked) && isWrongChoice ? 'is-incorrect' : '';
    const inlineNote = inlineAnalysis && index === answer ? `<aside class="inline-ai-note is-wrong"><span>Luminary · why this misses</span><p>${escapeHtml(inlineAnalysis.whyWrong)}</p></aside>` : inlineAnalysis && index === question.correct ? `<aside class="inline-ai-note is-correct"><span>Luminary · why this works</span><p>${escapeHtml(inlineAnalysis.whyCorrect)}</p><small>${escapeHtml(inlineAnalysis.takeaway)}</small></aside>` : '';
    return `<div class="answer-row ${eliminated.includes(index) ? 'is-eliminated' : ''}"><button class="answer-option ${selectedAnswer === index ? 'is-selected' : ''} ${resultClass}" data-answer="${index}" type="button" ${isChecked ? 'disabled' : ''}><span class="answer-letter">${'ABCD'[index]}</span><span>${escapeHtml(text)}</span></button><button class="eliminate-option ${eliminated.includes(index) ? 'is-active' : ''}" data-eliminate="${index}" type="button" title="Eliminate answer ${'ABCD'[index]}" aria-label="Eliminate answer ${'ABCD'[index]}" ${isChecked ? 'disabled' : ''}>x</button>${inlineNote}</div>`;
  }).join('');
  const confirmAnswer = !isMock && selectedAnswer !== undefined && !isChecked ? '<div class="answer-confirm-row"><button class="confirm-answer" data-check-answer type="button">Check answer</button></div>' : '';
  $('answer-list').innerHTML = answerOptions + confirmAnswer;
  $('answer-status').textContent = isChecked ? (answer === question.correct ? 'Correct.' : `Incorrect. The correct answer is ${'ABCD'[question.correct]}.`) : isRetry ? 'Incorrect. Try one more time.' : '';
  $('answer-status').className = `answer-status ${isChecked ? (answer === question.correct ? 'is-correct' : 'is-incorrect') : isRetry ? 'is-incorrect is-retry' : ''}`;
  if (wrongAnswer) requestMistakeAnalysis(question, answer);
  renderMistakeAnalysis(question, answer, isMock);
  const hasExplanation = Boolean(!isMock && isChecked && !wrongAnswer && question.explanation);
  $('explanation-toggle').classList.toggle('is-hidden', !hasExplanation);
  $('explanation-toggle').textContent = explanationOpen ? 'Hide explanation' : 'View explanation';
  $('explanation-panel').classList.toggle('is-hidden', !hasExplanation || !explanationOpen);
  $('explanation-copy').textContent = hasExplanation ? question.explanation : '';
  $('previous-question').disabled = currentQuestion === 0;
  $('next-question').disabled = false;
  $('next-question').textContent = currentQuestion === practiceQuestions.length - 1 ? 'Finish' : 'Next';
  renderQuestionNavigator();
}

function startPractice(set = 'math', questionIndex = 0, questions = null, mode = 'bank', planTaskId = '', mockMeta = null, returnRoute = '') {
  practiceReturnRoute = returnRoute || (currentRoute().includes('/practice/') ? (state.profile.exam === 'sat' ? '/sat/questions' : '/ielts-practice') : currentRoute());
  currentSet = set;
  practiceQuestions = (questions || []).map((question) => ({ ...question, difficulty: assignedQuestionDifficulty(question.difficulty, question.id) }));
  currentQuestion = Math.max(0, Math.min(questionIndex, practiceQuestions.length - 1));
  draftAnswers = {};
  checkedAnswers = {};
  answerAttempts = {};
  retryWrongAnswers = {};
  practiceXp = 0;
  practiceStreak = 0;
  practiceMode = mode;
  activePlanTaskId = planTaskId;
  activeMockMeta = mode === 'mock' ? mockMeta : null;
  questionOpenedAt = Date.now();
  explanationOpen = false;
  openPage('questions', true);
  history.pushState(null, '', `#/${state.profile.exam === 'sat' ? 'sat' : 'ielts'}/practice/${set}`);
  $('test-experience').classList.remove('is-hidden');
  $('test-experience').classList.toggle('is-mock-mode', practiceMode === 'mock');
  $('question-navigator').classList.add('is-hidden');
  startTimer();
  renderQuestion();
  saveActivePractice();
}

function leavePractice() {
  window.LuminaryDesmos?.close(true);
  $('test-experience').classList.add('is-hidden');
  $('question-navigator').classList.add('is-hidden');
  stopTimer();
  clearActivePractice();
  activePlanTaskId = '';
  activeMockMeta = null;
}

function exitPractice() {
  const destination = practiceReturnRoute;
  leavePractice();
  navigate(destination, true);
}

function answerQuestion(index) {
  const question = practiceQuestions[currentQuestion];
  if (checkedAnswers[question.id] !== undefined) return;
  draftAnswers[question.id] = index;
  if (practiceMode === 'mock') {
    state.progress.answers[question.id] = index;
    persist();
  }
  renderQuestion();
  saveActivePractice();
}

function checkAnswer() {
  const question = practiceQuestions[currentQuestion];
  const choice = draftAnswers[question.id];
  if (practiceMode === 'mock' || choice === undefined || checkedAnswers[question.id] !== undefined) return;
  const attempts = Number(answerAttempts[question.id]) || 0;
  if (choice !== question.correct && attempts === 0) {
    answerAttempts[question.id] = 1;
    retryWrongAnswers[question.id] = choice;
    delete draftAnswers[question.id];
    practiceStreak = 0;
    renderQuestion();
    persist();
    saveActivePractice();
    return;
  }
  answerAttempts[question.id] = attempts + 1;
  checkedAnswers[question.id] = choice;
  if (choice === question.correct) {
    practiceStreak += 1;
    practiceXp += 10 + Math.min(20, (practiceStreak - 1) * 2);
  } else {
    practiceStreak = 0;
  }
  state.progress.answers[question.id] = choice;
  const history = state.progress.questionHistory || (state.progress.questionHistory = []);
  const previous = history.findIndex((entry) => entry.id === question.id && entry.activePlanTaskId === activePlanTaskId);
  const record = { id: question.id, exam: state.profile.exam, set: question.set || currentSet, domain: question.domain || '', skill: question.skill || '', difficulty: question.difficulty || '', correct: choice === question.correct, responseSeconds: questionOpenedAt ? Math.max(1, Math.round((Date.now() - questionOpenedAt) / 1000)) : 0, answeredAt: Date.now(), activePlanTaskId };
  if (previous >= 0) history.splice(previous, 1, record);
  else history.push(record);
  if (history.length > 600) history.splice(0, history.length - 600);
  delete draftAnswers[question.id];
  renderQuestion();
  if (choice !== question.correct) {
    requestAnimationFrame(revealMistakeAnalysis);
  }
  renderHome();
  persist();
  saveActivePractice();
}

function toggleEliminated(index) {
  const question = practiceQuestions[currentQuestion];
  const eliminated = new Set(state.progress.eliminated[question.id] || []);
  eliminated.has(index) ? eliminated.delete(index) : eliminated.add(index);
  state.progress.eliminated[question.id] = [...eliminated];
  renderQuestion();
  persist();
  saveActivePractice();
}

function toggleMark() {
  const question = practiceQuestions[currentQuestion];
  state.progress.marked[question.id] = !state.progress.marked[question.id];
  renderQuestion();
  persist();
  saveActivePractice();
}

function completeMockResult() {
  if (practiceMode !== 'mock' || !practiceQuestions.length) return;
  const answers = practiceQuestions.map((question) => {
    const selected = draftAnswers[question.id];
    return {
      id: question.id,
      set: question.set || currentSet,
      domain: question.domain || '',
      skill: question.skill || '',
      difficulty: question.difficulty || '',
      selected: selected === undefined ? null : selected,
      correctIndex: question.correct,
      correct: selected === question.correct
    };
  });
  const correct = answers.filter((answer) => answer.correct).length;
  const total = answers.length;
  const accuracy = total ? Math.round(correct / total * 100) : 0;
  const estimatedScore = state.profile.exam === 'sat' ? Math.max(200, Math.min(800, 200 + Math.round((accuracy / 100) * 60) * 10)) : accuracy;
  const completedAt = Date.now();
  const result = {
    id: `mock-result-${completedAt}`,
    sourceId: activeMockMeta?.sourceId || '',
    title: activeMockMeta?.title || 'Practice mock',
    skill: activeMockMeta?.skill || currentSet,
    exam: state.profile.exam,
    correct,
    total,
    accuracy,
    estimatedScore,
    completedAt,
    analyzedAt: 0,
    analysis: null,
    answers
  };
  const results = state.progress.mockResults || (state.progress.mockResults = []);
  results.push(result);
  if (results.length > 30) results.splice(0, results.length - 30);
}

function moveQuestion(delta) {
  const next = currentQuestion + delta;
  if (next >= practiceQuestions.length) {
    const now = new Date();
    const yesterdayDate = new Date(now);
    yesterdayDate.setDate(now.getDate() - 1);
    const today = localDateKey(now);
    const yesterday = localDateKey(yesterdayDate);
    state.progress.sessions += 1;
    state.progress.streak = state.progress.lastSessionDate === today ? Math.max(1, state.progress.streak) : state.progress.lastSessionDate === yesterday ? state.progress.streak + 1 : 1;
    state.progress.lastSessionDate = today;
    if (practiceMode === 'plan') completePlanTask();
    if (practiceMode === 'mock') completeMockResult();
    persist();
    renderHome();
    renderStudyPlan();
    showToast(practiceMode === 'mock' ? 'Mock complete. Your responses were saved.' : practiceMode === 'plan' ? 'Plan task complete. Your next task is ready.' : 'Practice set complete. Progress saved.');
    exitPractice();
    return;
  }
  if (next < 0) return;
  currentQuestion = next;
  questionOpenedAt = Date.now();
  explanationOpen = false;
  renderQuestion();
  saveActivePractice();
}

function renderQuestionNavigator() {
  const navigator = $('question-navigator');
  let legend = navigator.querySelector('.navigator-legend');
  if (!legend) {
    legend = document.createElement('div');
    legend.className = 'navigator-legend';
    legend.setAttribute('aria-label', 'Difficulty colors');
    navigator.querySelector('.navigator-card header')?.insertAdjacentElement('afterend', legend);
  }
  legend.innerHTML = '<span class="difficulty-hard">Hard</span><span class="difficulty-medium">Medium</span><span class="difficulty-easy">Easy</span>';
  $('navigator-grid').innerHTML = practiceQuestions.map((question, index) => {
    const answered = practiceMode === 'mock' ? draftAnswers[question.id] !== undefined : checkedAnswers[question.id] !== undefined;
    const marked = Boolean(state.progress.marked[question.id]);
    const difficulty = String(question.difficulty || '').trim().toLowerCase();
    const difficultyClass = ['easy', 'medium', 'hard'].includes(difficulty) ? `difficulty-${difficulty}` : '';
    const classes = [difficultyClass, index === currentQuestion ? 'is-current' : '', answered ? 'is-answered' : '', marked ? 'is-marked' : ''].filter(Boolean).join(' ');
    const difficultyLabel = difficulty ? `, ${difficulty} difficulty` : '';
    return `<button class="navigator-question ${classes}" type="button" data-jump-question="${index}" aria-label="Question ${index + 1}${difficultyLabel}${marked ? ', marked for review' : ''}"><strong>${index + 1}</strong>${difficultyClass ? `<small>${escapeHtml(difficulty)}</small>` : ''}</button>`;
  }).join('');
}

function toggleQuestionNavigator() {
  $('question-navigator').classList.toggle('is-hidden');
}

function jumpToQuestion(index) {
  if (!Number.isInteger(index) || index < 0 || index >= practiceQuestions.length) return;
  currentQuestion = index;
  questionOpenedAt = Date.now();
  explanationOpen = false;
  $('question-navigator').classList.add('is-hidden');
  renderQuestion();
  saveActivePractice();
}

function satDomainPath(section, domain) { return `/sat/${section}/${window.SatCurriculum.slug(domain.title)}`; }
function satLessonPath(section, domain, topic) { return `${satDomainPath(section, domain)}/${window.SatCurriculum.slug(topic)}`; }
function satLessonDone(topic) { return Boolean(state.progress.satLessons[window.SatCurriculum.slug(topic)]); }
function satDoneCount(topics) { return topics.filter(satLessonDone).length; }

function renderSatBreadcrumbs(target, items) {
  $(target).innerHTML = items.map((item, index) => item.path
    ? `<button type="button" data-sat-route="${escapeHtml(item.path)}">${escapeHtml(item.label)}</button><span aria-hidden="true">/</span>`
    : `<span aria-current="page">${escapeHtml(item.label)}</span>`).join('');
}

function renderSatOverview() {
  renderSatBreadcrumbs('sat-overview-breadcrumbs', [{ label: 'Home', path: '/home' }, { label: 'SAT Overview' }]);
  $('sat-overview-grid').innerHTML = ['math', 'rw'].map((section) => {
    const groups = SAT_TOPIC_GROUPS[section];
    const title = window.SatCurriculum.sectionTitle(section);
    const topics = groups.flatMap((group) => group.topics);
    const done = satDoneCount(topics);
    const summary = section === 'math' ? 'Learn equations, data, geometry, and the tools to solve them.' : 'Read with evidence and write with clarity and control.';
    return `<article class="sat-section-card sat-identity-${section}"><div class="sat-section-card-head"><span class="sat-section-symbol" aria-hidden="true">${section === 'math' ? '∑' : '¶'}</span><span>SAT ${escapeHtml(title)}</span></div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(summary)}</p><ul>${groups.map((group) => `<li>${escapeHtml(group.title)}</li>`).join('')}</ul><footer><span>${done ? `${done} of ${topics.length} lessons complete` : `${topics.length} short lessons`}</span><button class="button button-primary" data-sat-route="/sat/${section}" type="button">Explore ${escapeHtml(title)}</button></footer></article>`;
  }).join('');
}

function renderSatSection() {
  const section = satRoute.section;
  const title = window.SatCurriculum.sectionTitle(section);
  const groups = SAT_TOPIC_GROUPS[section];
  const topics = groups.flatMap((group) => group.topics);
  const done = satDoneCount(topics);
  renderSatBreadcrumbs('sat-section-breadcrumbs', [{ label: 'Home', path: '/home' }, { label: 'SAT', path: '/sat' }, { label: title }]);
  $('sat-section-page').className = `page sat-page is-active sat-identity-${section}`;
  $('sat-section-kicker').textContent = `SAT / ${title}`;
  $('sat-section-title').textContent = title;
  $('sat-section-description').textContent = section === 'math' ? 'Start with a concept, work through a short example, then practise with SAT Math questions.' : 'Learn how passages and sentences work, then apply each skill to SAT Reading & Writing questions.';
  $('sat-section-summary').innerHTML = `<strong>${done ? `${done} of ${topics.length} lessons complete` : `${topics.length} short lessons across ${groups.length} topics`}</strong><span>${done ? 'Keep building from your last completed skill.' : 'New to a topic? Open it and start with the first lesson.'}</span><button class="button button-quiet" type="button" data-sat-qbank="${section}">Browse ${escapeHtml(title)} questions</button>`;
  $('sat-domain-list').innerHTML = groups.map((group, index) => {
    const groupDone = satDoneCount(group.topics);
    return `<article class="sat-domain-row"><div class="sat-domain-number">${String(index + 1).padStart(2, '0')}</div><div><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.description)}</p><small>${groupDone ? `${groupDone} of ${group.topics.length} lessons complete` : `${group.topics.length} short lessons`}</small></div><button class="button button-quiet" data-sat-route="${satDomainPath(section, group)}" type="button">Explore topic</button></article>`;
  }).join('');
}

function renderSatDomain() {
  const { section, domain } = satRoute;
  const sectionTitle = window.SatCurriculum.sectionTitle(section);
  const done = satDoneCount(domain.topics);
  const nextTopic = domain.topics.find((topic) => !satLessonDone(topic)) || domain.topics[0];
  renderSatBreadcrumbs('sat-domain-breadcrumbs', [{ label: 'Home', path: '/home' }, { label: 'SAT', path: '/sat' }, { label: sectionTitle, path: `/sat/${section}` }, { label: domain.title }]);
  $('sat-domain-page').className = `page sat-page is-active sat-identity-${section}`;
  $('sat-domain-kicker').textContent = `SAT / ${sectionTitle}`;
  $('sat-domain-title').textContent = domain.title;
  $('sat-domain-description').textContent = domain.description;
  $('sat-domain-progress').textContent = done ? `${done} of ${domain.topics.length} complete` : `${domain.topics.length} short lessons`;
  $('sat-domain-actions').innerHTML = `<div><strong>Learn ${escapeHtml(domain.title)}</strong><p>Start with the concept, follow a worked example, then check your understanding.</p><button class="button button-primary" data-sat-route="${satLessonPath(section, domain, nextTopic)}" type="button">${done ? 'Continue learning' : 'Start learning'}</button></div><div><strong>Practice ${escapeHtml(domain.title)}</strong><p>Already comfortable? Work through a focused set from the SAT Question Bank.</p><button class="button button-quiet" data-sat-practice="${section}" data-sat-domain="${escapeHtml(window.SatCurriculum.slug(domain.title))}" type="button">Practice questions</button></div>`;
  $('sat-skill-list').innerHTML = domain.topics.map((topic, index) => `<button class="sat-skill-row" data-sat-route="${satLessonPath(section, domain, topic)}" type="button"><span class="sat-skill-index">${String(index + 1).padStart(2, '0')}</span><span><strong>${escapeHtml(topic)}</strong><small>${satLessonDone(topic) ? 'Lesson complete' : 'Concept · example · quick check'}</small></span><b>${satLessonDone(topic) ? '✓' : 'Learn →'}</b></button>`).join('');
}

function renderSatLesson() {
  const { section, domain, lesson } = satRoute;
  const sectionTitle = window.SatCurriculum.sectionTitle(section);
  const [idea, example, why, check, answer] = lesson.content;
  const index = domain.topics.indexOf(lesson.title);
  renderSatBreadcrumbs('sat-lesson-breadcrumbs', [{ label: 'Home', path: '/home' }, { label: 'SAT', path: '/sat' }, { label: sectionTitle, path: `/sat/${section}` }, { label: domain.title, path: satDomainPath(section, domain) }, { label: lesson.title }]);
  $('sat-lesson-page').className = `page sat-page is-active sat-identity-${section}`;
  $('sat-lesson-kicker').textContent = `SAT ${sectionTitle} / ${domain.title}`;
  $('sat-lesson-title').textContent = lesson.title;
  $('sat-lesson-description').textContent = `Lesson ${index + 1} of ${domain.topics.length} · ${satLessonDone(lesson.title) ? 'Completed' : 'About 4 minutes'}`;
  $('sat-lesson-content').innerHTML = `<section><span class="sat-lesson-step">01 · The idea</span><h2>Understand the concept</h2><p>${escapeHtml(idea)}</p></section><section><span class="sat-lesson-step">02 · Worked example</span><h2>See it in action</h2><p>${escapeHtml(example)}</p></section><section><span class="sat-lesson-step">03 · On the SAT</span><h2>Why this matters</h2><p>${escapeHtml(why)}</p></section><section class="sat-quick-check"><span class="sat-lesson-step">04 · Quick check</span><h2>Try it yourself</h2><p>${escapeHtml(check)}</p><button class="button button-quiet" data-sat-reveal type="button">Show explanation</button><p class="sat-quick-answer" id="sat-quick-answer" hidden>${escapeHtml(answer)}</p></section>`;
  $('sat-lesson-aside').innerHTML = `<strong>${escapeHtml(domain.title)}</strong><span>${index + 1} of ${domain.topics.length} lessons</span><p>Ready for a real question? We’ll look for one matched to this skill, then use its parent topic if none is available.</p><button class="button button-quiet" data-sat-practice="${section}" data-sat-domain="${escapeHtml(window.SatCurriculum.slug(domain.title))}" data-sat-skill="${escapeHtml(window.SatCurriculum.slug(lesson.title))}" type="button">Try a related question</button><button class="button button-primary" data-sat-complete type="button">${satLessonDone(lesson.title) ? 'Continue' : 'Mark complete & continue'}</button><button class="sat-text-link" data-sat-route="${satDomainPath(section, domain)}" type="button">Back to ${escapeHtml(domain.title)}</button>`;
}

async function startSatTopicPractice(section, domainSlug, skillSlug = '') {
  const domain = window.SatCurriculum.group(section, domainSlug);
  if (!domain) return navigate(`/sat/${section}`);
  const skill = skillSlug ? domain.topics.find((topic) => window.SatCurriculum.slug(topic) === skillSlug) : '';
  if (skillSlug && !skill) return navigate(satDomainPath(section, domain));
  const returnRoute = skill ? satLessonPath(section, domain, skill) : satDomainPath(section, domain);
  showToast('Preparing a focused SAT question set…');
  try {
    let questions = skill ? await loadQuestionTopics('sat', [`${domain.title}::${skill}`]) : [];
    if (!questions.length) questions = await loadQuestionTopics('sat', [domain.title]);
    if (!questions.length) { showToast('No questions are available for this skill yet.'); return; }
    startPractice(section, 0, focusedQuestionSet(questions, skill ? 1 : 10), 'bank', '', null, returnRoute);
  } catch { showToast('Questions could not be loaded right now.'); }
}

const LEGACY_ROUTES = new Set(['home', 'settings', 'learn', 'vocab', 'vocab-study', 'vocab-review', 'problems', 'material', 'plan', 'ielts-practice', 'ielts-skill', 'podcasts', 'mocks', 'speaking-ai']);

function currentRoute() {
  try { return decodeURI(location.hash.slice(1) || '/home'); }
  catch { return '/home'; }
}

function navigate(path, replace = false) {
  const route = path.startsWith('/') ? path : `/${path}`;
  if (currentRoute() !== route || !location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', `#${route}`);
  applyRoute(route);
}

function applyRoute(path) {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'sat') {
    if (state.profile.exam !== 'sat') setExam('sat', false);
    if (parts[1] === 'practice') {
      if (parts.length !== 3 || !['math', 'rw'].includes(parts[2])) return navigate('/sat/questions', true);
      if (!restoreActivePractice()) return navigate('/sat/questions', true);
      return;
    }
    if (parts[1] === 'questions') {
      if (parts.length > 3 || (parts[2] && !['math', 'rw'].includes(parts[2]))) return navigate('/sat/questions', true);
      if (!$('test-experience').classList.contains('is-hidden')) leavePractice();
      currentSet = ['math', 'rw'].includes(parts[2]) ? parts[2] : 'math';
      questionBankView = parts[2] ? 'topics' : 'sections';
      selectedQuestionTopics = [];
      openPage('questions', true);
      return;
    }
    if (!parts[1]) { satRoute = { page: 'overview' }; openPage('sat-overview', true); renderSatOverview(); return; }
    if (!['math', 'rw'].includes(parts[1])) return navigate('/home', true);
    const section = parts[1];
    if (!parts[2]) { satRoute = { page: 'section', section }; openPage('sat-section', true); renderSatSection(); return; }
    const domain = window.SatCurriculum.group(section, parts[2]);
    if (!domain) return navigate(`/sat/${section}`, true);
    if (!parts[3]) { satRoute = { page: 'domain', section, domain }; openPage('sat-domain', true); renderSatDomain(); return; }
    const lesson = window.SatCurriculum.lesson(section, parts[2], parts[3]);
    if (!lesson) return navigate(`/sat/${section}/${parts[2]}`, true);
    if (parts.length > 4) return navigate(satLessonPath(section, domain, lesson.title), true);
    satRoute = { page: 'lesson', section, domain, lesson };
    openPage('sat-lesson', true);
    renderSatLesson();
    return;
  }
  if (parts[0] === 'ielts' && parts[1] === 'practice') {
    if (state.profile.exam !== 'ielts') setExam('ielts', false);
    if (!restoreActivePractice()) return navigate('/ielts-practice', true);
    return;
  }
  const page = parts.length === 1 && LEGACY_ROUTES.has(parts[0]) ? parts[0] : 'home';
  if (page === 'home' && path !== '/home') return navigate('/home', true);
  if (page.startsWith('ielts-') || ['mocks', 'speaking-ai', 'podcasts'].includes(page)) {
    if (state.profile.exam !== 'ielts') setExam('ielts', false);
  }
  if (page === 'mocks' && state.profile.exam !== 'ielts') return navigate('/ielts-practice', true);
  openPage(page, true);
}

function openPage(page, fromRoute = false) {
  if (page === 'mocks' && state.profile.exam !== 'ielts') page = 'questions';
  if (!fromRoute) {
    const route = page === 'questions' && state.profile.exam === 'sat' ? (questionBankView === 'topics' ? `/sat/questions/${currentSet}` : '/sat/questions') : `/${page}`;
    if (currentRoute() !== route) history.pushState(null, '', `#${route}`);
  }
  if (page !== 'speaking-ai') endVoiceSession();
  if (page === 'home') renderHomeQuote(true);
  currentPage = page;
  document.body.classList.toggle('is-voice-lab-open', page === 'speaking-ai');
  document.querySelectorAll('.page').forEach((section) => section.classList.toggle('is-active', section.id === `${page}-page`));
  const isIeltsSkillChild = state.profile.exam === 'ielts' && ['ielts-skill', 'mocks', 'vocab', 'vocab-study', 'vocab-review', 'podcasts', 'speaking-ai'].includes(page);
  document.querySelectorAll('.nav-link').forEach((link) => {
    const directMatch = link.dataset.page === page && (!link.dataset.skill || link.dataset.skill === currentSkill);
    const skillMatch = isIeltsSkillChild && link.dataset.page === 'ielts-skill' && link.dataset.skill === currentSkill;
    const satMatch = state.profile.exam === 'sat' && Boolean(link.dataset.satRoute) && (page === 'sat-overview' ? link.dataset.satRoute === '/sat' : ['sat-section', 'sat-domain', 'sat-lesson'].includes(page) && link.dataset.satRoute === `/sat/${satRoute?.section}`);
    link.classList.toggle('is-active', directMatch || skillMatch || satMatch);
  });
  if (page !== 'questions') leavePractice();
  if (page === 'questions') renderQuestionBank();
  if (page === 'settings') renderSettings();
  if (page === 'plan') renderStudyPlan();
  if (page === 'ielts-practice') renderIeltsPractice();
  if (page === 'ielts-skill') renderIeltsSkillHub();
  if (page === 'podcasts') renderPodcasts();
  if (page === 'speaking-ai') {
    renderVoiceStage();
    renderVoiceTranscript();
    renderVoiceState();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function formatVoiceTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds || 0));
  return `${String(Math.floor(safeSeconds / 60)).padStart(2, '0')}:${String(safeSeconds % 60).padStart(2, '0')}`;
}

function renderVoiceStage() {
  $('voice-briefing').hidden = voiceLab.stage !== 'briefing';
  $('voice-live-view').hidden = voiceLab.stage !== 'live';
  $('voice-complete').hidden = voiceLab.stage !== 'complete';
  const question = voiceLab.questions[voiceLab.questionIndex] || voiceLab.questions[0];
  $('voice-part-label').textContent = voiceLab.stage === 'live' ? `Part ${question.part}` : voiceLab.stage === 'complete' ? 'Complete' : 'IELTS Speaking';
  $('voice-session-time').hidden = !(voiceLab.stage === 'live' && (voiceLab.preparing || voiceLab.listening));
  if (voiceLab.stage === 'live') {
    const questionsInPart = voiceLab.questions.filter((item) => item.part === question.part);
    const partPosition = questionsInPart.findIndex((item) => item.id === question.id) + 1;
    $('voice-question-progress').textContent = voiceLab.answeringFollowUp
      ? 'Part 2 · Follow-up question'
      : `Part ${question.part} · Question ${partPosition} of ${questionsInPart.length}`;
  }
  if ($('voice-begin')) {
    const voiceSupported = Boolean(voiceLab.recognition && navigator.mediaDevices?.getUserMedia && window.MediaRecorder && window.speechSynthesis);
    $('voice-begin').disabled = !voiceSupported;
    $('voice-begin').textContent = voiceSupported ? 'Begin speaking mock' : 'Voice practice unavailable';
  }
}

function renderVoiceTranscript() {
  const draft = `${voiceLab.finalText} ${voiceLab.interimText}`.replace(/\s+/g, ' ').trim();
  const latestModel = [...voiceLab.messages].reverse().find((message) => message.role === 'model');
  const latestUser = [...voiceLab.messages].reverse().find((message) => message.role === 'user');
  const question = voiceLab.questions[voiceLab.questionIndex] || voiceLab.questions[0];
  $('voice-caption-speaker').textContent = `Mr. Monday · Part ${question.part}`;
  $('voice-caption').textContent = latestModel?.text || question.text;
  const studentText = draft || (voiceLab.pending ? latestUser?.text : '');
  const transcriptField = $('voice-user-caption');
  transcriptField.readOnly = !voiceLab.listening;
  transcriptField.placeholder = voiceLab.listening ? 'Listening for your answer…' : 'Your words will appear here.';
  if (!voiceLab.transcriptEdited) transcriptField.value = studentText || '';
}

function renderVoiceState() {
  const mascot = $('voice-mascot');
  if (mascot) mascot.dataset.state = voiceLab.speaking ? 'speaking' : 'listening';
  $('speaking-ai-page').classList.toggle('is-listening', voiceLab.listening);
  $('speaking-ai-page').classList.toggle('is-speaking', voiceLab.speaking);
  if (!voiceLab.recognition) {
    $('voice-status').textContent = 'Use Chrome or Edge';
    $('voice-hint').textContent = 'Live speech recognition is not available in this browser.';
    renderVoiceStage();
    return;
  }
  $('voice-status').textContent = voiceLab.preparing
    ? `Preparation · ${voiceLab.preparationRemaining}s`
    : voiceLab.listening
    ? 'Listening…'
    : voiceLab.speaking
      ? 'Mr. Monday is speaking…'
      : voiceLab.pending
        ? 'Mr. Monday is preparing…'
        : 'Getting ready…';
  $('voice-hint').textContent = voiceLab.preparing
    ? 'Use this minute to plan your Part 2 answer.'
    : voiceLab.listening
    ? 'Speak naturally. Short pauses are fine; press Done answering when you finish.'
    : voiceLab.speaking
      ? 'Mr. Monday has the floor. Your microphone opens as soon as he finishes.'
      : voiceLab.pending
        ? 'Mr. Monday is preparing the next question.'
        : 'The microphone will reopen automatically.';
  $('voice-prep-skip').hidden = !voiceLab.preparing;
  $('voice-answer-done').hidden = !voiceLab.listening;
  $('voice-prep-notes-wrap').hidden = !(voiceLab.stage === 'live' && voiceLab.questions[voiceLab.questionIndex]?.part === 2 && (voiceLab.preparing || voiceLab.listening));
  const secondsLeft = voiceLab.preparing ? voiceLab.preparationRemaining : voiceLab.listening ? voiceLab.answerRemaining : 0;
  const showTime = voiceLab.preparing || voiceLab.listening;
  $('voice-session-time').hidden = !showTime;
  $('voice-time-left').hidden = !showTime;
  if (showTime) {
    const label = `${voiceLab.preparing ? 'Prepare' : 'Answer'} ${formatVoiceTime(secondsLeft)}`;
    $('voice-session-time').textContent = label;
    $('voice-time-left').textContent = label;
  }
  renderVoiceStage();
}

function setVoiceListening(listening) {
  voiceLab.listening = listening;
  renderVoiceState();
}

function lockVoiceInputForExaminer() {
  voiceLab.examinerTurn = true;
  clearTimeout(voiceLab.restartTimer);
  clearTimeout(voiceLab.silenceTimer);
  voiceLab.restartTimer = null;
  voiceLab.silenceTimer = null;
  if (voiceLab.listening) {
    voiceLab.listening = false;
    try { voiceLab.recognition?.abort(); } catch {}
  }
  renderVoiceState();
}

const EXAMINER_SPEECH_RATE = 1.18;
const EXAMINER_AUDIO_TIMEOUT_MS = 1500;

function speakBrowserVoice(text) {
  if (!('speechSynthesis' in window) || !text) return Promise.resolve();
  window.speechSynthesis.cancel();
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    const englishVoices = window.speechSynthesis.getVoices().filter((voice) => /^en[-_]/i.test(voice.lang));
    const localVoices = englishVoices.filter((voice) => voice.localService);
    const voices = localVoices.length ? localVoices : englishVoices;
    const preferredVoiceNames = [
      /Microsoft David Online/i,
      /Microsoft Guy Online/i,
      /Google UK English Male/i,
      /Microsoft Mark/i,
      /Microsoft David/i,
      /Daniel/i
    ];
    const selectedVoice = preferredVoiceNames
      .map((pattern) => voices.find((voice) => pattern.test(voice.name) && /^en[-_]/i.test(voice.lang)))
      .find(Boolean) || voices.find((voice) => /^en[-_]/i.test(voice.lang) && /male|david|guy|mark|daniel/i.test(voice.name)) || voices.find((voice) => /^en[-_]/i.test(voice.lang)) || null;
    if (selectedVoice) utterance.voice = selectedVoice;
    voiceLab.utterance = utterance;
    voiceLab.speaking = true;
    renderVoiceState();
    utterance.lang = 'en-US';
    utterance.rate = EXAMINER_SPEECH_RATE;
    utterance.pitch = 0.78;
    const finish = () => {
      if (voiceLab.utterance === utterance) {
        voiceLab.utterance = null;
        voiceLab.speaking = false;
        renderVoiceState();
      }
      resolve();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  });
}

async function speakVoiceReply(text) {
  if (!text) return;
  lockVoiceInputForExaminer();
  try {
    try {
      if (voiceLab.aiVoiceUnavailable) throw new Error('Use browser voice');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), EXAMINER_AUDIO_TIMEOUT_MS);
      let audioBlob;
      try {
        const response = await fetch(`${LUMINARY_AI_SERVICE_URL}/speaking/tts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }), signal: controller.signal });
        if (!response.ok) throw new Error('AI voice unavailable');
        audioBlob = await response.blob();
      } finally { clearTimeout(timeout); }
      if (!voiceLab.active) return;
      const audioUrl = URL.createObjectURL(audioBlob);
      let audio;
      try {
        await new Promise((resolve, reject) => {
          audio = new Audio(audioUrl);
          audio.playbackRate = EXAMINER_SPEECH_RATE;
          voiceLab.utterance = audio;
          voiceLab.speaking = true;
          renderVoiceState();
          audio.onended = resolve;
          audio.onpause = resolve;
          audio.onerror = reject;
          audio.play().catch(reject);
        });
      } finally {
        URL.revokeObjectURL(audioUrl);
        if (voiceLab.utterance === audio) {
          voiceLab.utterance = null;
          voiceLab.speaking = false;
          renderVoiceState();
        }
      }
    } catch {
      voiceLab.aiVoiceUnavailable = true;
      if (voiceLab.active) await speakBrowserVoice(text);
    }
  } finally {
    voiceLab.examinerTurn = false;
  }
}

function clearVoiceAnswerTiming() {
  clearTimeout(voiceLab.answerLimitTimer);
  clearInterval(voiceLab.answerTicker);
  voiceLab.answerLimitTimer = null;
  voiceLab.answerTicker = null;
  voiceLab.answerRemaining = 0;
  voiceLab.answerStartedAt = 0;
  voiceLab.answerLimitReached = false;
  voiceLab.answerInterrupted = false;
  voiceLab.transcriptEdited = false;
}

function startAnswerRecording() {
  if (!voiceLab.mediaStream || voiceLab.mediaRecorder?.state === 'recording') return;
  const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];
  const mimeType = preferredTypes.find((type) => MediaRecorder.isTypeSupported(type)) || '';
  try {
    const recorder = mimeType ? new MediaRecorder(voiceLab.mediaStream, { mimeType }) : new MediaRecorder(voiceLab.mediaStream);
    voiceLab.audioChunks = [];
    voiceLab.mediaRecorder = recorder;
    voiceLab.recordingPromise = new Promise((resolve) => { voiceLab.resolveRecording = resolve; });
    recorder.ondataavailable = (event) => {
      if (event.data?.size) voiceLab.audioChunks.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(voiceLab.audioChunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
      voiceLab.resolveRecording?.(blob.size ? blob : null);
      voiceLab.resolveRecording = null;
    };
    recorder.onerror = () => {
      voiceLab.resolveRecording?.(null);
      voiceLab.resolveRecording = null;
    };
    recorder.start(1000);
  } catch {
    voiceLab.mediaRecorder = null;
    voiceLab.recordingPromise = Promise.resolve(null);
  }
}

async function stopAnswerRecording() {
  const recorder = voiceLab.mediaRecorder;
  const recording = voiceLab.recordingPromise || Promise.resolve(null);
  if (recorder?.state === 'recording') {
    try { recorder.stop(); } catch {}
  }
  const blob = await recording;
  voiceLab.mediaRecorder = null;
  voiceLab.recordingPromise = null;
  voiceLab.audioChunks = [];
  return blob;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
    reader.onerror = () => reject(new Error('The recording could not be prepared.'));
    reader.readAsDataURL(blob);
  });
}

async function sendVoiceTurn(text, allowEmpty = false, audioBlob = null) {
  const message = String(text || '').replace(/\s+/g, ' ').trim();
  if (!message && !allowEmpty) { showToast('I did not hear any words. Please try again.'); return; }
  const answeredQuestion = voiceLab.questions[voiceLab.questionIndex];
  const answerWasFollowUp = voiceLab.answeringFollowUp;
  const responseSeconds = voiceLab.answerStartedAt ? Math.max(0, (Date.now() - voiceLab.answerStartedAt) / 1000) : 0;
  const interrupted = voiceLab.answerInterrupted;
  const askedText = answerWasFollowUp ? answeredQuestion.followUp : answeredQuestion.text;
  voiceLab.answers.push({
    part: answeredQuestion.part,
    assessed: answeredQuestion.assessed !== false,
    question: askedText,
    transcript: message,
    responseSeconds: Math.round(responseSeconds),
    interrupted,
    audioBlob
  });
  if (message) voiceLab.messages.push({ role: 'user', text: message });
  clearVoiceAnswerTiming();
  voiceLab.pending = true;
  setVoiceListening(false);
  renderVoiceTranscript();

  const needsPart2FollowUp = answeredQuestion.part === 2 && !answerWasFollowUp && answeredQuestion.followUp;
  const nextIndex = needsPart2FollowUp ? voiceLab.questionIndex : voiceLab.questionIndex + 1;
  const nextQuestion = voiceLab.questions[nextIndex];
  const sessionComplete = !nextQuestion;
  let resumeListening = false;
  try {
    const reply = needsPart2FollowUp
      ? answeredQuestion.followUp
      : sessionComplete
      ? 'Thank you. That is the end of your speaking mock.'
      : nextQuestion.text;
    if (!voiceLab.active || currentPage !== 'speaking-ai') return;
    voiceLab.answeringFollowUp = Boolean(needsPart2FollowUp);
    if (nextQuestion && !needsPart2FollowUp) voiceLab.questionIndex = nextIndex;
    voiceLab.messages.push({ role: 'model', text: reply });
    voiceLab.pending = false;
    renderVoiceTranscript();
    await speakVoiceReply(sessionComplete || needsPart2FollowUp ? reply : `Next question. ${reply}`);
    if (!voiceLab.active || currentPage !== 'speaking-ai') return;
    if (sessionComplete) {
      finishSpeakingMock();
      return;
    }
    if (!needsPart2FollowUp && nextQuestion.preparationSeconds) {
      startSpeakingPreparation(nextQuestion.preparationSeconds);
      return;
    }
    resumeListening = true;
  } finally {
    voiceLab.pending = false;
    setVoiceListening(false);
    renderVoiceTranscript();
    if (resumeListening && voiceLab.active && currentPage === 'speaking-ai') {
      voiceLab.restartTimer = setTimeout(startVoiceLab, 90);
    }
  }
}

async function askFirstSpeakingQuestion() {
  const question = voiceLab.questions[0];
  voiceLab.messages.push({ role: 'model', text: question.text });
  renderVoiceTranscript();
  await speakVoiceReply(question.text);
  if (voiceLab.active && currentPage === 'speaking-ai') voiceLab.restartTimer = setTimeout(startVoiceLab, 90);
}

async function finishSpeakingPreparation() {
  if (!voiceLab.preparing) return;
  clearTimeout(voiceLab.preparationTimer);
  clearInterval(voiceLab.preparationTicker);
  voiceLab.preparationTimer = null;
  voiceLab.preparationTicker = null;
  voiceLab.preparing = false;
  renderVoiceState();
  const question = voiceLab.questions[voiceLab.questionIndex];
  if (voiceLab.active && currentPage === 'speaking-ai' && question?.startPrompt) {
    voiceLab.messages.push({ role: 'model', text: question.startPrompt });
    renderVoiceTranscript();
    await speakVoiceReply(question.startPrompt);
  }
  if (voiceLab.active && currentPage === 'speaking-ai') startVoiceLab();
}

function startSpeakingPreparation(seconds) {
  voiceLab.preparing = true;
  voiceLab.preparationRemaining = seconds;
  const preparationEndsAt = Date.now() + seconds * 1000;
  const update = () => {
    voiceLab.preparationRemaining = Math.max(0, Math.ceil((preparationEndsAt - Date.now()) / 1000));
    renderVoiceState();
  };
  update();
  voiceLab.preparationTicker = setInterval(update, 250);
  voiceLab.preparationTimer = setTimeout(finishSpeakingPreparation, seconds * 1000);
}

function finishVoiceAnswer() {
  if (!voiceLab.listening || !voiceLab.recognition) return;
  voiceLab.finalizeAnswer = true;
  try { voiceLab.recognition.stop(); } catch {}
}

function initVoiceLab() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    renderVoiceState();
    return;
  }
  voiceLab.recognition = new Recognition();
  voiceLab.recognition.continuous = true;
  voiceLab.recognition.interimResults = true;
  voiceLab.recognition.maxAlternatives = 3;
  voiceLab.recognition.lang = 'en-US';
  voiceLab.recognition.onresult = (event) => {
    if (!voiceLab.listening || voiceLab.examinerTurn) return;
    let interim = '';
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const alternatives = Array.from(event.results[index]);
      const bestAlternative = alternatives.sort((a, b) => (b.confidence || 0) - (a.confidence || 0))[0] || event.results[index][0];
      const text = bestAlternative.transcript.trim();
      if (event.results[index].isFinal) voiceLab.finalText = `${voiceLab.finalText} ${text}`.trim();
      else interim = `${interim} ${text}`.trim();
    }
    voiceLab.interimText = interim;
    renderVoiceTranscript();
    clearTimeout(voiceLab.silenceTimer);
    const question = voiceLab.questions[voiceLab.questionIndex];
    const longAnswer = question?.part === 2 && !voiceLab.answeringFollowUp;
    const silenceMilliseconds = longAnswer ? 12000 : 3500;
    voiceLab.silenceTimer = setTimeout(() => {
      if (voiceLab.listening) {
        voiceLab.finalizeAnswer = true;
        try { voiceLab.recognition.stop(); } catch {}
      }
    }, silenceMilliseconds);
  };
  voiceLab.recognition.onerror = (event) => {
    if (event.error === 'no-speech' || event.error === 'aborted') return;
    if (event.error === 'not-allowed') showToast('Allow microphone access to talk with Luminary.');
    else showToast('Voice recognition stopped. Please try again.');
    endVoiceSession();
  };
  voiceLab.recognition.onend = async () => {
    clearTimeout(voiceLab.silenceTimer);
    voiceLab.silenceTimer = null;
    if (!voiceLab.listening || voiceLab.examinerTurn) return;
    const message = (voiceLab.transcriptEdited ? $('voice-user-caption').value : `${voiceLab.finalText} ${voiceLab.interimText}`).replace(/\s+/g, ' ').trim();
    setVoiceListening(false);
    renderVoiceTranscript();
    if (!voiceLab.active || currentPage !== 'speaking-ai') return;
    if (!voiceLab.finalizeAnswer && !voiceLab.answerLimitReached) {
      voiceLab.finalText = message;
      voiceLab.interimText = '';
      voiceLab.restartTimer = setTimeout(startVoiceLab, 120);
      return;
    }
    const audioBlob = await stopAnswerRecording();
    voiceLab.finalizeAnswer = false;
    voiceLab.finalText = '';
    voiceLab.interimText = '';
    if (message) sendVoiceTurn(message, false, audioBlob);
    else if (audioBlob?.size) sendVoiceTurn('', true, audioBlob);
    else voiceLab.restartTimer = setTimeout(startVoiceLab, 90);
  };
  renderVoiceState();
}

function startVoiceLab() {
  if (!voiceLab.recognition || !voiceLab.active || voiceLab.preparing || voiceLab.listening || voiceLab.pending || voiceLab.speaking || voiceLab.examinerTurn || currentPage !== 'speaking-ai') return;
  clearTimeout(voiceLab.restartTimer);
  voiceLab.restartTimer = null;
  voiceLab.interimText = '';
  try {
    voiceLab.recognition.start();
    setVoiceListening(true);
    if (!voiceLab.answerStartedAt) voiceLab.answerStartedAt = Date.now();
    startAnswerRecording();
    const question = voiceLab.questions[voiceLab.questionIndex];
    const answerLimitSeconds = voiceLab.answeringFollowUp ? question?.followUpAnswerLimitSeconds : question?.answerLimitSeconds;
    if (answerLimitSeconds && !voiceLab.answerLimitTimer) {
      const answerEndsAt = Date.now() + answerLimitSeconds * 1000;
      const updateAnswerTime = () => {
        voiceLab.answerRemaining = Math.max(0, Math.ceil((answerEndsAt - Date.now()) / 1000));
        renderVoiceState();
      };
      updateAnswerTime();
      voiceLab.answerTicker = setInterval(updateAnswerTime, 250);
      voiceLab.answerLimitTimer = setTimeout(() => {
        voiceLab.answerLimitReached = true;
        voiceLab.answerInterrupted = true;
        voiceLab.finalizeAnswer = true;
        if (voiceLab.listening) { try { voiceLab.recognition.stop(); } catch {} }
      }, answerLimitSeconds * 1000);
    }
  } catch {
    voiceLab.active = false;
    renderVoiceState();
    showToast('The microphone could not start.');
  }
}

async function beginSpeakingMock() {
  if (!voiceLab.recognition || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder || !window.speechSynthesis) {
    showToast('Use Chrome or Edge with microphone and speech support to start.');
    return;
  }
  endVoiceSession();
  try {
    voiceLab.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch {
    showToast('Allow microphone access to start the speaking mock.');
    return;
  }
  resetVoiceAssessment();
  voiceLab.stage = 'live';
  voiceLab.active = true;
  const test = createIeltsSpeakingTest();
  voiceLab.testId = test.id;
  voiceLab.questions = test.questions;
  voiceLab.questionIndex = 0;
  voiceLab.answers = [];
  voiceLab.messages = [];
  voiceLab.transcriptEdited = false;
  voiceLab.aiVoiceUnavailable = false;
  $('voice-prep-notes').value = '';
  voiceLab.answeringFollowUp = false;
  voiceLab.finalizeAnswer = false;
  voiceLab.examinerTurn = false;
  clearVoiceAnswerTiming();
  renderVoiceStage();
  renderVoiceState();
  askFirstSpeakingQuestion();
}

function renderAssessmentList(elementId, items) {
  const list = $(elementId);
  const safeItems = Array.isArray(items) && items.length ? items : ['No reliable evidence available.'];
  list.replaceChildren(...safeItems.map((item) => {
    const entry = document.createElement('li');
    entry.textContent = item;
    return entry;
  }));
}

function resetVoiceAssessment() {
  voiceLab.assessmentRequestId += 1;
  $('voice-assessment-state').hidden = false;
  $('voice-assessment-state').textContent = 'Luminary is assessing the complete interview.';
  $('voice-score-summary').hidden = true;
  $('voice-criteria-grid').hidden = true;
  $('voice-assessment-notes').hidden = true;
}

function renderVoiceAssessment(assessment) {
  $('voice-assessment-state').hidden = true;
  $('voice-score-summary').hidden = false;
  $('voice-criteria-grid').hidden = false;
  $('voice-assessment-notes').hidden = false;
  $('voice-overall-band').textContent = Number(assessment.overall).toFixed(1);
  $('voice-assessment-summary').textContent = assessment.summary || 'Practice estimate based on the complete recorded performance.';
  const criteria = [
    ['fluency', 'voice-fluency-band', 'voice-fluency-feedback'],
    ['vocabulary', 'voice-vocabulary-band', 'voice-vocabulary-feedback'],
    ['grammar', 'voice-grammar-band', 'voice-grammar-feedback'],
    ['pronunciation', 'voice-pronunciation-band', 'voice-pronunciation-feedback']
  ];
  criteria.forEach(([key, bandId, feedbackId]) => {
    $(bandId).textContent = Number(assessment[key]).toFixed(1);
    $(feedbackId).textContent = assessment.feedback?.[key] || 'No criterion explanation was returned.';
  });
  renderAssessmentList('voice-strengths', assessment.strengths || []);
  renderAssessmentList('voice-priorities', assessment.priorities || []);
}

async function requestSpeakingAssessment(answers) {
  const assessedAnswers = answers.filter((answer) => answer.assessed && answer.audioBlob?.size);
  if (assessedAnswers.length < 3) throw new Error('There was not enough recorded speech to produce a responsible band estimate.');
  const payloadAnswers = [];
  for (const answer of assessedAnswers) {
    payloadAnswers.push({
      part: answer.part,
      question: answer.question,
      transcript: answer.transcript,
      durationSeconds: answer.responseSeconds,
      interrupted: answer.interrupted,
      mimeType: (answer.audioBlob.type || 'audio/webm').split(';')[0],
      audioBase64: await blobToBase64(answer.audioBlob)
    });
  }
  const response = await fetch(`${LUMINARY_AI_SERVICE_URL}/speaking/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers: payloadAnswers })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.assessment) throw new Error(result.error || 'Luminary could not assess this interview.');
  return result.assessment;
}

function saveSpeakingCompletion(answerCount) {
  const completedAt = Date.now();
  const record = {
    id: `speaking-result-${completedAt}`,
    sourceId: voiceLab.testId || '',
    title: 'IELTS Speaking practice',
    skill: 'Speaking',
    exam: 'ielts',
    correct: 0,
    total: 0,
    accuracy: 0,
    estimatedScore: 0,
    completedAt,
    analyzedAt: 0,
    analysis: null,
    answers: [{ id: 'speaking', questions: answerCount, band: null }]
  };
  const results = state.progress.mockResults || (state.progress.mockResults = []);
  results.push(record);
  if (results.length > 30) results.splice(0, results.length - 30);
  const now = new Date(), yesterdayDate = new Date(now);
  yesterdayDate.setDate(now.getDate() - 1);
  const today = localDateKey(now), yesterday = localDateKey(yesterdayDate);
  state.progress.sessions += 1;
  state.progress.streak = state.progress.lastSessionDate === today ? Math.max(1, state.progress.streak) : state.progress.lastSessionDate === yesterday ? state.progress.streak + 1 : 1;
  state.progress.lastSessionDate = today;
  persist();
  renderHome();
  renderIeltsPractice();
  return record;
}

async function finishSpeakingMock() {
  const answerCount = voiceLab.answers.length;
  const completedAnswers = voiceLab.answers.slice();
  endVoiceSession();
  voiceLab.stage = 'complete';
  const record = saveSpeakingCompletion(answerCount);
  $('voice-complete-copy').textContent = `You answered ${answerCount} questions across all three parts. Session saved on this device.`;
  renderVoiceStage();
  const requestId = ++voiceLab.assessmentRequestId;
  try {
    const assessment = await requestSpeakingAssessment(completedAnswers);
    if (requestId === voiceLab.assessmentRequestId && voiceLab.stage === 'complete') {
      renderVoiceAssessment(assessment);
      record.answers[0].band = Number(assessment.overall);
      record.analyzedAt = Date.now();
      record.analysis = {
        summary: assessment.summary || '',
        criteria: Object.fromEntries(['fluency', 'vocabulary', 'grammar', 'pronunciation'].map((key) => [key, { band: Number(assessment[key]), feedback: assessment.feedback?.[key] || '' }])),
        strengths: assessment.strengths || [],
        priorities: assessment.priorities || []
      };
      persist();
      renderHome();
    }
  } catch (error) {
    if (requestId !== voiceLab.assessmentRequestId || voiceLab.stage !== 'complete') return;
    $('voice-assessment-state').hidden = false;
    $('voice-assessment-state').textContent = error?.message || 'Luminary could not assess this interview.';
  }
}

function resetSpeakingMock() {
  endVoiceSession();
  voiceLab.stage = 'briefing';
  voiceLab.questionIndex = 0;
  voiceLab.answers = [];
  voiceLab.messages = [];
  voiceLab.transcriptEdited = false;
  $('voice-prep-notes').value = '';
  voiceLab.answeringFollowUp = false;
  voiceLab.finalizeAnswer = false;
  resetVoiceAssessment();
  clearVoiceAnswerTiming();
  $('voice-exit-dialog').hidden = true;
  renderVoiceStage();
  renderVoiceTranscript();
  renderVoiceState();
}

function requestVoiceExit() {
  if (voiceLab.stage === 'live' && (voiceLab.active || voiceLab.pending || voiceLab.speaking || voiceLab.listening || voiceLab.preparing)) {
    $('voice-exit-dialog').hidden = false;
    return;
  }
  leaveSpeakingExperience();
}

function leaveSpeakingExperience() {
  $('voice-exit-dialog').hidden = true;
  endVoiceSession();
  voiceLab.stage = 'briefing';
  currentSkill = 'Speaking';
  openPage('ielts-skill');
  renderIeltsSkillHub();
}

function endVoiceSession() {
  clearTimeout(voiceLab.restartTimer);
  clearTimeout(voiceLab.silenceTimer);
  clearTimeout(voiceLab.preparationTimer);
  clearInterval(voiceLab.preparationTicker);
  clearTimeout(voiceLab.answerLimitTimer);
  clearInterval(voiceLab.answerTicker);
  voiceLab.restartTimer = null;
  voiceLab.silenceTimer = null;
  voiceLab.preparationTimer = null;
  voiceLab.preparationTicker = null;
  voiceLab.answerLimitTimer = null;
  voiceLab.answerTicker = null;
  voiceLab.answerRemaining = 0;
  voiceLab.answerStartedAt = 0;
  voiceLab.answerLimitReached = false;
  voiceLab.answerInterrupted = false;
  voiceLab.answeringFollowUp = false;
  voiceLab.finalizeAnswer = false;
  voiceLab.examinerTurn = false;
  voiceLab.active = false;
  voiceLab.preparing = false;
  voiceLab.finalText = '';
  voiceLab.interimText = '';
  voiceLab.transcriptEdited = false;
  if (voiceLab.listening && voiceLab.recognition) {
    voiceLab.listening = false;
    try { voiceLab.recognition.abort(); } catch {}
  }
  voiceLab.pending = false;
  if (voiceLab.utterance instanceof HTMLAudioElement) {
    voiceLab.utterance.pause();
    voiceLab.utterance.src = '';
  }
  voiceLab.speaking = false;
  voiceLab.utterance = null;
  if (voiceLab.mediaRecorder?.state === 'recording') {
    try { voiceLab.mediaRecorder.stop(); } catch {}
  }
  voiceLab.mediaRecorder = null;
  voiceLab.recordingPromise = null;
  voiceLab.resolveRecording = null;
  voiceLab.audioChunks = [];
  if (voiceLab.mediaStream) voiceLab.mediaStream.getTracks().forEach((track) => track.stop());
  voiceLab.mediaStream = null;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  renderVoiceState();
  renderVoiceTranscript();
}

function renderHomeControls() {
  const isSat = state.profile.exam === 'sat';
  const goal = activeGoal();
  const scores = isSat ? Array.from({ length: 121 }, (_, index) => String(400 + index * 10)) : Array.from({ length: 19 }, (_, index) => (index / 2).toFixed(1));
  $('home-score').innerHTML = `<option value="">Choose a target score</option>${scores.map((score) => `<option value="${score}">${score}</option>`).join('')}`;
  $('home-score').value = scores.includes(goal.target) ? goal.target : '';
  $('score-help').textContent = isSat ? 'SAT scores are available from 400 to 1600 in 10-point steps.' : 'IELTS overall bands are available from 0.0 to 9.0 in 0.5-band steps.';
  $('home-sat-date').innerHTML = `<option value="">Choose an SAT test date</option>${SAT_DATES.map((date) => `<option value="${date}">${dateText(date)}</option>`).join('')}`;
  $('home-sat-date').value = SAT_DATES.includes(goal.date) ? goal.date : '';
  $('home-sat-date').hidden = !isSat;
  $('home-date').hidden = isSat;
  $('home-date').value = !isSat ? goal.date : '';
  $('date-help').textContent = isSat ? 'Official and anticipated SAT dates through June 2028.' : 'Choose any IELTS date through December 2028.';
}

function renderSettings() {
  if (!$('settings-form')) return;
  const isSat = state.profile.exam === 'sat';
  const preferences = state.profile.planPreferences || DEFAULT_STATE.profile.planPreferences;
  $('settings-name').value = state.profile.name || '';
  $('settings-exam').value = state.profile.exam;
  const currentScores = isSat ? satGoalOptions() : Array.from({ length: 19 }, (_, index) => (index / 2).toFixed(1));
  $('settings-current-score').innerHTML = onboardingOptionList(currentScores, isSat ? 'Choose current SAT score' : 'Choose current IELTS band');
  $('settings-current-score').value = currentScores.includes(String(preferences.currentScore || '')) ? String(preferences.currentScore) : '';
  $('settings-minutes').value = String([30, 45, 60, 90, 120].includes(Number(preferences.minutes)) ? Number(preferences.minutes) : 60);
  const selected = new Set(preferences.weakTopics || []);
  if (isSat) {
    $('settings-weaknesses').classList.remove('is-ielts');
    $('settings-weaknesses').innerHTML = ['rw', 'math'].map((set) => `<section class="settings-weak-set"><h3>${questionSetName(set)}</h3>${(SAT_TOPIC_GROUPS[set] || []).map((group) => `<div class="settings-weak-group"><label><input type="checkbox" data-settings-weak="${escapeHtml(group.title)}" ${selected.has(group.title) ? 'checked' : ''}><strong>${escapeHtml(group.title)}</strong></label><div>${group.topics.map((topic) => { const value = `${group.title}::${topic}`; return `<label><input type="checkbox" data-settings-weak="${escapeHtml(value)}" ${selected.has(value) ? 'checked' : ''}>${escapeHtml(topic)}</label>`; }).join('')}</div></div>`).join('')}</section>`).join('');
  } else {
    $('settings-weaknesses').classList.add('is-ielts');
    $('settings-weaknesses').innerHTML = ['Listening', 'Reading', 'Writing', 'Speaking'].map((skill) => `<label class="settings-skill-chip"><input type="checkbox" data-settings-weak="${skill}" ${selected.has(skill) ? 'checked' : ''}><span>${skill}</span></label>`).join('');
  }
  $('settings-status').textContent = 'Changes are saved when you press the button.';
  renderThemes();
}

async function saveSettings() {
  const currentScore = $('settings-current-score').value;
  const target = $('home-score').value;
  if (currentScore && target && Number(target) <= Number(currentScore)) {
    $('settings-status').textContent = 'Your target score must be higher than your current score.';
    return;
  }
  const date = state.profile.exam === 'sat' ? $('home-sat-date').value : $('home-date').value;
  const weakTopics = [...document.querySelectorAll('[data-settings-weak]:checked')].map((input) => input.dataset.settingsWeak);
  const minutes = Number($('settings-minutes').value) || 60;
  state.profile.name = compactDisplayText($('settings-name').value).slice(0, 36);
  setActiveGoal(target, date);
  const currentRw = state.profile.exam === 'sat' && currentScore ? String(balancedSectionScore(currentScore)) : '';
  const currentMath = currentRw ? String(Number(currentScore) - Number(currentRw)) : '';
  state.profile.planPreferences = { currentScore, currentRw, currentMath, minutes, weakTopics };
  if (state.profile.exam === 'sat' && state.studyPlan.setup) {
    const targetRw = target ? String(balancedSectionScore(target)) : '';
    const setup = { ...state.studyPlan.setup, currentTotal: currentScore, currentRw, currentMath, target, targetRw, targetMath: targetRw ? String(Number(target) - Number(targetRw)) : '', weakTopics, date, minutes };
    generateStudyPlan(setup, true);
  }
  await persist();
  renderHomeControls();
  renderHome();
  renderStudyPlan();
  renderSettings();
  $('settings-status').textContent = 'Saved. Your recommendations have been updated.';
  showToast('Settings saved.');
}

function previewGoal() {
  const exam = state.profile.exam;
  setActiveGoal($('home-score').value, exam === 'sat' ? $('home-sat-date').value : $('home-date').value);
  renderHome();
}

function saveGoalChoice() {
  previewGoal();
  if (state.profile.exam === 'sat' && state.studyPlan.setup) {
    state.studyPlan.setup.target = state.profile.target;
    state.studyPlan.setup.date = state.profile.date;
    generateStudyPlan(state.studyPlan.setup, true);
    renderStudyPlan();
  }
  clearTimeout(goalSaveTimer);
  goalSaveTimer = setTimeout(() => persist(), 250);
}

function applyAuthenticatedUser(user) {
  const nextAccountId = user?.uid || '';
  if (nextAccountId !== activeAccountId) {
    activeAccountId = nextAccountId;
    try {
      const saved = JSON.parse(localStorage.getItem(stateStorageKey()) || 'null');
      if (saved) mergeState(saved);
      else if (nextAccountId) localStorage.setItem(stateStorageKey(), JSON.stringify(state));
    } catch { /* Keep the current session if stored account data is unavailable. */ }
    applyTheme(state.profile.theme);
    setExam(state.profile.exam, false);
  }
  const suggestedName = user?.name || String(user?.email || '').split('@')[0];
  if (suggestedName && !state.profile.name) state.profile.name = suggestedName;
  renderHomeControls();
  renderHome();
  renderStudyPlan();
  if (user) persist();
}

function bindEvents() {
  document.addEventListener('luminaryFullExamHome', () => { currentSkill = ''; setMobileDrawer(false); openPage('home'); renderHome(); });
  document.addEventListener('luminaryFullExamComplete',(event)=>{
    const result=event.detail;if(!result||result.exam!=='ielts-academic'||!Array.isArray(result.sections))return;
    const correct=result.sections.reduce((sum,section)=>sum+(Number(section.correct)||0),0);
    const total=result.sections.reduce((sum,section)=>sum+(Number(section.total)||0),0);
    const completedAt=Number(result.completedAt)||Date.now();
    const record={id:`full-mock-result-${completedAt}`,sourceId:String(result.mockId||''),title:String(result.title||'IELTS practice test'),skill:'Full exam',exam:'ielts',correct,total,accuracy:total?Math.round(correct/total*100):0,estimatedScore:0,completedAt,analyzedAt:0,analysis:null,answers:result.sections.map(section=>({id:section.id,set:section.id,correct:section.correct,total:section.total,band:section.band}))};
    const results=state.progress.mockResults||(state.progress.mockResults=[]);results.push(record);if(results.length>30)results.splice(0,results.length-30);
    const now=new Date(),yesterdayDate=new Date(now);yesterdayDate.setDate(now.getDate()-1);const today=localDateKey(now),yesterday=localDateKey(yesterdayDate);
    state.progress.sessions+=1;state.progress.streak=state.progress.lastSessionDate===today?Math.max(1,state.progress.streak):state.progress.lastSessionDate===yesterday?state.progress.streak+1:1;state.progress.lastSessionDate=today;
    persist();renderHome();
  });
  window.addEventListener('luminary:auth-state', (event) => applyAuthenticatedUser(event.detail));
  window.addEventListener('luminary:full-exam-exit', renderHome);
  window.addEventListener('luminary:auth-error', (event) => showToast(event.detail));
  document.addEventListener('click', (event) => {
    if (!$('global-theme-control').contains(event.target)) {
      $('theme-popover').hidden = true;
      $('global-theme-button').setAttribute('aria-expanded', 'false');
    }
    const onboardingChoice = event.target.closest('[data-onboarding-exam]');
    if (onboardingChoice) {
      onboardingExam = onboardingChoice.dataset.onboardingExam;
      document.querySelectorAll('[data-onboarding-exam]').forEach((button) => button.classList.toggle('is-selected', button === onboardingChoice));
      populateOnboarding(onboardingExam);
      $('onboarding-error').textContent = '';
      return;
    }
    const analyzeMock = event.target.closest('[data-analyze-mock]');
    if (analyzeMock) { analyzeMockResult(analyzeMock.dataset.analyzeMock); return; }
    if (event.target.closest('[data-retry-question-bank]')) { remotePractice.questions[state.profile.exam].status = 'idle'; renderQuestionBank(); return; }
    if (event.target.closest('[data-retry-mocks]')) { delete remotePractice.mocks[currentMockKey()]; delete remotePractice.fullMocks['ielts-academic']; renderMocks(); return; }
    if (event.target.closest('[data-resume-full-mock]')) { window.FullExamEngine.restore(); return; }
    const openMocks = event.target.closest('[data-open-mocks]');
    if (openMocks) { currentSkill = ''; openPage('mocks'); renderMocks(); return; }
    const training = event.target.closest('[data-train-topic]');
    if (training) { startRecommendedTraining(training.dataset.trainTopic, training.dataset.trainSet); return; }
    const reviewTopic = event.target.closest('[data-review-topic]');
    if (reviewTopic) { openRecommendedMaterial(reviewTopic.dataset.reviewTopic); return; }
    const goalEditor = event.target.closest('[data-edit-goal]');
    if (goalEditor) {
      setMobileDrawer(false);
      openPage('settings');
      renderSettings();
      const field = $(goalEditor.dataset.editGoal === 'date' ? (state.profile.exam === 'sat' ? 'home-sat-date' : 'home-date') : 'home-score');
      requestAnimationFrame(() => field.focus({ preventScroll: true }));
      return;
    }
    const exam = event.target.closest('button[data-exam]');
    if (exam) { setExam(exam.dataset.exam); setMobileDrawer(false); persist(); return; }
    const satLink = event.target.closest('[data-sat-route]');
    if (satLink) { navigate(satLink.dataset.satRoute); setMobileDrawer(false); return; }
    const satQBank = event.target.closest('[data-sat-qbank]');
    if (satQBank) { navigate(`/sat/questions/${satQBank.dataset.satQbank}`); return; }
    const satPractice = event.target.closest('[data-sat-practice]');
    if (satPractice) { startSatTopicPractice(satPractice.dataset.satPractice, satPractice.dataset.satDomain, satPractice.dataset.satSkill || ''); return; }
    if (event.target.closest('[data-sat-reveal]')) { $('sat-quick-answer').hidden = false; return; }
    if (event.target.closest('[data-sat-complete]') && satRoute?.page === 'lesson') {
      state.progress.satLessons[window.SatCurriculum.slug(satRoute.lesson.title)] = true;
      persist();
      const index = satRoute.domain.topics.indexOf(satRoute.lesson.title);
      const next = satRoute.domain.topics[index + 1];
      navigate(next ? satLessonPath(satRoute.section, satRoute.domain, next) : satDomainPath(satRoute.section, satRoute.domain));
      return;
    }
    const ieltsPath = event.target.closest('[data-ielts-path]');
    if (ieltsPath) { openIeltsPath(ieltsPath.dataset.ieltsPath); return; }
    const practiceSkill = event.target.closest('[data-ielts-practice-skill]');
    if (practiceSkill) { currentSkill = practiceSkill.dataset.ieltsPracticeSkill; openPage('ielts-skill'); return; }
    const page = event.target.closest('[data-page]');
    if (page) { currentSkill = page.dataset.skill || ''; if (page.dataset.page === 'questions') { questionBankView = 'sections'; selectedQuestionTopics = []; } openPage(page.dataset.page); setMobileDrawer(false); renderLearn(); renderVocab(); renderProblems(); renderMocks(); return; }
    const theme = event.target.closest('#theme-grid [data-theme]');
    if (theme) {
      applyTheme(theme.dataset.theme);
      $('theme-popover').hidden = true;
      $('global-theme-button').setAttribute('aria-expanded', 'false');
      persist();
      showToast(`${THEMES[theme.dataset.theme].name} palette selected.`);
      return;
    }
    const fullMock = event.target.closest('[data-start-full-mock]');
    if(fullMock){
      const store=remotePractice.fullMocks['ielts-academic'];
      const item=store?.items.find(entry=>entry.id===fullMock.dataset.startFullMock);
      if(item){try{window.FullExamEngine.start(item);}catch(error){showToast(error.message||'This full mock is invalid.');}}
      return;
    }
    const mock = event.target.closest('[data-start-mock]');
    if(mock){const item=remotePractice.mocks[mock.dataset.startMock]?.items.find(entry=>entry.id===mock.dataset.mockId);if(item)startRemoteQuestions(`mock-${item.id}`,item.questions,item.skill==='math'?'math':'rw',{title:item.title||'Practice mock',skill:item.skill||''});return;}
    const prep=event.target.closest('[data-open-prep]');
    if(prep){openIeltsPrep(prep.dataset.openPrep,prep.dataset.prepId);return;}
    const material = event.target.closest('[data-open-material]');
    if (material) { openMaterial(material.dataset.openMaterial, material.dataset.materialId); return; }
    const vocabulary = event.target.closest('[data-open-vocab]');
    if (vocabulary) { openVocabularyFolder(vocabulary.dataset.openVocab, vocabulary.dataset.vocabFolder); return; }
    const review = event.target.closest('[data-vocab-review]');
    if (review) { respondVocabularyReview(review.dataset.vocabReview); return; }
    const planTask = event.target.closest('[data-plan-task]');
    if (planTask) { startPlanTask(planTask.dataset.planTask); return; }
    const skipTask = event.target.closest('[data-plan-skip]');
    if (skipTask) { skipPlanTask(skipTask.dataset.planSkip); return; }
    const confirm = event.target.closest('[data-check-answer]');
    if (confirm) { checkAnswer(); return; }
    const jump = event.target.closest('[data-jump-question]');
    if (jump) { jumpToQuestion(Number(jump.dataset.jumpQuestion)); return; }
    const section = event.target.closest('[data-select-set]');
    if (section) { currentSet = section.dataset.selectSet; selectedQuestionTopics = []; questionBankView = 'topics'; if (state.profile.exam === 'sat') navigate(`/sat/questions/${currentSet}`); else renderQuestionBank(); return; }
    const topic = event.target.closest('[data-toggle-topic]');
    if (topic) { toggleQuestionTopic(topic.dataset.toggleTopic); return; }
    const startSelected = event.target.closest('[data-start-selected-topics]');
    if (startSelected) { startSelectedTopics(); return; }
    const questionBankBack = event.target.closest('[data-question-bank-back]');
    if (questionBankBack) { questionBankView = 'sections'; selectedQuestionTopics = []; if (state.profile.exam === 'sat') navigate('/sat/questions'); else renderQuestionBank(); return; }
    const answer = event.target.closest('[data-answer]');
    if (answer) { answerQuestion(Number(answer.dataset.answer)); return; }
    const eliminate = event.target.closest('[data-eliminate]');
    if (eliminate) { toggleEliminated(Number(eliminate.dataset.eliminate)); return; }
  });
  document.addEventListener('keydown', (event) => {
    if ($('test-experience').classList.contains('is-hidden') || event.altKey || event.ctrlKey || event.metaKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) return;
    const key = event.key.toLowerCase();
    if ('abcd'.includes(key)) { answerQuestion('abcd'.indexOf(key)); return; }
    if (key === 'enter') {
      const question = practiceQuestions[currentQuestion];
      practiceMode === 'mock' || checkedAnswers[question.id] !== undefined ? moveQuestion(1) : checkAnswer();
      return;
    }
    if (key === 'arrowleft') moveQuestion(-1);
    if (key === 'arrowright') moveQuestion(1);
  });
  $('leave-practice').addEventListener('click', exitPractice);
  $('previous-question').addEventListener('click', () => moveQuestion(-1));
  $('next-question').addEventListener('click', () => moveQuestion(1));
  $('mark-question').addEventListener('click', toggleMark);
  $('mock-mark-question').addEventListener('click', toggleMark);
  $('question-counter').addEventListener('click', toggleQuestionNavigator);
  $('close-question-navigator').addEventListener('click', () => $('question-navigator').classList.add('is-hidden'));
  $('explanation-toggle').addEventListener('click', () => { explanationOpen = !explanationOpen; renderQuestion(); });
  $('pause-timer').addEventListener('click', toggleTimer);
  $('hide-timer').addEventListener('click', toggleTimerVisibility);
  $('mobile-menu-button').addEventListener('click', () => setMobileDrawer(!$('sidebar').classList.contains('is-open')));
  $('mobile-drawer-backdrop').addEventListener('click', () => setMobileDrawer(false));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMobileDrawer(false); });
  $('global-theme-button').addEventListener('click', () => {
    const open = $('theme-popover').hidden;
    $('theme-popover').hidden = !open;
    $('global-theme-button').setAttribute('aria-expanded', String(open));
  });
  $('onboarding-back').addEventListener('click', () => showOnboardingStep(onboardingStep - 1));
  $('onboarding-form').addEventListener('submit', (event) => {
    event.preventDefault();
    $('onboarding-next').click();
  });
  $('onboarding-skip').addEventListener('click', skipOnboarding);
  $('onboarding-next').addEventListener('click', async () => {
    const error = validateOnboardingStep();
    if (error) { $('onboarding-error').textContent = error; return; }
    if (onboardingStep < 6) { showOnboardingStep(onboardingStep + 1); return; }
    $('onboarding-next').disabled = true;
    $('onboarding-next').textContent = 'Building your workspace...';
    try { await completeOnboarding(); }
    finally {
      $('onboarding-next').disabled = false;
      $('onboarding-next').textContent = 'Finish setup';
    }
  });
  $('daily-action').addEventListener('click', () => {
    const question = dailyQuestionStore[state.profile.exam].question;
    if (question) startPractice(question.set, 0, [question], 'daily');
  });
  $('home-speaking-action').addEventListener('click', () => {
    currentSkill = 'Speaking';
    resetSpeakingMock();
    openPage('speaking-ai');
  });
  $('plan-step-next').addEventListener('click', () => {
    const error = validatePlanStep(planStepIndex);
    if (error) { showPlanStepError(error); return; }
    renderPlanStep(planStepIndex + 1, true);
  });
  $('plan-step-back').addEventListener('click', () => renderPlanStep(planStepIndex - 1, true));
  $('create-study-plan').addEventListener('click', () => {
    const setup = planSetupFromForm();
    for (let index = 0; index < 9; index += 1) {
      const error = validatePlanStep(index);
      if (error) { renderPlanStep(index, true); showPlanStepError(error); return; }
    }
    state.profile.goals.sat = { target: setup.target, date: setup.date };
    if (state.profile.exam === 'sat') { state.profile.target = setup.target; state.profile.date = setup.date; }
    generateStudyPlan(setup, false);
    renderStudyPlan();
    renderHome();
    showToast('Your SAT study plan is ready.');
  });
  $('refresh-study-plan').addEventListener('click', () => {
    if (!state.studyPlan.setup) return;
    generateStudyPlan(state.studyPlan.setup, true);
    renderStudyPlan();
    renderHome();
    showToast('Your future tasks were updated from your latest work.');
  });
  $('plan-target').addEventListener('change', () => {
    const total = Number($('plan-target').value);
    if (!total) return;
    const rw = balancedSectionScore(total, Number($('plan-target-rw').value));
    $('plan-target-rw').value = String(rw);
    $('plan-target-math').value = String(total - rw);
    syncTargetSections('plan-target-rw');
  });
  $('plan-target-rw').addEventListener('change', () => syncTargetSections('plan-target-rw'));
  $('plan-target-math').addEventListener('change', () => syncTargetSections('plan-target-math'));
  $('plan-current-total').addEventListener('change', () => syncCurrentTotal('plan-current-total'));
  $('plan-current-rw').addEventListener('change', () => syncCurrentTotal('plan-current-rw'));
  $('plan-current-math').addEventListener('change', () => syncCurrentTotal('plan-current-math'));
  $('back-to-materials').addEventListener('click', backToMaterials);
  $('back-to-vocab').addEventListener('click', () => openPage('vocab'));
  $('back-to-vocab-study').addEventListener('click', () => openPage('vocab-study'));
  $('back-to-ielts-skill').addEventListener('click', () => openPage('ielts-skill'));
  $('start-vocab-review').addEventListener('click', openVocabularyReview);
  $('vocab-search').addEventListener('input', (event) => {
    vocabularyContext.query = event.target.value;
    vocabularyContext.page = 0;
    renderVocabularyStudy();
  });
  $('vocab-previous').addEventListener('click', () => {
    vocabularyContext.page = Math.max(0, vocabularyContext.page - 1);
    renderVocabularyStudy();
  });
  $('vocab-next').addEventListener('click', () => {
    vocabularyContext.page += 1;
    renderVocabularyStudy();
  });
  $('voice-begin').addEventListener('click', beginSpeakingMock);
  $('open-desmos').addEventListener('click', () => window.LuminaryDesmos.open());
  $('close-desmos').addEventListener('click', () => window.LuminaryDesmos.close());
  $('desmos-dialog').addEventListener('click', (event) => {
    if (event.target.id === 'desmos-dialog') window.LuminaryDesmos.close();
  });
  $('voice-toggle').addEventListener('click', requestVoiceExit);
  $('voice-prep-skip').addEventListener('click', finishSpeakingPreparation);
  $('voice-answer-done').addEventListener('click', finishVoiceAnswer);
  $('voice-user-caption').addEventListener('input', () => { if (voiceLab.listening) voiceLab.transcriptEdited = true; });
  $('voice-again').addEventListener('click', resetSpeakingMock);
  $('voice-finish').addEventListener('click', leaveSpeakingExperience);
  $('voice-lab-back').addEventListener('click', requestVoiceExit);
  $('voice-lab-exit').addEventListener('click', requestVoiceExit);
  $('voice-exit-cancel').addEventListener('click', () => { $('voice-exit-dialog').hidden = true; });
  $('voice-exit-confirm').addEventListener('click', leaveSpeakingExperience);
  $('settings-exam').addEventListener('change', () => { setExam($('settings-exam').value, false); persist(); });
  $('settings-form').addEventListener('submit', (event) => { event.preventDefault(); saveSettings(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveActivePractice();
    if (document.visibilityState === 'hidden' && currentPage === 'speaking-ai') endVoiceSession();
  });
  window.addEventListener('pagehide', endVoiceSession);
  window.addEventListener('popstate', () => applyRoute(currentRoute()));
  window.addEventListener('hashchange', () => applyRoute(currentRoute()));
}

async function init() {
  try { mergeState(await api('/api/state')); }
  catch { try { mergeState(JSON.parse(localStorage.getItem('luminary-state') || '{}')); } catch { mergeState(DEFAULT_STATE); } }
  applyTheme(state.profile.theme);
  renderHomeControls();
  setExam(state.profile.exam, false);
  renderQuestionBank();
  bindEvents();
  initVoiceLab();
  loadRemoteMaterials('rules');
  navigate(currentRoute(), true);
  applyAuthenticatedUser(window.luminaryAuthUser);
  startOnboarding();
  checkAiCapabilities();
}

init();
