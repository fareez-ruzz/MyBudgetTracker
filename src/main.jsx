import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowDownCircle,
  ArrowLeftRight,
  Banknote,
  CalendarClock,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Globe,
  HandCoins,
  HelpCircle,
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

const TEXT = {
  bm: {
    eyebrow: 'KEWANGAN PERIBADI ANDA',
    groups: {
      overview: 'OVERVIEW',
      money: 'MONEY MANAGEMENT',
      planning: 'PLANNING',
      records: 'MONITORING & RECORDS',
    },
    nav: {
      overview: 'Ringkasan',
      income: 'Pendapatan',
      expenses: 'Belanja',
      accounts: 'Akaun',
      budget: 'Bajet',
      recurring: 'Bil Tetap',
      debts: 'Hutang',
      savings: 'Simpanan & Tabung',
      report: 'Laporan & Ramalan',
    },
    titles: {
      overview: 'Perancangan kewangan bermula di sini.',
      income: 'Pengurusan pendapatan',
      expenses: 'Perbelanjaan harian & kalendar',
      accounts: 'Akaun, tabung & pindahan',
      budget: 'Tetapan bajet bulanan',
      recurring: 'Bil berulang & komitmen',
      debts: 'Pengurusan hutang & pinjaman',
      savings: 'Simpanan & Tabung Sasaran',
      report: 'Laporan bulanan & ramalan tunai',
    },
    loginBtn: 'Log masuk',
    signupBtn: 'Daftar akaun',
    logoutBtn: 'Log keluar',
    lightMode: 'Mod Siang',
    nightMode: 'Mod Malam',
    welcomeTitle: name => `Hai, ${name}!`,
    welcomeSub: 'Selamat kembali ke My Budget Tracker.',
    welcomeCta: 'Mula Urus Bajet',
    totalBudget: 'jumlah bajet',
    spent: 'Dibelanjakan',
    available: 'Baki tersedia',
    needsLeft: 'Baki bajet keperluan',
    needsAlloc: 'Peruntukan keperluan',
    sweepBtn: amt => `Bawa lebihan (${amt}) ke tabung simpanan`,
    savingsAchieved: 'Simpanan dicapai (20%)',
    achievedBadge: 'TERCAPAI',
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
    // Income
    incRoutingLbl: 'Agihan bajet (70/10/20)',
    incRouteCurrent: 'Masukkan ke Bajet Bulan Ini',
    incRouteNext: 'Masukkan ke Bajet Bulan Depan',
    incRouteNone: 'Jangan Masuk Bajet (Duit Bebas / Random)',
    incRecurringChk: 'Pendapatan tetap bulanan (Auto-papar setiap bulan)',
    incReceived: 'Diterima',
    incExpected: 'Dijangka',
    incProjected: 'Jumlah unjuran pendapatan',
    incAddTitle: 'Tambah sumber pendapatan',
    incAddSub: 'Rekod gaji, elaun atau pendapatan sampingan. Status "Diterima" terus mengkreditkan akaun penerima.',
    incSourceLbl: 'Nama sumber',
    incAmountLbl: 'Amaun (RM)',
    incAccLbl: 'Kreditkan ke akaun',
    incStatusLbl: 'Status',
    incStatusRec: 'Diterima (Sudah masuk akaun)',
    incStatusExp: 'Dijangka (Belum masuk)',
    incDateLbl: 'Tarikh',
    incNoteLbl: 'Nota',
    incSaveBtn: 'Simpan pendapatan',
    incListTitle: 'Rekod pendapatan',
    incSetBudgetBtn: 'Jadikan bajet bulanan →',
    incEmpty: 'Tiada rekod pendapatan untuk bulan ini.',
    // Budget
    budSplitTitle: 'Pendapatan & pembahagian automatik',
    budSplitSub: 'Masukkan gaji bulan ini. Sistem terus kira 70% keperluan, 10% kehendak dan 20% simpanan.',
    budIncomeLbl: 'Gaji / pendapatan bulan ini (RM)',
    budWorkdaysLbl: 'Hari bekerja bulan ini',
    budCatTitle: 'Keperluan · Subkategori',
    budCatSub: 'Sunting nama kategori atau pilih mod kiraan (Tetap Sebulan, Harian × Hari Bekerja, atau Harian × Semua Hari Bulan Ini).',
    budModeFixed: 'Tetap sebulan (RM)',
    budModeWork: d => `Sehari × Hari bekerja (${d}d)`,
    budModeAll: d => `Sehari × Setiap hari (${d}d)`,
    budModeFlex: 'Fleksibel (Guna baki 70% · Tiada had tetap)',
    budAddCatBtn: 'Tambah kategori',
    budUnalloc: 'Baki keperluan belum diagih',
    budSaveBtn: 'Simpan peruntukan bulan ini',
    // Expenses
    expAddTitle: 'Tambah perbelanjaan harian',
    expQuickTitle: 'Quick-Add (rekod pantas satu klik)',
    expPaidFrom: 'Bayar dari akaun',
    expCategory: 'Kategori',
    expSaveBtn: 'Simpan perbelanjaan',
    expListTitle: 'Transaksi',
    expSearchPh: 'Cari kategori atau nota...',
    expAllCats: 'Semua kategori',
    expEmpty: 'Tiada transaksi sepadan dengan carian/filter.',
    expCalTitle: 'Kalendar kewangan bersepadu',
    expCalSub: 'Gabungan tarikh belanja, gaji, bil tetap, hutang & tabung. Klik tarikh untuk tapis.',
    expEditTitle: 'Sunting transaksi',
    expEditSub: 'Baki akaun akan dilaraskan bersama rekod transaksi.',
    // Recurring
    recActive: 'Komitmen aktif',
    recDue: 'Perlu dibayar / Tertunggak',
    recEst: 'Anggaran komitmen bulanan',
    recAddTitle: 'Tambah bil berulang',
    recAddSub: 'Bil aktif yang ditambah di sini akan terus dikira secara automatik ke dalam kategori berkaitan di Tetapan Bajet.',
    recNameLbl: 'Nama bil / komitmen',
    recFreqLbl: 'Kekerapan',
    recNextDueLbl: 'Tarikh bayaran seterusnya',
    recCatLbl: 'Kategori bajet',
    recPayFromLbl: 'Bayar dari akaun',
    recSaveBtn: 'Simpan komitmen',
    recListTitle: 'Komitmen berjadual',
    recListSub: 'Klik "Sudah Bayar" untuk rekod bayaran & anjak tarikh seterusnya, atau ikon gear untuk sunting.',
    recMarkPaid: 'Sudah Bayar',
    recEditTitle: 'Sunting komitmen berulang',
    recEditSub: 'Kemas kini maklumat bil berulang atau status aktifnya.',
    recEmpty: 'Tiada bil atau komitmen berulang didaftarkan lagi.',
    // Debts
    debtPayableTotal: 'Baki hutang perlu dibayar',
    debtReceivableTotal: 'Baki orang hutang anda',
    debtActiveCount: 'Rekod hutang aktif',
    debtAddTitle: 'Tambah rekod hutang',
    debtAddSub: 'Asingkan hutang yang perlu anda bayar daripada hutang orang lain kepada anda.',
    debtTypeLbl: 'Jenis hutang',
    debtTypePay: 'Hutang Saya Bayar (Payable)',
    debtTypeRec: 'Orang Hutang Saya (Receivable)',
    debtPartyLbl: 'Nama pemberi / penerima hutang',
    debtTitleLbl: 'Perkara / Tajuk hutang',
    debtPrincipalLbl: 'Jumlah asal (RM)',
    debtStartLbl: 'Tarikh mula',
    debtDueLbl: 'Tarikh perlu dibayar',
    debtSaveBtn: 'Simpan rekod hutang',
    debtListPayTitle: 'Hutang saya perlu bayar (Payables)',
    debtListRecTitle: 'Hutang orang kepada saya (Receivables)',
    debtPayBtn: 'Bayar Separa',
    debtSettleBtn: 'Terima Bayaran',
    debtAddMoreBtn: '+ Tambah',
    debtAddMoreTitle: 'Tambah Jumlah Hutang',
    debtAddMoreSub: 'Jumlah asal dan baki hutang akan dikemas kini secara automatik.',
    debtEmpty: 'Tiada rekod hutang dalam kategori ini.',
    // Savings & Goals
    savTotalAcc: n => `Jumlah dalam ${n} akaun simpanan`,
    savThisMonth: 'Simpanan bulan ini',
    savTarget20: 'Sasaran bulanan (20%)',
    goalTitle: 'Tabung Sasaran (Goal Tabung)',
    goalSub: 'Cipta tabung khas seperti Kahwin, Bercuti, atau Kecemasan untuk lihat baki diperlukan dan cadangan simpanan bulanan.',
    goalCreateBtn: 'Cipta Tabung',
    goalCollected: 'Terkumpul',
    goalTarget: 'Sasaran',
    goalLeft: 'Baki lagi',
    goalDone: 'Tahniah! Sasaran tabung ini telah tercapai.',
    goalSuggest: (amt, m) => `Cadangan simpanan: ${amt} / bulan (${m} bulan lagi)`,
    goalAddBtn: '+ Simpan',
    goalEmpty: 'Belum ada Tabung Sasaran dicipta. Isi borang di atas untuk mulakan tabung matlamat pertama anda!',
    savProgTitle: 'Kemajuan sasaran simpanan 20%',
    savProgSub: 'Jumlah baki akaun simpanan (20%) dan simpanan bulan ini dikira secara automatik.',
    savManTitle: 'Rekod simpanan manual',
    savManSub: 'Rekod deposit atau pengeluaran terus pada akaun simpanan utama.',
    savSaveBtn: 'Simpan rekod simpanan',
    savHistTitle: 'Sejarah simpanan',
    savEmpty: 'Tiada rekod simpanan untuk bulan ini.',
    // Accounts
    accAllTitle: 'Semua akaun & tabung',
    accAllSub: 'Anda boleh tambah sehingga 10 bank, eWallet atau tabung simpanan. Tandakan akaun yang berperanan sebagai Simpanan (20%).',
    accAddBtn: 'Tambah Akaun',
    accEditTitle: 'Sunting akaun & tabung',
    accEditSub: 'Kemas kini nama, baki semasa atau peranan Simpanan (20%).',
    accTransferTitle: 'Pindahan antara akaun (termasuk Top-up TNG & Tabung)',
    accTransferSub: 'Pindahan hanya mengubah baki antara akaun (tidak dikira sebagai belanja).',
    accFrom: 'Dari akaun',
    accTo: 'Ke akaun',
    accConfirmTrf: 'Sahkan pindahan',
    accTrfHist: 'Sejarah pindahan',
    accActHist: 'Aktiviti akaun',
    accActSub: 'Semua aktiviti akaun termasuk pendapatan, perbelanjaan, eWallet, Cash dan pindahan.',
    // Report & Forecast
    repSpent: 'Dibelanjakan',
    repVsPrev: 'Berbanding bulan lepas',
    repNeedsLeft: 'Baki bajet keperluan',
    repTitle: 'Laporan perbelanjaan & eksport',
    repDailyTitle: 'Perbelanjaan harian',
    forecastTitle: 'Ramalan Aliran Tunai (Hujung Bulan & 30 Hari)',
    forecastSub: 'Anggaran berdasarkan baki semasa, pendapatan dijangka, serta bil berulang/hutang belum dibayar.',
    saveChanges: 'Simpan perubahan',
    cancel: 'Batal',
  },
  en: {
    eyebrow: 'YOUR FINANCE AT A GLANCE',
    groups: {
      overview: 'OVERVIEW',
      money: 'MONEY MANAGEMENT',
      planning: 'PLANNING',
      records: 'MONITORING & RECORDS',
    },
    nav: {
      overview: 'Overview',
      income: 'Income',
      expenses: 'Expenses',
      accounts: 'Accounts',
      budget: 'Budget',
      recurring: 'Recurring',
      debts: 'Debts',
      savings: 'Savings & Goals',
      report: 'Report & Forecast',
    },
    titles: {
      overview: 'Good budgeting starts here.',
      income: 'Income management',
      expenses: 'Daily expenses & calendar',
      accounts: 'Accounts, tabung & transfers',
      budget: 'Monthly budget settings',
      recurring: 'Recurring bills & commitments',
      debts: 'Debt & loan management',
      savings: 'Savings & Goal Tabung',
      report: 'Monthly report & cashflow forecast',
    },
    loginBtn: 'Log in',
    signupBtn: 'Create account',
    logoutBtn: 'Log out',
    lightMode: 'Light Mode',
    nightMode: 'Night Mode',
    welcomeTitle: name => `Hi, ${name}!`,
    welcomeSub: 'Welcome back to My Budget Tracker.',
    welcomeCta: 'Start Budgeting',
    totalBudget: 'total budget',
    spent: 'Spent',
    available: 'Available',
    needsLeft: 'Needs budget left',
    needsAlloc: 'Needs allocation',
    sweepBtn: amt => `Sweep surplus (${amt}) to savings tabung`,
    savingsAchieved: 'Savings achieved (20%)',
    achievedBadge: 'ACHIEVED',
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
    // Income
    incRoutingLbl: 'Budget routing (70/10/20)',
    incRouteCurrent: 'Add to This Month’s Budget',
    incRouteNext: 'Add to Next Month’s Budget',
    incRouteNone: 'Exclude from Budget (Extra / Random Cash)',
    incRecurringChk: 'Monthly fixed income (Auto-appear every month)',
    incReceived: 'Received',
    incExpected: 'Expected',
    incProjected: 'Total projected income',
    incAddTitle: 'Add income source',
    incAddSub: 'Record salary, allowance, or side income. "Received" immediately credits the selected account.',
    incSourceLbl: 'Source name',
    incAmountLbl: 'Amount (RM)',
    incAccLbl: 'Credit to account',
    incStatusLbl: 'Status',
    incStatusRec: 'Received (Credited to account)',
    incStatusExp: 'Expected (Pending)',
    incDateLbl: 'Date',
    incNoteLbl: 'Note',
    incSaveBtn: 'Save income',
    incListTitle: 'Income records',
    incSetBudgetBtn: 'Set as monthly budget →',
    incEmpty: 'No income records for this month.',
    // Budget
    budSplitTitle: 'Income & automatic split',
    budSplitSub: 'Enter this month’s income. The system automatically splits 70% needs, 10% wants, and 20% savings.',
    budIncomeLbl: 'Monthly income (RM)',
    budWorkdaysLbl: 'Workdays this month',
    budCatTitle: 'Needs · Subcategories',
    budCatSub: 'Edit category names or choose calculation mode (Fixed Monthly, Daily × Workdays, or Daily × All Days in Month).',
    budModeFixed: 'Fixed monthly (RM)',
    budModeWork: d => `Daily × Workdays (${d}d)`,
    budModeAll: d => `Daily × All days (${d}d)`,
    budModeFlex: 'Flexible (Uses unallocated 70% · No fixed cap)',
    budAddCatBtn: 'Add category',
    budUnalloc: 'Unallocated needs balance',
    budSaveBtn: "Save this month's allocation",
    // Expenses
    expAddTitle: 'Add daily expense',
    expQuickTitle: 'Quick-Add (one-tap logging)',
    expPaidFrom: 'Paid from account',
    expCategory: 'Category',
    expSaveBtn: 'Save expense',
    expListTitle: 'Transactions',
    expSearchPh: 'Search category or note...',
    expAllCats: 'All categories',
    expEmpty: 'No transactions match your search/filter.',
    expCalTitle: 'Unified financial calendar',
    expCalSub: 'Combines expenses, payday, recurring bills, debts & savings goals. Click a date to filter.',
    expEditTitle: 'Edit transaction',
    expEditSub: 'Your account balance will automatically adjust with this edit.',
    // Recurring
    recActive: 'Active commitments',
    recDue: 'Due / Overdue now',
    recEst: 'Est. monthly commitment',
    recAddTitle: 'Add recurring bill',
    recAddSub: 'Active bills added here automatically sync and lock the corresponding category in Budget Settings.',
    recNameLbl: 'Bill / commitment name',
    recFreqLbl: 'Frequency',
    recNextDueLbl: 'Next due date',
    recCatLbl: 'Budget category',
    recPayFromLbl: 'Pay from account',
    recSaveBtn: 'Save commitment',
    recListTitle: 'Scheduled commitments',
    recListSub: 'Click "Mark as Paid" to record payment and advance the next due date, or click gear to edit.',
    recMarkPaid: 'Mark as Paid',
    recEditTitle: 'Edit recurring commitment',
    recEditSub: 'Update bill details, schedule, or active status.',
    recEmpty: 'No recurring bills or commitments registered yet.',
    // Debts
    debtPayableTotal: 'Outstanding debt to pay',
    debtReceivableTotal: 'Owed to you (Receivable)',
    debtActiveCount: 'Active debt records',
    debtAddTitle: 'Add debt record',
    debtAddSub: 'Separate debts you owe from money others owe you.',
    debtTypeLbl: 'Debt direction',
    debtTypePay: 'Debt I Owe (Payable)',
    debtTypeRec: 'Owed to Me (Receivable)',
    debtPartyLbl: 'Lender / Borrower name',
    debtTitleLbl: 'Debt title / item',
    debtPrincipalLbl: 'Original principal (RM)',
    debtStartLbl: 'Start date',
    debtDueLbl: 'Due date',
    debtSaveBtn: 'Save debt record',
    debtListPayTitle: 'Debts I owe (Payables)',
    debtListRecTitle: 'Debts owed to me (Receivables)',
    debtPayBtn: 'Record Payment',
    debtSettleBtn: 'Receive Payment',
    debtAddMoreBtn: '+ Add More',
    debtAddMoreTitle: 'Increase Debt Principal',
    debtAddMoreSub: 'Original principal and remaining balance will be updated automatically.',
    debtEmpty: 'No debt records in this section.',
    // Savings & Goals
    savTotalAcc: n => `Total in ${n} savings account(s)`,
    savThisMonth: 'Saved this month',
    savTarget20: 'Monthly target (20%)',
    goalTitle: 'Goal Tabung (Target Savings)',
    goalSub: 'Create dedicated goals like Wedding, Vacation, or Emergency Fund to track remaining balance and monthly target.',
    goalCreateBtn: 'Create Tabung',
    goalCollected: 'Saved',
    goalTarget: 'Target',
    goalLeft: 'Remaining',
    goalDone: 'Congratulations! You have reached this goal.',
    goalSuggest: (amt, m) => `Suggested saving: ${amt} / month (${m} month(s) left)`,
    goalAddBtn: '+ Save',
    goalEmpty: 'No Goal Tabung created yet. Fill the form above to start your first savings goal!',
    savProgTitle: 'Monthly 20% savings target progress',
    savProgSub: 'Your designated Savings (20%) account balance and monthly savings are automatically recognized.',
    savManTitle: 'Manual savings entry',
    savManSub: 'Record direct deposits or withdrawals on your primary savings account.',
    savSaveBtn: 'Save savings entry',
    savHistTitle: 'Savings history',
    savEmpty: 'No savings records for this month.',
    // Accounts
    accAllTitle: 'All accounts & tabung',
    accAllSub: 'Add up to 10 banks, eWallets, or savings tabung. Mark which accounts count toward Savings (20%).',
    accAddBtn: 'Add Account',
    accEditTitle: 'Edit account & tabung',
    accEditSub: 'Update account name, current balance, or Savings (20%) role.',
    accTransferTitle: 'Transfer between accounts (including TNG Top-up & Tabung)',
    accTransferSub: 'Transfers only move balances between accounts and are never counted as expenses.',
    accFrom: 'From account',
    accTo: 'To account',
    accConfirmTrf: 'Confirm transfer',
    accTrfHist: 'Transfers history',
    accActHist: 'Account activity',
    accActSub: 'All account movements including income, expenses, eWallet, cash, and transfers.',
    // Report & Forecast
    repSpent: 'Spent',
    repVsPrev: 'Vs previous month',
    repNeedsLeft: 'Needs budget left',
    repTitle: 'Spending report & export',
    repDailyTitle: 'Daily spending',
    forecastTitle: 'Cashflow Forecast (Month-End & 30 Days)',
    forecastSub: 'Projected from current balance, expected income, and unpaid recurring/debt commitments.',
    saveChanges: 'Save changes',
    cancel: 'Cancel',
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

const formatDisplayDate = (iso, lang = 'en') => {
  if (!iso) return lang === 'bm' ? 'Pilih tarikh' : 'Select date';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'bm' ? 'ms-MY' : 'en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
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

const nextMonthStr = m => {
  const [y, mo] = m.split('-').map(Number);
  const d = new Date(y, mo, 1);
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
  if (mode === 'flexible') return 0;
  if (mode === 'workdays') return Number((safeNum(c.dailyAmount) * safeNum(workdays)).toFixed(2));
  if (mode === 'alldays') return Number((safeNum(c.dailyAmount) * safeNum(totalMonthDays)).toFixed(2));
  return safeNum(c.budget);
};

const defaultCategories = (dailyFood = 15, workdays = 23) => [
  { id: 'food', name: 'Makan', calcMode: 'workdays', daily: true, dailyAmount: dailyFood, budget: dailyFood * workdays },
  { id: 'toll', name: 'Tol', calcMode: 'fixed', dailyAmount: 0, budget: 100 },
  { id: 'petrol', name: 'Minyak', calcMode: 'fixed', dailyAmount: 0, budget: 200 },
  { id: 'bills', name: 'Bil & Utiliti', calcMode: 'fixed', dailyAmount: 0, budget: 300 },
  { id: 'others_flex', name: 'Lain-lain Keperluan', calcMode: 'flexible', dailyAmount: 0, budget: 0 },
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
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const LEGAL_VERSION = '2026-12-v1';

/* --- CUSTOM LIQUID GLASS SELECT DROPDOWN (PORTAL) --- */
function GlassSelect({ value, onChange, options, placeholder = 'Select...' }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 200 });
  const ref = useRef(null);
  const menuRef = useRef(null);

  const updatePos = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 220 && rect.top > 220;
    setCoords({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left: rect.left,
      width: rect.width,
      openUp,
    });
  };

  useEffect(() => {
    if (!open) return;
    updatePos();
    const handleOutside = e => {
      if (
        ref.current &&
        !ref.current.contains(e.target) &&
        (!menuRef.current || !menuRef.current.contains(e.target))
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('scroll', updatePos, true);
    window.addEventListener('resize', updatePos);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('scroll', updatePos, true);
      window.removeEventListener('resize', updatePos);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [open]);

  const selectedObj = options.find(o => String(o.value) === String(value));

  return (
    <div className={`glass-select ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="glass-select-trigger" onClick={() => setOpen(o => !o)}>
        <span>{selectedObj ? selectedObj.label : placeholder}</span>
        <ChevronDown size={15} style={{ opacity: 0.7, flexShrink: 0 }} />
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            className="glass-select-menu"
            style={{
              left: coords.left,
              width: Math.max(190, coords.width),
              ...(coords.openUp
                ? { bottom: window.innerHeight - coords.top, top: 'auto' }
                : { top: coords.top }),
            }}
          >
            {options.map(opt => {
              const isSel = String(opt.value) === String(value);
              return (
                <button
                  type="button"
                  key={opt.value}
                  className={`glass-select-option ${isSel ? 'selected' : ''}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  {isSel && <Check size={14} />}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}

/* --- CUSTOM LIQUID GLASS DATE PICKER (PORTAL) --- */
function GlassDatePicker({ value, onChange, lang = 'en', allowClear = false }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, openUp: false });
  const baseIso = value || todayStr();
  const [viewYear, setViewYear] = useState(() => Number(baseIso.slice(0, 4)));
  const [viewMonth, setViewMonth] = useState(() => Number(baseIso.slice(5, 7)) - 1);
  const ref = useRef(null);
  const popRef = useRef(null);

  useEffect(() => {
    if (value && value.length >= 7) {
      setViewYear(Number(value.slice(0, 4)));
      setViewMonth(Number(value.slice(5, 7)) - 1);
    }
  }, [value]);

  const updatePos = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 330 && rect.top > 330;
    const maxLeft = Math.max(12, window.innerWidth - 300);
    setCoords({
      top: openUp ? rect.top - 8 : rect.bottom + 8,
      left: Math.min(rect.left, maxLeft),
      openUp,
    });
  };

  useEffect(() => {
    if (!open) return;
    updatePos();
    const handleOutside = e => {
      if (
        ref.current &&
        !ref.current.contains(e.target) &&
        (!popRef.current || !popRef.current.contains(e.target))
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('scroll', updatePos, true);
    window.addEventListener('resize', updatePos);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('scroll', updatePos, true);
      window.removeEventListener('resize', updatePos);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [open]);

  const shiftCalMonth = delta => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const monthTitle = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    lang === 'bm' ? 'ms-MY' : 'en-MY',
    { month: 'long', year: 'numeric' }
  );

  const firstWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
  const today = todayStr();

  return (
    <div className={`glass-date-wrap ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="glass-date-trigger" onClick={() => setOpen(o => !o)}>
        <span>{formatDisplayDate(value, lang)}</span>
        <CalendarDays size={15} style={{ opacity: 0.72, flexShrink: 0 }} />
      </button>

      {open &&
        createPortal(
          <div
            ref={popRef}
            className="glass-date-popover"
            style={{
              left: coords.left,
              ...(coords.openUp
                ? { bottom: window.innerHeight - coords.top, top: 'auto' }
                : { top: coords.top }),
            }}
          >
            <div className="glass-date-head">
              <button type="button" className="icon-btn" onClick={() => shiftCalMonth(-1)}>
                <ChevronLeft size={15} />
              </button>
              <b>{monthTitle}</b>
              <button type="button" className="icon-btn" onClick={() => shiftCalMonth(1)}>
                <ChevronRight size={15} />
              </button>
            </div>

            <div className="glass-date-weekdays">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(w => (
                <span key={w}>{w}</span>
              ))}
            </div>

            <div className="glass-date-grid">
              {Array.from({ length: firstWeekday }, (_, i) => (
                <span key={'pad_' + i} />
              ))}
              {Array.from({ length: totalDays }, (_, i) => {
                const dNum = i + 1;
                const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
                const isSelected = iso === value;
                const isToday = iso === today;
                return (
                  <button
                    type="button"
                    key={iso}
                    className={`glass-date-cell ${isSelected ? 'selected' : ''} ${isToday && !isSelected ? 'today' : ''}`}
                    onClick={() => {
                      onChange(iso);
                      setOpen(false);
                    }}
                  >
                    {dNum}
                  </button>
                );
              })}
            </div>

            <div className="glass-date-foot">
              {allowClear && value ? (
                <button
                  type="button"
                  className="text-btn"
                  style={{ fontSize: 11.5, color: 'var(--red)' }}
                  onClick={() => {
                    onChange('');
                    setOpen(false);
                  }}
                >
                  {lang === 'bm' ? 'Kosongkan' : 'Clear'}
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="text-btn"
                style={{ fontSize: 11.5 }}
                onClick={() => {
                  onChange(today);
                  setOpen(false);
                }}
              >
                {lang === 'bm' ? 'Hari Ini' : 'Today'}
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

/* --- CUSTOM LIQUID GLASS MONTH PICKER (PORTAL) --- */
function GlassMonthPicker({ value, onChange, label, lang }) {
  const [open, setOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(() => Number(value.slice(0, 4)));
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const ref = useRef(null);
  const popRef = useRef(null);

  useEffect(() => {
    setPickerYear(Number(value.slice(0, 4)));
  }, [value]);

  const updatePos = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const maxLeft = Math.max(12, window.innerWidth - 284);
    setCoords({
      top: rect.bottom + 8,
      left: Math.min(rect.left, maxLeft),
    });
  };

  useEffect(() => {
    if (!open) return;
    updatePos();
    const handleOutside = e => {
      if (
        ref.current &&
        !ref.current.contains(e.target) &&
        (!popRef.current || !popRef.current.contains(e.target))
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('scroll', updatePos, true);
    window.addEventListener('resize', updatePos);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('scroll', updatePos, true);
      window.removeEventListener('resize', updatePos);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [open]);

  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="month-picker-wrap" ref={ref}>
      <button type="button" className="month-picker-btn" onClick={() => setOpen(o => !o)}>
        <span>{label}</span>
        <CalendarDays size={14} style={{ opacity: 0.75 }} />
      </button>
      {open &&
        createPortal(
          <div
            ref={popRef}
            className="month-popover"
            style={{ top: coords.top, left: coords.left }}
          >
            <div className="month-popover-head">
              <button type="button" className="icon-btn" onClick={() => setPickerYear(y => y - 1)}>
                <ChevronLeft size={15} />
              </button>
              <b>{pickerYear}</b>
              <button type="button" className="icon-btn" onClick={() => setPickerYear(y => y + 1)}>
                <ChevronRight size={15} />
              </button>
            </div>
            <div className="month-popover-grid">
              {shortMonths.map((mName, idx) => {
                const mStr = `${pickerYear}-${String(idx + 1).padStart(2, '0')}`;
                const active = mStr === value;
                return (
                  <button
                    type="button"
                    key={mStr}
                    className={`month-popover-cell ${active ? 'active' : ''}`}
                    onClick={() => {
                      onChange(mStr);
                      setOpen(false);
                    }}
                  >
                    {mName}
                  </button>
                );
              })}
            </div>
            <div className="month-popover-foot">
              <button
                type="button"
                className="text-btn"
                style={{ fontSize: 11.5 }}
                onClick={() => {
                  onChange(currentMonth());
                  setOpen(false);
                }}
              >
                {lang === 'bm' ? 'Bulan ini' : 'This month'}
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('mbt_theme') || 'night');
  const [lang, setLang] = useState(() => localStorage.getItem('mbt_lang') || 'bm');
  const t = TEXT[lang] || TEXT.bm;
  const msg = (bm, en) => (lang === 'bm' ? bm : en);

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
  const [authView, setAuthView] = useState('login');
  const [signupUsername, setSignupUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authMsg, setAuthMsg] = useState('');

  const isManualLoginRef = useRef(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [requireConsentBanner, setRequireConsentBanner] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');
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

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const handleInvalid = e => {
      e.preventDefault();
      const el = e.target;
      if (!(el instanceof HTMLElement)) return;

      el.classList.add('input-invalid');
      el.focus();

      // Buang tanda merah sebaik pengguna mula menaip
      const clearErr = () => {
        el.classList.remove('input-invalid');
        const next = el.parentElement?.querySelector('.glass-field-error');
        if (next) next.remove();
        el.removeEventListener('input', clearErr);
        el.removeEventListener('change', clearErr);
      };
      el.addEventListener('input', clearErr);
      el.addEventListener('change', clearErr);

      // Cipta mesej kapsul Liquid Glass di bawah input jika belum ada
      const parent = el.parentElement;
      if (parent && !parent.querySelector('.glass-field-error')) {
        const badge = document.createElement('div');
        badge.className = 'glass-field-error';
        const customText = el.validity?.valueMissing
          ? msg('Sila isi ruangan ini.', 'Please fill out this field.')
          : el.validity?.rangeUnderflow
          ? msg('Nilai terlalu rendah.', 'Value is too low.')
          : msg('Sila masukkan nilai yang sah.', 'Please enter a valid value.');
        badge.textContent = `⚠ ${customText}`;
        el.insertAdjacentElement('afterend', badge);
      }

      setNotice(msg('Sila lengkapkan ruangan yang bertanda merah.', 'Please complete the highlighted field.'));
    };

    document.addEventListener('invalid', handleInvalid, true);
    return () => document.removeEventListener('invalid', handleInvalid, true);
  }, [lang]);

  useEffect(() => {
    if (!session || !supabase) return;
    let idleTimer;
    const resetIdleTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(async () => {
        await supabase.auth.signOut();
        setAuthMsg(
          lang === 'bm'
            ? 'Sesi anda telah tamat secara automatik selepas 30 minit tidak aktif.'
            : 'You have been automatically logged out after 30 minutes of inactivity.'
        );
      }, IDLE_TIMEOUT_MS);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(ev => window.addEventListener(ev, resetIdleTimer, { passive: true }));
    resetIdleTimer();

    return () => {
      clearTimeout(idleTimer);
      events.forEach(ev => window.removeEventListener(ev, resetIdleTimer));
    };
  }, [session, lang]);

  const [tx, setTx] = useState([]);
  const [prevStats, setPrevStats] = useState({ spent: 0, income: 0 });
  const [tng, setTng] = useState([]);
  const [savings, setSavings] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [debts, setDebts] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [accountEntries, setAccountEntries] = useState([]);
  const [transfers, setTransfers] = useState([]);

  // Add category
  const [newCat, setNewCat] = useState('');
  const [newCatMode, setNewCatMode] = useState('fixed');
  const [newCatBudget, setNewCatBudget] = useState('');

  // Expense form + Receipt
  const [amount, setAmount] = useState('');
  const [expenseAccount, setExpenseAccount] = useState('');
  const [category, setCategory] = useState('Makan');
  const [date, setDate] = useState(todayStr);
  const [note, setNote] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [previewReceiptUrl, setPreviewReceiptUrl] = useState('');

  // Expense filters & modal edit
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
  const [incRouting, setIncRouting] = useState('next');
  const [incIsRecurring, setIncIsRecurring] = useState(false);
  const [editingIncomeObj, setEditingIncomeObj] = useState(null);
  const [editIncomeForm, setEditIncomeForm] = useState({
    source_name: '',
    amount: '',
    account_id: '',
    received_date: '',
    routing: 'next',
    note: '',
    is_recurring: false,
  });

  // Recurring form & modal edit
  const [recTitle, setRecTitle] = useState('');
  const [recAmount, setRecAmount] = useState('');
  const [recFreq, setRecFreq] = useState('monthly');
  const [recDueDate, setRecDueDate] = useState(todayStr);
  const [recCategory, setRecCategory] = useState('Bil & Utiliti');
  const [recAccount, setRecAccount] = useState('');

  const [editingRecObj, setEditingRecObj] = useState(null);
  const [editRecForm, setEditRecForm] = useState({
    title: '',
    amount: '',
    frequency: 'monthly',
    next_due_date: '',
    category: '',
    account_id: '',
    active: true,
  });

  // Debt form & payment modal
  const [debtType, setDebtType] = useState('payable');
  const [debtParty, setDebtParty] = useState('');
  const [debtTitle, setDebtTitle] = useState('');
  const [debtPrincipal, setDebtPrincipal] = useState('');
  const [debtStartDate, setDebtStartDate] = useState(todayStr);
  const [debtDueDate, setDebtDueDate] = useState('');
  const [payingDebtObj, setPayingDebtObj] = useState(null);
  const [debtPayAmount, setDebtPayAmount] = useState('');
  const [debtPayAccount, setDebtPayAccount] = useState('');
  const [debtPayDate, setDebtPayDate] = useState(todayStr);
  const [topUpDebtObj, setTopUpDebtObj] = useState(null);
  const [debtTopUpAmount, setDebtTopUpAmount] = useState('');
  const [debtTopUpDueDate, setDebtTopUpDueDate] = useState('');
  const [editingDebtObj, setEditingDebtObj] = useState(null);
  const [editDebtForm, setEditDebtForm] = useState({
    party_name: '',
    title: '',
    principal: '',
    due_date: '',
  });

  // Manual savings form
  const [saveType, setSaveType] = useState('deposit');
  const [saveAmount, setSaveAmount] = useState('');

  // Tabung Sasaran (Maybank Tabung style)
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalDate, setGoalDate] = useState('');
  const [goalInitial, setGoalInitial] = useState('');
  const [goalAddAmounts, setGoalAddAmounts] = useState({});

  // Accounts & transfer & modal edit
  const [newAccName, setNewAccName] = useState('');
  const [newAccType, setNewAccType] = useState('bank');
  const [newAccBalance, setNewAccBalance] = useState('');
  const [fromAccount, setFromAccount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferNote, setTransferNote] = useState('');

  const [editingAccountObj, setEditingAccountObj] = useState(null);
  const [editAccountName, setEditAccountName] = useState('');
  const [editAccountBalance, setEditAccountBalance] = useState('');
  const [editAccountIsSavings, setEditAccountIsSavings] = useState(false);

  const displayName = useMemo(() => {
    if (!session?.user) return '';
    const metaName = session.user.user_metadata?.username?.trim();
    if (metaName) return metaName;
    return session.user.email?.split('@')[0] || 'User';
  }, [session]);

  const savingsAccountIds = useMemo(() => {
    const saved = session?.user?.user_metadata?.savings_account_ids;
    if (Array.isArray(saved) && saved.length > 0) return saved;
    const firstBank = accounts.find(a => a.account_type === 'bank');
    return firstBank ? [firstBank.id] : [];
  }, [session, accounts]);

  const savingsGoals = useMemo(() => {
    const list = session?.user?.user_metadata?.savings_goals;
    return Array.isArray(list) ? list : [];
  }, [session]);

  const recurringIncomes = useMemo(() => {
    const list = session?.user?.user_metadata?.recurring_incomes;
    return Array.isArray(list) ? list : [];
  }, [session]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const s = data.session;
      setSession(s);
      if (s && s.user?.user_metadata?.accepted_legal_version !== LEGAL_VERSION) {
        setRequireConsentBanner(true);
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === 'PASSWORD_RECOVERY') {
        setRecoveryMode(true);
      }
      if (s && s.user?.user_metadata?.accepted_legal_version !== LEGAL_VERSION) {
        setRequireConsentBanner(true);
      } else {
        setRequireConsentBanner(false);
      }
      if (event === 'SIGNED_IN' && s && isManualLoginRef.current) {
        setShowWelcome(true);
        isManualLoginRef.current = false;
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
      setNotice(msg(`Username dikemas kini kepada "${clean}".`, `Username updated to "${clean}".`));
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
      const accName = accounts.find(a => a.id === accId)?.name || 'Account';
      setNotice(
        !exists
          ? msg(
              `${accName} ditandakan sebagai Akaun Simpanan (20%).`,
              `${accName} marked as a Savings (20%) account.`
            )
          : msg(
              `${accName} dikeluarkan daripada senarai Akaun Simpanan (20%).`,
              `${accName} removed from Savings (20%) accounts.`
            )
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
      setNotice(
        msg(
          'Sila isi nama tabung, jumlah sasaran, dan tarikh sasaran.',
          'Please fill in the tabung name, target amount, and target date.'
        )
      );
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
      setNotice(msg(`Tabung "${name}" (${money(target)}) berjaya dicipta!`, `Goal "${name}" (${money(target)}) created!`));
    }
  }

  const [goalSourceAccounts, setGoalSourceAccounts] = useState({});

  async function depositToGoal(goalId) {
    if (submitting) return;
    const amt = Number(goalAddAmounts[goalId]);
    if (!amt || amt <= 0) {
      setNotice(msg('Masukkan amaun simpanan yang sah.', 'Please enter a valid savings amount.'));
      return;
    }
    const goalObj = savingsGoals.find(g => g.id === goalId);
    const srcAccId = goalSourceAccounts[goalId] || '';
    if (srcAccId) {
      const srcAcc = accountRows.find(a => a.id === srcAccId);
      if (!srcAcc || srcAcc.balance < amt - 0.001) {
        setNotice(
          msg(
            `Baki ${srcAcc?.name || 'akaun'} tidak mencukupi (${money(srcAcc?.balance || 0)}).`,
            `Insufficient balance in ${srcAcc?.name || 'account'} (${money(srcAcc?.balance || 0)}).`
          )
        );
        return;
      }
      setSubmitting(true);
      const { error: ledErr } = await supabase.from('account_entries').insert({
        user_id: session.user.id,
        account_id: srcAccId,
        amount: amt,
        entry_type: 'debit',
        source_type: 'goal',
        note: `Tabung Sasaran: ${goalObj?.name || 'Goal'}`,
        entry_date: date,
      });
      if (ledErr) {
        setSubmitting(false);
        setNotice(ledErr.message);
        return;
      }
      loadAccounts();
    } else {
      setSubmitting(true);
    }

    const nextGoals = savingsGoals.map(g =>
      g.id === goalId ? { ...g, saved: Number((safeNum(g.saved) + amt).toFixed(2)) } : g
    );
    const ok = await updateUserMeta({ savings_goals: nextGoals });
    setSubmitting(false);
    if (ok) {
      setGoalAddAmounts(prev => ({ ...prev, [goalId]: '' }));
      setNotice(
        srcAccId
          ? msg(
              `Berjaya simpan ${money(amt)} ke tabung "${goalObj?.name}" dan ditolak dari baki akaun!`,
              `Saved ${money(amt)} to "${goalObj?.name}" and deducted from account!`
            )
          : msg(`Berjaya tambah ${money(amt)} ke dalam tabung sasaran!`, `Added ${money(amt)} to your goal tabung!`)
      );
    }
  }

  async function redeemSavingsGoal(goal) {
    if (submitting) return;
    const savedAmt = safeNum(goal.saved);
    const nextGoals = savingsGoals.filter(g => g.id !== goal.id);
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_goals: nextGoals });
    setSubmitting(false);
    if (ok) {
      setNotice(
        msg(
          `Tabung "${goal.name}" (${money(savedAmt)}) telah ditebus dan selesai! Tahniah!`,
          `Goal "${goal.name}" (${money(savedAmt)}) redeemed and completed! Congratulations!`
        )
      );
    }
  }

  async function removeSavingsGoal(goalId) {
    if (submitting) return;
    const nextGoals = savingsGoals.filter(g => g.id !== goalId);
    setSubmitting(true);
    const ok = await updateUserMeta({ savings_goals: nextGoals });
    setSubmitting(false);
    if (ok) {
      setNotice(msg('Tabung sasaran telah dipadam.', 'Goal tabung deleted.'));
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

    const [a, b, c, d, e, debtRes, prevTxRes, prevTollRes, prevIncRes] = await Promise.all([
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
        .from('debts')
        .select('*')
        .eq('user_id', uid)
        .order('created_at', { ascending: false }),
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
    let loadedIncomes = d.data || [];
    if (!d.error && recurringIncomes.length > 0) {
      const missingTemplates = recurringIncomes.filter(
        tpl => !loadedIncomes.some(x => x.source_name.toLowerCase() === tpl.source_name.toLowerCase())
      );
      if (missingTemplates.length > 0) {
        const maxDay = monthEnd(m);
        const rowsToInsert = missingTemplates.map(tpl => ({
          user_id: uid,
          source_name: tpl.source_name,
          amount: safeNum(tpl.amount),
          received_date: `${m}-${String(Math.min(maxDay, safeNum(tpl.day) || 28)).padStart(2, '0')}`,
          account_id: tpl.account_id,
          status: 'expected',
          note: encodeRoutingTag(tpl.note || '', tpl.routing || 'next'),
        }));
        const ins = await supabase.from('income_entries').insert(rowsToInsert).select();
        if (!ins.error && ins.data) {
          loadedIncomes = [...ins.data, ...loadedIncomes];
        }
      }
    }
    setIncomes(loadedIncomes);
    setRecurring(e.data || []);
    if (!debtRes.error) {
      setDebts(debtRes.data || []);
    }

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
      setDebtPayAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : defaultExpenseAcc));
      setFromAccount(prev => (loadedAccounts.some(x => x.id === prev) ? prev : loadedAccounts[0].id));
      setToAccount(prev =>
        loadedAccounts.some(x => x.id === prev) ? prev : loadedAccounts[1]?.id || loadedAccounts[0].id
      );
    }
  }

  const switchAuthView = nextView => {
    setAuthView(nextView);
    setAuthMsg('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (!supabase) {
      setAuthMsg(msg('Cloud belum disambungkan. Semak fail .env.', 'Cloud not connected. Check .env file.'));
      return;
    }
    if (!email.trim() || !password) {
      setAuthMsg(
        msg(
          'Sila masukkan alamat e-mel dan kata laluan anda.',
          'Please enter your email address and password.'
        )
      );
      return;
    }
    setAuthBusy(true);
    setAuthMsg('');
    isManualLoginRef.current = true;
    const r = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (r.error) {
      isManualLoginRef.current = false;
      setAuthMsg(r.error.message);
    } else {
      setAuthMsg(msg('Berjaya log masuk.', 'Signed in successfully.'));
    }
    setAuthBusy(false);
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    if (!supabase) {
      setAuthMsg(msg('Cloud belum disambungkan. Semak fail .env.', 'Cloud not connected. Check .env file.'));
      return;
    }
    const cleanUser = signupUsername.trim();
    const cleanEmail = email.trim();
    if (!cleanUser) {
      setAuthMsg(msg('Sila masukkan username anda.', 'Please enter your username.'));
      return;
    }
    if (!cleanEmail) {
      setAuthMsg(msg('Sila masukkan alamat e-mel anda.', 'Please enter your email address.'));
      return;
    }
    if (!password || password.length < 6) {
      setAuthMsg(
        msg(
          'Kata laluan mestilah sekurang-kurangnya 6 aksara.',
          'Password must be at least 6 characters long.'
        )
      );
      return;
    }
    if (password !== confirmPassword) {
      setAuthMsg(
        msg(
          'Kata laluan dan pengesahan kata laluan tidak sepadan.',
          'Password and confirm password do not match.'
        )
      );
      return;
    }
    setAuthBusy(true);
    setAuthMsg('');
    isManualLoginRef.current = true;
    const r = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          username: cleanUser,
          accepted_legal_version: LEGAL_VERSION,
          accepted_legal_at: new Date().toISOString(),
        },
      },
    });
    if (r.error) {
      isManualLoginRef.current = false;
      setAuthMsg(r.error.message);
    } else {
      setAuthMsg(
        r.data?.session
          ? msg('Akaun berjaya didaftarkan! Selamat datang.', 'Account created successfully! Welcome.')
          : msg('Akaun dicipta! Semak e-mel anda untuk pengesahan.', 'Account created! Please check your email to confirm.')
      );
    }
    setAuthBusy(false);
  }

  async function handleForgotSubmit(e) {
    e.preventDefault();
    if (!supabase) return;
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setAuthMsg(
        msg(
          'Sila masukkan alamat e-mel berdaftar anda untuk menerima pautan tetapan semula.',
          'Please enter your registered email address to receive the reset link.'
        )
      );
      return;
    }
    setAuthBusy(true);
    setAuthMsg('');
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: window.location.origin,
    });
    setAuthBusy(false);
    setAuthMsg(
      error
        ? error.message
        : msg(
            `Pautan tetapan semula kata laluan telah dihantar ke ${cleanEmail}. Semak Inbox atau Spam anda.`,
            `Password reset link sent to ${cleanEmail}. Please check your Inbox or Spam folder.`
          )
    );
  }

  async function handleSaveNewPassword(e) {
    e.preventDefault();
    if (!newPasswordInput || newPasswordInput.length < 6 || submitting) return;
    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password: newPasswordInput });
    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }
    setRecoveryMode(false);
    setNewPasswordInput('');
    setNotice(msg('Kata laluan baharu berjaya disimpan!', 'New password saved successfully!'));
  }

  async function acceptLegalNotice() {
    if (!session || submitting) return;
    setSubmitting(true);
    const ok = await updateUserMeta({
      accepted_legal_version: LEGAL_VERSION,
      accepted_legal_at: new Date().toISOString(),
    });
    setSubmitting(false);
    if (ok) {
      setRequireConsentBanner(false);
      setShowLegalModal(false);
      setNotice(
        msg(
          'Terima kasih! Persetujuan Notis Privasi & Terma Penggunaan telah direkodkan.',
          'Thank you! Your Privacy Notice & Terms acceptance has been recorded.'
        )
      );
    }
  }

  async function resetAllUserData() {
    if (!session || submitting) return;
    setSubmitting(true);
    const uid = session.user.id;
    const tables = [
      'account_entries',
      'transactions',
      'tng_entries',
      'savings_entries',
      'income_entries',
      'recurring_rules',
      'debts',
      'transfers',
      'monthly_budgets',
      'accounts',
    ];
    for (const tbl of tables) {
      await supabase.from(tbl).delete().eq('user_id', uid);
    }
    await updateUserMeta({
      savings_account_ids: [],
      savings_goals: [],
      recurring_incomes: [],
    });
    setSubmitting(false);
    setShowResetConfirm(false);
    setNotice(
      msg(
        'Semua data dan rekod anda telah dikosongkan sepenuhnya.',
        'All your records and data have been completely reset.'
      )
    );
    await loadAccounts();
    await loadBudget(month);
    await loadRecords(month);
  }

  const daysInSelectedMonth = monthEnd(month);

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

  const monthlyFlows = Math.max(0, manualSavingsNet + transferToSavingsNet);
  const effectiveSavingsAchieved = Math.max(totalSavingsAccountBalance, monthlyFlows);
  const isSavingsTargetMet = savingsLimit > 0 && effectiveSavingsAchieved >= savingsLimit - 0.001;
  const savingsProgressPct =
    savingsLimit > 0 ? Math.min(100, Math.round((effectiveSavingsAchieved / savingsLimit) * 100)) : 0;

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

  // Debts summary
  const payableDebts = debts.filter(d => d.debt_type === 'payable');
  const receivableDebts = debts.filter(d => d.debt_type === 'receivable');
  const totalPayableLeft = payableDebts.reduce((s, d) => s + Math.max(0, safeNum(d.principal) - safeNum(d.repaid)), 0);
  const totalReceivableLeft = receivableDebts.reduce((s, d) => s + Math.max(0, safeNum(d.principal) - safeNum(d.repaid)), 0);
  const activeDebtsCount = debts.filter(d => safeNum(d.principal) - safeNum(d.repaid) > 0.001).length;

  // Cashflow Forecast (anti-double-count for already paid recurring bills)
  const unpaidUpcomingRecurringMonth = activeRecurring
    .filter(r => r.next_due_date?.startsWith(month) && !(r.last_paid_date || '').startsWith(month))
    .reduce((s, r) => s + safeNum(r.amount), 0);
  const duePayableDebtsMonth = payableDebts
    .filter(d => d.due_date?.startsWith(month) && safeNum(d.principal) - safeNum(d.repaid) > 0.001)
    .reduce((s, d) => s + Math.max(0, safeNum(d.principal) - safeNum(d.repaid)), 0);
  const forecastMonthEndBalance =
    totalAccountBalance + totalExpectedIncome - unpaidUpcomingRecurringMonth - duePayableDebtsMonth;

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
async function copyPreviousMonthBudget() {
    if (!session || submitting) return;
    const prevM = prevMonthStr(month);
    setSubmitting(true);
    const { data, error } = await supabase
      .from('monthly_budgets')
      .select('*')
      .eq('user_id', session.user.id)
      .eq('month', prevM)
      .maybeSingle();
    setSubmitting(false);

    if (error || !data) {
      setNotice(
        msg(
          `Tiada rekod bajet ditemui untuk bulan lepas (${prevM}).`,
          `No saved budget found for previous month (${prevM}).`
        )
      );
      return;
    }

    const wd = safeNum(data.workdays ?? 23);
    const daysInM = monthEnd(month);
    const rawCats = Array.isArray(data.categories) ? data.categories : defaultCategories(15, wd);
    setBudget({
      month,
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
    setSavedBudget(false);
    setNotice(
      msg(
        `Bajet daripada ${prevM} berjaya disalin! Klik "Simpan peruntukan bulan ini" untuk sahkan.`,
        `Copied budget from ${prevM}! Click "Save this month's allocation" to confirm.`
      )
    );
  }
  async function saveBudget() {
    if (allocationError) {
      setNotice(
        msg(
          `Allocation keperluan melebihi had ${money(needsLimit)}. Kurangkan kategori dahulu.`,
          `Needs allocation exceeds limit of ${money(needsLimit)}. Reduce categories first.`
        )
      );
      return;
    }
    if (Math.abs(budget.needsPct + budget.wantsPct + budget.savingsPct - 100) > 0.001) {
      setNotice(msg('Jumlah peratus mesti tepat 100%.', 'Percentages must total exactly 100%.'));
      return;
    }
    setSubmitting(true);
    const cleanedCats = effectiveCategories.map(({ isAutoRecurring, ...rest }) => ({
      ...rest,
      name: rest.name.trim() || 'Category',
    }));
    const payload = {
      user_id: session.user.id,
      month,
      income: safeNum(budget.income),
      needs_pct: safeNum(budget.needsPct),
      wants_pct: safeNum(budget.wantsPct),
      savings_pct: safeNum(budget.savingsPct),
      workdays: safeNum(budget.workdays),
      categories: cleanedCats,
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from('monthly_budgets').upsert(payload, { onConflict: 'user_id,month' });
    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }
    setSavedBudget(true);
    setNotice(msg(`Allocation ${month} berjaya disimpan ke cloud.`, `Allocation for ${month} saved to cloud.`));
  }

  async function addAccount(e) {
    e.preventDefault();
    if (submitting) return;
    if (accounts.length >= MAX_ACCOUNTS) {
      setNotice(msg(`Had maksimum ${MAX_ACCOUNTS} akaun/tabung telah dicapai.`, `Maximum limit of ${MAX_ACCOUNTS} accounts/tabung reached.`));
      return;
    }
    const cleanName = newAccName.trim();
    const openBal = safeNum(newAccBalance);
    if (!cleanName) {
      setNotice(msg('Sila masukkan nama bank atau tabung.', 'Please enter a bank or tabung name.'));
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
      setNotice(msg('Gagal menambah akaun: ', 'Failed to add account: ') + error.message);
      return;
    }

    if (newAccType === 'savings_tabung' && data) {
      await updateUserMeta({ savings_account_ids: [...savingsAccountIds, data.id] });
    }

    setNewAccName('');
    setNewAccBalance('');
    setNewAccType('bank');
    setSubmitting(false);
    setNotice(msg(`"${cleanName}" (${money(openBal)}) berjaya ditambah!`, `"${cleanName}" (${money(openBal)}) added successfully!`));
    loadAccounts();
  }

  async function removeAccount(acc) {
    if (submitting) return;
    if (accounts.length <= 1) {
      setNotice(msg('Sekurang-kurangnya satu akaun mesti dikekalkan.', 'At least one account must be kept.'));
      return;
    }
    const hasEntries = accountEntries.some(e => e.account_id === acc.id);
    if (hasEntries || Math.abs(acc.balance) > 0.001) {
      setNotice(
        msg(
          `Akaun "${acc.name}" masih mempunyai baki atau sejarah rekod. Kosongkan baki / padam rekod berkaitan dahulu.`,
          `Account "${acc.name}" still has a balance or history. Clear balance or related records first.`
        )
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
      setNotice(msg('Gagal memadam akaun: ', 'Failed to delete account: ') + error.message);
      return;
    }
    setNotice(msg(`Akaun "${acc.name}" telah dipadam.`, `Account "${acc.name}" deleted.`));
    loadAccounts();
  }

  async function applyIncomeToBudget(targetMonth, addVal) {
    if (!addVal || Math.abs(addVal) < 0.001) return;
    const { data: existing } = await supabase
      .from('monthly_budgets')
      .select('*')
      .eq('user_id', session.user.id)
      .eq('month', targetMonth)
      .maybeSingle();

    const base = existing
      ? {
          income: safeNum(existing.income),
          needs_pct: safeNum(existing.needs_pct ?? 70),
          wants_pct: safeNum(existing.wants_pct ?? 10),
          savings_pct: safeNum(existing.savings_pct ?? 20),
          workdays: safeNum(existing.workdays ?? 23),
          categories: Array.isArray(existing.categories) ? existing.categories : defaultCategories(15, 23),
        }
      : {
          income: 0,
          needs_pct: 70,
          wants_pct: 10,
          savings_pct: 20,
          workdays: 23,
          categories: defaultCategories(15, 23),
        };

    const nextIncome = Math.max(0, Number((base.income + addVal).toFixed(2)));
    await supabase.from('monthly_budgets').upsert(
      {
        user_id: session.user.id,
        month: targetMonth,
        ...base,
        income: nextIncome,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,month' }
    );

    if (targetMonth === month) {
      loadBudget(month);
    }
  }

  const encodeRoutingTag = (rawNote, routing) => {
    const clean = (rawNote || '').replace(/\s*\[ROUTE:(current|next|none)\]/g, '').trim();
    return `${clean} [ROUTE:${routing}]`.trim();
  };

  const parseRoutingTag = rawNote => {
    const m = (rawNote || '').match(/\[ROUTE:(current|next|none)\]/);
    return m ? m[1] : 'none';
  };

  const cleanIncomeNote = rawNote =>
    (rawNote || '').replace(/\s*\[ROUTE:(current|next|none)\]/g, '').trim();

  async function addIncome(e) {
    e.preventDefault();
    if (submitting) return;
    const src = incSource.trim();
    const val = Number(incAmount);
    if (!src || !val || val <= 0 || !incAccount) {
      setNotice(
        msg(
          'Sila isi sumber pendapatan, amaun sah dan akaun penerima.',
          'Please fill in source, valid amount, and destination account.'
        )
      );
      return;
    }

    setSubmitting(true);
    const taggedNote = encodeRoutingTag(incNote, incRouting);
    const { data, error } = await supabase
      .from('income_entries')
      .insert({
        user_id: session.user.id,
        source_name: src,
        amount: val,
        received_date: date,
        account_id: incAccount,
        status: incStatus,
        note: taggedNote,
      })
      .select()
      .single();

    if (error) {
      setSubmitting(false);
      setNotice(msg('Gagal simpan pendapatan: ', 'Failed to save income: ') + error.message);
      return;
    }

    if (incIsRecurring) {
      const dayOfMonth = Number(date.slice(8, 10)) || 28;
      const filtered = recurringIncomes.filter(r => r.source_name.toLowerCase() !== src.toLowerCase());
      await updateUserMeta({
        recurring_incomes: [
          ...filtered,
          {
            id: 'rinc_' + Date.now(),
            source_name: src,
            amount: val,
            account_id: incAccount,
            day: dayOfMonth,
            routing: incRouting,
            note: cleanIncomeNote(incNote),
          },
        ],
      });
    }

    if (incStatus === 'received') {
      const cleanNote = cleanIncomeNote(incNote);
      const { error: ledgerError } = await supabase.from('account_entries').insert({
        user_id: session.user.id,
        account_id: incAccount,
        amount: val,
        entry_type: 'credit',
        source_type: 'income',
        source_id: data.id,
        note: cleanNote ? `${src} · ${cleanNote}` : src,
        entry_date: date,
      });

      if (ledgerError) {
        await supabase.from('income_entries').delete().eq('id', data.id);
        setSubmitting(false);
        setNotice(msg('Gagal kreditkan ke lejar akaun: ', 'Failed to credit account ledger: ') + ledgerError.message);
        return;
      }

      if (incRouting === 'current') {
        await applyIncomeToBudget(month, val);
      } else if (incRouting === 'next') {
        await applyIncomeToBudget(nextMonthStr(month), val);
      }
    }

    setIncSource('');
    setIncAmount('');
    setIncNote('');
    setIncIsRecurring(false);
    setSubmitting(false);
    setNotice(
      incStatus === 'received'
        ? incRouting === 'next'
          ? msg(
              `"${src}" (${money(val)}) masuk akaun & ditambah ke Bajet Bulan Depan (${nextMonthStr(month)})!`,
              `"${src}" (${money(val)}) credited & added to Next Month's Budget (${nextMonthStr(month)})!`
            )
          : incRouting === 'current'
          ? msg(
              `"${src}" (${money(val)}) masuk akaun & ditambah ke Bajet Bulan Ini!`,
              `"${src}" (${money(val)}) credited & added to This Month's Budget!`
            )
          : msg(
              `"${src}" (${money(val)}) masuk akaun sebagai Duit Bebas (tidak ubah bajet).`,
              `"${src}" (${money(val)}) credited as Extra Cash (budget unchanged).`
            )
        : msg(
            `Pendapatan dijangka "${src}" (${money(val)}) direkodkan.`,
            `Expected income "${src}" (${money(val)}) recorded.`
          )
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
      setNotice(msg('Gagal kemas kini status: ', 'Failed to update status: ') + error.message);
      return;
    }

    const cleanNote = cleanIncomeNote(item.note);
    const { error: ledgerError } = await supabase.from('account_entries').insert({
      user_id: session.user.id,
      account_id: item.account_id,
      amount: safeNum(item.amount),
      entry_type: 'credit',
      source_type: 'income',
      source_id: item.id,
      note: cleanNote ? `${item.source_name} · ${cleanNote}` : item.source_name,
      entry_date: date,
    });

    if (ledgerError) {
      await supabase.from('income_entries').update({ status: 'expected' }).eq('id', item.id);
      setSubmitting(false);
      setNotice(msg('Gagal kreditkan akaun: ', 'Failed to credit account: ') + ledgerError.message);
      return;
    }

    const route = parseRoutingTag(item.note);
    const val = safeNum(item.amount);
    if (route === 'current') {
      await applyIncomeToBudget(month, val);
    } else if (route === 'next') {
      await applyIncomeToBudget(nextMonthStr(month), val);
    }

    setSubmitting(false);
    setNotice(
      route === 'next'
        ? msg(
            `"${item.source_name}" (${money(val)}) diterima & terus ditambah ke Bajet Bulan Depan (${nextMonthStr(month)})!`,
            `"${item.source_name}" (${money(val)}) received & added to Next Month's Budget (${nextMonthStr(month)})!`
          )
        : route === 'current'
        ? msg(
            `"${item.source_name}" (${money(val)}) diterima & terus ditambah ke Bajet Bulan Ini!`,
            `"${item.source_name}" (${money(val)}) received & added to This Month's Budget!`
          )
        : msg(
            `"${item.source_name}" (${money(val)}) disahkan diterima dan dikreditkan ke akaun!`,
            `"${item.source_name}" (${money(val)}) confirmed received and credited!`
          )
    );
    loadRecords(month);
    loadAccounts();
  }

  function beginEditIncome(item) {
    const isRec = recurringIncomes.some(
      r => r.source_name.toLowerCase() === (item.source_name || '').toLowerCase()
    );
    setEditingIncomeObj(item);
    setEditIncomeForm({
      source_name: item.source_name || '',
      amount: String(item.amount ?? ''),
      account_id: item.account_id || '',
      received_date: item.received_date || date,
      routing: parseRoutingTag(item.note),
      note: cleanIncomeNote(item.note),
      is_recurring: isRec,
    });
  }

  async function saveEditIncome(e) {
    e.preventDefault();
    if (submitting || !editingIncomeObj) return;
    const old = editingIncomeObj;
    const src = editIncomeForm.source_name.trim();
    const val = Number(editIncomeForm.amount);
    const accId = editIncomeForm.account_id;
    const recDate = editIncomeForm.received_date || date;
    const route = editIncomeForm.routing;
    const cleanNote = editIncomeForm.note.trim();

    if (!src || !val || val <= 0 || !accId) {
      setNotice(
        msg(
          'Sila lengkapkan nama sumber, amaun sah dan akaun penerima.',
          'Please fill in source name, valid amount, and destination account.'
        )
      );
      return;
    }

    setSubmitting(true);
    const taggedNote = encodeRoutingTag(cleanNote, route);
    const { error } = await supabase
      .from('income_entries')
      .update({
        source_name: src,
        amount: val,
        account_id: accId,
        received_date: recDate,
        note: taggedNote,
      })
      .eq('id', old.id)
      .eq('user_id', session.user.id);

    if (error) {
      setSubmitting(false);
      setNotice(msg('Gagal kemas kini pendapatan: ', 'Failed to update income: ') + error.message);
      return;
    }

    // Update recurring_incomes template if toggled or already recurring
    const filteredRec = recurringIncomes.filter(
      r =>
        r.source_name.toLowerCase() !== old.source_name.toLowerCase() &&
        r.source_name.toLowerCase() !== src.toLowerCase()
    );
    if (editIncomeForm.is_recurring) {
      const dayOfMonth = Number(recDate.slice(8, 10)) || 28;
      await updateUserMeta({
        recurring_incomes: [
          ...filteredRec,
          {
            id: 'rinc_' + Date.now(),
            source_name: src,
            amount: val,
            account_id: accId,
            day: dayOfMonth,
            routing: route,
            note: cleanNote,
          },
        ],
      });
    } else if (filteredRec.length !== recurringIncomes.length) {
      await updateUserMeta({ recurring_incomes: filteredRec });
    }

    // If already received, sync account_entries ledger & budget difference
    if (old.status === 'received') {
      await supabase
        .from('account_entries')
        .update({
          account_id: accId,
          amount: val,
          note: cleanNote ? `${src} · ${cleanNote}` : src,
          entry_date: recDate,
        })
        .eq('user_id', session.user.id)
        .eq('source_id', old.id)
        .eq('source_type', 'income');

      const oldRoute = parseRoutingTag(old.note);
      const oldVal = safeNum(old.amount);
      if (oldRoute === 'current') await applyIncomeToBudget(month, -oldVal);
      if (oldRoute === 'next') await applyIncomeToBudget(nextMonthStr(month), -oldVal);

      if (route === 'current') await applyIncomeToBudget(month, val);
      if (route === 'next') await applyIncomeToBudget(nextMonthStr(month), val);
    }

    setSubmitting(false);
    setEditingIncomeObj(null);
    setNotice(msg(`Rekod pendapatan "${src}" dikemas kini.`, `Income record "${src}" updated.`));
    loadRecords(month);
    loadAccounts();
  }

  async function removeIncome(id) {
    await removeLinkedRecord('income_entries', 'income', id, msg('Rekod pendapatan', 'Income record'));
  }

  async function addRecurringRule(e) {
    e.preventDefault();
    if (submitting) return;
    const title = recTitle.trim();
    const val = Number(recAmount);
    if (!title || !val || val <= 0 || !recAccount || !recDueDate) {
      setNotice(
        msg(
          'Sila lengkapkan nama bil, amaun, tarikh dan akaun pembayaran.',
          'Please complete bill name, amount, date, and payment account.'
        )
      );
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
      setNotice(msg('Gagal simpan komitmen berulang: ', 'Failed to save recurring rule: ') + error.message);
      return;
    }

    setRecTitle('');
    setRecAmount('');
    setNotice(
      msg(
        `Komitmen "${title}" (${money(val)}) dijadualkan & dikemas kini dalam bajet ${recCategory}.`,
        `Commitment "${title}" (${money(val)}) scheduled & synced to ${recCategory} budget.`
      )
    );
    loadRecords(month);
  }

  function beginEditRecurring(rule) {
    setEditingRecObj(rule);
    setEditRecForm({
      title: rule.title,
      amount: String(rule.amount),
      frequency: rule.frequency,
      next_due_date: rule.next_due_date,
      category: rule.category,
      account_id: rule.account_id,
      active: Boolean(rule.active),
    });
  }

  async function saveEditRecurring(e) {
    e.preventDefault();
    if (submitting || !editingRecObj) return;
    const cleanTitle = editRecForm.title.trim();
    const val = Number(editRecForm.amount);
    if (!cleanTitle || !val || val <= 0 || !editRecForm.next_due_date) {
      setNotice(msg('Sila lengkapkan butiran komitmen yang sah.', 'Please enter valid commitment details.'));
      return;
    }

    setSubmitting(true);
    const { error } = await supabase
      .from('recurring_rules')
      .update({
        title: cleanTitle,
        amount: val,
        frequency: editRecForm.frequency,
        next_due_date: editRecForm.next_due_date,
        category: editRecForm.category,
        account_id: editRecForm.account_id,
        active: editRecForm.active,
      })
      .eq('id', editingRecObj.id)
      .eq('user_id', session.user.id);
    setSubmitting(false);

    if (error) {
      setNotice(msg('Gagal kemas kini komitmen: ', 'Failed to update commitment: ') + error.message);
      return;
    }

    setEditingRecObj(null);
    setNotice(msg(`Komitmen "${cleanTitle}" berjaya dikemas kini.`, `Commitment "${cleanTitle}" updated.`));
    loadRecords(month);
  }

  async function markRecurringPaid(rule) {
    if (submitting) return;
    const payDate = todayStr();

    const ok = await recordExpenseItem(
      safeNum(rule.amount),
      rule.category,
      `Recurring: ${rule.title}`,
      payDate,
      rule.account_id,
      null
    );
    if (!ok) return;

    const nextDate = advanceDueDate(rule.next_due_date, rule.frequency);
    const { error } = await supabase
      .from('recurring_rules')
      .update({ next_due_date: nextDate, last_paid_date: payDate })
      .eq('id', rule.id)
      .eq('user_id', session.user.id);

    if (error) {
      setNotice(
        msg(
          'Bayaran direkod, tetapi gagal kemas kini tarikh seterusnya: ',
          'Payment recorded, but failed to advance next due date: '
        ) + error.message
      );
      return;
    }

    setNotice(
      msg(
        `"${rule.title}" (${money(rule.amount)}) dibayar! Tarikh seterusnya: ${nextDate}.`,
        `"${rule.title}" (${money(rule.amount)}) paid! Next due date: ${nextDate}.`
      )
    );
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
    setNotice(msg('Jadual komitmen berulang telah dipadam.', 'Recurring commitment deleted.'));
    loadRecords(month);
  }

  // Debt actions
  async function addDebtRecord(e) {
    e.preventDefault();
    if (submitting) return;
    const party = debtParty.trim();
    const title = debtTitle.trim();
    const principal = Number(debtPrincipal);
    if (!party || !title || !principal || principal <= 0) {
      setNotice(msg('Sila lengkapkan nama, tajuk dan jumlah asal hutang.', 'Please fill in party name, title, and principal amount.'));
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('debts').insert({
      user_id: session.user.id,
      debt_type: debtType,
      party_name: party,
      title,
      principal,
      repaid: 0,
      start_date: debtStartDate || todayStr(),
      due_date: debtDueDate || null,
      status: 'active',
    });
    setSubmitting(false);

    if (error) {
      setNotice(
        msg(
          'Pastikan skrip SQL jadual hutang sudah dijalankan di Supabase: ',
          'Ensure the debts SQL table has been created in Supabase: '
        ) + error.message
      );
      return;
    }

    setDebtParty('');
    setDebtTitle('');
    setDebtPrincipal('');
    setDebtDueDate('');
    setNotice(msg(`Rekod hutang "${title}" (${money(principal)}) disimpan.`, `Debt record "${title}" (${money(principal)}) saved.`));
    loadRecords(month);
  }

  function openDebtPaymentModal(debt) {
    const left = Math.max(0, safeNum(debt.principal) - safeNum(debt.repaid));
    setPayingDebtObj(debt);
    setDebtPayAmount(String(left.toFixed(2)));
    setDebtPayDate(todayStr());
  }

  async function submitDebtPayment(e) {
    e.preventDefault();
    if (submitting || !payingDebtObj) return;
    const debt = payingDebtObj;
    const amt = Number(debtPayAmount);
    const left = Math.max(0, safeNum(debt.principal) - safeNum(debt.repaid));
    if (!amt || amt <= 0 || amt > left + 0.001) {
      setNotice(msg(`Amaun bayaran mesti antara RM 0.01 dan ${money(left)}.`, `Amount must be between RM 0.01 and ${money(left)}.`));
      return;
    }

    const acc = accountRows.find(a => a.id === debtPayAccount);
    if (debt.debt_type === 'payable' && (!acc || acc.balance < amt - 0.001)) {
      setNotice(msg(`Baki ${acc?.name || 'akaun'} tidak mencukupi.`, `Insufficient balance in ${acc?.name || 'account'}.`));
      return;
    }

    setSubmitting(true);
    const newRepaid = Number((safeNum(debt.repaid) + amt).toFixed(2));
    const isSettled = newRepaid >= safeNum(debt.principal) - 0.001;

    const { error } = await supabase
      .from('debts')
      .update({ repaid: newRepaid, status: isSettled ? 'settled' : 'active' })
      .eq('id', debt.id)
      .eq('user_id', session.user.id);

    if (!error && debtPayAccount) {
      await supabase.from('account_entries').insert({
        user_id: session.user.id,
        account_id: debtPayAccount,
        amount: amt,
        entry_type: debt.debt_type === 'payable' ? 'debit' : 'credit',
        source_type: 'debt',
        source_id: debt.id,
        note: `${debt.debt_type === 'payable' ? 'Bayar hutang' : 'Terima hutang'}: ${debt.title} (${debt.party_name})`,
        entry_date: debtPayDate,
      });
    }

    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }

    setPayingDebtObj(null);
    setNotice(
      debt.debt_type === 'payable'
        ? msg(`Bayaran ${money(amt)} untuk "${debt.title}" direkodkan!`, `Payment of ${money(amt)} for "${debt.title}" recorded!`)
        : msg(`Bayaran diterima ${money(amt)} daripada ${debt.party_name}!`, `Received ${money(amt)} from ${debt.party_name}!`)
    );
    loadRecords(month);
    loadAccounts();
  }

  function openDebtTopUpModal(debt) {
    setTopUpDebtObj(debt);
    setDebtTopUpAmount('');
    setDebtTopUpDueDate(debt.due_date || '');
  }

  async function submitDebtTopUp(e) {
    e.preventDefault();
    if (submitting || !topUpDebtObj) return;
    const debt = topUpDebtObj;
    const addAmt = Number(debtTopUpAmount);
    if (!addAmt || addAmt <= 0) {
      setNotice(msg('Masukkan amaun tambahan yang sah.', 'Please enter a valid additional amount.'));
      return;
    }

    setSubmitting(true);
    const nextPrincipal = Number((safeNum(debt.principal) + addAmt).toFixed(2));
    const { error } = await supabase
      .from('debts')
      .update({
        principal: nextPrincipal,
        due_date: debtTopUpDueDate || null,
        status: 'active',
      })
      .eq('id', debt.id)
      .eq('user_id', session.user.id);

    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }

    setTopUpDebtObj(null);
    setNotice(
      msg(
        `Jumlah hutang "${debt.title}" ditambah sebanyak ${money(addAmt)} (Jumlah baharu: ${money(nextPrincipal)}).`,
        `Added ${money(addAmt)} to "${debt.title}" (New principal: ${money(nextPrincipal)}).`
      )
    );
    loadRecords(month);
  }

  function beginEditDebt(debt) {
    setEditingDebtObj(debt);
    setEditDebtForm({
      party_name: debt.party_name || '',
      title: debt.title || '',
      principal: String(debt.principal ?? ''),
      due_date: debt.due_date || '',
    });
  }

  async function saveEditDebt(e) {
    e.preventDefault();
    if (submitting || !editingDebtObj) return;
    const party = editDebtForm.party_name.trim();
    const title = editDebtForm.title.trim();
    const principal = Number(editDebtForm.principal);
    if (!party || !title || !principal || principal <= 0) {
      setNotice(msg('Sila lengkapkan maklumat hutang yang sah.', 'Please enter valid debt details.'));
      return;
    }

    setSubmitting(true);
    const isSettled = safeNum(editingDebtObj.repaid) >= principal - 0.001;
    const { error } = await supabase
      .from('debts')
      .update({
        party_name: party,
        title,
        principal,
        due_date: editDebtForm.due_date || null,
        status: isSettled ? 'settled' : 'active',
      })
      .eq('id', editingDebtObj.id)
      .eq('user_id', session.user.id);

    setSubmitting(false);
    if (error) {
      setNotice(error.message);
      return;
    }

    setEditingDebtObj(null);
    setNotice(msg(`Rekod hutang "${title}" dikemas kini.`, `Debt record "${title}" updated.`));
    loadRecords(month);
  }

  async function removeDebtRecord(id) {
    const { error } = await supabase.from('debts').delete().eq('id', id).eq('user_id', session.user.id);
    if (error) {
      setNotice(error.message);
      return;
    }
    setNotice(msg('Rekod hutang telah dipadam.', 'Debt record deleted.'));
    loadRecords(month);
  }

  async function viewReceiptImage(path) {
    if (!path) return;
    const { data, error } = await supabase.storage.from('receipts').createSignedUrl(path, 300);
    if (error || !data?.signedUrl) {
      setNotice(msg('Gagal membuka gambar resit.', 'Failed to load receipt image.'));
      return;
    }
    setPreviewReceiptUrl(data.signedUrl);
  }

  async function recordExpenseItem(txAmount, txCategory, txNote, txDate, txAccId, fileObj) {
    if (submitting) return false;
    const value = Number(txAmount);
    if (!value || value <= 0) return false;
    if (!txAccId) {
      setNotice(msg('Pilih akaun pembayaran dahulu.', 'Please select a payment account first.'));
      return false;
    }

    const paidAcc = accountRows.find(a => a.id === txAccId);
    if (!paidAcc || paidAcc.balance < value - 0.001) {
      setNotice(
        msg(
          `Baki ${paidAcc?.name || 'akaun'} tidak mencukupi (${money(paidAcc?.balance || 0)}).`,
          `Insufficient balance in ${paidAcc?.name || 'account'} (${money(paidAcc?.balance || 0)}).`
        )
      );
      return false;
    }

    const selected = effectiveCategories.find(c => c.name === txCategory);
    if (selected) {
      if (getCategoryMode(selected) === 'flexible') {
        if (needsSpent + value > needsLimit + 0.001) {
          setNotice(
            msg(
              `Perbelanjaan ${txCategory} akan melebihi had keseluruhan Keperluan 70% (${money(needsLimit)}).`,
              `${txCategory} expense will exceed your overall 70% Needs limit (${money(needsLimit)}).`
            )
          );
          return false;
        }
      } else {
        const isTollCat = ['tol', 'toll'].includes(selected.name.trim().toLowerCase());
        const used =
          tx.filter(x => x.category === txCategory).reduce((s, x) => s + safeNum(x.amount), 0) +
          (isTollCat ? legacyTollSpent : 0);
        if (used + value > safeNum(selected.budget) + 0.001) {
          setNotice(
            msg(
              `Perbelanjaan ${txCategory} akan melebihi allocation ${money(selected.budget)}.`,
              `${txCategory} expense will exceed its ${money(selected.budget)} allocation.`
            )
          );
          return false;
        }
      }
    }

    if (txCategory === 'Wants' || txCategory === 'Kehendak') {
      if (wantsSpent + value > wantsLimit + 0.001) {
        setNotice(
          msg(
            `Perbelanjaan kehendak akan melebihi allocation ${money(wantsLimit)}.`,
            `Wants expense will exceed its ${money(wantsLimit)} allocation.`
          )
        );
        return false;
      }
    }

    setSubmitting(true);
    let uploadedPath = null;
    if (fileObj) {
      const ext = fileObj.name.split('.').pop() || 'jpg';
      const path = `${session.user.id}/${Date.now()}.${ext}`;
      const up = await supabase.storage.from('receipts').upload(path, fileObj);
      if (!up.error) {
        uploadedPath = path;
      }
    }

    const insertPayload = {
      user_id: session.user.id,
      amount: value,
      category: txCategory,
      note: txNote,
      spent_on: txDate,
      account_id: txAccId,
      ...(uploadedPath ? { receipt_path: uploadedPath } : {}),
    };

    const { data, error } = await supabase
      .from('transactions')
      .insert(insertPayload)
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
      setNotice(msg('Transaksi tidak direkodkan ke akaun: ', 'Transaction failed on account ledger: ') + ledgerError.message);
      return false;
    }

    setSubmitting(false);
    setNotice(
      msg(
        `Perbelanjaan ${txCategory} (${money(value)}) direkodkan dari ${paidAcc.name}.`,
        `${txCategory} expense (${money(value)}) recorded from ${paidAcc.name}.`
      )
    );
    loadRecords(month);
    loadAccounts();
    return true;
  }

  async function addTx(e) {
    e.preventDefault();
    const ok = await recordExpenseItem(amount, category, note, date, expenseAccount, receiptFile);
    if (ok) {
      setAmount('');
      setNote('');
      setReceiptFile(null);
    }
  }

  async function handleQuickAdd(preset) {
    const validCat =
      preset.category === 'Wants' || effectiveCategories.some(c => c.name === preset.category)
        ? preset.category
        : effectiveCategories[0]?.name || 'Wants';
    const targetAcc =
      preset.preferEwallet && tngAccountObj ? tngAccountObj.id : expenseAccount;
    await recordExpenseItem(preset.amount, validCat, preset.note, date, targetAcc, null);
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
      setNotice(msg('Masukkan amaun yang sah.', 'Please enter a valid amount.'));
      return;
    }

    const paidAcc = accountRows.find(a => a.id === old.account_id);
    const diff = value - safeNum(old.amount);
    if (paidAcc && diff > 0 && paidAcc.balance < diff - 0.001) {
      setNotice(
        msg(
          `Baki ${paidAcc.name} tidak mencukupi untuk penambahan amaun ini.`,
          `Insufficient balance in ${paidAcc.name} for this amount increase.`
        )
      );
      return;
    }

    const nextCategory = editTxForm.category;
    const categoryLimit = effectiveCategories.find(c => c.name === nextCategory);
    if (categoryLimit) {
      if (getCategoryMode(categoryLimit) === 'flexible') {
        const otherNeedsUsed =
          tx
            .filter(x => !['Wants', 'Kehendak'].includes(x.category) && x.id !== editingTx)
            .reduce((sum, x) => sum + safeNum(x.amount), 0) + legacyTollSpent;
        if (otherNeedsUsed + value > needsLimit + 0.001) {
          setNotice(
            msg(
              `Edit ini akan melebihi had keseluruhan Keperluan 70% (${money(needsLimit)}).`,
              `This edit exceeds the overall 70% Needs limit (${money(needsLimit)}).`
            )
          );
          return;
        }
      } else {
        const otherUsed = tx
          .filter(x => x.category === nextCategory && x.id !== editingTx)
          .reduce((sum, x) => sum + safeNum(x.amount), 0);
        const tollExtra = ['tol', 'toll'].includes(nextCategory.trim().toLowerCase()) ? legacyTollSpent : 0;
        if (otherUsed + tollExtra + value > safeNum(categoryLimit.budget) + 0.001) {
          setNotice(
            msg(
              `Edit ini akan melebihi allocation ${money(categoryLimit.budget)}.`,
              `This edit exceeds the ${money(categoryLimit.budget)} allocation.`
            )
          );
          return;
        }
      }
    }

    if (['Wants', 'Kehendak'].includes(nextCategory)) {
      const otherUsed = tx
        .filter(x => ['Wants', 'Kehendak'].includes(x.category) && x.id !== editingTx)
        .reduce((sum, x) => sum + safeNum(x.amount), 0);
      if (otherUsed + value > wantsLimit + 0.001) {
        setNotice(
          msg(
            `Edit ini akan melebihi allocation kehendak ${money(wantsLimit)}.`,
            `This edit exceeds the ${money(wantsLimit)} wants allocation.`
          )
        );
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
      setNotice(msg('Gagal mengemas kini transaksi: ', 'Failed to update transaction: ') + error.message);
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
      setNotice(msg('Transaksi tidak dikemas kini pada lejar akaun: ', 'Failed on account ledger: ') + ledgerError.message);
      return;
    }

    setSubmitting(false);
    cancelEditTx();
    setNotice(msg('Transaksi berjaya dikemas kini.', 'Transaction updated successfully.'));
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
    setNotice(msg('Transaksi dan kesan pada baki akaun telah dipadam.', 'Transaction deleted and account balance restored.'));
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
      setNotice(msg('Gagal memadam rekod akaun: ', 'Failed to delete account record: ') + ledgerError.message);
      return;
    }
    const { error } = await supabase.from(table).delete().eq('id', id).eq('user_id', session.user.id);
    if (error) {
      setNotice(error.message);
      await loadAccounts();
      return;
    }
    setNotice(
      msg(
        `${label} berjaya dipadam dan baki akaun dikemas kini.`,
        `${label} deleted and account balance updated.`
      )
    );
    await loadRecords(month);
    await loadAccounts();
  }

  async function removeTng(id) {
    await removeLinkedRecord('tng_entries', 'tng', id, msg('Rekod TNG', 'TNG record'));
  }
  async function removeSavings(id) {
    await removeLinkedRecord('savings_entries', 'savings', id, msg('Rekod simpanan', 'Savings record'));
  }
  async function removeTransfer(id) {
    await removeLinkedRecord('transfers', 'transfer', id, msg('Pindahan', 'Transfer'));
  }

  async function removeAccountEntry(entry) {
    if (entry.source_type === 'transaction') return removeTx(entry.source_id);
    if (entry.source_type === 'tng') return removeTng(entry.source_id);
    if (entry.source_type === 'savings') return removeSavings(entry.source_id);
    if (entry.source_type === 'transfer') return removeTransfer(entry.source_id);
    if (entry.source_type === 'income') return removeIncome(entry.source_id);
    setNotice(msg('Jenis rekod ini tidak boleh dipadam dari sini.', 'This record type cannot be deleted here.'));
  }

  async function executeTransfer(srcId, dstId, amt, trNote, trDate) {
    if (submitting) return false;
    const v = Number(amt);
    if (!srcId || !dstId || srcId === dstId || !v || v <= 0) {
      setNotice(
        msg(
          'Semak akaun asal, akaun penerima dan amaun pindahan.',
          'Check source account, destination account, and transfer amount.'
        )
      );
      return false;
    }
    const from = accountRows.find(a => a.id === srcId);
    if (!from || from.balance < v - 0.001) {
      setNotice(
        msg(
          `Baki ${from?.name || 'akaun asal'} tidak mencukupi (${money(from?.balance || 0)}).`,
          `Insufficient balance in ${from?.name || 'source account'} (${money(from?.balance || 0)}).`
        )
      );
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
      setNotice(msg('Pindahan gagal direkod: ', 'Transfer failed: ') + result.error.message);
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
      setNotice(msg('Akaun simpanan belum tersedia.', 'No savings account available.'));
      return;
    }

    if (saveType === 'withdrawal' && account.balance < v - 0.001) {
      setNotice(
        msg(
          `Baki ${account.name} tidak mencukupi untuk pengeluaran ini.`,
          `Insufficient balance in ${account.name} for this withdrawal.`
        )
      );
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
      setNotice(msg('Rekod akaun gagal: ', 'Account entry failed: ') + ledgerError.message);
      return;
    }

    setSaveAmount('');
    setNote('');
    setSubmitting(false);
    setNotice(
      msg(
        `Rekod disimpan ke ${account.name} dan baki dikemas kini.`,
        `Saved to ${account.name} and balance updated.`
      )
    );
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
          ? msg(
              `Pindahan ke ${toAcc?.name} berjaya dan terus dikira dalam simpanan 20%!`,
              `Transfer to ${toAcc?.name} completed and counted toward 20% savings!`
            )
          : msg(
              'Pindahan berjaya. Ia tidak dikira sebagai perbelanjaan.',
              'Transfer completed. It is not counted as an expense.'
            )
      );
    }
  }

  async function handleSweepSurplus() {
    if (submitting || spendableRemaining <= 0) return;
    const opsAcc = accountRows.find(a => a.account_type === 'bank' && !a.isSavings) || accountRows[0];
    const savAcc = primarySavingsAccount;

    if (!opsAcc || !savAcc || opsAcc.id === savAcc.id) {
      setNotice(
        msg(
          'Sila tandakan sekurang-kurangnya satu akaun sebagai Simpanan (20%) di tab Akaun.',
          'Please mark at least one account as Savings (20%) in the Accounts tab.'
        )
      );
      return;
    }

    const sweepAmt = Math.min(spendableRemaining, opsAcc.balance);
    if (sweepAmt <= 0.01) {
      setNotice(
        msg(
          `Baki dalam ${opsAcc.name} tidak mencukupi untuk dipindahkan.`,
          `Insufficient balance in ${opsAcc.name} to sweep.`
        )
      );
      return;
    }

    const ok = await executeTransfer(
      opsAcc.id,
      savAcc.id,
      Number(sweepAmt.toFixed(2)),
      `Surplus ${monthLabel} -> Savings`,
      date
    );
    if (ok) {
      setNotice(
        msg(
          `Lebihan ${money(sweepAmt)} berjaya dipindahkan ke ${savAcc.name}!`,
          `Surplus ${money(sweepAmt)} swept to ${savAcc.name}!`
        )
      );
    }
  }

  function beginEditAccount(acc) {
    setEditingAccountObj(acc);
    setEditAccountName(acc.name);
    setEditAccountBalance(String(acc.balance.toFixed(2)));
    setEditAccountIsSavings(acc.isSavings);
  }

  async function saveAccountDetails(e) {
    e.preventDefault();
    if (submitting || !editingAccountObj) return;
    const acc = editingAccountObj;
    const cleanName = editAccountName.trim();
    const targetBalance = Number(editAccountBalance);

    if (!cleanName) {
      setNotice(msg('Nama akaun tidak boleh kosong.', 'Account name cannot be empty.'));
      return;
    }
    if (!Number.isFinite(targetBalance) || targetBalance < 0) {
      setNotice(msg('Masukkan jumlah baki yang sah.', 'Please enter a valid balance amount.'));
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
      setNotice(msg('Gagal mengemas kini akaun: ', 'Failed to update account: ') + error.message);
      return;
    }

    setEditingAccountObj(null);
    setNotice(
      msg(
        `Akaun "${cleanName}" dikemas kini dengan baki ${money(targetBalance)}.`,
        `Account "${cleanName}" updated with balance ${money(targetBalance)}.`
      )
    );
    loadAccounts();
  }

  // Export CSV / Excel (.xls) / Print PDF
  function exportMonthlyFile(format = 'csv') {
    const escapeCsv = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['Date', 'Type', 'Category / Source', 'Account', 'Amount (RM)', 'Note'],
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

    if (format === 'pdf') {
      const w = window.open('', '_blank');
      if (!w) return;
      const trs = rows
        .slice(1)
        .map(r => `<tr>${r.map(c => `<td style="padding:8px;border-bottom:1px solid #e2e8f0">${c}</td>`).join('')}</tr>`)
        .join('');
      w.document.write(`
        <html><head><title>My Budget Tracker - ${monthLabel}</title></head>
        <body style="font-family:sans-serif;padding:24px;color:#0f172a">
          <h2>My Budget Tracker · ${monthLabel}</h2>
          <p>Income: <b>${money(budget.income)}</b> | Spent: <b>${money(spent)}</b> | Remaining Needs: <b>${money(remaining)}</b></p>
          <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left">
            <thead><tr>${rows[0].map(h => `<th style="padding:8px;background:#f1f5f9">${h}</th>`).join('')}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
          <script>window.onload = () => { window.print(); }</script>
        </body></html>
      `);
      w.document.close();
      return;
    }

    const sep = format === 'xls' ? '\t' : ',';
    const content = rows.map(r => r.map(escapeCsv).join(sep)).join('\n');
    const mime = format === 'xls' ? 'application/vnd.ms-excel;charset=utf-8;' : 'text/csv;charset=utf-8;';
    const ext = format === 'xls' ? 'xls' : 'csv';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `MyBudgetTracker_${month}.${ext}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setNotice(
      msg(
        `Fail MyBudgetTracker_${month}.${ext} berjaya dimuat turun.`,
        `File MyBudgetTracker_${month}.${ext} downloaded.`
      )
    );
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
    .filter(c => getCategoryMode(c) !== 'flexible')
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

  const todayIso = todayStr();
  const spentToday = isCurrentMonth
    ? tx.filter(x => x.spent_on === todayIso).reduce((s, x) => s + safeNum(x.amount), 0) +
      tng
        .filter(x => x.entry_type === 'toll' && x.entry_date === todayIso)
        .reduce((s, x) => s + safeNum(x.amount), 0)
    : 0;

  const startOfDayRemaining = spendableRemaining + spentToday;
  const dailyLimit =
    daysRemaining > 0
      ? Math.max(0, (isCurrentMonth ? startOfDayRemaining : spendableRemaining) / daysRemaining)
      : 0;
  const todayDailyLeft = Math.max(0, dailyLimit - spentToday);
  const todayDailyPct = dailyLimit > 0 ? Math.round((spentToday / dailyLimit) * 100) : 0;
  const tomorrowEstLimit =
    isCurrentMonth && daysRemaining > 1
      ? Math.max(0, spendableRemaining / (daysRemaining - 1))
      : dailyLimit;

  const needsHealthPct = needsLimit > 0 ? Math.round((needsSpent / needsLimit) * 100) : 0;
  const wantsHealthPct = wantsLimit > 0 ? Math.round((wantsSpent / wantsLimit) * 100) : 0;
  const isTngLow = tngAccountObj && tngBalance < TNG_LOW_THRESHOLD;

  const spentDiff = spent - prevStats.spent;
  const spentDiffPct = prevStats.spent > 0 ? Math.round((spentDiff / prevStats.spent) * 100) : null;

  const totalSpentPct = budget.income > 0 ? Math.round((spent / budget.income) * 100) : 0;
  const elapsedDaysPct = isCurrentMonth
    ? Math.round((new Date().getDate() / Math.max(1, daysInSelectedMonth)) * 100)
    : 100;
  const isSpendingFast = isCurrentMonth && budget.income > 0 && totalSpentPct > elapsedDaysPct + 12;
  const totalCommitmentsDueMonth = unpaidUpcomingRecurringMonth + duePayableDebtsMonth;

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

  // Option arrays for GlassSelect
  const accountOptions = accountRows.map(a => ({
    value: a.id,
    label: `${a.name} · ${money(a.balance)}`,
  }));

  const toAccountOptions = accountRows.map(a => ({
    value: a.id,
    label: `${a.name}${a.isSavings ? ' (Savings 20%)' : ''}`,
  }));

  const categoryOptions = [
    ...effectiveCategories.map(c => ({ value: c.name, label: c.name })),
    { value: 'Wants', label: 'Wants' },
  ];

  const calcModeOptions = [
    { value: 'fixed', label: t.budModeFixed },
    { value: 'workdays', label: t.budModeWork(budget.workdays) },
    { value: 'alldays', label: t.budModeAll(daysInSelectedMonth) },
    { value: 'flexible', label: t.budModeFlex },
  ];

  const newAccountTypeOptions = [
    { value: 'bank', label: msg('Bank (Perbelanjaan Harian)', 'Bank (Daily Spending)') },
    { value: 'savings_tabung', label: msg('Bank / Tabung Simpanan (20%)', 'Savings Bank / Tabung (20%)') },
    { value: 'ewallet', label: 'eWallet (TNG / GrabPay / MAE)' },
    { value: 'cash', label: msg('Tunai / Cash Wallet', 'Cash Wallet') },
  ];

  const freqOptions = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'yearly', label: 'Yearly' },
  ];

  const legalModalNode = showLegalModal && (
    <div className="modal-overlay" onClick={() => !requireConsentBanner && setShowLegalModal(false)}>
      <div className="glass-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 540 }}>
        <div className="section-head" style={{ marginBottom: 10 }}>
          <div>
            <h3>{msg('Notis Privasi & Terma Penggunaan', 'Privacy Notice & Terms of Use')}</h3>
            <p className="muted" style={{ fontSize: 11.5 }}>
              {msg('Selaras Akta Perlindungan Data Peribadi Malaysia 2010 · Kemas kini Dis 2026', 'Aligned with Malaysia Personal Data Protection Act 2010 · Updated Dec 2026')}
            </p>
          </div>
          {!requireConsentBanner && (
            <button type="button" className="icon-btn" onClick={() => setShowLegalModal(false)}>
              ×
            </button>
          )}
        </div>

        <div
          style={{
            maxHeight: '55vh',
            overflowY: 'auto',
            paddingRight: 4,
            display: 'grid',
            gap: 12,
            fontSize: 12.5,
            lineHeight: 1.6,
          }}
        >
          <div className="welcome-summary" style={{ margin: 0 }}>
            <b>{msg('1. Data Peribadi yang Dikumpul', '1. Personal Data Collected')}</b>
            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
              {msg(
                'Kami hanya mengumpul alamat e-mel, nama paparan pengguna, dan rekod kewangan yang anda masukkan sendiri seperti pendapatan, perbelanjaan, bajet, bil tetap, hutang, tabung simpanan serta gambar resit pilihan.',
                'We only collect your email address, display username, and financial records that you voluntarily enter such as income, expenses, budgets, recurring bills, debts, savings goals, and optional receipt images.'
              )}
            </p>
          </div>

          <div className="welcome-summary" style={{ margin: 0 }}>
            <b>{msg('2. Tujuan & Keselamatan Storan', '2. Purpose & Storage Security')}</b>
            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
              {msg(
                'Data anda digunakan semata-mata untuk mengendalikan fungsi pengurusan bajet peribadi anda. Semua rekod disimpan di pelayan awan Supabase dengan perlindungan Row-Level Security dan storan resit peribadi — hanya akaun anda sahaja yang mempunyai akses kepada rekod anda.',
                'Your data is used strictly to provide your personal budgeting features. All records are stored on Supabase cloud infrastructure protected by Row-Level Security and private storage buckets — only your authenticated account can access your records.'
              )}
            </p>
          </div>

          <div className="welcome-summary" style={{ margin: 0 }}>
            <b>{msg('3. Tiada Perkongsian Pihak Ketiga & Hak Anda', '3. No Third-Party Sharing & Your Rights')}</b>
            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
              {msg(
                'Kami tidak pernah menjual, menyewa, atau berkongsi maklumat kewangan anda kepada mana-mana pengiklan atau pihak ketiga. Anda berhak mengeksport salinan penuh data anda dalam format CSV, Excel atau PDF serta memadam semua rekod anda pada bila-bila masa.',
                'We never sell, rent, or share your personal financial data with third-party advertisers. You may export a full copy of your data in CSV, Excel, or PDF format and permanently reset or delete your records at any time.'
              )}
            </p>
          </div>

          <div className="welcome-summary" style={{ margin: 0 }}>
            <b>{msg('4. Terma Penggunaan & Penafian', '4. Terms of Use & Disclaimer')}</b>
            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
              {msg(
                'My Budget Tracker ialah alat bantuan pengurusan kewangan peribadi dan bukan nasihat kewangan, cukai, atau pelaburan berlesen. Anda bertanggungjawab menjaga kerahsiaan kata laluan anda. Sesi akan log keluar secara automatik selepas 30 minit tidak aktif.',
                'My Budget Tracker is a personal budgeting utility and does not constitute licensed financial, tax, or investment advice. You are responsible for keeping your password secure. Sessions automatically log out after 30 minutes of inactivity.'
              )}
            </p>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          {session && requireConsentBanner ? (
            <button type="button" className="primary" style={{ width: '100%' }} disabled={submitting} onClick={acceptLegalNotice}>
              {submitting ? '...' : msg('Saya Faham & Setuju', 'I Understand & Agree')}
            </button>
          ) : (
            <button type="button" className="primary" style={{ width: '100%' }} onClick={() => setShowLegalModal(false)}>
              {msg('Tutup', 'Close')}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (!session)
    return (
      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-top-row">
            <div className="logo">
              <Wallet size={23} />
            </div>
            <button type="button" className="lang-toggle" onClick={toggleLang}>
              <Globe size={13} /> {lang === 'bm' ? 'BM · EN' : 'EN · BM'}
            </button>
          </div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            My Budget<span> Tracker</span>
          </h1>

          {authView === 'login' && (
            <form onSubmit={handleLoginSubmit} noValidate>
              <label>Email</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, marginBottom: 6 }}>
                <label style={{ margin: 0 }}>{msg('Kata Laluan', 'Password')}</label>
                <button
                  type="button"
                  className="text-btn"
                  style={{ fontSize: 11.5 }}
                  onClick={() => switchAuthView('forgot')}
                >
                  {msg('Lupa kata laluan?', 'Forgot password?')}
                </button>
              </div>
              <div className="password-field">
                <input
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder={msg('Masukkan kata laluan', 'Enter your password')}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(s => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? msg('Sembunyi kata laluan', 'Hide password') : msg('Lihat kata laluan', 'Show password')}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="auth-actions">
                <button type="submit" disabled={authBusy}>
                  {authBusy ? '...' : t.loginBtn}
                </button>
                <button type="button" className="secondary" disabled={authBusy} onClick={() => switchAuthView('signup')}>
                  {t.signupBtn}
                </button>
              </div>
            </form>
          )}

          {authView === 'signup' && (
            <form onSubmit={handleSignupSubmit} noValidate>
              <label>{msg('Nama Paparan (Username)', 'Username')}</label>
              <input
                value={signupUsername}
                onChange={e => setSignupUsername(e.target.value)}
                type="text"
                autoComplete="username"
                placeholder={msg('cth. Areezwan', 'e.g. Areezwan')}
              />
              <label>Email</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
              />
              <label>{msg('Kata Laluan (Min 6 aksara)', 'Password (Min 6 characters)')}</label>
              <div className="password-field">
                <input
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Minimum 6 characters"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(s => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <label>{msg('Sahkan Kata Laluan', 'Confirm Password')}</label>
              <div className="password-field">
                <input
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder={msg('Taip semula kata laluan', 'Re-enter password')}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword(s => !s)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="auth-actions">
                <button type="submit" disabled={authBusy}>
                  {authBusy ? '...' : msg('Daftar Akaun', 'Create Account')}
                </button>
                <button type="button" className="secondary" disabled={authBusy} onClick={() => switchAuthView('login')}>
                  {msg('Kembali Log Masuk', 'Back to Log In')}
                </button>
              </div>
            </form>
          )}

          {authView === 'forgot' && (
            <form onSubmit={handleForgotSubmit} noValidate>
              <p className="muted" style={{ fontSize: 12.5, marginBottom: 4 }}>
                {msg(
                  'Masukkan alamat e-mel akaun anda. Kami akan menghantar pautan untuk menetapkan semula kata laluan baharu.',
                  'Enter your account email address. We will send you a link to set a new password.'
                )}
              </p>
              <label>Email</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
              />
              <div className="auth-actions">
                <button type="submit" disabled={authBusy}>
                  {authBusy ? '...' : msg('Hantar Pautan Reset', 'Send Reset Link')}
                </button>
                <button type="button" className="secondary" disabled={authBusy} onClick={() => switchAuthView('login')}>
                  {msg('Kembali Log Masuk', 'Back to Log In')}
                </button>
              </div>
            </form>
          )}

          <p className="muted" style={{ fontSize: 11.5, textAlign: 'center', marginTop: 14 }}>
            {msg('Dengan log masuk atau mendaftar, anda bersetuju dengan ', 'By logging in or signing up, you agree to our ')}
            <button
              type="button"
              className="text-btn"
              style={{ fontSize: 11.5, textDecoration: 'underline', display: 'inline' }}
              onClick={() => setShowLegalModal(true)}
            >
              {msg('Notis Privasi & Terma Penggunaan', 'Privacy Notice & Terms of Use')}
            </button>
            .
          </p>
          {authMsg && <p className="notice">{authMsg}</p>}
        </div>
        {legalModalNode}
      </div>
    );

  return (
    <div className="app">
      {legalModalNode}
      {showGuideModal && (
        <div className="modal-overlay" onClick={() => setShowGuideModal(false)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <div className="section-head" style={{ marginBottom: 10 }}>
              <div>
                <h3>{msg('Panduan Mula Pantas', 'Quick Start Guide')}</h3>
                <p className="muted" style={{ fontSize: 11.5 }}>
                  {msg(
                    '4 langkah mudah untuk mula urus kewangan 70 / 10 / 20 anda.',
                    '4 simple steps to start managing your 70 / 10 / 20 budget.'
                  )}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowGuideModal(false)}>
                ×
              </button>
            </div>

            <div
              style={{
                maxHeight: '58vh',
                overflowY: 'auto',
                paddingRight: 4,
                display: 'grid',
                gap: 10,
                fontSize: 12.5,
                lineHeight: 1.55,
              }}
            >
              <div className="welcome-summary" style={{ margin: 0 }}>
                <div className="section-head" style={{ marginBottom: 4 }}>
                  <b>{msg('1. Semak Baki Akaun Sebenar', '1. Set Your Real Account Balances')}</b>
                  <button
                    type="button"
                    className="text-btn"
                    style={{ fontSize: 11.5 }}
                    onClick={() => {
                      setTab('accounts');
                      setShowGuideModal(false);
                    }}
                  >
                    {msg('Buka Akaun →', 'Open Accounts →')}
                  </button>
                </div>
                <p className="muted" style={{ fontSize: 12 }}>
                  {msg(
                    'Pergi ke tab Akaun dan klik ikon gear pada setiap bank, TNG eWallet, atau Tunai untuk masukkan baki sebenar anda hari ini. Tandakan akaun mana yang digunakan sebagai Simpanan (20%).',
                    'Go to the Accounts tab and click the gear icon on each bank, eWallet, or Cash wallet to enter your current real balance. Mark which account(s) count as Savings (20%).'
                  )}
                </p>
              </div>

              <div className="welcome-summary" style={{ margin: 0 }}>
                <div className="section-head" style={{ marginBottom: 4 }}>
                  <b>{msg('2. Tetapkan Gaji & Bajet 70 / 10 / 20', '2. Set Income & 70 / 10 / 20 Budget')}</b>
                  <button
                    type="button"
                    className="text-btn"
                    style={{ fontSize: 11.5 }}
                    onClick={() => {
                      setTab('budget');
                      setShowGuideModal(false);
                    }}
                  >
                    {msg('Buka Bajet →', 'Open Budget →')}
                  </button>
                </div>
                <p className="muted" style={{ fontSize: 12 }}>
                  {msg(
                    'Masukkan gaji bulanan anda di tab Bajet (atau rekod di tab Pendapatan). Sistem terus kira 70% Keperluan, 10% Kehendak, dan 20% Simpanan. Untuk keperluan tidak tetap (ubat, gunting rambut), guna mod Fleksibel (Baki 70%).',
                    'Enter your monthly income in the Budget tab (or log it in Income). The app automatically splits 70% Needs, 10% Wants, and 20% Savings. Use Flexible mode for irregular essentials like medicine or haircuts.'
                  )}
                </p>
              </div>

              <div className="welcome-summary" style={{ margin: 0 }}>
                <div className="section-head" style={{ marginBottom: 4 }}>
                  <b>{msg('3. Daftarkan Bil Tetap & Hutang', '3. Add Recurring Bills & Debts')}</b>
                  <button
                    type="button"
                    className="text-btn"
                    style={{ fontSize: 11.5 }}
                    onClick={() => {
                      setTab('recurring');
                      setShowGuideModal(false);
                    }}
                  >
                    {msg('Buka Bil Tetap →', 'Open Recurring →')}
                  </button>
                </div>
                <p className="muted" style={{ fontSize: 12 }}>
                  {msg(
                    'Masukkan komitmen bulanan (bil telefon, internet, sewa) di tab Bil Tetap supaya bajet dikunci automatik dan peringatan aktif. Rekod pinjaman atau hutang di tab Hutang.',
                    'Add fixed monthly bills (phone, internet, rent) in the Recurring tab so your budget auto-locks and reminders trigger on time. Track loans or money owed in the Debts tab.'
                  )}
                </p>
              </div>

              <div className="welcome-summary" style={{ margin: 0 }}>
                <div className="section-head" style={{ marginBottom: 4 }}>
                  <b>{msg('4. Rekod Belanja & Pindahan Harian', '4. Log Daily Expenses & Transfers')}</b>
                  <button
                    type="button"
                    className="text-btn"
                    style={{ fontSize: 11.5 }}
                    onClick={() => {
                      setTab('expenses');
                      setShowGuideModal(false);
                    }}
                  >
                    {msg('Buka Belanja →', 'Open Expenses →')}
                  </button>
                </div>
                <p className="muted" style={{ fontSize: 12 }}>
                  {msg(
                    'Gunakan tab Belanja (atau butang Quick-Add satu klik) untuk rekod perbelanjaan harian. Jika anda top-up TNG atau alih duit ke akaun simpanan, guna Pindahan di tab Akaun supaya ia tidak dikira sebagai belanja.',
                    'Use the Expenses tab (or one-tap Quick-Add chips) to log daily spending. When topping up TNG or moving cash to savings, use Transfer in the Accounts tab so it is not counted as an expense.'
                  )}
                </p>
              </div>

              <div className="welcome-summary" style={{ margin: 0 }}>
                <b>{msg('Tip: Pasang ke Skrin Utama Telefon', 'Tip: Add to Phone Home Screen')}</b>
                <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
                  {msg(
                    'iPhone (Safari): Tekan ikon Share → View More → Add to Home Screen. Android (Chrome): Tekan menu ⋮ → Add to Home screen / Install app.',
                    'iPhone (Safari): Tap Share → View More → Add to Home Screen. Android (Chrome): Tap menu ⋮ → Add to Home screen / Install app.'
                  )}
                </p>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <button type="button" className="primary" style={{ width: '100%' }} onClick={() => setShowGuideModal(false)}>
                {msg('Faham, Mula Urus Bajet', 'Got it, Start Budgeting')}
              </button>
            </div>
          </div>
        </div>
      )}
      {showFeedbackModal && (
        <div className="modal-overlay" onClick={() => setShowFeedbackModal(false)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="section-head">
              <div>
                <h3>{msg('Hantar Maklum Balas & Cadangan', 'Send Feedback & Bug Report')}</h3>
                <p className="muted">
                  {msg(
                    'Kongsikan cadangan penambahbaikan atau laporkan sebarang ralat yang anda temui.',
                    'Share feature ideas or report any issue you encountered.'
                  )}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowFeedbackModal(false)}>
                ×
              </button>
            </div>
            <form
              className="form"
              onSubmit={e => {
                e.preventDefault();
                if (!feedbackText.trim()) return;
                const subject = encodeURIComponent(`My Budget Tracker Feedback (${displayName})`);
                const body = encodeURIComponent(`${feedbackText.trim()}\n\nUser: ${session.user.email}\nMonth: ${month}`);
                window.open(`mailto:areezwanrahmat@gmail.com?subject=${subject}&body=${body}`, '_blank');
                setFeedbackText('');
                setShowFeedbackModal(false);
                setNotice(
                  msg(
                    'Terima kasih! Aplikasi e-mel anda dibuka untuk menghantar maklum balas.',
                    'Thank you! Your email client has been opened to send your feedback.'
                  )
                );
              }}
            >
              <label>{msg('Mesej / Cadangan anda', 'Your message / suggestion')}</label>
              <input
                required
                autoFocus
                value={feedbackText}
                onChange={e => setFeedbackText(e.target.value)}
                placeholder={msg('cth. Cadangan tambah kategori atau lapor bug...', 'e.g. Suggest a feature or report a bug...')}
              />
              <div className="auth-actions">
                <button type="submit" className="primary">
                  {msg('Hantar via E-mel', 'Send via Email')}
                </button>
                <button type="button" className="secondary" onClick={() => setShowFeedbackModal(false)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PASSWORD RECOVERY MODAL */}
      {recoveryMode && (
        <div className="modal-overlay">
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{msg('Tetapkan Kata Laluan Baharu', 'Set New Password')}</h3>
                <p className="muted">{msg('Masukkan kata laluan baharu untuk akaun anda.', 'Enter a new password for your account.')}</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setRecoveryMode(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleSaveNewPassword}>
              <label>{msg('Kata laluan baharu · min 6 aksara', 'New password · min 6 characters')}</label>
              <input
                type="password"
                minLength={6}
                required
                autoFocus
                value={newPasswordInput}
                onChange={e => setNewPasswordInput(e.target.value)}
                placeholder="Minimum 6 characters"
              />
              <button type="submit" className="primary" disabled={submitting}>
                {submitting ? '...' : t.saveChanges}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* RESET ALL USER DATA CONFIRMATION MODAL */}
      {showResetConfirm && (
        <div className="modal-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3 className="red">{msg('Padam & Set Semula Semua Data?', 'Reset & Delete All My Data?')}</h3>
                <p className="muted">
                  {msg(
                    'Tindakan ini akan memadam semua rekod bajet, pendapatan, perbelanjaan, bil tetap, hutang, dan pindahan anda secara kekal.',
                    'This will permanently delete all your budgets, income, expenses, recurring bills, debts, and transfers.'
                  )}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowResetConfirm(false)}>
                ×
              </button>
            </div>
            <div className="auth-actions">
              <button
                type="button"
                className="primary"
                style={{ background: 'linear-gradient(135deg, #e11d48, #f43f5e)' }}
                disabled={submitting}
                onClick={resetAllUserData}
              >
                {submitting ? '...' : msg('Ya, Padam Semua', 'Yes, Reset Everything')}
              </button>
              <button type="button" className="secondary" onClick={() => setShowResetConfirm(false)}>
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING LIQUID GLASS TOAST POPUP */}
      {notice && (
        <div className="toast-container" onClick={() => setNotice('')}>
          <div className="toast-glass">
            <div className="toast-icon">
              <CheckCircle2 size={18} />
            </div>
            <div style={{ flex: 1 }}>{notice}</div>
            <span style={{ opacity: 0.65, fontSize: 16 }}>×</span>
          </div>
        </div>
      )}

      {/* RECEIPT IMAGE PREVIEW MODAL */}
      {previewReceiptUrl && (
        <div className="modal-overlay" onClick={() => setPreviewReceiptUrl('')}>
          <div className="glass-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <div className="section-head" style={{ marginBottom: 12 }}>
              <h3>{msg('Pratonton Resit', 'Receipt Preview')}</h3>
              <button type="button" className="icon-btn" onClick={() => setPreviewReceiptUrl('')}>
                ×
              </button>
            </div>
            <img
              src={previewReceiptUrl}
              alt="Receipt"
              style={{ width: '100%', borderRadius: 16, maxHeight: '70vh', objectFit: 'contain' }}
            />
          </div>
        </div>
      )}

      {/* WELCOME MODAL (ONLY ON ACTUAL MANUAL LOGIN) */}
      {showWelcome && (() => {
        const nearOrDoneGoals = savingsGoals.filter(g => {
          const tgt = safeNum(g.target);
          return tgt > 0 && safeNum(g.saved) / tgt >= 0.8;
        });

        return (
          <div className="modal-overlay" onClick={() => setShowWelcome(false)}>
            <div className="glass-modal welcome-modal" onClick={e => e.stopPropagation()}>
              <h2>{t.welcomeTitle(displayName)}</h2>
              <p className="muted">{t.welcomeSub}</p>
              <div className="welcome-summary">
                {lang === 'bm' ? (
                  <>
                    <p>
                      • Baki bajet keperluan bulan ini: <b className="nowrap">{money(remaining)}</b>
                    </p>
                    <p>
                      • Jumlah baki semua akaun: <b className="nowrap">{money(totalAccountBalance)}</b>
                    </p>
                    {nearOrDoneGoals.map(g => {
                      const pct = Math.min(100, Math.round((safeNum(g.saved) / safeNum(g.target)) * 100));
                      return (
                        <p key={g.id} className="green">
                          • Tabung <b>{g.name}</b>: <b>{pct}%</b>{' '}
                          {pct >= 100
                            ? '(Target tercapai!)'
                            : `(Hampir capai — baki ${money(Math.max(0, safeNum(g.target) - safeNum(g.saved)))})`}
                        </p>
                      );
                    })}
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
                      • Remaining needs budget this month: <b className="nowrap">{money(remaining)}</b>
                    </p>
                    <p>
                      • Total balance across all accounts: <b className="nowrap">{money(totalAccountBalance)}</b>
                    </p>
                    {nearOrDoneGoals.map(g => {
                      const pct = Math.min(100, Math.round((safeNum(g.saved) / safeNum(g.target)) * 100));
                      return (
                        <p key={g.id} className="green">
                          • Goal <b>{g.name}</b>: <b>{pct}%</b>{' '}
                          {pct >= 100
                            ? '(Goal achieved!)'
                            : `(Almost there — ${money(Math.max(0, safeNum(g.target) - safeNum(g.saved)))} left)`}
                        </p>
                      );
                    })}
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
        );
      })()}

      {/* MODAL POPUP: EDIT INCOME RECORD */}
      {editingIncomeObj && (
        <div className="modal-overlay" onClick={() => setEditingIncomeObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{msg('Sunting Rekod Pendapatan', 'Edit Income Record')}</h3>
                <p className="muted">
                  {msg(
                    'Kemas kini nama sumber, amaun, akaun, tarikh atau agihan bajet.',
                    'Update source name, amount, account, date, or budget routing.'
                  )}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setEditingIncomeObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={saveEditIncome}>
              <label>{t.incSourceLbl}</label>
              <input
                type="text"
                required
                autoFocus
                value={editIncomeForm.source_name}
                onChange={e => setEditIncomeForm(f => ({ ...f, source_name: e.target.value }))}
              />
              <label>{t.incAmountLbl}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={editIncomeForm.amount}
                onChange={e => setEditIncomeForm(f => ({ ...f, amount: e.target.value }))}
              />
              <label>{t.incAccLbl}</label>
              <GlassSelect
                value={editIncomeForm.account_id}
                onChange={val => setEditIncomeForm(f => ({ ...f, account_id: val }))}
                options={accountOptions}
              />
              <label>{t.incRoutingLbl}</label>
              <GlassSelect
                value={editIncomeForm.routing}
                onChange={val => setEditIncomeForm(f => ({ ...f, routing: val }))}
                options={[
                  { value: 'next', label: t.incRouteNext },
                  { value: 'current', label: t.incRouteCurrent },
                  { value: 'none', label: t.incRouteNone },
                ]}
              />
              <label>{t.incDateLbl}</label>
              <GlassDatePicker
                value={editIncomeForm.received_date}
                onChange={val => setEditIncomeForm(f => ({ ...f, received_date: val }))}
                lang={lang}
              />
              <label>{t.incNoteLbl}</label>
              <input
                value={editIncomeForm.note}
                onChange={e => setEditIncomeForm(f => ({ ...f, note: e.target.value }))}
              />
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 13,
                  cursor: 'pointer',
                  marginTop: 14,
                  color: 'var(--text-main)',
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: 16, height: 16 }}
                  checked={editIncomeForm.is_recurring}
                  onChange={e => setEditIncomeForm(f => ({ ...f, is_recurring: e.target.checked }))}
                />
                {t.incRecurringChk}
              </label>
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setEditingIncomeObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL POPUP: EDIT TRANSACTION */}
      {editingTx && (
        <div className="modal-overlay" onClick={cancelEditTx}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{t.expEditTitle}</h3>
                <p className="muted">{t.expEditSub}</p>
              </div>
              <button type="button" className="icon-btn" onClick={cancelEditTx}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={saveEditTx}>
              <label>{t.incAmountLbl}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                autoFocus
                value={editTxForm.amount}
                onChange={e => setEditTxForm(f => ({ ...f, amount: e.target.value }))}
              />
              <label>{t.expCategory}</label>
              <GlassSelect
                value={editTxForm.category}
                onChange={val => setEditTxForm(f => ({ ...f, category: val }))}
                options={categoryOptions}
              />
              <label>{t.incDateLbl}</label>
              <GlassDatePicker
                value={editTxForm.spent_on}
                onChange={val => setEditTxForm(f => ({ ...f, spent_on: val }))}
                lang={lang}
              />
              <label>{t.incNoteLbl}</label>
              <input
                value={editTxForm.note}
                onChange={e => setEditTxForm(f => ({ ...f, note: e.target.value }))}
              />
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={cancelEditTx}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL POPUP: EDIT ACCOUNT */}
      {editingAccountObj && (
        <div className="modal-overlay" onClick={() => setEditingAccountObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{t.accEditTitle}</h3>
                <p className="muted">{t.accEditSub}</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setEditingAccountObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={saveAccountDetails}>
              <label>{msg('Nama akaun / tabung', 'Account / tabung name')}</label>
              <input
                type="text"
                required
                autoFocus
                value={editAccountName}
                onChange={e => setEditAccountName(e.target.value)}
              />
              <label>{msg('Baki semasa (RM)', 'Current balance (RM)')}</label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={editAccountBalance}
                onChange={e => setEditAccountBalance(e.target.value)}
              />
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 13,
                  cursor: 'pointer',
                  marginTop: 14,
                  color: 'var(--text-main)',
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: 16, height: 16 }}
                  checked={editAccountIsSavings}
                  onChange={e => setEditAccountIsSavings(e.target.checked)}
                />
                {msg('Jadikan Akaun Simpanan (20%)', 'Designate as Savings (20%) Account')}
              </label>
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setEditingAccountObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL POPUP: EDIT RECURRING COMMITMENT */}
      {editingRecObj && (
        <div className="modal-overlay" onClick={() => setEditingRecObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{t.recEditTitle}</h3>
                <p className="muted">{t.recEditSub}</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setEditingRecObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={saveEditRecurring}>
              <label>{t.recNameLbl}</label>
              <input
                type="text"
                required
                autoFocus
                value={editRecForm.title}
                onChange={e => setEditRecForm(f => ({ ...f, title: e.target.value }))}
              />
              <label>{t.incAmountLbl}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={editRecForm.amount}
                onChange={e => setEditRecForm(f => ({ ...f, amount: e.target.value }))}
              />
              <label>{t.recFreqLbl}</label>
              <GlassSelect
                value={editRecForm.frequency}
                onChange={val => setEditRecForm(f => ({ ...f, frequency: val }))}
                options={freqOptions}
              />
              <label>{t.recNextDueLbl}</label>
              <GlassDatePicker
                value={editRecForm.next_due_date}
                onChange={val => setEditRecForm(f => ({ ...f, next_due_date: val }))}
                lang={lang}
              />
              <label>{t.recCatLbl}</label>
              <GlassSelect
                value={editRecForm.category}
                onChange={val => setEditRecForm(f => ({ ...f, category: val }))}
                options={categoryOptions}
              />
              <label>{t.recPayFromLbl}</label>
              <GlassSelect
                value={editRecForm.account_id}
                onChange={val => setEditRecForm(f => ({ ...f, account_id: val }))}
                options={accountOptions}
              />
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 13,
                  cursor: 'pointer',
                  marginTop: 14,
                  color: 'var(--text-main)',
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: 16, height: 16 }}
                  checked={editRecForm.active}
                  onChange={e => setEditRecForm(f => ({ ...f, active: e.target.checked }))}
                />
                {msg('Aktif (auto-sync ke Tetapan Bajet)', 'Active (auto-sync to Budget Settings)')}
              </label>
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setEditingRecObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL POPUP: DEBT PARTIAL PAYMENT */}
      {/* MODAL POPUP: INCREASE DEBT PRINCIPAL (+ ADD MORE) */}
      {topUpDebtObj && (
        <div className="modal-overlay" onClick={() => setTopUpDebtObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>
                  {t.debtAddMoreTitle} · {topUpDebtObj.title}
                </h3>
                <p className="muted">{t.debtAddMoreSub}</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setTopUpDebtObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={submitDebtTopUp}>
              <label>{msg('Amaun tambahan (RM)', 'Additional amount (RM)')}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                autoFocus
                placeholder="0.00"
                value={debtTopUpAmount}
                onChange={e => setDebtTopUpAmount(e.target.value)}
              />
              <label>{t.debtDueLbl}</label>
              <GlassDatePicker value={debtTopUpDueDate} onChange={setDebtTopUpDueDate} lang={lang} allowClear />
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setTopUpDebtObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* MODAL POPUP: EDIT DEBT RECORD */}
      {editingDebtObj && (
        <div className="modal-overlay" onClick={() => setEditingDebtObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>{msg('Sunting Rekod Hutang', 'Edit Debt Record')}</h3>
                <p className="muted">
                  {msg(
                    'Kemas kini nama, tajuk, jumlah atau tarikh jatuh tempo.',
                    'Update name, title, principal amount, or due date.'
                  )}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setEditingDebtObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={saveEditDebt}>
              <label>{t.debtPartyLbl}</label>
              <input
                type="text"
                required
                autoFocus
                value={editDebtForm.party_name}
                onChange={e => setEditDebtForm(f => ({ ...f, party_name: e.target.value }))}
              />
              <label>{t.debtTitleLbl}</label>
              <input
                type="text"
                required
                value={editDebtForm.title}
                onChange={e => setEditDebtForm(f => ({ ...f, title: e.target.value }))}
              />
              <label>{t.debtPrincipalLbl}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={editDebtForm.principal}
                onChange={e => setEditDebtForm(f => ({ ...f, principal: e.target.value }))}
              />
              <label>{t.debtDueLbl}</label>
              <GlassDatePicker
                value={editDebtForm.due_date}
                onChange={val => setEditDebtForm(f => ({ ...f, due_date: val }))}
                lang={lang}
                allowClear
              />
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setEditingDebtObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {payingDebtObj && (
        <div className="modal-overlay" onClick={() => setPayingDebtObj(null)}>
          <div className="glass-modal" onClick={e => e.stopPropagation()}>
            <div className="section-head">
              <div>
                <h3>
                  {payingDebtObj.debt_type === 'payable' ? t.debtPayBtn : t.debtSettleBtn} · {payingDebtObj.title}
                </h3>
                <p className="muted">
                  {payingDebtObj.party_name} · {msg('Baki:', 'Left:')}{' '}
                  {money(Math.max(0, safeNum(payingDebtObj.principal) - safeNum(payingDebtObj.repaid)))}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setPayingDebtObj(null)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={submitDebtPayment}>
              <label>{t.incAmountLbl}</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                autoFocus
                value={debtPayAmount}
                onChange={e => setDebtPayAmount(e.target.value)}
              />
              <label>
                {payingDebtObj.debt_type === 'payable' ? t.expPaidFrom : t.incAccLbl}
              </label>
              <GlassSelect value={debtPayAccount} onChange={setDebtPayAccount} options={accountOptions} />
              <label>{t.incDateLbl}</label>
              <GlassDatePicker value={debtPayDate} onChange={setDebtPayDate} lang={lang} />
              <div className="auth-actions">
                <button type="submit" className="primary" disabled={submitting}>
                  {submitting ? '...' : t.saveChanges}
                </button>
                <button type="button" className="secondary" onClick={() => setPayingDebtObj(null)}>
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GROUPED LIQUID GLASS SIDEBAR */}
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
          <span className="nav-group-label">{t.groups.overview}</span>
          <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>
            <Wallet size={17} /> {t.nav.overview}
          </button>

          <span className="nav-group-label">{t.groups.money}</span>
          <button className={tab === 'income' ? 'active' : ''} onClick={() => setTab('income')}>
            <ArrowDownCircle size={17} /> {t.nav.income}
          </button>
          <button className={tab === 'expenses' ? 'active' : ''} onClick={() => setTab('expenses')}>
            <Receipt size={17} /> {t.nav.expenses}
          </button>
          <button className={tab === 'accounts' ? 'active' : ''} onClick={() => setTab('accounts')}>
            <Landmark size={17} /> {t.nav.accounts}
          </button>

          <span className="nav-group-label">{t.groups.planning}</span>
          <button className={tab === 'budget' ? 'active' : ''} onClick={() => setTab('budget')}>
            <Settings size={17} /> {t.nav.budget}
          </button>
          <button className={tab === 'recurring' ? 'active' : ''} onClick={() => setTab('recurring')}>
            <Repeat size={17} /> {t.nav.recurring}
          </button>
          <button className={tab === 'debts' ? 'active' : ''} onClick={() => setTab('debts')}>
            <HandCoins size={17} /> {t.nav.debts}
          </button>
          <button className={tab === 'savings' ? 'active' : ''} onClick={() => setTab('savings')}>
            <Vault size={17} />
            <span className="nav-label-full">{t.nav.savings}</span>
            <span className="nav-label-short">{msg('Tabung', 'Savings')}</span>
          </button>

          <span className="nav-group-label">{t.groups.records}</span>
          <button className={tab === 'report' ? 'active' : ''} onClick={() => setTab('report')}>
            <TrendingUp size={17} />
            <span className="nav-label-full">{t.nav.report}</span>
            <span className="nav-label-short">{msg('Laporan', 'Report')}</span>
          </button>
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
              <GlassMonthPicker value={month} onChange={setMonth} label={monthLabel} lang={lang} />
              <button onClick={() => shiftMonth(1)}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setShowGuideModal(true)}
              title={msg('Panduan Pengguna', 'User Guide')}
            >
              <HelpCircle size={14} /> {msg('Panduan', 'Guide')}
            </button>
            <button type="button" className="lang-toggle" onClick={toggleLang} title="Switch Language">
              <Globe size={14} /> {lang === 'bm' ? 'BM · EN' : 'EN · BM'}
            </button>
            <button type="button" className="theme-toggle" onClick={toggleTheme}>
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
                title={msg('Klik untuk tukar username', 'Click to edit username')}
              >
                <User size={14} /> {displayName}
              </button>
            )}
            <button className="mobile-logout" onClick={() => supabase.auth.signOut()} title="Log out">
              <LogOut size={15} /> {t.logoutBtn}
            </button>
          </div>
        </header>

        {(busy || budgetLoading) && (
          <p className="muted">{msg('Memuatkan rekod cloud anda…', 'Loading your cloud records…')}</p>
        )}

        {tab === 'income' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat
                label={`${t.incReceived} (${monthLabel})`}
                value={money(totalReceivedIncome)}
                icon={CheckCircle2}
              />
              <Stat
                label={`${t.incExpected} (${monthLabel})`}
                value={money(totalExpectedIncome)}
                icon={CalendarDays}
              />
              <Stat
                label={t.incProjected}
                value={money(totalReceivedIncome + totalExpectedIncome)}
                icon={ArrowDownCircle}
              />
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>{t.incAddTitle}</h3>
                <p className="muted">{t.incAddSub}</p>
                <form className="form" onSubmit={addIncome}>
                  <label>{t.incSourceLbl}</label>
                  <input
                    required
                    value={incSource}
                    onChange={e => setIncSource(e.target.value)}
                    placeholder="e.g. Gaji, Faedah Perkeso, Duit Pama"
                  />
                  <label>{t.incAmountLbl}</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={incAmount}
                    onChange={e => setIncAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>{t.incAccLbl}</label>
                  <GlassSelect value={incAccount} onChange={setIncAccount} options={accountOptions} />
                  <label>{t.incStatusLbl}</label>
                  <GlassSelect
                    value={incStatus}
                    onChange={setIncStatus}
                    options={[
                      { value: 'received', label: t.incStatusRec },
                      { value: 'expected', label: t.incStatusExp },
                    ]}
                  />
                  <label>{t.incRoutingLbl}</label>
                  <GlassSelect
                    value={incRouting}
                    onChange={setIncRouting}
                    options={[
                      { value: 'next', label: t.incRouteNext },
                      { value: 'current', label: t.incRouteCurrent },
                      { value: 'none', label: t.incRouteNone },
                    ]}
                  />
                  <label>{t.incDateLbl}</label>
                  <GlassDatePicker value={date} onChange={setDate} lang={lang} />
                  <label>{t.incNoteLbl}</label>
                  <input
                    value={incNote}
                    onChange={e => setIncNote(e.target.value)}
                    placeholder="e.g. Gaji bulanan / Duit belanja"
                  />
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 13,
                      cursor: 'pointer',
                      marginTop: 14,
                      color: 'var(--text-main)',
                    }}
                  >
                    <input
                      type="checkbox"
                      style={{ width: 16, height: 16 }}
                      checked={incIsRecurring}
                      onChange={e => setIncIsRecurring(e.target.checked)}
                    />
                    {t.incRecurringChk}
                  </label>
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? '...' : t.incSaveBtn}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>
                      {monthLabel} · {t.incListTitle}
                    </h3>
                    <p className="muted">{incomes.length} records</p>
                  </div>

                </div>
                {incomes.length ? (
                  incomes.map(item => {
                    const route = parseRoutingTag(item.note);
                    const displayNote = cleanIncomeNote(item.note);
                    const routeLabel =
                      route === 'next'
                        ? msg('→ BAJET BULAN DEPAN', '→ NEXT MONTH BUDGET')
                        : route === 'current'
                        ? msg('→ BAJET BULAN INI', '→ THIS MONTH BUDGET')
                        : msg('DUIT BEBAS', 'EXTRA CASH');

                    return (
                      <div className="recent" key={item.id}>
                        <div className="recent-main">
                          <div className="income-row-title">
                            <b>{item.source_name}</b>
                            <span className={`badge ${item.status}`}>
                              {item.status === 'received' ? 'RECEIVED' : 'EXPECTED'}
                            </span>
                            <span className="badge auto-tag">{routeLabel}</span>
                          </div>
                          <small>
                            {item.received_date} ·{' '}
                            {accounts.find(a => a.id === item.account_id)?.name || 'Account'}
                            {displayNote ? ' · ' + displayNote : ''}
                          </small>
                        </div>
                        <div className="recent-right">
                          <strong className={item.status === 'received' ? 'green' : ''}>
                            +{money(item.amount)}
                          </strong>
                          <div className="recent-actions">
                            {item.status === 'expected' && (
                              <button
                                type="button"
                                className="secondary-btn small-btn"
                                disabled={submitting}
                                onClick={() => markIncomeReceived(item)}
                              >
                                Mark Received
                              </button>
                            )}
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() => beginEditIncome(item)}
                              title="Edit"
                            >
                              <Settings size={15} />
                            </button>
                            <button
                              className="icon-btn"
                              onClick={() => removeIncome(item.id)}
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="muted empty">{t.incEmpty}</p>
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
                  <h3>{t.budSplitTitle}</h3>
                  <p className="muted">{t.budSplitSub}</p>
                </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="secondary-btn small-btn"
                    disabled={submitting}
                    onClick={copyPreviousMonthBudget}
                  >
                    <Repeat size={13} /> {msg('Salin Bajet Bulan Lepas', 'Copy Last Month')}
                  </button>
                  <span className={savedBudget ? 'status' : 'status unsaved'}>
                    {savedBudget ? 'SAVED' : 'NOT SAVED'}
                  </span>
                </div>
              </div>
              {totalReceivedIncome > 0 && Math.abs(budget.income - totalReceivedIncome) > 0.01 && (
                <div className="sync-income-bar">
                  <span>
                    {msg('Pendapatan diterima dalam tab Pendapatan:', 'Received income logged in Income tab:')}{' '}
                    <b>{money(totalReceivedIncome)}</b>
                  </span>
                  <button
                    type="button"
                    className="secondary-btn small-btn"
                    onClick={() => updateBudget('income', totalReceivedIncome)}
                  >
                    {msg('Guna jumlah ini', 'Use this amount')}
                  </button>
                </div>
              )}
              <div className="budget-input-grid two-col">
                <div>
                  <label>{t.budIncomeLbl}</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={budget.income}
                    onChange={e => updateBudget('income', safeNum(e.target.value))}
                  />
                </div>
                <div>
                  <label>{t.budWorkdaysLbl}</label>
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
                  <small>70% · NEEDS</small>
                  <b>{money(needsLimit)}</b>
                </div>
                <div>
                  <small>10% · WANTS</small>
                  <b>{money(wantsLimit)}</b>
                </div>
                <div>
                  <small>20% · SAVINGS</small>
                  <b>{money(savingsLimit)}</b>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>{t.budCatTitle}</h3>
                  <p className="muted">{t.budCatSub}</p>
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
                          <input
                            type="text"
                            className="category-name-input"
                            value={c.name}
                            onChange={e => updateCategory(c.id, 'name', e.target.value)}
                            aria-label="Category name"
                          />
                          {c.isAutoRecurring && (
                            <span className="badge auto-tag">
                              <Lock size={9} style={{ display: 'inline', marginRight: 3 }} />
                              AUTO · RECURRING
                            </span>
                          )}
                        </div>
                        <small>
                          {c.isAutoRecurring
                            ? msg(
                                'Dikunci automatik daripada bil aktif dalam tab Bil Tetap',
                                'Auto-locked from active bills in Recurring tab'
                              )
                            : mode === 'flexible'
                            ? msg(
                                'Fleksibel: guna baki keperluan 70% yang belum diagih',
                                'Flexible: uses unallocated 70% needs balance'
                              )
                            : mode === 'workdays'
                            ? msg(
                                `Auto: RM/hari × ${budget.workdays} hari bekerja`,
                                `Auto: RM/day × ${budget.workdays} workdays`
                              )
                            : mode === 'alldays'
                            ? msg(
                                `Auto: RM/hari × ${daysInSelectedMonth} hari bulan ini`,
                                `Auto: RM/day × ${daysInSelectedMonth} days this month`
                              )
                            : msg('Peruntukan tetap sebulan', 'Fixed monthly allocation')}
                        </small>
                      </div>

                      {c.isAutoRecurring ? (
                        <div>
                          <label>{msg('Sumber kiraan', 'Calculation source')}</label>
                          <input type="text" disabled value="Auto-sync Recurring Bills" />
                        </div>
                      ) : (
                        <div>
                          <label>{msg('Mod kiraan', 'Calculation mode')}</label>
                          <GlassSelect
                            value={mode}
                            onChange={val => updateCategory(c.id, 'calcMode', val)}
                            options={calcModeOptions}
                          />
                        </div>
                      )}

                      {c.isAutoRecurring ? (
                        <div>
                          <label>Allocation (RM / month)</label>
                          <input type="text" disabled value={money(c.budget)} />
                        </div>
                      ) : mode === 'flexible' ? (
                        <div>
                          <label>{msg('Had bulanan', 'Monthly cap')}</label>
                          <input
                            type="text"
                            disabled
                            value={msg('Fleksibel (Baki 70%)', 'Flexible (70% Pool)')}
                          />
                        </div>
                      ) : mode !== 'fixed' ? (
                        <div>
                          <label>{msg('Kadar RM / hari', 'Rate RM / day')}</label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={c.dailyAmount ?? 0}
                            onChange={e => updateCategory(c.id, 'dailyAmount', e.target.value)}
                          />
                          <small className="muted">
                            {msg('Jumlah bulan ini:', 'Monthly total:')} {money(c.budget)}
                          </small>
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

                      <button className="icon-btn" onClick={() => removeCategory(c.id)} title="Remove">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="add-category">
                <input
                  placeholder={msg('Nama subcategory baru (cth. Tol / Makan)', 'New subcategory name (e.g. Toll / Food)')}
                  value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                />
                <GlassSelect value={newCatMode} onChange={setNewCatMode} options={calcModeOptions} />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  disabled={newCatMode === 'flexible'}
                  placeholder={
                    newCatMode === 'flexible'
                      ? msg('Fleksibel (Baki 70%)', 'Flexible (70% Pool)')
                      : newCatMode === 'fixed'
                      ? 'Allocation RM'
                      : 'RM / day'
                  }
                  value={newCatMode === 'flexible' ? '' : newCatBudget}
                  onChange={e => setNewCatBudget(e.target.value)}
                />
                <button className="secondary-btn" onClick={addCategory}>
                  <Plus size={16} /> {t.budAddCatBtn}
                </button>
              </div>
              {allocationError && (
                <div className="error-box">
                  {msg(
                    `Allocation keperluan melebihi had sebanyak ${money(categoryTotal - needsLimit)}. Kurangkan peruntukan sebelum simpan.`,
                    `Needs allocation exceeds limit by ${money(categoryTotal - needsLimit)}. Reduce before saving.`
                  )}
                </div>
              )}
              <div className="allocation-left">
                <span>{t.budUnalloc}</span>
                <b>{money(needsLimit - categoryTotal)}</b>
              </div>
              <button
                className="primary save-budget"
                disabled={allocationError || budgetLoading || submitting}
                onClick={saveBudget}
              >
                <Save size={17} /> {submitting ? '...' : t.budSaveBtn}
              </button>
            </div>
          </section>
        )}

        {tab === 'overview' && (
          <>
            {requireConsentBanner && (
              <div className="alert" style={{ borderColor: 'var(--accent)', alignItems: 'center' }}>
                <ShieldAlert size={18} />
                <div style={{ flex: 1 }}>
                  <b>{msg('Kemas Kini Notis Privasi & Terma Penggunaan', 'Updated Privacy Notice & Terms of Use')}</b>
                  <p>
                    {msg(
                      'Kami telah menambah Notis Privasi & Terma Penggunaan selaras PDPA untuk melindungi data kewangan anda.',
                      'We have published our PDPA-aligned Privacy Notice & Terms of Use to keep your financial data protected.'
                    )}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="secondary-btn small-btn" onClick={() => setShowLegalModal(true)}>
                    {msg('Baca Notis', 'Read Notice')}
                  </button>
                  <button type="button" className="primary small-btn" disabled={submitting} onClick={acceptLegalNotice}>
                    {msg('Setuju', 'Agree')}
                  </button>
                </div>
              </div>
            )}

            {budget.income === 0 && !budgetLoading && (
              <div className="alert">
                <Sparkles size={18} />
                <div style={{ flex: 1 }}>
                  <b>{msg('Selamat datang! Mulakan dengan 2 langkah mudah:', 'Welcome! Get started in 2 quick steps:')}</b>
                  <p>
                    {msg(
                      'Pertama, tetapkan gaji bulanan anda di tab Bajet untuk agihan automatik 70/10/20, atau rekod pendapatan pertama anda di tab Pendapatan.',
                      'First, set your monthly income in the Budget tab for automatic 70/10/20 splitting, or log your first income in the Income tab.'
                    )}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="secondary-btn small-btn" onClick={() => setShowGuideModal(true)}>
                    <HelpCircle size={14} /> {msg('Baca Panduan', 'Read Guide')}
                  </button>
                  <button type="button" className="primary small-btn" onClick={() => setTab('budget')}>
                    {msg('Tetapkan Bajet →', 'Set Budget →')}
                  </button>
                </div>
              </div>
            )}

            <section className="hero-grid">
              <div className="panel main-balance">
                <div className="panel-top">
                  <span>
                    {monthLabel} {t.totalBudget}
                  </span>
                  <span className={`status ${isSpendingFast ? 'unsaved' : ''}`}>
                    {budget.income > 0
                      ? `${totalSpentPct}% ${msg('DIGUNAKAN', 'USED')} · ${
                          isSpendingFast ? msg('BELANJA LAJU', 'SPENDING FAST') : 'ON TRACK'
                        }`
                      : '70 / 10 / 20'}
                  </span>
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
              <Stat label={t.totalAccounts} value={money(totalAccountBalance)} icon={Landmark} />
              <Stat label={t.unallocatedNeeds} value={money(needsLimit - categoryTotal)} icon={Wallet} />
              <Stat
                label={msg('Komitmen belum bayar', 'Unpaid bills & debts')}
                value={money(totalCommitmentsDueMonth)}
                icon={CalendarClock}
              />
              <Stat
                label={msg('Anggaran baki hujung bulan', 'Est. month-end cash')}
                value={money(forecastMonthEndBalance)}
                icon={TrendingUp}
              />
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
                  {msg('Semak Bil', 'Check Bills')}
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
                    {msg(
                      `Baki eWallet anda berada di bawah paras minimum ${money(TNG_LOW_THRESHOLD)}. Sila buat pindahan (top-up) dalam tab Akaun.`,
                      `Your eWallet balance is below ${money(TNG_LOW_THRESHOLD)}. Top up via Transfer in the Accounts tab.`
                    )}
                  </p>
                </div>
                <button type="button" className="secondary-btn small-btn" onClick={() => setTab('accounts')}>
                  Top-up
                </button>
              </div>
            )}

            {alerts.length > 0 ? (
              <>
                <div className="section-head">
                  <h3>{msg('Amaran bajet', 'Budget alerts')}</h3>
                  <span className="muted">
                    {alerts.length} {msg('kategori perlukan perhatian', 'categories need attention')}
                  </span>
                </div>
                {alerts.map(x => (
                  <div className="alert" key={x.id}>
                    <ShieldAlert size={18} />
                    <div>
                      <b>
                        {x.level}% budget used · {x.name}
                      </b>
                      <p>
                        {x.percent}% · {money(Math.max(0, x.budget - x.used))} {msg('berbaki', 'remaining')}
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
                    <b>{msg('Semua bajet sihat — tiada amaran', 'All budgets are healthy — no alerts yet')}</b>
                    <p>
                      {msg(
                        'Tiada kategori mencapai 50% penggunaan bajet dan tiada bil tertunggak.',
                        'No category has reached 50% usage and no recurring bills are overdue.'
                      )}
                    </p>
                  </div>
                </div>
              )
            )}

            <section className="content-grid">
              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{t.budgetHealth}</h3>
                    <p className="muted">{t.budgetHealthSub}</p>
                  </div>
                  {isSavingsTargetMet && <span className="badge savings-tag">20% {t.achievedBadge}</span>}
                </div>
                <div className="category">
                  <div className="category-head">
                    <span>
                      Needs (70%) ·{' '}
                      <em className={remaining < 0 ? 'red' : ''}>
                        {money(Math.max(0, remaining))} {msg('berbaki', 'left')}
                      </em>
                    </span>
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
                    <span>
                      Wants (10%) ·{' '}
                      <em className={wantsLimit - wantsSpent < 0 ? 'red' : ''}>
                        {money(Math.max(0, wantsLimit - wantsSpent))} {msg('berbaki', 'left')}
                      </em>
                    </span>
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
                    <span>Savings (20%)</span>
                    <b>
                      {money(effectiveSavingsAchieved)} <em>/ {money(savingsLimit)} ({savingsProgressPct}%)</em>
                    </b>
                  </div>
                  <div className="progress thin">
                    <i
                      className="savings-fill"
                      style={{ width: savingsProgressPct + '%' }}
                    />
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{t.dailyLimitTitle}</h3>
                    <p className="muted">{t.dailyLimitSub}</p>
                  </div>
                  {isCurrentMonth && daysRemaining > 0 && (
                    <span className={`badge ${spentToday > dailyLimit + 0.001 ? 'overdue' : 'received'}`}>
                      {todayDailyPct}% {msg('DIGUNAKAN', 'USED')}
                    </span>
                  )}
                </div>

                <h2>
                  {daysRemaining > 0
                    ? isCurrentMonth
                      ? money(todayDailyLeft)
                      : money(dailyLimit)
                    : '—'}
                </h2>

                {isCurrentMonth && daysRemaining > 0 && (
                  <div className="category" style={{ marginTop: 6, marginBottom: 12 }}>
                    <div className="category-head">
                      <span>{msg('Belanja hari ini', 'Spent today')}</span>
                      <b>
                        {money(spentToday)}{' '}
                        <em>
                          / {money(dailyLimit)} ({todayDailyPct}%)
                        </em>
                      </b>
                    </div>
                    <div className="progress thin">
                      <i
                        className={spentToday > dailyLimit + 0.001 ? 'over' : ''}
                        style={{ width: Math.min(100, todayDailyPct) + '%' }}
                      />
                    </div>
                  </div>
                )}

                <p className="muted">
                  {daysRemaining > 0
                    ? isCurrentMonth
                      ? msg(
                          `${money(Math.max(0, spendableRemaining))} baki untuk ${daysRemaining} hari termasuk hari ini.`,
                          `${money(Math.max(0, spendableRemaining))} left across ${daysRemaining} day(s) including today.`
                        )
                      : msg(
                          `${money(Math.max(0, spendableRemaining))} anggaran untuk ${daysRemaining} hari bulan ini.`,
                          `${money(Math.max(0, spendableRemaining))} projected across ${daysRemaining} day(s) this month.`
                        )
                    : msg(
                        'Bulan ini telah berlalu. Pilih bulan semasa atau bulan akan datang.',
                        'This month has passed. Select the current or upcoming month.'
                      )}
                </p>

                {isCurrentMonth && daysRemaining > 1 && (
                  <p className="muted" style={{ marginTop: 6, fontSize: 12 }}>
                    {todayDailyLeft > 0.01 ? (
                      <span className="green">
                        •{' '}
                        {msg(
                          `Lebihan ${money(todayDailyLeft)} hari ini auto-bawa ke esok (Anggaran esok: ${money(tomorrowEstLimit)}/hari).`,
                          `Today's ${money(todayDailyLeft)} surplus carries over to tomorrow (Est. tomorrow: ${money(tomorrowEstLimit)}/day).`
                        )}
                      </span>
                    ) : (
                      <span>
                        •{' '}
                        {msg(
                          `Anggaran had harian esok: ${money(tomorrowEstLimit)}/hari.`,
                          `Estimated daily allowance tomorrow: ${money(tomorrowEstLimit)}/day.`
                        )}
                      </span>
                    )}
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
                {categoryRows.map(c => {
                  const isFlex = getCategoryMode(c) === 'flexible';
                  return (
                    <div className="category" key={c.id}>
                      <div className="category-head">
                        <span>{c.name}</span>
                        <b>
                          {money(c.used)}{' '}
                          <em>
                            {isFlex
                              ? `(${msg('Fleksibel · Baki 70%', 'Flexible · 70% Pool')})`
                              : `/ ${money(c.budget)}`}
                          </em>
                        </b>
                      </div>
                      {!isFlex && (
                        <div className="progress thin">
                          <i
                            className={c.used > c.budget ? 'over' : ''}
                            style={{ width: Math.min(100, (c.used / Math.max(1, c.budget)) * 100) + '%' }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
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
                <h3>{t.expAddTitle}</h3>

                <div className="quick-add-box">
                  <small className="quick-label">
                    <Zap size={12} /> {t.expQuickTitle}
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
                  <label>{t.incAmountLbl}</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>{t.expPaidFrom}</label>
                  <GlassSelect value={expenseAccount} onChange={setExpenseAccount} options={accountOptions} />
                  <label>{t.expCategory}</label>
                  <GlassSelect value={category} onChange={setCategory} options={categoryOptions} />
                  <label>{t.incDateLbl}</label>
                  <GlassDatePicker value={date} onChange={setDate} lang={lang} />
                  <label>{t.incNoteLbl}</label>
                  <input
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="e.g. Lunch, PLUS toll, petrol"
                  />
                  <label>{msg('Resit (Pilihan)', 'Receipt image (Optional)')}</label>
                  <label className="receipt-upload-box" style={{ marginTop: 0 }}>
                    <span>
                      {receiptFile
                        ? receiptFile.name
                        : msg('Pilih gambar resit (JPG / PNG)...', 'Attach receipt photo (JPG / PNG)...')}
                    </span>
                    <Camera size={16} />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={e => setReceiptFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? '...' : t.expSaveBtn}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>
                      {monthLabel} · {t.expListTitle}
                    </h3>
                    <p className="muted">{tx.length} records</p>
                  </div>
                </div>
                <div className="transaction-filters">
                  <input
                    aria-label="Search transactions"
                    placeholder={t.expSearchPh}
                    value={txSearch}
                    onChange={e => setTxSearch(e.target.value)}
                  />
                  <GlassSelect
                    value={txCategoryFilter}
                    onChange={setTxCategoryFilter}
                    options={[
                      { value: 'all', label: t.expAllCats },
                      ...[...new Set(tx.map(x => x.category))].sort().map(c => ({ value: c, label: c })),
                    ]}
                  />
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
                        {x.receipt_path && (
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => viewReceiptImage(x.receipt_path)}
                            title={msg('Lihat resit', 'View receipt')}
                          >
                            <Camera size={15} />
                          </button>
                        )}
                        <button className="icon-btn" onClick={() => beginEditTx(x)} title="Edit">
                          <Settings size={15} />
                        </button>
                        <button className="icon-btn" onClick={() => removeTx(x.id)} title="Delete">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))
                ) : (
                  <p className="muted empty">{t.expEmpty}</p>
                )}
                {calendarDate && (
                  <button className="text-btn" onClick={() => setCalendarDate('')}>
                    {msg('Padam pilihan tarikh kalendar ×', 'Clear selected calendar date ×')}
                  </button>
                )}
              </div>
            </div>

            {/* UNIFIED LIQUID GLASS FINANCIAL CALENDAR */}
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>{t.expCalTitle}</h3>
                  <p className="muted">{t.expCalSub}</p>
                  <div className="calendar-legend">
                    <span className="legend-item">
                      <i className="cal-dot spend" /> {msg('Belanja', 'Expense')}
                    </span>
                    <span className="legend-item">
                      <i className="cal-dot income" /> {msg('Gaji / Pendapatan', 'Income')}
                    </span>
                    <span className="legend-item">
                      <i className="cal-dot bill" /> {msg('Bil Tetap', 'Recurring Bill')}
                    </span>
                    <span className="legend-item">
                      <i className="cal-dot debt" /> {msg('Hutang / Tabung', 'Debt / Goal')}
                    </span>
                  </div>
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
                  const hasInc = incomes.some(inc => inc.received_date === key);
                  const hasBill = activeRecurring.some(r => r.next_due_date === key);
                  const hasDebtOrGoal =
                    debts.some(d => d.due_date === key) || savingsGoals.some(g => g.targetDate === key);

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
                      <div className="calendar-day-top">
                        <span>{day}</span>
                        <div className="calendar-dots">
                          {total > 0 && <i className="cal-dot spend" />}
                          {hasInc && <i className="cal-dot income" />}
                          {hasBill && <i className="cal-dot bill" />}
                          {hasDebtOrGoal && <i className="cal-dot debt" />}
                        </div>
                      </div>
                      {total > 0 && <small>{money(total)}</small>}
                    </button>
                  );
                })}
              </div>

              {calendarDate && (
                <div className="calendar-day-detail">
                  <b>
                    {formatDisplayDate(calendarDate, lang)} — {msg('Jadual & Aktiviti', 'Schedule & Activity')}
                  </b>
                  <div style={{ marginTop: 6, display: 'grid', gap: 4 }}>
                    {incomes
                      .filter(inc => inc.received_date === calendarDate)
                      .map(inc => (
                        <span key={inc.id} className="green">
                          • {msg('Pendapatan:', 'Income:')} {inc.source_name} (+{money(inc.amount)})
                        </span>
                      ))}
                    {activeRecurring
                      .filter(r => r.next_due_date === calendarDate)
                      .map(r => (
                        <span key={r.id} style={{ color: 'var(--amber)' }}>
                          • {msg('Bil Tetap:', 'Recurring Bill:')} {r.title} ({money(r.amount)})
                        </span>
                      ))}
                    {debts
                      .filter(d => d.due_date === calendarDate)
                      .map(d => (
                        <span key={d.id} className="red">
                          • {msg('Tarikh Hutang:', 'Debt Due:')} {d.title} ({d.party_name})
                        </span>
                      ))}
                    {savingsGoals
                      .filter(g => g.targetDate === calendarDate)
                      .map(g => (
                        <span key={g.id} className="green">
                          • {msg('Sasaran Tabung:', 'Goal Target:')} {g.name} ({money(g.target)})
                        </span>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {tab === 'recurring' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat label={t.recActive} value={`${activeRecurring.length}`} icon={Repeat} />
              <Stat label={t.recDue} value={`${dueOrOverdueRecurring.length}`} icon={CalendarClock} />
              <Stat label={t.recEst} value={money(totalMonthlyCommitmentEst)} icon={Receipt} />
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>{t.recAddTitle}</h3>
                <p className="muted">{t.recAddSub}</p>
                <form className="form" onSubmit={addRecurringRule}>
                  <label>{t.recNameLbl}</label>
                  <input
                    required
                    value={recTitle}
                    onChange={e => setRecTitle(e.target.value)}
                    placeholder="e.g. Phone Bill, iCloud, Netflix, Coway"
                  />
                  <label>{t.incAmountLbl}</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={recAmount}
                    onChange={e => setRecAmount(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>{t.recFreqLbl}</label>
                  <GlassSelect value={recFreq} onChange={setRecFreq} options={freqOptions} />
                  <label>{t.recNextDueLbl}</label>
                  <GlassDatePicker value={recDueDate} onChange={setRecDueDate} lang={lang} />
                  <label>{t.recCatLbl}</label>
                  <GlassSelect value={recCategory} onChange={setRecCategory} options={categoryOptions} />
                  <label>{t.recPayFromLbl}</label>
                  <GlassSelect value={recAccount} onChange={setRecAccount} options={accountOptions} />
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? '...' : t.recSaveBtn}
                  </button>
                </form>
              </div>

              <div className="panel">
                <div className="section-head">
                  <div>
                    <h3>{t.recListTitle}</h3>
                    <p className="muted">{t.recListSub}</p>
                  </div>
                </div>
                {recurring.length ? (
                  recurring.map(r => {
                    const st = getRecurringStatus(r.next_due_date);
                    return (
                      <div className="recent" key={r.id} style={{ opacity: r.active ? 1 : 0.5 }}>
                        <div className="recent-main">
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
                        <div className="recent-right">
                          <strong>{money(r.amount)}</strong>
                          <div className="recent-actions">
                            {r.active && (
                              <button
                                type="button"
                                className="secondary-btn small-btn"
                                disabled={submitting}
                                onClick={() => markRecurringPaid(r)}
                              >
                                {t.recMarkPaid}
                              </button>
                            )}
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() => beginEditRecurring(r)}
                              title="Edit"
                            >
                              <Settings size={15} />
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() => removeRecurringRule(r.id)}
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="muted empty">{t.recEmpty}</p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === 'debts' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat label={t.debtPayableTotal} value={money(totalPayableLeft)} icon={HandCoins} />
              <Stat label={t.debtReceivableTotal} value={money(totalReceivableLeft)} icon={ArrowDownCircle} />
              <Stat label={t.debtActiveCount} value={`${activeDebtsCount}`} icon={CalendarClock} />
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>{t.debtAddTitle}</h3>
                <p className="muted">{t.debtAddSub}</p>
                <form className="form" onSubmit={addDebtRecord}>
                  <label>{t.debtTypeLbl}</label>
                  <GlassSelect
                    value={debtType}
                    onChange={setDebtType}
                    options={[
                      { value: 'payable', label: t.debtTypePay },
                      { value: 'receivable', label: t.debtTypeRec },
                    ]}
                  />
                  <label>{t.debtPartyLbl}</label>
                  <input
                    required
                    value={debtParty}
                    onChange={e => setDebtParty(e.target.value)}
                    placeholder="e.g. PTPTN, Maybank Loan, Ali"
                  />
                  <label>{t.debtTitleLbl}</label>
                  <input
                    required
                    value={debtTitle}
                    onChange={e => setDebtTitle(e.target.value)}
                    placeholder="e.g. Pinjaman Pendidikan / Pinjam Tunai"
                  />
                  <label>{t.debtPrincipalLbl}</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={debtPrincipal}
                    onChange={e => setDebtPrincipal(e.target.value)}
                    placeholder="0.00"
                  />
                  <label>{t.debtStartLbl}</label>
                  <GlassDatePicker value={debtStartDate} onChange={setDebtStartDate} lang={lang} />
                  <label>{t.debtDueLbl}</label>
                  <GlassDatePicker value={debtDueDate} onChange={setDebtDueDate} lang={lang} allowClear />
                  <button className="primary" disabled={submitting}>
                    <Plus size={17} /> {submitting ? '...' : t.debtSaveBtn}
                  </button>
                </form>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="panel">
                  <h3>{t.debtListPayTitle}</h3>
                  {payableDebts.length ? (
                    payableDebts.map(d => {
                      const left = Math.max(0, safeNum(d.principal) - safeNum(d.repaid));
                      const pct =
                        safeNum(d.principal) > 0
                          ? Math.min(100, Math.round((safeNum(d.repaid) / safeNum(d.principal)) * 100))
                          : 0;
                      return (
                        <div className="recent" key={d.id}>
                          <div className="recent-main">
                            <div className="income-row-title">
                              <b>{d.title}</b>
                              <span className={`badge ${left <= 0.001 ? 'received' : 'due'}`}>
                                {left <= 0.001 ? 'SETTLED' : `${pct}% PAID`}
                              </span>
                            </div>
                            <small>
                              {d.party_name} · {msg('Asal:', 'Principal:')} {money(d.principal)}
                              {d.due_date ? ` · Due: ${d.due_date}` : ''}
                            </small>
                          </div>
                          <div className="recent-right">
                            <strong className="red">{money(left)}</strong>
                            <div className="recent-actions">
                              {left > 0.001 && (
                                <button
                                  type="button"
                                  className="secondary-btn small-btn"
                                  onClick={() => openDebtPaymentModal(d)}
                                >
                                  {t.debtPayBtn}
                                </button>
                              )}
                              <button
                                type="button"
                                className="secondary-btn small-btn"
                                onClick={() => openDebtTopUpModal(d)}
                              >
                                {t.debtAddMoreBtn}
                              </button>
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => beginEditDebt(d)}
                                title="Edit"
                              >
                                <Settings size={15} />
                              </button>
                              <button className="icon-btn" onClick={() => removeDebtRecord(d.id)} title="Delete">
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="muted empty">{t.debtEmpty}</p>
                  )}
                </div>

            

                <div className="panel">
                  <h3>{t.debtListRecTitle}</h3>
                  {receivableDebts.length ? (
                    receivableDebts.map(d => {
                      const left = Math.max(0, safeNum(d.principal) - safeNum(d.repaid));
                      const pct =
                        safeNum(d.principal) > 0
                          ? Math.min(100, Math.round((safeNum(d.repaid) / safeNum(d.principal)) * 100))
                          : 0;
                      return (
                        <div className="recent" key={d.id}>
                          <div className="recent-main">
                            <div className="income-row-title">
                              <b>{d.title}</b>
                              <span className={`badge ${left <= 0.001 ? 'received' : 'upcoming'}`}>
                                {left <= 0.001 ? 'SETTLED' : `${pct}% PAID`}
                              </span>
                            </div>
                            <small>
                              {d.party_name} · {msg('Asal:', 'Principal:')} {money(d.principal)}
                              {d.due_date ? ` · Due: ${d.due_date}` : ''}
                            </small>
                          </div>
                          <div className="recent-right">
                            <strong className="green">{money(left)}</strong>
                            <div className="recent-actions">
                              {left > 0.001 && (
                                <button
                                  type="button"
                                  className="secondary-btn small-btn"
                                  onClick={() => openDebtPaymentModal(d)}
                                >
                                  {t.debtSettleBtn}
                                </button>
                              )}
                              <button
                                type="button"
                                className="secondary-btn small-btn"
                                onClick={() => openDebtTopUpModal(d)}
                              >
                                {t.debtAddMoreBtn}
                              </button>
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => beginEditDebt(d)}
                                title="Edit"
                              >
                                <Settings size={15} />
                              </button>
                              <button className="icon-btn" onClick={() => removeDebtRecord(d.id)} title="Delete">
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="muted empty">{t.debtEmpty}</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {tab === 'savings' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat
                label={t.savTotalAcc(savingsAccountsList.length)}
                value={money(totalSavingsAccountBalance)}
                icon={Landmark}
              />
              <Stat label={t.savThisMonth} value={money(monthlyFlows)} icon={Vault} />
              <div className="panel stat">
                <div className="section-head">
                  <div className="stat-icon">
                    <TrendingUp size={18} />
                  </div>
                  {isSavingsTargetMet && <span className="badge savings-tag">{t.achievedBadge}</span>}
                </div>
                <span className="muted">{t.savTarget20}</span>
                <b>
                  {money(effectiveSavingsAchieved)} / {money(savingsLimit)} ({savingsProgressPct}%)
                </b>
              </div>
            </div>

            {/* GOAL TABUNG (MAYBANK TABUNG STYLE) */}
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>{t.goalTitle}</h3>
                  <p className="muted">{t.goalSub}</p>
                </div>
                <span className="badge savings-tag">{savingsGoals.length} TABUNG</span>
              </div>

              <form className="tabung-form-grid" onSubmit={addSavingsGoal}>
                <input
                  required
                  placeholder={msg('Nama tabung (cth. Kahwin / Bercuti)', 'Goal name (e.g. Wedding / Vacation)')}
                  value={goalName}
                  onChange={e => setGoalName(e.target.value)}
                />
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  placeholder={msg('Sasaran RM (cth. 15000)', 'Target RM (e.g. 15000)')}
                  value={goalTarget}
                  onChange={e => setGoalTarget(e.target.value)}
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={msg('Simpanan sedia ada (RM)', 'Current saved (RM)')}
                  value={goalInitial}
                  onChange={e => setGoalInitial(e.target.value)}
                />
                <GlassDatePicker value={goalDate} onChange={setGoalDate} lang={lang} />
                <button type="submit" className="primary small-btn" disabled={submitting}>
                  <Plus size={15} /> {t.goalCreateBtn}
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
                            title="Delete goal"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="tabung-meta">
                          <span>
                            {t.goalCollected}: {money(saved)}
                          </span>
                          <b>
                            {money(target)} ({pct}%)
                          </b>
                        </div>

                        <div className="progress thin" style={{ margin: '2px 0' }}>
                          <i className="savings-fill" style={{ width: pct + '%' }} />
                        </div>

                        <div className="tabung-meta">
                          <span>
                            {t.goalTarget}: {g.targetDate}
                          </span>
                          <span>
                            {t.goalLeft}: {money(left)}
                          </span>
                        </div>

                        <small className="muted">
                          {left <= 0 ? (
                            <span className="green">{t.goalDone}</span>
                          ) : (
                            <b>{t.goalSuggest(money(perMonth), monthsLeft)}</b>
                          )}
                        </small>

                        <div style={{ display: 'grid', gap: 6, marginTop: 4 }}>
                          <GlassSelect
                            value={goalSourceAccounts[g.id] || ''}
                            onChange={val => setGoalSourceAccounts(prev => ({ ...prev, [g.id]: val }))}
                            options={[
                              { value: '', label: msg('Rekod tabung sahaja (tanpa tolak akaun)', 'Goal tracker only (no account deduction)') },
                              ...accountOptions.map(o => ({
                                value: o.value,
                                label: `${msg('Tolak dari:', 'Deduct from:')} ${o.label}`,
                              })),
                            ]}
                          />
                          <div className="tabung-deposit-row" style={{ marginTop: 0 }}>
                            <input
                              type="number"
                              min="0.01"
                              step="0.01"
                              placeholder="+ RM"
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
                              {t.goalAddBtn}
                            </button>
                          </div>
                          {left <= 0 && (
                            <button
                              type="button"
                              className="primary small-btn"
                              disabled={submitting}
                              onClick={() => redeemSavingsGoal(g)}
                            >
                              <Sparkles size={13} /> {msg('Tebus / Gunakan Tabung', 'Redeem / Complete Goal')}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="muted empty">{t.goalEmpty}</p>
              )}
            </div>

            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>
                    {t.savProgTitle} ({monthLabel})
                  </h3>
                  <p className="muted">{t.savProgSub}</p>
                </div>
                <b>
                  {money(effectiveSavingsAchieved)} / {money(savingsLimit)}
                </b>
              </div>
              <div className="progress">
                <i className="savings-fill" style={{ width: savingsProgressPct + '%' }} />
              </div>
            </div>

            <div className="content-grid">
              <div className="panel">
                <h3>{t.savManTitle}</h3>
                <p className="muted">
                  {t.savManSub} ({primarySavingsAccount?.name})
                </p>
                <form className="form" onSubmit={addSavingsLedger}>
                  <label>{msg('Jenis rekod', 'Entry type')}</label>
                  <GlassSelect
                    value={saveType}
                    onChange={setSaveType}
                    options={[
                      { value: 'deposit', label: 'Deposit (+)' },
                      { value: 'withdrawal', label: 'Withdrawal (−)' },
                    ]}
                  />
                  <label>{t.incAmountLbl}</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={saveAmount}
                    onChange={e => setSaveAmount(e.target.value)}
                    required
                  />
                  <label>{t.incDateLbl}</label>
                  <GlassDatePicker value={date} onChange={setDate} lang={lang} />
                  <label>{t.incNoteLbl}</label>
                  <input
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="e.g. Monthly savings"
                  />
                  <button className="primary" disabled={submitting}>
                    {submitting ? '...' : t.savSaveBtn}
                  </button>
                </form>
              </div>
              <div className="panel">
                <h3>
                  {t.savHistTitle} ({monthLabel})
                </h3>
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
                                {t.transfer_date} · {t.note || 'Transfer'}
                              </small>
                            </div>
                            <strong className={isIn ? 'green' : 'red'}>
                              {isIn ? '+' : '−'}
                              {money(t.amount)}
                            </strong>
                            <button className="icon-btn" onClick={() => removeTransfer(t.id)} title="Delete">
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
                        <button className="icon-btn" onClick={() => removeSavings(x.id)} title="Delete">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <p className="muted empty">{t.savEmpty}</p>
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
                    {t.accAllTitle} ({accountRows.length} / {MAX_ACCOUNTS})
                  </h3>
                  <p className="muted">{t.accAllSub}</p>
                </div>
                <b>{money(totalAccountBalance)}</b>
              </div>

              {accountRows.length < MAX_ACCOUNTS && (
                <form className="add-account-grid" onSubmit={addAccount}>
                  <input
                    required
                    placeholder={msg(
                      'Nama bank / tabung (cth. HLB, GXBank, Tabung Kecemasan)',
                      'Bank / tabung name (e.g. HLB, GXBank, Emergency)'
                    )}
                    value={newAccName}
                    onChange={e => setNewAccName(e.target.value)}
                  />
                  <GlassSelect value={newAccType} onChange={setNewAccType} options={newAccountTypeOptions} />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder={msg('Baki awal (RM)', 'Opening balance (RM)')}
                    value={newAccBalance}
                    onChange={e => setNewAccBalance(e.target.value)}
                  />
                  <button type="submit" className="secondary-btn" disabled={submitting}>
                    <Plus size={15} /> {t.accAddBtn}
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
                          onClick={() => beginEditAccount(a)}
                          title="Edit"
                        >
                          <Settings size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeAccount(a)}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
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
                        {a.isSavings
                          ? msg('✓ Akaun Simpanan', '✓ Savings Acc')
                          : msg('+ Tandai Simpanan', '+ Set Savings')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <h3>{t.accTransferTitle}</h3>
              <p className="muted">{t.accTransferSub}</p>
              <form className="form" onSubmit={makeTransfer}>
                <label>{t.accFrom}</label>
                <GlassSelect value={fromAccount} onChange={setFromAccount} options={accountOptions} />
                <label>{t.accTo}</label>
                <GlassSelect value={toAccount} onChange={setToAccount} options={toAccountOptions} />
                <label>{t.incAmountLbl}</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={transferAmount}
                  onChange={e => setTransferAmount(e.target.value)}
                />
                <label>{t.incDateLbl}</label>
                <GlassDatePicker value={date} onChange={setDate} lang={lang} />
                <label>{t.incNoteLbl}</label>
                <input
                  value={transferNote}
                  onChange={e => setTransferNote(e.target.value)}
                  placeholder="e.g. Top-up TNG / Monthly savings"
                />
                <button className="primary" disabled={submitting}>
                  <ArrowLeftRight size={17} /> {submitting ? '...' : t.accConfirmTrf}
                </button>
              </form>
            </div>

            <div className="panel">
              <h3>
                {t.accTrfHist} · {monthLabel}
              </h3>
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
                    <button className="icon-btn" onClick={() => removeTransfer(t.id)} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="muted empty">{msg('Tiada pindahan pada bulan ini.', 'No transfers for this month.')}</p>
              )}
            </div>

            <div className="panel">
              <h3>
                {t.accActHist} · {monthLabel}
              </h3>
              <p className="muted">{t.accActSub}</p>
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
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))
              ) : (
                <p className="muted empty">{msg('Tiada aktiviti akaun pada bulan ini.', 'No account activity for this month.')}</p>
              )}
            </div>
          </section>
        )}

        {tab === 'report' && (
          <section className="budget-page">
            <div className="stat-grid three-col">
              <Stat label={`${t.repSpent} (${monthLabel})`} value={money(spent)} icon={Receipt} />
              <Stat
                label={t.repVsPrev}
                value={
                  prevStats.spent === 0
                    ? msg('Tiada rekod lepas', 'No prior data')
                    : `${spentDiff >= 0 ? '+' : '−'}${money(Math.abs(spentDiff))} (${
                        spentDiffPct >= 0 ? '+' : ''
                      }${spentDiffPct}%)`
                }
                icon={TrendingUp}
              />
              <Stat label={t.repNeedsLeft} value={money(remaining)} icon={Wallet} />
            </div>
{/* SMART SPENDING INSIGHTS CARD */}
            {(() => {
              const sortedCats = [...categoryRows].filter(c => c.used > 0).sort((a, b) => b.used - a.used);
              const topCat = sortedCats[0];
              const topCatShare = topCat && spent > 0 ? Math.round((topCat.used / spent) * 100) : 0;
              const elapsedDays = isCurrentMonth ? Math.max(1, new Date().getDate()) : daysInSelectedMonth;
              const avgDailySpend = spent / elapsedDays;
              const netSavingsRate =
                totalReceivedIncome > 0
                  ? Math.round(((totalReceivedIncome - spent) / totalReceivedIncome) * 100)
                  : budget.income > 0
                  ? Math.round(((budget.income - spent) / budget.income) * 100)
                  : 0;

              return (
                <div className="panel">
                  <div className="section-head">
                    <div>
                      <h3>{msg('Wawasan Kewangan Pintar (Smart Insights)', 'Smart Spending Insights')}</h3>
                      <p className="muted">
                        {msg(
                          `Analisis automatik corak perbelanjaan dan kadar simpanan anda untuk ${monthLabel}.`,
                          `Automated breakdown of your spending habits and savings rate for ${monthLabel}.`
                        )}
                      </p>
                    </div>
                    <span className="badge auto-tag">INSIGHTS</span>
                  </div>
                  <div className="forecast-grid">
                    <div className="forecast-item">
                      <small>{msg('Kategori Belanja Tertinggi', 'Top Spending Category')}</small>
                      <b>{topCat ? `${topCat.name} (${topCatShare}%)` : '—'}</b>
                    </div>
                    <div className="forecast-item">
                      <small>{msg('Purata Belanja Sehari', 'Avg. Daily Spend')}</small>
                      <b>{money(avgDailySpend)} / {msg('hari', 'day')}</b>
                    </div>
                    <div className="forecast-item">
                      <small>{msg('Kadar Simpanan Bersih', 'Net Savings Rate')}</small>
                      <b className={netSavingsRate >= 20 ? 'green' : netSavingsRate < 0 ? 'red' : ''}>
                        {netSavingsRate}%
                      </b>
                    </div>
                    <div className="forecast-item">
                      <small>{msg('Bilangan Transaksi', 'Total Transactions')}</small>
                      <b>{tx.length} {msg('rekod', 'records')}</b>
                    </div>
                  </div>
                </div>
              );
            })()}
            {/* FINANCIAL FORECAST CARD */}
            <div className="panel">
              <div className="section-head">
                <div>
                  <h3>{t.forecastTitle}</h3>
                  <p className="muted">{t.forecastSub}</p>
                </div>
                <span className={`badge ${forecastMonthEndBalance < 0 ? 'overdue' : 'received'}`}>
                  {forecastMonthEndBalance < 0
                    ? msg('AMARAN BAKI NEGATIF', 'LOW BALANCE WARNING')
                    : msg('ALIRAN SIHAT', 'HEALTHY FLOW')}
                </span>
              </div>
              <div className="forecast-grid">
                <div className="forecast-item">
                  <small>{msg('Baki Akaun Semasa', 'Current Balance')}</small>
                  <b>{money(totalAccountBalance)}</b>
                </div>
                <div className="forecast-item">
                  <small>{msg('+ Pendapatan Dijangka', '+ Expected Income')}</small>
                  <b className="green">+{money(totalExpectedIncome)}</b>
                </div>
                <div className="forecast-item">
                  <small>{msg('− Bil & Hutang Belum Bayar', '− Unpaid Bills & Debts')}</small>
                  <b className="red">−{money(unpaidUpcomingRecurringMonth + duePayableDebtsMonth)}</b>
                </div>
                <div className="forecast-item">
                  <small>{msg('Anggaran Baki Hujung Bulan', 'Est. Month-End Balance')}</small>
                  <b className={forecastMonthEndBalance < 0 ? 'red' : ''}>{money(forecastMonthEndBalance)}</b>
                </div>
              </div>
            </div>

            <div className="panel report">
              <div className="section-head">
                <div>
                  <h3>
                    {monthLabel} · {t.repTitle}
                  </h3>
                  <p className="muted">
                    {msg('Perbandingan bulan lalu:', 'Previous month:')}{' '}
                    {money(prevStats.spent)} {msg('dibelanjakan', 'spent')} · {money(prevStats.income)}{' '}
                    {msg('pendapatan diterima', 'income received')}.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="secondary-btn small-btn" onClick={() => exportMonthlyFile('csv')}>
                    <Download size={14} /> CSV
                  </button>
                  <button type="button" className="secondary-btn small-btn" onClick={() => exportMonthlyFile('xls')}>
                    <FileSpreadsheet size={14} /> Excel
                  </button>
                  <button type="button" className="secondary-btn small-btn" onClick={() => exportMonthlyFile('pdf')}>
                    <FileText size={14} /> PDF
                  </button>
                </div>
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
              <h3>{t.repDailyTitle}</h3>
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
                <span>{t.repNeedsLeft}</span>
                <b>{money(remaining)}</b>
              </div>
            </div>
          </section>
        )}

        <footer>
          <div>
            My Budget Tracker · {monthLabel} ·{' '}
            {msg(
              'Rekod anda disimpan dengan selamat dalam akaun Supabase sendiri.',
              'Your records are stored securely in your own Supabase account.'
            )}
          </div>
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="text-btn"
              style={{ fontSize: 12, textDecoration: 'underline' }}
              onClick={() => setShowFeedbackModal(true)}
            >
              {msg('Hantar Maklum Balas', 'Send Feedback')}
            </button>
            <button
              type="button"
              className="text-btn"
              style={{ fontSize: 12, textDecoration: 'underline' }}
              onClick={() => setShowLegalModal(true)}
            >
              {msg('Notis Privasi & Terma Penggunaan', 'Privacy Notice & Terms of Use')}
            </button>
            <button
              type="button"
              className="text-btn"
              style={{ fontSize: 12, color: 'var(--red)' }}
              onClick={() => setShowResetConfirm(true)}
            >
              {msg('Set Semula Semua Data Saya', 'Reset All My Data')}
            </button>
          </div>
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