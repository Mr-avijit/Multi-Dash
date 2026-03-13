import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, Download, Filter, ChevronDown, ChevronUp,
    ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown,
    RefreshCw, ArrowUp, ArrowDown, Eye, CheckCircle2,
    AlertCircle, Clock, Zap, CreditCard, Smartphone,
    Globe, Banknote, Building2, BarChart3, Activity,
    Calendar, ChevronRight, ChevronLeft, X, Users,
    Send, Landmark, ArrowDownToLine, ArrowUpFromLine,
    History, Timer, XCircle, Shield, Gavel
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────
type TxnStatus = 'Completed' | 'Pending' | 'Failed' | 'Reversed';
type TxnChannel = 'UPI' | 'NEFT' | 'RTGS' | 'IMPS' | 'ATM' | 'POS' | 'NetBanking' | 'Cheque';
type TxnType = 'Credit' | 'Debit' | 'Transfer' | 'Reversal';
type TxnOrigin = 'Customer' | 'Bank Internal';

interface Txn {
    id: string; date: string; time: string; desc: string; ref: string;
    fromAcc: string; toAcc: string; amount: number; type: TxnType;
    channel: TxnChannel; status: TxnStatus; category: string;
    fromName: string; toName: string; bank: string; fee: number; origin: TxnOrigin;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TXNS: Txn[] = [
    { id: 'TXN-2026-10441', origin: 'Customer', date: '2026-03-02', time: '10:42:18', desc: 'UPI Transfer — Swiggy Order', ref: 'UPI2603021001', fromAcc: 'SB1023847', toAcc: 'SWGY009123', amount: 485, type: 'Debit', channel: 'UPI', status: 'Completed', category: 'Food', fromName: 'Priya Mehta', toName: 'Swiggy Technologies', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10442', origin: 'Customer', date: '2026-03-02', time: '09:18:33', desc: 'NEFT Salary Credit — Infosys', ref: 'NEFT2603020912', fromAcc: 'INF001002', toAcc: 'SB1023847', amount: 85000, type: 'Credit', channel: 'NEFT', status: 'Completed', category: 'Salary', fromName: 'Infosys Technologies Ltd', toName: 'Priya Mehta', bank: 'SBI', fee: 0 },
    { id: 'TXN-2026-10443', origin: 'Customer', date: '2026-03-02', time: '08:55:10', desc: 'RTGS — Property Purchase Down Payment', ref: 'RTGS2603020855', fromAcc: 'CR4892310', toAcc: 'HDFC100293', amount: 2500000, type: 'Transfer', channel: 'RTGS', status: 'Completed', category: 'Real Estate', fromName: 'Rajan Industries', toName: 'HDFC Home Finance', bank: 'AXIS', fee: 25 },
    { id: 'TXN-2026-10444', origin: 'Customer', date: '2026-03-02', time: '08:30:00', desc: 'ATM Cash Withdrawal — Bandra West', ref: 'ATM2603020830', fromAcc: 'SB6310928', toAcc: 'ATM-BR-001', amount: 5000, type: 'Debit', channel: 'ATM', status: 'Completed', category: 'Cash', fromName: 'Neha Sharma', toName: 'ATM Branch', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10445', origin: 'Customer', date: '2026-03-02', time: '07:59:42', desc: 'POS Purchase — DMart Superstore', ref: 'POS2603020759', fromAcc: 'SB2934810', toAcc: 'DMART00100', amount: 3420, type: 'Debit', channel: 'POS', status: 'Completed', category: 'Grocery', fromName: 'Deepak Kulkarni', toName: 'DMart Retail Ltd', bank: 'ICICI', fee: 0 },
    { id: 'TXN-2026-10446', origin: 'Customer', date: '2026-03-01', time: '23:14:09', desc: 'IMPS — Emergency Medical Transfer', ref: 'IMPS2603012314', fromAcc: 'NR1029384', toAcc: 'JT8472910', amount: 45000, type: 'Transfer', channel: 'IMPS', status: 'Completed', category: 'Medical', fromName: 'Sunita Rao', toName: 'Ramesh Kumar', bank: 'YES', fee: 5 },
    { id: 'TXN-2026-10447', origin: 'Customer', date: '2026-03-01', time: '21:33:55', desc: 'NetBanking — Mutual Fund SIP', ref: 'NB26030121001', fromAcc: 'SC1029384', toAcc: 'HDFCMF001', amount: 10000, type: 'Debit', channel: 'NetBanking', status: 'Pending', category: 'Investment', fromName: 'Mohan Patel', toName: 'HDFC Mutual Fund', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10448', origin: 'Customer', date: '2026-03-01', time: '19:02:17', desc: 'UPI — Electricity Bill MSEDCL', ref: 'UPI2603011902', fromAcc: 'SB3847291', toAcc: 'MSED009002', amount: 1840, type: 'Debit', channel: 'UPI', status: 'Failed', category: 'Utilities', fromName: 'Kamla Devi', toName: 'MSEDCL', bank: 'SBI', fee: 0 },
    { id: 'TXN-2026-10449', origin: 'Customer', date: '2026-03-01', time: '18:21:44', desc: 'RTGS — Trade Payment to Supplier', ref: 'RTGS2603011821', fromAcc: 'CR5920183', toAcc: 'SUPP019283', amount: 1800000, type: 'Transfer', channel: 'RTGS', status: 'Completed', category: 'Trade', fromName: 'Global Traders Ltd', toName: 'Prime Suppliers Ltd', bank: 'AXIS', fee: 25 },
    { id: 'TXN-2026-10450', origin: 'Bank Internal', date: '2026-03-01', time: '15:44:30', desc: 'NEFT — FD Interest Credit', ref: 'NEFT2603011544', fromAcc: 'BNK000001', toAcc: 'SA9201847', amount: 1875, type: 'Credit', channel: 'NEFT', status: 'Completed', category: 'Interest', fromName: 'Bank Internal', toName: 'TechStar Solutions', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10451', origin: 'Customer', date: '2026-03-01', time: '13:10:08', desc: 'Cheque Deposit — Rent Receipt', ref: 'CHQ2603011310', fromAcc: 'CHQ-BR-009', toAcc: 'SB1023847', amount: 22000, type: 'Credit', channel: 'Cheque', status: 'Pending', category: 'Rent', fromName: 'Mr. Landlord', toName: 'Priya Mehta', bank: 'PNB', fee: 0 },
    { id: 'TXN-2026-10452', origin: 'Bank Internal', date: '2026-03-01', time: '12:58:19', desc: 'UPI Reversal — Duplicate Charge', ref: 'REV2603011258', fromAcc: 'SWGY009123', toAcc: 'SB1023847', amount: 485, type: 'Reversal', channel: 'UPI', status: 'Reversed', category: 'Food', fromName: 'Swiggy Technologies', toName: 'Priya Mehta', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10453', origin: 'Customer', date: '2026-03-01', time: '11:30:00', desc: 'IMPS — Stock Purchase NSDL', ref: 'IMPS2603011130', fromAcc: 'JT8472910', toAcc: 'NSDL019283', amount: 75000, type: 'Debit', channel: 'IMPS', status: 'Completed', category: 'Investment', fromName: 'Ramesh & Sunita Kumar', toName: 'NSDL Depository', bank: 'KOTAK', fee: 5 },
    { id: 'TXN-2026-10454', origin: 'Bank Internal', date: '2026-03-01', time: '09:45:22', desc: 'ATM — Cash Deposit', ref: 'ATM2603010945', fromAcc: 'RD2847109', toAcc: 'RD2847109', amount: 50000, type: 'Credit', channel: 'ATM', status: 'Completed', category: 'Cash', fromName: 'Arvind Shah', toName: 'Arvind Shah', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10455', origin: 'Customer', date: '2026-02-28', time: '22:10:33', desc: 'POS — BookMyShow Entertainment', ref: 'POS2602282210', fromAcc: 'SB1023847', toAcc: 'BMS009183', amount: 850, type: 'Debit', channel: 'POS', status: 'Completed', category: 'Entertainment', fromName: 'Priya Mehta', toName: 'BookMyShow', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10456', origin: 'Customer', date: '2026-02-28', time: '20:00:01', desc: 'NEFT — GST Payment to Government', ref: 'NEFT2602282000', fromAcc: 'CR4892310', toAcc: 'GOVT000001', amount: 280000, type: 'Debit', channel: 'NEFT', status: 'Failed', category: 'Tax', fromName: 'Rajan Industries', toName: 'Government of India — GST', bank: 'SBI', fee: 0 },
    { id: 'TXN-2026-10457', origin: 'Customer', date: '2026-02-28', time: '17:33:44', desc: 'UPI — Amazon Pay Shopping', ref: 'UPI2602281733', fromAcc: 'SB2934810', toAcc: 'AMZN001002', amount: 2999, type: 'Debit', channel: 'UPI', status: 'Completed', category: 'Shopping', fromName: 'Deepak Kulkarni', toName: 'Amazon India', bank: 'HDFC', fee: 0 },
    { id: 'TXN-2026-10458', origin: 'Customer', date: '2026-02-28', time: '11:11:11', desc: 'Cheque — Insurance Premium SBI Life', ref: 'CHQ2602281111', fromAcc: 'SC1029384', toAcc: 'SBIL000192', amount: 12500, type: 'Debit', channel: 'Cheque', status: 'Completed', category: 'Insurance', fromName: 'Mohan Patel', toName: 'SBI Life Insurance', bank: 'SBI', fee: 0 },
    { id: 'TXN-2026-10459', origin: 'Customer', date: '2026-02-27', time: '16:05:30', desc: 'RTGS — Wholesale Goods Payment', ref: 'RTGS2602271605', fromAcc: 'CR5920183', toAcc: 'WHOLE10293', amount: 3200000, type: 'Transfer', channel: 'RTGS', status: 'Completed', category: 'Trade', fromName: 'Global Traders Ltd', toName: 'Wholesale Distributors Co.', bank: 'AXIS', fee: 25 },
    { id: 'TXN-2026-10460', origin: 'Customer', date: '2026-02-27', time: '08:00:00', desc: 'NACH — SBI Life Auto Debit', ref: 'NACH260227SBI', fromAcc: 'SB6310928', toAcc: 'SBIL000192', amount: 5500, type: 'Debit', channel: 'NetBanking', status: 'Pending', category: 'Insurance', fromName: 'Neha Sharma', toName: 'SBI Life Insurance', bank: 'SBI', fee: 0 },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const volumeTrend = [
    { day: '24 Feb', volume: 28, amount: 4.1 }, { day: '25 Feb', volume: 34, amount: 6.8 },
    { day: '26 Feb', volume: 22, amount: 3.2 }, { day: '27 Feb', volume: 41, amount: 9.4 },
    { day: '28 Feb', volume: 38, amount: 7.8 }, { day: '01 Mar', volume: 52, amount: 12.1 },
    { day: '02 Mar', volume: 29, amount: 5.6 },
];

const channelDist = [
    { name: 'UPI', value: 38, color: '#6366f1' },
    { name: 'NEFT', value: 22, color: '#10b981' },
    { name: 'RTGS', value: 8, color: '#f59e0b' },
    { name: 'IMPS', value: 14, color: '#14b8a6' },
    { name: 'ATM', value: 7, color: '#94a3b8' },
    { name: 'POS', value: 6, color: '#f97316' },
    { name: 'NetBanking', value: 4, color: '#8b5cf6' },
    { name: 'Cheque', value: 1, color: '#64748b' },
];

const hourlyDist = [
    { h: '00', c: 3 }, { h: '02', c: 1 }, { h: '04', c: 0 }, { h: '06', c: 4 },
    { h: '08', c: 18 }, { h: '09', c: 24 }, { h: '10', c: 31 }, { h: '11', c: 28 },
    { h: '12', c: 22 }, { h: '13', c: 19 }, { h: '14', c: 16 }, { h: '15', c: 20 },
    { h: '16', c: 17 }, { h: '17', c: 14 }, { h: '18', c: 12 }, { h: '19', c: 9 },
    { h: '20', c: 7 }, { h: '21', c: 5 }, { h: '22', c: 4 }, { h: '23', c: 2 },
];

const categoryAmounts = [
    { cat: 'Trade', amt: 500, color: '#f59e0b' },
    { cat: 'Salary', amt: 85, color: '#10b981' },
    { cat: 'Investment', amt: 85, color: '#6366f1' },
    { cat: 'Tax', amt: 280, color: '#ef4444' },
    { cat: 'Real Estate', amt: 250, color: '#14b8a6' },
    { cat: 'Medical', amt: 45, color: '#22c55e' },
    { cat: 'Other', amt: 42, color: '#94a3b8' },
];

// ─── Config ───────────────────────────────────────────────────────────────────
const STATUS_CFG: Record<TxnStatus, { badge: string; dot: string }> = {
    Completed: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' },
    Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' },
    Reversed: { badge: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
};

const CHANNEL_ICON: Record<TxnChannel, React.ReactNode> = {
    UPI: <Smartphone size={11} />,
    NEFT: <Building2 size={11} />,
    RTGS: <Building2 size={11} />,
    IMPS: <Zap size={11} />,
    ATM: <CreditCard size={11} />,
    POS: <CreditCard size={11} />,
    NetBanking: <Globe size={11} />,
    Cheque: <Banknote size={11} />,
};

const CHANNEL_COLOR: Record<TxnChannel, string> = {
    UPI: '#6366f1', NEFT: '#10b981', RTGS: '#f59e0b', IMPS: '#14b8a6',
    ATM: '#94a3b8', POS: '#f97316', NetBanking: '#8b5cf6', Cheque: '#64748b',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fmtK = (n: number) => n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n}`;

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.dataKey} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                    <span className="text-slate-500 capitalize">{p.name ?? p.dataKey}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{typeof p.value === 'number' && p.dataKey === 'amount' ? `₹${p.value}L` : p.value}</span>
                </div>
            ))}
        </div>
    );
};

function SortTh({ col, sort, setSort, children }: any) {
    const active = sort.col === col;
    return (
        <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap"
            onClick={() => setSort((s: any) => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}>
            <div className="flex items-center gap-1">
                {children}
                <span className={cn('transition-colors', active ? 'text-indigo-500' : 'text-slate-300')}>
                    {active && sort.dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                </span>
            </div>
        </th>
    );
}

// ─── Expanded Row Detail ──────────────────────────────────────────────────────
function TxnDetail({ t, onClose }: { t: Txn; onClose: () => void }) {
    const st = STATUS_CFG[t.status];
    return (
        <div
            className="overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-indigo-50/40 to-slate-50/40 dark:from-indigo-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    {[
                        { label: 'Transaction ID', value: t.id, mono: true },
                        { label: 'Reference No.', value: t.ref, mono: true },
                        { label: 'Date & Time', value: `${t.date}  ${t.time}` },
                        { label: 'Bank', value: t.bank },
                        { label: 'From Account', value: t.fromAcc, mono: true },
                        { label: 'From Name', value: t.fromName },
                        { label: 'To Account', value: t.toAcc, mono: true },
                        { label: 'To Name', value: t.toName },
                        { label: 'Amount', value: fmt(t.amount), bold: true },
                        { label: 'Transaction Fee', value: t.fee ? `₹${t.fee}` : 'Free' },
                        { label: 'Category', value: t.category },
                        { label: 'Status', value: t.status },
                    ].map(f => (
                        <div key={f.label}>
                            <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p>
                            <p className={cn('text-slate-800 dark:text-slate-200 truncate', f.mono ? 'font-mono text-[10px]' : 'font-semibold', f.bold && 'text-sm font-black text-indigo-600 dark:text-indigo-400')}>{f.value}</p>
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                        <Eye size={10} /> View Receipt
                    </button>
                    {t.status === 'Failed' && (
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors">
                            <RefreshCw size={10} /> Retry
                        </button>
                    )}
                    {t.status === 'Completed' && (
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors">
                            <X size={10} /> Raise Dispute
                        </button>
                    )}
                    <button onClick={onClose} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors">
                        <ChevronUp size={10} /> Collapse
                    </button>
                </div>
            </div>
        </div>
    );
}

const PAGE_SIZE = 10;

// ─── Section Nav Config ─────────────────────────────────────────────────────
const SECTIONS = [
    { label: 'Fund Transfers', icon: <Send size={18} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', border: 'border-indigo-100 dark:border-indigo-900/30', desc: 'NEFT · RTGS · IMPS · Bulk' },
    { label: 'Deposits', icon: <ArrowDownToLine size={18} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', border: 'border-emerald-100 dark:border-emerald-900/30', desc: 'Cash · Cheque · NEFT · UPI' },
    { label: 'Withdrawals', icon: <ArrowUpFromLine size={18} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', border: 'border-rose-100 dark:border-rose-900/30', desc: 'ATM · UPI · Counter' },
    { label: 'Payment History', icon: <History size={18} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', border: 'border-violet-100 dark:border-violet-900/30', desc: 'UPI · Net Banking · Auto' },
    { label: 'Pending Transactions', icon: <Timer size={18} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', border: 'border-amber-100 dark:border-amber-900/30', desc: 'Queued · On Hold · Scheduled' },
    { label: 'Failed / Reversed Transactions', icon: <XCircle size={18} />, color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', border: 'border-red-100 dark:border-red-900/30', desc: 'Errors · Bounced · Chargebacks' },
    { label: 'Transaction Limits', icon: <Shield size={18} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', border: 'border-sky-100 dark:border-sky-900/30', desc: 'Daily · Monthly · RBI caps' },
    { label: 'Transaction Disputes', icon: <Gavel size={18} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', border: 'border-orange-100 dark:border-orange-900/30', desc: 'Fraud · Chargebacks · Claims' },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AllTransactions({ onNavigate }: { onNavigate?: (view: string) => void }) {
    const [search, setSearch] = useState('');
    const [statusF, setStatusF] = useState('All');
    const [channelF, setChannelF] = useState('All');
    const [typeF, setTypeF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [originF, setOriginF] = useState<'All' | 'Customer' | 'Bank Internal'>('All');

    const statuses = ['All', 'Completed', 'Pending', 'Failed', 'Reversed'];
    const channels = ['All', 'UPI', 'NEFT', 'RTGS', 'IMPS', 'ATM', 'POS', 'NetBanking', 'Cheque'];
    const types = ['All', 'Credit', 'Debit', 'Transfer', 'Reversal'];

    const filtered = useMemo(() => {
        let d = TXNS.filter(t => {
            const q = search.toLowerCase();
            const mQ = !q || t.id.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
                || t.fromName.toLowerCase().includes(q) || t.toName.toLowerCase().includes(q)
                || t.ref.toLowerCase().includes(q) || t.fromAcc.toLowerCase().includes(q);
            const mS = statusF === 'All' || t.status === statusF;
            const mC = channelF === 'All' || t.channel === channelF;
            const mT = typeF === 'All' || t.type === typeF;
            const mDF = !dateFrom || t.date >= dateFrom;
            const mDT = !dateTo || t.date <= dateTo;
            const mO = originF === 'All' || t.origin === originF;
            return mQ && mS && mC && mT && mDF && mDT && mO;
        });
        d.sort((a, b) => {
            let av: any = (a as any)[sort.col], bv: any = (b as any)[sort.col];
            if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
            if (typeof av === 'string') av = av.toLowerCase();
            if (typeof bv === 'string') bv = bv.toLowerCase();
            return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return d;
    }, [search, statusF, channelF, typeF, sort, dateFrom, dateTo, originF]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const kpis = useMemo(() => {
        const total = TXNS.length;
        const completed = TXNS.filter(t => t.status === 'Completed').length;
        const failed = TXNS.filter(t => t.status === 'Failed').length;
        const pending = TXNS.filter(t => t.status === 'Pending').length;
        const totalAmt = TXNS.reduce((s, t) => s + t.amount, 0);
        const creditAmt = TXNS.filter(t => t.type === 'Credit').reduce((s, t) => s + t.amount, 0);
        const debitAmt = TXNS.filter(t => t.type === 'Debit' || t.type === 'Transfer').reduce((s, t) => s + t.amount, 0);
        const avgAmt = Math.round(totalAmt / total);
        return { total, completed, failed, pending, totalAmt, creditAmt, debitAmt, avgAmt, successRate: Math.round(completed / total * 100) };
    }, []);

    return (
        <div className="space-y-6 pb-10">
            {/* ── Header ──────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <Activity size={18} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        All Transactions
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Real-time transaction monitoring across all channels · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Calendar size={13} /> Date Range
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors">
                        <RefreshCw size={13} /> Refresh
                    </button>
                </div>
            </div>

            {/* ── Section Quick Navigator ──────────────────────────────── */}
            <div {...fade(0.03)}>
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Transaction Sections</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Jump directly to any transaction module</p>
                    </div>
                    <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2.5 py-1 rounded-lg font-medium">{SECTIONS.length} sections</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SECTIONS.map((s, i) => (
                        <motion.button
                            key={s.label}
                            onClick={() => onNavigate?.(s.label)}
                            disabled={!onNavigate}
                            className={`group relative flex flex-col items-start gap-2 p-4 bg-white dark:bg-neutral-900 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-200 text-left cursor-pointer hover:-translate-y-0.5 ${s.border} ${!onNavigate ? 'opacity-60 cursor-default' : ''}`}
                        >
                            <div className="flex items-center justify-between w-full">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.color}`}>{s.icon}</div>
                                <ChevronRight size={13} className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{s.label}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{s.desc}</p>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* ── Origin Segment Tabs ──────────────────────────────────── */}
            <div {...fade(0.04)} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Segmented Control */}
                <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-2xl p-1 gap-1">
                    {(['All', 'Customer', 'Bank Internal'] as const).map(o => (
                        <button key={o} onClick={() => { setOriginF(o); setPage(1); }}
                            className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all',
                                originF === o
                                    ? o === 'Bank Internal'
                                        ? 'bg-violet-600 text-white shadow-sm shadow-violet-200 dark:shadow-none'
                                        : o === 'Customer'
                                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 dark:shadow-none'
                                            : 'bg-white dark:bg-neutral-700 text-slate-800 dark:text-white shadow-sm'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200')}>
                            {o === 'Customer' && <Users size={13} />}
                            {o === 'Bank Internal' && <Building2 size={13} />}
                            {o === 'All' && <Activity size={13} />}
                            {o}
                            <span className={cn('text-[10px] font-black px-1.5 py-0.5 rounded-lg',
                                originF === o ? 'bg-white/20' : 'bg-slate-200 dark:bg-neutral-700 text-slate-600 dark:text-slate-300')}>
                                {o === 'All' ? TXNS.length : TXNS.filter(t => t.origin === o).length}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Origin KPI Split */}
                <div className="flex items-center gap-3 ml-auto flex-wrap">
                    {[
                        {
                            label: 'Customer Txns', count: TXNS.filter(t => t.origin === 'Customer').length,
                            amt: TXNS.filter(t => t.origin === 'Customer').reduce((s, t) => s + t.amount, 0),
                            icon: <Users size={14} />, color: 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/10',
                            countColor: 'text-indigo-700 dark:text-indigo-400', amtColor: 'text-indigo-600 dark:text-indigo-300',
                        },
                        {
                            label: 'Bank Internal', count: TXNS.filter(t => t.origin === 'Bank Internal').length,
                            amt: TXNS.filter(t => t.origin === 'Bank Internal').reduce((s, t) => s + t.amount, 0),
                            icon: <Building2 size={14} />, color: 'border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-900/10',
                            countColor: 'text-violet-700 dark:text-violet-400', amtColor: 'text-violet-600 dark:text-violet-300',
                        },
                    ].map(k => (
                        <div key={k.label} className={cn('flex items-center gap-3 px-4 py-2.5 rounded-2xl border', k.color)}>
                            <div className={k.countColor}>{k.icon}</div>
                            <div>
                                <p className={cn('text-sm font-black', k.countColor)}>{k.count} <span className="text-[10px] font-semibold opacity-70">txns</span></p>
                                <p className={cn('text-[10px] font-bold', k.amtColor)}>{fmt(k.amt)}</p>
                                <p className="text-[9px] text-slate-400 dark:text-slate-500">{k.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* ── KPI Widgets ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Transactions', value: kpis.total, sub: 'All channels today', icon: <Activity size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: '+12%', up: true },
                    { label: 'Total Volume', value: fmt(kpis.totalAmt), sub: 'Across all txns', icon: <BarChart3 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: '+8.4%', up: true },
                    { label: 'Total Credits', value: fmt(kpis.creditAmt), sub: `${TXNS.filter(t => t.type === 'Credit').length} transactions`, icon: <ArrowDown size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: '+5.1%', up: true },
                    { label: 'Total Debits', value: fmt(kpis.debitAmt), sub: `${TXNS.filter(t => t.type === 'Debit' || t.type === 'Transfer').length} transactions`, icon: <ArrowUp size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '+3.2%', up: true },
                    { label: 'Success Rate', value: `${kpis.successRate}%`, sub: `${kpis.completed} completed`, icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: 'High', up: true },
                    { label: 'Failed', value: kpis.failed, sub: 'Require attention', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '2 today', up: false },
                    { label: 'Pending', value: kpis.pending, sub: 'Processing', icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: '3 awaiting', up: false },
                    { label: 'Avg Txn Value', value: fmt(kpis.avgAmt), sub: 'Per transaction', icon: <TrendingUp size={17} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', trend: '+4.7%', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)}
                        className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-semibold flex items-center gap-0.5', k.up ? 'text-emerald-500' : 'text-rose-400')}>
                                {k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{k.trend}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Charts Row 1 ────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Volume Trend */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Transaction Volume Trend</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Daily count & amount (last 7 days)</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            {[['#6366f1', 'Volume'], ['#10b981', 'Amount (₹L)']].map(([c, l]) => (
                                <div key={l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-slate-400">{l}</span></div>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={volumeTrend} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gVol" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                <linearGradient id="gAmt" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.12} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="l" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} yAxisId="l" type="monotone" dataKey="volume" name="Volume" stroke="#6366f1" strokeWidth={2} fill="url(#gVol)" dot={{ r: 3, fill: '#6366f1' }} />
                            <Area isAnimationActive={false} yAxisId="r" type="monotone" dataKey="amount" name="Amount (₹L)" stroke="#10b981" strokeWidth={2} fill="url(#gAmt)" dot={{ r: 3, fill: '#10b981' }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Channel Distribution */}
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Channel Mix</p>
                    <p className="text-[11px] text-slate-400 mb-4">Transaction count by channel</p>
                    <ResponsiveContainer width="100%" height={120}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={channelDist} cx="50%" cy="50%" innerRadius={34} outerRadius={56} paddingAngle={3} dataKey="value">
                                {channelDist.map((c, i) => <Cell key={i} fill={c.color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-3">
                        {channelDist.map(c => (
                            <div key={c.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{c.name}</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{c.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Charts Row 2 ────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Hourly Distribution */}
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Hourly Transaction Pattern</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Peak hours and low-activity periods</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">Today</span>
                    </div>
                    <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={hourlyDist} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={10}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="h" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}h`} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [v, 'Transactions']} />
                            <Bar isAnimationActive={false} dataKey="c" name="Transactions" radius={[4, 4, 0, 0]}>
                                {hourlyDist.map((_, i) => <Cell key={i} fill={_.c >= 25 ? '#6366f1' : _.c >= 15 ? '#818cf8' : '#c7d2fe'} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Volume */}
                <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Volume by Category</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Transaction value in ₹L per category</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={categoryAmounts} layout="vertical" margin={{ top: 4, right: 4, left: 50, bottom: 0 }} barSize={12}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} />
                            <YAxis type="category" dataKey="cat" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={50} />
                            <Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} />
                            <Bar isAnimationActive={false} dataKey="amt" name="Amount (₹L)" radius={[0, 6, 6, 0]}>
                                {categoryAmounts.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* ── Transaction Table ────────────────────────────────────────── */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        {/* Search */}
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, account, name, description..."
                                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all" />
                        </div>
                        {/* Date Range */}
                        <div className="flex items-center gap-2 text-xs">
                            <Calendar size={12} className="text-slate-400" />
                            <input type="date" value={dateFrom} onChange={e => { setDateFrom(e.target.value); setPage(1); }}
                                className="px-2 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none" />
                            <span className="text-slate-400">–</span>
                            <input type="date" value={dateTo} onChange={e => { setDateTo(e.target.value); setPage(1); }}
                                className="px-2 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none" />
                        </div>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap ml-auto">{filtered.length} of {TXNS.length}</span>
                    </div>
                    {/* Filter Pills */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400 flex-shrink-0" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {statuses.map(s => (
                            <button key={s} onClick={() => { setStatusF(s); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    statusF === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {s}
                            </button>
                        ))}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {types.map(t => (
                            <button key={t} onClick={() => { setTypeF(t); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    typeF === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {t}
                            </button>
                        ))}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <select value={channelF} onChange={e => { setChannelF(e.target.value); setPage(1); }}
                            className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {channels.map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                <th className="w-8" />
                                <SortTh col="id" sort={sort} setSort={setSort}>Txn ID</SortTh>
                                <SortTh col="date" sort={sort} setSort={setSort}>Date & Time</SortTh>
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Description</th>
                                <SortTh col="type" sort={sort} setSort={setSort}>Type</SortTh>
                                <SortTh col="channel" sort={sort} setSort={setSort}>Channel</SortTh>
                                <SortTh col="amount" sort={sort} setSort={setSort}>Amount</SortTh>
                                <SortTh col="status" sort={sort} setSort={setSort}>Status</SortTh>
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {paginated.map((t, i) => {
                                    const st = STATUS_CFG[t.status];
                                    const exp = expandedId === t.id;
                                    return (
                                        <React.Fragment key={t.id}>
                                            <tr
                                                onClick={() => setExpandedId(exp ? null : t.id)}
                                                className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors',
                                                    exp ? 'bg-indigo-50/40 dark:bg-indigo-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                                {/* Expand indicator */}
                                                <td className="pl-4">
                                                    <div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all',
                                                        exp ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600' : 'text-slate-300')}>
                                                        {exp ? <ChevronUp size={10} /> : <ChevronRight size={10} />}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] font-bold font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap">{t.id}</span>
                                                    <div className={cn("mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-bold",
                                                        t.origin === "Bank Internal"
                                                            ? "bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400"
                                                            : "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400")}>
                                                        {t.origin === "Bank Internal" ? <Building2 size={8} /> : <Users size={8} />}
                                                        {t.origin}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{t.date}</p>
                                                    <p className="text-[10px] text-slate-400">{t.time}</p>
                                                </td>
                                                <td className="px-4 py-3 max-w-[200px]">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{t.desc}</p>
                                                    <p className="text-[10px] text-slate-400 truncate">{t.fromName} → {t.toName}</p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-lg whitespace-nowrap',
                                                        t.type === 'Credit' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                                            t.type === 'Debit' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                                                                t.type === 'Transfer' ? 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400' :
                                                                    'bg-slate-100 text-slate-500')}>
                                                        {t.type === 'Credit' ? '↓ ' : t.type === 'Debit' ? '↑ ' : t.type === 'Transfer' ? '⇄ ' : '↺ '}{t.type}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                                                        <span style={{ color: CHANNEL_COLOR[t.channel] }}>{CHANNEL_ICON[t.channel]}</span>
                                                        {t.channel}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={cn('text-sm font-black whitespace-nowrap',
                                                        t.type === 'Credit' ? 'text-emerald-600 dark:text-emerald-400' :
                                                            t.type === 'Reversal' ? 'text-slate-400 dark:text-slate-500' :
                                                                'text-slate-800 dark:text-white')}>
                                                        {t.type === 'Credit' ? '+' : t.type === 'Reversal' ? '~' : '-'}{fmt(t.amount)}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full animate-pulse', st.dot)} />
                                                        {t.status}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button onClick={e => { e.stopPropagation(); setExpandedId(exp ? null : t.id); }}
                                                        className={cn('flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors',
                                                            exp ? 'bg-indigo-600 text-white' : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100')}>
                                                        <Eye size={10} /> {exp ? 'Hide' : 'View'}
                                                    </button>
                                                </td>
                                            </tr>

                                            {/* Expanded detail row */}
                                            <tr className="border-b border-slate-50 dark:border-neutral-800/60">
                                                <td colSpan={9} className="p-0">
                                                    <AnimatePresence>
                                                        {exp && <TxnDetail t={t} onClose={() => setExpandedId(null)} />}
                                                    </AnimatePresence>
                                                </td>
                                            </tr>
                                        </React.Fragment>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>

                    {filtered.length === 0 && (
                        <div className="py-16 text-center">
                            <Activity size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                            <p className="text-sm font-semibold text-slate-400">No transactions found</p>
                            <p className="text-xs text-slate-300 dark:text-neutral-600 mt-1">Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">
                            Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong>
                        </p>
                        <div className="flex items-center gap-1.5">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                <ChevronLeft size={13} />
                            </button>
                            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all',
                                        p === page ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                <ChevronRight size={13} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
