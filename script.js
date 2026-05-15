const STORAGE_KEY = "spendwise-db-v1";
const AUTH_STORAGE_KEY = "spendwise-auth-v1";
const THEME_STORAGE_KEY = "spendwise-theme-v1";
const APP_TODAY = new Date("2026-04-24T12:00:00");
const SEEDED_EXPERT_USER_EMAIL = "johnrustomgutierrez@gmail.com";
const SEEDED_EXPERT_USER = {
  id: "user-seeded-john-rustom-gutierrez",
  name: "John",
  email: SEEDED_EXPERT_USER_EMAIL,
  password: "123456789jr",
  role: "student",
  gender: "Male",
  birthday: "2003-09-29",
  createdAt: "2024-02-14",
};

const authShell = document.getElementById("authShell");
const authSliderContainer = document.getElementById("authSliderContainer");
const loginModeToggle = document.getElementById("loginModeToggle");
const registerModeToggle = document.getElementById("registerModeToggle");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerRole = document.getElementById("registerRole");
const registerGender = document.getElementById("registerGender");
const registerBirthday = document.getElementById("registerBirthday");
const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

if (registerBirthday) {
  registerBirthday.max = APP_TODAY.toISOString().slice(0, 10);
}

const navButtons = document.querySelectorAll(".nav-action[data-page]");
const pageSections = document.querySelectorAll(".page-section");
const userStatusTrigger = document.getElementById("userStatusTrigger");
const userStatusPanel = document.getElementById("userStatusPanel");
const userStatusAvatar = document.getElementById("userStatusAvatar");
const userStatusName = document.getElementById("userStatusName");
const achievementItems = document.querySelectorAll(".achievement-item[data-achievement]");
const userProfileAvatar = document.getElementById("userProfileAvatar");
const passwordToggleButtons = document.querySelectorAll(".password-toggle");
const userProfileName = document.getElementById("userProfileName");
const assistantSuggestions = document.getElementById("assistantSuggestions");
const assistantQuickQuestions = [
  "How do I add an expense?",
  "How do I set a budget?",
  "How do I create a savings goal?",
  "How do I log out?",
];
const userProfileRole = document.getElementById("userProfileRole");
const userProfileEmail = document.getElementById("userProfileEmail");
const userProfilePlan = document.getElementById("userProfilePlan");
const userProfileMemberSince = document.getElementById("userProfileMemberSince");
const userProfileBirthday = document.getElementById("userProfileBirthday");
const userProfileGender = document.getElementById("userProfileGender");
const logoutButton = document.getElementById("logoutButton");
const assistantToggleBtn = document.getElementById("assistantToggleBtn");
const assistantChat = document.getElementById("assistantChat");
const assistantMessages = document.getElementById("assistantMessages");
const assistantForm = document.getElementById("assistantForm");
const assistantInput = document.getElementById("assistantInput");
const themeSettingLabel = document.getElementById("themeSettingLabel");
const themeToggleButtons = document.querySelectorAll(".theme-toggle-btn[data-theme]");
const insightsLineChart = document.getElementById("insightsLineChart");
const categoryChart = document.getElementById("categoryChart");
const expenseChart = document.getElementById("expenseChart");
const incomeChart = document.getElementById("incomeChart");

const modalOverlay = document.getElementById("addModalOverlay");
const modalCard = document.querySelector(".modal-card");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalPanels = document.querySelectorAll(".modal-panel");
const modalOptionButtons = document.querySelectorAll(".modal-option-chip");
const modalKeyButtons = document.querySelectorAll(".calc-key");
const modalSubmitButtons = document.querySelectorAll(".modal-submit");
const modalClose = document.getElementById("closeModal");
const actionCards = document.querySelectorAll(".action-card[data-action]");
const goalFundsSummary = document.getElementById("goalFundsSummary");
const goalDetailsContent = document.getElementById("goalDetailsContent");
const goalDetailsDone = document.getElementById("goalDetailsDone");
const adviceCard = document.getElementById("adviceCard");
const smartTipText = document.getElementById("smartTipText");
const adviceActionContent = document.getElementById("adviceActionContent");

const goalNameInput = document.getElementById("goalName");
const goalDateInput = document.getElementById("goalDate");
const incomeDescriptionInput = document.getElementById("incomeDescription");

const monthlyExpensesValue = document.getElementById("monthlyExpensesValue");
const monthlyExpensesCaption = document.getElementById("monthlyExpensesCaption");
const monthlyIncomeValue = document.getElementById("monthlyIncomeValue");
const monthlyIncomeCaption = document.getElementById("monthlyIncomeCaption");
const currentBalanceValue = document.getElementById("currentBalanceValue");
const currentBalanceState = document.getElementById("currentBalanceState");
const currentBalanceNote = document.getElementById("currentBalanceNote");
const expenseBars = document.getElementById("expenseBars");
const incomeBars = document.getElementById("incomeBars");
const expenseDonutLabel = document.querySelector("#homePage .breakdown-card .donut-label");
const incomeDonutLabel = document.querySelector("#homePage .income-card .donut-label");
const transactionsList = document.querySelector(".transactions-list");
const weeklyCardHeading = document.querySelector(".weekly-card h2");
const weeklyProgressFill = document.querySelector(".weekly-card .progress-fill");
const weeklyStatusNote = document.querySelector(".weekly-card .status-note");
const homeStatusBanner = document.getElementById("homeStatusBanner");
const forecastRows = document.querySelectorAll(".forecast-row");
const tutorialOverlay = document.getElementById("tutorialOverlay");
const tutorialStepTitle = document.getElementById("tutorialStepTitle");
const tutorialStepText = document.getElementById("tutorialStepText");
const tutorialStepCount = document.getElementById("tutorialStepCount");
const tutorialStepKicker = document.getElementById("tutorialStepKicker");
const tutorialStepIcon = document.getElementById("tutorialStepIcon");
const tutorialProgressFill = document.getElementById("tutorialProgressFill");
const tutorialDots = document.getElementById("tutorialDots");
const tutorialNextBtn = document.getElementById("tutorialNextBtn");
const tutorialBackBtn = document.getElementById("tutorialBackBtn");
const tutorialSkipBtn = document.getElementById("tutorialSkipBtn");
const weeklySettingsToggle = document.getElementById("weeklySettingsToggle");
const weeklySettingsPanel = document.getElementById("weeklySettingsPanel");
const weeklyBudgetInput = document.getElementById("weeklyBudgetInput");
const summaryCounterValues = document.querySelectorAll(".summary-counter .stat-number");
const goalsSummary = document.querySelector(".goals-summary");
const goalSummaryAmount = goalsSummary ? goalsSummary.querySelector("h2") : null;
const goalSummaryFill = goalsSummary ? goalsSummary.querySelector(".goal-progress-fill") : null;
const goalSummaryPercent = goalsSummary ? goalsSummary.querySelector(".goal-progress-value") : null;
const goalSummaryNote = goalsSummary ? goalsSummary.querySelector(".goal-status-note") : null;
const goalList = document.querySelector(".goal-list");
const goalsTipCard = document.querySelector("#goalsPage .tip-card");
const goalsTipLabel = goalsTipCard ? goalsTipCard.querySelector(".small-label") : null;
const goalsTipTitle = goalsTipCard ? goalsTipCard.querySelector("h2") : null;
const goalsTipText = goalsTipCard ? goalsTipCard.querySelector(".tip-text") : null;

let modalInput = "";
let modalType = "expense";
let selectedOption = "Food";
let selectedGoalId = null;
let authState = loadAuthState();
let appState = loadState();
const chartAnimationFrames = new WeakMap();
let fillAnimationTimers = [];

const CATEGORY_META = {
  Food: { icon: "☕", color: "#dd8b23", background: "rgba(255, 183, 77, 0.18)", fillClass: "fill-food" },
  Shopping: { icon: "🛍️", color: "#db2777", background: "rgba(236, 72, 153, 0.16)", fillClass: "fill-shopping" },
  Bills: { icon: "🏠", color: "#7c3aed", background: "rgba(124, 58, 237, 0.16)", fillClass: "fill-bills" },
  Transport: { icon: "🚗", color: "#2563eb", background: "rgba(59, 130, 246, 0.16)", fillClass: "fill-transport" },
  Dining: { icon: "🍽️", color: "#ef4444", background: "rgba(254, 226, 226, 1)" },
  Entertainment: { icon: "🎬", color: "#059669", background: "rgba(217, 246, 236, 1)" },
  Education: { icon: "📚", color: "#4f46e5", background: "rgba(226, 232, 255, 1)" },
  Fitness: { icon: "🏃", color: "#f97316", background: "rgba(255, 232, 220, 1)" },
};

const INCOME_META = {
  Salary: { icon: "🥕", color: "#10b981", background: "rgba(16, 185, 129, 0.15)", fillClass: "fill-salary" },
  Freelance: { icon: "🌱", color: "#3b82f6", background: "rgba(59, 130, 246, 0.15)", fillClass: "fill-freelance" },
  Bonus: { icon: "✨", color: "#fb7185", background: "rgba(251, 113, 133, 0.15)", fillClass: "fill-bonus" },
  Investment: { icon: "↗", color: "#7c3aed", background: "rgba(236, 228, 255, 1)" },
  Allowance: { icon: "✦", color: "#ec4899", background: "rgba(255, 226, 241, 1)" },
  Other: { icon: "$", color: "#6366f1", background: "rgba(230, 232, 255, 1)" },
};

const GOAL_META = {
  Travel: { badgeClass: "blue", iconPath: '<path d="M21 3 3 10l7 2 2 7 9-16Z" /><path d="m10 12 4 4" />', buttonClass: "" },
  Gadget: { badgeClass: "purple", iconPath: '<path d="M13 2 5 13h6l-2 9 10-13h-6l2-7Z" />', buttonClass: "purple-tone" },
  Housing: { badgeClass: "green", iconPath: '<path d="M12 3c-3.5 2.1-6 5-6 8.8C6 16.4 8.7 20 12 21c3.3-1 6-4.6 6-9.2C18 8 15.5 5.1 12 3Z" /><path d="M9.5 12.5c1.3.2 2.3.1 3.3-.5 1-.6 1.7-1.6 2-3" />', buttonClass: "green-tone" },
  Education: { badgeClass: "yellow", iconPath: '<path d="M7 4h10v12H7z" /><path d="M9.5 8.5h5" /><path d="M9.5 11.5h5" /><path d="M9.5 14.5h3" /><path d="M9 20h6" />', buttonClass: "yellow-tone" },
  Vehicle: { badgeClass: "green", iconPath: '<path d="M7 14h10l2-4-3-2H8L5 10l2 4Z" /><path d="M8 14l-1 3M16 14l1 3M9 17h6" />', buttonClass: "green-tone" },
  Health: { badgeClass: "purple", iconPath: '<path d="M12 20s-6-3.8-6-9a3.5 3.5 0 0 1 6-2.3A3.5 3.5 0 0 1 18 11c0 5.2-6 9-6 9Z" />', buttonClass: "purple-tone" },
  Gift: { badgeClass: "blue", iconPath: '<path d="M5 9h14v10H5z" /><path d="M12 9v10M5 13h14M12 9s-3-1.5-3-4a2 2 0 0 1 3 0 2 2 0 0 1 3 0c0 2.5-3 4-3 4Z" />', buttonClass: "" },
  Other: { badgeClass: "yellow", iconPath: '<circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />', buttonClass: "yellow-tone" },
};

if (modalOverlay) {
  document.body.appendChild(modalOverlay);
}

function loadState() {
  const user = getCurrentUser();
  if (!user) return createInitialState();

  try {
    const stored = localStorage.getItem(getUserStorageKey(user.id));
    if (stored) return normalizeState(JSON.parse(stored));
  } catch (error) {
    console.warn("Failed to load stored data.", error);
  }
  return createInitialState(user);
}

function saveState() {
  const user = getCurrentUser();
  if (!user) return;
  localStorage.setItem(getUserStorageKey(user.id), JSON.stringify(appState));
}

function applyWeeklyBudgetReset(state) {
  const currentWeekKey = getWeekKey(APP_TODAY);
  state.settings.weeklyBudgetWeekKey ||= currentWeekKey;
  state.settings.defaultWeeklyBudget ||= state.settings.weeklyBudget || 300;

  if (state.settings.weeklyBudgetWeekKey !== currentWeekKey) {
    state.settings.weeklyBudget = state.settings.defaultWeeklyBudget;
    state.settings.weeklyBudgetWeekKey = currentWeekKey;
  }
  return state;
}

function loadAuthState() {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const normalizedUsers = Array.isArray(parsed.users) ? parsed.users.map(normalizeUserRecord) : [];
      return {
        users: ensureSeededUsers(normalizedUsers),
        currentUserId: null,
      };
    }
  } catch (error) {
    console.warn("Failed to load auth data.", error);
  }

  return {
    users: ensureSeededUsers([]),
    currentUserId: null,
  };
}

function saveAuthState() {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
}

function getThemeStorageKey(userId = authState.currentUserId) {
  return userId ? `${THEME_STORAGE_KEY}:${userId}` : null;
}

function loadTheme(userId = authState.currentUserId) {
  try {
    const storageKey = getThemeStorageKey(userId);
    return storageKey && localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    return "light";
  }
}

function applyTheme(theme, shouldSave = true) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  if (themeSettingLabel) themeSettingLabel.textContent = isDark ? "Dark Mode" : "Light Mode";
  themeToggleButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
  if (shouldSave) {
    try {
      const storageKey = getThemeStorageKey();
      if (storageKey) localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn("Failed to save theme.", error);
    }
  }
  if (typeof renderAll === "function" && appState) {
    renderAll();
    runPageAnimations(document.querySelector(".page-section.active")?.id || "homePage");
  }
}

function normalizeUserRecord(user) {
  const createdAt = user?.createdAt || APP_TODAY.toISOString().slice(0, 10);
  return {
    ...user,
    role: user?.role || "student",
    createdAt,
    tutorialSeen: user?.tutorialSeen ?? false,
  };
}

function ensureSeededUsers(users) {
  const existing = users.find((user) => user.email === SEEDED_EXPERT_USER_EMAIL);
  if (existing) {
    return users.map((user) =>
      user.email === SEEDED_EXPERT_USER_EMAIL ? normalizeUserRecord({ ...user, ...SEEDED_EXPERT_USER }) : user,
    );
  }
  return [...users, normalizeUserRecord(SEEDED_EXPERT_USER)];
}

function getCurrentUser() {
  return authState.users.find((user) => user.id === authState.currentUserId) || null;
}

function getUserStorageKey(userId) {
  return `${STORAGE_KEY}:${userId}`;
}

function initializeUserState(userId) {
  const user = authState.users.find((entry) => entry.id === userId) || null;
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify(createInitialState(user)));
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeState(state) {
  const fallback = createInitialState();
  return applyWeeklyBudgetReset({
    ...fallback,
    ...state,
    settings: {
      ...fallback.settings,
      ...(state?.settings || {}),
      categoryBudgets: {
        ...fallback.settings.categoryBudgets,
        ...(state?.settings?.categoryBudgets || {}),
      },
      savingsPlan: {
        ...fallback.settings.savingsPlan,
        ...(state?.settings?.savingsPlan || {}),
      },
    },
  });
}

function createInitialState(user = null) {
  if (user?.email === SEEDED_EXPERT_USER_EMAIL) {
    return createExpertSeedState();
  }

  return {
    settings: {
      defaultWeeklyBudget: 300,
      weeklyBudget: 300,
      weeklyBudgetWeekKey: getWeekKey(APP_TODAY),
      categoryBudgets: {},
      savingsPlan: {},
      monthlyHistory: {
        labels: ["Jan", "Feb", "Mar", "Apr"],
        spending: [0, 0, 0, 0],
        income: [0, 0, 0, 0],
      },
      lastMonthCategoryTotals: {
        Food: 0,
        Shopping: 0,
        Bills: 0,
        Transport: 0,
      },
    },
    expenses: [],
    incomes: [],
    goals: [],
  };
}

function createExpertSeedState() {
  return {
    settings: {
      defaultWeeklyBudget: 950,
      weeklyBudget: 950,
      weeklyBudgetWeekKey: getWeekKey(APP_TODAY),
      categoryBudgets: {},
      savingsPlan: {},
      monthlyHistory: {
        labels: ["Jan", "Feb", "Mar", "Apr"],
        spending: [3180, 2960, 3050, 2875],
        income: [4600, 4720, 4850, 4980],
      },
      lastMonthCategoryTotals: {
        Food: 890,
        Shopping: 610,
        Bills: 780,
        Transport: 455,
      },
    },
    expenses: [
      { id: "seed-exp-1", title: "Client dinner", category: "Dining", amount: 84, date: "2026-04-23", description: "Business dinner" },
      { id: "seed-exp-2", title: "Fuel refill", category: "Transport", amount: 68, date: "2026-04-22", description: "Weekly fuel" },
      { id: "seed-exp-3", title: "Home groceries", category: "Food", amount: 156, date: "2026-04-21", description: "Household stock-up" },
      { id: "seed-exp-4", title: "Classroom supplies", category: "Shopping", amount: 92, date: "2026-04-20", description: "Teaching materials" },
      { id: "seed-exp-5", title: "Electric bill", category: "Bills", amount: 210, date: "2026-04-18", description: "Utilities" },
      { id: "seed-exp-6", title: "Team lunch", category: "Food", amount: 74, date: "2026-04-17", description: "Department lunch" },
      { id: "seed-exp-7", title: "Internet plan", category: "Bills", amount: 89, date: "2026-04-15", description: "Monthly internet" },
      { id: "seed-exp-8", title: "Books and journals", category: "Education", amount: 128, date: "2026-04-12", description: "Professional reading" },
      { id: "seed-exp-9", title: "Conference ride", category: "Transport", amount: 51, date: "2026-04-11", description: "Airport transfer" },
      { id: "seed-exp-10", title: "Wardrobe update", category: "Shopping", amount: 143, date: "2026-04-09", description: "Work clothes" },
    ],
    incomes: [
      { id: "seed-inc-1", source: "Salary", amount: 4100, date: "2026-04-01", description: "Monthly salary" },
      { id: "seed-inc-2", source: "Bonus", amount: 380, date: "2026-04-10", description: "Performance bonus" },
      { id: "seed-inc-3", source: "Freelance", amount: 500, date: "2026-04-16", description: "Workshop consulting" },
    ],
    goals: [
      { id: "seed-goal-1", category: "Travel", name: "Europe Summer Trip", targetAmount: 6000, currentAmount: 4350, targetDate: "2026-08-15", createdAt: "2025-11-10" },
      { id: "seed-goal-2", category: "Housing", name: "Home Renovation Fund", targetAmount: 12000, currentAmount: 7800, targetDate: "2026-12-20", createdAt: "2025-06-03" },
      { id: "seed-goal-3", category: "Health", name: "Family Wellness Fund", targetAmount: 3500, currentAmount: 2210, targetDate: "2026-10-01", createdAt: "2025-09-18" },
    ],
  };
}

function getInitials(name) {
  return String(name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "U";
}

function formatBirthday(value) {
  if (!value) return "Not set";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

  const [year, month, day] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatMemberSince(value) {
  if (!value) return "Jan 2026";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function getRoleLabel(role) {
  if (role === "teacher") return "Teacher Account";
  if (role === "regular") return "Regular User";
  return "Student Account";
}

function getPlanLabel(role) {
  if (role === "teacher") return "Teacher Plan";
  if (role === "regular") return "Standard Plan";
  return "Student Plan";
}

function setAuthMode(mode) {
  const isLogin = mode === "login";
  if (authSliderContainer) authSliderContainer.classList.toggle("register-active", !isLogin);
  if (loginMessage) {
    loginMessage.textContent = "";
    loginMessage.classList.remove("success");
  }
  if (registerMessage) {
    registerMessage.textContent = "";
    registerMessage.classList.remove("success");
  }
}

function renderUserProfile() {
  const user = getCurrentUser();
  const displayName = user?.name || "Sofia Anderson";
  const initials = getInitials(displayName);
  const role = user?.role || "student";

  if (userStatusAvatar) userStatusAvatar.textContent = initials;
  if (userStatusName) userStatusName.textContent = displayName;
  if (userProfileAvatar) userProfileAvatar.textContent = initials;
  if (userProfileName) userProfileName.textContent = displayName;
  if (userProfileRole) userProfileRole.textContent = getRoleLabel(role);
  if (userProfileEmail) userProfileEmail.textContent = user?.email || "sofia@spendwise.app";
  if (userProfilePlan) userProfilePlan.textContent = getPlanLabel(role);
  if (userProfileMemberSince) userProfileMemberSince.textContent = formatMemberSince(user?.createdAt || "2026-01-01");
  if (userProfileBirthday) userProfileBirthday.textContent = formatBirthday(user?.birthday || "2005-05-14");
  if (userProfileGender) userProfileGender.textContent = user?.gender || "Female";
  applyGenderBunnyTheme(user?.gender);
}

const tutorialSteps = [
  {
    kicker: "Guided setup",
    icon: "01",
    title: "Start with a clear dashboard",
    text: "Review your balance, recent activity, and budget health from one focused overview before making any money decisions.",
  },
  {
    kicker: "Daily tracking",
    icon: "02",
    title: "Capture transactions as they happen",
    text: "Use Add Expense and Add Income to log entries quickly. Your totals, charts, and summaries update immediately after each save.",
  },
  {
    kicker: "Planning",
    icon: "03",
    title: "Turn goals into measurable targets",
    text: "Create savings goals, set target dates, add funds, and check progress details without losing sight of what still remains.",
  },
  {
    kicker: "Analysis",
    icon: "04",
    title: "Use insights to adjust early",
    text: "Compare categories, review forecasts, and act on smart recommendations before small spending patterns become budget problems.",
  },
  {
    kicker: "Support",
    icon: "05",
    title: "Ask for help when you need context",
    text: "Open the assistant for quick answers about your budget, goals, and next steps whenever you want a second look.",
  },
];
let tutorialStepIndex = 0;
let tutorialAnimationTimer = null;

function showTutorial() {
  tutorialStepIndex = 0;
  updateTutorialView();
  if (tutorialOverlay) tutorialOverlay.classList.remove("hidden");
}

function hideTutorial() {
  if (tutorialOverlay) tutorialOverlay.classList.add("hidden");
  const user = getCurrentUser();
  if (user) {
    user.tutorialSeen = true;
    saveAuthState();
  }
}

function updateTutorialView() {
  const step = tutorialSteps[tutorialStepIndex] || tutorialSteps[0];
  const progress = ((tutorialStepIndex + 1) / tutorialSteps.length) * 100;

  if (tutorialOverlay) {
    tutorialOverlay.classList.remove("tutorial-step-animate");
    void tutorialOverlay.offsetWidth;
    tutorialOverlay.classList.add("tutorial-step-animate");
    clearTimeout(tutorialAnimationTimer);
    tutorialAnimationTimer = setTimeout(() => {
      tutorialOverlay.classList.remove("tutorial-step-animate");
    }, 420);
  }

  if (tutorialStepKicker) tutorialStepKicker.textContent = step.kicker;
  if (tutorialStepIcon) tutorialStepIcon.textContent = step.icon;
  if (tutorialStepTitle) tutorialStepTitle.textContent = step.title;
  if (tutorialStepText) tutorialStepText.textContent = step.text;
  if (tutorialStepCount) tutorialStepCount.textContent = `Step ${tutorialStepIndex + 1} of ${tutorialSteps.length}`;
  if (tutorialProgressFill) tutorialProgressFill.style.width = `${progress}%`;
  if (tutorialDots) {
    tutorialDots.innerHTML = tutorialSteps
      .map((_, index) => `<span class="${index === tutorialStepIndex ? "active" : ""}"></span>`)
      .join("");
  }
  if (tutorialBackBtn) tutorialBackBtn.classList.toggle("hidden", tutorialStepIndex === 0);
  if (tutorialNextBtn) {
    tutorialNextBtn.textContent = tutorialStepIndex === tutorialSteps.length - 1 ? "Finish" : "Continue";
  }
}

function hasNoUserData() {
  return appState.expenses.length === 0 && appState.incomes.length === 0 && appState.goals.length === 0;
}

function showTutorialIfNeeded() {
  const user = getCurrentUser();
  if (!user || user.tutorialSeen) return;
  if (!hasNoUserData()) return;
  showTutorial();
}

function handleTutorialNext() {
  if (tutorialStepIndex < tutorialSteps.length - 1) {
    tutorialStepIndex += 1;
    updateTutorialView();
  } else {
    hideTutorial();
  }
}

function handleTutorialBack() {
  if (tutorialStepIndex > 0) {
    tutorialStepIndex -= 1;
    updateTutorialView();
  }
}

function applyGenderBunnyTheme(gender) {
  document.body.classList.remove("gender-female", "gender-male", "gender-other");
  const normalized = String(gender || "").trim().toLowerCase();
  if (normalized === "female") {
    document.body.classList.add("gender-female");
  } else if (normalized === "male") {
    document.body.classList.add("gender-male");
  } else {
    document.body.classList.add("gender-other");
  }
}

function updateAuthView() {
  const authenticated = Boolean(getCurrentUser());
  document.body.classList.toggle("app-locked", !authenticated);
  if (authShell) authShell.classList.toggle("hidden", authenticated);
  renderUserProfile();
}

function appendAssistantMessage(text, sender = "ai") {
  if (!assistantMessages || !text) return;
  const message = document.createElement("div");
  message.className = `assistant-message assistant-message-${sender}`;
  message.textContent = text;
  assistantMessages.appendChild(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function renderAssistantSuggestions() {
  if (!assistantSuggestions) return;
  assistantSuggestions.innerHTML = assistantQuickQuestions
    .map(
      (question) => `<button type="button" class="assistant-suggestion-btn" data-suggestion="${question}">${question}</button>`,
    )
    .join("");

  assistantSuggestions.querySelectorAll("button[data-suggestion]").forEach((button) => {
    button.addEventListener("click", () => handleSuggestionClick(button.dataset.suggestion || ""));
  });
}

function handleSuggestionClick(question) {
  if (!question) return;
  if (assistantInput) assistantInput.value = question;
  processAssistantQuestion(question);
}

function processAssistantQuestion(question) {
  const trimmed = String(question).trim();
  if (!trimmed) return;
  appendAssistantMessage(trimmed, "user");
  if (assistantInput) assistantInput.value = "";
  const answer = generateAssistantResponse(trimmed);
  window.setTimeout(() => appendAssistantMessage(answer, "ai"), 180);
}

function generateAssistantResponse(question) {
  const normalized = String(question).trim().toLowerCase();
  if (!normalized) {
    return "Please type a question about SpendWise so I can help.";
  }

  const responseMap = [
    {
      test: /\b(log ?out|sign ?out|cerrar sesión|salir|ログアウト|déconnexion|выход)\b/,
      answer: "To log out, click Log Out in your account panel. SpendWise also ends your session when you close or refresh the site.",
    },
    {
      test: /\b(log ?in|sign ?in|acceder|iniciar sesión|đăng nhập|ログイン)\b/,
      answer: "Use the login form on the first screen with your registered email and password. If you close the site, you will need to sign in again next time.",
    },
    {
      test: /\b(profile|account|perfil|cuenta|profil|профиль)\b/,
      answer: "Your account panel shows profile details, plan level, membership date, birthday and gender. It also controls your logout and theme settings.",
    },
    {
      test: /\b(expense|expenses|gasto|gastos|spend|spending|add expense|add spending|añadir gasto|dépenser|расход)\b/,
      answer: "To add an expense, go to the Add screen and choose an expense type, amount, date, and category. The app tracks it in your monthly spending totals.",
    },
    {
      test: /\b(income|income|ingreso|ingresos|salary|freelance|pagos|pagos)\b/,
      answer: "Track your income by adding a new income entry on the Add page. SpendWise updates your income totals and balance automatically.",
    },
    {
      test: /\b(budget|presupuesto|plan de presupuesto|weekly budget|monthly budget|budgeting)\b/,
      answer: "The budget section helps you control spending and compare actual expenses to your target. Check the weekly budget card and expense breakdown to stay on track.",
    },
    {
      test: /\b(goal|goals|meta|metas|objective|objetivo|savings goal|ahorro)\b/,
      answer: "Create savings goals on the Goals page. You can set the target amount and track progress visually as you add money toward each goal.",
    },
    {
      test: /\b(insights|chart|charts|forecast|predictions|analysis|analítica|analyse|分析)\b/,
      answer: "Insights shows your spending vs income trend, category comparisons, smart advice and forecast predictions based on your current data.",
    },
    {
      test: /\b(theme|dark|light|modo|tema|couleur|kleur)\b/,
      answer: "You can switch between light and dark themes in the settings panel, and SpendWise remembers your choice for the next visit.",
    },
    {
      test: /\b(help|ayuda|aide|hilfe|助け|ask|pregunta|vraag|como|cómo|what|qué|qu'est-ce|что)\b/,
      answer: "I can answer anything about SpendWise. Ask in any language about features, how to add expenses, manage budgets, or use your profile and goals.",
    },
  ];

  for (const entry of responseMap) {
    if (entry.test.test(normalized)) return entry.answer;
  }

  return "I can answer any question about SpendWise. Try asking how to add expenses, set a budget, create goals, or view insights.";
}

if (assistantToggleBtn && assistantChat) {
  assistantToggleBtn.addEventListener("click", () => {
    const isHidden = assistantChat.classList.toggle("hidden");
    assistantToggleBtn.setAttribute("aria-expanded", String(!isHidden));
    if (!isHidden && assistantInput) {
      assistantInput.focus();
    }
  });
}

if (assistantForm) {
  assistantForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = assistantInput?.value.trim();
    if (!question) return;
    processAssistantQuestion(question);
  });
}

window.addEventListener("beforeunload", () => {
  authState.currentUserId = null;
  saveAuthState();
});



function roundCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatCurrency(value, digits = 0) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function getThemeValue(name, fallback) {
  return getComputedStyle(document.body).getPropertyValue(name).trim() || fallback;
}

function formatShortCurrency(value) {
  const digits = Number.isInteger(value) ? 0 : 2;
  return formatCurrency(value, digits);
}

function formatDate(dateString) {
  return dateString;
}

function isSameMonth(dateString, baseDate = APP_TODAY) {
  const date = new Date(dateString);
  return date.getFullYear() === baseDate.getFullYear() && date.getMonth() === baseDate.getMonth();
}

function isSameWeek(dateString, baseDate = APP_TODAY) {
  const date = new Date(dateString);
  const weekStart = new Date(baseDate);
  weekStart.setDate(baseDate.getDate() - baseDate.getDay());
  weekStart.setHours(0, 0, 0, 0);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);
  return date >= weekStart && date < weekEnd;
}

function getWeekKey(baseDate = APP_TODAY) {
  const date = new Date(baseDate);
  const weekStart = new Date(date);
  weekStart.setDate(date.getDate() - date.getDay());
  weekStart.setHours(0, 0, 0, 0);
  return weekStart.toISOString().slice(0, 10);
}

function sumBy(items, accessor) {
  return items.reduce((sum, item) => sum + accessor(item), 0);
}

function getCurrentMonthExpenses() {
  return appState.expenses.filter((expense) => isSameMonth(expense.date));
}

function getCurrentMonthIncome() {
  return appState.incomes.filter((income) => isSameMonth(income.date));
}

function groupTotals(items, field) {
  return items.reduce((accumulator, item) => {
    accumulator[item[field]] = roundCurrency((accumulator[item[field]] || 0) + item.amount);
    return accumulator;
  }, {});
}

function computeMetrics() {
  const monthlyExpenses = getCurrentMonthExpenses();
  const monthlyIncome = getCurrentMonthIncome();
  const monthlyExpenseTotal = roundCurrency(sumBy(monthlyExpenses, (expense) => expense.amount));
  const monthlyIncomeTotal = roundCurrency(sumBy(monthlyIncome, (income) => income.amount));
  const currentBalance = roundCurrency(monthlyIncomeTotal - monthlyExpenseTotal);
  const currentExpenseTotals = groupTotals(monthlyExpenses, "category");
  const currentIncomeTotals = groupTotals(monthlyIncome, "source");
  const weeklySpend = roundCurrency(sumBy(monthlyExpenses.filter((expense) => isSameWeek(expense.date)), (expense) => expense.amount));
  const goalsSaved = roundCurrency(sumBy(appState.goals, (goal) => goal.currentAmount));
  const goalsTarget = roundCurrency(sumBy(appState.goals, (goal) => goal.targetAmount));
  const trackedExpenseDays = Array.from(new Set(monthlyExpenses.map((expense) => expense.date)));

  return {
    monthlyExpenses,
    monthlyIncome,
    monthlyExpenseTotal,
    monthlyIncomeTotal,
    currentBalance,
    currentExpenseTotals,
    currentIncomeTotals,
    weeklySpend,
    goalsSaved,
    goalsTarget,
    trackedExpenseDays,
  };
}

function computeAverageSavings() {
  const history = appState.settings?.monthlyHistory || { spending: [], income: [] };
  const months = Math.min(history.spending.length, history.income.length);
  if (!months) return 0;

  const totals = Array.from({ length: months }, (_, index) =>
    roundCurrency((history.income[index] || 0) - (history.spending[index] || 0)),
  );
  const positiveTotals = totals.filter((value) => value !== 0);
  if (!positiveTotals.length) return roundCurrency(totals.reduce((sum, value) => sum + value, 0) / Math.max(months, 1));
  return roundCurrency(positiveTotals.reduce((sum, value) => sum + value, 0) / positiveTotals.length);
}

function getHomeAccountStatus(metrics) {
  const currentUser = getCurrentUser();
  const firstName = String(currentUser?.name || "there").trim().split(/\s+/)[0] || "there";
  const averageSavings = computeAverageSavings();
  const topCategory = getTopCategory(metrics.currentExpenseTotals) || "expenses";
  const completedGoal = appState.goals.find((goal) => goal.currentAmount >= goal.targetAmount);
  const nextGoal = appState.goals
    .filter((goal) => goal.currentAmount < goal.targetAmount)
    .sort((a, b) => (a.targetDate || "").localeCompare(b.targetDate || ""))[0];
  const hasAnyData = metrics.monthlyExpenses.length || metrics.monthlyIncome.length || appState.goals.length;

  if (!hasAnyData) {
    return {
      tone: "empty",
      icon: "+",
      label: "Set up your account",
      title: `Welcome, ${firstName}`,
      text: "Add your first income, expense, or savings goal so SpendWise can show a personal money status here.",
    };
  }

  if (completedGoal) {
    return {
      tone: "success",
      icon: "*",
      label: "Goal completed",
      title: `${completedGoal.name} is funded`,
      text: `You saved ${formatCurrency(completedGoal.currentAmount, 0)} toward this goal. Pick another target or add a new goal to keep the momentum going.`,
    };
  }

  if (!metrics.monthlyIncomeTotal && metrics.monthlyExpenseTotal) {
    return {
      tone: "warning",
      icon: "!",
      label: "Income needed",
      title: "Log your income",
      text: `You tracked ${formatCurrency(metrics.monthlyExpenseTotal, 0)} in expenses this month, but no income yet. Add income to calculate your real balance.`,
    };
  }

  if (metrics.currentBalance < 0) {
    return {
      tone: "danger",
      icon: "!",
      label: "Watch your spending",
      title: "Budget needs attention",
      text: `You are over budget by ${formatCurrency(Math.abs(metrics.currentBalance), 0)} this month. Try trimming ${topCategory} or adding income to recover.`,
    };
  }

  if (nextGoal && averageSavings > 0) {
    const monthsToGoal = Math.max(1, Math.ceil((nextGoal.targetAmount - nextGoal.currentAmount) / averageSavings));
    return {
      tone: "positive",
      icon: "^",
      label: "Keep it up",
      title: "You're doing great",
      text: `You're saving ${formatCurrency(averageSavings, 0)} per month on average. At this rate, you'll reach your ${nextGoal.name} goal in ${monthsToGoal} more month${monthsToGoal > 1 ? "s" : ""}.`,
    };
  }

  if (metrics.currentBalance > 0) {
    return {
      tone: "positive",
      icon: "^",
      label: "Healthy balance",
      title: `${formatCurrency(metrics.currentBalance, 0)} available`,
      text: "You have money left after this month's spending. Add it to a savings goal or keep it as a buffer.",
    };
  }

  return {
    tone: "neutral",
    icon: "-",
    label: "Balanced month",
    title: "Income and expenses match",
    text: "Your account is currently even for the month. Add more transactions to keep this status accurate.",
  };
}

function renderHomeStatusBanner(metrics) {
  if (!homeStatusBanner) return;

  const status = getHomeAccountStatus(metrics);
  homeStatusBanner.className = `home-status-banner panel-card status-${status.tone}`;
  homeStatusBanner.replaceChildren();

  const icon = document.createElement("span");
  icon.className = "status-banner-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = status.icon;

  const copy = document.createElement("div");
  copy.className = "status-banner-copy";

  const label = document.createElement("span");
  label.className = "status-banner-label";
  label.textContent = status.label;

  const title = document.createElement("strong");
  title.textContent = status.title;

  const text = document.createElement("p");
  text.textContent = status.text;

  copy.append(label, title, text);
  homeStatusBanner.append(icon, copy);
}

function renderGoalsTip(metrics) {
  if (!goalsTipCard || !goalsTipLabel || !goalsTipTitle || !goalsTipText) return;

  const status = getHomeAccountStatus(metrics);
  goalsTipCard.classList.remove("status-positive", "status-success", "status-warning", "status-danger", "status-empty", "status-neutral");
  goalsTipCard.classList.add(`status-${status.tone}`);
  goalsTipLabel.textContent = status.label;
  goalsTipTitle.textContent = status.title;
  goalsTipText.textContent = status.text;
}

function renderAll() {
  appState = applyWeeklyBudgetReset(appState);
  const metrics = computeMetrics();
  renderHome(metrics);
  renderExpensesPage(metrics);
  renderAddPage(metrics);
  renderGoals(metrics);
  renderInsights(metrics);
  renderForecast(metrics);
  renderAchievements(metrics);
  saveState();
}

function getConsecutiveStreak(days) {
  const daySet = new Set(days);
  let streak = 0;
  for (let offset = 0; offset < 14; offset += 1) {
    const checkDate = new Date(APP_TODAY);
    checkDate.setDate(checkDate.getDate() - offset);
    const key = checkDate.toISOString().slice(0, 10);
    if (daySet.has(key)) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

function renderAchievements(metrics) {
  if (!achievementItems.length) return;

  const achievementStatus = {
    firstSaved: metrics.goalsSaved >= 100,
    sevenDayStreak: getConsecutiveStreak(metrics.trackedExpenseDays) >= 7,
    budgetMaster: metrics.monthlyIncomeTotal > 0 && metrics.monthlyExpenseTotal <= metrics.monthlyIncomeTotal * 0.7,
    goalCrusher: appState.goals.some((goal) => goal.currentAmount >= goal.targetAmount),
    savingsPro: metrics.goalsSaved >= 1000,
  };

  achievementItems.forEach((item) => {
    const key = item.dataset.achievement;
    if (achievementStatus[key]) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
}


function renderHome(metrics) {
  const lastMonthExpenseTotal = sumBy(Object.values(appState.settings.lastMonthCategoryTotals), (value) => value);
  const expenseDiff = roundCurrency(metrics.monthlyExpenseTotal - lastMonthExpenseTotal);
  const savingsRate = metrics.monthlyIncomeTotal
    ? roundCurrency(((metrics.monthlyIncomeTotal - metrics.monthlyExpenseTotal) / metrics.monthlyIncomeTotal) * 100)
    : 0;

  if (monthlyExpensesValue) monthlyExpensesValue.textContent = formatCurrency(metrics.monthlyExpenseTotal, 0);
  if (monthlyExpensesCaption) {
    const direction = expenseDiff >= 0 ? "+" : "-";
    monthlyExpensesCaption.textContent = `${direction} ${formatCurrency(Math.abs(expenseDiff), 0)} vs last month`;
  }

  if (monthlyIncomeValue) monthlyIncomeValue.textContent = formatCurrency(metrics.monthlyIncomeTotal, 0);
  if (monthlyIncomeCaption) monthlyIncomeCaption.textContent = `Savings rate ${savingsRate.toFixed(1)}%`;

  if (currentBalanceValue) {
    currentBalanceValue.innerHTML = `${formatCurrency(metrics.currentBalance, 0)} <span class="balance-state" id="currentBalanceState">${metrics.currentBalance >= 0 ? "Available" : "Over budget"}</span>`;
  }
  if (currentBalanceNote) {
    currentBalanceNote.textContent =
      metrics.currentBalance >= 0
        ? `Bunny boost: you are on track to save ${formatCurrency(metrics.currentBalance, 0)} this month.`
        : `Bunny alert: you are ${formatCurrency(Math.abs(metrics.currentBalance), 0)} over budget this month. Trim a few expenses to recover.`;
  }

  renderHomeStatusBanner(metrics);

  if (expenseDonutLabel) {
    expenseDonutLabel.innerHTML = `${formatCurrency(metrics.monthlyExpenseTotal, 0).replace("$", "$")}<br /><span>Total</span>`;
  }
  if (incomeDonutLabel) {
    incomeDonutLabel.innerHTML = `${formatCurrency(metrics.monthlyIncomeTotal, 0).replace("$", "$")}<br /><span>Total</span>`;
  }

  renderExpenseBars(metrics.currentExpenseTotals, metrics.monthlyExpenseTotal);
  renderIncomeBars(metrics.currentIncomeTotals, metrics.monthlyIncomeTotal);
  drawDonutChart(expenseChart, Object.values(metrics.currentExpenseTotals), buildColorList(metrics.currentExpenseTotals, CATEGORY_META));
  drawDonutChart(incomeChart, Object.values(metrics.currentIncomeTotals), buildColorList(metrics.currentIncomeTotals, INCOME_META));
}

function buildColorList(totals, metaMap) {
  return Object.keys(totals).map((key) => metaMap[key]?.color || "#7c5cff");
}

function renderExpenseBars(categoryTotals, total) {
  if (!expenseBars) return;
  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  expenseBars.innerHTML = topCategories
    .map(([category, value]) => {
      const meta = CATEGORY_META[category] || CATEGORY_META.Food;
      const percent = total ? (value / total) * 100 : 0;
      return `
        <article class="breakdown-item">
          <div class="bar-top">
            <div class="bar-meta">
              <span class="bar-avatar" style="background:${meta.background}; color:${meta.color};">${meta.icon}</span>
              <div>
                <p class="bar-title">${category}</p>
                <p class="bar-subtitle">${formatCurrency(value, 0)}</p>
              </div>
            </div>
            <span class="bar-percent">${percent.toFixed(1)}%</span>
          </div>
          <div class="bar-progress">
            <span class="bar-progress-fill animate-fill" data-width="${percent.toFixed(1)}%" style="background:${meta.color};"></span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderIncomeBars(sourceTotals, total) {
  if (!incomeBars) return;
  const sources = Object.entries(sourceTotals).sort((a, b) => b[1] - a[1]);
  incomeBars.innerHTML = sources
    .map(([source, value]) => {
      const meta = INCOME_META[source] || INCOME_META.Other;
      const percent = total ? (value / total) * 100 : 0;
      const fillStyle = meta.fillClass ? "" : `style="background:${meta.color};"`;
      const fillClass = meta.fillClass ? `income-fill ${meta.fillClass}` : "income-fill";
      return `
        <article class="income-item">
          <div class="income-label">
            <div class="income-meta">
              <span class="income-avatar" style="background:${meta.background}; color:${meta.color};">${meta.icon}</span>
              <div>
                <p class="bar-title">${source}</p>
                <p class="bar-subtitle">${formatCurrency(value, 0)}</p>
              </div>
            </div>
            <span class="bar-percent">${percent.toFixed(1)}%</span>
          </div>
          <div class="income-line">
            <span class="${fillClass} animate-fill" data-width="${percent.toFixed(1)}%" ${fillStyle}></span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderExpensesPage(metrics) {
  if (transactionsList) {
    const latestExpenses = [...appState.expenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    transactionsList.innerHTML = latestExpenses
      .map((expense) => {
        const meta = CATEGORY_META[expense.category] || CATEGORY_META.Food;
        return `
          <article class="transaction-item">
            <div class="transaction-icon" style="background:${meta.background}; color:${meta.color};">${meta.icon}</div>
            <div class="transaction-content">
              <p class="transaction-title">${expense.title}</p>
              <p class="transaction-meta">${expense.category} - ${formatDate(expense.date)}</p>
            </div>
            <div class="transaction-amount">${formatShortCurrency(expense.amount)}</div>
          </article>
        `;
      })
      .join("");
  }

  if (weeklyBudgetInput) {
    weeklyBudgetInput.value = appState.settings.weeklyBudget;
  }
  if (weeklyCardHeading) {
    weeklyCardHeading.innerHTML = `${formatShortCurrency(metrics.weeklySpend)} <span class="budget-text">of ${formatCurrency(appState.settings.weeklyBudget, 0)} budget</span>`;
  }
  if (weeklyProgressFill) {
    const percent = appState.settings.weeklyBudget > 0 ? Math.min((metrics.weeklySpend / appState.settings.weeklyBudget) * 100, 100) : 0;
    weeklyProgressFill.dataset.width = `${percent.toFixed(0)}%`;
    weeklyProgressFill.style.width = `${percent.toFixed(0)}%`;
  }
  if (weeklyStatusNote) {
    const remaining = roundCurrency(appState.settings.weeklyBudget - metrics.weeklySpend);
    weeklyStatusNote.textContent =
      remaining >= 0
        ? `You have ${formatShortCurrency(remaining)} left on this week's bunny trail.`
        : `Bunny alert: you are ${formatShortCurrency(Math.abs(remaining))} over your weekly budget.`;
  }
}

function renderAddPage(metrics) {
  if (summaryCounterValues[0]) summaryCounterValues[0].textContent = metrics.monthlyExpenses.length.toString();
  if (summaryCounterValues[1]) summaryCounterValues[1].textContent = metrics.monthlyIncome.length.toString();
  if (summaryCounterValues[2]) summaryCounterValues[2].textContent = appState.goals.length.toString();
}

function renderGoals(metrics) {
  renderGoalsTip(metrics);

  if (goalSummaryAmount) goalSummaryAmount.textContent = formatCurrency(metrics.goalsSaved, 0);
  if (goalSummaryFill && goalSummaryPercent && goalSummaryNote) {
    const progress = metrics.goalsTarget ? Math.min((metrics.goalsSaved / metrics.goalsTarget) * 100, 100) : 0;
    goalSummaryFill.dataset.width = `${progress.toFixed(0)}%`;
    goalSummaryFill.style.width = `${progress.toFixed(0)}%`;
    goalSummaryPercent.textContent = `${progress.toFixed(0)}%`;
    goalSummaryNote.innerHTML = `<span class="goal-status-icon" aria-hidden="true">🎉</span>${formatCurrency(Math.max(metrics.goalsTarget - metrics.goalsSaved, 0), 0)} left to reach all your goals!`;
  }

  if (!goalList) return;
  goalList.innerHTML = appState.goals
    .map((goal) => {
      const meta = GOAL_META[goal.category] || GOAL_META.Other;
      const progress = goal.targetAmount ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
      const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
      return `
        <article class="goal-card">
          <div class="goal-card-title">
            <div class="goal-main">
              <div class="goal-badge ${meta.badgeClass}" aria-hidden="true">
                <svg viewBox="0 0 24 24" role="presentation">${meta.iconPath}</svg>
              </div>
              <div>
                <p class="goal-title">${goal.name}</p>
                <p class="goal-meta">Target: ${formatGoalDate(goal.targetDate)}</p>
              </div>
            </div>
            <div class="goal-value goal-value-strong">${formatCurrency(goal.currentAmount, 0)}<br /><span>of ${formatCurrency(goal.targetAmount, 0)}</span></div>
          </div>
          <div class="goal-stats-row">
            <span>${progress.toFixed(0)}% complete</span>
            <span>${formatCurrency(remaining, 0)} to go</span>
          </div>
          <div class="goal-progress-bar goal-progress-card">
            <div class="goal-progress-fill ${meta.badgeClass} animate-fill" data-width="${progress.toFixed(0)}%"></div>
          </div>
          <div class="goal-actions-row">
            <button class="goal-action-btn primary ${meta.buttonClass}" type="button" data-goal-id="${goal.id}" data-action="add-funds">Add Funds</button>
            <button class="goal-action-btn secondary" type="button" data-goal-id="${goal.id}" data-action="details">Details</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function formatGoalDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}

function renderInsights(metrics) {
  const labels = appState.settings.monthlyHistory.labels;
  const spendingHistory = [...appState.settings.monthlyHistory.spending];
  const incomeHistory = [...appState.settings.monthlyHistory.income];
  spendingHistory[spendingHistory.length - 1] = roundCurrency(metrics.monthlyExpenseTotal);
  incomeHistory[incomeHistory.length - 1] = roundCurrency(metrics.monthlyIncomeTotal);

  drawLineChart(insightsLineChart, labels, spendingHistory, incomeHistory);
  setupInsightsTrendHover(insightsLineChart, labels, spendingHistory, incomeHistory);

  const currentCategoryEntries = ["Food", "Shopping", "Bills", "Transport"].map((category) => metrics.currentExpenseTotals[category] || 0);
  const lastMonthEntries = ["Food", "Shopping", "Bills", "Transport"].map((category) => appState.settings.lastMonthCategoryTotals[category] || 0);
  drawBarChart(categoryChart, ["Food", "Shopping", "Bills", "Transport"], currentCategoryEntries, lastMonthEntries);
  setupCategoryChartHover(categoryChart, ["Food", "Shopping", "Bills", "Transport"], currentCategoryEntries, lastMonthEntries);
  renderSmartAdvice(metrics);
  renderSmartTip(metrics);
}

function formatForecastMonth(offset) {
  const date = new Date(APP_TODAY);
  date.setMonth(date.getMonth() + offset);
  return date.toLocaleString("en-US", { month: "short" });
}

function getForecastPredictions(metrics) {
  const history = (appState.settings?.monthlyHistory?.spending || []).filter((value) => typeof value === "number");
  const currentSpend = metrics.monthlyExpenseTotal;
  const averageSpend = history.length ? history.reduce((sum, value) => sum + value, 0) / history.length : currentSpend;
  const recentChange = history.length ? currentSpend - history[history.length - 1] : 0;
  const baseline = Math.max(0, (currentSpend + averageSpend) / 2);
  const confidenceBase = Math.round(Math.max(55, Math.min(92, 90 - Math.abs(recentChange) / Math.max(averageSpend, 1) * 30 - Math.max(0, 3 - history.length) * 6)));

  return [1, 2, 3].map((monthOffset, index) => {
    const trendScale = 1 + index * 0.05;
    const amount = roundCurrency(baseline + recentChange * 0.35 * trendScale);
    const confidence = Math.min(95, Math.max(50, confidenceBase - index * 5));

    return {
      month: formatForecastMonth(monthOffset),
      amount,
      confidence,
    };
  });
}

function renderForecast(metrics) {
  if (!forecastRows.length) return;
  const forecasts = getForecastPredictions(metrics);

  forecastRows.forEach((row, index) => {
    const forecast = forecasts[index] || forecasts[forecasts.length - 1];
    const monthEl = row.querySelector(".forecast-month");
    const confidenceEl = row.querySelector(".forecast-confidence");
    const amountEl = row.querySelector(".forecast-amount");
    const fillEl = row.querySelector(".forecast-progress-fill");

    if (!forecast || !monthEl || !confidenceEl || !amountEl || !fillEl) return;

    monthEl.textContent = forecast.month;
    confidenceEl.textContent = `${forecast.confidence}% confidence`;
    amountEl.innerHTML = `${formatCurrency(forecast.amount, 0)} <span>predicted spending</span>`;
    fillEl.dataset.width = `${forecast.confidence}%`;
    fillEl.style.width = `${forecast.confidence}%`;
  });
}

function renderSmartAdvice(metrics) {
  if (!adviceCard) return;
  const adviceItems = buildAdviceItems(metrics);
  adviceCard.innerHTML = adviceItems
    .map(
      (item) => `
        <div class="advice-row ${item.rowClass}">
          <div class="advice-icon ${item.iconClass}" aria-hidden="true">${item.icon}</div>
          <div class="advice-content">
            <p class="advice-title">${item.title}</p>
            <p class="advice-text">${item.text}</p>
            ${item.action ? `<button class="advice-chip ${item.chipClass}" type="button" data-advice-action="${item.action}">${item.label}</button>` : ""}
          </div>
        </div>
      `,
    )
    .join("");
}

function buildAdviceItems(metrics) {
  const categoryTotals = metrics.currentExpenseTotals;
  const diningSpend = categoryTotals.Dining || 0;
  const diningBudget = appState.settings.categoryBudgets.Dining || 0;
  const topCategory = getTopCategory(categoryTotals);
  const surplus = roundCurrency(metrics.monthlyIncomeTotal - metrics.monthlyExpenseTotal);
  const savingsPlan = appState.settings.savingsPlan || {};
  const transportLastMonth = appState.settings.lastMonthCategoryTotals.Transport || 0;
  const transportSaved = Math.max(transportLastMonth - (categoryTotals.Transport || 0), 0);
  const planCategory = savingsPlan.category || getPlanCategory(categoryTotals);
  const planSavings = Math.round((categoryTotals[planCategory] || 0) * 0.2);

  const items = [];
  items.push({
    rowClass: diningBudget && diningSpend <= diningBudget ? "green" : "positive",
    iconClass: diningBudget && diningSpend <= diningBudget ? "green" : "amber",
    icon: diningBudget && diningSpend <= diningBudget ? "✓" : "!",
    title: diningBudget ? "Dining budget active" : "Bunny spending alert",
    text: diningBudget
      ? `Dining is at ${formatCurrency(diningSpend, 0)} of your ${formatCurrency(diningBudget, 0)} budget this month.`
      : `Dining is ${formatCurrency(diningSpend, 0)} this month. Set a focused budget to keep meals under control.`,
    action: "set-dining-budget",
    label: diningBudget ? "Update dining budget" : "Set dining trail",
    chipClass: diningBudget && diningSpend <= diningBudget ? "green" : "amber",
  });

  items.push({
    rowClass: transportSaved > 0 ? "green" : "muted",
    iconClass: transportSaved > 0 ? "green" : "blue",
    icon: transportSaved > 0 ? "✓" : "✦",
    title: transportSaved > 0 ? "Smooth transport hop" : "Transport check",
    text: transportSaved > 0
      ? `You saved ${formatCurrency(transportSaved, 0)} on transportation compared with last month.`
      : `Transport is currently ${formatCurrency(categoryTotals.Transport || 0, 0)} this month. Keep it predictable with planned trips.`,
    action: null,
  });

  items.push({
    rowClass: "blue",
    iconClass: "purple",
    icon: "◔",
    title: savingsPlan.category ? "Savings plan active" : "Carrot-saving opportunity",
    text: savingsPlan.category
      ? `Your plan targets ${savingsPlan.reductionPercent}% less ${savingsPlan.category} spending, about ${formatCurrency(savingsPlan.targetSavings || 0, 0)} in savings.`
      : `Reducing ${planCategory.toLowerCase()} by 20% could save about ${formatCurrency(planSavings, 0)} this month.`,
    action: "create-plan",
    label: savingsPlan.category ? "Update plan" : "Create a plan",
    chipClass: "purple",
  });

  items.push({
    rowClass: "muted",
    iconClass: "blue",
    icon: "✦",
    title: surplus >= 0 ? "Predicted surplus" : "Budget recovery",
    text: surplus >= 0
      ? `You are projected to keep ${formatCurrency(surplus, 0)} after expenses. Consider adding part of it to your top savings goal.`
      : `You are ${formatCurrency(Math.abs(surplus), 0)} over income this month. Focus first on ${topCategory || "your largest category"}.`,
    action: surplus > 0 && appState.goals.length ? "auto-save" : null,
    label: "Auto-save",
    chipClass: "blue",
  });

  return items;
}

function renderSmartTip(metrics) {
  if (!smartTipText) return;
  const topCategory = getTopCategory(metrics.currentExpenseTotals);
  const weeklyRemaining = roundCurrency(appState.settings.weeklyBudget - metrics.weeklySpend);
  const savingsRate = metrics.monthlyIncomeTotal
    ? ((metrics.monthlyIncomeTotal - metrics.monthlyExpenseTotal) / metrics.monthlyIncomeTotal) * 100
    : 0;

  if (weeklyRemaining < 0) {
    smartTipText.textContent = `💡 Your weekly budget resets automatically each week. You are ${formatCurrency(Math.abs(weeklyRemaining), 0)} over this week, so keep new spending tight until the next reset.`;
  } else if (topCategory) {
    smartTipText.textContent = `💡 Your biggest category is ${topCategory}. A small 10-20% cut there would improve your savings faster than trimming smaller purchases.`;
  } else if (savingsRate > 20) {
    smartTipText.textContent = `💡 Strong month: your savings rate is ${savingsRate.toFixed(1)}%. Consider moving extra cash into your highest-priority goal.`;
  } else {
    smartTipText.textContent = "💡 Add expenses and income regularly so SpendWise can generate more accurate budget tips.";
  }
}

function getTopCategory(categoryTotals) {
  const topEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  return topEntry ? topEntry[0] : "";
}

function getPlanCategory(categoryTotals) {
  return ["Dining", "Entertainment", "Shopping", "Food", "Transport"].sort((a, b) => (categoryTotals[b] || 0) - (categoryTotals[a] || 0))[0] || "Dining";
}

function openDiningBudgetModal() {
  const metrics = computeMetrics();
  const diningSpend = metrics.currentExpenseTotals.Dining || 0;
  const currentBudget = appState.settings.categoryBudgets.Dining || Math.max(100, Math.ceil(diningSpend * 0.85));
  openModal("adviceAction");
  if (modalTitle) modalTitle.textContent = "Dining Budget";
  if (!adviceActionContent) return;

  adviceActionContent.innerHTML = `
    <div class="advice-action-head amber-soft">
      <div class="advice-icon amber" aria-hidden="true">!</div>
      <div>
        <p class="goal-modal-title">Set a focused dining limit</p>
        <p class="goal-modal-subtitle">Current dining spend is ${formatCurrency(diningSpend, 0)} this month.</p>
      </div>
    </div>
    <label class="field-label modal-desc-label" for="diningBudgetInput">Monthly Dining Budget</label>
    <input id="diningBudgetInput" class="modal-input" type="number" min="0" step="1" value="${currentBudget}" />
    <div class="advice-action-note">This budget is saved to your account and your tips will update automatically.</div>
    <button class="modal-submit advice-action-submit amber-action" type="button" data-advice-submit="dining-budget">Save Dining Budget</button>
  `;
}

function openSavingsPlanModal() {
  const metrics = computeMetrics();
  const category = getPlanCategory(metrics.currentExpenseTotals);
  const categorySpend = metrics.currentExpenseTotals[category] || 0;
  const targetSavings = Math.round(categorySpend * 0.2);
  openModal("adviceAction");
  if (modalTitle) modalTitle.textContent = "Savings Plan";
  if (!adviceActionContent) return;

  adviceActionContent.innerHTML = `
    <div class="advice-action-head purple-soft">
      <div class="advice-icon purple" aria-hidden="true">◔</div>
      <div>
        <p class="goal-modal-title">Reduce ${category} by 20%</p>
        <p class="goal-modal-subtitle">Estimated savings: ${formatCurrency(targetSavings, 0)} this month.</p>
      </div>
    </div>
    <div class="advice-plan-list">
      <div><span>1</span><p>Set a spending pause before non-essential ${category.toLowerCase()} purchases.</p></div>
      <div><span>2</span><p>Move the saved amount toward your highest-priority goal.</p></div>
      <div><span>3</span><p>Review progress from the Insights tab each week.</p></div>
    </div>
    <button class="modal-submit advice-action-submit purple-action" type="button" data-advice-submit="savings-plan" data-category="${category}" data-target="${targetSavings}">Activate Plan</button>
  `;
}

function saveDiningBudget() {
  const input = document.getElementById("diningBudgetInput");
  const budget = Math.max(0, Number(input?.value) || 0);
  appState.settings.categoryBudgets.Dining = budget;
  renderAll();
  showPage("insightsPage");
  closeModal();
}

function saveSavingsPlan(button) {
  appState.settings.savingsPlan = {
    category: button.dataset.category || "Dining",
    reductionPercent: 20,
    targetSavings: Number(button.dataset.target) || 0,
    createdAt: APP_TODAY.toISOString().slice(0, 10),
  };
  renderAll();
  showPage("insightsPage");
  closeModal();
}

function autoSaveSurplusToGoal() {
  const metrics = computeMetrics();
  const surplus = Math.max(metrics.monthlyIncomeTotal - metrics.monthlyExpenseTotal, 0);
  if (!surplus || !appState.goals.length) return;

  const goal = appState.goals
    .filter((entry) => entry.currentAmount < entry.targetAmount)
    .sort((a, b) => new Date(a.targetDate) - new Date(b.targetDate))[0];
  if (!goal) return;

  const contribution = Math.min(Math.round(surplus * 0.5), goal.targetAmount - goal.currentAmount);
  goal.currentAmount = roundCurrency(goal.currentAmount + contribution);
  renderAll();
  showPage("goalsPage");
}

function showPage(pageId) {
  pageSections.forEach((section) => {
    section.classList.toggle("active", section.id === pageId);
  });
  if (pageId !== "addPage") closeModal();
  runPageAnimations(pageId);
}

function runPageAnimations(pageId, metrics = computeMetrics()) {
  replaySectionEntrance(pageId);
  animatePageFills(pageId);

  if (pageId === "homePage") {
    animateDonutChart(expenseChart, Object.values(metrics.currentExpenseTotals), buildColorList(metrics.currentExpenseTotals, CATEGORY_META));
    animateDonutChart(incomeChart, Object.values(metrics.currentIncomeTotals), buildColorList(metrics.currentIncomeTotals, INCOME_META));
  }

  if (pageId === "insightsPage") {
    const labels = appState.settings.monthlyHistory.labels;
    const spendingHistory = [...appState.settings.monthlyHistory.spending];
    const incomeHistory = [...appState.settings.monthlyHistory.income];
    const categoryLabels = ["Food", "Shopping", "Bills", "Transport"];
    const currentCategoryEntries = categoryLabels.map((category) => metrics.currentExpenseTotals[category] || 0);
    const lastMonthEntries = categoryLabels.map((category) => appState.settings.lastMonthCategoryTotals[category] || 0);

    spendingHistory[spendingHistory.length - 1] = roundCurrency(metrics.monthlyExpenseTotal);
    incomeHistory[incomeHistory.length - 1] = roundCurrency(metrics.monthlyIncomeTotal);
    animateLineChart(insightsLineChart, labels, spendingHistory, incomeHistory);
    animateBarChart(categoryChart, categoryLabels, currentCategoryEntries, lastMonthEntries);
  }
}

function openModal(type) {
  modalType = type;
  modalPanels.forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== `${type}Modal`);
  });

  if (modalOverlay) modalOverlay.classList.remove("hidden");
  document.body.classList.add("modal-open");
  document.body.style.overflow = "hidden";

  if (modalCard) {
    modalCard.classList.toggle("expense-style", type === "expense");
    modalCard.classList.toggle("income-style", type === "income");
    modalCard.classList.toggle("goal-style", type === "goal");
    modalCard.classList.toggle("goal-funds-style", type === "goalFunds");
    modalCard.classList.toggle("goal-details-style", type === "goalDetails");
    modalCard.classList.toggle("advice-action-style", type === "adviceAction");
  }

  if (modalTitle && modalSubtitle) {
    const titles = {
      expense: "Add Expense",
      income: "Add Income",
      goal: "Add Savings Goal",
      goalFunds: "Add Funds",
      goalDetails: "Goal Details",
      adviceAction: "Smart Action",
    };
    modalTitle.textContent = titles[type] || "Add Expense";
    modalSubtitle.textContent = "";
    modalSubtitle.classList.add("hidden");
  }

  if (type !== "goalDetails") resetModalForm();
}

function closeModal() {
  if (modalOverlay) modalOverlay.classList.add("hidden");
  document.body.classList.remove("modal-open");
  document.body.style.overflow = "";

  if (modalCard) {
    modalCard.classList.remove("expense-style");
    modalCard.classList.remove("income-style");
    modalCard.classList.remove("goal-style");
    modalCard.classList.remove("goal-funds-style");
    modalCard.classList.remove("goal-details-style");
    modalCard.classList.remove("advice-action-style");
  }
  selectedGoalId = null;
}

function getActiveAmountDisplay() {
  const activePanel = document.querySelector(".modal-panel:not(.hidden)");
  return activePanel ? activePanel.querySelector(".modal-amount") : null;
}

function updateModalAmount() {
  const amount = modalInput ? parseFloat(modalInput) : 0;
  const formatted = (modalType === "expense" || modalType === "income" || modalType === "goal") && Number.isInteger(amount)
    ? formatCurrency(amount, 0)
    : formatCurrency(amount, 2);
  const display = getActiveAmountDisplay();
  if (display) display.textContent = formatted;
}

function setModalInput(value) {
  if (value === "." && modalInput.includes(".")) return;
  if (modalInput.length >= 10) return;
  if (modalInput === "0" && value !== ".") {
    modalInput = value;
  } else {
    modalInput += value;
  }
  if (modalInput.startsWith("0") && !modalInput.startsWith("0.")) {
    modalInput = modalInput.replace(/^0+/, "");
  }
  if (modalInput === "") modalInput = "0";
  updateModalAmount();
}

function resetModalForm() {
  modalInput = "0";
  selectedOption = modalType === "income" ? "Salary" : modalType === "goal" ? "Travel" : "Food";
  updateModalAmount();
  modalOptionButtons.forEach((button) => {
    if (button.dataset.group === modalType) {
      button.classList.toggle("active", button.dataset.value === selectedOption);
    } else {
      button.classList.remove("active");
    }
  });
  if (goalNameInput) goalNameInput.value = "";
  if (goalDateInput) goalDateInput.value = "";
  if (incomeDescriptionInput) incomeDescriptionInput.value = "";
}

function getGoalById(goalId) {
  return appState.goals.find((goal) => goal.id === goalId) || null;
}

function openGoalFundsModal(goalId) {
  const goal = getGoalById(goalId);
  if (!goal) return;
  selectedGoalId = goalId;
  openModal("goalFunds");
  renderGoalFundsSummary(goal);
}

function renderGoalFundsSummary(goal) {
  if (!goalFundsSummary) return;
  const progress = goal.targetAmount ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
  const meta = GOAL_META[goal.category] || GOAL_META.Other;

  goalFundsSummary.innerHTML = `
    <div class="goal-modal-head">
      <div class="goal-badge ${meta.badgeClass}" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation">${meta.iconPath}</svg>
      </div>
      <div>
        <p class="goal-modal-title">${goal.name}</p>
        <p class="goal-modal-subtitle">${progress.toFixed(0)}% complete · ${formatCurrency(remaining, 0)} remaining</p>
      </div>
    </div>
    <div class="goal-modal-progress">
      <div class="goal-progress-bar">
        <div class="goal-progress-fill ${meta.badgeClass}" style="width:${progress.toFixed(0)}%"></div>
      </div>
      <span>${formatCurrency(goal.currentAmount, 0)} of ${formatCurrency(goal.targetAmount, 0)}</span>
    </div>
  `;
}

function openGoalDetailsModal(goalId) {
  const goal = getGoalById(goalId);
  if (!goal) return;
  selectedGoalId = goalId;
  openModal("goalDetails");
  renderGoalDetails(goal);
}

function renderGoalDetails(goal) {
  if (!goalDetailsContent) return;
  const progress = goal.targetAmount ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
  const meta = GOAL_META[goal.category] || GOAL_META.Other;

  goalDetailsContent.innerHTML = `
    <div class="goal-details-hero">
      <div class="goal-badge ${meta.badgeClass}" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation">${meta.iconPath}</svg>
      </div>
      <div>
        <p class="goal-modal-title">${goal.name}</p>
        <p class="goal-modal-subtitle">${goal.category} · Target ${formatGoalDate(goal.targetDate)}</p>
      </div>
    </div>
    <div class="goal-details-progress">
      <div class="goal-progress-bar">
        <div class="goal-progress-fill ${meta.badgeClass}" style="width:${progress.toFixed(0)}%"></div>
      </div>
      <strong>${progress.toFixed(0)}%</strong>
    </div>
    <div class="goal-details-grid">
      <div><span>Saved</span><strong>${formatCurrency(goal.currentAmount, 0)}</strong></div>
      <div><span>Target</span><strong>${formatCurrency(goal.targetAmount, 0)}</strong></div>
      <div><span>Remaining</span><strong>${formatCurrency(remaining, 0)}</strong></div>
      <div><span>Created</span><strong>${formatGoalDate(goal.createdAt)}</strong></div>
    </div>
  `;
}

function submitModalForm() {
  const amount = modalInput ? Number(modalInput) : 0;
  if (!amount || amount <= 0) {
    alert("Please enter a valid amount before saving.");
    return;
  }

  if (modalType === "expense") {
    appState.expenses.unshift({
      id: uid("expense"),
      title: `${selectedOption} expense`,
      category: selectedOption,
      amount: roundCurrency(amount),
      date: APP_TODAY.toISOString().slice(0, 10),
      description: "",
    });
  } else if (modalType === "income") {
    appState.incomes.unshift({
      id: uid("income"),
      source: selectedOption,
      amount: roundCurrency(amount),
      date: APP_TODAY.toISOString().slice(0, 10),
      description: incomeDescriptionInput ? incomeDescriptionInput.value.trim() : "",
    });
  } else if (modalType === "goal") {
    const goalName = goalNameInput ? goalNameInput.value.trim() : "";
    const goalDate = goalDateInput && goalDateInput.value ? goalDateInput.value : APP_TODAY.toISOString().slice(0, 10);
    appState.goals.push({
      id: uid("goal"),
      category: selectedOption,
      name: goalName || `${selectedOption} Goal`,
      targetAmount: roundCurrency(amount),
      currentAmount: 0,
      targetDate: goalDate,
      createdAt: APP_TODAY.toISOString().slice(0, 10),
    });
  } else if (modalType === "goalFunds") {
    const goal = getGoalById(selectedGoalId);
    if (!goal) return;
    goal.currentAmount = Math.min(goal.targetAmount, roundCurrency(goal.currentAmount + amount));
  }

  renderAll();
  if (modalType === "goalFunds") showPage("goalsPage");
  closeModal();
}

if (loginModeToggle) {
  loginModeToggle.addEventListener("click", () => setAuthMode("register"));
}

if (registerModeToggle) {
  registerModeToggle.addEventListener("click", () => setAuthMode("login"));
}

if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = registerName?.value.trim() || "";
    const email = registerEmail?.value.trim().toLowerCase() || "";
    const password = registerPassword?.value || "";
    const role = registerRole?.value || "";
    const gender = registerGender?.value || "Female";
    const birthday = registerBirthday?.value.trim() || "";

    if (!name || !email || !password || !role || !birthday) {
      if (registerMessage) {
        registerMessage.textContent = "Fill in all registration fields.";
        registerMessage.classList.remove("success");
      }
      return;
    }

    if (authState.users.some((user) => user.email === email)) {
      if (registerMessage) {
        registerMessage.textContent = "That email is already registered.";
        registerMessage.classList.remove("success");
      }
      return;
    }

    const createdAt = APP_TODAY.toISOString().slice(0, 10);
    const newUser = normalizeUserRecord({
      id: uid("user"),
      name,
      email,
      password,
      role,
      gender,
      birthday,
      createdAt,
    });

    authState.users.push(newUser);
    authState.currentUserId = null;
    saveAuthState();
    initializeUserState(newUser.id);
    if (registerMessage) {
      registerMessage.textContent = "Registration complete. Please log in to verify your account.";
      registerMessage.classList.add("success");
    }
    registerForm.reset();
    setAuthMode("login");
    if (loginMessage) {
      loginMessage.textContent = "Registration complete. Please sign in with your new account.";
      loginMessage.classList.add("success");
    }
    updateAuthView();
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginEmail?.value.trim().toLowerCase() || "";
    const password = loginPassword?.value || "";
    const user = authState.users.find((entry) => entry.email === email && entry.password === password);

    if (!user) {
      if (loginMessage) {
        loginMessage.textContent = "Invalid email or password.";
        loginMessage.classList.remove("success");
      }
      return;
    }

    authState.currentUserId = user.id;
    saveAuthState();
    appState = loadState();
    applyTheme(loadTheme(user.id), false);
    renderAll();
    showPage("homePage");
    if (loginMessage) {
      loginMessage.textContent = "";
      loginMessage.classList.remove("success");
    }
    loginForm.reset();
    if (registerMessage) {
      registerMessage.textContent = "";
      registerMessage.classList.remove("success");
    }
    renderUserProfile();
    updateAuthView();
    showTutorialIfNeeded();
  });
}

if (tutorialNextBtn) {
  tutorialNextBtn.addEventListener("click", handleTutorialNext);
}

if (tutorialBackBtn) {
  tutorialBackBtn.addEventListener("click", handleTutorialBack);
}

if (tutorialSkipBtn) {
  tutorialSkipBtn.addEventListener("click", hideTutorial);
}

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    authState.currentUserId = null;
    saveAuthState();
    appState = createInitialState();
    if (userStatusPanel) userStatusPanel.classList.add("hidden");
    if (userStatusTrigger) {
      userStatusTrigger.classList.remove("is-open");
      userStatusTrigger.setAttribute("aria-expanded", "false");
    }
    if (loginForm) loginForm.reset();
    if (registerForm) registerForm.reset();
    applyTheme("light", false);
    setAuthMode("login");
    updateAuthView();
  });
}

if (passwordToggleButtons.length) {
  passwordToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.target;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      button.textContent = isHidden ? "🙈" : "👁";
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const pageId = button.dataset.page;
    if (!pageId) return;
    navButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    showPage(pageId);
  });
});

actionCards.forEach((button) => {
  button.addEventListener("click", () => {
    const actionType = button.dataset.action;
    if (actionType) openModal(actionType);
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

modalOptionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.group;
    const value = button.dataset.value || "";
    modalOptionButtons.forEach((item) => {
      if (item.dataset.group === group) item.classList.toggle("active", item === button);
    });
    selectedOption = value;
  });
});

modalKeyButtons.forEach((button) => {
  const value = button.dataset.value;
  const action = button.dataset.action;
  button.addEventListener("click", () => {
    if (action === "clear") {
      modalInput = "0";
      updateModalAmount();
    } else if (value) {
      setModalInput(value);
    }
  });
});

modalSubmitButtons.forEach((button) => {
  button.addEventListener("click", submitModalForm);
});

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest(".goal-action-btn");
  if (!actionButton) return;

  const goalId = actionButton.dataset.goalId;
  const action = actionButton.dataset.action;
  if (!goalId) return;

  if (action === "add-funds") openGoalFundsModal(goalId);
  if (action === "details") openGoalDetailsModal(goalId);
});

document.addEventListener("click", (event) => {
  const adviceButton = event.target.closest("[data-advice-action]");
  if (!adviceButton) return;

  const action = adviceButton.dataset.adviceAction;
  if (action === "set-dining-budget") openDiningBudgetModal();
  if (action === "create-plan") openSavingsPlanModal();
  if (action === "auto-save") autoSaveSurplusToGoal();
});

document.addEventListener("click", (event) => {
  const submitButton = event.target.closest("[data-advice-submit]");
  if (!submitButton) return;

  const action = submitButton.dataset.adviceSubmit;
  if (action === "dining-budget") saveDiningBudget();
  if (action === "savings-plan") saveSavingsPlan(submitButton);
});

if (goalDetailsDone) {
  goalDetailsDone.addEventListener("click", closeModal);
}

themeToggleButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    applyTheme(button.dataset.theme === "dark" ? "dark" : "light");
  });
});

if (userStatusTrigger && userStatusPanel) {
  userStatusTrigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const isHidden = userStatusPanel.classList.contains("hidden");
    userStatusPanel.classList.toggle("hidden", !isHidden);
    userStatusTrigger.classList.toggle("is-open", isHidden);
    userStatusTrigger.setAttribute("aria-expanded", String(isHidden));
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (userStatusTrigger.contains(target) || userStatusPanel.contains(target)) return;
    userStatusPanel.classList.add("hidden");
    userStatusTrigger.classList.remove("is-open");
    userStatusTrigger.setAttribute("aria-expanded", "false");
  });
}

if (weeklyBudgetInput) {
  weeklyBudgetInput.addEventListener("input", (event) => {
    appState.settings.weeklyBudget = Math.max(0, Number(event.target.value) || 0);
    appState.settings.defaultWeeklyBudget = appState.settings.weeklyBudget;
    appState.settings.weeklyBudgetWeekKey = getWeekKey(APP_TODAY);
    renderAll();
  });
}

if (weeklySettingsToggle && weeklySettingsPanel) {
  weeklySettingsToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isHidden = weeklySettingsPanel.classList.contains("hidden");
    weeklySettingsPanel.classList.toggle("hidden", !isHidden);
    weeklySettingsToggle.classList.toggle("is-open", isHidden);
    weeklySettingsToggle.setAttribute("aria-expanded", String(isHidden));
    if (isHidden && weeklyBudgetInput) weeklyBudgetInput.focus();
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (weeklySettingsPanel.contains(target) || weeklySettingsToggle.contains(target)) return;
    weeklySettingsPanel.classList.add("hidden");
    weeklySettingsToggle.classList.remove("is-open");
    weeklySettingsToggle.setAttribute("aria-expanded", "false");
  });
}

function drawLineChart(canvas, labels, datasetA, datasetB, progress = 1, hoverIndex = -1) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 44;
  const textColor = getThemeValue("--muted", "rgba(71, 87, 163, 0.5)");
  const gridColor = document.body.classList.contains("dark-mode") ? "rgba(223, 218, 255, 0.12)" : "rgba(71, 87, 163, 0.12)";
  const tooltipBg = getThemeValue("--surface-strong", "#ffffff");
  const strongText = getThemeValue("--text", "#111827");
  ctx.clearRect(0, 0, width, height);

  const maxValue = Math.max(...datasetA, ...datasetB, 2800);
  const xStep = (width - padding * 2) / (labels.length - 1);
  const chartHeight = height - padding * 2;

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = "12px Inter, system-ui";
  ctx.fillStyle = textColor;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding + (chartHeight / 4) * i;
    const value = Math.round(maxValue - (maxValue / 4) * i);
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
    ctx.fillText(value.toString(), padding - 10, y);
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  labels.forEach((label, index) => {
    const x = padding + xStep * index;
    ctx.fillText(label, x, height - padding + 16);
  });

  function getPoint(value, index) {
    const x = padding + xStep * index;
    const y = height - padding - (chartHeight * value) / maxValue;
    return { x, y };
  }

  function drawSmoothLine(values, color, progress) {
    const lineAlpha = 0.25 + progress * 0.75;
    const markerRadius = 4 + 3 * progress;
    const lineWidth = 3 + 1.5 * progress;

    ctx.save();
    ctx.globalAlpha = lineAlpha;
    ctx.beginPath();
    values.forEach((value, index) => {
      const { x, y } = getPoint(value, index);
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        const prev = getPoint(values[index - 1], index - 1);
        const midX = (prev.x + x) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, midX, (prev.y + y) / 2);
        ctx.quadraticCurveTo(midX, (prev.y + y) / 2, x, y);
      }
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = color;
    ctx.shadowBlur = 10 * progress;
    ctx.stroke();
    ctx.restore();

    values.forEach((value, index) => {
      const { x, y } = getPoint(value, index);
      ctx.save();
      ctx.globalAlpha = 0.35 + progress * 0.65;
      ctx.beginPath();
      ctx.arc(x, y, markerRadius, 0, Math.PI * 2);
      ctx.fillStyle = "white";
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    });
  }

  const chartProgress = Math.min(Math.max(progress, 0), 1);
  const clipWidth = padding + Math.max(1, (width - padding * 2) * chartProgress);
  ctx.save();
  ctx.beginPath();
  ctx.rect(padding - 10, 0, clipWidth - padding + 20, height);
  ctx.clip();
  drawSmoothLine(datasetA, "#ff7fa6", chartProgress);
  drawSmoothLine(datasetB, "#22c55e", chartProgress);
  ctx.restore();

  if (hoverIndex >= 0 && hoverIndex < labels.length) {
    const spendingPoint = getPoint(datasetA[hoverIndex], hoverIndex);
    const incomePoint = getPoint(datasetB[hoverIndex], hoverIndex);
    const tooltipWidth = 156;
    const tooltipHeight = 88;
    const tooltipX = Math.min(Math.max(spendingPoint.x - tooltipWidth / 2, padding + 12), width - padding - tooltipWidth - 12);
    const abovePoint = Math.min(spendingPoint.y, incomePoint.y);
    const tooltipY = Math.max(padding + 10, abovePoint - tooltipHeight - 18);

    ctx.strokeStyle = gridColor;
    ctx.fillStyle = tooltipBg;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, tooltipX, tooltipY, tooltipWidth, tooltipHeight, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = strongText;
    ctx.font = "600 14px Inter, system-ui";
    ctx.textAlign = "left";
    ctx.fillText(labels[hoverIndex], tooltipX + 16, tooltipY + 16);
    ctx.font = "13px Inter, system-ui";
    ctx.fillStyle = "#ec4899";
    ctx.fillText(`spending : ${datasetA[hoverIndex]}`, tooltipX + 16, tooltipY + 38);
    ctx.fillStyle = "#22c55e";
    ctx.fillText(`income : ${datasetB[hoverIndex]}`, tooltipX + 16, tooltipY + 58);
  }
}

function animateLineChart(canvas, labels, datasetA, datasetB, duration = 800) {
  if (!canvas) return;
  cancelChartAnimation(canvas);
  const start = performance.now();
  function step(timestamp) {
    const elapsed = timestamp - start;
    const eased = Math.min(elapsed / duration, 1);
    const progress = 1 - Math.pow(1 - eased, 3);
    drawLineChart(canvas, labels, datasetA, datasetB, progress);
    if (progress < 1) {
      chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
    } else {
      drawLineChart(canvas, labels, datasetA, datasetB, 1);
      chartAnimationFrames.delete(canvas);
    }
  }
  chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
}

function setupInsightsTrendHover(canvas, labels, datasetA, datasetB) {
  if (!canvas) return;
  const padding = 44;
  const chartWidth = canvas.width;
  const xStep = (chartWidth - padding * 2) / (labels.length - 1);
  let currentHoverIndex = -1;
  let animationFrameId = null;

  function getHoverIndex(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    let closestIndex = 0;
    let minDistance = Infinity;
    labels.forEach((_, index) => {
      const tickX = padding + xStep * index;
      const distance = Math.abs(x - tickX);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });
    return closestIndex;
  }

  function scheduleDraw(nextIndex) {
    if (currentHoverIndex === nextIndex) return;
    currentHoverIndex = nextIndex;
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animationFrameId = window.requestAnimationFrame(() => {
      drawLineChart(canvas, labels, datasetA, datasetB, 1, currentHoverIndex);
    });
  }

  canvas.onmousemove = (event) => scheduleDraw(getHoverIndex(event));
  canvas.onmouseleave = () => scheduleDraw(-1);
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
}

function drawBarChart(canvas, labels, valuesA, valuesB, hoverIndex = -1, progress = 1) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 18, right: 24, bottom: 34, left: 58 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxValue = Math.max(...valuesA, ...valuesB, 1000);
  const groupWidth = chartWidth / labels.length;
  const barWidth = Math.min(118, groupWidth * 0.38);
  const gap = 6;
  const textColor = getThemeValue("--muted", "rgba(115, 126, 157, 0.85)");
  const gridColor = document.body.classList.contains("dark-mode") ? "rgba(223, 218, 255, 0.16)" : "rgba(159, 171, 201, 0.45)";
  const tooltipBg = getThemeValue("--surface-strong", "#ffffff");
  const strongText = getThemeValue("--text", "#111827");

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, padding.top + chartHeight);
  ctx.lineTo(width - padding.right, padding.top + chartHeight);
  ctx.stroke();

  ctx.font = "12px Inter, system-ui";
  ctx.fillStyle = textColor;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  [0, 250, 500, 750, 1000].forEach((value) => {
    const y = padding.top + chartHeight - (value / 1000) * chartHeight;
    ctx.fillText(String(value), padding.left - 8, y);
  });

  function getGroupBounds(index) {
    return { x: padding.left + groupWidth * index, width: groupWidth };
  }

  function barProgressAt(index, offset) {
    const delay = 0.08 + index * 0.06 + offset * 0.04;
    const local = Math.min(1, Math.max(0, (progress - delay) / (1 - delay)));
    return Math.pow(local, 0.92);
  }

  function getBarMetrics(value, index, offset) {
    const groupX = padding.left + groupWidth * index;
    const totalBarsWidth = barWidth * 2 + gap;
    const barX = groupX + (groupWidth - totalBarsWidth) / 2 + offset;
    const barHeight = (value / maxValue) * chartHeight;
    return { x: barX, y: padding.top + chartHeight - barHeight, width: barWidth, height: barHeight };
  }

  if (hoverIndex >= 0) {
    const hoveredGroup = getGroupBounds(hoverIndex);
    ctx.fillStyle = "rgba(17, 24, 39, 0.18)";
    ctx.fillRect(hoveredGroup.x + 4, padding.top, hoveredGroup.width - 8, chartHeight);
  }

  labels.forEach((label, index) => {
    const currentFill = barProgressAt(index, 0);
    const previousFill = barProgressAt(index, 1);
    const currentBar = getBarMetrics(valuesA[index] * currentFill, index, 0);
    const previousBar = getBarMetrics(valuesB[index] * previousFill, index, barWidth + gap);

    ctx.save();
    ctx.shadowColor = "rgba(134, 83, 239, 0.18)";
    ctx.shadowBlur = 18 * currentFill;
    ctx.fillStyle = "#8653ef";
    drawRoundedRect(ctx, currentBar.x, currentBar.y, currentBar.width, currentBar.height, 8);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = "rgba(215, 192, 248, 0.16)";
    ctx.shadowBlur = 16 * previousFill;
    ctx.fillStyle = "#d7c0f8";
    drawRoundedRect(ctx, previousBar.x, previousBar.y, previousBar.width, previousBar.height, 8);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(label, padding.left + groupWidth * index + groupWidth / 2, padding.top + chartHeight + 6);
  });

  if (hoverIndex >= 0) {
    const hoveredGroup = getGroupBounds(hoverIndex);
    const tooltipWidth = 146;
    const tooltipHeight = 92;
    const tooltipX = Math.min(hoveredGroup.x + hoveredGroup.width * 0.56, width - padding.right - tooltipWidth);
    const tooltipY = padding.top + 58;
    ctx.fillStyle = tooltipBg;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, tooltipX, tooltipY, tooltipWidth, tooltipHeight, 14);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = strongText;
    ctx.font = "600 14px Inter, system-ui";
    ctx.fillText(labels[hoverIndex], tooltipX + 14, tooltipY + 12);
    ctx.font = "13px Inter, system-ui";
    ctx.fillStyle = "#7c3aed";
    ctx.fillText(`thisMonth : ${Math.round(valuesA[hoverIndex])}`, tooltipX + 14, tooltipY + 38);
    ctx.fillStyle = "#d3b7fb";
    ctx.fillText(`lastMonth : ${Math.round(valuesB[hoverIndex])}`, tooltipX + 14, tooltipY + 62);
  }
}

function setupCategoryChartHover(canvas, labels, valuesA, valuesB) {
  if (!canvas) return;
  const padding = { left: 58, right: 24 };
  const chartWidth = canvas.width - padding.left - padding.right;
  const groupWidth = chartWidth / labels.length;
  let hoverIndex = -1;

  const moveHandler = (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const nextIndex = x < padding.left || x > canvas.width - padding.right ? -1 : Math.floor((x - padding.left) / groupWidth);
    if (nextIndex === hoverIndex) return;
    hoverIndex = nextIndex >= 0 && nextIndex < labels.length ? nextIndex : -1;
    drawBarChart(canvas, labels, valuesA, valuesB, hoverIndex);
  };

  canvas.onmousemove = moveHandler;
  canvas.onmouseleave = () => {
    hoverIndex = -1;
    drawBarChart(canvas, labels, valuesA, valuesB, hoverIndex);
  };
}

function animateBarChart(canvas, labels, valuesA, valuesB, duration = 780) {
  if (!canvas) return;
  cancelChartAnimation(canvas);
  const start = performance.now();
  function step(timestamp) {
    const elapsed = timestamp - start;
    const eased = Math.min(elapsed / duration, 1);
    const progress = 1 - Math.pow(1 - eased, 3);
    drawBarChart(canvas, labels, valuesA, valuesB, -1, progress);
    if (progress < 1) {
      chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
    } else {
      chartAnimationFrames.delete(canvas);
    }
  }
  chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
}

function drawDonutChart(canvas, values, colors, progress = 1) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 24;
  const lineWidth = 36;
  const ringTrack = document.body.classList.contains("dark-mode") ? "rgba(223, 218, 255, 0.12)" : "rgba(71, 87, 163, 0.08)";
  const centerFill = getThemeValue("--surface-strong", "#fff");

  ctx.clearRect(0, 0, width, height);
  const total = values.reduce((sum, value) => sum + value, 0);

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = ringTrack;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.stroke();

  if (!total) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - lineWidth / 2, 0, Math.PI * 2);
    ctx.fillStyle = centerFill;
    ctx.fill();
    return;
  }

  let startAngle = -Math.PI / 2;
  let remaining = Math.max(progress, 0.015) * Math.PI * 2;
  values.forEach((value, index) => {
    const sliceAngle = (value / total) * Math.PI * 2;
    const drawAngle = Math.min(sliceAngle, remaining);
    if (drawAngle > 0) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + drawAngle);
      ctx.strokeStyle = colors[index] || "rgba(71, 87, 163, 0.15)";
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";
      ctx.stroke();
      remaining -= drawAngle;
    }
    startAngle += sliceAngle;
  });

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius - lineWidth / 2, 0, Math.PI * 2);
  ctx.fillStyle = centerFill;
  ctx.fill();
}

function animateDonutChart(canvas, values, colors, duration = 750) {
  if (!canvas) return;
  cancelChartAnimation(canvas);
  const start = performance.now();
  drawDonutChart(canvas, values, colors, 0.015);
  function step(timestamp) {
    const elapsed = timestamp - start;
    const eased = Math.min(elapsed / duration, 1);
    const progress = 1 - Math.pow(1 - eased, 3);
    drawDonutChart(canvas, values, colors, progress);
    if (progress < 1) {
      chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
    } else {
      chartAnimationFrames.delete(canvas);
    }
  }
  chartAnimationFrames.set(canvas, window.requestAnimationFrame(step));
}

function cancelChartAnimation(canvas) {
  const frameId = chartAnimationFrames.get(canvas);
  if (frameId) {
    cancelAnimationFrame(frameId);
    chartAnimationFrames.delete(canvas);
  }
}

function replaySectionEntrance(pageId) {
  const section = document.getElementById(pageId);
  if (!section) return;
  const animatedItems = section.querySelectorAll(":scope > section, .stat-card, .panel-card, .action-card, .transaction-item, .breakdown-item, .income-item, .summary-counter, .goal-card, .advice-row, .forecast-row");

  section.classList.remove("tab-replay");
  animatedItems.forEach((item) => item.classList.remove("tab-replay"));
  void section.offsetWidth;
  section.classList.add("tab-replay");
  animatedItems.forEach((item, index) => {
    item.style.animationDelay = `${Math.min(index * 35, 240)}ms`;
    item.classList.add("tab-replay");
  });
}

function animatePageFills(pageId) {
  fillAnimationTimers.forEach((timer) => clearTimeout(timer));
  fillAnimationTimers = [];

  const activeSection = document.getElementById(pageId);
  if (!activeSection) return;
  const bars = activeSection.querySelectorAll(".animate-fill");
  bars.forEach((bar, index) => {
    const targetWidth = bar.dataset.width || "0%";
    bar.style.width = "0";
    bar.style.transition = "none";
    void bar.offsetWidth;
    const timer = setTimeout(() => {
      bar.style.transition = "width 1.05s cubic-bezier(0.16, 1, 0.3, 1)";
      requestAnimationFrame(() => {
        bar.style.width = targetWidth;
      });
    }, 60 + index * 35);
    fillAnimationTimers.push(timer);
  });
}

resetModalForm();
applyTheme("light", false);
renderAll();
showPage("homePage");
setAuthMode(authState.users.length ? "login" : "register");
updateAuthView();
renderAssistantSuggestions();
