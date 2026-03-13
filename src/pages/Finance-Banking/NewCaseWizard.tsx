import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, ChevronLeft, ChevronRight, X, CheckCircle2,
    AlertTriangle, User, Banknote, FileText, Zap, Send, Lock
} from 'lucide-react';

interface Props { onClose: () => void; }

type FraudType = 'Card Fraud' | 'Cyber Fraud' | 'Identity Theft' | 'Phishing' | 'Internal Fraud' | 'Cheque Fraud' | 'Loan Fraud' | 'UPI Fraud';
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type CaseStatus = 'Open' | 'Under Investigation';

interface Form {
    customerName: string; accountNo: string; accountType: string; branch: string;
    contactPhone: string; contactEmail: string;
    fraudType: FraudType | ''; otherType: string;
    fraudAmount: string; currency: string; transactionDate: string; transactionRef: string;
    channel: string; description: string;
    severity: Severity | ''; priority: 'Immediate' | 'Standard' | 'Low' | '';
    assignTo: string; targetResolutionDays: string; status: CaseStatus;
    legalBasis: string; notifyRBI: boolean; notifyNPCI: boolean; notifyPolice: boolean; notifyCERT: boolean;
    initialSteps: string; notes: string;
}

const STEPS = ['Complainant', 'Fraud Details', 'Severity & Priority', 'Regulatory', 'Actions', 'Review'];

const FRAUD_TYPES: { value: FraudType; icon: string; label: string; basis: string }[] = [
    { value: 'Card Fraud', icon: '💳', label: 'Card / ATM Fraud', basis: 'RBI Fraud Classification 2024 · NPCI · IPC S.420' },
    { value: 'Cyber Fraud', icon: '🌐', label: 'Cyber / BEC Fraud', basis: 'IT Act S.66D · CERT-In · RBI Cyber Framework 2021' },
    { value: 'Identity Theft', icon: '🪪', label: 'Identity Theft', basis: 'IT Act S.66C · Aadhaar Act · IPC S.468' },
    { value: 'Phishing', icon: '🎣', label: 'Phishing / Vishing', basis: 'IT Act S.66D · TRAI Regulations · IPC S.420' },
    { value: 'Internal Fraud', icon: '🏛️', label: 'Internal / Employee', basis: 'Banking Regulation Act S.47 · IPC S.409' },
    { value: 'Cheque Fraud', icon: '📝', label: 'Cheque / Forgery', basis: 'NI Act S.138 · CTS-2010 · IPC S.467' },
    { value: 'Loan Fraud', icon: '🏦', label: 'Loan / Credit Fraud', basis: 'PMLA 2002 · SARFAESI Act · IPC S.420' },
    { value: 'UPI Fraud', icon: '📱', label: 'UPI / Mobile Fraud', basis: 'NPCI UPI Framework · IT Act · RBI PPSSM 2023' },
];
const CHANNELS = ['Mobile App', 'NetBanking', 'ATM', 'Branch', 'Phone / IVR', 'POS / Merchant', 'UPI', 'Email', 'Other'];
const OFFICERS = ['Priya Menon', 'Rahul Verma', 'Arjun Nair', 'Meera Iyer', 'Karan Shah', 'Rohit Sen'];
const BRANCHES = ['Andheri West, MH', 'Delhi North', 'Mumbai Central', 'Chennai Central, TN', 'Hyderabad South, TS', 'Ahmedabad, GJ', 'Pune, MH', 'Surat, GJ', 'Kochi, KL', 'Jaipur, RJ', 'Lucknow, UP'];
const ACCT_TYPES = ['Savings', 'Current', 'Fixed Deposit', 'NRI', 'Loan / Credit'];

const inputCls = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/40 transition-all";
const Field = ({ label, required, children, hint }: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) => (
    <div>
        <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {children}
        {hint && <p className="text-[10px] text-slate-400 mt-1">{hint}</p>}
    </div>
);

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const genRef = () => `FRD-2025-${String(Math.floor(Math.random() * 900 + 100)).padStart(4, '0')}`;

export default function NewCaseWizard({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [caseRef] = useState(genRef());

    const [form, setForm] = useState<Form>({
        customerName: '', accountNo: '', accountType: '', branch: '',
        contactPhone: '', contactEmail: '',
        fraudType: '', otherType: '',
        fraudAmount: '', currency: 'INR', transactionDate: '2025-03-05', transactionRef: '',
        channel: '', description: '',
        severity: '', priority: '', assignTo: '', targetResolutionDays: '7', status: 'Open',
        legalBasis: '', notifyRBI: true, notifyNPCI: false, notifyPolice: false, notifyCERT: false,
        initialSteps: '', notes: '',
    });

    const set = (k: keyof Form, v: any) => setForm(p => ({ ...p, [k]: v }));

    const canNext = () => {
        if (step === 0) return form.customerName.trim() && form.accountNo.trim() && form.accountType && form.branch;
        if (step === 1) return form.fraudType && form.fraudAmount.trim() && form.channel && form.description.trim();
        if (step === 2) return form.severity && form.priority && form.assignTo;
        if (step === 3) return form.legalBasis.trim();
        return true;
    };

    // Auto-fill legal basis when fraud type changes
    const pickType = (t: typeof FRAUD_TYPES[0]) => {
        set('fraudType', t.value);
        if (!form.legalBasis) set('legalBasis', t.basis);
        // auto NPCI for card/UPI
        if (t.value === 'Card Fraud' || t.value === 'UPI Fraud') set('notifyNPCI', true);
        if (t.value === 'Cyber Fraud' || t.value === 'Phishing') set('notifyCERT', true);
    };

    if (done) return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center py-20 space-y-5">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <ShieldAlert size={36} className="text-orange-600" />
            </motion.div>
            <motion.div {...fd(0.1)} className="text-center space-y-2">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">Fraud Case Opened</h2>
                <p className="text-sm text-slate-500">Reference: <span className="font-mono font-bold text-orange-600">{caseRef}</span></p>
                <p className="text-xs text-slate-400">Case assigned to {form.assignTo} · Priority: {form.priority}</p>
            </motion.div>
            <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 max-w-sm w-full space-y-2">
                {[
                    { l: 'Case Ref', v: caseRef },
                    { l: 'Customer', v: form.customerName },
                    { l: 'Account No.', v: form.accountNo },
                    { l: 'Fraud Type', v: form.fraudType },
                    { l: 'Amount', v: form.fraudAmount ? `₹${Number(form.fraudAmount).toLocaleString('en-IN')}` : '—' },
                    { l: 'Severity', v: form.severity },
                    { l: 'Assigned To', v: form.assignTo },
                ].map(r => (
                    <div key={r.l} className="flex justify-between text-xs">
                        <span className="text-slate-400">{r.l}</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{r.v}</span>
                    </div>
                ))}
            </motion.div>
            <motion.div {...fd(0.28)} className="flex gap-3 flex-wrap justify-center">
                <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>↩ Back to Cases</button>
                <button onClick={() => { setDone(false); setStep(0); }}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">
                    + Open Another Case
                </button>
            </motion.div>
        </div>
    );

    return (
        <div className="space-y-6 pb-12 max-w-4xl mx-auto">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-orange-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Fraud Cases
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-800 dark:text-white">New Fraud Case</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md"
                            style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                            <ShieldAlert size={18} />
                        </div>
                        New Fraud Case
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">RBI Fraud Classification 2024 · IT Act 2000 · IPC Regulations</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-all">
                    <X size={16} />
                </button>
            </motion.div>

            {/* Step Progress */}
            <motion.div {...fd(0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-1">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-1">
                                <div onClick={() => i < step && setStep(i)}
                                    className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                                        i < step ? 'bg-emerald-500 text-white cursor-pointer hover:scale-105' :
                                            i === step ? 'text-white shadow-lg' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i === step ? { background: 'linear-gradient(135deg,#ea580c,#9f1239)' } : {}}>
                                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold text-center leading-tight hidden sm:block',
                                    i === step ? 'text-orange-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>
                                    {s}
                                </span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={cn('flex-1 h-0.5 rounded-full mb-4', i < step ? 'bg-emerald-500' : 'bg-slate-100 dark:bg-neutral-800')} />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Form */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-neutral-800">
                    <p className="text-sm font-black text-slate-800 dark:text-white">Step {step + 1}: {STEPS[step]}</p>
                    <p className="text-[11px] text-slate-400">Complete all required fields to proceed</p>
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}
                            className="space-y-5">

                            {/* STEP 0 — COMPLAINANT */}
                            {step === 0 && (
                                <>
                                    <div className="bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 rounded-xl p-4 text-xs text-sky-700 dark:text-sky-400">
                                        Enter the details of the account holder / complainant. Ensure identity is verified before proceeding.
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Field label="Customer Name" required>
                                            <input value={form.customerName} onChange={e => set('customerName', e.target.value)} className={inputCls} placeholder="Full legal name" />
                                        </Field>
                                        <Field label="Account Number" required>
                                            <input value={form.accountNo} onChange={e => set('accountNo', e.target.value)} className={inputCls} placeholder="e.g. SB1029384" />
                                        </Field>
                                        <Field label="Account Type" required>
                                            <select value={form.accountType} onChange={e => set('accountType', e.target.value)} className={inputCls}>
                                                <option value="">Select type</option>
                                                {ACCT_TYPES.map(t => <option key={t}>{t}</option>)}
                                            </select>
                                        </Field>
                                        <Field label="Branch" required>
                                            <select value={form.branch} onChange={e => set('branch', e.target.value)} className={inputCls}>
                                                <option value="">Select branch</option>
                                                {BRANCHES.map(b => <option key={b}>{b}</option>)}
                                            </select>
                                        </Field>
                                        <Field label="Contact Phone">
                                            <input value={form.contactPhone} onChange={e => set('contactPhone', e.target.value)} className={inputCls} placeholder="+91 XXXXX XXXXX" />
                                        </Field>
                                        <Field label="Contact Email">
                                            <input value={form.contactEmail} onChange={e => set('contactEmail', e.target.value)} className={inputCls} placeholder="customer@email.com" type="email" />
                                        </Field>
                                    </div>
                                </>
                            )}

                            {/* STEP 1 — FRAUD DETAILS */}
                            {step === 1 && (
                                <>
                                    <Field label="Fraud Type" required>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                            {FRAUD_TYPES.map(t => (
                                                <button key={t.value} type="button" onClick={() => pickType(t)}
                                                    className={cn('p-3 rounded-xl border text-left transition-all', form.fraudType === t.value ? 'border-orange-400 ring-2 ring-orange-400/20 bg-orange-50 dark:bg-orange-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-orange-200')}>
                                                    <p className="text-xl mb-0.5">{t.icon}</p>
                                                    <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{t.value}</p>
                                                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">{t.label}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </Field>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Field label="Fraud Amount (₹)" required>
                                            <input value={form.fraudAmount} onChange={e => set('fraudAmount', e.target.value)} type="number" className={inputCls} placeholder="Amount in INR" min="0" />
                                        </Field>
                                        <Field label="Transaction Date" required>
                                            <input value={form.transactionDate} onChange={e => set('transactionDate', e.target.value)} type="date" className={inputCls} />
                                        </Field>
                                        <Field label="Transaction / UTR Reference">
                                            <input value={form.transactionRef} onChange={e => set('transactionRef', e.target.value)} className={inputCls} placeholder="e.g. UTR12345678, TXN98765" />
                                        </Field>
                                        <Field label="Channel / Medium" required>
                                            <select value={form.channel} onChange={e => set('channel', e.target.value)} className={inputCls}>
                                                <option value="">Select channel</option>
                                                {CHANNELS.map(ch => <option key={ch}>{ch}</option>)}
                                            </select>
                                        </Field>
                                    </div>
                                    <Field label="Fraud Description" required>
                                        <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4} className={inputCls + ' resize-none'}
                                            placeholder="Describe what happened — modus operandi, timeline, parties involved, how fraud was discovered..." />
                                    </Field>
                                </>
                            )}

                            {/* STEP 2 — SEVERITY & PRIORITY */}
                            {step === 2 && (
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-3">Severity Level <span className="text-red-500">*</span></p>
                                        {([
                                            { v: 'Critical', icon: '🔴', desc: 'Immediate board + regulatory action required', c: 'border-red-400 bg-red-50 text-red-700' },
                                            { v: 'High', icon: '🟠', desc: 'Escalate to risk committee within 24h', c: 'border-orange-400 bg-orange-50 text-orange-700' },
                                            { v: 'Medium', icon: '🟡', desc: 'Standard investigation with monitoring', c: 'border-amber-400 bg-amber-50 text-amber-700' },
                                            { v: 'Low', icon: '🔵', desc: 'Routine review — low financial impact', c: 'border-sky-400 bg-sky-50 text-sky-700' },
                                        ] as const).map(l => (
                                            <button key={l.v} type="button" onClick={() => set('severity', l.v)}
                                                className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all', form.severity === l.v ? l.c + ' ring-2 ring-offset-0' : 'border-slate-200 dark:border-neutral-700 hover:border-orange-200')}>
                                                <span className="text-lg flex-shrink-0">{l.icon}</span>
                                                <div>
                                                    <p className="text-xs font-bold">{l.v}</p>
                                                    <p className="text-[10px] opacity-70">{l.desc}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-3">Response Priority <span className="text-red-500">*</span></p>
                                            {([
                                                { v: 'Immediate', icon: '⚡', desc: 'Act within hours — freeze transactions now' },
                                                { v: 'Standard', icon: '📋', desc: 'Respond within 24 hours' },
                                                { v: 'Low', icon: '🕐', desc: 'Respond within 3-5 business days' },
                                            ] as const).map(p => (
                                                <button key={p.v} type="button" onClick={() => set('priority', p.v)}
                                                    className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all mb-2', form.priority === p.v ? 'border-orange-400 bg-orange-50 dark:bg-orange-900/10 text-orange-700 ring-2 ring-orange-400/20' : 'border-slate-200 dark:border-neutral-700 hover:border-orange-200')}>
                                                    <span className="text-lg">{p.icon}</span>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{p.v}</p>
                                                        <p className="text-[10px] text-slate-400">{p.desc}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                        <Field label="Assign To" required>
                                            <select value={form.assignTo} onChange={e => set('assignTo', e.target.value)} className={inputCls}>
                                                <option value="">Select officer</option>
                                                {OFFICERS.map(o => <option key={o}>{o}</option>)}
                                            </select>
                                        </Field>
                                        <Field label="Target Resolution (days)" hint="SLA: RBI mandates 7-day preliminary report">
                                            <input type="number" value={form.targetResolutionDays} onChange={e => set('targetResolutionDays', e.target.value)} className={inputCls} min="1" max="90" />
                                        </Field>
                                    </div>
                                </div>
                            )}

                            {/* STEP 3 — REGULATORY */}
                            {step === 3 && (
                                <>
                                    <Field label="Legal / Regulatory Basis" required>
                                        <textarea value={form.legalBasis} onChange={e => set('legalBasis', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                            placeholder="e.g. IT Act 2000 S.66D · RBI Fraud Classification 2024 · IPC S.420..." />
                                    </Field>
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-3">Mandatory Notifications</p>
                                        <div className="space-y-2">
                                            {[
                                                { key: 'notifyRBI' as const, icon: '🏛️', title: 'Notify RBI', desc: 'Fraud Report per RBI Master Circular (mandatory >₹1L)', required: true },
                                                { key: 'notifyNPCI' as const, icon: '💳', title: 'Notify NPCI', desc: 'For card and UPI fraud disputes — Dispute Resolution', required: form.fraudType === 'Card Fraud' || form.fraudType === 'UPI Fraud' },
                                                { key: 'notifyPolice' as const, icon: '👮', title: 'File Police / Cyber Crime Cell', desc: 'FIR for organised fraud or Critical/High severity', required: form.severity === 'Critical' },
                                                { key: 'notifyCERT' as const, icon: '🛡️', title: 'Notify CERT-In', desc: 'For cyber, phishing, and digital fraud incidents', required: form.fraudType === 'Cyber Fraud' || form.fraudType === 'Phishing' },
                                            ].map(n => (
                                                <div key={n.key} className={cn('flex items-start gap-4 p-4 rounded-xl border transition-all', form[n.key] ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/10' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50')}>
                                                    <span className="text-2xl flex-shrink-0">{n.icon}</span>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{n.title}</p>
                                                            {n.required && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-600">Required</span>}
                                                        </div>
                                                        <p className="text-[10px] text-slate-400 mt-0.5">{n.desc}</p>
                                                    </div>
                                                    <button type="button" onClick={() => set(n.key, !(form[n.key]))}
                                                        className={cn('w-12 h-6 rounded-full relative transition-all flex-shrink-0 mt-0.5', form[n.key] ? 'bg-orange-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                        <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all', form[n.key] ? 'left-6' : 'left-0.5')} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* STEP 4 — ACTIONS */}
                            {step === 4 && (
                                <>
                                    <Field label="Immediate Action Steps" hint="Describe actions taken or to be taken within the first 24 hours">
                                        <textarea value={form.initialSteps} onChange={e => set('initialSteps', e.target.value)} rows={4} className={inputCls + ' resize-none'}
                                            placeholder="e.g. Card blocked, UPI handles suspended, transaction disputed with NPCI, digital evidence preserved..." />
                                    </Field>
                                    <Field label="Initial Notes / Observations">
                                        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                            placeholder="Any additional context, modus operandi details, witness statements, linked accounts..." />
                                    </Field>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        {[
                                            { label: 'Block Account', icon: '🔒', active: form.severity === 'Critical' || form.severity === 'High' },
                                            { label: 'Freeze Card', icon: '💳', active: form.fraudType === 'Card Fraud' },
                                            { label: 'Suspend UPI', icon: '📱', active: form.fraudType === 'UPI Fraud' },
                                            { label: 'Chargeback Init.', icon: '↩️', active: form.fraudType === 'Card Fraud' || form.fraudType === 'UPI Fraud' },
                                        ].map(a => (
                                            <div key={a.label} className={cn('p-3 rounded-xl border text-center text-xs font-semibold', a.active ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/10 text-orange-700' : 'border-slate-100 dark:border-neutral-800 text-slate-400')}>
                                                <p className="text-lg mb-1">{a.icon}</p>
                                                <p className="text-[10px]">{a.label}</p>
                                                <span className={cn('text-[9px] font-bold', a.active ? 'text-orange-600' : 'text-slate-400')}>{a.active ? '✓ Recommended' : 'Optional'}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* STEP 5 — REVIEW */}
                            {step === 5 && (
                                <>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: '🔖 Case Ref', v: caseRef },
                                            { l: '👤 Customer', v: form.customerName || '—' },
                                            { l: '🏦 Account No.', v: form.accountNo || '—' },
                                            { l: '📋 Account Type', v: form.accountType || '—' },
                                            { l: '🌐 Branch', v: form.branch || '—' },
                                            { l: `${FRAUD_TYPES.find(t => t.value === form.fraudType)?.icon ?? '🚨'} Fraud Type`, v: form.fraudType || '—' },
                                            { l: '💰 Fraud Amount', v: form.fraudAmount ? `₹${Number(form.fraudAmount).toLocaleString('en-IN')}` : '—' },
                                            { l: '📡 Channel', v: form.channel || '—' },
                                            { l: '⚠️ Severity', v: form.severity || '—' },
                                            { l: '⚡ Priority', v: form.priority || '—' },
                                            { l: '👔 Assigned To', v: form.assignTo || '—' },
                                            { l: '🏛️ Notify RBI', v: form.notifyRBI ? 'Yes' : 'No' },
                                        ].map(row => (
                                            <div key={row.l} className="flex justify-between gap-3 px-3 py-2.5 bg-slate-50 dark:bg-neutral-800/50 rounded-xl">
                                                <span className="text-[11px] text-slate-500">{row.l}</span>
                                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 text-right truncate max-w-[55%]">{row.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900/30 rounded-xl p-4 text-xs text-orange-700 dark:text-orange-400 flex items-center gap-2">
                                        <AlertTriangle size={13} className="flex-shrink-0" />
                                        Opening this case triggers regulatory notifications and an audit log entry. This action is irreversible without Head of Compliance approval.
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                    <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                        <ChevronLeft size={14} /> {step === 0 ? 'Cancel' : 'Back'}
                    </button>
                    <p className="text-[11px] text-slate-400">{step + 1} of {STEPS.length}</p>
                    {step < STEPS.length - 1 ? (
                        <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                            Next <ChevronRight size={14} />
                        </button>
                    ) : (
                        <button onClick={() => setDone(true)} disabled={!canNext()}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                            <ShieldAlert size={14} /> Open Fraud Case
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
