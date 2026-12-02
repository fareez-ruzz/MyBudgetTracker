import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowDownCircle,
  ArrowLeftRight,
  Banknote,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe,
  Landmark,
  Lock,
  LogOut,
  Moon,
  Plus,
  Receipt,
  Repeat,
  Save,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Target,
  TrainFront,
  Trash2,
  TrendingUp,
  User,
  Vault,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

const COPY = {
  bm: {
    eyebrow: 'KEWANGAN PERIBADI ANDA',
    nav: {
      overview: 'Ringkasan',
      income: 'Pendapatan',
      budget: 'Bajet',
      expenses: 'Belanja',
      recurring: 'Bil Tetap',
      savings: 'Simpanan & Tabung',
      accounts: 'Akaun',
      report: 'Laporan',
    },
    titles: {
      overview: 'Perancangan kewangan bermula di sini.',
      income: 'Pengurusan pendapatan',
      budget: 'Tetapan bajet bulanan',
      expenses: 'Perbelanjaan harian & tol',
      recurring: 'Bil berulang & komitmen',
      savings: 'Simpanan & Tabung Sasaran',
      accounts: 'Akaun, tabung & pindahan',
      report: 'Laporan kewangan bulanan',
    },
    authSub: 'Simpan rekod secara cloud dan akses dari telefon atau komputer.',
    usernameLabel: 'Nama Panggilan (Username)',
    usernamePlaceholder: 'cth. Fareez',
    loginBtn: 'Log masuk',
    signupBtn: 'Daftar akaun',
    logoutBtn: 'Log keluar',
    lightMode: 'Mod Siang',
    nightMode: 'Mod Malam',
    welcomeTitle: name => `Hai, ${name}! 👋`,
    welcomeSub: 'Selamat kembali ke My Budget Tracker.',
    welcomeCta: 'Mula Urus Bajet',
    totalBudget: 'jumlah bajet',
    spent: 'Dibelanjakan',
    available: 'Baki tersedia',
    needsLeft: 'Baki bajet keperluan',
    needsAlloc: 'Peruntukan keperluan',
    sweepBtn: amt => `Bawa lebihan (${amt}) ke tabung simpanan`,
    savingsAchieved: 'Simpanan dicapai (20%)',
    wantsLeft: 'Baki kehendak (10%)',
    unallocatedNeeds: 'Keperluan belum diagih',
    totalAccounts: 'Jumlah semua akaun',
    budgetHealth: 'Kesihatan bajet (70 / 10 / 20)',
    budgetHealthSub: 'Perbandingan penggunaan dan simpanan sebenar berbanding peruntukan bulan ini.',
    dailyLimitTitle: 'Had belanja harian',
    dailyLimitSub: 'Had cadangan sehari berdasarkan baki bajet keperluan + kehendak dan baki hari.',
    needsCategories: 'Kategori keperluan',
    needsCategoriesSub: 'Pantau perbelanjaan mengikut had bulanan',
    editAlloc: 'Ubah bajet',
    recentExpenses: 'Perbelanjaan terkini',
    noExpenses: 'Tiada perbelanjaan direkodkan lagi. Tambah transaksi pertama anda.',
  },
  en: {
    eyebrow: 'YOUR FINANCE AT A GLANCE',
    nav: {
      overview: 'Overview',
      income: 'Income',
      budget: 'Budget',
      expenses: 'Expenses',
      recurring: 'Recurring',
      savings: 'Savings & Goals',
      accounts: 'Accounts',
      report: 'Report',
    },
    titles: {
      overview: 'Good budgeting starts here.',
      income: 'Income management',
      budget: 'Monthly budget settings',
      expenses: 'Daily expenses & toll',
      recurring: 'Recurring bills & commitments',
      savings: 'Savings & Goal Tabung',
      accounts: 'Accounts, tabung & transfers',
      report: 'Monthly report',
    },
    authSub: 'Sync your records in the cloud and access from phone or laptop.',
    usernameLabel: 'Username',
    usernamePlaceholder: 'e.g. Fareez',
    loginBtn: 'Log in',
    signupBtn: 'Create account',
    logoutBtn: 'Log out',
    lightMode: 'Light Mode',
    nightMode: 'Night Mode',
    welcomeTitle: name => `Hi, ${name}! 👋`,
    welcomeSub: 'Welcome back to My Budget Tracker.',
    welcomeCta: 'Start Budgeting',
    totalBudget: 'total budget',
    spent: 'Spent',
    available: 'Available',
    needsLeft: 'Needs budget left',
    needsAlloc: 'Needs allocation',
    sweepBtn: amt => `Sweep surplus (${amt}) to savings tabung`,
    savingsAchieved: 'Savings achieved (20%)',
    wantsLeft: 'Wants left (10%)',
    unallocatedNeeds: 'Unallocated needs',
    totalAccounts: 'Total account balances',
    budgetHealth: 'Budget health (70 / 10 / 20)',
    budgetHealthSub: 'Actual spending and savings compared against this month’s allocation.',
    dailyLimitTitle: 'Daily spending limit',
    dailyLimitSub: 'Suggested daily allowance based on remaining needs + wants budget and days left.',
    needsCategories: 'Needs categories',
    needsCategoriesSub: 'Track against monthly limits',
    editAlloc: 'Edit allocation',
    recentExpenses: 'Recent expenses',
    noExpenses: 'No expenses recorded yet. Add your first transaction.',
  },
};

const safeNum = v => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const money = v =>
  'RM ' +
  safeNum(v).toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const currentMonth = () => todayStr().slice(0, 7);

const monthEnd = m => {
  const [y, mo] = m.split('-').map(Number);
  return new Date(y, mo, 0).getDate();
};

const prevMonthStr = m => {
  const [y, mo] = m.split('-').map(Number);
  const d = new Date(y, mo - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const advanceDueDate = (isoDate, freq) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (freq === 'weekly') {
    dt.setDate(dt.getDate() + 7);
  } else if (freq === 'yearly') {
    dt.setFullYear(dt.getFullYear() + 1);
  } else {
    const targetMonth = dt.getMonth() + 1;
    dt.setMonth(targetMonth);
    if (dt.getMonth() !== targetMonth % 12) {
      dt.setDate(0);
    }
  }
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
};

const getRecurringStatus = nextDue => {
  const today = todayStr();
  if (nextDue < today) return { code: 'overdue', label: 'OVERDUE' };
  const [ty, tm, td] = today.split('-').map(Number);
  const [ny, nm, nd] = nextDue.split('-').map(Number);
  const diffDays = Math.round((new Date(ny, nm - 1, nd) - new Date(ty, tm - 1, td)) / 86400000);
  if (diffDays === 0) return { code: 'due', label: 'DUE TODAY' };
  if (diffDays <= 5) return { code: 'due', label: `DUE IN ${diffDays}D` };
  return { code: 'upcoming', label: 'UPCOMING' };
};

const getCategoryMode = c => {
  if (c.calcMode) return c.calcMode;
  if (c.daily) return 'workdays';
  return 'fixed';
};

const computeCategoryBudget = (c, workdays, totalMonthDays) => {
  const mode = getCategoryMode(c);
  if (mode === 'workdays') return Number((safeNum(c.dailyAmount) * safeNum(workdays)).toFixed(2));
  if (mode === 'alldays') return Number((safeNum(c.dailyAmount) * safeNum(totalMonthDays)).toFixed(2));
  return safeNum(c.budget);
};

const defaultCategories = (dailyFood = 15, workdays = 23) => [
  { id: 'food', name: 'Makan', calcMode: 'workdays', daily: true, dailyAmount: dailyFood, budget: dailyFood * workdays },
  { id: 'toll', name: 'Tol', calcMode: 'fixed', dailyAmount: 0, budget: 100 },
  { id: 'petrol', name: 'Minyak', calcMode: 'fixed', dailyAmount: 0, budget: 200 },
  { id: 'bills', name: 'Bil & Utiliti', calcMode: 'fixed', dailyAmount: 0, budget: 300 },
];

const defaultBudget = m => ({
  month: m,
  income: 0,
  needsPct: 70,
  wantsPct: 10,
  savingsPct: 20,
  workdays: 23,
  categories: defaultCategories(15, 23),
});

const QUICK_PRESETS = [
  { label: 'Makan RM12', amount: 12, category: 'Makan', note: 'Makan harian', preferEwallet: false },
  { label: 'Makan RM15', amount: 15, category: 'Makan', note: 'Makan harian', preferEwallet: false },
  { label: 'Tol RM3.50 (TNG)', amount: 3.5, category: 'Tol', note: 'Tol harian', preferEwallet: true },
  { label: 'Minyak RM50', amount: 50, category: 'Minyak', note: 'Isi minyak', preferEwallet: false },
  { label: 'Kopi / Snacks RM8', amount: 8, category: 'Wants', note: 'Kopi / snek', preferEwallet: false },
];

const TNG_LOW_THRESHOLD = 20;
const MAX_ACCOUNTS = 10;

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('mbt_theme') || 'night');
  const [lang, setLang] = useState(() => localStorage.getItem('mbt_lang') || 'bm');
  const t = COPY[lang] || COPY.bm;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mbt_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mbt_lang', lang);
  }, [lang]);

  const toggleTheme = () => setTheme(th => (th === 'night' ? 'light' : 'night'));
  const toggleLang = () => setLang(l => (l === 'bm' ? 'en' : 'bm'));

  const [session, setSession] = useState(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authMsg, setAuthMsg] = useState('');

  // Welcome popup & username editor
  const [showWelcome, setShowWelcome] = useState(false);
  const [editingUsername, setEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState('');

  const [tab, setTab] = useState('overview');
  const [month, setMonth] = useState(currentMonth);
  const [budget, setBudget] = useState(() => defaultBudget(currentMonth()));
  const [savedBudget, setSavedBudget] = useState(false);
  const [budgetLoading, setBudgetLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');

  const [tx, setTx] = useState([]);
  const [prevStats, setPrevStats] = useState({ spent: 0, income: 0 });
  const [tng, setTng] = useState([]);
  const [savings, setSavings] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [accountEntries, setAccountEntries] = useState([]);
  const [transfers, setTransfers] = useState([]);

  // Add category
  const [newCat, setNewCat] = useState('');
  const [newCatMode, setNewCatMode] = useState('fixed');
  const [newCatBudget, setNewCatBudget] = useState('');

  // Expense form
  const [amount, setAmount] = useState('');
  const [expenseAccount, setExpenseAccount] = useState('');
  const [category, setCategory] = useState('Makan');
  const [date, setDate] = useState(todayStr);
  const [note, setNote] = useState('');

  // Expense filters & edit
  const [txSearch, setTxSearch] = useState('');
  const [txCategoryFilter, setTxCategoryFilter] = useState('all');
  const [calendarDate, setCalendarDate] = useState('');
  const [editingTx, setEditingTx] = useState(null);
  const [editTxForm, setEditTxForm] = useState({ amount: '', category: '', note: '', spent_on: '' });

  // Income form
  const [incSource, setIncSource] = useState('');
  const [incAmount, setIncAmount] = useState('');
  const [incAccount, setIncAccount] = useState('');
  const [incStatus, setIncStatus] = useState('received');
  const [incNote, setIncNote] = useState('');

  // Recurring form
  const [recTitle, setRecTitle] = useState('');
  const [recAmount, setRecAmount] = useState('');
  const [recFreq, setRecFreq] = useState('monthly');
  const [recDueDate, setRecDueDate] = useState(todayStr);
  const [recCategory, setRecCategory] = useState('Bil & Utiliti');
  const [recAccount, setRecAccount] = useState('');

  // Manual savings form
  const [saveType, setSaveType] = useState('deposit');
  const [saveAmount, setSaveAmount] = useState('');

  // Tabung Sasaran (Maybank Tabung style)
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalDate, setGoalDate] = useState('');
  const [goalInitial, setGoalInitial] = useState('');
  const [goalAddAmounts, setGoalAddAmounts] = useState({});

  // Accounts & transfer
  const [newAccName, setNewAccName] = useState('');
  const [newAccType, setNewAccType] = useState('bank');
  const [newAccBalance, setNewAccBalance] = useState('');
  const [fromAccount, setFromAccount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferNote, setTransferNote] = useState('');

  const [editingAccount, setEditingAccount] = useState(null);
  const [editAccountName, setEditAccountName] = useState('');
  const [editAccountBalance, setEditAccountBalance] = useState('');
  const [editAccountIsSavings, setEditAccountIsSavings] = useState(false);

  const displayName = useMemo(() => {
    if (!session?.user) return '';
    const metaName = session.user.user_metadata?.username?.trim();
    if (metaName) return metaName;
    return session.user.email?.split('@')[0] || 'User';
  }, [session]);

  // User-selected savings account IDs stored in user_metadata (fallback to first bank account)
  const savingsAccountIds = useMemo(() => {
    const saved = session?.user?.user_metadata?.savings_account_ids;
    if (Array.isArray(saved) && saved.length > 0) return saved;
    const firstBank = accounts.find(a => a.account_type === 'bank');
    return firstBank ? [firstBank.id] : [];
  }, [session, accounts]);

  // Tabung Goals stored in user_metadata
  const savingsGoals = useMemo(() => {
    const list = session?.user?.user_metadata?.savings_goals;
    return Array.isArray(list) ? list : [];
  }, [session]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session && !sessionStorage.getItem('mbt_welcomed')) {
        setShowWelcome(true);
        sessionStorage.setItem('mbt_welcomed', '1');
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === 'SIGNED_IN' && s) {
        setShowWelcome(true);
        sessionStorage.setItem('mbt_welcomed', '1');
      }
      if (event === 'SIGNED_OUT') {
        sessionStorage.removeItem('mbt_welcomed');
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadBudget(month);
      loadRecords(month);
      loadAccounts();
    }
  }, [session, month]);

  useEffect(() => {
    const curM = currentMonth();
    if (month === curM) {
      setDate(todayStr());
    } else {
      setDate(`${month}-01`);
    }
    setCalendarDate('');
  }, [month]);

  async function updateUserMeta(patch) {
    const { data, error } = await supabase.auth.updateUser({
      data: patch,
    });
    if (error) {
      setNotice(error.message);
      return false;
    }
    if (data?.user) {
      setSession(prev => (prev ? { ...prev, user: data.user } : prev));
    }
    return true;
  }

  async function saveUsername(e) {
    e.preventDefault();
    const clean = newUsername.trim();
    if (!clean || submitting) return;
    setSubmitting(true);
    const ok = await updateUserMeta({ username: clean });
    setSubmitting(false);
    if (ok) {
      setEditingUsername(false);
      setNotice(lang === 'bm' ? `Username dikemas kini kepada "${clean}".` : `Username updated to "${clean}".`);
    }
  }

  async function toggleSavingsAccountFlag(accId) {
    if (submitting) return;
    const exists = savingsAccountIds.includes(accId);
    const nextIds = exists
      ? savingsAccountIds.filter(id => id !== accId)
      : [...savingsAccountIds, accId];
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_account_ids: nextIds });
    setSubmitting(false);
    if (ok) {
      const accName = accounts.find(a => a.id === accId)?.name || 'Akaun';
      setNotice(
        !exists
          ? `${accName} ditandakan sebagai Tabung / Akaun Simpanan (20%).`
          : `${accName} dikeluarkan daripada senarai Akaun Simpanan (20%).`
      );
    }
  }

  async function addSavingsGoal(e) {
    e.preventDefault();
    if (submitting) return;
    const name = goalName.trim();
    const target = Number(goalTarget);
    const initial = safeNum(goalInitial);
    if (!name || !target || target <= 0 || !goalDate) {
      setNotice('Sila isi nama tabung, jumlah sasaran, dan tarikh sasaran.');
      return;
    }
    const newGoal = {
      id: 'goal_' + Date.now(),
      name,
      target,
      saved: initial,
      targetDate: goalDate,
    };
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_goals: [...savingsGoals, newGoal] });
    setSubmitting(false);
    if (ok) {
      setGoalName('');
      setGoalTarget('');
      setGoalDate('');
      setGoalInitial('');
      setNotice(`Tabung "${name}" (${money(target)}) berjaya dicipta!`);
    }
  }

  async function depositToGoal(goalId) {
    if (submitting) return;
    const amt = Number(goalAddAmounts[goalId]);
    if (!amt || amt <= 0) {
      setNotice('Masukkan amaun simpanan yang sah.');
      return;
    }
    const nextGoals = savingsGoals.map(g =>
      g.id === goalId ? { ...g, saved: Number((safeNum(g.saved) + amt).toFixed(2)) } : g
    );
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_goals: nextGoals });
    setSubmitting(false);
    if (ok) {
      setGoalAddAmounts(prev => ({ ...prev, [goalId]: '' }));
      setNotice(`Berjaya tambah ${money(amt)} ke dalam tabung sasaran!`);
    }
  }

  async function removeSavingsGoal(goalId) {
    if (submitting) return;
    const nextGoals = savingsGoals.filter(g => g.id !== goalId);
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_goals: nextGoals });
    setSubmitting(false);
    if (ok) {
      setNotice('Tabung sasaran telah dipadam.');
    }
  }

  async function loadBudget(m) {
    setBudgetLoading(true);
    const { data, error } = await supabase
      .from('monthly_budgets')
      .select('*')
      .eq('user_id', session.user.id)
      .eq('month', m)
      .maybeSingle();

    if (error) {
      setNotice('Budget settings: ' + error.message);
      setBudget(defaultBudget(m));
      setSavedBudget(false);
    } else if (data) {
      const wd = safeNum(data.workdays ?? 23);
      const daysInM = monthEnd(m);
      const rawCats = Array.isArray(data.categories) ? data.categories : defaultCategories(15, wd);
      setBudget({
        month: m,
        income: safeNum(data.income),
        needsPct: safeNum(data.needs_pct ?? 70),
        wantsPct: safeNum(data.wants_pct ?? 10),
        savingsPct: safeNum(data.savings_pct ?? 20),
        workdays: wd,
        categories: rawCats.map(c => ({
          ...c,
          calcMode: getCategoryMode(c),
          budget: computeCategoryBudget(c, wd, daysInM),
        })),
      });
      setSavedBudget(true);
    } else {
      setBudget(defaultBudget(m));
      setSavedBudget(false);
    }
    setBudgetLoading(false);
  }

  async function loadRecords(m) {
    setBusy(true);
    const uid = session.user.id;
    const first = m + '-01';
    const last = m + '-' + String(monthEnd(m)).padStart(2, '0');

    const pm = prevMonthStr(m);
    const prevFirst = pm + '-01';
    const prevLast = pm + '-' + String(monthEnd(pm)).padStart(2, '0');

    const [a, b, c, d, e, prevTxRes, prevTollRes, prevIncRes] = await Promise.all([
      supabase
        .from('transactions')
        .select('*')
        .eq('user_id', uid)
        .gte('spent_on', first)
        .lte('spent_on', last)
        .order('spent_on', { ascending: false }),
      supabase
        .from('tng_entries')
        .select('*')
        .eq('user_id', uid)
        .gte('entry_date', first)
        .lte('entry_date', last)
        .order('entry_date', { ascending: false }),
      supabase
        .from('savings_entries')
        .select('*')
        .eq('user_id', uid)
        .gte('entry_date', first)
        .lte('entry_date', last)
        .order('entry_date', { ascending: false }),
      supabase
        .from('income_entries')
        .select('*')
        .eq('user_id', uid)
        .gte('received_date', first)
        .lte('received_date', last)
        .order('received_date', { ascending: false }),
      supabase
        .from('recurring_rules')
        .select('*')
        .eq('user_id', uid)
        .order('next_due_date', { ascending: true }),
      supabase
        .from('transactions')
        .select('amount')
        .eq('user_id', uid)
        .gte('spent_on', prevFirst)
        .lte('spent_on', prevLast),
      supabase
        .from('tng_entries')
        .select('amount')
        .eq('user_id', uid)
        .eq('entry_type', 'toll')
        .gte('entry_date', prevFirst)
        .lte('entry_date', prevLast),
      supabase
        .from('income_entries')
        .select('amount')
        .eq('user_id', uid)
        .eq('status', 'received')
        .gte('received_date', prevFirst)
        .lte('received_date', prevLast),
    ]);

    setTx(a.data || []);
    setTng(b.data || []);
    setSavings(c.data || []);
    setIncomes(d.data || []);
    setRecurring(e.data || []);

    const pSpent =
      (prevTxRes.data || []).reduce((s, x) => s + safeNum(x.amount), 0) +
      (prevTollRes.data || []).reduce((s, x) => s + safeNum(x.amount), 0);
    const pInc = (prevIncRes.data || []).reduce((s, x) => s + safeNum(x.amount), 0);
    setPrevStats({ spent: pSpent, income: pInc });

    if (a.error || b.error || c.error || d.error || e.error) {
      setNotice((a.error || b.error || c.error || d.error || e.error).message);
    }
    setBusy(false);
  }

  async function loadAccounts() {
    const uid = session.user.id;

    const { data: existing, error: checkError } = await supabase
      .from('accounts')
      .select('id')
      .eq('user_id', uid)
      .limit(1);

    if (checkError) {
      setNotice('Accounts: ' + checkError.message);
      return;
    }

    if (!existing || existing.length === 0) {
      const seed = [
        { user_id: uid, name: 'Akaun Simpanan', account_type: 'bank', opening_balance: 388.33 },
        { user_id: uid, name: 'Akaun Perbelanjaan', account_type: 'bank', opening_balance: 1179.28 },
        { user_id: uid, name: 'TNG eWallet', account_type: 'ewallet', opening_balance: 171.76 },
        { user_id: uid, name: 'Cash / Wallet', account_type: 'cash', opening_balance: 50 },
      ];
      const { error: seedError } = await supabase.from('accounts').insert(seed);
      if (seedError) {
        setNotice('Accounts seed: ' + seedError.message);
        return;
      }
    }

    const [a, b, c] = await Promise.all([
      supabase.from('accounts').select('*').eq('user_id', uid).order('created_at'),
      supabase.from('account_entries').select('*').eq('user_id', uid),
      supabase.from('transfers').select('*').eq('user_id', uid).order('transfer_date', { ascending: false }),
    ]);

    if (a.error || b.error || c.error) {
      setNotice('Account loading: ' + (a.error || b.error || c.error).message);
      return;
    }

    const loadedAccounts = a.data || [];
    setAccounts(loadedAccounts);
    setAccountEntries(b.data || []);
    setTransfers(c.data || []);

    if (loadedAccounts.length) {
      const bankList = loadedAccounts.filter(x => x.account_type === 'bank');
      const defaultExpenseAcc = bankList[1]?.id || bankList[0]?.id || loadedAccounts[0].id;
      setExpenseAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : defaultExpenseAcc));
      setIncAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : defaultExpenseAcc));
      setRecAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : defaultExpenseAcc));
      setFromAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : loadedAccounts[0].id));
      setToAccount(prev =>
        loadedAccounts.some(x => x.id === prev) ? prev : loadedAccounts[1]?.id || loadedAccounts[0].id
      );
    }
  }

  async function auth(mode) {
    if (!supabase) {
      setAuthMsg('Cloud belum disambungkan. Semak fail .env.');
      return;
    }
    setAuthBusy(true);
    setAuthMsg('');
    const r =
      mode === 'signup'
        ? await supabase.auth.signUp({
            email,
            password,
            options: { data: { username: usernameInput.trim() || email.split('@')[0] } },
          })
        : await supabase.auth.signInWithPassword({ email, password });
    setAuthMsg(
      r.error?.message ||
        (mode === 'signup'
          ? lang === 'bm'
            ? 'Semak email untuk pengesahan akaun.'
            : 'Check your email to confirm your account.'
          : lang === 'bm'
          ? 'Berjaya log masuk.'
          : 'Signed in successfully.')
    );
    setAuthBusy(false);
  }

  const daysInSelectedMonth = monthEnd(month);

  // Auto-sync active recurring bills per category
  const activeRecurring = recurring.filter(r => r.active);
  const recurringByCategory = useMemo(() => {
    const map = {};
    activeRecurring.forEach(r => {
      const amt = safeNum(r.amount);
      const monthlyAmt = r.frequency === 'weekly' ? amt * 4 : r.frequency === 'yearly' ? amt / 12 : amt;
      map[r.category] = Number(((map[r.category] || 0) + monthlyAmt).toFixed(2));
    });
    return map;
  }, [activeRecurring]);

  // Effective categories (if recurring rules target a category, its budget auto-locks to recurring sum)
  const effectiveCategories = useMemo(() => {
    return budget.categories.map(c => {
      const recSum = recurringByCategory[c.name] || 0;
      const isAutoRecurring = recSum > 0;
      const effectiveBudget = isAutoRecurring
        ? recSum
        : computeCategoryBudget(c, budget.workdays, daysInSelectedMonth);
      return {
        ...c,
        isAutoRecurring,
        budget: effectiveBudget,
      };
    });
  }, [budget.categories, budget.workdays, daysInSelectedMonth, recurringByCategory]);

  const totalReceivedIncome = incomes
    .filter(x => x.status === 'received')
    .reduce((s, x) => s + safeNum(x.amount), 0);
  const totalExpectedIncome = incomes
    .filter(x => x.status === 'expected')
    .reduce((s, x) => s + safeNum(x.amount), 0);

  const needsLimit = (budget.income * budget.needsPct) / 100;
  const wantsLimit = (budget.income * budget.wantsPct) / 100;
  const savingsLimit = (budget.income * budget.savingsPct) / 100;
  const categoryTotal = effectiveCategories.reduce((s, c) => s + safeNum(c.budget), 0);
  const allocationError = categoryTotal > needsLimit + 0.001;

  const legacyTollSpent = tng
    .filter(x => x.entry_type === 'toll')
    .reduce((s, x) => s + safeNum(x.amount), 0);

  const spent = tx.reduce((s, x) => s + safeNum(x.amount), 0) + legacyTollSpent;
  const needsSpent =
    tx.filter(x => x.category !== 'Kehendak' && x.category !== 'Wants').reduce((s, x) => s + safeNum(x.amount), 0) +
    legacyTollSpent;
  const wantsSpent = tx
    .filter(x => x.category === 'Kehendak' || x.category === 'Wants')
    .reduce((s, x) => s + safeNum(x.amount), 0);
  const remaining = needsLimit - needsSpent;
  const overall = budget.income - spent;

  const categoryRows = effectiveCategories.map(c => ({
    ...c,
    used:
      tx.filter(x => x.category === c.name).reduce((s, x) => s + safeNum(x.amount), 0) +
      (['tol', 'toll'].includes(c.name.trim().toLowerCase()) ? legacyTollSpent : 0),
  }));

  const accountRows = accounts.map(a => ({
    ...a,
    isSavings: savingsAccountIds.includes(a.id),
    balance:
      safeNum(a.opening_balance) +
      accountEntries
        .filter(x => x.account_id === a.id)
        .reduce((sum, x) => sum + (x.entry_type === 'credit' ? 1 : -1) * safeNum(x.amount), 0),
  }));

  const tngAccountObj = accountRows.find(a => a.account_type === 'ewallet');
  const savingsAccountsList = accountRows.filter(a => a.isSavings);
  const primarySavingsAccount = savingsAccountsList[0] || accountRows[0];
  const tngBalance = tngAccountObj ? tngAccountObj.balance : 0;
  const totalSavingsAccountBalance = savingsAccountsList.reduce((s, a) => s + a.balance, 0);
  const totalAccountBalance = accountRows.reduce((sum, a) => sum + a.balance, 0);

  const monthTransfers = transfers.filter(t => t.transfer_date?.startsWith(month));

  const manualSavingsNet = savings.reduce(
    (s, x) => s + (x.entry_type === 'deposit' ? 1 : -1) * safeNum(x.amount),
    0
  );
  const transferToSavingsNet =
    monthTransfers
      .filter(t => savingsAccountIds.includes(t.to_account_id) && !savingsAccountIds.includes(t.from_account_id))
      .reduce((s, t) => s + safeNum(t.amount), 0) -
    monthTransfers
      .filter(t => savingsAccountIds.includes(t.from_account_id) && !savingsAccountIds.includes(t.to_account_id))
      .reduce((s, t) => s + safeNum(t.amount), 0);

  const monthlySavingsAchieved = Math.max(0, manualSavingsNet + transferToSavingsNet);
  const savingsProgressPct = savingsLimit > 0 ? Math.round((monthlySavingsAchieved / savingsLimit) * 100) : 0;

  const dueOrOverdueRecurring = activeRecurring.filter(r => {
    const st = getRecurringStatus(r.next_due_date);
    return st.code === 'overdue' || st.code === 'due';
  });
  const totalMonthlyCommitmentEst = activeRecurring.reduce((s, r) => {
    const amt = safeNum(r.amount);
    if (r.frequency === 'weekly') return s + amt * 4;
    if (r.frequency === 'yearly') return s + amt / 12;
    return s + amt;
  }, 0);

  function updateBudget(field, value) {
    setBudget(b => ({ ...b, [field]: value }));
    setSavedBudget(false);
  }

  function updateCategory(id, field, value) {
    setBudget(b => ({
      ...b,
      categories: b.categories.map(c => {
        if (c.id !== id) return c;
        const updated = {
          ...c,
          [field]: value,
          ...(field === 'calcMode' ? { daily: value === 'workdays' } : {}),
        };
        updated.budget = computeCategoryBudget(updated, b.workdays, daysInSelectedMonth);
        return updated;
      }),
    }));
    setSavedBudget(false);
  }

  function changeWorkdays(value) {
    const days = Math.max(0, Math.min(31, safeNum(value)));
    setBudget(b => ({
      ...b,
      workdays: days,
      categories: b.categories.map(c => ({
        ...c,
        budget: computeCategoryBudget(c, days, daysInSelectedMonth),
      })),
    }));
    setSavedBudget(false);
  }

  function addCategory() {
    const name = newCat.trim();
    if (!name) return;
    const id = 'cat_' + Date.now();
    const rate = safeNum(newCatBudget);
    const catObj = {
      id,
      name,
      calcMode: newCatMode,
      daily: newCatMode === 'workdays',
      dailyAmount: newCatMode !== 'fixed' ? rate : 0,
      budget: rate,
    };
    catObj.budget = computeCategoryBudget(catObj, budget.workdays, daysInSelectedMonth);
    setBudget(b => ({
      ...b,
      categories: [...b.categories, catObj],
    }));
    setNewCat('');
    setNewCatBudget('');
    setNewCatMode('fixed');
    setSavedBudget(false);
  }

  function removeCategory(id) {
    setBudget(b => ({ ...b, categories: b.categories.filter(c => c.id !== id) }));
    setSavedBudget(false);
  }

  async function saveBudget() {
    if (allocationError) {
      setNotice(`Allocation keperluan melebihi had ${money(needsLimit)}. Kurangkan kategori dahulu.`);
      return;
    }
    if (Math.abs(budget.needsPct + budget.wantsPct + budget.savingsPct - 100) > 0.001) {
      setNotice('Jumlah peratus mesti tepat 100%.');
      return;
    }
    setSubmitting(true);
    const payload = {
      user_id: session.user.id,
      month,
      income: safeNum(budget.income),
      needs_pct: safeNum(budget.needsPct),
      wants_pct: safeNum(budget.wantsPct),
      savings_pct: safeNum(budget.savingsPct),
      workdays: safeNum(budget.workdays),
      categories: effectiveCategories.map(({ isAutoRecurring, ...rest }) => rest),
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from('monthly_budgets').upsert(payload, { onConflict: 'user_id,month' });
    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }
    setSavedBudget(true);
    setNotice('Allocation ' + month + ' berjaya disimpan ke cloud.');
  }

  async function addAccount(e) {
    e.preventDefault();
    if (submitting) return;
    if (accounts.length >= MAX_ACCOUNTS) {
      setNotice(`Had maksimum ${MAX_ACCOUNTS} akaun/tabung telah dicapai.`);
      return;
    }
    const cleanName = newAccName.trim();
    const openBal = safeNum(newAccBalance);
    if (!cleanName) {
      setNotice('Sila masukkan nama bank atau tabung.');
      return;
    }

    const dbType = newAccType === 'savings_tabung' ? 'bank' : newAccType;
    setSubmitting(true);
    const { data, error } = await supabase
      .from('accounts')
      .insert({
        user_id: session.user.id,
        name: cleanName,
        account_type: dbType,
        opening_balance: openBal,
      })
      .select()
      .single();

    if (error) {
      setSubmitting(false);
      setNotice('Gagal menambah akaun: ' + error.message);
      return;
    }

    if (newAccType === 'savings_tabung' && data) {
      await updateUserMeta({ savings_account_ids: [...savingsAccountIds, data.id] });
    }

    setNewAccName('');
    setNewAccBalance('');
    setNewAccType('bank');
    setSubmitting(false);
    setNotice(`"${cleanName}" (${money(openBal)}) berjaya ditambah!`);
    loadAccounts();
  }

  async function removeAccount(acc) {
    if (submitting) return;
    if (accounts.length <= 1) {
      setNotice('Sekurang-kurangnya satu akaun mesti dikekalkan.');
      return;
    }
    const hasEntries = accountEntries.some(e => e.account_id === acc.id);
    if (hasEntries || Math.abs(acc.balance) > 0.001) {
      setNotice(
        `Akaun "${acc.name}" masih mempunyai baki atau sejarah rekod. Kosongkan baki / padam rekod berkaitan dahulu.`
      );
      return;
    }
    setSubmitting(true);
    const { error } = await supabase
      .from('accounts')
      .delete()
      .eq('id', acc.id)
      .eq('user_id', session.user.id);
    if (!error && savingsAccountIds.includes(acc.id)) {
      await updateUserMeta({ savings_account_ids: savingsAccountIds.filter(id => id !== acc.id) });
    }
    setSubmitting(false);
    if (error) {
      setNotice('Gagal memadam akaun: ' + error.message);
      return;
    }
    setNotice(`Akaun "${acc.name}" telah dipadam.`);
    loadAccounts();
  }

  async function addIncome(e) {
    e.preventDefault();
    if (submitting) return;
    const src = incSource.trim();
    const val = Number(incAmount);
    if (!src || !val || val <= 0 || !incAccount) {
      setNotice('Sila isi sumber pendapatan, amaun sah dan akaun penerima.');
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('income_entries')
      .insert({
        user_id: session.user.id,
        source_name: src,
        amount: val,
        received_date: date,
        account_id: incAccount,
        status: incStatus,
        note: incNote,
      })
      .select()
      .single();

    if (error) {
      setSubmitting(false);
      setNotice('Gagal simpan pendapatan: ' + error.message);
      return;
    }

    if (incStatus === 'received') {
      const { error: ledgerError } = await supabase.from('account_entries').insert({
        user_id: session.user.id,
        account_id: incAccount,
        amount: val,
        entry_type: 'credit',
        source_type: 'income',
        source_id: data.id,
        note: incNote ? `${src} · ${incNote}` : src,
        entry_date: date,
      });

      if (ledgerError) {
        await supabase.from('income_entries').delete().eq('id', data.id);
        setSubmitting(false);
        setNotice('Gagal kreditkan ke lejar akaun: ' + ledgerError.message);
        return;
      }
    }

    setIncSource('');
    setIncAmount('');
    setIncNote('');
    setSubmitting(false);
    setNotice(
      incStatus === 'received'
        ? `Pendapatan "${src}" (${money(val)}) diterima dan dikreditkan ke akaun!`
        : `Pendapatan dijangka "${src}" (${money(val)}) direkodkan.`
    );
    loadRecords(month);
    loadAccounts();
  }

  async function markIncomeReceived(item) {
    if (submitting || item.status === 'received') return;
    setSubmitting(true);

    const { error } = await supabase
      .from('income_entries')
      .update({ status: 'received', received_date: date })
      .eq('id', item.id)
      .eq('user_id', session.user.id);

    if (error) {
      setSubmitting(false);
      setNotice('Gagal kemas kini status: ' + error.message);
      return;
    }

    const { error: ledgerError } = await supabase.from('account_entries').insert({
      user_id: session.user.id,
      account_id: item.account_id,
      amount: safeNum(item.amount),
      entry_type: 'credit',
      source_type: 'income',
      source_id: item.id,
      note: item.note ? `${item.source_name} · ${item.note}` : item.source_name,
      entry_date: date,
    });

    if (ledgerError) {
      await supabase.from('income_entries').update({ status: 'expected' }).eq('id', item.id);
      setSubmitting(false);
      setNotice('Gagal kreditkan akaun: ' + ledgerError.message);
      return;
    }

    setSubmitting(false);
    setNotice(`"${item.source_name}" (${money(item.amount)}) disahkan diterima dan dikreditkan ke akaun!`);
    loadRecords(month);
    loadAccounts();
  }

  async function removeIncome(id) {
    await removeLinkedRecord('income_entries', 'income', id, 'Rekod pendapatan');
  }

  async function addRecurringRule(e) {
    e.preventDefault();
    if (submitting) return;
    const title = recTitle.trim();
    const val = Number(recAmount);
    if (!title || !val || val <= 0 || !recAccount || !recDueDate) {
      setNotice('Sila lengkapkan nama bil, amaun, tarikh dan akaun pembayaran.');
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('recurring_rules').insert({
      user_id: session.user.id,
      title,
      amount: val,
      frequency: recFreq,
      next_due_date: recDueDate,
      category: recCategory,
      account_id: recAccount,
      active: true,
    });
    setSubmitting(false);

    if (error) {
      setNotice('Gagal simpan komitmen berulang: ' + error.message);
      return;
    }

    setRecTitle('');
    setRecAmount('');
    setNotice(`Komitmen "${title}" (${money(val)}) dijadualkan & dikemas kini dalam bajet ${recCategory}.`);
    loadRecords(month);
  }

  async function markRecurringPaid(rule) {
    if (submitting) return;
    const payDate = todayStr();

    const ok = await recordExpenseItem(
      safeNum(rule.amount),
      rule.category,
      `Komitmen berulang: ${rule.title}`,
      payDate,
      rule.account_id
    );
    if (!ok) return;

    const nextDate = advanceDueDate(rule.next_due_date, rule.frequency);
    const { error } = await supabase
      .from('recurring_rules')
      .update({ next_due_date: nextDate, last_paid_date: payDate })
      .eq('id', rule.id)
      .eq('user_id', session.user.id);

    if (error) {
      setNotice('Bayaran direkod, tetapi gagal kemas kini tarikh seterusnya: ' + error.message);
      return;
    }

    setNotice(`"${rule.title}" (${money(rule.amount)}) dibayar! Tarikh seterusnya: ${nextDate}.`);
    loadRecords(month);
  }

  async function toggleRecurringActive(rule) {
    if (submitting) return;
    setSubmitting(true);
    const { error } = await supabase
      .from('recurring_rules')
      .update({ active: !rule.active })
      .eq('id', rule.id)
      .eq('user_id', session.user.id);
    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }
    loadRecords(month);
  }

  async function removeRecurringRule(id) {
    const { error } = await supabase
      .from('recurring_rules')
      .delete()
      .eq('id', id)
      .eq('user_id', session.user.id);
    if (error) {
      setNotice(error.message);
      return;
    }
    setNotice('Jadual komitmen berulang telah dipadam.');
    loadRecords(month);
  }

  async function recordExpenseItem(txAmount, txCategory, txNote, txDate, txAccId) {
    if (submitting) return false;
    const value = Number(txAmount);
    if (!value || value <= 0) return false;
    if (!txAccId) {
      setNotice('Pilih akaun pembayaran dahulu.');
      return false;
    }

    const paidAcc = accountRows.find(a => a.id === txAccId);
    if (!paidAcc || paidAcc.balance < value - 0.001) {
      setNotice(`Baki ${paidAcc?.name || 'akaun'} tidak mencukupi (${money(paidAcc?.balance || 0)}).`);
      return false;
    }

    const selected = effectiveCategories.find(c => c.name === txCategory);
    if (selected) {
      const isTollCat = ['tol', 'toll'].includes(selected.name.trim().toLowerCase());
      const used =
        tx.filter(x => x.category === txCategory).reduce((s, x) => s + safeNum(x.amount), 0) +
        (isTollCat ? legacyTollSpent : 0);
      if (used + value > safeNum(selected.budget) + 0.001) {
        setNotice(`Perbelanjaan ${txCategory} akan melebihi allocation ${money(selected.budget)}.`);
        return false;
      }
    }

    if (txCategory === 'Wants' || txCategory === 'Kehendak') {
      if (wantsSpent + value > wantsLimit + 0.001) {
        setNotice(`Perbelanjaan kehendak akan melebihi allocation ${money(wantsLimit)}.`);
        return false;
      }
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('transactions')
      .insert({
        user_id: session.user.id,
        amount: value,
        category: txCategory,
        note: txNote,
        spent_on: txDate,
        account_id: txAccId,
      })
      .select()
      .single();

    if (error) {
      setSubmitting(false);
      setNotice(error.message);
      return false;
    }

    const { error: ledgerError } = await supabase.from('account_entries').insert({
      user_id: session.user.id,
      account_id: txAccId,
      amount: value,
      entry_type: 'debit',
      source_type: 'transaction',
      source_id: data.id,
      note: txNote || txCategory,
      entry_date: txDate,
    });

    if (ledgerError) {
      await supabase.from('transactions').delete().eq('id', data.id);
      setSubmitting(false);
      setNotice('Transaksi tidak direkodkan ke akaun: ' + ledgerError.message);
      return false;
    }

    setSubmitting(false);
    setNotice(`Perbelanjaan ${txCategory} (${money(value)}) direkodkan dari ${paidAcc.name}.`);
    loadRecords(month);
    loadAccounts();
    return true;
  }

  async function addTx(e) {
    e.preventDefault();
    const ok = await recordExpenseItem(amount, category, note, date, expenseAccount);
    if (ok) {
      setAmount('');
      setNote('');
    }
  }

  async function handleQuickAdd(preset) {
    const validCat =
      preset.category === 'Wants' || effectiveCategories.some(c => c.name === preset.category)
        ? preset.category
        : effectiveCategories[0]?.name || 'Wants';
    const targetAcc =
      preset.preferEwallet && tngAccountObj ? tngAccountObj.id : expenseAccount;
    await recordExpenseItem(preset.amount, validCat, preset.note, date, targetAcc);
  }

  function beginEditTx(x) {
    setEditingTx(x.id);
    setEditTxForm({
      amount: String(x.amount),
      category: x.category,
      note: x.note || '',
      spent_on: x.spent_on,
    });
  }

  function cancelEditTx() {
    setEditingTx(null);
    setEditTxForm({ amount: '', category: '', note: '', spent_on: '' });
  }

  async function saveEditTx(e) {
    e.preventDefault();
    if (!editingTx || submitting) return;
    const old = tx.find(x => x.id === editingTx);
    const value = Number(editTxForm.amount);
    if (!old || !Number.isFinite(value) || value <= 0) {
      setNotice('Masukkan amaun yang sah.');
      return;
    }

    const paidAcc = accountRows.find(a => a.id === old.account_id);
    const diff = value - safeNum(old.amount);
    if (paidAcc && diff > 0 && paidAcc.balance < diff - 0.001) {
      setNotice(`Baki ${paidAcc.name} tidak mencukupi untuk penambahan amaun ini.`);
      return;
    }

    const nextCategory = editTxForm.category;
    const categoryLimit = effectiveCategories.find(c => c.name === nextCategory);
    if (categoryLimit) {
      const otherUsed = tx
        .filter(x => x.category === nextCategory && x.id !== editingTx)
        .reduce((sum, x) => sum + safeNum(x.amount), 0);
      const tollExtra = ['tol', 'toll'].includes(nextCategory.trim().toLowerCase()) ? legacyTollSpent : 0;
      if (otherUsed + tollExtra + value > safeNum(categoryLimit.budget) + 0.001) {
        setNotice(`Edit ini akan melebihi allocation ${money(categoryLimit.budget)}.`);
        return;
      }
    }

    if (['Wants', 'Kehendak'].includes(nextCategory)) {
      const otherUsed = tx
        .filter(x => ['Wants', 'Kehendak'].includes(x.category) && x.id !== editingTx)
        .reduce((sum, x) => sum + safeNum(x.amount), 0);
      if (otherUsed + value > wantsLimit + 0.001) {
        setNotice(`Edit ini akan melebihi allocation kehendak ${money(wantsLimit)}.`);
        return;
      }
    }

    setSubmitting(true);
    const patch = {
      amount: value,
      category: nextCategory,
      note: editTxForm.note,
      spent_on: editTxForm.spent_on,
    };
    const { error } = await supabase
      .from('transactions')
      .update(patch)
      .eq('id', editingTx)
      .eq('user_id', session.user.id);

    if (error) {
      setSubmitting(false);
      setNotice('Gagal mengemas kini transaksi: ' + error.message);
      return;
    }

    const { error: ledgerError } = await supabase
      .from('account_entries')
      .update({
        amount: value,
        note: editTxForm.note || nextCategory,
        entry_date: editTxForm.spent_on,
      })
      .eq('user_id', session.user.id)
      .eq('source_id', editingTx)
      .eq('source_type', 'transaction');

    if (ledgerError) {
      await supabase
        .from('transactions')
        .update({ amount: old.amount, category: old.category, note: old.note, spent_on: old.spent_on })
        .eq('id', editingTx);
      setSubmitting(false);
      setNotice('Transaksi tidak dikemas kini pada lejar akaun: ' + ledgerError.message);
      return;
    }

    setSubmitting(false);
    cancelEditTx();
    setNotice('Transaksi berjaya dikemas kini.');
    await loadRecords(month);
    await loadAccounts();
  }

  async function removeTx(id) {
    const { error } = await supabase
      .from('account_entries')
      .delete()
      .eq('user_id', session.user.id)
      .eq('source_id', id)
      .eq('source_type', 'transaction');
    if (error) {
      setNotice(error.message);
      return;
    }
    const r = await supabase.from('transactions').delete().eq('id', id).eq('user_id', session.user.id);
    if (r.error) {
      setNotice(r.error.message);
      return;
    }
    setNotice('Transaksi dan kesan pada baki akaun telah dipadam.');
    loadRecords(month);
    loadAccounts();
  }

  async function removeLinkedRecord(table, sourceType, id, label) {
    const { error: ledgerError } = await supabase
      .from('account_entries')
      .delete()
      .eq('user_id', session.user.id)
      .eq('source_id', id)
      .eq('source_type', sourceType);
    if (ledgerError) {
      setNotice('Gagal memadam rekod akaun: ' + ledgerError.message);
      return;
    }
    const { error } = await supabase.from(table).delete().eq('id', id).eq('user_id', session.user.id);
    if (error) {
      setNotice(error.message);
      await loadAccounts();
      return;
    }
    setNotice(label + ' berjaya dipadam dan baki akaun dikemas kini.');
    await loadRecords(month);
    await loadAccounts();
  }

  async function removeTng(id) {
    await removeLinkedRecord('tng_entries', 'tng', id, 'Rekod TNG');
  }
  async function removeSavings(id) {
    await removeLinkedRecord('savings_entries', 'savings', id, 'Rekod simpanan');
  }
  async function removeTransfer(id) {
    await removeLinkedRecord('transfers', 'transfer', id, 'Pindahan');
  }

  async function removeAccountEntry(entry) {
    if (entry.source_type === 'transaction') return removeTx(entry.source_id);
    if (entry.source_type === 'tng') return removeTng(entry.source_id);
    if (entry.source_type === 'savings') return removeSavings(entry.source_id);
    if (entry.source_type === 'transfer') return removeTransfer(entry.source_id);
    if (entry.source_type === 'income') return removeIncome(entry.source_id);
    setNotice('Jenis rekod ini tidak boleh dipadam dari sini.');
  }

  async function executeTransfer(srcId, dstId, amt, trNote, trDate) {
    if (submitting) return false;
    const v = Number(amt);
    if (!srcId || !dstId || srcId === dstId || !v || v <= 0) {
      setNotice('Semak akaun asal, akaun penerima dan amaun pindahan.');
      return false;
    }
    const from = accountRows.find(a => a.id === srcId);
    if (!from || from.balance < v - 0.001) {
      setNotice(`Baki ${from?.name || 'akaun asal'} tidak mencukupi (${money(from?.balance || 0)}).`);
      return false;
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('transfers')
      .insert({
        user_id: session.user.id,
        from_account_id: srcId,
        to_account_id: dstId,
        amount: v,
        note: trNote,
        transfer_date: trDate,
      })
      .select()
      .single();

    if (error) {
      setSubmitting(false);
      setNotice(error.message);
      return false;
    }

    const rows = [
      {
        user_id: session.user.id,
        account_id: srcId,
        amount: v,
        entry_type: 'debit',
        source_type: 'transfer',
        source_id: data.id,
        note: trNote || 'Transfer out',
        entry_date: trDate,
      },
      {
        user_id: session.user.id,
        account_id: dstId,
        amount: v,
        entry_type: 'credit',
        source_type: 'transfer',
        source_id: data.id,
        note: trNote || 'Transfer in',
        entry_date: trDate,
      },
    ];

    const result = await supabase.from('account_entries').insert(rows);
    if (result.error) {
      await supabase.from('transfers').delete().eq('id', data.id);
      setSubmitting(false);
      setNotice('Pindahan gagal direkod: ' + result.error.message);
      return false;
    }

    setSubmitting(false);
    loadAccounts();
    return true;
  }

  async function addSavingsLedger(e) {
    e.preventDefault();
    if (submitting) return;
    const v = Number(saveAmount);
    if (!v || v <= 0) return;

    const account = primarySavingsAccount;
    if (!account) {
      setNotice('Akaun simpanan belum tersedia.');
      return;
    }

    if (saveType === 'withdrawal' && account.balance < v - 0.001) {
      setNotice(`Baki ${account.name} tidak mencukupi untuk pengeluaran ini.`);
      return;
    }

    setSubmitting(true);
    const row = { user_id: session.user.id, amount: v, entry_type: saveType, note, entry_date: date };
    const { data, error } = await supabase.from('savings_entries').insert(row).select().single();

    if (error) {
      setSubmitting(false);
      setNotice(error.message);
      return;
    }

    const isCredit = saveType === 'deposit';
    const { error: ledgerError } = await supabase.from('account_entries').insert({
      user_id: session.user.id,
      account_id: account.id,
      amount: v,
      entry_type: isCredit ? 'credit' : 'debit',
      source_type: 'savings',
      source_id: data.id,
      note: note || saveType,
      entry_date: date,
    });

    if (ledgerError) {
      await supabase.from('savings_entries').delete().eq('id', data.id);
      setSubmitting(false);
      setNotice('Rekod akaun gagal: ' + ledgerError.message);
      return;
    }

    setSaveAmount('');
    setNote('');
    setSubmitting(false);
    setNotice(`Rekod disimpan ke ${account.name} dan baki dikemas kini.`);
    loadRecords(month);
    loadAccounts();
  }

  async function makeTransfer(e) {
    e.preventDefault();
    const ok = await executeTransfer(fromAccount, toAccount, transferAmount, transferNote, date);
    if (ok) {
      const toAcc = accountRows.find(a => a.id === toAccount);
      const isToSavings = savingsAccountIds.includes(toAccount);
      setTransferAmount('');
      setTransferNote('');
      setNotice(
        isToSavings
          ? `Pindahan ke ${toAcc?.name} berjaya dan terus dikira dalam kemajuan simpanan 20% bulan ini!`
          : 'Pindahan berjaya. Ia tidak dikira sebagai perbelanjaan.'
      );
    }
  }

  async function handleSweepSurplus() {
    if (submitting || spendableRemaining <= 0) return;
    const opsAcc = accountRows.find(a => a.account_type === 'bank' && !a.isSavings) || accountRows[0];
    const savAcc = primarySavingsAccount;

    if (!opsAcc || !savAcc || opsAcc.id === savAcc.id) {
      setNotice('Sila tandakan sekurang-kurangnya satu akaun sebagai Tabung / Simpanan (20%) di tab Accounts.');
      return;
    }

    const sweepAmt = Math.min(spendableRemaining, opsAcc.balance);
    if (sweepAmt <= 0.01) {
      setNotice(`Baki dalam ${opsAcc.name} tidak mencukupi untuk dipindahkan.`);
      return;
    }

    const ok = await executeTransfer(
      opsAcc.id,
      savAcc.id,
      Number(sweepAmt.toFixed(2)),
      `Lebihan bajet ${monthLabel} ke simpanan`,
      date
    );
    if (ok) {
      setNotice(`Lebihan ${money(sweepAmt)} berjaya dipindahkan ke ${savAcc.name}!`);
    }
  }

  function beginEditAccount(acc) {
    setEditingAccount(acc.id);
    setEditAccountName(acc.name);
    setEditAccountBalance(String(acc.balance.toFixed(2)));
    setEditAccountIsSavings(acc.isSavings);
  }

  async function saveAccountDetails(e, acc) {
    e.preventDefault();
    if (submitting) return;
    const cleanName = editAccountName.trim();
    const targetBalance = Number(editAccountBalance);

    if (!cleanName) {
      setNotice('Nama akaun tidak boleh kosong.');
      return;
    }
    if (!Number.isFinite(targetBalance) || targetBalance < 0) {
      setNotice('Masukkan jumlah baki yang sah.');
      return;
    }

    const netEntries = accountEntries
      .filter(x => x.account_id === acc.id)
      .reduce((sum, x) => sum + (x.entry_type === 'credit' ? 1 : -1) * safeNum(x.amount), 0);
    const newOpeningBalance = Number((targetBalance - netEntries).toFixed(2));

    setSubmitting(true);
    const { error } = await supabase
      .from('accounts')
      .update({ name: cleanName, opening_balance: newOpeningBalance })
      .eq('id', acc.id)
      .eq('user_id', session.user.id);

    if (!error) {
      const nextIds = editAccountIsSavings
        ? [...new Set([...savingsAccountIds, acc.id])]
        : savingsAccountIds.filter(id => id !== acc.id);
      await updateUserMeta({ savings_account_ids: nextIds });
    }

    setSubmitting(false);
    if (error) {
      setNotice('Gagal mengemas kini akaun: ' + error.message);
      return;
    }

    setEditingAccount(null);
    setNotice(`Akaun "${cleanName}" dikemas kini dengan baki ${money(targetBalance)}.`);
    loadAccounts();
  }

  function exportMonthlyCSV() {
    const escapeCsv = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['Tarikh', 'Jenis', 'Kategori / Sumber', 'Akaun', 'Amaun (RM)', 'Nota'],
      ...tx.map(x => [
        x.spent_on,
        'Expense',
        x.category,
        accounts.find(a => a.id === x.account_id)?.name || '',
        (-safeNum(x.amount)).toFixed(2),
        x.note || '',
      ]),
      ...incomes.map(x => [
        x.received_date,
        `Income (${x.status})`,
        x.source_name,
        accounts.find(a => a.id === x.account_id)?.name || '',
        safeNum(x.amount).toFixed(2),
        x.note || '',
      ]),
      ...monthTransfers.map(t => [
        t.transfer_date,
        'Transfer',
        `${accounts.find(a => a.id === t.from_account_id)?.name || ''} -> ${
          accounts.find(a => a.id === t.to_account_id)?.name || ''
        }`,
        'Internal Transfer',
        safeNum(t.amount).toFixed(2),
        t.note || '',
      ]),
    ];

    const csvContent = rows.map(r => r.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `MyBudgetTracker_${month}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setNotice(`Fail sandaran MyBudgetTracker_${month}.csv berjaya dimuat turun.`);
  }

  const daily = useMemo(() => {
    const map = {};
    tx.forEach(x => (map[x.spent_on] = (map[x.spent_on] || 0) + safeNum(x.amount)));
    tng
      .filter(x => x.entry_type === 'toll')
      .forEach(x => (map[x.entry_date] = (map[x.entry_date] || 0) + safeNum(x.amount)));
    return Object.entries(map)
      .sort()
      .map(([day, total]) => ({ day: day.slice(8), total }));
  }, [tx, tng]);

  const alerts = categoryRows
    .map(c => {
      const ratio = c.budget > 0 ? c.used / c.budget : 0;
      const level = ratio >= 1 ? 100 : ratio >= 0.9 ? 90 : ratio >= 0.8 ? 80 : ratio >= 0.5 ? 50 : 0;
      return { ...c, level, percent: Math.round(ratio * 100) };
    })
    .filter(c => c.level > 0)
    .sort((a, b) => b.level - a.level);

  const spendableLimit = needsLimit + wantsLimit;
  const spendableRemaining = spendableLimit - spent;
  const isCurrentMonth = month === currentMonth();
  const isFutureMonth = month > currentMonth();
  const daysRemaining = isCurrentMonth
    ? Math.max(0, daysInSelectedMonth - new Date().getDate() + 1)
    : isFutureMonth
    ? daysInSelectedMonth
    : 0;
  const dailyLimit = daysRemaining > 0 ? Math.max(0, spendableRemaining / daysRemaining) : 0;

  const needsHealthPct = needsLimit > 0 ? Math.round((needsSpent / needsLimit) * 100) : 0;
  const wantsHealthPct = wantsLimit > 0 ? Math.round((wantsSpent / wantsLimit) * 100) : 0;
  const isTngLow = tngAccountObj && tngBalance < TNG_LOW_THRESHOLD;

  const spentDiff = spent - prevStats.spent;
  const spentDiffPct = prevStats.spent > 0 ? Math.round((spentDiff / prevStats.spent) * 100) : null;

  const chartGridColor = theme === 'light' ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)';
  const chartAxisColor = theme === 'light' ? '#475569' : '#94a3b8';
  const chartFillColor = theme === 'light' ? '#4f46e5' : '#7c8cff';

  const monthLabel = new Date(
    Number(month.slice(0, 4)),
    Number(month.slice(5, 7)) - 1,
    1
  ).toLocaleDateString(lang === 'bm' ? 'ms-MY' : 'en-MY', { month: 'long', year: 'numeric' });

  const shiftMonth = delta => {
    const d = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1 + delta, 1);
    setMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  };

  if (!session)
    return (
      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-top-row">
            <div className="logo">
              <Wallet size={23} />
            </div>
            <div className="auth-controls">
              <button type="button" className="lang-toggle" onClick={toggleLang}>
                <Globe size={14} /> {lang === 'bm' ? 'EN' : 'BM'}
              </button>
              <button type="button" className="theme-toggle" onClick={toggleTheme}>
                {theme === 'night' ? <Sun size={15} /> : <Moon size={15} />}
                {theme === 'night' ? t.lightMode : t.nightMode}
              </button>
            </div>
          </div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            My Budget<span> Tracker</span>
          </h1>
          <p className="muted">{t.authSub}</p>
          <label>{t.usernameLabel}</label>
          <input
            value={usernameInput}
            onChange={e => setUsernameInput(e.target.value)}
            type="text"
            placeholder={t.usernamePlaceholder}
          />
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="you@email.com" />
          <label>Password</label>
          <input
            value={password}
            onChange={e => setPassword(e.target.value)}
            type="password"
            placeholder="Minimum 6 characters"
          />
          <div className="auth-actions">
            <button disabled={authBusy} onClick={() => auth('login')}>
              {t.loginBtn}
            </button>
            <button className="secondary" disabled={authBusy} onClick={() => auth('signup')}>
              {t.signupBtn}
            </button>
          </div>
          {authMsg && <p className="notice">{authMsg}</p>}
          <p className="tiny">
            Cloud storage menggunakan Supabase. Akaun anda hanya boleh membaca rekod sendiri.
          </p>
        </div>
      </div>
    );

  return (
    <div className="app">
      {showWelcome && (
        <div className="welcome-overlay" onClick={() => setShowWelcome(false)}>
          <div className="welcome-modal" onClick={e => e.stopPropagation()}>
            <div className="welcome-badge">
              <Sparkles size={26} />
            </div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.welcomeTitle(displayName)}</h2>
            <p className="muted">{t.welcomeSub}</p>
            <div className="welcome-summary">
              {lang === 'bm' ? (
                <>
                  <p>
                    • Baki bajet keperluan bulan ini: <b>{money(remaining)}</b>
                  </p>
                  <p>
                    • Jumlah baki semua akaun: <b>{money(totalAccountBalance)}</b>
                  </p>
                  {dueOrOverdueRecurring.length > 0 ? (
                    <p className="red">
                      • Perhatian: Anda ada <b>{dueOrOverdueRecurring.length} bil berulang</b> yang perlu dibayar!
                    </p>
                  ) : (
                    <p className="green">• Semua bil berulang berada dalam keadaan terkawal.</p>
                  )}
                </>
              ) : (
                <>
                  <p>
                    • Remaining needs budget this month: <b>{money(remaining)}</b>
                  </p>
                  <p>
                    • Total balance across all accounts: <b>{money(totalAccountBalance)}</b>
                  </p>
                  {dueOrOverdueRecurring.length > 0 ? (
                    <p className="red">
                      • Heads up: You have <b>{dueOrOverdueRecurring.length} recurring bill(s)</b> due or overdue!
                    </p>
                  ) : (
                    <p className="green">• All recurring bills are up to date.</p>
                  )}
                </>
              )}
            </div>
            <button type="button" className="primary" style={{ width: '100%' }} onClick={() => setShowWelcome(false)}>
              {t.welcomeCta}
            </button>
          </div>
        </div>
      )}

      <aside className="sidebar">
        <div className="brand">
          <div className="logo">
            <Wallet />
          </div>
          <div>
            <b>My Budget</b>
            <small>PERSONAL TRACKER</small>
          </div>
        </div>
        <nav>
          {[
            ['overview', t.nav.overview, Wallet],
            ['income', t.nav.income, ArrowDownCircle],
            ['budget', t.nav.budget, Settings],
            ['expenses', t.nav.expenses, Receipt],
            ['recurring', t.nav.recurring, Repeat],
            ['savings', t.nav.savings, Vault],
            ['accounts', t.nav.accounts, Landmark],
            ['report', t.nav.report, TrendingUp],
          ].map(([id, label, Icon]) => (
            <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="month-chip">
            <CalendarDays size={16} />
            {monthLabel}
          </div>
          <button className="logout" onClick={() => supabase.auth.signOut()}>
            <LogOut size={17} /> {t.logoutBtn}
          </button>
        </div>
      </aside>

      <main>
        <header>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.titles[tab]}</h1>
            <div className="month-control">
              <button onClick={() => shiftMonth(-1)}>
                <ChevronLeft size={16} />
              </button>
              <b>{monthLabel}</b>
              <button onClick={() => shiftMonth(1)}>
                <ChevronRight size={16} />
              </button>
              <input aria-label="Select month" type="month" value={month} onChange={e => setMonth(e.target.value)} />
            </div>
          </div>
          <div className="header-actions">
            <button type="button" className="lang-toggle" onClick={toggleLang} title="Switch Language">
              <Globe size={14} /> {lang === 'bm' ? 'BM · EN' : 'EN · BM'}
            </button>
            <button type="button" className="theme-toggle" onClick={toggleTheme} title="Tukar tema Light / Night">
              {theme === 'night' ? <Sun size={15} /> : <Moon size={15} />}
              {theme === 'night' ? t.lightMode : t.nightMode}
            </button>
            {editingUsername ? (
              <form className="username-popover" onSubmit={saveUsername}>
                <input
                  type="text"
                  autoFocus
                  value={newUsername}
                  onChange={e => setNewUsername(e.target.value)}
                  placeholder="Username"
                />
                <button type="submit" className="primary small-btn" disabled={submitting}>
                  Save
                </button>
                <button
                  type="button"
                  className="secondary-btn small-btn"
                  onClick={() => setEditingUsername(false)}
                >
                  ×
                </button>
              </form>
            ) : (
              <button
                type="button"
                className="user-pill-btn"
                onClick={() => {
                  setNewUsername(displayName);
                  setEditingUsername(true);
                }}
                title="Klik untuk tukar username"
              >
                <User size={14} /> {displayName}
              </button>
            )}
            <button className="mobile-logout" onClick={() => supabase.auth.signOut()} title="Log out">
              <LogOut size={15} /> {t.logoutBtn}
            </button>
          </div>
        </header>

        {notice && (
          <div className="notice banner" onClick={() => setNotice('')}>
            {notice} <span>×</span>
          </div>
        )}
        {(busy || budgetLoading) && <p className="muted">Loading your cloud records…</p>}

        {tab === 'income' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat
                label={`Received (${monthLabel})`}
                value={money(totalReceivedIncome)}
                icon={CheckCircle2}
              />
              <Stat
                label={`Expected (${monthLabel})`}
                value={money(totalExpectedIncome)}
                icon={CalendarDays}
              />
              <Stat
                label="Total projected income"
                value={money(totalReceivedIncome + totalExpectedIncome)}
                icon={ArrowDownCircle}
              />
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>Add income source</h3>
                <p className="muted">
                  Rekod gaji, elaun atau pendapatan sampingan. Status "Received" terus mengkreditkan akaun
                  penerima.
                </p>
                <form className="form" onSubmit={addIncome}>
                  <label>Source name</label>
                  <input
                    required
                    value={incSource}
                    onChange={e => setIncSource(e.target.value)}
                    placeholder="e.g. Gaji Bulanan, Elaun, Freelance"
                  />
                  <label>Amount (RM)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={incAmount}
                    onChange={e => setIncAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>Credit to account</label>
                  <select value={incAccount} onChange={e => setIncAccount(e.target.value)}>
                    {accountRows.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.name} · {money(a.balance)}
                      </option>
                    ))}
                  </select>
                  <label>Status</label>
                  <select value={incStatus} onChange={e => setIncStatus(e.target.value)}>
                    <option value="received">Received (Sudah masuk akaun)</option>
                    <option value="expected">Expected (Dijangka masuk)</option>
                  </select>
                  <label>Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                  <label>Note</label>
                  <input
                    value={incNote}
                    onChange={e => setIncNote(e.target.value)}
                    placeholder="e.g. Gaji bulan ini"
                  />
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? 'Saving...' : 'Save income'}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{monthLabel} income records</h3>
                    <p className="muted">{incomes.length} rekod pendapatan bulan ini</p>
                  </div>
                  {totalReceivedIncome > 0 && (
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => {
                        updateBudget('income', totalReceivedIncome);
                        setTab('budget');
                        setNotice('Jumlah pendapatan diterima telah dimasukkan ke tetapan bajet. Klik Save untuk simpan.');
                      }}
                    >
                      Set as monthly budget →
                    </button>
                  )}
                </div>
                {incomes.length ? (
                  incomes.map(item => (
                    <div className="recent" key={item.id}>
                      <div>
                        <div className="income-row-title">
                          <b>{item.source_name}</b>
                          <span className={`badge ${item.status}`}>
                            {item.status === 'received' ? 'RECEIVED' : 'EXPECTED'}
                          </span>
                        </div>
                        <small>
                          {item.received_date} ·{' '}
                          {accounts.find(a => a.id === item.account_id)?.name || 'Account'}
                          {item.note ? ' · ' + item.note : ''}
                        </small>
                      </div>
                      <strong className={item.status === 'received' ? 'green' : ''}>
                        +{money(item.amount)}
                      </strong>
                      {item.status === 'expected' && (
                        <button
                          type="button"
                          className="secondary-btn small-btn"
                          disabled={submitting}
                          onClick={() => markIncomeReceived(item)}
                          title="Sahkan pendapatan sudah diterima"
                        >
                          Mark Received
                        </button>
                      )}
                      <button
                        className="icon-btn"
                        onClick={() => removeIncome(item.id)}
                        title="Delete income record"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="muted empty">Tiada rekod pendapatan untuk bulan ini.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === 'budget' && (
          <section className="budget-page">
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>Income & automatic split</h3>
                  <p className="muted">
                    Masukkan gaji bulan ini. Sistem terus kira 70% keperluan, 10% kehendak dan 20% simpanan.
                  </p>
                </div>
                <span className={savedBudget ? 'status' : 'status unsaved'}>
                  {savedBudget ? 'SAVED' : 'NOT SAVED'}
                </span>
              </div>
              {totalReceivedIncome > 0 && Math.abs(budget.income - totalReceivedIncome) > 0.01 && (
                <div className="sync-income-bar">
                  <span>
                    Pendapatan diterima direkod dalam tab Income: <b>{money(totalReceivedIncome)}</b>
                  </span>
                  <button
                    type="button"
                    className="secondary-btn small-btn"
                    onClick={() => updateBudget('income', totalReceivedIncome)}
                  >
                    Guna jumlah ini
                  </button>
                </div>
              )}
              <div className="budget-input-grid two-col">
                <div>
                  <label>Gaji / income bulan ini (RM)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={budget.income}
                    onChange={e => updateBudget('income', safeNum(e.target.value))}
                  />
                </div>
                <div>
                  <label>Hari bekerja bulan ini</label>
                  <input
                    type="number"
                    min="0"
                    max="31"
                    value={budget.workdays}
                    onChange={e => changeWorkdays(e.target.value)}
                  />
                </div>
              </div>
              <div className="split-cards">
                <div>
                  <small>70% · KEPERLUAN</small>
                  <b>{money(needsLimit)}</b>
                </div>
                <div>
                  <small>10% · KEHENDAK</small>
                  <b>{money(wantsLimit)}</b>
                </div>
                <div>
                  <small>20% · SIMPANAN</small>
                  <b>{money(savingsLimit)}</b>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>Keperluan · Subcategories</h3>
                  <p className="muted">
                    Pilih mod kiraan bagi setiap kategori (Tetap Sebulan, Harian × Hari Bekerja, atau Harian ×
                    Semua Hari Bulan Ini).
                  </p>
                </div>
                <b>
                  {money(categoryTotal)} / {money(needsLimit)}
                </b>
              </div>
              <div className="category-editor">
                {effectiveCategories.map(c => {
                  const mode = getCategoryMode(c);
                  return (
                    <div className="category-edit-row" key={c.id}>
                      <div className="category-edit-name">
                        <div className="income-row-title">
                          <b>{c.name}</b>
                          {c.isAutoRecurring && (
                            <span className="badge auto-tag">
                              <Lock size={9} style={{ display: 'inline', marginRight: 3 }} />
                              AUTO · RECURRING
                            </span>
                          )}
                        </div>
                        <small>
                          {c.isAutoRecurring
                            ? 'Dikunci automatik daripada bil aktif dalam tab Bil Tetap'
                            : mode === 'workdays'
                            ? `Auto: RM/hari × ${budget.workdays} hari bekerja`
                            : mode === 'alldays'
                            ? `Auto: RM/hari × ${daysInSelectedMonth} hari bulan ini`
                            : 'Peruntukan tetap sebulan'}
                        </small>
                      </div>

                      {c.isAutoRecurring ? (
                        <div>
                          <label>Sumber kiraan</label>
                          <input type="text" disabled value="Auto-sync Recurring Bills" />
                        </div>
                      ) : (
                        <div>
                          <label>Mod kiraan</label>
                          <select
                            value={mode}
                            onChange={e => updateCategory(c.id, 'calcMode', e.target.value)}
                          >
                            <option value="fixed">Tetap sebulan (RM)</option>
                            <option value="workdays">Sehari × Hari bekerja ({budget.workdays}d)</option>
                            <option value="alldays">Sehari × Setiap hari ({daysInSelectedMonth}d)</option>
                          </select>
                        </div>
                      )}

                      {c.isAutoRecurring ? (
                        <div>
                          <label>Allocation (RM / month)</label>
                          <input type="text" disabled value={money(c.budget)} />
                        </div>
                      ) : mode !== 'fixed' ? (
                        <div>
                          <label>Kadar RM / hari</label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={c.dailyAmount ?? 0}
                            onChange={e => updateCategory(c.id, 'dailyAmount', e.target.value)}
                          />
                          <small className="muted">Jumlah bulan ini: {money(c.budget)}</small>
                        </div>
                      ) : (
                        <div>
                          <label>Allocation (RM / month)</label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={c.budget}
                            onChange={e => updateCategory(c.id, 'budget', e.target.value)}
                          />
                        </div>
                      )}

                      <button className="icon-btn" onClick={() => removeCategory(c.id)} title="Remove category">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="add-category">
                <input
                  placeholder="Nama subcategory baru (cth. Tol / Makan)"
                  value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                />
                <select value={newCatMode} onChange={e => setNewCatMode(e.target.value)}>
                  <option value="fixed">Tetap sebulan</option>
                  <option value="workdays">Sehari × Hari bekerja</option>
                  <option value="alldays">Sehari × Semua hari bulan</option>
                </select>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={newCatMode === 'fixed' ? 'Allocation RM' : 'Kadar RM / hari'}
                  value={newCatBudget}
                  onChange={e => setNewCatBudget(e.target.value)}
                />
                <button className="secondary-btn" onClick={addCategory}>
                  <Plus size={16} /> Add category
                </button>
              </div>
              {allocationError && (
                <div className="error-box">
                  Allocation keperluan melebihi had sebanyak {money(categoryTotal - needsLimit)}. Kurangkan
                  peruntukan sebelum simpan.
                </div>
              )}
              <div className="allocation-left">
                <span>Unallocated needs balance</span>
                <b>{money(needsLimit - categoryTotal)}</b>
              </div>
              <button
                className="primary save-budget"
                disabled={allocationError || budgetLoading || submitting}
                onClick={saveBudget}
              >
                <Save size={17} /> {submitting ? 'Saving...' : "Save this month's allocation"}
              </button>
            </div>
          </section>
        )}

        {tab === 'overview' && (
          <>
            <section className="hero-grid">
              <div className="panel main-balance">
                <div className="panel-top">
                  <span>
                    {monthLabel} {t.totalBudget}
                  </span>
                  <span className="status">70 / 10 / 20 PLAN</span>
                </div>
                <h2>{money(budget.income)}</h2>
                <div className="progress">
                  <i style={{ width: Math.min(100, (spent / Math.max(1, budget.income)) * 100) + '%' }} />
                </div>
                <div className="split">
                  <span>
                    {t.spent} <b>{money(spent)}</b>
                  </span>
                  <span>
                    {t.available} <b>{money(overall)}</b>
                  </span>
                </div>
              </div>
              <div className="panel small-stat">
                <span className="muted">{t.needsLeft}</span>
                <h2 className={remaining < 0 ? 'red' : ''}>{money(remaining)}</h2>
                <small>
                  {t.needsAlloc}: {money(needsLimit)}
                </small>
                {spendableRemaining > 0 && budget.income > 0 && (
                  <button
                    type="button"
                    className="secondary-btn sweep-btn"
                    disabled={submitting}
                    onClick={handleSweepSurplus}
                  >
                    <Sparkles size={14} /> {t.sweepBtn(money(spendableRemaining))}
                  </button>
                )}
              </div>
            </section>

            <section className="stat-grid overview-stats">
              <Stat
                label={t.savingsAchieved}
                value={`${money(monthlySavingsAchieved)} / ${money(savingsLimit)}`}
                icon={Vault}
              />
              <Stat label={t.wantsLeft} value={money(wantsLimit - wantsSpent)} icon={Wallet} />
              <Stat label={t.unallocatedNeeds} value={money(needsLimit - categoryTotal)} icon={ShieldAlert} />
              <Stat
                label={`${tngAccountObj?.name || 'TNG'} balance`}
                value={money(tngBalance)}
                icon={TrainFront}
              />
              <Stat label={t.totalAccounts} value={money(totalAccountBalance)} icon={Landmark} />
            </section>

            {dueOrOverdueRecurring.length > 0 && (
              <div className="alert">
                <CalendarClock size={18} />
                <div style={{ flex: 1 }}>
                  <b>
                    {dueOrOverdueRecurring.length} recurring bill{dueOrOverdueRecurring.length > 1 ? 's' : ''}{' '}
                    due or overdue
                  </b>
                  <p>
                    {dueOrOverdueRecurring.map(r => `${r.title} (${money(r.amount)} · ${r.next_due_date})`).join(', ')}
                  </p>
                </div>
                <button type="button" className="secondary-btn small-btn" onClick={() => setTab('recurring')}>
                  Semak Bil
                </button>
              </div>
            )}

            {isTngLow && (
              <div className="alert">
                <TrainFront size={18} />
                <div style={{ flex: 1 }}>
                  <b>
                    {tngAccountObj?.name || 'TNG'} low balance ({money(tngBalance)})
                  </b>
                  <p>
                    Baki eWallet anda berada di bawah paras minimum {money(TNG_LOW_THRESHOLD)}. Sila buat pindahan
                    (top-up) dalam tab Accounts sebelum perjalanan tol seterusnya.
                  </p>
                </div>
                <button type="button" className="secondary-btn small-btn" onClick={() => setTab('accounts')}>
                  Top-up Sekarang
                </button>
              </div>
            )}

            {alerts.length > 0 ? (
              <>
                <div className="section-head">
                  <h3>Budget alerts</h3>
                  <span className="muted">{alerts.length} kategori perlukan perhatian</span>
                </div>
                {alerts.map(x => (
                  <div className="alert" key={x.id}>
                    <ShieldAlert size={18} />
                    <div>
                      <b>
                        {x.level}% budget used · {x.name}
                      </b>
                      <p>
                        {x.level === 100
                          ? 'Allocation kategori ini telah habis.'
                          : x.level === 90
                          ? 'Amaran kritikal: baki kategori semakin sedikit.'
                          : x.level === 80
                          ? 'Hampir mencapai had kategori.'
                          : 'Peringatan: separuh daripada bajet kategori telah digunakan.'}{' '}
                        ({x.percent}% digunakan · {money(Math.max(0, x.budget - x.used))} berbaki)
                      </p>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              !isTngLow &&
              dueOrOverdueRecurring.length === 0 && (
                <div className="alert">
                  <ShieldAlert size={18} />
                  <div>
                    <b>All budgets are healthy — no alerts yet</b>
                    <p>
                      Tiada kategori mencapai 50% penggunaan bajet dan tiada bil tertunggak. Amaran akan muncul
                      secara automatik apabila mencapai tahap peringatan.
                    </p>
                  </div>
                </div>
              )
            )}

            <section className="content-grid">
              <div className="panel">
                <h3>{t.budgetHealth}</h3>
                <p className="muted">{t.budgetHealthSub}</p>
                <div className="category">
                  <div className="category-head">
                    <span>Needs (70%)</span>
                    <b>
                      {money(needsSpent)} <em>/ {money(needsLimit)} ({needsHealthPct}%)</em>
                    </b>
                  </div>
                  <div className="progress thin">
                    <i
                      className={needsSpent > needsLimit ? 'over' : ''}
                      style={{ width: Math.min(100, needsHealthPct) + '%' }}
                    />
                  </div>
                </div>
                <div className="category">
                  <div className="category-head">
                    <span>Wants (10%)</span>
                    <b>
                      {money(wantsSpent)} <em>/ {money(wantsLimit)} ({wantsHealthPct}%)</em>
                    </b>
                  </div>
                  <div className="progress thin">
                    <i
                      className={wantsSpent > wantsLimit ? 'over' : ''}
                      style={{ width: Math.min(100, wantsHealthPct) + '%' }}
                    />
                  </div>
                </div>
                <div className="category">
                  <div className="category-head">
                    <span>Savings (20% · Auto-tracked)</span>
                    <b>
                      {money(monthlySavingsAchieved)} <em>/ {money(savingsLimit)} ({savingsProgressPct}%)</em>
                    </b>
                  </div>
                  <div className="progress thin">
                    <i
                      className="savings-fill"
                      style={{ width: Math.min(100, savingsProgressPct) + '%' }}
                    />
                  </div>
                </div>
              </div>

              <div className="panel">
                <h3>{t.dailyLimitTitle}</h3>
                <p className="muted">{t.dailyLimitSub}</p>
                <h2>{daysRemaining > 0 ? money(dailyLimit) : '—'}</h2>
                <p className="muted">
                  {daysRemaining > 0
                    ? `${money(Math.max(0, spendableRemaining))} baki untuk ${daysRemaining} hari termasuk hari ini.`
                    : 'Bulan ini telah berlalu. Pilih bulan semasa atau bulan akan datang untuk melihat had harian.'}
                </p>
                {spendableRemaining < 0 && (
                  <p className="muted">
                    Perbelanjaan telah melebihi bajet keperluan + kehendak sebanyak{' '}
                    {money(Math.abs(spendableRemaining))}.
                  </p>
                )}
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{t.needsCategories}</h3>
                    <p className="muted">{t.needsCategoriesSub}</p>
                  </div>
                  <button className="text-btn" onClick={() => setTab('budget')}>
                    {t.editAlloc} <Settings size={15} />
                  </button>
                </div>
                {categoryRows.map(c => (
                  <div className="category" key={c.id}>
                    <div className="category-head">
                      <span>{c.name}</span>
                      <b>
                        {money(c.used)} <em>/ {money(c.budget)}</em>
                      </b>
                    </div>
                    <div className="progress thin">
                      <i
                        className={c.used > c.budget ? 'over' : ''}
                        style={{ width: Math.min(100, (c.used / Math.max(1, c.budget)) * 100) + '%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="panel">
                <h3>{t.recentExpenses}</h3>
                {tx.slice(0, 5).length ? (
                  tx.slice(0, 5).map(x => (
                    <div className="recent" key={x.id}>
                      <div>
                        <b>{x.category}</b>
                        <small>
                          {x.spent_on}
                          {x.note ? ' · ' + x.note : ''}
                        </small>
                      </div>
                      <strong>{money(x.amount)}</strong>
                    </div>
                  ))
                ) : (
                  <p className="muted empty">{t.noExpenses}</p>
                )}
              </div>
            </section>
          </>
        )}

        {tab === 'expenses' && (
          <section className="budget-page">
            <div className="content-grid">
              <div className="panel">
                <h3>Add daily expense</h3>
                <p className="muted">
                  Semua perbelanjaan termasuk tol TNG direkodkan di sini. Pilih akaun TNG pada "Paid from
                  account" untuk bayaran tol/eWallet.
                </p>

                <div className="quick-add-box">
                  <small className="quick-label">
                    <Zap size={12} /> Quick-Add (rekod pantas satu klik)
                  </small>
                  <div className="quick-chips">
                    {QUICK_PRESETS.map(p => (
                      <button
                        key={p.label}
                        type="button"
                        className="chip-btn"
                        disabled={submitting}
                        onClick={() => handleQuickAdd(p)}
                      >
                        + {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={addTx} className="form">
                  <label>Amount (RM)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>Paid from account</label>
                  <select value={expenseAccount} onChange={e => setExpenseAccount(e.target.value)}>
                    {accountRows.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.name} · {money(a.balance)}
                      </option>
                    ))}
                  </select>
                  <label>Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)}>
                    {effectiveCategories.map(c => (
                      <option key={c.id}>{c.name}</option>
                    ))}
                    <option>Wants</option>
                  </select>
                  <label>Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                  <label>Note</label>
                  <input
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="e.g. lunch, tol PLUS, petrol"
                  />
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? 'Saving...' : 'Save expense'}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{monthLabel} transactions</h3>
                    <p className="muted">{tx.length} rekod bulan ini</p>
                  </div>
                </div>
                <div className="transaction-filters">
                  <input
                    aria-label="Search transactions"
                    placeholder="Search category or note..."
                    value={txSearch}
                    onChange={e => setTxSearch(e.target.value)}
                  />
                  <select
                    aria-label="Filter category"
                    value={txCategoryFilter}
                    onChange={e => setTxCategoryFilter(e.target.value)}
                  >
                    <option value="all">All categories</option>
                    {[...new Set(tx.map(x => x.category))].sort().map(c => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                {tx.filter(
                  x =>
                    (!txSearch || `${x.category} ${x.note || ''}`.toLowerCase().includes(txSearch.toLowerCase())) &&
                    (txCategoryFilter === 'all' || x.category === txCategoryFilter) &&
                    (!calendarDate || x.spent_on === calendarDate)
                ).length ? (
                  tx
                    .filter(
                      x =>
                        (!txSearch ||
                          `${x.category} ${x.note || ''}`.toLowerCase().includes(txSearch.toLowerCase())) &&
                        (txCategoryFilter === 'all' || x.category === txCategoryFilter) &&
                        (!calendarDate || x.spent_on === calendarDate)
                    )
                    .map(x => (
                      <div className="recent" key={x.id}>
                        <div>
                          <b>{x.category}</b>
                          <small>
                            {x.spent_on} · {accounts.find(a => a.id === x.account_id)?.name || 'Account'}
                            {x.note ? ' · ' + x.note : ''}
                          </small>
                        </div>
                        <strong>{money(x.amount)}</strong>
                        <button className="icon-btn" onClick={() => beginEditTx(x)} title="Edit">
                          <Settings size={15} />
                        </button>
                        <button className="icon-btn" onClick={() => removeTx(x.id)} title="Delete">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))
                ) : (
                  <p className="muted empty">Tiada transaksi sepadan dengan carian/filter.</p>
                )}
                {calendarDate && (
                  <button className="text-btn" onClick={() => setCalendarDate('')}>
                    Clear selected calendar date ×
                  </button>
                )}
              </div>
            </div>

            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>Spending calendar</h3>
                  <p className="muted">Pilih tarikh untuk tapis transaksi hari tersebut.</p>
                </div>
                <b>{monthLabel}</b>
              </div>
              <div className="calendar-grid">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <b className="calendar-weekday" key={d}>
                    {d}
                  </b>
                ))}
                {Array.from(
                  { length: (new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1, 1).getDay() + 6) % 7 },
                  (_, i) => (
                    <span className="calendar-blank" key={'b' + i} />
                  )
                )}
                {Array.from({ length: monthEnd(month) }, (_, i) => {
                  const day = i + 1;
                  const key = `${month}-${String(day).padStart(2, '0')}`;
                  const items = tx.filter(x => x.spent_on === key);
                  const total =
                    items.reduce((sum, x) => sum + safeNum(x.amount), 0) +
                    tng
                      .filter(x => x.entry_type === 'toll' && x.entry_date === key)
                      .reduce((sum, x) => sum + safeNum(x.amount), 0);
                  return (
                    <button
                      type="button"
                      key={key}
                      className={
                        'calendar-day' +
                        (calendarDate === key ? ' selected' : '') +
                        (total > 0 ? ' has-spend' : '')
                      }
                      onClick={() => setCalendarDate(calendarDate === key ? '' : key)}
                    >
                      <span>{day}</span>
                      {total > 0 && <small>{money(total)}</small>}
                    </button>
                  );
                })}
              </div>
            </div>

            {editingTx && (
              <div className="panel edit-transaction">
                <div className="section-head">
                  <div>
                    <h3>Edit transaction</h3>
                    <p className="muted">Baki akaun akan dilaraskan bersama rekod transaksi.</p>
                  </div>
                  <button className="text-btn" onClick={cancelEditTx}>
                    Cancel ×
                  </button>
                </div>
                <form className="form edit-grid" onSubmit={saveEditTx}>
                  <label>Amount (RM)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={editTxForm.amount}
                    onChange={e => setEditTxForm(f => ({ ...f, amount: e.target.value }))}
                  />
                  <label>Category</label>
                  <select
                    value={editTxForm.category}
                    onChange={e => setEditTxForm(f => ({ ...f, category: e.target.value }))}
                  >
                    {effectiveCategories.map(c => (
                      <option key={c.id}>{c.name}</option>
                    ))}
                    <option>Wants</option>
                  </select>
                  <label>Date</label>
                  <input
                    type="date"
                    required
                    value={editTxForm.spent_on}
                    onChange={e => setEditTxForm(f => ({ ...f, spent_on: e.target.value }))}
                  />
                  <label>Note</label>
                  <input
                    value={editTxForm.note}
                    onChange={e => setEditTxForm(f => ({ ...f, note: e.target.value }))}
                  />
                  <button className="primary" disabled={submitting}>
                    {submitting ? 'Saving...' : 'Save changes'}
                  </button>
                </form>
              </div>
            )}
          </section>
        )}

        {tab === 'recurring' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat label="Active commitments" value={`${activeRecurring.length} bil`} icon={Repeat} />
              <Stat
                label="Due / Overdue now"
                value={`${dueOrOverdueRecurring.length} bil`}
                icon={CalendarClock}
              />
              <Stat
                label="Est. monthly commitment"
                value={money(totalMonthlyCommitmentEst)}
                icon={Receipt}
              />
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>Add recurring bill</h3>
                <p className="muted">
                  Bil aktif yang ditambah di sini akan terus dikira secara automatik ke dalam kategori berkaitan di{' '}
                  <b>Budget settings</b>.
                </p>
                <form className="form" onSubmit={addRecurringRule}>
                  <label>Bill / commitment name</label>
                  <input
                    required
                    value={recTitle}
                    onChange={e => setRecTitle(e.target.value)}
                    placeholder="e.g. Bil Telefon, iCloud, Netflix, Coway"
                  />
                  <label>Amount (RM)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={recAmount}
                    onChange={e => setRecAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>Frequency</label>
                  <select value={recFreq} onChange={e => setRecFreq(e.target.value)}>
                    <option value="monthly">Monthly (Bulanan)</option>
                    <option value="weekly">Weekly (Mingguan)</option>
                    <option value="yearly">Yearly (Tahunan)</option>
                  </select>
                  <label>Next due date</label>
                  <input
                    type="date"
                    required
                    value={recDueDate}
                    onChange={e => setRecDueDate(e.target.value)}
                  />
                  <label>Budget category</label>
                  <select value={recCategory} onChange={e => setRecCategory(e.target.value)}>
                    {effectiveCategories.map(c => (
                      <option key={c.id}>{c.name}</option>
                    ))}
                    <option>Wants</option>
                  </select>
                  <label>Pay from account</label>
                  <select value={recAccount} onChange={e => setRecAccount(e.target.value)}>
                    {accountRows.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.name} · {money(a.balance)}
                      </option>
                    ))}
                  </select>
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? 'Saving...' : 'Save commitment'}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>Scheduled commitments</h3>
                    <p className="muted">Klik "Mark as Paid" untuk rekod bayaran & anjak tarikh seterusnya.</p>
                  </div>
                </div>
                {recurring.length ? (
                  recurring.map(r => {
                    const st = getRecurringStatus(r.next_due_date);
                    return (
                      <div className="recent" key={r.id} style={{ opacity: r.active ? 1 : 0.5 }}>
                        <div>
                          <div className="income-row-title">
                            <b>{r.title}</b>
                            {r.active ? (
                              <span className={`badge ${st.code}`}>{st.label}</span>
                            ) : (
                              <span className="badge">PAUSED</span>
                            )}
                          </div>
                          <small>
                            Next due: {r.next_due_date} · {r.frequency} · {r.category} ·{' '}
                            {accounts.find(a => a.id === r.account_id)?.name || 'Account'}
                            {r.last_paid_date ? ` · Last paid: ${r.last_paid_date}` : ''}
                          </small>
                        </div>
                        <strong>{money(r.amount)}</strong>
                        {r.active && (
                          <button
                            type="button"
                            className="secondary-btn small-btn"
                            disabled={submitting}
                            onClick={() => markRecurringPaid(r)}
                            title="Rekod bayaran & anjak tarikh seterusnya"
                          >
                            Mark as Paid
                          </button>
                        )}
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => toggleRecurringActive(r)}
                          title={r.active ? 'Jeda bil ini' : 'Aktifkan semula'}
                        >
                          <Settings size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeRecurringRule(r.id)}
                          title="Delete commitment"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <p className="muted empty">Tiada bil atau komitmen berulang didaftarkan lagi.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === 'savings' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat
                label={`Total in ${savingsAccountsList.length} savings account(s)`}
                value={money(totalSavingsAccountBalance)}
                icon={Landmark}
              />
              <Stat
                label={`Saved in ${monthLabel}`}
                value={money(monthlySavingsAchieved)}
                icon={Vault}
              />
              <Stat
                label="Monthly target (20%)"
                value={`${money(savingsLimit)} (${savingsProgressPct}%)`}
                icon={TrendingUp}
              />
            </div>

            {/* TABUNG SASARAN GAYA TABUNG MAYBANK */}
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>Tabung Sasaran (Goal Tabung)</h3>
                  <p className="muted">
                    Cipta tabung khas seperti Kahwin, Bercuti, atau Kecemasan untuk lihat baki diperlukan dan
                    cadangan simpanan bulanan mengikut tarikh sasaran.
                  </p>
                </div>
                <span className="badge savings-tag">{savingsGoals.length} TABUNG AKTIF</span>
              </div>

              <form className="tabung-form-grid" onSubmit={addSavingsGoal}>
                <input
                  required
                  placeholder="Nama tabung (cth. Kahwin / Bercuti)"
                  value={goalName}
                  onChange={e => setGoalName(e.target.value)}
                />
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  placeholder="Sasaran RM (cth. 15000)"
                  value={goalTarget}
                  onChange={e => setGoalTarget(e.target.value)}
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Simpanan sedia ada (RM)"
                  value={goalInitial}
                  onChange={e => setGoalInitial(e.target.value)}
                />
                <input
                  type="date"
                  required
                  title="Tarikh sasaran"
                  value={goalDate}
                  onChange={e => setGoalDate(e.target.value)}
                />
                <button type="submit" className="primary small-btn" disabled={submitting}>
                  <Plus size={15} /> Cipta Tabung
                </button>
              </form>

              {savingsGoals.length > 0 ? (
                <div className="stat-grid tabung-grid">
                  {savingsGoals.map(g => {
                    const target = safeNum(g.target);
                    const saved = safeNum(g.saved);
                    const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;
                    const left = Math.max(0, target - saved);
                    const [ty, tm] = todayStr().split('-').map(Number);
                    const [gy, gm] = (g.targetDate || todayStr()).split('-').map(Number);
                    const monthsLeft = Math.max(1, (gy - ty) * 12 + (gm - tm));
                    const perMonth = left > 0 ? left / monthsLeft : 0;

                    return (
                      <div className="tabung-card" key={g.id}>
                        <div className="section-head">
                          <div className="income-row-title">
                            <Target size={16} style={{ color: 'var(--accent)' }} />
                            <b>{g.name}</b>
                          </div>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => removeSavingsGoal(g.id)}
                            title="Padam tabung"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="tabung-meta">
                          <span>Terkumpul: {money(saved)}</span>
                          <b>
                            {money(target)} ({pct}%)
                          </b>
                        </div>

                        <div className="progress thin" style={{ margin: '2px 0' }}>
                          <i className="savings-fill" style={{ width: pct + '%' }} />
                        </div>

                        <div className="tabung-meta">
                          <span>Target: {g.targetDate}</span>
                          <span>Baki lagi: {money(left)}</span>
                        </div>

                        <small className="muted">
                          {left <= 0 ? (
                            <span className="green">Tahniah! Sasaran tabung ini telah tercapai.</span>
                          ) : (
                            <>
                              Cadangan simpanan: <b>{money(perMonth)} / bulan</b> ({monthsLeft} bulan lagi)
                            </>
                          )}
                        </small>

                        <div className="tabung-deposit-row">
                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="+ Tambah simpanan (RM)"
                            value={goalAddAmounts[g.id] || ''}
                            onChange={e =>
                              setGoalAddAmounts(prev => ({ ...prev, [g.id]: e.target.value }))
                            }
                          />
                          <button
                            type="button"
                            className="secondary-btn small-btn"
                            disabled={submitting}
                            onClick={() => depositToGoal(g.id)}
                          >
                            + Simpan
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="muted empty">
                  Belum ada Tabung Sasaran dicipta. Isi borang di atas untuk mulakan tabung matlamat pertama anda!
                </p>
              )}
            </div>

            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>Monthly 20% savings progress ({monthLabel})</h3>
                  <p className="muted">
                    Pindahan ke mana-mana akaun bertanda <b>Simpanan (20%)</b> dikira secara automatik ke dalam
                    sasaran bulan ini.
                  </p>
                </div>
                <b>
                  {money(monthlySavingsAchieved)} / {money(savingsLimit)}
                </b>
              </div>
              <div className="progress">
                <i className="savings-fill" style={{ width: Math.min(100, savingsProgressPct) + '%' }} />
              </div>
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>Manual savings entry</h3>
                <p className="muted">
                  Rekod deposit atau pengeluaran terus pada akaun simpanan utama ({primarySavingsAccount?.name}).
                </p>
                <form className="form" onSubmit={addSavingsLedger}>
                  <label>Entry type</label>
                  <select value={saveType} onChange={e => setSaveType(e.target.value)}>
                    <option value="deposit">Deposit (+)</option>
                    <option value="withdrawal">Withdrawal (−)</option>
                  </select>
                  <label>Amount (RM)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={saveAmount}
                    onChange={e => setSaveAmount(e.target.value)}
                    required
                  />
                  <label>Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                  <label>Note</label>
                  <input
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="e.g. monthly savings"
                  />
                  <button className="primary" disabled={submitting}>
                    {submitting ? 'Saving...' : 'Save savings entry'}
                  </button>
                </form>
              </div>
              <div className="panel">
                <h3>Savings history ({monthLabel})</h3>
                {savings.length ||
                monthTransfers.some(
                  t => savingsAccountIds.includes(t.to_account_id) || savingsAccountIds.includes(t.from_account_id)
                ) ? (
                  <>
                    {monthTransfers
                      .filter(
                        t =>
                          savingsAccountIds.includes(t.to_account_id) ||
                          savingsAccountIds.includes(t.from_account_id)
                      )
                      .map(t => {
                        const isIn = savingsAccountIds.includes(t.to_account_id);
                        return (
                          <div className="recent" key={'str_' + t.id}>
                            <div>
                              <b>{isIn ? 'Auto-tracked Transfer In' : 'Transfer Out'}</b>
                              <small>
                                {t.transfer_date} · {t.note || 'Pindahan akaun'}
                              </small>
                            </div>
                            <strong className={isIn ? 'green' : 'red'}>
                              {isIn ? '+' : '−'}
                              {money(t.amount)}
                            </strong>
                            <button className="icon-btn" onClick={() => removeTransfer(t.id)} title="Delete transfer">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        );
                      })}
                    {savings.map(x => (
                      <div className="recent" key={x.id}>
                        <div>
                          <b>{x.entry_type === 'deposit' ? 'Deposit' : 'Withdrawal'}</b>
                          <small>
                            {x.entry_date} · {x.note}
                          </small>
                        </div>
                        <strong className={x.entry_type === 'deposit' ? 'green' : 'red'}>
                          {x.entry_type === 'deposit' ? '+' : '−'}
                          {money(x.amount)}
                        </strong>
                        <button
                          className="icon-btn"
                          onClick={() => removeSavings(x.id)}
                          title="Delete savings entry"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <p className="muted empty">Tiada rekod simpanan untuk bulan ini.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === 'accounts' && (
          <section className="budget-page">
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>
                    All accounts & tabung ({accountRows.length} / {MAX_ACCOUNTS})
                  </h3>
                  <p className="muted">
                    Anda boleh tambah sehingga 10 bank, eWallet atau tabung simpanan. Tandakan akaun yang berperanan
                    sebagai <b>Simpanan (20%)</b> supaya pindahan ke akaun tersebut dikira automatik sebagai simpanan.
                  </p>
                </div>
                <b>{money(totalAccountBalance)}</b>
              </div>

              {accountRows.length < MAX_ACCOUNTS && (
                <form className="add-account-grid" onSubmit={addAccount}>
                  <input
                    required
                    placeholder="Nama bank / tabung (cth. HLB, GXBank, Tabung Kecemasan)"
                    value={newAccName}
                    onChange={e => setNewAccName(e.target.value)}
                  />
                  <select value={newAccType} onChange={e => setNewAccType(e.target.value)}>
                    <option value="bank">Bank (Perbelanjaan Harian)</option>
                    <option value="savings_tabung">Bank / Tabung Simpanan (20%)</option>
                    <option value="ewallet">eWallet (TNG / GrabPay / Mae)</option>
                    <option value="cash">Tunai / Cash Wallet</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Baki awal (RM)"
                    value={newAccBalance}
                    onChange={e => setNewAccBalance(e.target.value)}
                  />
                  <button type="submit" className="secondary-btn" disabled={submitting}>
                    <Plus size={15} /> Tambah Akaun
                  </button>
                </form>
              )}

              <div className="stat-grid account-grid">
                {accountRows.map(a => (
                  <div className="panel stat" key={a.id}>
                    <div className="account-card-top">
                      <div className="stat-icon">
                        {a.account_type === 'ewallet' ? (
                          <TrainFront size={18} />
                        ) : a.account_type === 'cash' ? (
                          <Banknote size={18} />
                        ) : a.isSavings ? (
                          <Vault size={18} />
                        ) : (
                          <Landmark size={18} />
                        )}
                      </div>
                      <div className="account-card-actions">
                        {a.isSavings && <span className="badge savings-tag">SIMPANAN 20%</span>}
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            editingAccount === a.id ? setEditingAccount(null) : beginEditAccount(a)
                          }
                          title="Edit nama, baki & peranan simpanan"
                        >
                          <Settings size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeAccount(a)}
                          title="Padam akaun"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    {editingAccount === a.id ? (
                      <form className="inline-edit-form" onSubmit={e => saveAccountDetails(e, a)}>
                        <input
                          type="text"
                          required
                          autoFocus
                          value={editAccountName}
                          onChange={e => setEditAccountName(e.target.value)}
                          placeholder="Nama akaun"
                        />
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          required
                          value={editAccountBalance}
                          onChange={e => setEditAccountBalance(e.target.value)}
                          placeholder="Baki semasa (RM)"
                        />
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 12,
                            cursor: 'pointer',
                            marginTop: 2,
                          }}
                        >
                          <input
                            type="checkbox"
                            style={{ width: 'auto' }}
                            checked={editAccountIsSavings}
                            onChange={e => setEditAccountIsSavings(e.target.checked)}
                          />
                          Jadikan Akaun Simpanan (20%)
                        </label>
                        <div className="inline-edit-actions">
                          <button type="submit" className="primary small-btn" disabled={submitting}>
                            Simpan
                          </button>
                          <button
                            type="button"
                            className="secondary-btn small-btn"
                            onClick={() => setEditingAccount(null)}
                          >
                            Batal
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <span className="muted">{a.name}</span>
                        <b>{money(a.balance)}</b>
                        <div className="section-head" style={{ marginTop: 4 }}>
                          <small className="muted">Opening: {money(a.opening_balance)}</small>
                          <button
                            type="button"
                            className="text-btn"
                            style={{ fontSize: 11 }}
                            onClick={() => toggleSavingsAccountFlag(a.id)}
                          >
                            {a.isSavings ? '✓ Akaun Simpanan' : '+ Tandai Simpanan'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <h3>Transfer between accounts (termasuk Top-up TNG & Pindahan ke Tabung)</h3>
              <p className="muted">
                Pindahan hanya mengubah baki antara akaun (tidak dikira sebagai belanja). Pindahan ke akaun bertanda{' '}
                <b>Simpanan (20%)</b> akan terus dikira memenuhi sasaran simpanan 20%.
              </p>
              <form className="form" onSubmit={makeTransfer}>
                <label>From account</label>
                <select value={fromAccount} onChange={e => setFromAccount(e.target.value)}>
                  {accountRows.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.name} — {money(a.balance)}
                    </option>
                  ))}
                </select>
                <label>To account</label>
                <select value={toAccount} onChange={e => setToAccount(e.target.value)}>
                  {accountRows.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.name} {a.isSavings ? '(Simpanan 20%)' : ''}
                    </option>
                  ))}
                </select>
                <label>Amount (RM)</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={transferAmount}
                  onChange={e => setTransferAmount(e.target.value)}
                />
                <label>Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                <label>Note</label>
                <input
                  value={transferNote}
                  onChange={e => setTransferNote(e.target.value)}
                  placeholder="e.g. Top-up TNG / Simpanan bulan ini"
                />
                <button className="primary" disabled={submitting}>
                  <ArrowLeftRight size={17} /> {submitting ? 'Processing...' : 'Confirm transfer'}
                </button>
              </form>
            </div>

            <div className="panel">
              <h3>Transfers · {monthLabel}</h3>
              {monthTransfers.length ? (
                monthTransfers.map(t => (
                  <div className="recent" key={t.id}>
                    <div>
                      <b>
                        {accountRows.find(a => a.id === t.from_account_id)?.name || 'Account'} →{' '}
                        {accountRows.find(a => a.id === t.to_account_id)?.name || 'Account'}
                      </b>
                      <small>
                        {t.transfer_date} · {t.note || 'No note'}
                      </small>
                    </div>
                    <strong>{money(t.amount)}</strong>
                    <button className="icon-btn" onClick={() => removeTransfer(t.id)} title="Delete transfer">
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="muted empty">No transfers for this month.</p>
              )}
            </div>

            <div className="panel">
              <h3>Account activity · {monthLabel}</h3>
              <p className="muted">
                Semua aktiviti akaun termasuk pendapatan, perbelanjaan, eWallet, Cash dan pindahan. Padam rekod
                di sini untuk membatalkan kesannya pada baki.
              </p>
              {accountEntries.filter(x => x.entry_date?.startsWith(month)).length ? (
                accountEntries
                  .filter(x => x.entry_date?.startsWith(month))
                  .slice()
                  .sort((a, b) => (b.entry_date || '').localeCompare(a.entry_date || ''))
                  .map(x => (
                    <div className="recent" key={x.id}>
                      <div>
                        <b>
                          {accounts.find(a => a.id === x.account_id)?.name || 'Account'} ·{' '}
                          {x.note || x.source_type}
                        </b>
                        <small>
                          {x.entry_date} · {x.source_type} · {x.entry_type === 'credit' ? 'Money in' : 'Money out'}
                        </small>
                      </div>
                      <strong className={x.entry_type === 'credit' ? 'green' : 'red'}>
                        {x.entry_type === 'credit' ? '+' : '−'}
                        {money(x.amount)}
                      </strong>
                      <button
                        className="icon-btn"
                        onClick={() => removeAccountEntry(x)}
                        title="Delete account activity"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))
              ) : (
                <p className="muted empty">No account activity for this month.</p>
              )}
            </div>
          </section>
        )}

        {tab === 'report' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat label={`Spent (${monthLabel})`} value={money(spent)} icon={Receipt} />
              <Stat
                label="Vs previous month"
                value={
                  prevStats.spent === 0
                    ? 'Tiada rekod lepas'
                    : `${spentDiff >= 0 ? '+' : '−'}${money(Math.abs(spentDiff))} (${
                        spentDiffPct >= 0 ? '+' : ''
                      }${spentDiffPct}%)`
                }
                icon={TrendingUp}
              />
              <Stat label="Needs budget left" value={money(remaining)} icon={Wallet} />
            </div>

            <div className="panel report">
              <div className="section-head">
                <div>
                  <h3>{monthLabel} spending report</h3>
                  <p className="muted">
                    Perbandingan bulan lalu: {money(prevStats.spent)} dibelanjakan ·{' '}
                    {money(prevStats.income)} pendapatan diterima.
                  </p>
                </div>
                <button type="button" className="secondary-btn" onClick={exportMonthlyCSV}>
                  <Download size={15} /> Export CSV
                </button>
              </div>

              <div className="chart">
                <ResponsiveContainer width="100%" height="260">
                  <BarChart data={categoryRows}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
                    <XAxis dataKey="name" stroke={chartAxisColor} />
                    <YAxis stroke={chartAxisColor} />
                    <Tooltip formatter={v => money(v)} />
                    <Bar dataKey="used" fill={chartFillColor} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <h3>Daily spending</h3>
              <div className="chart">
                <ResponsiveContainer width="100%" height="220">
                  <AreaChart data={daily}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
                    <XAxis dataKey="day" stroke={chartAxisColor} />
                    <YAxis stroke={chartAxisColor} />
                    <Tooltip formatter={v => money(v)} />
                    <Area
                      dataKey="total"
                      stroke={chartFillColor}
                      fill={chartFillColor}
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="report-total">
                <span>Needs budget remaining</span>
                <b>{money(remaining)}</b>
              </div>
            </div>
          </section>
        )}

        <footer>
          My Budget Tracker · {monthLabel} · Your records are stored in your own Supabase account.
        </footer>
      </main>
    </div>
  );
}

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="panel stat">
      <div className="stat-icon">
        <Icon size={18} />
      </div>
      <span className="muted">{label}</span>
      <b>{value}</b>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);