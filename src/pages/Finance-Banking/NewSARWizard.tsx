import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, Check, X, User, Shield, FileText,
    AlertTriangle, Banknote, MapPin, Send, CheckCircle2, Info,
    Clock, Activity, FilePlus, Globe, Fingerprint, Lock, Eye
} from 'lucide-react';

/* ── Reusable form atoms ── */
const Inp = ({ label, value, onChange, placeholder, type = 'text', note, required, mono }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">
            {required && <span className="text-red-500 mr-0.5">*</span>}{label}
        </label>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            className={cn('w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50', mono && 'font-mono')} />
        {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}
    </div>
);
const Sel = ({ label, options, value, onChange, required }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">
            {required && <span className="text-red-500 mr-0.5">*</span>}{label}
        </label>
        <select value={value} onChange={e => onChange(e.target.value)}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50">
            {options.map((o: string) => <option key={o}>{o}</option>)}
        </select>
    </div>
);
const Chips = ({ label, options, value, onChange }: any) => (
    <div>
        {label && <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">{label}</p>}
        <div className="flex flex-wrap gap-2">
            {options.map((o: string) => (
                <button key={o} type="button" onClick={() => onChange(o)}
                    className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all',
                        value === o ? 'bg-violet-600 text-white border-violet-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/10')}>
                    {o}
                </button>
            ))}
        </div>
    </div>
);
const IBox = ({ children, warn }: any) => (
    <div className={cn('flex gap-2.5 p-3 rounded-xl text-xs border', warn
        ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:border-amber-900/30 dark:text-amber-400'
        : 'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-900/10 dark:border-sky-900/30 dark:text-sky-400')}>
        <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{children}</span>
    </div>
);
const StepTitle = ({ icon, title, sub }: any) => (
    <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-violet-200 dark:shadow-none flex-shrink-0">{icon}</div>
        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p><p className="text-[11px] text-slate-400">{sub}</p></div>
    </div>
);

const STEPS = [
    { id: 1, title: 'Subject Info' },
    { id: 2, title: 'Category & Priority' },
    { id: 3, title: 'Transaction Details' },
    { id: 4, title: 'Risk Assessment' },
    { id: 5, title: 'Evidence & Docs' },
    { id: 6, title: 'Regulatory Info' },
    { id: 7, title: 'Analyst Assignment' },
    { id: 8, title: 'Review & Consent' },
    { id: 9, title: 'SAR Filed' },
];

const ANALYSTS = [
    { name: 'Priya Menon', role: 'Senior AML Analyst', sars: 47, exp: '8 yrs', speciality: 'Money Laundering / Structuring' },
    { name: 'Rahul Verma', role: 'Compliance Officer', sars: 38, exp: '11 yrs', speciality: 'Terrorist Financing / Wire Fraud' },
    { name: 'Meera Iyer', role: 'AML Analyst', sars: 29, exp: '6 yrs', speciality: 'Identity Fraud / Cyber Fraud' },
    { name: 'Arjun Nair', role: 'Lead Investigator', sars: 62, exp: '14 yrs', speciality: 'Insider Fraud / Tax Evasion' },
];

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

interface Props { onClose: () => void; }

export default function NewSARWizard({ onClose }: Props) {
    const [step, setStep] = useState(1);

    /* Step 1 — Subject */
    const [subjectName, setSubjectName] = useState('');
    const [subjectType, setSubjectType] = useState('Individual');
    const [accNo, setAccNo] = useState('');
    const [accType, setAccType] = useState('Savings');
    const [subjectPan, setSubjectPan] = useState('');
    const [subjectMobile, setSubjectMobile] = useState('');
    const [subjectLocation, setSubjectLocation] = useState('');
    const [isPep, setIsPep] = useState('No');

    /* Step 2 — Category & Priority */
    const [category, setCategory] = useState('');
    const [priority, setPriority] = useState('High');
    const [reportedBy, setReportedBy] = useState('');
    const [detectionMethod, setDetectionMethod] = useState('ML Automated Alert');

    /* Step 3 — Transaction */
    const [txnAmount, setTxnAmount] = useState('');
    const [txnDate, setTxnDate] = useState('05/03/2025');
    const [txnChannel, setTxnChannel] = useState('Online Banking');
    const [txnRef, setTxnRef] = useState('');
    const [txnDesc, setTxnDesc] = useState('');
    const [counterparty, setCounterparty] = useState('');
    const [counterpartyBank, setCounterpartyBank] = useState('');

    /* Step 4 — Risk */
    const [mlScore, setMlScore] = useState('');
    const [behaviourAnomaly, setBehaviourAnomaly] = useState('');
    const [geoRisk, setGeoRisk] = useState('Low');
    const [prevSars, setPrevSars] = useState('No');
    const [watchlistMatch, setWatchlistMatch] = useState('No');
    const [analystRemarks, setAnalystRemarks] = useState('');

    /* Step 5 — Evidence */
    const [docs, setDocs] = useState<string[]>([]);
    const [caseDesc, setCaseDesc] = useState('');

    /* Step 6 — Regulatory */
    const [fiuCategory, setFiuCategory] = useState('Suspicious Transaction Report (STR)');
    const [regulatoryRef, setRegulatoryRef] = useState('PMLA 2002, Section 12');
    const [pmlaSection, setPmlaSection] = useState('Section 12');
    const [filingDeadline, setFilingDeadline] = useState('12/03/2025');
    const [crossBorder, setCrossBorder] = useState('No');

    /* Step 7 — Analyst */
    const [assignedTo, setAssignedTo] = useState(ANALYSTS[0].name);
    const [supervisorApproval, setSupervisorApproval] = useState('Kiran Bhat (MLRO)');

    /* Step 8 — Consent */
    const [consents, setConsents] = useState([false, false, false, false]);
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);

    const sarRef = useMemo(() => `SAR-2025-0${3 + Math.floor(Math.random() * 97)}`, []);
    const pct = ((step - 1) / 8) * 100;

    const canNext = () => {
        if (step === 1) return subjectName.trim() && accNo.trim();
        if (step === 2) return category && reportedBy.trim();
        if (step === 3) return txnAmount && txnDesc.trim();
        if (step === 4) return mlScore && analystRemarks.trim();
        if (step === 5) return caseDesc.trim();
        if (step === 8) return consents.every(Boolean) && otp.length >= 4;
        return true;
    };

    const handleSubmit = () => {
        if (!canNext()) return;
        setStep(9);
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onClose} className="hover:text-violet-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> SAR Management Console
                        </button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">New Suspicious Activity Report</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-none">
                            <FilePlus size={17} className="text-white" />
                        </div>
                        New SAR Filing
                        {step < 9 && <span className="text-xs font-normal text-slate-400">— Step {step} of 8</span>}
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">FIU-IND · PMLA 2002 · Filing deadline: T+7 days from detection</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start transition-all">
                    <X size={13} /> Cancel
                </button>
            </div>

            {/* Progress Bar + Steps */}
            {step < 9 && (
                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                    <div className="h-1.5 bg-slate-100 dark:bg-neutral-800">
                        <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-600 transition-all duration-500" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex flex-wrap gap-1.5 px-4 py-3">
                        {STEPS.slice(0, 8).map(s => (
                            <div key={s.id} onClick={() => s.id < step && setStep(s.id)}
                                className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all',
                                    s.id === step ? 'bg-violet-600 text-white' :
                                        s.id < step ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 cursor-pointer' :
                                            'text-slate-400')}>
                                {s.id < step ? <Check size={10} /> : <span className="w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px]">{s.id}</span>}
                                <span className="hidden sm:inline">{s.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Step Content */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="px-6 py-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={step} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>

                            {/* ── STEP 1: Subject Info ── */}
                            {step === 1 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<User size={16} />} title="Subject / Entity Information" sub="Details of the individual or entity being reported" />
                                    <Chips label="Subject Type" options={['Individual', 'Sole Proprietor', 'Partnership Firm', 'Private Ltd Company', 'Trust / NGO']} value={subjectType} onChange={setSubjectType} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Subject / Entity Name" value={subjectName} onChange={setSubjectName} placeholder="Full legal name" required />
                                        <Inp label="PAN / GSTIN" value={subjectPan} onChange={setSubjectPan} placeholder="PAN or GSTIN" mono />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Account Number" value={accNo} onChange={setAccNo} placeholder="e.g. SB1234567890" required mono />
                                        <Sel label="Account Type" options={['Savings', 'Current', 'Loan', 'Credit Card', 'NRE', 'NRO', 'FCNR']} value={accType} onChange={setAccType} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Mobile / Contact" value={subjectMobile} onChange={setSubjectMobile} placeholder="+91 9XXXXXXXXX" />
                                        <Inp label="Geographic Location" value={subjectLocation} onChange={setSubjectLocation} placeholder="City, State" />
                                    </div>
                                    <Chips label="Is Subject a Politically Exposed Person (PEP)?" options={['No', 'Yes — Domestic', 'Yes — Foreign']} value={isPep} onChange={setIsPep} />
                                    {isPep !== 'No' && <IBox warn>PEP identified — Enhanced Due Diligence (EDD) mandatory. MLRO approval required before filing. Notify Compliance Head immediately.</IBox>}
                                    <IBox>Account details will be cross-referenced with internal CRM and watchlist databases automatically upon submission.</IBox>
                                </div>
                            )}

                            {/* ── STEP 2: Category & Priority ── */}
                            {step === 2 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<AlertTriangle size={16} />} title="SAR Category & Priority Classification" sub="Select the primary fraud typology and urgency level" />

                                    {/* Category Cards */}
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2"><span className="text-red-500">*</span> Primary Category</p>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                            {[
                                                { cat: 'Money Laundering', icon: '💸', ref: 'PMLA S.3', color: 'border-red-300 bg-red-50 dark:bg-red-900/10' },
                                                { cat: 'Terrorist Financing', icon: '🔴', ref: 'UAPA 2019', color: 'border-red-400 bg-red-100 dark:bg-red-900/20' },
                                                { cat: 'Structured Transactions', icon: '📊', ref: 'PMLA S.12', color: 'border-orange-300 bg-orange-50 dark:bg-orange-900/10' },
                                                { cat: 'Identity Fraud', icon: '🪪', ref: 'IT Act S.66C', color: 'border-amber-300 bg-amber-50 dark:bg-amber-900/10' },
                                                { cat: 'Insider Trading', icon: '👤', ref: 'IPC S.409', color: 'border-violet-300 bg-violet-50 dark:bg-violet-900/10' },
                                                { cat: 'Wire Fraud', icon: '🌐', ref: 'IPC S.420', color: 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/10' },
                                                { cat: 'Cyber Fraud', icon: '💻', ref: 'IT Act S.66', color: 'border-sky-300 bg-sky-50 dark:bg-sky-900/10' },
                                                { cat: 'Tax Evasion', icon: '📋', ref: 'IT Act 276C', color: 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/10' },
                                            ].map(({ cat, icon, ref, color }) => (
                                                <button key={cat} type="button" onClick={() => setCategory(cat)}
                                                    className={cn('p-3 rounded-xl border text-left transition-all', category === cat ? 'border-violet-500 ring-2 ring-violet-400/40 bg-violet-50 dark:bg-violet-900/10' : `${color} hover:border-violet-300`)}>
                                                    <p className="text-lg mb-1">{icon}</p>
                                                    <p className={cn('text-[11px] font-bold', category === cat ? 'text-violet-700 dark:text-violet-400' : 'text-slate-700 dark:text-slate-300')}>{cat}</p>
                                                    <p className="text-[9px] text-slate-400 mt-0.5">{ref}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Priority Level</p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {[
                                                    { p: 'Critical', color: 'border-red-400 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
                                                    { p: 'High', color: 'border-orange-400 bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' },
                                                    { p: 'Medium', color: 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
                                                    { p: 'Low', color: 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' },
                                                ].map(({ p, color }) => (
                                                    <button key={p} type="button" onClick={() => setPriority(p)}
                                                        className={cn('py-2 rounded-xl text-xs font-bold border transition-all', priority === p ? color + ' ring-2 ring-offset-1 ring-violet-400/40' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:border-violet-300')}>
                                                        {p}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <Sel label="Detection Method" options={['ML Automated Alert', 'Rule-Based Alert', 'Manual Identification', 'Customer Complaint', 'Staff Report', 'Regulatory Tip-off']} value={detectionMethod} onChange={setDetectionMethod} />
                                    </div>
                                    <Inp label="Reported By (Analyst Name)" value={reportedBy} onChange={setReportedBy} placeholder="Full name of reporting analyst" required />
                                    {priority === 'Critical' && <IBox warn>Critical SAR — must be filed within 24 hours. MLRO and senior management must be notified immediately. Do not delay escalation.</IBox>}
                                </div>
                            )}

                            {/* ── STEP 3: Transaction Details ── */}
                            {step === 3 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<Banknote size={16} />} title="Suspicious Transaction Details" sub="Document the specific transactions that triggered the SAR" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Transaction Amount (₹)" value={txnAmount} onChange={setTxnAmount} placeholder="e.g. 4800000" type="number" required />
                                        <Inp label="Transaction Date" value={txnDate} onChange={setTxnDate} placeholder="DD/MM/YYYY" required />
                                    </div>
                                    {txnAmount && parseInt(txnAmount) > 0 && (
                                        <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 text-xs text-violet-700 dark:text-violet-400">
                                            Amount: <strong>{fmt(parseInt(txnAmount))}</strong> — {parseInt(txnAmount) >= 10000000 ? '⚠️ CTR (Cash Transaction Report) mandatory' : parseInt(txnAmount) >= 1000000 ? 'High-value transaction — enhanced monitoring required' : 'Standard transaction'}
                                        </div>
                                    )}
                                    <div className="grid grid-cols-2 gap-4">
                                        <Sel label="Transaction Channel" options={['Online Banking', 'Mobile App', 'Branch / Counter', 'ATM', 'UPI', 'NEFT / RTGS', 'SWIFT / Wire', 'POS Terminal', 'Cheque']} value={txnChannel} onChange={setTxnChannel} />
                                        <Inp label="Transaction / UTR Reference" value={txnRef} onChange={setTxnRef} placeholder="UTR or TXN ID" mono />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Counterparty Name" value={counterparty} onChange={setCounterparty} placeholder="Beneficiary / Sender name" />
                                        <Inp label="Counterparty Bank" value={counterpartyBank} onChange={setCounterpartyBank} placeholder="Bank name / BIC / IFSC" />
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block"><span className="text-red-500">*</span> Transaction Description & Suspicious Indicators</label>
                                        <textarea value={txnDesc} onChange={e => setTxnDesc(e.target.value)} rows={4}
                                            placeholder="Describe the suspicious nature of the transaction(s). Include patterns, anomalies, and why this transaction deviates from expected behavior..."
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40 resize-none" />
                                    </div>
                                    <IBox>Multiple related transactions should be listed individually. If structuring is suspected, document all related transactions even if individually below threshold.</IBox>
                                </div>
                            )}

                            {/* ── STEP 4: Risk Assessment ── */}
                            {step === 4 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Activity size={16} />} title="Risk Assessment & Scoring" sub="ML model outputs and analyst risk evaluation" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Inp label="ML / AML Risk Score (0–100)" value={mlScore} onChange={setMlScore} placeholder="e.g. 87" type="number" required note="Score from automated AML screening engine" />
                                            {mlScore && (
                                                <div className="mt-2">
                                                    <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(parseInt(mlScore) || 0, 100)}%`, background: (parseInt(mlScore) || 0) >= 80 ? '#ef4444' : (parseInt(mlScore) || 0) >= 60 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 mt-1">{(parseInt(mlScore) || 0) >= 90 ? '🔴 Extreme Risk' : (parseInt(mlScore) || 0) >= 70 ? '🟠 High Risk' : (parseInt(mlScore) || 0) >= 50 ? '🟡 Moderate Risk' : '🟢 Low Risk'}</p>
                                                </div>
                                            )}
                                        </div>
                                        <Inp label="Behavioural Anomaly Score (0–100)" value={behaviourAnomaly} onChange={setBehaviourAnomaly} placeholder="e.g. 74" type="number" note="From behaviour analytics engine" />
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <Chips label="Geographic Risk" options={['Low', 'Medium', 'High', 'Very High']} value={geoRisk} onChange={setGeoRisk} />
                                        <Chips label="Prior SARs on Subject?" options={['No', 'Yes — 1 prior', 'Yes — Multiple']} value={prevSars} onChange={setPrevSars} />
                                        <Chips label="Watchlist / Sanctions Match?" options={['No', 'Possible Match', 'Confirmed Match']} value={watchlistMatch} onChange={setWatchlistMatch} />
                                    </div>
                                    {watchlistMatch !== 'No' && <IBox warn>Sanctions / watchlist match detected. Immediately freeze account and notify MLRO. Do NOT inform the customer. Cross-check UN, OFAC, MEA lists.</IBox>}

                                    {/* Risk dimensions visual */}
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Computed Risk Dimensions</p>
                                        {[
                                            { l: 'Behavioural Anomaly', v: parseInt(behaviourAnomaly) || 0 },
                                            { l: 'Transaction Risk', v: Math.min(100, Math.round((parseInt(txnAmount) || 0) / 100000)) },
                                            { l: 'Geographic Risk', v: geoRisk === 'Very High' ? 90 : geoRisk === 'High' ? 70 : geoRisk === 'Medium' ? 45 : 20 },
                                            { l: 'Historical Risk', v: prevSars === 'Yes — Multiple' ? 80 : prevSars === 'Yes — 1 prior' ? 50 : 10 },
                                        ].map(r => (
                                            <div key={r.l} className="mb-2">
                                                <div className="flex justify-between text-[11px] mb-0.5">
                                                    <span className="text-slate-500">{r.l}</span>
                                                    <span className="font-bold" style={{ color: r.v >= 70 ? '#ef4444' : r.v >= 50 ? '#f97316' : '#f59e0b' }}>{r.v}</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full transition-all" style={{ width: `${r.v}%`, background: r.v >= 70 ? '#ef4444' : r.v >= 50 ? '#f97316' : '#f59e0b' }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block"><span className="text-red-500">*</span> Analyst Risk Remarks</label>
                                        <textarea value={analystRemarks} onChange={e => setAnalystRemarks(e.target.value)} rows={4}
                                            placeholder="Provide detailed analytical assessment. Explain why this activity is suspicious, what patterns were detected, and justify the risk score..."
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40 resize-none" />
                                    </div>
                                </div>
                            )}

                            {/* ── STEP 5: Evidence & Docs ── */}
                            {step === 5 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<FileText size={16} />} title="Evidence & Supporting Documents" sub="Attach all evidence required for FIU-IND submission" />

                                    {/* Doc checklist */}
                                    <div className="space-y-2">
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Evidence Checklist — select all that are attached</p>
                                        {[
                                            'Transaction logs / statement extract',
                                            'Account opening documents (KYC)',
                                            'ML / AML system alert screenshot',
                                            'Counterparty account details',
                                            'Network / transaction graph analysis',
                                            'Communication records (email / chat)',
                                            'IP / device geolocation data',
                                            'CIBIL / credit bureau report',
                                        ].map(doc => (
                                            <label key={doc} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800/50 cursor-pointer transition-all">
                                                <button type="button" onClick={() => setDocs(prev => prev.includes(doc) ? prev.filter(d => d !== doc) : [...prev, doc])}
                                                    className={cn('w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', docs.includes(doc) ? 'bg-violet-600 border-violet-600' : 'border-slate-300 dark:border-neutral-600')}>
                                                    {docs.includes(doc) && <Check size={10} className="text-white" />}
                                                </button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{doc}</span>
                                                {docs.includes(doc) && <span className="ml-auto text-[10px] font-bold text-emerald-600">✓ Attached</span>}
                                            </label>
                                        ))}
                                    </div>

                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block"><span className="text-red-500">*</span> Full Case Description (for FIU-IND narrative)</label>
                                        <textarea value={caseDesc} onChange={e => setCaseDesc(e.target.value)} rows={5}
                                            placeholder="Write the complete narrative for the FIU-IND report. Include: what happened, when, how detected, what transactions are involved, why it is suspicious, and what action has been taken..."
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40 resize-none" />
                                        <p className="text-[10px] text-slate-400 mt-1">{caseDesc.length} chars · Minimum 200 chars recommended for FIU compliance</p>
                                    </div>
                                    <IBox>All evidence must be preserved in tamper-proof storage. Chain of custody must be maintained per PMLA audit trail requirements. Do not alter original logs.</IBox>
                                </div>
                            )}

                            {/* ── STEP 6: Regulatory Info ── */}
                            {step === 6 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Globe size={16} />} title="Regulatory & Compliance Information" sub="FIU-IND filing classification and statutory references" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Sel label="FIU-IND Report Type" options={['Suspicious Transaction Report (STR)', 'Cash Transaction Report (CTR)', 'Cross-Border Wire Transfer Report (CBWTR)', 'Non-Profit Organisation Report (NTR)']} value={fiuCategory} onChange={setFiuCategory} required />
                                        <Sel label="PMLA Section" options={['Section 12', 'Section 12A', 'Section 12AA', 'Section 13', 'Section 12 & 13']} value={pmlaSection} onChange={setPmlaSection} />
                                    </div>
                                    <Inp label="Regulatory Reference" value={regulatoryRef} onChange={setRegulatoryRef} placeholder="e.g. PMLA 2002, Section 12" note="Primary statutory reference for this filing" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Filing Deadline (FIU-IND)" value={filingDeadline} onChange={setFilingDeadline} placeholder="DD/MM/YYYY" note="Must be within 7 days of detection" required />
                                        <Chips label="Cross-Border Transaction?" options={['No', 'Yes — Inward', 'Yes — Outward']} value={crossBorder} onChange={setCrossBorder} />
                                    </div>
                                    {crossBorder !== 'No' && <IBox warn>Cross-border transaction — CBWTR filing required in addition to STR. FATF Recommendation 16 applies. RBI Forex Department must be notified if above FEMA threshold.</IBox>}

                                    {/* Regulatory summary card */}
                                    <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                        <p className="text-[10px] font-bold text-violet-700 dark:text-violet-400 uppercase mb-3 tracking-wider">Regulatory Filing Summary</p>
                                        <div className="space-y-1.5">
                                            {[
                                                ['Report Type', fiuCategory],
                                                ['PMLA Section', pmlaSection],
                                                ['Filing Deadline', filingDeadline],
                                                ['Cross-Border', crossBorder],
                                                ['Category', category || '— Not selected'],
                                                ['Priority', priority],
                                            ].map(([l, v]) => (
                                                <div key={l} className="flex justify-between text-[11px]">
                                                    <span className="text-slate-500">{l}</span>
                                                    <span className="font-bold text-slate-700 dark:text-slate-300">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── STEP 7: Analyst Assignment ── */}
                            {step === 7 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<User size={16} />} title="Analyst Assignment & Supervision" sub="Assign the investigating officer and MLRO supervisor" />
                                    <div className="space-y-3">
                                        {ANALYSTS.map(a => (
                                            <button key={a.name} type="button" onClick={() => setAssignedTo(a.name)}
                                                className={cn('w-full p-4 rounded-xl border text-left transition-all', assignedTo === a.name ? 'border-violet-400 bg-violet-50 dark:bg-violet-900/10 ring-2 ring-violet-400/30' : 'border-slate-200 dark:border-neutral-700 hover:border-violet-300')}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 flex items-center justify-center text-white font-black text-sm">{a.name[0]}</div>
                                                        <div>
                                                            <p className={cn('text-sm font-bold', assignedTo === a.name ? 'text-violet-700 dark:text-violet-400' : 'text-slate-800 dark:text-white')}>{a.name}</p>
                                                            <p className="text-[10px] text-slate-400">{a.role} · {a.exp} experience</p>
                                                            <p className="text-[10px] text-slate-500 mt-0.5">Speciality: {a.speciality}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-black text-violet-600">{a.sars}</p>
                                                        <p className="text-[10px] text-slate-400">SARs filed</p>
                                                    </div>
                                                </div>
                                                {assignedTo === a.name && (
                                                    <div className="mt-2 pt-2 border-t border-violet-100 dark:border-violet-900/30 flex items-center gap-1.5 text-[10px] text-violet-600 dark:text-violet-400">
                                                        <Check size={10} /> Selected as primary investigator
                                                    </div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                    <Sel label="MLRO / Supervisor Approval" options={['Kiran Bhat (MLRO)', 'Suresh Nambiar (Deputy MLRO)', 'Compliance Director', 'Senior Management']} value={supervisorApproval} onChange={setSupervisorApproval} />
                                    <IBox>The assigned analyst will receive an immediate notification and is required to begin investigation within 2 hours of assignment per internal SLA policy.</IBox>
                                </div>
                            )}

                            {/* ── STEP 8: Review & Consent ── */}
                            {step === 8 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Lock size={16} />} title="Review, Authorisation & OTP" sub="Verify all details and authorize SAR submission to FIU-IND" />

                                    {/* Summary card */}
                                    <div className="rounded-2xl border border-violet-200 dark:border-violet-900/30 bg-violet-50 dark:bg-violet-900/10 overflow-hidden">
                                        <div className="px-4 py-3 flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                            <p className="text-xs font-bold text-white">SAR Filing Summary — {sarRef}</p>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', priority === 'Critical' ? 'bg-red-500 text-white' : priority === 'High' ? 'bg-orange-500 text-white' : 'bg-amber-400 text-white')}>{priority}</span>
                                        </div>
                                        <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-2">
                                            {[
                                                ['SAR Reference', sarRef],
                                                ['Subject', subjectName || '—'],
                                                ['Account No.', accNo || '—'],
                                                ['Category', category || '—'],
                                                ['Amount', txnAmount ? fmt(parseInt(txnAmount)) : '—'],
                                                ['Risk Score', mlScore ? `${mlScore}/100` : '—'],
                                                ['Channel', txnChannel],
                                                ['Location', subjectLocation || '—'],
                                                ['Filing Deadline', filingDeadline],
                                                ['Report Type', fiuCategory],
                                                ['Assigned To', assignedTo],
                                                ['Supervisor', supervisorApproval],
                                                ['Evidence Docs', `${docs.length} attached`],
                                                ['Cross-Border', crossBorder],
                                            ].map(([l, v]) => (
                                                <div key={l} className="flex justify-between gap-2 py-1.5 border-b border-violet-100 dark:border-violet-900/20 last:border-0">
                                                    <span className="text-[11px] text-slate-500">{l}</span>
                                                    <span className="text-[11px] font-bold text-slate-800 dark:text-white text-right">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Consents */}
                                    <div className="space-y-2.5">
                                        {[
                                            'I confirm all information provided is accurate, complete, and to the best of my knowledge',
                                            'I acknowledge this SAR will be filed with FIU-IND under PMLA 2002, Section 12 and is subject to regulatory review',
                                            'I confirm no "tipping-off" has occurred — the subject has NOT been informed of this filing (Section 45 PMLA)',
                                            'I authorize the submission of this report and accept responsibility for its contents as investigating officer',
                                        ].map((c, i) => (
                                            <label key={i} className="flex items-start gap-3 cursor-pointer">
                                                <button type="button" onClick={() => setConsents(prev => { const n = [...prev]; n[i] = !n[i]; return n; })}
                                                    className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', consents[i] ? 'bg-violet-600 border-violet-600' : 'border-slate-300 dark:border-neutral-600')}>
                                                    {consents[i] && <Check size={10} className="text-white" />}
                                                </button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                            </label>
                                        ))}
                                    </div>

                                    {/* OTP */}
                                    <div className="flex gap-3 items-end">
                                        <div className="flex-1">
                                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">OTP Authorization (sent to registered mobile)</label>
                                            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter 6-digit OTP" maxLength={6}
                                                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 font-mono tracking-widest" />
                                        </div>
                                        <button type="button" onClick={() => setOtpSent(true)}
                                            className={cn('px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all', otpSent ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'text-white hover:opacity-90')}
                                            style={!otpSent ? { background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' } : {}}>
                                            {otpSent ? <><Check size={12} className="inline mr-1" />Sent</> : <><Send size={12} className="inline mr-1" />Send OTP</>}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ── STEP 9: Success ── */}
                            {step === 9 && (
                                <div className="text-center py-10 space-y-6">
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                        className="w-24 h-24 rounded-full flex items-center justify-center shadow-2xl shadow-violet-200 dark:shadow-none mx-auto"
                                        style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                        <Check size={40} className="text-white" strokeWidth={3} />
                                    </motion.div>
                                    <div>
                                        <h2 className="text-xl font-black text-slate-800 dark:text-white">SAR Successfully Filed!</h2>
                                        <p className="text-sm text-slate-400 mt-1">Report submitted to FIU-IND. Reference: <span className="font-mono font-bold text-violet-600">{sarRef}</span></p>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto text-left">
                                        {[
                                            ['SAR Reference', sarRef],
                                            ['Category', category || 'Money Laundering'],
                                            ['Assigned To', assignedTo],
                                            ['Filing Deadline', filingDeadline],
                                        ].map(([l, v]) => (
                                            <div key={l} className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                                <p className="text-[10px] text-slate-400">{l}</p>
                                                <p className="text-xs font-black text-violet-700 dark:text-violet-400 mt-0.5">{v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2 max-w-sm mx-auto">
                                        {[
                                            'SAR logged in compliance register',
                                            'FIU-IND STR submission queued',
                                            'Analyst notified via secure channel',
                                            'MLRO approval request sent',
                                            'Filing deadline reminder set',
                                            'Audit trail created and locked',
                                        ].map((a, i) => (
                                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                                                className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 justify-center">
                                                <Check size={12} className="flex-shrink-0" />{a}
                                            </motion.div>
                                        ))}
                                    </div>
                                    <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-white text-sm font-bold transition-all shadow-sm hover:opacity-90"
                                        style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                        Done — Back to SAR Register
                                    </button>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer Nav */}
                {step < 9 && (
                    <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 rounded-b-2xl">
                        <button type="button" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                            <ChevronLeft size={14} /> Back
                        </button>
                        <div className="text-[11px] text-slate-400">
                            <span className="font-bold text-slate-600 dark:text-slate-300">{step}/8</span> — {STEPS[step - 1]?.title}
                        </div>
                        {step === 8
                            ? <button type="button" onClick={handleSubmit} disabled={!canNext()}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm hover:opacity-90"
                                style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>
                                <CheckCircle2 size={14} /> Submit SAR to FIU-IND
                            </button>
                            : <button type="button" onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm hover:opacity-90"
                                style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                Next <ChevronRight size={14} />
                            </button>
                        }
                    </div>
                )}
            </div>
        </div>
    );
}
