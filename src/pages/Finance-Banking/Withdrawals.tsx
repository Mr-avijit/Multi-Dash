import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight, RefreshCw, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight, TrendingDown, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle, ArrowRight, BarChart3, Layers, Send, Zap, Building2, ShieldAlert, LogOut } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type WType = 'ATM' | 'Cash Counter' | 'NEFT Debit' | 'RTGS Debit' | 'UPI Debit' | 'IMPS Debit' | 'Cheque' | 'Auto Debit';
type WStatus = 'Processed' | 'Pending' | 'Failed' | 'Reversed';
type WAccType = 'Savings' | 'Current' | 'FD' | 'RD' | 'Salary';
interface Withdrawal { id: string; date: string; time: string; accNo: string; accType: WAccType; holderName: string; amount: number; type: WType; status: WStatus; ref: string; branch: string; remarks: string; instrument?: string; }

const MOCK: Withdrawal[] = [
    { id: 'WDL-20001', date: '2026-03-02', time: '11:00', accNo: 'SB1023847', accType: 'Savings', holderName: 'Priya Mehta', amount: 15000, type: 'ATM', status: 'Processed', ref: 'ATM2603021100', branch: 'Bandra ATM', remarks: 'ATM withdrawal — SBI ATM', instrument: 'ATM Card ****2847' },
    { id: 'WDL-20002', date: '2026-03-02', time: '10:30', accNo: 'CR4892310', accType: 'Current', holderName: 'Rajan Industries', amount: 750000, type: 'RTGS Debit', status: 'Processed', ref: 'RTGS2603021030', branch: 'Fort Branch', remarks: 'Vendor payment — bulk order' },
    { id: 'WDL-20003', date: '2026-03-02', time: '09:55', accNo: 'SB3847291', accType: 'Savings', holderName: 'Kamla Devi', amount: 8000, type: 'Cash Counter', status: 'Processed', ref: 'CDW2603020955', branch: 'Andheri East', remarks: 'Counter cash withdrawal' },
    { id: 'WDL-20004', date: '2026-03-02', time: '09:15', accNo: 'SA9201847', accType: 'Salary', holderName: 'Mohan Patel', amount: 25000, type: 'NEFT Debit', status: 'Pending', ref: 'NEFT2603020915', branch: 'Powai', remarks: 'Rent payment pending' },
    { id: 'WDL-20005', date: '2026-03-01', time: '21:00', accNo: 'SB2934810', accType: 'Savings', holderName: 'Deepak Kulkarni', amount: 3200, type: 'UPI Debit', status: 'Processed', ref: 'UPI2603012100', branch: 'Online', remarks: 'UPI payment — Swiggy' },
    { id: 'WDL-20006', date: '2026-03-01', time: '18:45', accNo: 'CR5920183', accType: 'Current', holderName: 'Global Traders Ltd', amount: 200000, type: 'Cheque', status: 'Processed', ref: 'CHQ2603011845', branch: 'Fort Branch', remarks: 'Supplier cheque payment', instrument: 'Cheque #109283' },
    { id: 'WDL-20007', date: '2026-03-01', time: '16:00', accNo: 'SB6310928', accType: 'Savings', holderName: 'Neha Sharma', amount: 12000, type: 'IMPS Debit', status: 'Processed', ref: 'IMPS2603011600', branch: 'Online', remarks: 'School fee payment' },
    { id: 'WDL-20008', date: '2026-03-01', time: '13:30', accNo: 'SB1023847', accType: 'Savings', holderName: 'Priya Mehta', amount: 5000, type: 'Auto Debit', status: 'Processed', ref: 'NACH2603011330', branch: 'System', remarks: 'LIC premium — auto debit', instrument: 'NACH mandate' },
    { id: 'WDL-20009', date: '2026-03-01', time: '10:00', accNo: 'CR4892310', accType: 'Current', holderName: 'Rajan Industries', amount: 80000, type: 'NEFT Debit', status: 'Failed', ref: 'NEFT2603011000', branch: 'Fort Branch', remarks: 'Payroll — IFSC mismatch' },
    { id: 'WDL-20010', date: '2026-02-28', time: '22:30', accNo: 'SB3847291', accType: 'Savings', holderName: 'Kamla Devi', amount: 1500, type: 'ATM', status: 'Processed', ref: 'ATM2602282230', branch: 'Juhu ATM', remarks: 'ATM withdrawal', instrument: 'ATM Card ****7291' },
    { id: 'WDL-20011', date: '2026-02-28', time: '17:00', accNo: 'FD2847109', accType: 'FD', holderName: 'Arvind Shah', amount: 500000, type: 'RTGS Debit', status: 'Reversed', ref: 'RTGS2602281700', branch: 'Nariman Point', remarks: 'FD premature closure — reversed' },
    { id: 'WDL-20012', date: '2026-02-28', time: '12:00', accNo: 'SA9201847', accType: 'Salary', holderName: 'TechStar Solutions', amount: 350000, type: 'NEFT Debit', status: 'Processed', ref: 'NEFT2602281200', branch: 'Powai', remarks: 'Bulk vendor payroll' },
    { id: 'WDL-20013', date: '2026-02-27', time: '15:30', accNo: 'SB2934810', accType: 'Savings', holderName: 'Deepak Kulkarni', amount: 22000, type: 'Cheque', status: 'Processed', ref: 'CHQ2602271530', branch: 'Bandra West', remarks: 'Landlord rent cheque', instrument: 'Cheque #209183' },
    { id: 'WDL-20014', date: '2026-02-27', time: '11:00', accNo: 'CR5920183', accType: 'Current', holderName: 'Global Traders Ltd', amount: 45000, type: 'UPI Debit', status: 'Pending', ref: 'UPI2602271100', branch: 'Online', remarks: 'GST payment portal' },
    { id: 'WDL-20015', date: '2026-02-26', time: '09:00', accNo: 'SB6310928', accType: 'Savings', holderName: 'Neha Sharma', amount: 3500, type: 'Auto Debit', status: 'Failed', ref: 'NACH2602260900', branch: 'System', remarks: 'Mutual fund SIP — insufficient balance', instrument: 'SIP mandate' },
    { id: 'WDL-20016', date: '2026-02-26', time: '08:30', accNo: 'SB1023847', accType: 'Savings', holderName: 'Priya Mehta', amount: 20000, type: 'Cash Counter', status: 'Processed', ref: 'CDW2602260830', branch: 'Bandra West', remarks: 'Medical expenses' },
];

const TCOLORS: Partial<Record<WType, string>> = { 'ATM': '#f97316', 'Cash Counter': '#10b981', 'NEFT Debit': '#6366f1', 'RTGS Debit': '#8b5cf6', 'UPI Debit': '#14b8a6', 'IMPS Debit': '#06b6d4', 'Cheque': '#f59e0b', 'Auto Debit': '#64748b' };
const TICN: Partial<Record<WType, React.ReactNode>> = { 'ATM': <CreditCard size={11} />, 'Cash Counter': <Banknote size={11} />, 'NEFT Debit': <Landmark size={11} />, 'RTGS Debit': <Building2 size={11} />, 'UPI Debit': <Smartphone size={11} />, 'IMPS Debit': <Zap size={11} />, 'Cheque': <FileText size={11} />, 'Auto Debit': <RefreshCw size={11} /> };
const STCFG: Record<WStatus, { badge: string; dot: string }> = { 'Processed': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' }, 'Pending': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400 animate-pulse' }, 'Failed': { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' }, 'Reversed': { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' } };

const TREND = [{ day: '24 Feb', atm: 4, cash: 2, neft: 5, rtgs: 1, upi: 6, amt: 78 }, { day: '25 Feb', atm: 5, cash: 3, neft: 6, rtgs: 2, upi: 7, amt: 95 }, { day: '26 Feb', atm: 3, cash: 2, neft: 4, rtgs: 1, upi: 5, amt: 65 }, { day: '27 Feb', atm: 6, cash: 3, neft: 7, rtgs: 2, upi: 8, amt: 112 }, { day: '28 Feb', atm: 4, cash: 2, neft: 5, rtgs: 3, upi: 9, amt: 98 }, { day: '01 Mar', atm: 5, cash: 3, neft: 6, rtgs: 1, upi: 7, amt: 88 }, { day: '02 Mar', atm: 3, cash: 2, neft: 4, rtgs: 2, upi: 5, amt: 55 }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>;

function NewWithdrawalForm({ onSubmit }: { onSubmit: (w: Withdrawal) => void }) {
    const [wtype, setWtype] = useState<WType>('Cash Counter');
    const [accNo, setAccNo] = useState(''); const [accType, setAccType] = useState<WAccType>('Savings');
    const [holder, setHolder] = useState(''); const [amount, setAmount] = useState('');
    const [branch, setBranch] = useState(''); const [remarks, setRemarks] = useState('');
    const [chequeNo, setChequeNo] = useState(''); const [upiId, setUpiId] = useState('');
    const [ifsc, setIfsc] = useState(''); const [toAcc, setToAcc] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({}); const [ok, setOk] = useState(false);
    const branches = ['Bandra West', 'Fort Branch', 'Andheri East', 'Nariman Point', 'Powai', 'Juhu Branch', 'Online', 'ATM'];
    const accTypes: WAccType[] = ['Savings', 'Current', 'FD', 'RD', 'Salary'];
    const allTypes: WType[] = ['Cash Counter', 'ATM', 'NEFT Debit', 'RTGS Debit', 'UPI Debit', 'IMPS Debit', 'Cheque', 'Auto Debit'];
    const info: Record<WType, { color: string; desc: string; status: WStatus }> = { 'Cash Counter': { color: '#10b981', desc: 'Instant · Over counter', status: 'Processed' }, 'ATM': { color: '#f97316', desc: 'Instant · Card required', status: 'Processed' }, 'NEFT Debit': { color: '#6366f1', desc: 'Same/next banking day', status: 'Pending' }, 'RTGS Debit': { color: '#8b5cf6', desc: 'Instant · Min ₹2L', status: 'Processed' }, 'UPI Debit': { color: '#14b8a6', desc: 'Instant · 24×7', status: 'Processed' }, 'IMPS Debit': { color: '#06b6d4', desc: 'Instant · 24×7', status: 'Processed' }, 'Cheque': { color: '#f59e0b', desc: 'On presentation', status: 'Processed' }, 'Auto Debit': { color: '#64748b', desc: 'Mandate scheduled', status: 'Processed' } };
    const inp = (err?: string) => cn('w-full px-3 py-2.5 text-sm rounded-xl border bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all', err ? 'border-rose-400 focus:ring-rose-400/30' : 'border-slate-200 dark:border-neutral-700 focus:ring-rose-400/30 focus:border-rose-400');
    const Fld = ({ label, err, ch }: { label: string; err?: string; ch: React.ReactNode }) => <div className="flex flex-col gap-1.5"><label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}{err && <span className="text-rose-500 ml-1">*</span>}</label>{ch}{err && <p className="text-[10px] text-rose-500 flex items-center gap-1"><AlertTriangle size={9} />{err}</p>}</div>;
    const validate = () => { const e: Record<string, string> = {}; if (!accNo.trim()) e.accNo = 'Account required'; if (!holder.trim()) e.holder = 'Holder name required'; if (!branch) e.branch = 'Select branch'; const a = parseFloat(amount); if (!amount || isNaN(a) || a <= 0) e.amount = 'Enter valid amount'; if (wtype === 'RTGS Debit' && a < 200000) e.amount = 'Min ₹2L for RTGS'; if (wtype === 'Cheque' && !chequeNo.trim()) e.chequeNo = 'Cheque number required'; if (wtype === 'UPI Debit' && !upiId.includes('@')) e.upiId = 'Valid UPI ID required'; if ((wtype === 'NEFT Debit' || wtype === 'RTGS Debit' || wtype === 'IMPS Debit') && !ifsc.trim()) e.ifsc = 'IFSC required'; if ((wtype === 'NEFT Debit' || wtype === 'RTGS Debit' || wtype === 'IMPS Debit') && !toAcc.trim()) e.toAcc = 'Beneficiary account required'; return e; };
    const handleSubmit = () => { const e = validate(); if (Object.keys(e).length) { setErrors(e); return; } const now = new Date(); const w: Withdrawal = { id: `WDL-${20100 + Math.floor(Math.random() * 900)}`, date: now.toISOString().split('T')[0], time: now.toTimeString().slice(0, 5), accNo, accType, holderName: holder, amount: parseFloat(amount), type: wtype, status: info[wtype].status, ref: `${wtype.replace(/ /g, '').toUpperCase()}${Date.now()}`.slice(0, 18), branch, remarks, instrument: wtype === 'ATM' ? 'ATM Card' : wtype === 'Cheque' ? `Cheque #${chequeNo}` : wtype === 'Auto Debit' ? 'NACH mandate' : undefined }; onSubmit(w); setOk(true); setTimeout(() => { setOk(false); setAccNo(''); setHolder(''); setAmount(''); setBranch(''); setRemarks(''); setChequeNo(''); setUpiId(''); setIfsc(''); setToAcc(''); setErrors({}); }, 3000); };
    if (ok) return <div className="flex flex-col items-center justify-center py-10 gap-3"><div className="w-14 h-14 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center"><CheckCircle2 size={28} className="text-rose-600" /></div><p className="text-base font-bold text-slate-800 dark:text-white">Withdrawal Processed!</p><p className="text-xs text-slate-400 text-center">{wtype} of ₹{parseFloat(amount).toLocaleString('en-IN')} from <span className="font-mono font-bold">{accNo}</span> queued.</p></div>;
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2 p-6 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-neutral-800 space-y-5">
                <div className="flex items-center gap-2 mb-1"><div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm" style={{ background: `linear-gradient(135deg,${info[wtype].color},${info[wtype].color}bb)` }}><LogOut size={16} className="text-white" /></div><div><p className="text-sm font-bold text-slate-900 dark:text-white">Process Withdrawal</p><p className="text-[11px] text-slate-400">Select channel · Fill details · Confirm</p></div></div>
                <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Withdrawal Channel</p>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">{allTypes.map(t => <button key={t} onClick={() => { setWtype(t); setErrors({}); }} className={cn('flex flex-col items-center gap-1 py-2 rounded-xl border-2 text-[8px] font-bold transition-all', wtype === t ? 'text-white shadow-sm' : 'border-slate-200 dark:border-neutral-700 text-slate-500 bg-white dark:bg-neutral-800')} style={wtype === t ? { borderColor: info[t].color, background: info[t].color } : {}}><span style={wtype !== t ? { color: info[t].color } : {}}>{TICN[t] || <Banknote size={11} />}</span>{t.replace(' Debit', '')}</button>)}</div>
                    <div className="mt-2 px-3 py-2 rounded-xl text-[10px] font-medium flex items-center gap-2" style={{ background: `${info[wtype].color}15`, color: info[wtype].color }}><Clock size={11} />{info[wtype].desc}{parseFloat(amount) > 0 && <span className="ml-auto font-black">= ₹{parseFloat(amount).toLocaleString('en-IN')}</span>}</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Fld label="Account Number" err={errors.accNo} ch={<input value={accNo} onChange={e => setAccNo(e.target.value)} placeholder="Account no." className={inp(errors.accNo)} />} />
                    <Fld label="Account Type" ch={<select value={accType} onChange={e => setAccType(e.target.value as WAccType)} className={inp()}>{accTypes.map(a => <option key={a}>{a}</option>)}</select>} />
                    <Fld label="Account Holder" err={errors.holder} ch={<input value={holder} onChange={e => setHolder(e.target.value)} placeholder="Full name" className={inp(errors.holder)} />} />
                    <Fld label="Branch" err={errors.branch} ch={<select value={branch} onChange={e => setBranch(e.target.value)} className={inp(errors.branch)}><option value="">Select branch…</option>{branches.map(b => <option key={b}>{b}</option>)}</select>} />
                </div>
                <AnimatePresence mode="wait">
                    {wtype === 'Cheque' && <div key="chq"><Fld label="Cheque Number" err={errors.chequeNo} ch={<input value={chequeNo} onChange={e => setChequeNo(e.target.value)} placeholder="6-digit" maxLength={6} className={inp(errors.chequeNo)} />} /></div>}
                    {wtype === 'UPI Debit' && <div key="upi"><Fld label="Payee UPI ID" err={errors.upiId} ch={<div className="relative"><Smartphone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" /><input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="payee@upi" className={cn(inp(errors.upiId), 'pl-8 font-mono')} />{upiId.includes('@') && <CheckCircle2 size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-500" />}</div>} /></div>}
                    {(wtype === 'NEFT Debit' || wtype === 'RTGS Debit' || wtype === 'IMPS Debit') && <div key="bank" className="grid grid-cols-1 sm:grid-cols-2 gap-3"><Fld label="Beneficiary Account" err={errors.toAcc} ch={<input value={toAcc} onChange={e => setToAcc(e.target.value)} placeholder="Beneficiary account" className={inp(errors.toAcc)} />} /><Fld label="IFSC Code" err={errors.ifsc} ch={<input value={ifsc} onChange={e => setIfsc(e.target.value.toUpperCase())} placeholder="HDFC0001234" maxLength={11} className={cn(inp(errors.ifsc), 'font-mono')} />} /></div>}
                    {wtype === 'RTGS Debit' && <div key="rtgs"><div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-800"><AlertTriangle size={12} className="text-amber-500 mt-0.5 flex-shrink-0" /><p className="text-[11px] text-amber-700 dark:text-amber-400">RTGS: Banking days 07:00–18:00 IST. Min <strong>₹2,00,000</strong>. Fee: ₹25.</p></div></div>}
                </AnimatePresence>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Fld label="Amount (₹)" err={errors.amount} ch={<div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span><input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className={cn(inp(errors.amount), 'pl-7')} /></div>} />
                    <Fld label="Remarks" ch={<input value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Optional note…" className={inp()} />} />
                </div>
                <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl text-white transition-all hover:shadow-md active:scale-[0.99]" style={{ background: `linear-gradient(135deg,${info[wtype].color},${info[wtype].color}bb)`, boxShadow: `0 4px 14px ${info[wtype].color}30` }}><LogOut size={14} /> Process {wtype} Withdrawal →</button>
            </div>
            <div className="p-5 bg-gradient-to-b from-slate-50 to-white dark:from-neutral-800/40 dark:to-neutral-900 flex flex-col gap-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Channel Guide</p>
                <div className="space-y-1.5">{allTypes.map(t => <div key={t} className={cn('flex items-center justify-between px-3 py-2 rounded-xl transition-all', wtype === t ? 'bg-white dark:bg-neutral-800 shadow-sm border border-slate-100 dark:border-neutral-700' : 'opacity-50')}><div className="flex items-center gap-2"><div className="w-5 h-5 rounded-lg flex items-center justify-center" style={{ background: `${info[t].color}20`, color: info[t].color }}>{TICN[t] || <Banknote size={9} />}</div><div><p className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{t}</p><p className="text-[9px] text-slate-400">{info[t].desc}</p></div></div><div className="w-2 h-2 rounded-full" style={{ background: info[t].color }} /></div>)}</div>
                <div className="border-t border-slate-100 dark:border-neutral-700 pt-4"><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Fraud Alert</p><div className="p-3 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-900/30"><p className="text-[10px] text-rose-600 dark:text-rose-400 font-medium">All withdrawals above ₹50,000 require OTP verification. High-value cash withdrawals need manager approval.</p></div></div>
            </div>
        </div>
    );
}

const PAGE_SIZE = 8;
export default function Withdrawals() {
    const [showForm, setShowForm] = useState(false);
    const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(MOCK);
    const [search, setSearch] = useState(''); const [typeF, setTypeF] = useState('All'); const [statusF, setStatusF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);

    const handleNew = (w: Withdrawal) => { setWithdrawals(p => [w, ...p]); setShowForm(false); };

    const kpis = useMemo(() => {
        const total = withdrawals.length; const vol = withdrawals.reduce((s, w) => s + w.amount, 0);
        const proc = withdrawals.filter(w => w.status === 'Processed').length;
        const fail = withdrawals.filter(w => w.status === 'Failed').length;
        const pend = withdrawals.filter(w => w.status === 'Pending').length;
        const rev = withdrawals.filter(w => w.status === 'Reversed').length;
        const atm = withdrawals.filter(w => w.type === 'ATM').reduce((s, w) => s + w.amount, 0);
        const hv = withdrawals.filter(w => w.amount >= 500000).length;
        const avg = Math.round(vol / total);
        return { total, vol, proc, fail, pend, rev, atm, hv, avg, rate: Math.round(proc / total * 100) };
    }, [withdrawals]);

    const typeDist = useMemo(() => [...new Set(withdrawals.map(w => w.type))].map(t => ({ name: t, value: withdrawals.filter(w => w.type === t).length, color: TCOLORS[t] || '#94a3b8', vol: withdrawals.filter(w => w.type === t).reduce((s, w) => s + w.amount, 0) })), [withdrawals]);

    const filtered = useMemo(() => {
        let d = withdrawals.filter(w => { const q = search.toLowerCase(); const mQ = !q || w.id.toLowerCase().includes(q) || w.holderName.toLowerCase().includes(q) || w.accNo.toLowerCase().includes(q) || w.ref.toLowerCase().includes(q); return mQ && (typeF === 'All' || w.type === typeF) && (statusF === 'All' || w.status === statusF); });
        d.sort((a, b) => { if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); });
        return d;
    }, [withdrawals, search, typeF, statusF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-rose-500" /> : <ChevronDown size={10} className="text-rose-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center"><LogOut size={18} className="text-rose-600 dark:text-rose-400" /></div>Withdrawals</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">ATM · Cash · NEFT · RTGS · UPI · Cheque — All outgoing debits · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors"><Download size={13} /> Export</button>
                    <button onClick={() => setShowForm(v => !v)} className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors', showForm ? 'bg-slate-100 dark:bg-neutral-800 text-slate-600' : 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-200 dark:shadow-none')}>{showForm ? <><X size={13} /> Cancel</> : <><LogOut size={13} /> New Withdrawal</>}</button>
                </div>
            </div>

            {/* New Withdrawal Panel */}
            <AnimatePresence>{showForm && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="bg-white dark:bg-neutral-900 rounded-2xl border border-rose-100 dark:border-rose-900/30 shadow-lg shadow-rose-100/40 dark:shadow-none overflow-hidden"><NewWithdrawalForm onSubmit={handleNew} /></div></motion.div>}</AnimatePresence>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Withdrawals', value: kpis.total, sub: 'All channels', icon: <Layers size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '+8%', up: false },
                    { label: 'Total Outflow', value: fmt(kpis.vol), sub: 'Debit volume', icon: <TrendingDown size={17} />, color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', trend: '+5.2%', up: false },
                    { label: 'Success Rate', value: `${kpis.rate}%`, sub: `${kpis.proc} processed`, icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: 'Healthy', up: true },
                    { label: 'Failed', value: kpis.fail, sub: 'Needs review', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Action needed', up: false },
                    { label: 'ATM Outflow', value: fmt(kpis.atm), sub: 'Card withdrawals', icon: <CreditCard size={17} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', trend: '+3.1%', up: false },
                    { label: 'Pending', value: kpis.pend, sub: 'Awaiting process', icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'Monitor', up: false },
                    { label: 'Reversed', value: kpis.rev, sub: 'Returned funds', icon: <RefreshCw size={17} />, color: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-300', trend: 'Stable', up: true },
                    { label: 'Avg Withdrawal', value: fmt(kpis.avg), sub: 'Per transaction', icon: <ArrowRight size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: 'Normal', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3"><div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div><span className={cn('text-[10px] font-semibold flex items-center gap-0.5', k.up ? 'text-emerald-500' : 'text-rose-400')}>{k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{k.trend}</span></div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Withdrawal Volume Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily channel breakdown — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>{[['atm', '#f97316'], ['neft', '#6366f1'], ['upi', '#14b8a6'], ['cash', '#10b981'], ['rtgs', '#8b5cf6']].map(([k, c]) => <linearGradient key={k} id={`gw${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={c} stopOpacity={0.2} /><stop offset="95%" stopColor={c} stopOpacity={0} /></linearGradient>)}</defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><Tooltip content={<Tip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="upi" name="UPI" stroke="#14b8a6" strokeWidth={2} fill="url(#gwupi)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="neft" name="NEFT" stroke="#6366f1" strokeWidth={2} fill="url(#gwneft)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="atm" name="ATM" stroke="#f97316" strokeWidth={2} fill="url(#gwatm)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="cash" name="Cash" stroke="#10b981" strokeWidth={2} fill="url(#gwcash)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">{[['UPI', '#14b8a6'], ['NEFT', '#6366f1'], ['ATM', '#f97316'], ['Cash', '#10b981'], ['RTGS', '#8b5cf6']].map(([n, c]) => <div key={n} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-500">{n}</span></div>)}</div>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Channel</p>
                    <p className="text-[11px] text-slate-400 mb-3">Count distribution</p>
                    <ResponsiveContainer width="100%" height={130}><PieChart><Pie isAnimationActive={false} data={typeDist} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">{typeDist.map((_, i) => <Cell key={i} fill={typeDist[i].color} />)}</Pie><Tooltip formatter={(v: any, _: any, p: any) => [`${v} · ${fmt(p.payload.vol)}`, '']} /></PieChart></ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">{typeDist.map(d => <div key={d.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><div className="flex items-center gap-2"><div className="h-1.5 rounded-full bg-slate-100 dark:bg-neutral-800 w-12 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(d.value / withdrawals.length) * 100}%`, background: d.color }} /></div><span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 w-4 text-right">{d.value}</span></div></div>)}</div>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Daily Outflow (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total debit value per day</p>
                    <ResponsiveContainer width="100%" height={160}><BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={22}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} /><Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} /><defs><linearGradient id="wbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f43f5e" stopOpacity={0.9} /><stop offset="100%" stopColor="#f43f5e" stopOpacity={0.4} /></linearGradient></defs><Bar isAnimationActive={false} dataKey="amt" name="Amount" radius={[6, 6, 0, 0]} fill="url(#wbar)" /></BarChart></ResponsiveContainer>
                </div>
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">High-Value & Risk Summary</p>
                    <p className="text-[11px] text-slate-400 mb-4">Withdrawals requiring enhanced monitoring</p>
                    <div className="space-y-3">
                        {[{ label: 'High Value (≥₹5L)', value: kpis.hv, color: '#f43f5e', desc: 'RBI enhanced due diligence' }, { label: 'Failed Transactions', value: kpis.fail, color: '#f97316', desc: 'Require retry or investigation' }, { label: 'Pending Clearance', value: kpis.pend, color: '#f59e0b', desc: 'Awaiting processing' }, { label: 'Reversed Transactions', value: kpis.rev, color: '#64748b', desc: 'Funds returned to account' }].map(r => <div key={r.label}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{r.label}</span><span className="text-[11px] font-black" style={{ color: r.color }}>{r.value}</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${Math.min((r.value / kpis.total) * 100 * 3, 100)}%` }} className="h-full rounded-full" style={{ background: r.color }} /></div><p className="text-[9px] text-slate-400 mt-0.5">{r.desc}</p></div>)}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, name, account, ref…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30" /></div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} withdrawals</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {['All', 'ATM', 'Cash Counter', 'NEFT Debit', 'RTGS Debit', 'UPI Debit', 'Cheque', 'Auto Debit'].map(t => <button key={t} onClick={() => { setTypeF(t); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', typeF === t ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{t}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Processed', 'Pending', 'Failed', 'Reversed'].map(s => <button key={s} onClick={() => { setStatusF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statusF === s ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="id" ch="Withdrawal ID" /><SH col="date" ch="Date" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Holder</th><SH col="type" ch="Channel" /><SH col="amount" ch="Amount" /><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((w, i) => {
                                const st = STCFG[w.status]; const exp = expandId === w.id; const tc = TCOLORS[w.type] || '#94a3b8'; return (
                                    <React.Fragment key={w.id}>
                                        <tr onClick={() => setExpandId(exp ? null : w.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-rose-50/40 dark:bg-rose-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <ChevronRight size={10} />}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold font-mono text-rose-600 dark:text-rose-400 whitespace-nowrap">{w.id}</span><p className="text-[9px] text-slate-400 mt-0.5 font-mono">{w.accNo}</p></td>
                                            <td className="px-4 py-3"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{w.date}</p><p className="text-[10px] text-slate-400">{w.time}</p></td>
                                            <td className="px-4 py-3 max-w-[160px]"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{w.holderName}</p><p className="text-[9px] text-slate-400">{w.branch}</p></td>
                                            <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap" style={{ color: tc }}>{TICN[w.type]}{w.type}</div></td>
                                            <td className="px-4 py-3"><p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(w.amount)}</p>{w.amount >= 500000 && <p className="text-[9px] text-rose-500 font-bold">High Value ⚑</p>}</td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{w.status}</div></td>
                                            <td className="px-4 py-3"><button onClick={e => { e.stopPropagation(); setExpandId(exp ? null : w.id); }} className={cn('flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors', exp ? 'bg-rose-600 text-white' : 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100')}><Eye size={10} />{exp ? 'Hide' : 'Details'}</button></td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={8} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-rose-50/40 to-slate-50/40 dark:from-rose-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Withdrawal ID', value: w.id, mono: true }, { label: 'Reference', value: w.ref, mono: true }, { label: 'Date & Time', value: `${w.date} ${w.time}` }, { label: 'Channel', value: w.type }, { label: 'Account No.', value: w.accNo, mono: true }, { label: 'Account Type', value: w.accType }, { label: 'Holder', value: w.holderName }, { label: 'Branch', value: w.branch }, { label: 'Amount', value: fmt(w.amount) }, { label: 'Status', value: w.status }, { label: 'Instrument', value: (w as any).instrument || '—' }, { label: 'Remarks', value: w.remarks }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700"><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors"><Eye size={10} /> Receipt</button>{w.status === 'Failed' && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"><RefreshCw size={10} /> Retry</button>}{w.amount >= 500000 && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600"><ShieldAlert size={10} /> High Value — RBI monitored</span>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><LogOut size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No withdrawals found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-rose-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
