import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, CheckCircle2, FileText,
    BarChart2, Shield, Zap, CalendarDays, User, Send, AlertTriangle
} from 'lucide-react';

interface Props { onClose: () => void; }

type ReportType = 'P&L' | 'Balance Sheet' | 'Cash Flow' | 'Capital' | 'Credit' | 'Liquidity' | 'Operational';
type ReportFreq = 'Monthly' | 'Quarterly' | 'Annual' | 'Weekly';

const TYPE_OPTIONS: { type: ReportType; icon: string; desc: string; freq: ReportFreq; authority: string }[] = [
    { type: 'P&L', icon: '📈', desc: 'Profit & Loss — NII, NIM, PAT, ROA', freq: 'Monthly', authority: 'Board / RBI' },
    { type: 'Balance Sheet', icon: '🏦', desc: 'Assets, Liabilities, Deposits, Advances', freq: 'Quarterly', authority: 'Board / Auditor' },
    { type: 'Cash Flow', icon: '💧', desc: 'Operating, Investing, Financing flows', freq: 'Monthly', authority: 'Board / CFO' },
    { type: 'Capital', icon: '🏛️', desc: 'Basel III — CRAR, Tier 1, CET1', freq: 'Quarterly', authority: 'RBI ORFS Portal' },
    { type: 'Credit', icon: '⚠️', desc: 'NPA, PCR, Provisioning, CRILC', freq: 'Quarterly', authority: 'RBI / FIU-IND' },
    { type: 'Liquidity', icon: '💦', desc: 'LCR, NSFR, HQLA monitoring', freq: 'Monthly', authority: 'RBI LCR Return' },
    { type: 'Operational', icon: '⚙️', desc: 'Operational Risk, Fee Income, ORX', freq: 'Quarterly', authority: 'Board / RBI' },
];

const OFFICERS = ['Priya Menon', 'Rahul Verma', 'Arjun Nair', 'Meera Iyer', 'Karan Shah', 'Rohit Sen'];
const AUTHORITIES = ['RBI ORFS Portal', 'Board of Directors', 'Statutory Auditor', 'FIU-IND', 'Ministry of Finance', 'SEBI / Stock Exchange'];
const SOURCES = ['Core Banking System (CBS)', 'Treasury Management System', 'General Ledger (GL)', 'ALM System', 'HRMS', 'Loan Origination System'];

const DATA_SOURCES_BY_TYPE: Record<ReportType, string[]> = {
    'P&L': ['Core Banking System (CBS)', 'General Ledger (GL)', 'Treasury Management System'],
    'Balance Sheet': ['Core Banking System (CBS)', 'General Ledger (GL)', 'ALM System'],
    'Cash Flow': ['Core Banking System (CBS)', 'General Ledger (GL)', 'Treasury Management System'],
    'Capital': ['Core Banking System (CBS)', 'General Ledger (GL)', 'ALM System'],
    'Credit': ['Core Banking System (CBS)', 'Loan Origination System', 'General Ledger (GL)'],
    'Liquidity': ['Treasury Management System', 'ALM System', 'Core Banking System (CBS)'],
    'Operational': ['HRMS', 'Core Banking System (CBS)', 'General Ledger (GL)'],
};

const PORTALS_BY_TYPE: Record<ReportType, string> = {
    'P&L': 'Internal Board Portal / CFO Office',
    'Balance Sheet': 'MCA21 / BSE Listing Centre',
    'Cash Flow': 'Internal CFO Dashboard',
    'Capital': 'RBI ORFS Portal (orfs.rbi.org.in)',
    'Credit': 'CRILC Portal (crilc.in) / RBI ORFS',
    'Liquidity': 'RBI LCR Return System',
    'Operational': 'Internal Risk Framework / ORX',
};

const STEPS = ['Report Type', 'Report Info', 'Data & Sources', 'Approvals & Notifications', 'Review & Create'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

function genRef(type: ReportType, period: string) {
    const code = { 'P&L': 'PL', 'Balance Sheet': 'BS', 'Cash Flow': 'CF', 'Capital': 'CAP', 'Credit': 'CR', 'Liquidity': 'LQ', 'Operational': 'OP' };
    const suffix = period.replace(/\s/g, '').slice(-4) || '2503';
    return `FIN-${code[type]}-${suffix}-${Math.floor(1000 + Math.random() * 8999)}`;
}

export default function NewFinancialReportWizard({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [generated, setGenerated] = useState('');

    /* Form state */
    const [selectedType, setSelectedType] = useState<ReportType | null>(null);
    const [title, setTitle] = useState('');
    const [period, setPeriod] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [officer, setOfficer] = useState(OFFICERS[0]);
    const [authority, setAuthority] = useState(AUTHORITIES[0]);
    const [freq, setFreq] = useState<ReportFreq>('Monthly');
    const [description, setDescription] = useState('');
    const [dataSources, setDataSources] = useState<string[]>([]);
    const [portal, setPortal] = useState('');
    const [approvalOfficer, setApprovalOfficer] = useState(true);
    const [approvalHead, setApprovalHead] = useState(true);
    const [dualSignoff, setDualSignoff] = useState(true);
    const [notifyOfficer, setNotifyOfficer] = useState(true);
    const [notifyHeadFinance, setNotifyHeadFinance] = useState(true);
    const [notifyBoard, setNotifyBoard] = useState(false);
    const [notifyAuditor, setNotifyAuditor] = useState(false);
    const [additionalNotes, setAdditionalNotes] = useState('');

    const canNext = () => {
        if (step === 0) return !!selectedType;
        if (step === 1) return !!title && !!period && !!dueDate;
        if (step === 2) return dataSources.length > 0;
        return true;
    };

    const handleNext = () => {
        if (step === 0 && selectedType) {
            setFreq(TYPE_OPTIONS.find(t => t.type === selectedType)!.freq);
            setAuthority(TYPE_OPTIONS.find(t => t.type === selectedType)!.authority);
            setPortal(PORTALS_BY_TYPE[selectedType]);
            setDataSources(DATA_SOURCES_BY_TYPE[selectedType]);
        }
        setStep(s => s + 1);
    };

    const handleCreate = () => {
        const ref = genRef(selectedType!, period);
        setGenerated(ref);
        setDone(true);
    };

    const tc = selectedType ? {
        'P&L': 'from-blue-600 to-indigo-700', 'Balance Sheet': 'from-violet-600 to-purple-700',
        'Cash Flow': 'from-sky-500 to-blue-600', 'Capital': 'from-emerald-600 to-teal-700',
        'Credit': 'from-orange-500 to-amber-600', 'Liquidity': 'from-cyan-500 to-blue-500',
        'Operational': 'from-amber-500 to-orange-600',
    }[selectedType] : 'from-blue-600 to-indigo-700';

    if (done) return (
        <div className="space-y-5 pb-12">
            <motion.div {...fd(0)} className="flex items-center gap-2 text-xs text-slate-400">
                <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Financial Reports</button>
                <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">New Report — Created</span>
            </motion.div>
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-xl mx-auto mb-5">
                    <CheckCircle2 size={30} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Report Created!</h2>
                <p className="text-sm text-slate-400 mt-2 mb-6">Your new financial report has been initialised and added to the register.</p>
                <div className="inline-flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 rounded-2xl px-6 py-4 mb-8">
                    <FileText size={20} className="text-emerald-600" />
                    <div className="text-left">
                        <p className="text-xs text-slate-400">Report Reference</p>
                        <p className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-400">{generated}</p>
                    </div>
                </div>
                <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-5 text-left mb-8 grid sm:grid-cols-2 gap-3 text-[11px]">
                    {[
                        { l: 'Title', v: title }, { l: 'Type', v: selectedType! }, { l: 'Period', v: period }, { l: 'Due Date', v: dueDate },
                        { l: 'Officer', v: officer }, { l: 'Authority', v: authority }, { l: 'Status', v: 'Draft' }, { l: 'Dual Sign-off', v: dualSignoff ? 'Enabled' : 'Disabled' },
                    ].map(row => (
                        <div key={row.l} className="flex gap-2">
                            <span className="text-slate-400 w-24 flex-shrink-0">{row.l}:</span>
                            <span className="font-semibold text-slate-700 dark:text-slate-300">{row.v}</span>
                        </div>
                    ))}
                </div>
                <div className="flex gap-3 justify-center flex-wrap">
                    <button onClick={onClose}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all">
                        <ChevronLeft size={13} /> Back to Reports
                    </button>
                    <button onClick={() => { setDone(false); setStep(0); setSelectedType(null); setTitle(''); setPeriod(''); setDueDate(''); setDataSources([]); }}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Zap size={13} /> Create Another
                    </button>
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Financial Reports</button>
                        <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">New Report</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md', tc)}>
                            <FileText size={18} />
                        </div>
                        Create Financial Report
                    </h1>
                </div>
                <button onClick={onClose} className="w-9 h-9 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-slate-50 flex-shrink-0">
                    <X size={16} />
                </button>
            </motion.div>

            {/* Progress */}
            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-shrink-0">
                                <div className={cn('w-7 h-7 rounded-xl flex items-center justify-center text-[11px] font-black transition-all',
                                    i < step ? 'text-white' : i === step ? 'text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i <= step ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                    {i < step ? <CheckCircle2 size={13} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold whitespace-nowrap', i === step ? 'text-blue-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>{s}</span>
                            </div>
                            {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-1 mt-[-14px]', i < step ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Step Body */}
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

                        {/* STEP 0: Report Type */}
                        {step === 0 && (
                            <div>
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Select Report Type</p>
                                <p className="text-xs text-slate-400 mb-5">Choose the category of financial report to create</p>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                                    {TYPE_OPTIONS.map(opt => (
                                        <button key={opt.type} onClick={() => setSelectedType(opt.type)}
                                            className={cn('flex flex-col items-start gap-2 p-4 rounded-xl border-2 text-left transition-all hover:shadow-md',
                                                selectedType === opt.type ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200')}>
                                            <span className="text-2xl">{opt.icon}</span>
                                            <p className={cn('text-xs font-black', selectedType === opt.type ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300')}>{opt.type}</p>
                                            <p className="text-[10px] text-slate-400 leading-relaxed">{opt.desc}</p>
                                            <div className="flex gap-1.5 flex-wrap">
                                                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-semibold">{opt.freq}</span>
                                                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-semibold">{opt.authority}</span>
                                            </div>
                                            {selectedType === opt.type && <div className="self-end"><CheckCircle2 size={14} className="text-blue-500" /></div>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 1: Report Info */}
                        {step === 1 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Report Information</p>
                                <p className="text-xs text-slate-400 mb-5">Enter the basic details for this report</p>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Report Title *</label>
                                    <input value={title} onChange={e => setTitle(e.target.value)}
                                        placeholder={`e.g. ${selectedType} Statement — ${new Date().toLocaleString('en-IN', { month: 'short', year: 'numeric' })}`}
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Filing Period *</label>
                                        <input value={period} onChange={e => setPeriod(e.target.value)} placeholder="e.g. Feb 2025 / Q3 FY25"
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Due Date *</label>
                                        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Assigned Officer</label>
                                        <select value={officer} onChange={e => setOfficer(e.target.value)}
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                            {OFFICERS.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Regulatory Authority</label>
                                        <select value={authority} onChange={e => setAuthority(e.target.value)}
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                            {AUTHORITIES.map(a => <option key={a}>{a}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Frequency</label>
                                    <div className="flex flex-wrap gap-2">
                                        {(['Monthly', 'Quarterly', 'Annual', 'Weekly'] as ReportFreq[]).map(f => (
                                            <button key={f} onClick={() => setFreq(f)}
                                                className={cn('px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all',
                                                    freq === f ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                style={freq === f ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                                {f}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Description / Scope</label>
                                    <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}
                                        placeholder="Brief description of the report scope and purpose..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Data & Sources */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Data Sources & Filing Portal</p>
                                <p className="text-xs text-slate-400 mb-5">Configure where data will be sourced and where the report will be submitted</p>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Data Sources (select all that apply)</label>
                                    <div className="grid sm:grid-cols-2 gap-2">
                                        {SOURCES.map(s => (
                                            <button key={s} onClick={() => setDataSources(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}
                                                className={cn('flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs text-left transition-all',
                                                    dataSources.includes(s) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-400' : 'border-slate-100 dark:border-neutral-800 text-slate-600 hover:bg-slate-50')}>
                                                <div className={cn('w-4 h-4 rounded-lg border-2 flex items-center justify-center flex-shrink-0', dataSources.includes(s) ? 'border-blue-500 bg-blue-500' : 'border-slate-300')}>
                                                    {dataSources.includes(s) && <CheckCircle2 size={9} className="text-white" />}
                                                </div>
                                                <span className="font-semibold">{s}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Regulatory Filing Portal</label>
                                    <input value={portal} onChange={e => setPortal(e.target.value)}
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40 font-mono" />
                                </div>
                                {dataSources.length > 0 && (
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4">
                                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-2">Selected Data Sources</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {dataSources.map(s => <span key={s} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">{s}</span>)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* STEP 3: Approvals & Notifications */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Approvals & Notifications</p>
                                <p className="text-xs text-slate-400 mb-5">Configure the sign-off chain and stakeholder notifications</p>
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Approval Requirements</p>
                                    {[
                                        { label: 'Officer Approval (Preparer sign-off)', sub: 'Mandatory — Officer must sign before submission', value: approvalOfficer, setter: setApprovalOfficer },
                                        { label: 'Finance Head Approval', sub: 'Senior review and final sign-off by CFO / Head of Finance', value: approvalHead, setter: setApprovalHead },
                                        { label: 'Dual Sign-Off (Maker-Checker)', sub: 'Two officers must independently sign — required for regulatory submissions', value: dualSignoff, setter: setDualSignoff },
                                    ].map(item => (
                                        <div key={item.label} className="flex items-start justify-between gap-3 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.label}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{item.sub}</p>
                                            </div>
                                            <button onClick={() => item.setter(!item.value)}
                                                className={cn('w-10 h-5 rounded-full transition-all flex-shrink-0 relative', item.value ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', item.value ? 'left-5' : 'left-0.5')} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Stakeholder Notifications</p>
                                    {[
                                        { label: 'Notify Assigned Officer', sub: 'Email + in-app alert on report creation and due date', value: notifyOfficer, setter: setNotifyOfficer },
                                        { label: 'Notify Head of Finance', sub: 'Weekly digest + escalation alerts for overdue reports', value: notifyHeadFinance, setter: setNotifyHeadFinance },
                                        { label: 'Notify Board / CFO', sub: 'Monthly board pack inclusion for capital and P&L reports', value: notifyBoard, setter: setNotifyBoard },
                                        { label: 'Notify Statutory Auditor', sub: 'Audit committee notification on publication', value: notifyAuditor, setter: setNotifyAuditor },
                                    ].map(item => (
                                        <div key={item.label} className="flex items-start justify-between gap-3 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.label}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{item.sub}</p>
                                            </div>
                                            <button onClick={() => item.setter(!item.value)}
                                                className={cn('w-10 h-5 rounded-full transition-all flex-shrink-0 relative', item.value ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', item.value ? 'left-5' : 'left-0.5')} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Additional Notes</label>
                                    <textarea value={additionalNotes} onChange={e => setAdditionalNotes(e.target.value)} rows={3}
                                        placeholder="Any additional instructions or context for reviewers..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                </div>
                            </div>
                        )}

                        {/* STEP 4: Review */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Review & Create</p>
                                <p className="text-xs text-slate-400 mb-5">Confirm all details before creating the report</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Report Type', v: `${TYPE_OPTIONS.find(t => t.type === selectedType)?.icon} ${selectedType}` },
                                        { l: 'Title', v: title },
                                        { l: 'Period', v: period },
                                        { l: 'Due Date', v: dueDate },
                                        { l: 'Frequency', v: freq },
                                        { l: 'Officer', v: officer },
                                        { l: 'Authority', v: authority },
                                        { l: 'Filing Portal', v: portal },
                                        { l: 'Data Sources', v: dataSources.join(', ') },
                                        { l: 'Dual Sign-off', v: dualSignoff ? '✅ Enabled' : '❌ Disabled' },
                                        { l: 'Notify Board', v: notifyBoard ? '✅ Yes' : 'No' },
                                        { l: 'Status', v: 'Draft (auto-assigned)' },
                                    ].map(row => (
                                        <div key={row.l} className="bg-slate-50 dark:bg-neutral-800/50 flex gap-2 px-4 py-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                            <span className="text-[11px] text-slate-400 flex-shrink-0 w-24">{row.l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-2">{row.v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                                    <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" />
                                    Once created, a unique report reference will be assigned. The report will be in Draft status and appear in the Financial Report Register awaiting data compilation.
                                </div>
                            </div>
                        )}

                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* Navigation */}
            <motion.div {...fd(0.1)} className="flex justify-between items-center gap-3">
                <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {step === 0 ? 'Cancel' : 'Back'}
                </button>
                <span className="text-xs text-slate-400">Step {step + 1} of {STEPS.length}</span>
                {step < STEPS.length - 1 ? (
                    <button onClick={handleNext} disabled={!canNext()}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        Next <ChevronRight size={14} />
                    </button>
                ) : (
                    <button onClick={handleCreate}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <CheckCircle2 size={14} /> Create Report
                    </button>
                )}
            </motion.div>
        </div>
    );
}
