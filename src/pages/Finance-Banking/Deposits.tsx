import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, Download, Filter, ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight,
    RefreshCw, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight,
    TrendingUp, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle,
    PiggyBank, ArrowRight, BarChart3, Layers
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────
type DepType = 'Cash' | 'Cheque' | 'NEFT Credit' | 'RTGS Credit' | 'UPI Credit' | 'IMPS Credit' | 'Interest' | 'Dividend';
type DepStatus = 'Credited' | 'Pending' | 'Failed' | 'Under Clearance';
type DepAcc = 'Savings' | 'Current' | 'FD' | 'RD' | 'Salary';

interface Deposit {
    id: string; date: string; time: string; accNo: string; accType: DepAcc;
    holderName: string; amount: number; type: DepType; status: DepStatus;
    ref: string; branch: string; remarks: string; instrument?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DATA: Deposit[] = [
    { id: 'DEP-10001', date: '2026-03-02', time: '10:22', accNo: 'SB1023847', accType: 'Savings', holderName: 'Priya Mehta', amount: 85000, type: 'NEFT Credit', status: 'Credited', ref: 'NEFT2603021022', branch: 'Bandra West', remarks: 'Salary credit — Infosys Ltd' },
    { id: 'DEP-10002', date: '2026-03-02', time: '09:45', accNo: 'CR4892310', accType: 'Current', holderName: 'Rajan Industries', amount: 500000, type: 'RTGS Credit', status: 'Credited', ref: 'RTGS2603020945', branch: 'Fort Branch', remarks: 'Client advance payment' },
    { id: 'DEP-10003', date: '2026-03-02', time: '09:10', accNo: 'SB3847291', accType: 'Savings', holderName: 'Kamla Devi', amount: 20000, type: 'Cash', status: 'Credited', ref: 'CDN2603020910', branch: 'Andheri East', remarks: 'Counter cash deposit', instrument: 'Cash Bundle - ₹500×40' },
    { id: 'DEP-10004', date: '2026-03-02', time: '08:30', accNo: 'FD2847109', accType: 'FD', holderName: 'Arvind Shah', amount: 1000000, type: 'RTGS Credit', status: 'Credited', ref: 'RTGS2603020830', branch: 'Nariman Point', remarks: 'FD renewal — 1 year term' },
    { id: 'DEP-10005', date: '2026-03-01', time: '22:05', accNo: 'SA9201847', accType: 'Salary', holderName: 'TechStar Solutions', amount: 250000, type: 'NEFT Credit', status: 'Credited', ref: 'NEFT2603012205', branch: 'Powai', remarks: 'Bulk salary disbursement' },
    { id: 'DEP-10006', date: '2026-03-01', time: '19:30', accNo: 'SB2934810', accType: 'Savings', holderName: 'Deepak Kulkarni', amount: 5500, type: 'UPI Credit', status: 'Credited', ref: 'UPI2603011930', branch: 'Online', remarks: 'UPI payment received' },
    { id: 'DEP-10007', date: '2026-03-01', time: '17:00', accNo: 'RD2847109', accType: 'RD', holderName: 'Arvind Shah', amount: 10000, type: 'Nach', status: 'Credited', ref: 'NACH260301RD', branch: 'Online', remarks: 'Monthly RD installment', instrument: 'NACH Auto-debit' } as any,
    { id: 'DEP-10008', date: '2026-03-01', time: '14:30', accNo: 'SB1023847', accType: 'Savings', holderName: 'Priya Mehta', amount: 22000, type: 'Cheque', status: 'Under Clearance', ref: 'CHQ2603011430', branch: 'Bandra West', remarks: 'Rent cheque deposit', instrument: 'Cheque #092841 — PNB' },
    { id: 'DEP-10009', date: '2026-03-01', time: '12:00', accNo: 'CR5920183', accType: 'Current', holderName: 'Global Traders Ltd', amount: 180000, type: 'NEFT Credit', status: 'Credited', ref: 'NEFT2603011200', branch: 'Fort Branch', remarks: 'Export proceeds credit' },
    { id: 'DEP-10010', date: '2026-03-01', time: '10:00', accNo: 'FD2847109', accType: 'FD', holderName: 'Arvind Shah', amount: 4583, type: 'Interest', status: 'Credited', ref: 'INT2603010001', branch: 'System', remarks: 'FD quarterly interest credit' },
    { id: 'DEP-10011', date: '2026-02-28', time: '23:44', accNo: 'NR1029384', accType: 'Savings', holderName: 'Sunita Rao', amount: 75000, type: 'IMPS Credit', status: 'Credited', ref: 'IMPS2602282344', branch: 'Online', remarks: 'Medical emergency credit' },
    { id: 'DEP-10012', date: '2026-02-28', time: '18:00', accNo: 'SB6310928', accType: 'Savings', holderName: 'Neha Sharma', amount: 12000, type: 'Cash', status: 'Credited', ref: 'CDN2602281800', branch: 'Juhu Branch', remarks: 'Household cash deposit', instrument: 'Cash Bundle - ₹100×120' },
    { id: 'DEP-10013', date: '2026-02-28', time: '15:30', accNo: 'SA9201847', accType: 'Salary', holderName: 'Mohan Patel', amount: 72000, type: 'NEFT Credit', status: 'Failed', ref: 'NEFT2602281530', branch: 'Powai', remarks: 'Salary — routing error' },
    { id: 'DEP-10014', date: '2026-02-28', time: '11:00', accNo: 'CR4892310', accType: 'Current', holderName: 'Rajan Industries', amount: 280000, type: 'Cheque', status: 'Under Clearance', ref: 'CHQ2602281100', branch: 'Fort Branch', remarks: 'Supplier cheque', instrument: 'Cheque #019283 — AXIS' },
    { id: 'DEP-10015', date: '2026-02-27', time: '09:00', accNo: 'SB3847291', accType: 'Savings', holderName: 'Kamla Devi', amount: 1250, type: 'Dividend', status: 'Credited', ref: 'DVD2602270900', branch: 'System', remarks: 'HDFC Bank dividend credit' },
    { id: 'DEP-10016', date: '2026-02-27', time: '08:30', accNo: 'JT8472910', accType: 'Savings', holderName: 'Ramesh & Sunita Kumar', amount: 35000, type: 'IMPS Credit', status: 'Pending', ref: 'IMPS2602270830', branch: 'Online', remarks: 'Joint account credit' },
    { id: 'DEP-10017', date: '2026-02-26', time: '16:00', accNo: 'FD2847109', accType: 'FD', holderName: 'Arvind Shah', amount: 500000, type: 'Cash', status: 'Credited', ref: 'CDN2602261600', branch: 'Nariman Point', remarks: 'FD new booking cash', instrument: 'Cash Bundle - ₹2000×250' },
    { id: 'DEP-10018', date: '2026-02-26', time: '14:20', accNo: 'SC1029384', accType: 'Current', holderName: 'Mohan Patel', amount: 95000, type: 'RTGS Credit', status: 'Credited', ref: 'RTGS2602261420', branch: 'Online', remarks: 'Business payment received' },
];

const TYPE_COLORS: Partial<Record<DepType | string, string>> = {
    'Cash': '#10b981', 'Cheque': '#f59e0b', 'NEFT Credit': '#6366f1',
    'RTGS Credit': '#8b5cf6', 'UPI Credit': '#14b8a6', 'IMPS Credit': '#06b6d4',
    'Interest': '#f97316', 'Dividend': '#ec4899', 'NACH': '#64748b',
};
const TYPE_ICON: Partial<Record<DepType | string, React.ReactNode>> = {
    'Cash': <Banknote size={11} />, 'Cheque': <FileText size={11} />, 'NEFT Credit': <Landmark size={11} />,
    'RTGS Credit': <Landmark size={11} />, 'UPI Credit': <Smartphone size={11} />, 'IMPS Credit': <CreditCard size={11} />,
    'Interest': <PiggyBank size={11} />, 'Dividend': <TrendingUp size={11} />, 'NACH': <RefreshCw size={11} />,
};
const ST_CFG: Record<DepStatus, { badge: string; dot: string }> = {
    'Credited': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Pending': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400 animate-pulse' },
    'Failed': { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' },
    'Under Clearance': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400 animate-pulse' },
};

const TREND = [
    { day: '24 Feb', cash: 3, cheque: 2, neft: 5, rtgs: 1, upi: 4, int: 1, amt: 62 },
    { day: '25 Feb', cash: 4, cheque: 1, neft: 6, rtgs: 2, upi: 6, int: 1, amt: 88 },
    { day: '26 Feb', cash: 2, cheque: 3, neft: 4, rtgs: 2, upi: 3, int: 0, amt: 71 },
    { day: '27 Feb', cash: 5, cheque: 2, neft: 5, rtgs: 1, upi: 5, int: 2, amt: 95 },
    { day: '28 Feb', cash: 3, cheque: 3, neft: 6, rtgs: 2, upi: 7, int: 1, amt: 108 },
    { day: '01 Mar', cash: 4, cheque: 2, neft: 7, rtgs: 1, upi: 8, int: 1, amt: 122 },
    { day: '02 Mar', cash: 3, cheque: 2, neft: 4, rtgs: 2, upi: 3, int: 1, amt: 58 },
];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold text-slate-800 dark:text-white">{p.value}</span></div>)}
    </div>;
};

// ─── New Deposit Form ─────────────────────────────────────────────────────────
function NewDepositForm({ onSubmit }: { onSubmit: (d: Deposit) => void }) {
    const [depType, setDepType] = useState<DepType>('Cash');
    const [accNo, setAccNo] = useState('');
    const [accType, setAccType] = useState<DepAcc>('Savings');
    const [holder, setHolder] = useState('');
    const [amount, setAmount] = useState('');
    const [branch, setBranch] = useState('');
    const [remarks, setRemarks] = useState('');
    // type-specific
    const [chequeNo, setChequeNo] = useState('');
    const [chequeBank, setChequeBank] = useState('');
    const [upiId, setUpiId] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [fromAcc, setFromAcc] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [success, setSuccess] = useState(false);

    const allTypes: DepType[] = ['Cash', 'Cheque', 'NEFT Credit', 'RTGS Credit', 'UPI Credit', 'IMPS Credit'];
    const accTypes: DepAcc[] = ['Savings', 'Current', 'FD', 'RD', 'Salary'];
    const branches = ['Bandra West', 'Fort Branch', 'Andheri East', 'Nariman Point', 'Powai', 'Juhu Branch', 'Dadar', 'Thane', 'Borivali', 'Online'];
    const banks = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Bank', 'Yes Bank', 'PNB', 'Bank of Baroda'];

    const typeInfo: Record<DepType, { color: string; desc: string; status: DepStatus }> = {
        'Cash': { color: '#10b981', desc: 'Instant credit on counting', status: 'Credited' },
        'Cheque': { color: '#f59e0b', desc: '2–3 working days clearance', status: 'Under Clearance' },
        'NEFT Credit': { color: '#6366f1', desc: 'Same/next banking day', status: 'Credited' },
        'RTGS Credit': { color: '#8b5cf6', desc: 'Instant · Min ₹2L required', status: 'Credited' },
        'UPI Credit': { color: '#14b8a6', desc: 'Instant · 24×7', status: 'Credited' },
        'IMPS Credit': { color: '#06b6d4', desc: 'Instant · 24×7', status: 'Credited' },
        'Interest': { color: '#f97316', desc: 'System generated', status: 'Credited' },
        'Dividend': { color: '#ec4899', desc: 'System generated', status: 'Credited' },
    };

    const reset = () => {
        setAccNo(''); setHolder(''); setAmount(''); setBranch(''); setRemarks('');
        setChequeNo(''); setChequeBank(''); setUpiId(''); setIfsc(''); setFromAcc('');
        setErrors({});
    };

    const validate = () => {
        const e: Record<string, string> = {};
        if (!accNo.trim()) e.accNo = 'Account number required';
        if (!holder.trim()) e.holder = 'Account holder name required';
        if (!branch) e.branch = 'Select branch';
        const amt = parseFloat(amount);
        if (!amount || isNaN(amt) || amt <= 0) e.amount = 'Enter valid amount';
        if (depType === 'RTGS Credit' && amt < 200000) e.amount = 'RTGS minimum is ₹2,00,000';
        if (depType === 'Cheque') {
            if (!chequeNo.trim()) e.chequeNo = 'Cheque number required';
            if (!chequeBank) e.chequeBank = 'Select issuing bank';
        }
        if (depType === 'UPI Credit' && !upiId.trim()) e.upiId = 'UPI ID required';
        if ((depType === 'NEFT Credit' || depType === 'RTGS Credit' || depType === 'IMPS Credit') && !ifsc.trim()) e.ifsc = 'IFSC required';
        if ((depType === 'NEFT Credit' || depType === 'RTGS Credit' || depType === 'IMPS Credit') && !fromAcc.trim()) e.fromAcc = 'Sender account required';
        return e;
    };

    const handleSubmit = () => {
        const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
        const now = new Date();
        const instrument = depType === 'Cash' ? `Cash · ₹${parseFloat(amount).toLocaleString('en-IN')}`
            : depType === 'Cheque' ? `Cheque #${chequeNo} — ${chequeBank}`
                : depType === 'UPI Credit' ? upiId
                    : fromAcc ? `From: ${fromAcc} · IFSC: ${ifsc}` : undefined;
        const dep: Deposit = {
            id: `DEP-${10100 + Math.floor(Math.random() * 900)}`,
            date: now.toISOString().split('T')[0],
            time: now.toTimeString().slice(0, 5),
            accNo, accType, holderName: holder, amount: parseFloat(amount),
            type: depType, status: typeInfo[depType].status,
            ref: `${depType.replace(' ', '').toUpperCase()}${Date.now()}`.slice(0, 18),
            branch, remarks, instrument,
        };
        onSubmit(dep);
        setSuccess(true);
        setTimeout(() => { setSuccess(false); reset(); }, 3000);
    };

    const inp = (err?: string) => cn('w-full px-3 py-2.5 text-sm rounded-xl border bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all', err ? 'border-rose-400 focus:ring-rose-400/30' : 'border-slate-200 dark:border-neutral-700 focus:ring-emerald-400/30 focus:border-emerald-400');
    const Fld = ({ label, err, ch }: { label: string; err?: string; ch: React.ReactNode }) => (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}{err && <span className="text-rose-500 ml-1">*</span>}</label>
            {ch}
            {err && <p className="text-[10px] text-rose-500 flex items-center gap-1"><AlertTriangle size={9} />{err}</p>}
        </div>
    );

    if (success) return (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-emerald-600" />
            </div>
            <p className="text-base font-bold text-slate-800 dark:text-white">Deposit Recorded!</p>
            <p className="text-xs text-slate-400 text-center">{depType} of ₹{parseFloat(amount).toLocaleString('en-IN')} has been queued for account <span className="font-mono font-bold">{accNo}</span>.</p>
        </div>
    );

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* ── Left: Form ──────────────────────────────── */}
            <div className="lg:col-span-2 p-6 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-neutral-800 space-y-5">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm" style={{ background: `linear-gradient(135deg,${typeInfo[depType].color},${typeInfo[depType].color}bb)` }}>
                        <Banknote size={16} className="text-white" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Record New Deposit</p>
                        <p className="text-[11px] text-slate-400">Select type · Fill account · Confirm amount</p>
                    </div>
                </div>

                {/* Type selector */}
                <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Deposit Channel</p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {allTypes.map(t => (
                            <button key={t} onClick={() => { setDepType(t); setErrors({}); reset(); }}
                                className={cn('flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 text-[9px] font-bold transition-all text-center',
                                    depType === t ? 'text-white shadow-sm' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:border-slate-300 bg-white dark:bg-neutral-800')}
                                style={depType === t ? { borderColor: typeInfo[t].color, background: typeInfo[t].color } : {}}>
                                <span style={depType !== t ? { color: typeInfo[t].color } : {}}>{TYPE_ICON[t] || <Banknote size={11} />}</span>
                                {t.replace(' Credit', '')}
                            </button>
                        ))}
                    </div>
                    <div className="mt-2 px-3 py-2 rounded-xl text-[10px] font-medium flex items-center gap-2" style={{ background: `${typeInfo[depType].color}15`, color: typeInfo[depType].color }}>
                        <Clock size={11} />{typeInfo[depType].desc}
                        {parseFloat(amount) > 0 && <span className="ml-auto font-black">= ₹{parseFloat(amount).toLocaleString('en-IN')}</span>}
                    </div>
                </div>

                {/* Account Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Fld label="Account Number" err={errors.accNo} ch={<input value={accNo} onChange={e => setAccNo(e.target.value)} placeholder="Account no." className={inp(errors.accNo)} />} />
                    <Fld label="Account Type" ch={<select value={accType} onChange={e => setAccType(e.target.value as DepAcc)} className={inp()}>{accTypes.map(a => <option key={a}>{a}</option>)}</select>} />
                    <Fld label="Account Holder Name" err={errors.holder} ch={<input value={holder} onChange={e => setHolder(e.target.value)} placeholder="Full name" className={inp(errors.holder)} />} />
                    <Fld label="Branch" err={errors.branch} ch={<select value={branch} onChange={e => setBranch(e.target.value)} className={inp(errors.branch)}><option value="">Select branch…</option>{branches.map(b => <option key={b}>{b}</option>)}</select>} />
                </div>

                {/* Type-specific fields */}
                <AnimatePresence mode="wait">
                    {depType === 'Cheque' && (
                        <div key="chq" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Fld label="Cheque Number" err={errors.chequeNo} ch={<input value={chequeNo} onChange={e => setChequeNo(e.target.value)} placeholder="6-digit cheque no." maxLength={6} className={inp(errors.chequeNo)} />} />
                            <Fld label="Issuing Bank" err={errors.chequeBank} ch={<select value={chequeBank} onChange={e => setChequeBank(e.target.value)} className={inp(errors.chequeBank)}><option value="">Select bank…</option>{banks.map(b => <option key={b}>{b}</option>)}</select>} />
                            <div className="sm:col-span-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800 flex items-start gap-2">
                                <AlertTriangle size={12} className="text-amber-500 flex-shrink-0 mt-0.5" />
                                <p className="text-[11px] text-amber-700 dark:text-amber-400">Cheque deposits are subject to <strong>2–3 working day clearance</strong>. Funds will be on hold until cleared.</p>
                            </div>
                        </div>
                    )}
                    {depType === 'UPI Credit' && (
                        <div key="upi">
                            <Fld label="Sender UPI ID" err={errors.upiId} ch={<div className="relative"><Smartphone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" /><input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="sender@upi" className={cn(inp(errors.upiId), 'pl-8 font-mono')} />{upiId.includes('@') && <CheckCircle2 size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-500" />}</div>} />
                        </div>
                    )}
                    {(depType === 'NEFT Credit' || depType === 'RTGS Credit' || depType === 'IMPS Credit') && (
                        <div key="bank" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Fld label="Sender Account" err={errors.fromAcc} ch={<input value={fromAcc} onChange={e => setFromAcc(e.target.value)} placeholder="Sender account no." className={inp(errors.fromAcc)} />} />
                            <Fld label="Sender IFSC" err={errors.ifsc} ch={<input value={ifsc} onChange={e => setIfsc(e.target.value.toUpperCase())} placeholder="e.g. HDFC0001234" maxLength={11} className={cn(inp(errors.ifsc), 'font-mono tracking-wider')} />} />
                        </div>
                    )}
                </AnimatePresence>

                {/* Amount + Remarks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Fld label="Deposit Amount (₹)" err={errors.amount} ch={<div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span><input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className={cn(inp(errors.amount), 'pl-7')} /></div>} />
                    <Fld label="Remarks" ch={<input value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Optional note…" className={inp()} />} />
                </div>

                <button onClick={handleSubmit}
                    className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl text-white shadow-sm transition-all hover:shadow-md active:scale-[0.99]"
                    style={{ background: `linear-gradient(135deg,${typeInfo[depType].color},${typeInfo[depType].color}bb)`, boxShadow: `0 4px 14px ${typeInfo[depType].color}30` }}>
                    <Banknote size={14} /> Record {depType} Deposit →
                </button>
            </div>

            {/* ── Right: Info Panel ────────────────────────── */}
            <div className="p-5 bg-gradient-to-b from-slate-50 to-white dark:from-neutral-800/40 dark:to-neutral-900 flex flex-col gap-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Channel Guide</p>
                <div className="space-y-2">
                    {allTypes.map(t => (
                        <div key={t} className={cn('flex items-center justify-between px-3 py-2.5 rounded-xl transition-all', depType === t ? 'bg-white dark:bg-neutral-800 shadow-sm border border-slate-100 dark:border-neutral-700' : 'opacity-50')}>
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-lg flex items-center justify-center" style={{ background: `${typeInfo[t].color}20`, color: typeInfo[t].color }}>{TYPE_ICON[t] || <Banknote size={9} />}</div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{t}</p>
                                    <p className="text-[9px] text-slate-400">{typeInfo[t].desc}</p>
                                </div>
                            </div>
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: typeInfo[t].color }} />
                        </div>
                    ))}
                </div>

                <div className="border-t border-slate-100 dark:border-neutral-700 pt-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Deposit Status</p>
                    <div className="space-y-1.5">
                        {([['Credited', 'Immediate credit', 'bg-emerald-500'], ['Under Clearance', '2–3 days', 'bg-sky-400'], ['Pending', 'Processing', 'bg-amber-400']] as const).map(([s, d, c]) => (
                            <div key={s} className="flex items-center gap-2">
                                <div className={cn('w-2 h-2 rounded-full flex-shrink-0', c)} />
                                <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">{s}</p>
                                <p className="text-[9px] text-slate-400 ml-auto">{d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const PAGE_SIZE = 8;

export default function Deposits() {
    const [showForm, setShowForm] = useState(false);
    const [deposits, setDeposits] = useState<Deposit[]>(DATA);
    const [search, setSearch] = useState('');
    const [typeF, setTypeF] = useState('All');
    const [statusF, setStatusF] = useState('All');
    const [accTypeF, setAccTypeF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null);
    const [page, setPage] = useState(1);

    const handleNewDeposit = (dep: Deposit) => {
        setDeposits(prev => [dep, ...prev]);
        setShowForm(false);
    };

    const kpis = useMemo(() => {
        const total = deposits.length;
        const vol = deposits.reduce((s, d) => s + d.amount, 0);
        const cred = deposits.filter(d => d.status === 'Credited').length;
        const fail = deposits.filter(d => d.status === 'Failed').length;
        const pend = deposits.filter(d => d.status === 'Pending' || d.status === 'Under Clearance').length;
        const cash = deposits.filter(d => d.type === 'Cash').reduce((s, d) => s + d.amount, 0);
        const chq = deposits.filter(d => d.type === 'Cheque').reduce((s, d) => s + d.amount, 0);
        const neft = deposits.filter(d => d.type === 'NEFT Credit').reduce((s, d) => s + d.amount, 0);
        const hv = deposits.filter(d => d.amount >= 500000).length;
        const avg = Math.round(vol / total);
        return { total, vol, cred, fail, pend, cash, chq, neft, hv, avg, rate: Math.round(cred / total * 100) };
    }, [deposits]);

    const typeDist = useMemo(() => {
        const types = [...new Set(deposits.map(d => d.type))];
        return types.map(t => ({ name: t, value: deposits.filter(d => d.type === t).length, color: TYPE_COLORS[t] || '#94a3b8', vol: deposits.filter(d => d.type === t).reduce((s, d) => s + d.amount, 0) }));
    }, [deposits]);

    const accDist = useMemo(() => {
        const types = ['Savings', 'Current', 'FD', 'RD', 'Salary'] as DepAcc[];
        const cols = ['#6366f1', '#10b981', '#f59e0b', '#14b8a6', '#f97316'];
        return types.map((t, i) => ({ name: t, value: deposits.filter(d => d.accType === t).reduce((s, d) => s + d.amount, 0), color: cols[i] }));
    }, [deposits]);

    const filtered = useMemo(() => {
        let d = deposits.filter(dep => {
            const q = search.toLowerCase();
            const mQ = !q || dep.id.toLowerCase().includes(q) || dep.holderName.toLowerCase().includes(q) || dep.accNo.toLowerCase().includes(q) || dep.ref.toLowerCase().includes(q);
            const mT = typeF === 'All' || dep.type === typeF;
            const mS = statusF === 'All' || dep.status === statusF;
            const mA = accTypeF === 'All' || dep.accType === accTypeF;
            return mQ && mT && mS && mA;
        });
        d.sort((a, b) => {
            if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
            const av = (a as any)[sort.col]; const bv = (b as any)[sort.col];
            const as2 = typeof av === 'string' ? av.toLowerCase() : av;
            const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv;
            return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1);
        });
        return d;
    }, [deposits, search, typeF, statusF, accTypeF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => (
        <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap"
            onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}>
            <div className="flex items-center gap-1">{ch}
                {sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-emerald-500" /> : <ChevronDown size={10} className="text-emerald-500" /> : <ChevronDown size={10} className="text-slate-300" />}
            </div>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                            <PiggyBank size={18} className="text-emerald-600 dark:text-emerald-400" />
                        </div>
                        Deposits
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Cash · Cheque · NEFT · RTGS · UPI · Interest — All incoming credits · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setShowForm(v => !v)} className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors', showForm ? 'bg-slate-100 dark:bg-neutral-800 text-slate-600' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200 dark:shadow-none')}>
                        {showForm ? <><X size={13} /> Cancel</> : <><Banknote size={13} /> New Deposit</>}
                    </button>
                </div>
            </div>

            {/* New Deposit Form Panel */}
            <AnimatePresence>
                {showForm && (
                    <div className="overflow-hidden">
                        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 shadow-lg shadow-emerald-100/40 dark:shadow-none overflow-hidden">
                            <NewDepositForm onSubmit={handleNewDeposit} />
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Deposits', value: kpis.total, sub: 'All channels', icon: <Layers size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: '+12%', up: true },
                    { label: 'Total Volume', value: fmt(kpis.vol), sub: 'Incoming funds', icon: <TrendingUp size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: '+8.4%', up: true },
                    { label: 'Success Rate', value: `${kpis.rate}%`, sub: `${kpis.cred} credited`, icon: <CheckCircle2 size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'Healthy', up: true },
                    { label: 'Under Clearance', value: kpis.pend, sub: 'Awaiting credit', icon: <Clock size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: 'Watch', up: false },
                    { label: 'Cash Deposits', value: fmt(kpis.cash), sub: 'Over counter', icon: <Banknote size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: '+5.1%', up: true },
                    { label: 'Cheque Clearance', value: fmt(kpis.chq), sub: 'In pipeline', icon: <FileText size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: '2 items', up: false },
                    { label: 'High Value', value: kpis.hv, sub: '≥ ₹5L deposits', icon: <BarChart3 size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Monitored', up: false },
                    { label: 'Avg Deposit', value: fmt(kpis.avg), sub: 'Per transaction', icon: <ArrowRight size={17} />, color: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-300', trend: 'Stable', up: true },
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

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Trend Area Chart */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Deposit Volume Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily deposit count by channel — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>
                                {[['cash', '#10b981'], ['cheque', '#f59e0b'], ['neft', '#6366f1'], ['rtgs', '#8b5cf6'], ['upi', '#14b8a6']].map(([k, c]) => (
                                    <linearGradient key={k} id={`g${k}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={c} stopOpacity={0.2} />
                                        <stop offset="95%" stopColor={c} stopOpacity={0} />
                                    </linearGradient>
                                ))}
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="neft" name="NEFT" stroke="#6366f1" strokeWidth={2} fill="url(#gneft)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="upi" name="UPI" stroke="#14b8a6" strokeWidth={2} fill="url(#gupi)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="cash" name="Cash" stroke="#10b981" strokeWidth={2} fill="url(#gcash)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="cheque" name="Cheque" stroke="#f59e0b" strokeWidth={2} fill="url(#gcheque)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="rtgs" name="RTGS" stroke="#8b5cf6" strokeWidth={2} fill="url(#grtgs)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                        {[['NEFT', '#6366f1'], ['UPI', '#14b8a6'], ['Cash', '#10b981'], ['Cheque', '#f59e0b'], ['RTGS', '#8b5cf6']].map(([n, c]) => (
                            <div key={n} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-500">{n}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Type Distribution */}
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Deposit Type</p>
                    <p className="text-[11px] text-slate-400 mb-3">Count distribution</p>
                    <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={typeDist} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">
                                {typeDist.map((_, i) => <Cell key={i} fill={typeDist[i].color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any, _: any, p: any) => [`${v} deposits · ${fmt(p.payload.vol)}`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">
                        {typeDist.map(d => (
                            <div key={d.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{d.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-neutral-800 w-14 overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${(d.value / deposits.length) * 100}%`, background: d.color }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 w-4 text-right">{d.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Daily Amount Bar */}
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Daily Deposit Amount (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total incoming value per day</p>
                    <ResponsiveContainer width="100%" height={160}>
                        <BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={22}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} />
                            <Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} />
                            <Bar isAnimationActive={false} dataKey="amt" name="Amount" radius={[6, 6, 0, 0]}
                                fill="url(#barGrad)" />
                            <defs>
                                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.5} />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Account Type Volume */}
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Volume by Account Type</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total deposit value per account category</p>
                    <div className="space-y-3 mt-2">
                        {accDist.sort((a, b) => b.value - a.value).map(d => (
                            <div key={d.name}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{d.name}</span>
                                    <span className="text-[11px] font-black text-slate-800 dark:text-white">{fmt(d.value)}</span>
                                </div>
                                <div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden">
                                    <div style={{ width: `${(d.value / accDist.reduce((s, dd) => s + dd.value, 0)) * 100}%` }}
                                        className="h-full rounded-full" style={{ background: d.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Deposit Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Filters */}
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, name, account, reference…"
                                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30" />
                        </div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} deposits</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {['All', 'Cash', 'Cheque', 'NEFT Credit', 'RTGS Credit', 'UPI Credit', 'Interest'].map(t => (
                            <button key={t} onClick={() => { setTypeF(t); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    typeF === t ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {t}
                            </button>
                        ))}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Credited', 'Pending', 'Under Clearance', 'Failed'].map(s => (
                            <button key={s} onClick={() => { setStatusF(s); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    statusF === s ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {s}
                            </button>
                        ))}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Acct:</span>
                        {['All', 'Savings', 'Current', 'FD', 'RD', 'Salary'].map(a => (
                            <button key={a} onClick={() => { setAccTypeF(a); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    accTypeF === a ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>
                                {a}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                <th className="w-8" />
                                <SH col="id" ch="Deposit ID" />
                                <SH col="date" ch="Date" />
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Holder</th>
                                <SH col="type" ch="Type" />
                                <SH col="accType" ch="Acct Type" />
                                <SH col="amount" ch="Amount" />
                                <SH col="status" ch="Status" />
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {paginated.map((dep, i) => {
                                    const st = ST_CFG[dep.status];
                                    const exp = expandId === dep.id;
                                    const tc = TYPE_COLORS[dep.type] || '#94a3b8';
                                    return (
                                        <React.Fragment key={dep.id}>
                                            <tr
                                                onClick={() => setExpandId(exp ? null : dep.id)}
                                                className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors',
                                                    exp ? 'bg-emerald-50/40 dark:bg-emerald-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                                <td className="pl-4">
                                                    <div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'text-slate-300')}>
                                                        {exp ? <ChevronUp size={10} /> : <ChevronRight size={10} />}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] font-bold font-mono text-emerald-600 dark:text-emerald-400 whitespace-nowrap">{dep.id}</span>
                                                    <p className="text-[9px] text-slate-400 mt-0.5 font-mono">{dep.accNo}</p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{dep.date}</p>
                                                    <p className="text-[10px] text-slate-400">{dep.time}</p>
                                                </td>
                                                <td className="px-4 py-3 max-w-[160px]">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{dep.holderName}</p>
                                                    <p className="text-[9px] text-slate-400">{dep.branch}</p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap" style={{ color: tc }}>
                                                        {TYPE_ICON[dep.type]}{dep.type}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300">{dep.accType}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(dep.amount)}</p>
                                                    {dep.amount >= 500000 && <p className="text-[9px] text-rose-500 font-bold">High Value ⚑</p>}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />
                                                        {dep.status}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button onClick={e => { e.stopPropagation(); setExpandId(exp ? null : dep.id); }}
                                                        className={cn('flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors',
                                                            exp ? 'bg-emerald-600 text-white' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100')}>
                                                        <Eye size={10} />{exp ? 'Hide' : 'Details'}
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr className="border-b border-slate-50 dark:border-neutral-800/60">
                                                <td colSpan={9} className="p-0">
                                                    <AnimatePresence>
                                                        {exp && (
                                                            <div className="overflow-hidden">
                                                                <div className="px-5 py-4 bg-gradient-to-r from-emerald-50/40 to-slate-50/40 dark:from-emerald-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800">
                                                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                                                                        {[
                                                                            { label: 'Deposit ID', value: dep.id, mono: true },
                                                                            { label: 'Reference No.', value: dep.ref, mono: true },
                                                                            { label: 'Date & Time', value: `${dep.date} ${dep.time}` },
                                                                            { label: 'Deposit Type', value: dep.type },
                                                                            { label: 'Account No.', value: dep.accNo, mono: true },
                                                                            { label: 'Account Type', value: dep.accType },
                                                                            { label: 'Holder Name', value: dep.holderName },
                                                                            { label: 'Branch', value: dep.branch },
                                                                            { label: 'Amount', value: fmt(dep.amount) },
                                                                            { label: 'Status', value: dep.status },
                                                                            { label: 'Instrument', value: (dep as any).instrument || '—' },
                                                                            { label: 'Remarks', value: dep.remarks },
                                                                        ].map(f => (
                                                                            <div key={f.label}>
                                                                                <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p>
                                                                                <p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">
                                                                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"><Eye size={10} /> Receipt</button>
                                                                        {dep.status === 'Failed' && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"><RefreshCw size={10} /> Retry</button>}
                                                                        {dep.amount >= 500000 && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600"><AlertCircle size={10} /> High Value — RBI compliant</span>}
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
                    {filtered.length === 0 && <div className="py-16 text-center"><PiggyBank size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No deposits found</p></div>}
                </div>

                {pages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p>
                        <div className="flex items-center gap-1.5">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>
                            {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
