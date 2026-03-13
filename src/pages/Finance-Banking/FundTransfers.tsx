import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, Download, Filter, ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight,
    RefreshCw, ArrowRight, Eye, CheckCircle2, AlertCircle, Clock, Zap,
    Building2, Smartphone, Globe, Banknote, Send, ChevronLeft, ChevronRight,
    TrendingUp, TrendingDown, Calendar, X, AlertTriangle, Users
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Mode = 'NEFT' | 'RTGS' | 'IMPS' | 'UPI';
type Status = 'Completed' | 'Pending' | 'Failed' | 'Processing';
type Purp = 'Trade' | 'Salary' | 'Investment' | 'Reimbursement' | 'Loan' | 'Rent' | 'Other';

interface Transfer {
    id: string; date: string; time: string; fromAcc: string; fromName: string;
    toAcc: string; toName: string; toBank: string; amount: number; mode: Mode;
    status: Status; purpose: Purp; ref: string; remarks: string; fee: number;
}

const DATA: Transfer[] = [
    { id: 'FT-10001', date: '2026-03-02', time: '10:14', fromAcc: 'SB1023847', fromName: 'Priya Mehta', toAcc: 'HDFC0019283', toName: 'Rahul Sharma', toBank: 'HDFC Bank', amount: 45000, mode: 'NEFT', status: 'Completed', purpose: 'Rent', ref: 'NEFT2603021014', remarks: 'March rent payment', fee: 0 },
    { id: 'FT-10002', date: '2026-03-02', time: '09:45', fromAcc: 'CR4892310', fromName: 'Rajan Industries', toAcc: 'AXIS0059201', toName: 'Prime Suppliers Ltd', toBank: 'Axis Bank', amount: 2500000, mode: 'RTGS', status: 'Completed', purpose: 'Trade', ref: 'RTGS2603020945', remarks: 'Bulk goods payment Q1', fee: 25 },
    { id: 'FT-10003', date: '2026-03-02', time: '09:10', fromAcc: 'NR1029384', fromName: 'Sunita Rao', toAcc: 'SBI0019102', toName: 'Kiran Rao', toBank: 'SBI', amount: 120000, mode: 'IMPS', status: 'Completed', purpose: 'Loan', ref: 'IMPS2603020910', remarks: 'Home loan instalment', fee: 5 },
    { id: 'FT-10004', date: '2026-03-02', time: '08:33', fromAcc: 'SA9201847', fromName: 'TechStar Solutions', toAcc: 'ICICI009283', toName: 'Alex D\'souza', toBank: 'ICICI Bank', amount: 85000, mode: 'NEFT', status: 'Completed', purpose: 'Salary', ref: 'NEFT2603020833', remarks: 'Feb salary credit', fee: 0 },
    { id: 'FT-10005', date: '2026-03-01', time: '22:11', fromAcc: 'JT8472910', fromName: 'Ramesh Kumar', toAcc: 'YES0019283', toName: 'Meena Iyer', toBank: 'Yes Bank', amount: 15000, mode: 'UPI', status: 'Completed', purpose: 'Reimbursement', ref: 'UPI2603012211', remarks: 'Travel reimbursement', fee: 0 },
    { id: 'FT-10006', date: '2026-03-01', time: '20:05', fromAcc: 'SB6310928', fromName: 'Neha Sharma', toAcc: 'KOTAK00192', toName: 'Shweta Gupta', toBank: 'Kotak Bank', amount: 8500, mode: 'UPI', status: 'Failed', purpose: 'Other', ref: 'UPI2603012005', remarks: 'Split bill dinner', fee: 0 },
    { id: 'FT-10007', date: '2026-03-01', time: '17:49', fromAcc: 'CR5920183', fromName: 'Global Traders Ltd', toAcc: 'AXIS0019384', toName: 'Wholesale Dist. Co.', toBank: 'Axis Bank', amount: 3200000, mode: 'RTGS', status: 'Completed', purpose: 'Trade', ref: 'RTGS2603011749', remarks: 'Quarterly payment', fee: 25 },
    { id: 'FT-10008', date: '2026-03-01', time: '14:20', fromAcc: 'SC1029384', fromName: 'Mohan Patel', toAcc: 'SBI0012938', toName: 'HDFC Mutual Fund', toBank: 'HDFC Bank', amount: 25000, mode: 'NEFT', status: 'Pending', purpose: 'Investment', ref: 'NEFT2603011420', remarks: 'SIP investment', fee: 0 },
    { id: 'FT-10009', date: '2026-03-01', time: '11:30', fromAcc: 'SB2934810', fromName: 'Deepak Kulkarni', toAcc: 'PNB0019284', toName: 'Anita Rao', toBank: 'PNB', amount: 32000, mode: 'IMPS', status: 'Completed', purpose: 'Loan', ref: 'IMPS2603011130', remarks: 'Personal loan EMI', fee: 5 },
    { id: 'FT-10010', date: '2026-03-01', time: '09:00', fromAcc: 'RD2847109', fromName: 'Arvind Shah', toAcc: 'BOB0019284', toName: 'Rakesh Finance', toBank: 'Bank of Baroda', amount: 500000, mode: 'RTGS', status: 'Processing', purpose: 'Investment', ref: 'RTGS2603010900', remarks: 'FD renewal', fee: 25 },
    { id: 'FT-10011', date: '2026-02-28', time: '23:55', fromAcc: 'SB3847291', fromName: 'Kamla Devi', toAcc: 'SBI0001928', toName: 'Suresh Kumar', toBank: 'SBI', amount: 5000, mode: 'UPI', status: 'Completed', purpose: 'Other', ref: 'UPI2602282355', remarks: 'Household expenses', fee: 0 },
    { id: 'FT-10012', date: '2026-02-28', time: '18:10', fromAcc: 'SA9201847', fromName: 'TechStar Solutions', toAcc: 'HDFC0019283', toName: 'Ramya Pillai', toBank: 'HDFC Bank', amount: 72000, mode: 'NEFT', status: 'Completed', purpose: 'Salary', ref: 'NEFT2602281810', remarks: 'Feb salary', fee: 0 },
    { id: 'FT-10013', date: '2026-02-28', time: '15:30', fromAcc: 'CR4892310', fromName: 'Rajan Industries', toAcc: 'ICICI009284', toName: 'Tech Imports Corp', toBank: 'ICICI Bank', amount: 1800000, mode: 'RTGS', status: 'Failed', purpose: 'Trade', ref: 'RTGS2602281530', remarks: 'Import payment', fee: 25 },
    { id: 'FT-10014', date: '2026-02-27', time: '12:00', fromAcc: 'JT8472910', fromName: 'Ramesh Kumar', toAcc: 'AXIS0019385', toName: 'NSE Broker Account', toBank: 'Axis Bank', amount: 250000, mode: 'NEFT', status: 'Completed', purpose: 'Investment', ref: 'NEFT2602271200', remarks: 'Equity purchase', fee: 0 },
    { id: 'FT-10015', date: '2026-02-27', time: '10:20', fromAcc: 'NR1029384', fromName: 'Sunita Rao', toAcc: 'SBI0082910', toName: 'Ashok Nair', toBank: 'SBI', amount: 18000, mode: 'IMPS', status: 'Completed', purpose: 'Reimbursement', ref: 'IMPS2602271020', remarks: 'Medical advance', fee: 5 },
];

const TREND = [
    { day: '24 Feb', neft: 4, rtgs: 2, imps: 3, upi: 6, amt: 38 },
    { day: '25 Feb', neft: 5, rtgs: 3, imps: 4, upi: 8, amt: 52 },
    { day: '26 Feb', neft: 3, rtgs: 1, imps: 2, upi: 5, amt: 29 },
    { day: '27 Feb', neft: 6, rtgs: 3, imps: 5, upi: 7, amt: 67 },
    { day: '28 Feb', neft: 5, rtgs: 4, imps: 3, upi: 9, amt: 71 },
    { day: '01 Mar', neft: 7, rtgs: 3, imps: 6, upi: 11, amt: 84 },
    { day: '02 Mar', neft: 4, rtgs: 2, imps: 3, upi: 5, amt: 48 },
];

const MODE_COLORS: Record<Mode, string> = { NEFT: '#6366f1', RTGS: '#f59e0b', IMPS: '#10b981', UPI: '#14b8a6' };
const MODE_ICON: Record<Mode, React.ReactNode> = { NEFT: <Building2 size={11} />, RTGS: <Building2 size={11} />, IMPS: <Zap size={11} />, UPI: <Smartphone size={11} /> };
const ST_CFG: Record<Status, { badge: string; dot: string }> = {
    Completed: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' },
    Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' },
    Processing: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400' },
};

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold text-slate-800 dark:text-white">{p.value}</span></div>)}
    </div>;
};

function QuickTransferForm({ onSubmit }: { onSubmit: (d: any) => void }) {
    const [mode, setMode] = useState<Mode>('NEFT');
    const [fromAcc, setFromAcc] = useState('');
    const [toAcc, setToAcc] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [toName, setToName] = useState('');
    const [toBank, setToBank] = useState('');
    const [upiId, setUpiId] = useState('');
    const [mobile, setMobile] = useState('');
    const [mmid, setMmid] = useState('');
    const [amount, setAmount] = useState('');
    const [purpose, setPurpose] = useState<Purp>('Other');
    const [remarks, setRemarks] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [success, setSuccess] = useState(false);

    const modes: Mode[] = ['NEFT', 'RTGS', 'IMPS', 'UPI'];
    const purposes: Purp[] = ['Trade', 'Salary', 'Investment', 'Reimbursement', 'Loan', 'Rent', 'Other'];
    const banks = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Bank', 'Yes Bank', 'PNB', 'Bank of Baroda', 'Canara Bank', 'Union Bank'];

    const limits: Record<Mode, { min: number; max: number; label: string; desc: string }> = {
        NEFT: { min: 1, max: 1000000, label: '₹1 – ₹10L', desc: 'Processed in batches every 30 min on banking days' },
        RTGS: { min: 200000, max: 100000000, label: '₹2L – ₹10Cr', desc: 'Instant gross settlement · Mon–Sat 07:00–18:00 IST' },
        IMPS: { min: 1, max: 500000, label: '₹1 – ₹5L', desc: 'Instant 24×7 including weekends & holidays' },
        UPI: { min: 1, max: 100000, label: '₹1 – ₹1L', desc: 'Instant payment via UPI ID / VPA — available 24×7' },
    };

    // Clear mode-specific fields when switching
    const handleModeChange = (m: Mode) => {
        setMode(m);
        setErrors({});
        // Reset mode-specific fields
        setIfsc(''); setToBank('');
        setUpiId(''); setMobile(''); setMmid('');
        setToAcc(''); setToName('');
    };

    const validate = (): Record<string, string> => {
        const e: Record<string, string> = {};
        if (!fromAcc.trim()) e.fromAcc = 'Enter your account number';
        const amt = parseFloat(amount);
        if (!amount || isNaN(amt)) e.amount = 'Enter a valid amount';
        else if (amt < limits[mode].min || amt > limits[mode].max)
            e.amount = `Must be ${limits[mode].label}`;

        if (mode === 'UPI') {
            if (!upiId.trim()) e.upiId = 'Enter UPI ID or VPA';
            else if (!upiId.includes('@')) e.upiId = 'Invalid UPI ID — eg: name@upi';
        } else {
            if (!toAcc.trim()) e.toAcc = 'Enter beneficiary account number';
            if (!ifsc.trim()) e.ifsc = 'Enter 11-digit IFSC code';
            else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc.toUpperCase())) e.ifsc = 'Invalid IFSC format (e.g. HDFC0001234)';
            if (!toName.trim()) e.toName = 'Enter beneficiary name';
            if (!toBank) e.toBank = 'Select destination bank';
            if (mode === 'IMPS') {
                if (!mobile.trim()) e.mobile = 'Mobile number required for IMPS';
                else if (!/^\d{10}$/.test(mobile)) e.mobile = 'Enter valid 10-digit mobile number';
            }
        }
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        onSubmit({ fromAcc, toAcc: mode === 'UPI' ? upiId : toAcc, toName: mode === 'UPI' ? upiId : toName, toBank: mode === 'UPI' ? 'UPI' : toBank, amount: parseFloat(amount), mode, purpose, remarks });
        setSuccess(true);
        setTimeout(() => {
            setSuccess(false);
            setFromAcc(''); setToAcc(''); setIfsc(''); setToName(''); setToBank('');
            setUpiId(''); setMobile(''); setMmid(''); setAmount(''); setRemarks(''); setErrors({});
        }, 3000);
    };

    const Fld = ({ label, err, children }: { label: string; err?: string; children: React.ReactNode }) => (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {label}{err && <span className="text-rose-500 ml-1">*</span>}
            </label>
            {children}
            {err && <p className="text-[10px] text-rose-500 flex items-center gap-1"><AlertTriangle size={9} />{err}</p>}
        </div>
    );

    const inp = (err?: string) => cn('w-full px-3 py-2.5 text-sm rounded-xl border bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all', err ? 'border-rose-400 focus:ring-rose-400/30' : 'border-slate-200 dark:border-neutral-700 focus:ring-indigo-400/30 focus:border-indigo-400');
    const inpU = (err?: string) => cn('w-full px-3 py-2.5 text-sm rounded-xl border bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all', err ? 'border-rose-400 focus:ring-rose-400/30' : 'border-teal-300 dark:border-teal-700 focus:ring-teal-400/30 focus:border-teal-500');

    if (success) return (
        <div
            className="flex flex-col items-center justify-center py-10 gap-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-emerald-600" />
            </div>
            <p className="text-base font-bold text-slate-800 dark:text-white">Transfer Initiated!</p>
            <p className="text-xs text-slate-400 text-center">Your {mode} transfer of ₹{parseFloat(amount).toLocaleString('en-IN')} has been queued successfully.</p>
        </div>
    );

    return (
        <div className="space-y-5">
            {/* ── Mode Selector ──────────────────────────────── */}
            <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Select Transfer Mode</p>
                <div className="grid grid-cols-4 gap-2">
                    {modes.map(m => (
                        <button key={m} onClick={() => handleModeChange(m)}
                            className={cn('flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 text-[11px] font-bold transition-all',
                                mode === m
                                    ? 'text-white shadow-sm'
                                    : 'border-slate-200 dark:border-neutral-700 text-slate-400 hover:border-slate-300 dark:hover:border-neutral-600 bg-white dark:bg-neutral-800')}
                            style={mode === m ? { borderColor: MODE_COLORS[m], background: MODE_COLORS[m] } : {}}>
                            <span className={mode === m ? 'text-white' : ''} style={mode !== m ? { color: MODE_COLORS[m] } : {}}>
                                {m === 'UPI' ? <Smartphone size={16} /> : m === 'IMPS' ? <Zap size={16} /> : <Building2 size={16} />}
                            </span>
                            {m}
                        </button>
                    ))}
                </div>
                {/* Mode description */}
                <div className="mt-2 flex items-start gap-2 px-3 py-2 rounded-xl" style={{ background: `${MODE_COLORS[mode]}12` }}>
                    <Clock size={11} className="mt-0.5 flex-shrink-0" style={{ color: MODE_COLORS[mode] }} />
                    <p className="text-[10px] font-medium" style={{ color: MODE_COLORS[mode] }}>{limits[mode].desc}</p>
                    <span className="ml-auto text-[10px] font-black flex-shrink-0" style={{ color: MODE_COLORS[mode] }}>{limits[mode].label}</span>
                </div>
            </div>

            {/* ── From Account (common) ──────────────────────── */}
            <Fld label="From Account Number" err={errors.fromAcc}>
                <div className="relative">
                    <Banknote size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={fromAcc} onChange={e => setFromAcc(e.target.value)} placeholder="Your account number"
                        className={cn(inp(errors.fromAcc), 'pl-8')} />
                </div>
            </Fld>

            {/* ── UPI Mode Fields ─────────────────────────────── */}
            <AnimatePresence mode="wait">
                {mode === 'UPI' ? (
                    <div key="upi"
                        className="space-y-4">
                        {/* UPI ID */}
                        <Fld label="UPI ID / VPA" err={errors.upiId}>
                            <div className="relative">
                                <Smartphone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" />
                                <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="recipient@upi or name@bank"
                                    className={cn(inpU(errors.upiId), 'pl-8 font-mono')} />
                                {upiId.includes('@') && !errors.upiId && (
                                    <CheckCircle2 size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-500" />
                                )}
                            </div>
                            <p className="text-[10px] text-slate-400">Formats: <span className="font-mono text-slate-500">name@paytm · phone@ybl · 9876543210@upi</span></p>
                        </Fld>
                        <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-800">
                            <p className="text-[11px] text-teal-700 dark:text-teal-400 font-medium">
                                ✅ No IFSC or bank details needed · Instant 24×7 · Receiver's UPI ID is enough
                            </p>
                        </div>
                    </div>
                ) : (
                    /* ── NEFT / RTGS / IMPS Mode Fields ──────────── */
                    <div key="bank"
                        className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Beneficiary Account */}
                            <Fld label="Beneficiary Account Number" err={errors.toAcc}>
                                <input value={toAcc} onChange={e => setToAcc(e.target.value)} placeholder="10–18 digit account no."
                                    className={inp(errors.toAcc)} />
                            </Fld>
                            {/* IFSC Code */}
                            <Fld label="IFSC Code" err={errors.ifsc}>
                                <div className="relative">
                                    <input value={ifsc} onChange={e => setIfsc(e.target.value.toUpperCase())} placeholder="e.g. HDFC0001234"
                                        maxLength={11} className={cn(inp(errors.ifsc), 'font-mono tracking-wider pr-8')} />
                                    {ifsc.length === 11 && !errors.ifsc && (
                                        <CheckCircle2 size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
                                    )}
                                </div>
                                <p className="text-[10px] text-slate-400">4 letters + 0 + 6 alphanumeric</p>
                            </Fld>
                            {/* Beneficiary Name */}
                            <Fld label="Beneficiary Name (as per bank)" err={errors.toName}>
                                <input value={toName} onChange={e => setToName(e.target.value)} placeholder="Full name"
                                    className={inp(errors.toName)} />
                            </Fld>
                            {/* Bank */}
                            <Fld label="Destination Bank" err={errors.toBank}>
                                <select value={toBank} onChange={e => setToBank(e.target.value)} className={inp(errors.toBank)}>
                                    <option value="">Select bank…</option>
                                    {banks.map(b => <option key={b}>{b}</option>)}
                                </select>
                            </Fld>
                        </div>

                        {/* IMPS-only: Mobile + MMID */}
                        <AnimatePresence>
                            {mode === 'IMPS' && (
                                <div key="imps" className="overflow-hidden">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                        <Fld label="Registered Mobile Number" err={errors.mobile}>
                                            <div className="relative">
                                                <Smartphone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500" />
                                                <input type="tel" value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/, ''))} placeholder="10-digit mobile"
                                                    maxLength={10} className={cn(inp(errors.mobile), 'pl-8')} />
                                            </div>
                                        </Fld>
                                        <Fld label="MMID (optional)">
                                            <input value={mmid} onChange={e => setMmid(e.target.value)} placeholder="7-digit MMID"
                                                className={inp()} maxLength={7} />
                                            <p className="text-[10px] text-slate-400">Mobile Money Identifier issued by beneficiary's bank</p>
                                        </Fld>
                                    </div>
                                </div>
                            )}
                        </AnimatePresence>

                        {/* RTGS warning */}
                        {mode === 'RTGS' && (
                            <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-800">
                                <AlertTriangle size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                                <p className="text-[11px] text-amber-700 dark:text-amber-400">
                                    RTGS is processed only on <strong>banking days 07:00–18:00 IST</strong>. Minimum transfer: <strong>₹2,00,000</strong>. Fee: ₹25 per transaction.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </AnimatePresence>

            {/* ── Amount + Purpose (common) ───────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Fld label="Amount (₹)" err={errors.amount}>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">₹</span>
                        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00"
                            className={cn(inp(errors.amount), 'pl-7')} />
                    </div>
                    {amount && !errors.amount && (
                        <p className="text-[10px] text-emerald-600 font-semibold">
                            = ₹{parseFloat(amount).toLocaleString('en-IN')}
                        </p>
                    )}
                </Fld>
                <Fld label="Purpose">
                    <select value={purpose} onChange={e => setPurpose(e.target.value as Purp)} className={inp()}>
                        {purposes.map(p => <option key={p}>{p}</option>)}
                    </select>
                </Fld>
            </div>

            {/* Remarks */}
            <Fld label="Remarks (optional)">
                <input value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Add a note for this transfer…" className={inp()} />
            </Fld>

            {/* Submit */}
            <button onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl text-white shadow-sm transition-all hover:shadow-md active:scale-[0.99]"
                style={{ background: `linear-gradient(135deg, ${MODE_COLORS[mode]}, ${MODE_COLORS[mode]}cc)`, boxShadow: `0 4px 14px ${MODE_COLORS[mode]}40` }}>
                <Send size={14} /> Initiate {mode} Transfer →
            </button>
        </div>
    );
}



const PAGE_SIZE = 8;

export default function FundTransfers() {
    const [search, setSearch] = useState('');
    const [modeF, setModeF] = useState('All');
    const [statusF, setStatusF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [transfers, setTransfers] = useState<Transfer[]>(DATA);
    const [showForm, setShowForm] = useState(false);

    const kpis = useMemo(() => {
        const total = transfers.length;
        const vol = transfers.reduce((s, t) => s + t.amount, 0);
        const comp = transfers.filter(t => t.status === 'Completed').length;
        const fail = transfers.filter(t => t.status === 'Failed').length;
        const pend = transfers.filter(t => t.status === 'Pending' || t.status === 'Processing').length;
        const avgAmt = Math.round(vol / total);
        const byCh = (['NEFT', 'RTGS', 'IMPS', 'UPI'] as Mode[]).map(m => ({ m, c: transfers.filter(t => t.mode === m).length, v: transfers.filter(t => t.mode === m).reduce((s, t) => s + t.amount, 0) }));
        return { total, vol, comp, fail, pend, avgAmt, byCh, rate: Math.round(comp / total * 100) };
    }, [transfers]);

    const modeDist = useMemo(() => (['NEFT', 'RTGS', 'IMPS', 'UPI'] as Mode[]).map(m => ({ name: m, value: transfers.filter(t => t.mode === m).length, color: MODE_COLORS[m] })), [transfers]);

    const filtered = useMemo(() => {
        let d = transfers.filter(t => {
            const q = search.toLowerCase();
            const mQ = !q || t.id.toLowerCase().includes(q) || t.fromName.toLowerCase().includes(q) || t.toName.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q) || t.toAcc.toLowerCase().includes(q);
            const mM = modeF === 'All' || t.mode === modeF;
            const mS = statusF === 'All' || t.status === statusF;
            return mQ && mM && mS;
        });
        d.sort((a, b) => {
            if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
            const av = (a as any)[sort.col]?.toLowerCase?.() || (a as any)[sort.col];
            const bv = (b as any)[sort.col]?.toLowerCase?.() || (b as any)[sort.col];
            return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return d;
    }, [transfers, search, modeF, statusF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleNewTransfer = (d: any) => {
        const t: Transfer = {
            id: `FT-${10000 + transfers.length + 1}`, date: '2026-03-02', time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            fromAcc: d.fromAcc, fromName: 'Current User', toAcc: d.toAcc, toName: d.toName, toBank: d.toBank,
            amount: d.amount, mode: d.mode, status: 'Processing', purpose: d.purpose, ref: `${d.mode}NEW${Date.now()}`, remarks: d.remarks, fee: d.mode === 'RTGS' ? 25 : d.mode === 'IMPS' ? 5 : 0,
        };
        setTransfers(prev => [t, ...prev]);
        setTimeout(() => setShowForm(false), 3200);
    };

    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => (
        <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap"
            onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}>
            <div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-indigo-500" /> : <ChevronDown size={10} className="text-indigo-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center"><Send size={18} className="text-indigo-600 dark:text-indigo-400" /></div>
                        Fund Transfers
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">NEFT · RTGS · IMPS · UPI — Manage and initiate transfers · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors"><Download size={13} /> Export</button>
                    <button onClick={() => setShowForm(v => !v)}
                        className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors',
                            showForm ? 'bg-slate-100 dark:bg-neutral-800 text-slate-600' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 dark:shadow-none')}>
                        {showForm ? <><X size={13} /> Cancel</> : <><Send size={13} /> New Transfer</>}
                    </button>
                </div>
            </div>

            {/* Quick Transfer Form Panel — 2-column premium layout */}
            <AnimatePresence>
                {showForm && (
                    <div className="overflow-hidden">
                        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 shadow-lg shadow-indigo-100/40 dark:shadow-none overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-3">
                                {/* ── Left: Form ──────────────────────────────────── */}
                                <div className="lg:col-span-2 p-6 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-neutral-800">
                                    <div className="flex items-center gap-2 mb-5">
                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-sm shadow-indigo-200">
                                            <Send size={16} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">Initiate Fund Transfer</p>
                                            <p className="text-[11px] text-slate-400">Select mode · Fill details · Confirm</p>
                                        </div>
                                        {/* Step indicator */}
                                        <div className="ml-auto flex items-center gap-1.5">
                                            {['Mode', 'Details', 'Confirm'].map((s, i) => (
                                                <React.Fragment key={s}>
                                                    <div className={cn('flex items-center gap-1 text-[9px] font-bold px-2 py-1 rounded-lg', i === 0 ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-300 dark:text-neutral-600')}>
                                                        <span className={cn('w-4 h-4 rounded-full text-[9px] flex items-center justify-center', i === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-neutral-700 text-slate-400')}>{i + 1}</span>
                                                        <span className="hidden sm:inline">{s}</span>
                                                    </div>
                                                    {i < 2 && <div className="w-4 h-px bg-slate-200 dark:bg-neutral-700" />}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                    <QuickTransferForm onSubmit={handleNewTransfer} />
                                </div>

                                {/* ── Right: Summary Panel ─────────────────────────── */}
                                <div className="p-5 bg-gradient-to-b from-slate-50 to-white dark:from-neutral-800/40 dark:to-neutral-900 flex flex-col gap-5">
                                    {/* Mode Info Card */}
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Transfer Summary</p>
                                        <div className="space-y-2.5">
                                            {([
                                                { mode: 'NEFT' as Mode, eta: '2–4 hrs (batch)', fee: 'Free', limit: 'Up to ₹10L', color: 'bg-indigo-50 dark:bg-indigo-900/20', tc: 'text-indigo-600 dark:text-indigo-400' },
                                                { mode: 'RTGS' as Mode, eta: 'Instant (banking hrs)', fee: '₹25', limit: '₹2L – ₹10Cr', color: 'bg-amber-50 dark:bg-amber-900/10', tc: 'text-amber-600 dark:text-amber-400' },
                                                { mode: 'IMPS' as Mode, eta: 'Instant (24x7)', fee: '₹5', limit: 'Up to ₹5L', color: 'bg-emerald-50 dark:bg-emerald-900/10', tc: 'text-emerald-600 dark:text-emerald-400' },
                                                { mode: 'UPI' as Mode, eta: 'Instant (24x7)', fee: 'Free', limit: 'Up to ₹1L', color: 'bg-teal-50 dark:bg-teal-900/10', tc: 'text-teal-600 dark:text-teal-400' },
                                            ] as const).map(r => (
                                                <div key={r.mode} className={cn('flex items-center justify-between px-3 py-2.5 rounded-xl border border-transparent', r.color)}>
                                                    <div className="flex items-center gap-2">
                                                        <div className={cn('text-[10px] font-black px-1.5 py-0.5 rounded-md bg-white/60 dark:bg-white/5', r.tc)}>{r.mode}</div>
                                                        <div>
                                                            <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{r.eta}</p>
                                                            <p className="text-[9px] text-slate-400">{r.limit}</p>
                                                        </div>
                                                    </div>
                                                    <span className={cn('text-[10px] font-black', r.tc)}>{r.fee}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Security Trust Badges */}
                                    <div className="border-t border-slate-100 dark:border-neutral-700 pt-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Security & Compliance</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {[
                                                { icon: <CheckCircle2 size={11} />, label: 'SSL Encrypted', color: 'text-emerald-600' },
                                                { icon: <CheckCircle2 size={11} />, label: '2FA Protected', color: 'text-emerald-600' },
                                                { icon: <CheckCircle2 size={11} />, label: 'RBI Regulated', color: 'text-indigo-600' },
                                                { icon: <CheckCircle2 size={11} />, label: 'NPCI Verified', color: 'text-indigo-600' },
                                            ].map(b => (
                                                <div key={b.label} className={cn('flex items-center gap-1.5 text-[10px] font-semibold', b.color)}>
                                                    {b.icon}<span className="text-slate-600 dark:text-slate-300">{b.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Recent Beneficiaries */}
                                    <div className="border-t border-slate-100 dark:border-neutral-700 pt-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Recent Beneficiaries</p>
                                        <div className="space-y-2">
                                            {[
                                                { name: 'Rahul Sharma', acc: 'HDFC…9283', mode: 'NEFT' as Mode },
                                                { name: 'Prime Suppliers', acc: 'AXIS…9201', mode: 'RTGS' as Mode },
                                                { name: 'Meena Iyer', acc: 'YES…9283', mode: 'UPI' as Mode },
                                                { name: 'Anita Rao', acc: 'PNB…9284', mode: 'IMPS' as Mode },
                                            ].map((b, i) => (
                                                <button key={i} className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors text-left group">
                                                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                                                        style={{ background: MODE_COLORS[b.mode] }}>
                                                        {b.name[0]}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 truncate">{b.name}</p>
                                                        <p className="text-[9px] text-slate-400 font-mono">{b.acc} · {b.mode}</p>
                                                    </div>
                                                    <ArrowRight size={11} className="text-slate-300 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Transfers', value: kpis.total, sub: 'All modes', icon: <Send size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: '+9%', up: true },
                    { label: 'Total Volume', value: fmt(kpis.vol), sub: 'All transfers', icon: <TrendingUp size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: '+11.2%', up: true },
                    { label: 'Success Rate', value: `${kpis.rate}%`, sub: `${kpis.comp} completed`, icon: <CheckCircle2 size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'Excellent', up: true },
                    { label: 'Failed', value: kpis.fail, sub: 'Need retry', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '2 today', up: false },
                    { label: 'Pending / Processing', value: kpis.pend, sub: 'In queue', icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'Watch', up: false },
                    { label: 'Avg Transfer Value', value: fmt(kpis.avgAmt), sub: 'Per transfer', icon: <ArrowRight size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: 'Stable', up: true },
                    { label: 'RTGS Volume', value: fmt(kpis.byCh.find(c => c.m === 'RTGS')?.v || 0), sub: `${kpis.byCh.find(c => c.m === 'RTGS')?.c} transfers`, icon: <Building2 size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'High value', up: true },
                    { label: 'UPI Transfers', value: kpis.byCh.find(c => c.m === 'UPI')?.c || 0, sub: 'Instant payments', icon: <Smartphone size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'Growing', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)}
                        className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div>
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

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Transfer Volume by Mode</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily count per channel — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={8}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="neft" name="NEFT" fill={MODE_COLORS.NEFT} radius={[4, 4, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="rtgs" name="RTGS" fill={MODE_COLORS.RTGS} radius={[4, 4, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="imps" name="IMPS" fill={MODE_COLORS.IMPS} radius={[4, 4, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="upi" name="UPI" fill={MODE_COLORS.UPI} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                        {(['NEFT', 'RTGS', 'IMPS', 'UPI'] as Mode[]).map(m => (
                            <div key={m} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full" style={{ background: MODE_COLORS[m] }} />
                                <span className="text-[10px] text-slate-500">{m}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Mode Distribution</p>
                    <p className="text-[11px] text-slate-400 mb-3">Share by transfer count</p>
                    <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={modeDist} cx="50%" cy="50%" innerRadius={36} outerRadius={58} paddingAngle={3} dataKey="value">
                                {modeDist.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any) => [`${v} txns`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-3">
                        {modeDist.map(d => (
                            <div key={d.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{d.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-neutral-800 w-16 overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${(d.value / transfers.length) * 100}%`, background: d.color }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 w-6 text-right">{d.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Amount Trend */}
            <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Daily Transfer Amount (₹L)</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Total fund movement in lakhs per day</p>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={130}>
                    <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                        <defs>
                            <linearGradient id="gAmt" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} />
                        <Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} />
                        <Area isAnimationActive={false} type="monotone" dataKey="amt" name="Amount" stroke="#6366f1" strokeWidth={2} fill="url(#gAmt)" dot={{ r: 3, fill: '#6366f1' }} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Transfer Table */}
            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, name, account, reference…"
                                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30" />
                        </div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} transfers</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Mode:</span>
                        {['All', 'NEFT', 'RTGS', 'IMPS', 'UPI'].map(m => (
                            <button key={m} onClick={() => { setModeF(m); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    modeF === m ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {m}
                            </button>
                        ))}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Completed', 'Pending', 'Processing', 'Failed'].map(s => (
                            <button key={s} onClick={() => { setStatusF(s); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    statusF === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                <th className="w-8" />
                                <SH col="id" ch="Transfer ID" />
                                <SH col="date" ch="Date" />
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">From → To</th>
                                <SH col="mode" ch="Mode" />
                                <SH col="amount" ch="Amount" />
                                <SH col="status" ch="Status" />
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {paginated.map((t, i) => {
                                    const st = ST_CFG[t.status];
                                    const exp = expandId === t.id;
                                    return (
                                        <React.Fragment key={t.id}>
                                            <tr
                                                onClick={() => setExpandId(exp ? null : t.id)}
                                                className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors',
                                                    exp ? 'bg-indigo-50/40 dark:bg-indigo-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                                <td className="pl-4">
                                                    <div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600' : 'text-slate-300')}>
                                                        {exp ? <ChevronUp size={10} /> : <ChevronRight size={10} />}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] font-bold font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap">{t.id}</span>
                                                    <p className="text-[9px] text-slate-400 mt-0.5">{t.purpose}</p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{t.date}</p>
                                                    <p className="text-[10px] text-slate-400">{t.time}</p>
                                                </td>
                                                <td className="px-4 py-3 max-w-[200px]">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{t.fromName}</p>
                                                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                                        <ArrowRight size={9} className="text-indigo-400 flex-shrink-0" />
                                                        <span className="truncate">{t.toName} · {t.toBank}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-1.5 text-[10px] font-bold" style={{ color: MODE_COLORS[t.mode] }}>
                                                        {MODE_ICON[t.mode]}{t.mode}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(t.amount)}</p>
                                                    {t.fee > 0 && <p className="text-[9px] text-slate-400">Fee: ₹{t.fee}</p>}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full', t.status === 'Processing' ? 'animate-pulse' : '', st.dot)} />
                                                        {t.status}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button onClick={e => { e.stopPropagation(); setExpandId(exp ? null : t.id); }}
                                                        className={cn('flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors',
                                                            exp ? 'bg-indigo-600 text-white' : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100')}>
                                                        <Eye size={10} /> {exp ? 'Hide' : 'Details'}
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr className="border-b border-slate-50 dark:border-neutral-800/60">
                                                <td colSpan={8} className="p-0">
                                                    <AnimatePresence>
                                                        {exp && (
                                                            <div className="overflow-hidden">
                                                                <div className="px-5 py-4 bg-gradient-to-r from-indigo-50/40 to-slate-50/40 dark:from-indigo-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800">
                                                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                                                                        {[
                                                                            { label: 'Transfer ID', value: t.id, mono: true },
                                                                            { label: 'Reference', value: t.ref, mono: true },
                                                                            { label: 'Date & Time', value: `${t.date} ${t.time}` },
                                                                            { label: 'Mode', value: t.mode },
                                                                            { label: 'From Account', value: t.fromAcc, mono: true },
                                                                            { label: 'From Name', value: t.fromName },
                                                                            { label: 'To Account', value: t.toAcc, mono: true },
                                                                            { label: 'To Name', value: t.toName },
                                                                            { label: 'Destination Bank', value: t.toBank },
                                                                            { label: 'Purpose', value: t.purpose },
                                                                            { label: 'Transaction Fee', value: t.fee ? `₹${t.fee}` : 'Free' },
                                                                            { label: 'Remarks', value: t.remarks || '—' },
                                                                        ].map(f => (
                                                                            <div key={f.label}>
                                                                                <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p>
                                                                                <p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">
                                                                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"><Eye size={10} /> Receipt</button>
                                                                        {t.status === 'Failed' && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"><RefreshCw size={10} /> Retry</button>}
                                                                        {(t.status === 'Pending' || t.status === 'Processing') && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"><X size={10} /> Cancel</button>}
                                                                        <button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors"><ChevronUp size={10} /> Collapse</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </AnimatePresence>
                                                </td>
                                            </tr>
                                        </React.Fragment>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><Send size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No transfers found</p></div>}
                </div>

                {pages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p>
                        <div className="flex items-center gap-1.5">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>
                            {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
