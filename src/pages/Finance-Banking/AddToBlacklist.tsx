import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ShieldX, Search, User, FileText, AlertTriangle,
    CheckCircle2, ChevronRight, ChevronLeft, Ban, Flag,
    Calendar, Building2, Scale, Lock, Upload, X,
    Info, Shield, Zap, Clock, Send, Check
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type BLReason = 'Fraud' | 'AML' | 'Defaulter' | 'Identity Theft' | 'Compliance' | 'Court Order';
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type Department = 'Risk Team' | 'Compliance' | 'Loan Dept.' | 'Legal Dept.' | 'Branch Mgr.' | 'Audit Team' | 'FIU-India';

interface BLForm {
    // Step 1 — Customer
    searchQuery: string; customerId: string; customerName: string; city: string; accountType: string;
    // Step 2 — Case
    reason: BLReason | ''; severity: Severity | ''; caseRef: string; flaggedBy: Department | ''; incidentDate: string;
    // Step 3 — Evidence
    notes: string; lossExposure: string; frozenBalance: string;
    fir: boolean; kycReport: boolean; bankStatement: boolean; courtOrder: boolean; otherDocs: boolean;
    // Step 4 — Review
    confirmedBy: string; designation: string; authorityCode: string;
}

interface Props { onBack: () => void; onSubmit?: (form: BLForm) => void; }

// ─── Mock Customer Search ──────────────────────────────────────────────────────
const MOCK_CUSTOMERS = [
    { id: 'CIF-00291', name: 'Ramesh Gupta', city: 'Mumbai', type: 'Individual' },
    { id: 'CIF-00712', name: 'Seema Desai', city: 'Pune', type: 'Individual' },
    { id: 'CIF-00483', name: 'Arun Joshi', city: 'Delhi', type: 'NRI' },
    { id: 'CIF-00921', name: 'Bunty Sharma', city: 'Kolkata', type: 'Individual' },
    { id: 'CIF-01104', name: 'Leena Nair', city: 'Chennai', type: 'Individual' },
];

// ─── Steps ────────────────────────────────────────────────────────────────────
const STEPS = [
    { id: 1, label: 'Customer', icon: <User size={14} /> },
    { id: 2, label: 'Case Info', icon: <Shield size={14} /> },
    { id: 3, label: 'Evidence', icon: <FileText size={14} /> },
    { id: 4, label: 'Confirm', icon: <CheckCircle2 size={14} /> },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });

const REASONS: { value: BLReason; label: string; desc: string; color: string; icon: React.ReactNode }[] = [
    { value: 'Fraud', label: 'Fraud', desc: 'Deceptive financial activities or misrepresentation', color: 'border-red-300 bg-red-50 dark:bg-red-900/10 dark:border-red-800', icon: <Ban size={16} className="text-red-500" /> },
    { value: 'AML', label: 'AML', desc: 'Anti-money laundering — suspicious fund flows', color: 'border-orange-300 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-800', icon: <Zap size={16} className="text-orange-500" /> },
    { value: 'Defaulter', label: 'Defaulter', desc: 'Persistent loan/EMI default, NPA classification', color: 'border-amber-300 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={16} className="text-amber-500" /> },
    { value: 'Identity Theft', label: 'Identity Theft', desc: 'Account opened or used with forged/stolen identity', color: 'border-purple-300 bg-purple-50 dark:bg-purple-900/10 dark:border-purple-800', icon: <User size={16} className="text-purple-500" /> },
    { value: 'Compliance', label: 'Compliance', desc: 'Regulatory or policy violation by the customer', color: 'border-sky-300 bg-sky-50 dark:bg-sky-900/10 dark:border-sky-800', icon: <Shield size={16} className="text-sky-500" /> },
    { value: 'Court Order', label: 'Court Order', desc: 'Court-mandated freeze or blacklist directive', color: 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-800', icon: <Scale size={16} className="text-indigo-500" /> },
];

const SEVERITIES: { value: Severity; color: string; bg: string; desc: string }[] = [
    { value: 'Critical', color: 'text-red-700 dark:text-red-400', bg: 'border-red-300    bg-red-50    dark:bg-red-900/10    dark:border-red-700', desc: 'Immediate escalation — FIR or court involvement' },
    { value: 'High', color: 'text-orange-700 dark:text-orange-400', bg: 'border-orange-300 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-700', desc: 'Significant risk — compliance team action required' },
    { value: 'Medium', color: 'text-amber-700 dark:text-amber-400', bg: 'border-amber-300  bg-amber-50  dark:bg-amber-900/10  dark:border-amber-700', desc: 'Moderate concern — standard review process' },
    { value: 'Low', color: 'text-indigo-700 dark:text-indigo-400', bg: 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-700', desc: 'Minor infraction — monitoring advised' },
];

function Label({ children }: { children: React.ReactNode }) {
    return <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">{children}</label>;
}
function Input({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input {...props} className={cn(
            'w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 focus:border-red-400 transition-all',
            props.className
        )} />
    );
}
function Textarea({ ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea {...props} className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 focus:border-red-400 transition-all resize-none" />
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AddToBlacklist({ onBack, onSubmit }: Props) {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [arn, setArn] = useState('');
    const [searching, setSearching] = useState(false);
    const [searchResults, setSearchResults] = useState<typeof MOCK_CUSTOMERS>([]);

    const [form, setForm] = useState<BLForm>({
        searchQuery: '', customerId: '', customerName: '', city: '', accountType: '',
        reason: '', severity: '', caseRef: '', flaggedBy: '', incidentDate: '',
        notes: '', lossExposure: '', frozenBalance: '',
        fir: false, kycReport: false, bankStatement: false, courtOrder: false, otherDocs: false,
        confirmedBy: '', designation: '', authorityCode: '',
    });

    const set = (k: keyof BLForm, v: any) => setForm(f => ({ ...f, [k]: v }));

    const handleSearch = () => {
        if (!form.searchQuery) return;
        setSearching(true);
        setTimeout(() => {
            const q = form.searchQuery.toLowerCase();
            setSearchResults(MOCK_CUSTOMERS.filter(c =>
                c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)
            ));
            setSearching(false);
        }, 600);
    };

    const selectCustomer = (c: typeof MOCK_CUSTOMERS[0]) => {
        set('customerId', c.id);
        set('customerName', c.name);
        set('city', c.city);
        set('accountType', c.type);
        setSearchResults([]);
        set('searchQuery', c.name);
    };

    const canGoNext = () => {
        if (step === 1) return !!form.customerId && !!form.customerName;
        if (step === 2) return !!form.reason && !!form.severity && !!form.caseRef && !!form.flaggedBy && !!form.incidentDate;
        if (step === 3) return !!form.notes;
        if (step === 4) return !!form.confirmedBy && !!form.designation && !!form.authorityCode;
        return false;
    };

    const handleSubmit = () => {
        const newArn = `BL-${10060 + Math.floor(Math.random() * 40)}`;
        setArn(newArn);
        setSubmitted(true);
        onSubmit?.(form);
    };

    // ── Success Screen ───────────────────────────────────────────────────────
    if (submitted) {
        return (
            <div
                className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div
                    className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mb-6">
                    <ShieldX size={36} className="text-red-600 dark:text-red-400" />
                </div>
                <div {...fadeUp(0.1)}>
                    <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">Blacklist Entry Recorded</p>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{form.customerName}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{form.customerId} · {form.city}</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30 mb-6">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Case ID:</span>
                        <span className="text-sm font-bold font-mono text-red-700 dark:text-red-400">{arn}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
                        {[
                            { label: 'Reason', value: form.reason },
                            { label: 'Severity', value: form.severity },
                            { label: 'Flagged', value: form.flaggedBy },
                        ].map(s => (
                            <div key={s.label} className="p-3 bg-slate-50 dark:bg-neutral-800/60 rounded-xl border border-slate-100 dark:border-neutral-800">
                                <p className="text-[10px] text-slate-400 mb-0.5">{s.label}</p>
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{s.value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 justify-center">
                        <button onClick={() => { setSubmitted(false); setStep(1); setForm({ searchQuery: '', customerId: '', customerName: '', city: '', accountType: '', reason: '', severity: '', caseRef: '', flaggedBy: '', incidentDate: '', notes: '', lossExposure: '', frozenBalance: '', fir: false, kycReport: false, bankStatement: false, courtOrder: false, otherDocs: false, confirmedBy: '', designation: '', authorityCode: '' }); }}
                            className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            Add Another
                        </button>
                        <button onClick={onBack}
                            className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm shadow-red-200 dark:shadow-none">
                            <ArrowLeft size={13} /> Back to Registry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="pb-10 max-w-3xl mx-auto">

            {/* ── Header ────────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
                <button onClick={onBack}
                    className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-red-600 hover:border-red-300 shadow-sm transition-all">
                    <ArrowLeft size={15} />
                </button>
                <div>
                    <p className="text-xs text-slate-400">Blacklisted Customers / Add to Blacklist</p>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Ban size={18} className="text-red-500" /> Add Customer to Blacklist
                    </h1>
                </div>
            </div>

            {/* ── Warning Banner ─────────────────────────────────────────── */}
            <div {...fadeUp(0.04)} className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/40 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    <strong>Important:</strong> Blacklisting a customer will immediately freeze all linked accounts, block all transactions, and trigger a compliance notification. This action is logged and auditable. Ensure all evidence is attached before proceeding.
                </p>
            </div>

            {/* ── Step Progress ──────────────────────────────────────────── */}
            <div {...fadeUp(0.06)} className="mb-8">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => {
                        const isDone = step > s.id;
                        const isActive = step === s.id;
                        return (
                            <React.Fragment key={s.id}>
                                <div className="flex flex-col items-center">
                                    <div className={cn('w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all',
                                        isDone ? 'bg-emerald-500 border-emerald-500 text-white' :
                                            isActive ? 'bg-red-600 border-red-600 text-white shadow-md shadow-red-200 dark:shadow-none' :
                                                'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-400')}>
                                        {isDone ? <Check size={14} /> : s.icon}
                                    </div>
                                    <span className={cn('text-[10px] font-semibold mt-1',
                                        isActive ? 'text-red-600 dark:text-red-400' : isDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400')}>{s.label}</span>
                                </div>
                                {i < STEPS.length - 1 && (
                                    <div className={cn('flex-1 h-0.5 mx-2 mb-4 rounded-full transition-all',
                                        step > s.id ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-neutral-700')} />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            {/* ── Form Card ─────────────────────────────────────────────── */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">

                <AnimatePresence mode="wait">

                    {/* ── Step 1: Customer Search ─────────────────────────── */}
                    {step === 1 && (
                        <div key="s1"
                            className="p-6 space-y-5">
                            <div>
                                <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Identify Customer</h2>
                                <p className="text-xs text-slate-400">Search by name or CIF ID, or enter details manually.</p>
                            </div>

                            {/* Search bar */}
                            <div>
                                <Label>Search Customer</Label>
                                <div className="flex gap-2">
                                    <div className="relative flex-1">
                                        <Search size={14} className="absolute left-3.5 top-3 text-slate-400" />
                                        <Input placeholder="Enter name or CIF ID…"
                                            className="pl-9"
                                            value={form.searchQuery}
                                            onChange={e => set('searchQuery', e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleSearch()} />
                                    </div>
                                    <button onClick={handleSearch}
                                        className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors">
                                        {searching ? <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : 'Search'}
                                    </button>
                                </div>

                                {/* Search results */}
                                <AnimatePresence>
                                    {searchResults.length > 0 && (
                                        <div
                                            className="mt-2 border border-slate-200 dark:border-neutral-700 rounded-xl overflow-hidden shadow-lg">
                                            {searchResults.map(c => (
                                                <button key={c.id} onClick={() => selectCustomer(c)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors border-b border-slate-100 dark:border-neutral-800 last:border-0 text-left">
                                                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">{c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white">{c.name}</p>
                                                        <p className="text-[10px] text-slate-400">{c.id} · {c.city} · {c.type}</p>
                                                    </div>
                                                    <ChevronRight size={14} className="text-slate-300" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Or manual */}
                            <div className="flex items-center gap-3">
                                <div className="flex-1 h-px bg-slate-100 dark:bg-neutral-800" />
                                <span className="text-[10px] text-slate-400 font-medium">OR ENTER MANUALLY</span>
                                <div className="flex-1 h-px bg-slate-100 dark:bg-neutral-800" />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <Label>Customer ID (CIF) <span className="text-red-500">*</span></Label>
                                    <Input placeholder="CIF-XXXXX" value={form.customerId} onChange={e => set('customerId', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Full Name <span className="text-red-500">*</span></Label>
                                    <Input placeholder="Customer legal name" value={form.customerName} onChange={e => set('customerName', e.target.value)} />
                                </div>
                                <div>
                                    <Label>City / Branch</Label>
                                    <Input placeholder="City" value={form.city} onChange={e => set('city', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Account Type</Label>
                                    <select value={form.accountType} onChange={e => set('accountType', e.target.value)}
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/40">
                                        <option value="">Select type</option>
                                        {['Individual', 'NRI', 'Corporate', 'Student', 'Senior'].map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Selected customer preview */}
                            <AnimatePresence>
                                {form.customerId && form.customerName && (
                                    <div
                                        className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/40">
                                        <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{form.customerName}</p>
                                            <p className="text-[10px] text-emerald-600 dark:text-emerald-500">{form.customerId}{form.city ? ` · ${form.city}` : ''}</p>
                                        </div>
                                        <button onClick={() => { set('customerId', ''); set('customerName', ''); set('searchQuery', ''); }} className="ml-auto text-slate-400 hover:text-red-500">
                                            <X size={14} />
                                        </button>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* ── Step 2: Case Info ───────────────────────────────── */}
                    {step === 2 && (
                        <div key="s2"
                            className="p-6 space-y-6">
                            <div>
                                <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Case Information</h2>
                                <p className="text-xs text-slate-400">Select the blackList reason, severity, and case details.</p>
                            </div>

                            {/* Reason */}
                            <div>
                                <Label>Reason for Blacklisting <span className="text-red-500">*</span></Label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {REASONS.map(r => (
                                        <button key={r.value} onClick={() => set('reason', r.value)}
                                            className={cn('p-3.5 rounded-xl border-2 text-left transition-all hover:shadow-sm',
                                                form.reason === r.value ? r.color + ' ring-2 ring-offset-1 ring-current' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800')}>
                                            <div className="flex items-center gap-2 mb-1">
                                                {r.icon}
                                                <span className={cn('text-xs font-bold', form.reason === r.value ? '' : 'text-slate-700 dark:text-slate-200')}>{r.label}</span>
                                                {form.reason === r.value && <Check size={12} className="ml-auto text-emerald-500" />}
                                            </div>
                                            <p className="text-[10px] text-slate-400 leading-tight">{r.desc}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Severity */}
                            <div>
                                <Label>Severity Level <span className="text-red-500">*</span></Label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {SEVERITIES.map(s => (
                                        <button key={s.value} onClick={() => set('severity', s.value)}
                                            className={cn('p-3 rounded-xl border-2 text-left transition-all',
                                                form.severity === s.value ? s.bg : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800')}>
                                            <p className={cn('text-xs font-bold mb-0.5', form.severity === s.value ? s.color : 'text-slate-600 dark:text-slate-300')}>{s.value}</p>
                                            <p className="text-[9px] text-slate-400 leading-tight">{s.desc}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <Label>Case / FIR Reference <span className="text-red-500">*</span></Label>
                                    <Input placeholder="FIR-2025-XXXX" value={form.caseRef} onChange={e => set('caseRef', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Flagged By <span className="text-red-500">*</span></Label>
                                    <select value={form.flaggedBy} onChange={e => set('flaggedBy', e.target.value as Department)}
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/40">
                                        <option value="">Select department</option>
                                        {['Risk Team', 'Compliance', 'Loan Dept.', 'Legal Dept.', 'Branch Mgr.', 'Audit Team', 'FIU-India'].map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <Label>Date of Incident <span className="text-red-500">*</span></Label>
                                    <Input type="date" value={form.incidentDate} onChange={e => set('incidentDate', e.target.value)} max={new Date().toISOString().split('T')[0]} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Step 3: Evidence ────────────────────────────────── */}
                    {step === 3 && (
                        <div key="s3"
                            className="p-6 space-y-5">
                            <div>
                                <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Evidence & Financial Details</h2>
                                <p className="text-xs text-slate-400">Attach supporting documents and provide financial impact details.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <Label>Estimated Loss Exposure (₹)</Label>
                                    <Input placeholder="e.g. 480000" type="number" value={form.lossExposure} onChange={e => set('lossExposure', e.target.value)} />
                                </div>
                                <div>
                                    <Label>Balance to Freeze (₹)</Label>
                                    <Input placeholder="e.g. 24000" type="number" value={form.frozenBalance} onChange={e => set('frozenBalance', e.target.value)} />
                                </div>
                            </div>

                            <div>
                                <Label>Officer Notes / Justification <span className="text-red-500">*</span></Label>
                                <Textarea rows={4} placeholder="Describe the incident, evidence found, and reason for blacklisting in detail…" value={form.notes} onChange={e => set('notes', e.target.value)} />
                                <p className="text-[10px] text-slate-400 mt-1">{form.notes.length} characters · minimum 20 recommended</p>
                            </div>

                            {/* Documents checklist */}
                            <div>
                                <Label>Supporting Documents Attached</Label>
                                <div className="space-y-2">
                                    {[
                                        { k: 'fir', label: 'FIR / Police Report copy' },
                                        { k: 'kycReport', label: 'KYC Verification Report' },
                                        { k: 'bankStatement', label: 'Bank Statement (last 6 months)' },
                                        { k: 'courtOrder', label: 'Court Order / Legal Notice' },
                                        { k: 'otherDocs', label: 'Other supporting documents' },
                                    ].map(d => (
                                        <label key={d.k} className={cn('flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all',
                                            (form as any)[d.k] ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-800' : 'border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                                            <div className={cn('w-5 h-5 rounded-md flex items-center justify-center border-2 flex-shrink-0 transition-all',
                                                (form as any)[d.k] ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-neutral-600')}>
                                                {(form as any)[d.k] && <Check size={11} className="text-white" />}
                                            </div>
                                            <input type="checkbox" className="sr-only" checked={(form as any)[d.k]} onChange={e => set(d.k as keyof BLForm, e.target.checked)} />
                                            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{d.label}</span>
                                            {(form as any)[d.k] && <Upload size={12} className="ml-auto text-emerald-500" />}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Step 4: Confirm & Authorize ─────────────────────── */}
                    {step === 4 && (
                        <div key="s4"
                            className="p-6 space-y-5">
                            <div>
                                <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Authorization & Review</h2>
                                <p className="text-xs text-slate-400">Review all details and authorize the blacklist entry.</p>
                            </div>

                            {/* Summary card */}
                            <div className="rounded-2xl border border-red-100 dark:border-red-900/30 bg-red-50/40 dark:bg-red-900/5 overflow-hidden">
                                <div className="bg-gradient-to-r from-red-600 to-red-700 px-5 py-3 flex items-center gap-3">
                                    <ShieldX size={16} className="text-white" />
                                    <p className="text-sm font-bold text-white">Blacklist Summary</p>
                                </div>
                                <div className="p-4 grid grid-cols-2 gap-3 text-xs">
                                    {[
                                        { l: 'Customer', v: form.customerName },
                                        { l: 'CIF ID', v: form.customerId },
                                        { l: 'Reason', v: form.reason },
                                        { l: 'Severity', v: form.severity },
                                        { l: 'Case Ref.', v: form.caseRef },
                                        { l: 'Flagged By', v: form.flaggedBy },
                                        { l: 'Incident', v: form.incidentDate },
                                        { l: 'Exposure', v: form.lossExposure ? `₹${Number(form.lossExposure).toLocaleString('en-IN')}` : '—' },
                                    ].map(r => (
                                        <div key={r.l} className="flex flex-col gap-0.5">
                                            <span className="text-[10px] text-slate-400">{r.l}</span>
                                            <span className="font-semibold text-slate-700 dark:text-slate-200">{r.v || '—'}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Authorization */}
                            <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-800/40 bg-amber-50 dark:bg-amber-900/10">
                                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                                    <Lock size={12} /> Authorizing Officer Details
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div>
                                        <Label>Officer Name <span className="text-red-500">*</span></Label>
                                        <Input placeholder="Full name" value={form.confirmedBy} onChange={e => set('confirmedBy', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label>Designation <span className="text-red-500">*</span></Label>
                                        <Input placeholder="e.g. Compliance Officer" value={form.designation} onChange={e => set('designation', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label>Authority Code <span className="text-red-500">*</span></Label>
                                        <Input placeholder="AUTH-XXXX" value={form.authorityCode} onChange={e => set('authorityCode', e.target.value)} />
                                    </div>
                                </div>
                            </div>

                            {/* Final disclaimer */}
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/40 border border-slate-200 dark:border-neutral-700">
                                <div className="flex items-start gap-2">
                                    <Info size={13} className="text-slate-400 flex-shrink-0 mt-0.5" />
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                        By submitting, you confirm that all provided information is accurate and lawful. This action will instantly freeze the customer's accounts, block all access, and notify the Compliance and Legal Departments. This entry will be permanently logged under your authority code.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                </AnimatePresence>

                {/* ── Footer Navigation ─────────────────────────────────── */}
                <div className="px-6 py-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                    <button onClick={() => step > 1 ? setStep(s => s - 1) : onBack()}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                        <ChevronLeft size={14} /> {step === 1 ? 'Cancel' : 'Back'}
                    </button>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400">Step {step} of {STEPS.length}</span>
                        {step < 4 ? (
                            <button onClick={() => canGoNext() && setStep(s => s + 1)}
                                disabled={!canGoNext()}
                                className={cn('flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl transition-all',
                                    canGoNext()
                                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200 dark:shadow-none'
                                        : 'bg-slate-100 dark:bg-neutral-800 text-slate-400 cursor-not-allowed')}>
                                Continue <ChevronRight size={14} />
                            </button>
                        ) : (
                            <button onClick={handleSubmit} disabled={!canGoNext()}
                                className={cn('flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl transition-all',
                                    canGoNext()
                                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200 dark:shadow-none'
                                        : 'bg-slate-100 dark:bg-neutral-800 text-slate-400 cursor-not-allowed')}>
                                <Ban size={13} /> Submit Blacklist Entry
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
