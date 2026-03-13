import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Download, Edit2, Shield, BadgeCheck, MapPin,
    Calendar, Users, Wallet, Landmark, Banknote, CreditCard,
    BarChart3, CheckCircle2, AlertCircle, Eye, EyeOff, FileText,
    Home, Car, Briefcase, GraduationCap, ArrowUpRight,
    Lock, Unlock, Globe, MonitorSmartphone, ShoppingCart,
    Plane, ToggleLeft, ToggleRight, Hash, Copy, Check
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { FlippableCard, type CardNetwork, type CardType } from '@/components/ui/flippable-card';
import EditCustomer from './EditCustomer';
import LoanDetail, { type LoanProduct } from './LoanDetail';
import CreditCardStatement, { type CreditCardInfo } from './CreditCardStatement';

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Customer {
    id: string; name: string; type: string; segment: string;
    city: string; accounts: number; balance: number; loans: number;
    cards: number; kycStatus: string; risk: string; joinDate: string;
    ltv: number; status: string; manager: string;
}

interface Props { customer: Customer; onBack: () => void; }

// ─── CIF Generator (deterministic from customer ID) ───────────────────────────
function generateCIF(customerId: string): string {
    const seed = customerId.replace(/\D/g, '');
    const num = parseInt(seed) * 7919;
    return `CIF${String(num).padStart(10, '0').slice(0, 10)}`;
}

function generateAccNo(seed: number, idx: number): string {
    const n = (seed * 31 + idx * 997) % 9000000000 + 1000000000;
    return String(Math.abs(n)).slice(0, 11);
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const txnHistory = [
    { month: 'Jul', credit: 124000, debit: 98000 }, { month: 'Aug', credit: 138000, debit: 112000 },
    { month: 'Sep', credit: 142000, debit: 108000 }, { month: 'Oct', credit: 158000, debit: 130000 },
    { month: 'Nov', credit: 146000, debit: 119000 }, { month: 'Dec', credit: 172000, debit: 141000 },
];
const balanceTrend = [
    { month: 'Jul', balance: 0.78 }, { month: 'Aug', balance: 0.82 }, { month: 'Sep', balance: 0.91 },
    { month: 'Oct', balance: 0.88 }, { month: 'Nov', balance: 0.95 }, { month: 'Dec', balance: 1.0 },
];
const recentTransactions = [
    { id: 'T-00291', date: '28 Feb 2025', desc: 'NEFT – Salary Credit', type: 'credit', amount: 142000, channel: 'Net Banking', status: 'success' },
    { id: 'T-00290', date: '27 Feb 2025', desc: 'UPI – Grocery Store', type: 'debit', amount: 2840, channel: 'Mobile App', status: 'success' },
    { id: 'T-00289', date: '26 Feb 2025', desc: 'EMI – Home Loan Repayment', type: 'debit', amount: 28400, channel: 'Auto Debit', status: 'success' },
    { id: 'T-00288', date: '25 Feb 2025', desc: 'IMPS – Transfer to Spouse', type: 'debit', amount: 50000, channel: 'Mobile App', status: 'success' },
    { id: 'T-00287', date: '24 Feb 2025', desc: 'FD Interest Credit', type: 'credit', amount: 8240, channel: 'System', status: 'success' },
    { id: 'T-00286', date: '23 Feb 2025', desc: 'Electricity Bill Payment', type: 'debit', amount: 1840, channel: 'Net Banking', status: 'success' },
    { id: 'T-00285', date: '22 Feb 2025', desc: 'International Transfer – Dubai', type: 'debit', amount: 85000, channel: 'Branch', status: 'pending' },
    { id: 'T-00284', date: '21 Feb 2025', desc: 'ATM Withdrawal', type: 'debit', amount: 10000, channel: 'ATM', status: 'success' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.42, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none transition-shadow hover:shadow-md',
            className
        )}>{children}</div>
    );
}

function Avatar({ name, size = 'lg' }: { name: string; size?: 'lg' | 'xl' }) {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const colors = ['bg-indigo-100 text-indigo-700', 'bg-emerald-100 text-emerald-700', 'bg-amber-100 text-amber-700',
        'bg-purple-100 text-purple-700', 'bg-sky-100 text-sky-700', 'bg-rose-100 text-rose-700'];
    const c = colors[initials.charCodeAt(0) % colors.length];
    return (
        <div className={cn('rounded-2xl flex items-center justify-center font-bold flex-shrink-0',
            size === 'xl' ? 'w-16 h-16 text-xl' : 'w-12 h-12 text-base', c)}>{initials}</div>
    );
}

const kycStyle = (s: string) => ({ verified: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', pending: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', rejected: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' }[s] ?? '');
const riskStyle = (r: string) => ({ low: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', medium: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', high: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' }[r] ?? '');
const statusStyle = (s: string) => ({ active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dormant: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', new: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' }[s] ?? '');
const segmentColor: Record<string, string> = { HNI: '#8b5cf6', Corporate: '#10b981', SME: '#f59e0b', Retail: '#6366f1', NRI: '#3b82f6' };

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2.5 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 capitalize">{p.name}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">₹{Number(p.value).toLocaleString('en-IN')}</span>
                </div>
            ))}
        </div>
    );
};

function CopyableValue({ value, label }: { value: string; label: string }) {
    const [copied, setCopied] = useState(false);
    const copy = () => { navigator.clipboard.writeText(value).catch(() => { }); setCopied(true); setTimeout(() => setCopied(false), 1500); };
    return (
        <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-white">{value}</span>
            <button onClick={copy} title={`Copy ${label}`}
                className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-indigo-500 transition-colors">
                {copied ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
            </button>
        </div>
    );
}

// ─── Card Management Panel ────────────────────────────────────────────────────
function CardManagementPanel({ cardNo }: { cardNo: string }) {
    const [limits, setLimits] = useState({ domestic: true, international: false, ecommerce: true, contactless: true, atm: true, pos: true });
    const [blocked, setBlocked] = useState<'none' | 'temp' | 'perm'>('none');
    const toggleLimit = (k: keyof typeof limits) => setLimits(l => ({ ...l, [k]: !l[k] }));

    const controls = [
        { key: 'domestic', label: 'Domestic Txns', icon: <Home size={13} /> },
        { key: 'international', label: 'International', icon: <Globe size={13} /> },
        { key: 'ecommerce', label: 'E-Commerce', icon: <ShoppingCart size={13} /> },
        { key: 'contactless', label: 'Contactless', icon: <MonitorSmartphone size={13} /> },
        { key: 'atm', label: 'ATM Withdrawals', icon: <Banknote size={13} /> },
        { key: 'pos', label: 'POS / Swipe', icon: <CreditCard size={13} /> },
    ] as const;

    return (
        <div className="mt-6 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 space-y-4">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Card Controls · ••{cardNo.slice(-4)}</p>

            {/* Block buttons */}
            <div className="flex flex-wrap gap-2">
                <button onClick={() => setBlocked(b => b === 'temp' ? 'none' : 'temp')}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
                        blocked === 'temp' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50')}>
                    {blocked === 'temp' ? <Unlock size={12} /> : <Lock size={12} />}
                    {blocked === 'temp' ? 'Unblock' : 'Block Temporarily'}
                </button>
                <button onClick={() => setBlocked(b => b === 'perm' ? 'none' : 'perm')}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
                        blocked === 'perm' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50')}>
                    <Lock size={12} />
                    {blocked === 'perm' ? 'Unblock' : 'Block Permanently'}
                </button>
                {blocked !== 'none' && (
                    <span className={cn('flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full',
                        blocked === 'temp' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600')}>
                        <Lock size={9} /> Card {blocked === 'temp' ? 'Temporarily Blocked' : 'Permanently Blocked'}
                    </span>
                )}
            </div>

            {/* Transaction toggles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {controls.map(c => (
                    <button key={c.key} onClick={() => toggleLimit(c.key)}
                        disabled={blocked !== 'none'}
                        className={cn('flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium transition-all',
                            limits[c.key] && blocked === 'none'
                                ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400'
                                : 'border-slate-200 bg-white text-slate-400 dark:border-neutral-700 dark:bg-neutral-800',
                            blocked !== 'none' && 'opacity-50 cursor-not-allowed'
                        )}>
                        <span className="flex items-center gap-1.5">{c.icon}{c.label}</span>
                        {limits[c.key] && blocked === 'none'
                            ? <ToggleRight size={16} className="text-indigo-500" />
                            : <ToggleLeft size={16} className="text-slate-300" />}
                    </button>
                ))}
            </div>
        </div>
    );
}

// ─── Unique deterministic card number (16 digits) ───────────────────────────
function generateCardNum(seed: number, idx: number): string {
    // Different primes per index ensure uniqueness across cards
    const primes = [9973, 6271, 8221, 7517];
    const p = primes[idx % primes.length];
    const raw = Math.abs((seed * p + idx * 3571 + p * 13) % 10000000000000000);
    return String(raw).padStart(16, '7').replace(/^0+/, '4').slice(0, 16);
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function CustomerDetail({ customer: initialCustomer, onBack }: Props) {
    const [customer, setCustomer] = useState(initialCustomer);
    const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'loans' | 'documents'>('overview');
    const [subView, setSubView] = useState<'main' | 'edit' | 'loan' | 'card'>('main');
    const [selectedLoan, setSelectedLoan] = useState<LoanProduct | null>(null);
    const [selectedCard, setSelectedCard] = useState<CreditCardInfo | null>(null);
    // Per-card eye toggle: key = card index
    const [showSensitiveCards, setShowSensitiveCards] = useState<Record<number, boolean>>({});
    const toggleCardSensitive = (i: number) => setShowSensitiveCards(prev => ({ ...prev, [i]: !prev[i] }));

    const cif = useMemo(() => generateCIF(customer.id), [customer.id]);
    const seed = parseInt(customer.id.replace(/\D/g, ''));

    const accounts = useMemo(() => [
        { type: 'Savings A/c', number: generateAccNo(seed, 1), balance: 128000, ifsc: 'FINB0001042', branch: 'Main Branch' },
        { type: 'Current A/c', number: generateAccNo(seed, 2), balance: 42000, ifsc: 'FINB0001042', branch: 'Main Branch' },
        { type: 'Fixed Deposit', number: generateAccNo(seed, 3), balance: 500000, ifsc: 'FINB0001042', branch: 'Main Branch' },
    ].slice(0, customer.accounts || 1), [seed, customer.accounts]);

    const loanProducts: LoanProduct[] = [
        { type: 'Home Loan', outstanding: 2840000, emi: 28400, tenure: '18 yrs rem', rate: '8.4%', icon: <Home size={14} />, color: '#6366f1', loanNumber: `HL-${seed}-001`, sanctionedAmount: 4000000, disbursedDate: 'Jan 2019', nextDueDate: '05 Mar 2025', totalPaid: 1160000, overdueDays: 0 },
        { type: 'Car Loan', outstanding: 480000, emi: 12800, tenure: '2 yrs rem', rate: '9.2%', icon: <Car size={14} />, color: '#10b981', loanNumber: `CL-${seed}-001`, sanctionedAmount: 900000, disbursedDate: 'Mar 2022', nextDueDate: '05 Mar 2025', totalPaid: 420000, overdueDays: 0 },
        { type: 'Personal Loan', outstanding: 120000, emi: 6400, tenure: '8 mo rem', rate: '12.5%', icon: <Briefcase size={14} />, color: '#f59e0b', loanNumber: `PL-${seed}-001`, sanctionedAmount: 250000, disbursedDate: 'Jun 2023', nextDueDate: '05 Mar 2025', totalPaid: 130000, overdueDays: 3 },
    ].slice(0, customer.loans || 1);

    const cardData: Array<{ network: CardNetwork; cardType: CardType; number: string; expiry: string; cvv: string }> = [
        { network: 'RUPAY', cardType: 'debit', number: `${seed}4821`, expiry: '11/27', cvv: '421' },
        { network: 'VISA', cardType: 'credit', number: `${seed}3312`, expiry: '08/28', cvv: '785' },
        { network: 'MASTERCARD', cardType: 'credit', number: `${seed}9901`, expiry: '04/29', cvv: '234' },
    ].slice(0, customer.cards || 1);

    // Must be defined before creditCardAccounts useMemo
    const formatNum = (n: string) => n.replace(/(\d{4})(?=\d)/g, '$1 ');

    // Credit card accounts (one per credit card)
    const creditCardAccounts = useMemo<CreditCardInfo[]>(() => [
        { cardNumber: formatNum(String(Math.abs(seed * 2)).padStart(16, '0').slice(0, 16)), cardHolder: customer.name.toUpperCase(), expiry: '08/28', cvv: '785', network: 'VISA', creditLimit: 300000, usedAmount: 187450, dueDate: '10 Mar 2025', minDue: 5624, totalDue: 73848, lastPayment: 40000, lastPaymentDate: 'Paid 22 Feb 2025', accountNumber: `CC${generateAccNo(seed, 10)}`, statementDate: '1st' },
        { cardNumber: formatNum(String(Math.abs(seed * 3)).padStart(16, '0').slice(0, 16)), cardHolder: customer.name.toUpperCase(), expiry: '04/29', cvv: '234', network: 'MASTERCARD', creditLimit: 500000, usedAmount: 124800, dueDate: '15 Mar 2025', minDue: 3744, totalDue: 31200, lastPayment: 60000, lastPaymentDate: 'Paid 18 Feb 2025', accountNumber: `CC${generateAccNo(seed, 11)}`, statementDate: '5th' },
    ].slice(0, cardData.filter(c => c.cardType === 'credit').length), [seed, customer.name, cardData]);

    const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
    const totalOutstanding = loanProducts.reduce((s, l) => s + l.outstanding, 0);
    const totalEMI = loanProducts.reduce((s, l) => s + l.emi, 0);
    const formatAmount = (v: number) =>
        v >= 10_000_000 ? `₹${(v / 10_000_000).toFixed(2)}Cr` :
            v >= 100_000 ? `₹${(v / 100_000).toFixed(2)}L` :
                `₹${v.toLocaleString('en-IN')}`;

    const tabs = [
        { key: 'overview', label: 'Overview' },
        { key: 'transactions', label: 'Transactions' },
        { key: 'loans', label: 'Loans & Cards' },
        { key: 'documents', label: 'Documents' },
    ] as const;

    // ── Sub-views ──────────────────────────────────────────────────────────────
    if (subView === 'edit') {
        return <EditCustomer customer={customer} onBack={() => setSubView('main')} onSave={c => { setCustomer(c); setSubView('main'); }} />;
    }
    if (subView === 'loan' && selectedLoan) {
        return <LoanDetail loan={selectedLoan} onBack={() => { setSubView('main'); setActiveTab('loans'); }} />;
    }
    if (subView === 'card' && selectedCard) {
        return <CreditCardStatement card={selectedCard} onBack={() => { setSubView('main'); setActiveTab('loans'); }} />;
    }

    // ── Main view ──────────────────────────────────────────────────────────────
    return (
        <div
            className="space-y-6 pb-10"
        >
            {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}
                        className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group">
                        <div className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm group-hover:border-indigo-300 dark:group-hover:border-indigo-700 transition-colors">
                            <ArrowLeft size={15} />
                        </div>
                        <span>All Customers</span>
                    </button>
                    <span className="text-slate-300 dark:text-neutral-700">/</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">{customer.name}</span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={14} /> Export Profile
                    </button>
                    <button onClick={() => setSubView('edit')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Edit2 size={14} /> Edit Customer
                    </button>
                </div>
            </div>

            {/* ── Hero Profile Card ─────────────────────────────────────────────── */}
            <Card delay={0.05}>
                <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                        <Avatar name={customer.name} size="xl" />
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{customer.name}</h1>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize', statusStyle(customer.status))}>{customer.status}</span>
                                    <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize', kycStyle(customer.kycStatus))}>KYC {customer.kycStatus}</span>
                                    <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize', riskStyle(customer.risk))}>{customer.risk} risk</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                                <span className="flex items-center gap-1.5"><MapPin size={13} />{customer.city}</span>
                                <span className="flex items-center gap-1.5"><Calendar size={13} />Since {customer.joinDate}</span>
                                <span className="flex items-center gap-1.5"><Users size={13} />RM: {customer.manager}</span>
                                <span className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: segmentColor[customer.segment] }} />
                                    {customer.segment}
                                </span>
                            </div>

                            {/* CIF + Customer ID */}
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/40">
                                    <Hash size={12} className="text-indigo-500" />
                                    <div>
                                        <p className="text-[9px] font-semibold text-indigo-400 uppercase tracking-wider">CIF Number</p>
                                        <CopyableValue value={cif} label="CIF" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-800">
                                    <FileText size={12} className="text-slate-400" />
                                    <div>
                                        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Customer ID</p>
                                        <CopyableValue value={customer.id} label="Customer ID" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* LTV */}
                        <div className="sm:text-right flex-shrink-0">
                            <p className="text-xs text-slate-400 dark:text-slate-500">Lifetime Value</p>
                            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">₹{customer.ltv.toLocaleString('en-IN')}</p>
                            <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center sm:justify-end gap-0.5 mt-1"><ArrowUpRight size={12} />+30% vs last year</p>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {[
                            { l: 'Total Balance', v: formatAmount(customer.balance), icon: <Wallet size={14} />, color: 'text-indigo-600' },
                            { l: 'Accounts', v: `${customer.accounts}`, icon: <Landmark size={14} />, color: 'text-sky-600' },
                            { l: 'Active Loans', v: `${customer.loans}`, icon: <Banknote size={14} />, color: 'text-amber-600' },
                            { l: 'Cards Issued', v: `${customer.cards}`, icon: <CreditCard size={14} />, color: 'text-emerald-600' },
                            { l: 'Loan Outstanding', v: formatAmount(totalOutstanding), icon: <BarChart3 size={14} />, color: 'text-rose-600' },
                            { l: 'Monthly EMI', v: formatAmount(totalEMI), icon: <Calendar size={14} />, color: 'text-purple-600' },
                        ].map(s => (
                            <div key={s.l} className="text-center">
                                <span className={cn('flex justify-center mb-1.5', s.color)}>{s.icon}</span>
                                <p className="text-base font-bold text-slate-900 dark:text-white">{s.v}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* ── Tabs ──────────────────────────────────────────────────────────── */}
            <div {...fadeUp(0.1)} className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 rounded-xl p-1 w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setActiveTab(t.key)}
                        className={cn('px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap',
                            activeTab === t.key
                                ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                        )}>{t.label}</button>
                ))}
            </div>

            {/* ══════════════════════════════════════════════════════════════════
          TAB: OVERVIEW
      ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {/* Credit vs Debit */}
                        <Card delay={0.15}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">6-Month Transaction Volume</h3>
                                <p className="text-xs text-slate-400 mt-0.5">Credit vs debit (₹)</p>
                            </div>
                            <div className="px-3 pb-5 h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={txnHistory} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive={false} dataKey="credit" name="Credit" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={16} opacity={0.85} />
                                        <Bar isAnimationActive={false} dataKey="debit" name="Debit" fill="#f87171" radius={[4, 4, 0, 0]} barSize={16} opacity={0.75} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                        {/* Balance Trend */}
                        <Card delay={0.2}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Balance Trend</h3>
                                <p className="text-xs text-slate-400 mt-0.5">Relative growth (indexed)</p>
                            </div>
                            <div className="px-3 pb-5 h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={balanceTrend} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                        <defs><linearGradient id="bG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0.5, 1.1]} tickFormatter={v => `${(v * 100).toFixed(0)}%`} />
                                        <Tooltip formatter={(v: number) => [`${(v * 100).toFixed(0)}%`, 'Balance Index']} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                                        <Area isAnimationActive={false} type="monotone" dataKey="balance" name="Balance" stroke="#6366f1" strokeWidth={2.5} fill="url(#bG2)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Accounts with numbers — prominently shown with CIF */}
                        <Card delay={0.25}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Account Summary</h3>
                                {/* CIF badge prominently at top */}
                                <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/40">
                                    <Hash size={12} className="text-indigo-500 flex-shrink-0" />
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">CIF:</span>
                                        <CopyableValue value={cif} label="CIF" />
                                    </div>
                                    <span className="ml-auto text-[9px] text-indigo-400 bg-indigo-100 dark:bg-indigo-900/40 px-1.5 py-0.5 rounded-md">{accounts.length} accounts linked</span>
                                </div>
                            </div>
                            <div className="px-5 pb-5 space-y-2.5">
                                {accounts.map((acc, i) => (
                                    <div key={acc.number}
                                        className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{acc.type}</span>
                                            <span className="text-[9px] text-indigo-400 font-mono bg-indigo-50 dark:bg-indigo-900/20 px-1.5 py-0.5 rounded">#{cif}</span>
                                        </div>
                                        {/* Account number — large & prominent with copy */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <Landmark size={11} className="text-slate-400" />
                                                <CopyableValue value={acc.number} label="Account No." />
                                            </div>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">{formatAmount(acc.balance)}</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">{acc.branch} · IFSC: {acc.ifsc}</p>
                                    </div>
                                ))}
                                <div className="pt-2 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Total Balance</span>
                                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{formatAmount(totalBalance)}</span>
                                </div>
                            </div>
                        </Card>

                        {/* Risk & Compliance */}
                        <Card delay={0.28}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Risk & Compliance</h3>
                                <p className="text-xs text-slate-400 mt-0.5">KYC, AML & credit</p>
                            </div>
                            <div className="px-5 pb-5 space-y-3">
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                                    <div className="flex items-center gap-2"><Shield size={15} className="text-slate-400" /><div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">KYC Status</p><p className="text-[10px] text-slate-400">Last verified: Jan 2025</p></div></div>
                                    <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize', kycStyle(customer.kycStatus))}>{customer.kycStatus}</span>
                                </div>
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Risk Score</p>
                                        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', riskStyle(customer.risk))}>{customer.risk}</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className={cn('h-full rounded-full', customer.risk === 'low' ? 'bg-sky-500' : customer.risk === 'medium' ? 'bg-amber-500' : 'bg-red-500')} />
                                    </div>
                                </div>
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                                    <div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">CIBIL Score</p><p className="text-[10px] text-slate-400">Updated Feb 2025</p></div>
                                    <div className="text-right"><p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{customer.risk === 'low' ? '784' : customer.risk === 'medium' ? '692' : '621'}</p><p className="text-[10px] text-slate-400">{customer.risk === 'low' ? 'Excellent' : customer.risk === 'medium' ? 'Good' : 'Fair'}</p></div>
                                </div>
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 flex items-center gap-2">
                                    <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0" />
                                    <div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">AML Screening</p><p className="text-[10px] text-slate-400">No matches · cleared</p></div>
                                </div>
                            </div>
                        </Card>

                        {/* Personal Info */}
                        <Card delay={0.31}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Profile Details</h3>
                            </div>
                            <div className="px-5 pb-5 space-y-3">
                                {[
                                    { icon: <Hash size={13} />, label: 'CIF Number', value: cif, mono: true },
                                    { icon: <MapPin size={13} />, label: 'City', value: customer.city },
                                    { icon: <Calendar size={13} />, label: 'Member Since', value: customer.joinDate },
                                    { icon: <Briefcase size={13} />, label: 'Occupation', value: customer.type === 'Corporate' ? 'Business Owner' : 'Salaried' },
                                    { icon: <Users size={13} />, label: 'RM', value: customer.manager },
                                ].map(r => (
                                    <div key={r.label} className="flex items-start gap-3">
                                        <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 text-slate-400">{r.icon}</div>
                                        <div><p className="text-[10px] text-slate-400">{r.label}</p><p className={cn('text-xs font-semibold text-slate-700 dark:text-slate-300', r.mono && 'font-mono')}>{r.value}</p></div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
          TAB: TRANSACTIONS
      ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'transactions' && (
                <Card delay={0.1}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-4">
                        <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Transaction History</h3><p className="text-xs text-slate-400 mt-0.5">All recent activity</p></div>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"><Download size={13} /> Export</button>
                    </div>
                    <div className="overflow-x-auto px-5 pb-5">
                        <table className="w-full text-left min-w-[560px]">
                            <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Txn ID', 'Date', 'Description', 'Channel', 'Amount', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                            <tbody>
                                {recentTransactions.map((t, i) => (
                                    <tr key={t.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="py-3 pr-4"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{t.id}</span></td>
                                        <td className="py-3 pr-4 text-[10px] text-slate-400 whitespace-nowrap">{t.date}</td>
                                        <td className="py-3 pr-4 text-xs text-slate-700 dark:text-slate-300 max-w-[180px] truncate">{t.desc}</td>
                                        <td className="py-3 pr-4 text-[10px] text-slate-400">{t.channel}</td>
                                        <td className="py-3 pr-4"><span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400')}>{t.type === 'credit' ? '+' : '−'}₹{t.amount.toLocaleString('en-IN')}</span></td>
                                        <td className="py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', t.status === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>{t.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* ══════════════════════════════════════════════════════════════════
          TAB: LOANS & CARDS
      ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'loans' && (
                <div className="space-y-8">

                    {/* ── Loans ─────────────────────────────────────────────────────── */}
                    <div>
                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">Active Loans — click to manage</p>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                            {loanProducts.map((loan, i) => (
                                <div key={loan.type}
                                    onClick={() => { setSelectedLoan(loan); setSubView('loan'); }}
                                    className="p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 cursor-pointer transition-all group hover:-translate-y-0.5"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: loan.color + '20' }}>
                                                <span style={{ color: loan.color }}>{loan.icon}</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800 dark:text-white">{loan.type}</p>
                                                <p className="text-[10px] text-slate-400">{loan.rate} · {loan.loanNumber}</p>
                                            </div>
                                        </div>
                                        {loan.overdueDays > 0
                                            ? <span className="text-[10px] font-semibold bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 px-2 py-0.5 rounded-full flex items-center gap-1"><AlertCircle size={9} />{loan.overdueDays}d overdue</span>
                                            : <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full">Active</span>}
                                    </div>
                                    <div className="space-y-3 text-xs">
                                        <div className="flex justify-between"><span className="text-slate-400">Outstanding</span><span className="font-bold text-slate-800 dark:text-white">{formatAmount(loan.outstanding)}</span></div>
                                        <div className="flex justify-between"><span className="text-slate-400">Monthly EMI</span><span className="font-bold text-slate-800 dark:text-white">{formatAmount(loan.emi)}</span></div>
                                        <div className="flex justify-between"><span className="text-slate-400">Tenure Remaining</span><span className="font-semibold text-slate-600 dark:text-slate-400">{loan.tenure}</span></div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ backgroundColor: loan.color }} />
                                        </div>
                                        <p className="text-[10px] text-slate-400">{Math.round((loan.totalPaid / loan.sanctionedAmount) * 100)}% repaid · click to manage</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Cards ─────────────────────────────────────────────────────── */}
                    <div>
                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">Issued Cards — hover to flip · manage below</p>
                        <div className="space-y-10">
                            {cardData.map((card, i) => {
                                const rawNum = generateCardNum(seed, i);
                                const ccNum = formatNum(rawNum);
                                const revealed = !!showSensitiveCards[i];
                                const maskedNum = '•••• •••• •••• ' + rawNum.slice(-4);
                                const maskedExp = '••/••';
                                const maskedCvv = '•••';
                                const ccAccIdx = i - cardData.filter((c, ci) => c.cardType === 'debit' && ci < i).length;
                                const ccInfo = card.cardType === 'credit' ? creditCardAccounts[ccAccIdx] : null;
                                return (
                                    <div key={card.number}
                                        className="flex flex-col lg:flex-row gap-8 items-start"
                                    >
                                        {/* Card visual */}
                                        <div className="flex flex-col items-center gap-2 flex-shrink-0">
                                            <FlippableCard
                                                cardholderName={customer.name.toUpperCase().split(' ').map(n => n[0]).join(' ') + ' ' + customer.name.split(' ').slice(-1)[0].toUpperCase()}
                                                cardNumber={revealed ? ccNum : maskedNum}
                                                expiryDate={revealed ? card.expiry : maskedExp}
                                                cvv={revealed ? card.cvv : maskedCvv}
                                                network={card.network}
                                                cardType={card.cardType}
                                            />

                                            {/* Eye toggle */}
                                            <button
                                                type="button"
                                                onClick={() => toggleCardSensitive(i)}
                                                className={cn(
                                                    'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition-all',
                                                    revealed
                                                        ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                                                        : 'bg-slate-50 dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-700'
                                                )}
                                            >
                                                {revealed
                                                    ? <><EyeOff size={11} /> Hide Details</>
                                                    : <><Eye size={11} /> Reveal Details</>
                                                }
                                            </button>
                                            <div className="flex items-center gap-2 mt-2 flex-wrap justify-center">
                                                <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide',
                                                    card.cardType === 'credit' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400')}>
                                                    {card.cardType} Card
                                                </span>
                                                <span className="text-[10px] font-semibold text-slate-400">{card.network}</span>
                                            </div>
                                            {/* Account number below card */}
                                            {ccInfo && (
                                                <div className="mt-1 text-center">
                                                    <p className="text-[9px] text-slate-400 uppercase tracking-wider">Card A/c No.</p>
                                                    <div className="flex items-center justify-center gap-1 mt-0.5">
                                                        <CopyableValue value={ccInfo.accountNumber} label="Card Account No." />
                                                    </div>
                                                </div>
                                            )}
                                            {/* View Statement button — only for credit cards */}
                                            {card.cardType === 'credit' && ccInfo && (
                                                <button
                                                    onClick={() => { setSelectedCard(ccInfo); setSubView('card'); }}
                                                    className="mt-2 flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none"
                                                >
                                                    <FileText size={12} /> View Statement
                                                </button>
                                            )}
                                        </div>

                                        {/* Card Management */}
                                        <div className="flex-1 w-full">
                                            <CardManagementPanel cardNo={ccNum} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
          TAB: DOCUMENTS
      ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'documents' && (
                <Card delay={0.1}>
                    <div className="px-5 pt-5 pb-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Customer Documents</h3>
                        <p className="text-xs text-slate-400 mt-0.5">KYC documents on file</p>
                    </div>
                    <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { name: 'Aadhaar Card', status: 'verified', date: '12 Jan 2024', icon: <Shield size={16} /> },
                            { name: 'PAN Card', status: 'verified', date: '12 Jan 2024', icon: <CreditCard size={16} /> },
                            { name: 'Address Proof', status: 'verified', date: '15 Jan 2024', icon: <Home size={16} /> },
                            { name: 'Income Proof (ITR)', status: customer.kycStatus === 'pending' ? 'pending' : 'verified', date: '20 Jan 2024', icon: <FileText size={16} /> },
                            { name: 'Bank Statement', status: 'verified', date: '20 Jan 2024', icon: <Landmark size={16} /> },
                            { name: 'Photo (Passport)', status: customer.kycStatus === 'rejected' ? 'rejected' : 'verified', date: '12 Jan 2024', icon: <Eye size={16} /> },
                        ].map((doc, i) => (
                            <div key={doc.name}
                                className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors cursor-pointer group">
                                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                                    doc.status === 'verified' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' :
                                        doc.status === 'pending' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600' :
                                            'bg-red-50 dark:bg-red-900/20 text-red-600')}>{doc.icon}</div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{doc.name}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">{doc.date}</p>
                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize mt-1.5 inline-block', kycStyle(doc.status))}>{doc.status}</span>
                                </div>
                                <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 transition-all"><Download size={13} /></button>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
}
