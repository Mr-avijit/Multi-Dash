import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Lock, ChevronLeft, ChevronRight, X, CheckCircle2,
    AlertTriangle, User, Banknote, FileText, Search, Send
} from 'lucide-react';

interface Props { onClose: () => void; }

type BlockReason = 'AML' | 'Fraud' | 'Court Order' | 'Sanctions' | 'RBI Directive' | 'KYC Lapsed' | 'PMLA';

interface Form {
    accountNo: string; customerName: string; accountType: string; branch: string;
    reason: BlockReason | ''; reasonDetail: string;
    riskLevel: 'Critical' | 'High' | 'Medium' | 'Low' | '';
    priority: 'Immediate' | 'Standard' | 'Scheduled' | '';
    assignTo: string; caseRef: string;
    legalBasis: string; regulatoryRef: string;
    notifyCustomer: boolean; notifyCRO: boolean; notifyFIU: boolean;
    evidence: string; blockScope: 'Full' | 'Partial' | 'Debit Only' | '';
    reviewDate: string; notes: string;
}

const STEPS = ['Account Lookup', 'Block Reason', 'Risk & Priority', 'Regulatory', 'Notifications', 'Review & Submit'];

const REASONS: { value: BlockReason; icon: string; label: string; basis: string }[] = [
    { value: 'AML', icon: '🔍', label: 'Anti-Money Laundering', basis: 'PMLA 2002 · FIU-IND STR Rule 8' },
    { value: 'Fraud', icon: '🚨', label: 'Fraud / Cybercrime', basis: 'IPC S.420 · IT Act S.66D · RBI 2024' },
    { value: 'Sanctions', icon: '🌐', label: 'Sanctions / OFAC Match', basis: 'OFAC SDN · UN Resolution · FEMA S.10' },
    { value: 'Court Order', icon: '⚖️', label: 'Court / DRT Order', basis: 'CrPC S.102 · DRT / NCLT Order' },
    { value: 'KYC Lapsed', icon: '📋', label: 'KYC Non-Compliance', basis: 'RBI KYC MD 2023 · PMLA Rule 9' },
    { value: 'PMLA', icon: '💼', label: 'PMLA Attachment', basis: 'PMLA S.3&4 · ED Attachment Order' },
    { value: 'RBI Directive', icon: '🏛️', label: 'RBI Directive / PCA', basis: 'RBI Master Circular · PCA Framework' },
];
const OFFICERS = ['Priya Menon', 'Rahul Verma', 'Arjun Nair', 'Meera Iyer', 'Karan Shah', 'Rohit Sen'];
const BRANCHES = ['Andheri West, MH', 'Delhi North', 'Chennai Central, TN', 'Ahmedabad, GJ', 'Pune, MH', 'Hyderabad, TS'];
const ACCT_TYPES = ['Savings', 'Current', 'Fixed Deposit', 'Recurring Deposit', 'NRI'];

const inputCls = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 transition-all";
const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
    <div>
        <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {children}
    </div>
);

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const genRef = () => `BLK-2025-${String(Math.floor(Math.random() * 900 + 100)).padStart(4, '0')}`;
const genCase = () => `AML-2025-0${String(Math.floor(Math.random() * 900 + 100))}`;

export default function BlockAccountWizard({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [blockRef] = useState(genRef());
    const [form, setForm] = useState<Form>({
        accountNo: '', customerName: '', accountType: '', branch: '',
        reason: '', reasonDetail: '', riskLevel: '', priority: '',
        assignTo: '', caseRef: genCase(),
        legalBasis: '', regulatoryRef: '',
        notifyCustomer: true, notifyCRO: false, notifyFIU: false,
        evidence: '', blockScope: '',
        reviewDate: '2025-04-05', notes: '',
    });

    const set = (k: keyof Form, v: any) => setForm(p => ({ ...p, [k]: v }));

    const canNext = () => {
        if (step === 0) return form.accountNo.trim() && form.customerName.trim() && form.accountType && form.branch;
        if (step === 1) return form.reason && form.reasonDetail.trim() && form.blockScope;
        if (step === 2) return form.riskLevel && form.priority && form.assignTo;
        if (step === 3) return form.legalBasis.trim();
        if (step === 4) return true;
        return true;
    };

    if (done) return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center py-20 space-y-5">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Lock size={36} className="text-red-600" />
            </motion.div>
            <motion.div {...fd(0.1)} className="text-center space-y-2">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">Account Blocked</h2>
                <p className="text-sm text-slate-500">Reference: <span className="font-mono font-bold text-red-600">{blockRef}</span></p>
                <p className="text-xs text-slate-400">The account has been frozen. Owner notified per regulatory obligation.</p>
            </motion.div>
            <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 max-w-sm w-full space-y-2">
                {[
                    { l: 'Block Ref', v: blockRef },
                    { l: 'Account No.', v: form.accountNo },
                    { l: 'Customer', v: form.customerName },
                    { l: 'Reason', v: form.reason },
                    { l: 'Risk Level', v: form.riskLevel },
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
                    style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>↩ Back to Register</button>
                <button onClick={() => { setDone(false); setStep(0); }}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">
                    + Block Another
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
                        <button onClick={onClose} className="hover:text-red-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Blocked Accounts
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-800 dark:text-white">Block Account</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md"
                            style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                            <Lock size={18} />
                        </div>
                        Block Account Wizard
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">PMLA 2002 · RBI KYC Master Direction 2023 · Regulatory Compliant</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-all">
                    <X size={16} />
                </button>
            </motion.div>

            {/* Steps */}
            <motion.div {...fd(0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-1">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-1">
                                <div onClick={() => i < step && setStep(i)}
                                    className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                                        i < step ? 'bg-emerald-500 text-white cursor-pointer hover:scale-105' :
                                            i === step ? 'text-white shadow-lg' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i === step ? { background: 'linear-gradient(135deg,#dc2626,#9f1239)' } : {}}>
                                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold text-center leading-tight hidden sm:block',
                                    i === step ? 'text-red-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>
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
                    <p className="text-[11px] text-slate-400">Fill all required fields to proceed</p>
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}
                            className="space-y-5">

                            {/* STEP 0 — ACCOUNT LOOKUP */}
                            {step === 0 && (
                                <>
                                    <div className="bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 rounded-xl p-4 flex items-center gap-3 text-xs text-sky-700 dark:text-sky-400">
                                        <Search size={14} className="flex-shrink-0" />
                                        Search for the account to be blocked. Ensure you have the required authorisation before proceeding.
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Field label="Account Number" required>
                                            <input value={form.accountNo} onChange={e => set('accountNo', e.target.value)} className={inputCls} placeholder="e.g. SB1029384" />
                                        </Field>
                                        <Field label="Customer Name" required>
                                            <input value={form.customerName} onChange={e => set('customerName', e.target.value)} className={inputCls} placeholder="Full legal name" />
                                        </Field>
                                        <Field label="Account Type" required>
                                            <select value={form.accountType} onChange={e => set('accountType', e.target.value)} className={inputCls}>
                                                <option value="">Select Type</option>
                                                {ACCT_TYPES.map(t => <option key={t}>{t}</option>)}
                                            </select>
                                        </Field>
                                        <Field label="Branch" required>
                                            <select value={form.branch} onChange={e => set('branch', e.target.value)} className={inputCls}>
                                                <option value="">Select Branch</option>
                                                {BRANCHES.map(b => <option key={b}>{b}</option>)}
                                            </select>
                                        </Field>
                                        <Field label="Case Reference (auto-generated)">
                                            <input value={form.caseRef} onChange={e => set('caseRef', e.target.value)} className={inputCls} />
                                        </Field>
                                    </div>
                                </>
                            )}

                            {/* STEP 1 — BLOCK REASON */}
                            {step === 1 && (
                                <>
                                    <Field label="Block Reason" required>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                                            {REASONS.map(r => (
                                                <button key={r.value} type="button" onClick={() => { set('reason', r.value); set('legalBasis', r.basis); }}
                                                    className={cn('p-3 rounded-xl border text-left transition-all', form.reason === r.value ? 'border-red-400 ring-2 ring-red-400/20 bg-red-50 dark:bg-red-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-red-200')}>
                                                    <p className="text-xl mb-0.5">{r.icon}</p>
                                                    <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{r.value}</p>
                                                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">{r.label}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </Field>
                                    <Field label="Reason Detail" required>
                                        <textarea value={form.reasonDetail} onChange={e => set('reasonDetail', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                            placeholder="Describe the specific trigger, pattern, or evidence that necessitates this block..." />
                                    </Field>
                                    <Field label="Block Scope" required>
                                        <div className="grid grid-cols-3 gap-2">
                                            {(['Full', 'Partial', 'Debit Only'] as const).map(s => (
                                                <button key={s} type="button" onClick={() => set('blockScope', s)}
                                                    className={cn('py-2.5 rounded-xl border text-xs font-semibold transition-all', form.blockScope === s ? 'border-red-400 bg-red-50 dark:bg-red-900/10 text-red-700 ring-2 ring-red-400/20' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-red-200')}>
                                                    {s === 'Full' ? '🔴' : s === 'Partial' ? '🟡' : '🟠'} {s}
                                                </button>
                                            ))}
                                        </div>
                                        <p className="text-[10px] text-slate-400 mt-1.5">
                                            Full = all credits & debits frozen · Partial = limited to flagged transactions · Debit Only = credits allowed
                                        </p>
                                    </Field>
                                </>
                            )}

                            {/* STEP 2 — RISK & PRIORITY */}
                            {step === 2 && (
                                <>
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <Field label="Risk Level" required>
                                            <div className="space-y-2 mt-1">
                                                {(['Critical', 'High', 'Medium', 'Low'] as const).map(l => {
                                                    const colors = { Critical: 'border-red-400 bg-red-50 text-red-700', High: 'border-orange-400 bg-orange-50 text-orange-700', Medium: 'border-amber-400 bg-amber-50 text-amber-700', Low: 'border-sky-400 bg-sky-50 text-sky-700' };
                                                    const desc = { Critical: 'Immediate regulatory/board action', High: 'Escalate to risk committee', Medium: 'Active monitoring required', Low: 'Standard review process' };
                                                    return (
                                                        <button key={l} type="button" onClick={() => set('riskLevel', l)}
                                                            className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all', form.riskLevel === l ? colors[l] + ' ring-2 ring-offset-0' : 'border-slate-200 dark:border-neutral-700 hover:border-red-200')}>
                                                            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0', form.riskLevel === l ? 'bg-current/20' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500')}>
                                                                {l === 'Critical' ? '🔴' : l === 'High' ? '🟠' : l === 'Medium' ? '🟡' : '🔵'}
                                                            </div>
                                                            <div>
                                                                <p className="text-xs font-bold">{l}</p>
                                                                <p className="text-[10px] opacity-70">{desc[l]}</p>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </Field>
                                        <div className="space-y-4">
                                            <Field label="Block Priority" required>
                                                <div className="space-y-2 mt-1">
                                                    {(['Immediate', 'Standard', 'Scheduled'] as const).map(p => (
                                                        <button key={p} type="button" onClick={() => set('priority', p)}
                                                            className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all', form.priority === p ? 'border-red-400 bg-red-50 dark:bg-red-900/10 text-red-700 ring-2 ring-red-400/20' : 'border-slate-200 dark:border-neutral-700 hover:border-red-200')}>
                                                            <span className="text-lg">{p === 'Immediate' ? '⚡' : p === 'Standard' ? '📋' : '🕐'}</span>
                                                            <div>
                                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{p}</p>
                                                                <p className="text-[10px] text-slate-400">{p === 'Immediate' ? 'Freeze now — within minutes' : p === 'Standard' ? 'Process within 24 hours' : 'Schedule for a specific date/time'}</p>
                                                            </div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </Field>
                                            <Field label="Assign To" required>
                                                <select value={form.assignTo} onChange={e => set('assignTo', e.target.value)} className={inputCls}>
                                                    <option value="">Select Officer</option>
                                                    {OFFICERS.map(o => <option key={o}>{o}</option>)}
                                                </select>
                                            </Field>
                                            <Field label="Next Review Date">
                                                <input type="date" value={form.reviewDate} onChange={e => set('reviewDate', e.target.value)} className={inputCls} />
                                            </Field>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* STEP 3 — REGULATORY */}
                            {step === 3 && (
                                <>
                                    <Field label="Legal Basis" required>
                                        <textarea value={form.legalBasis} onChange={e => set('legalBasis', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                            placeholder="Cite the specific legal provision, e.g. PMLA 2002 Section 17, RBI Master Direction KYC 2023 Para 38..." />
                                    </Field>
                                    <Field label="Regulatory Reference Number">
                                        <input value={form.regulatoryRef} onChange={e => set('regulatoryRef', e.target.value)} className={inputCls}
                                            placeholder="e.g. RBI/2023-24/67, OFAC-SDN-2025-0041, FIU-IND/STR/2025..." />
                                    </Field>
                                    <Field label="Supporting Evidence / Observations">
                                        <textarea value={form.evidence} onChange={e => set('evidence', e.target.value)} rows={4} className={inputCls + ' resize-none'}
                                            placeholder="Describe trigger patterns, transaction anomalies, party matches, or other supporting evidence..." />
                                    </Field>
                                    {form.reason && (
                                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                            <p className="font-bold mb-1">Pre-filled Regulatory Basis ({form.reason})</p>
                                            <p>{REASONS.find(r => r.value === form.reason)?.basis}</p>
                                        </div>
                                    )}
                                </>
                            )}

                            {/* STEP 4 — NOTIFICATIONS */}
                            {step === 4 && (
                                <>
                                    <div className="space-y-3">
                                        {[
                                            { key: 'notifyCustomer' as const, title: 'Notify Account Holder', desc: 'Registered post + email within 24 hours as per RBI KYC MD 2023', icon: '📧', required: true },
                                            { key: 'notifyCRO' as const, title: 'Notify Chief Risk Officer', desc: 'Required for Critical and High risk blocks', icon: '👔', required: form.riskLevel === 'Critical' || form.riskLevel === 'High' },
                                            { key: 'notifyFIU' as const, title: 'File STR with FIU-IND', desc: 'Mandatory for AML, Fraud above ₹10L, and Sanctions', icon: '🏛️', required: form.reason === 'AML' || form.reason === 'Sanctions' },
                                        ].map(n => (
                                            <div key={n.key} className={cn('flex items-start gap-4 p-4 rounded-xl border transition-all', form[n.key] ? 'border-red-200 bg-red-50 dark:bg-red-900/10' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50')}>
                                                <span className="text-2xl flex-shrink-0">{n.icon}</span>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{n.title}</p>
                                                        {n.required && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-600">Required</span>}
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">{n.desc}</p>
                                                </div>
                                                <button type="button" onClick={() => set(n.key, !form[n.key])}
                                                    className={cn('w-12 h-6 rounded-full relative transition-all flex-shrink-0 mt-0.5', form[n.key] ? 'bg-red-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                    <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all', form[n.key] ? 'left-6' : 'left-0.5')} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <Field label="Internal Notes">
                                        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                            placeholder="Any internal notes or instructions for the compliance team..." />
                                    </Field>
                                </>
                            )}

                            {/* STEP 5 — REVIEW */}
                            {step === 5 && (
                                <>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: '🏦 Account No.', v: form.accountNo || '—' },
                                            { l: '👤 Customer', v: form.customerName || '—' },
                                            { l: '📄 Account Type', v: form.accountType || '—' },
                                            { l: '🌐 Branch', v: form.branch || '—' },
                                            { l: '🔒 Block Scope', v: form.blockScope || '—' },
                                            { l: '⚠️ Reason', v: form.reason || '—' },
                                            { l: '🎯 Risk Level', v: form.riskLevel || '—' },
                                            { l: '⚡ Priority', v: form.priority || '—' },
                                            { l: '👔 Assigned To', v: form.assignTo || '—' },
                                            { l: '📋 Case Ref', v: form.caseRef },
                                            { l: '📅 Review Date', v: form.reviewDate },
                                            { l: '📧 Notify Customer', v: form.notifyCustomer ? 'Yes' : 'No' },
                                        ].map(row => (
                                            <div key={row.l} className="flex justify-between gap-3 px-3 py-2.5 bg-slate-50 dark:bg-neutral-800/50 rounded-xl">
                                                <span className="text-[11px] text-slate-500">{row.l}</span>
                                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 text-right truncate max-w-[55%]">{row.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-xl p-4 text-xs text-red-700 dark:text-red-400 font-semibold flex items-center gap-2">
                                        <AlertTriangle size={13} className="flex-shrink-0" />
                                        Submitting this form will immediately freeze the account. This action is audit-logged and cannot be reversed without CRO approval.
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer Nav */}
                <div className="p-5 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                    <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                        <ChevronLeft size={14} /> {step === 0 ? 'Cancel' : 'Back'}
                    </button>
                    <p className="text-[11px] text-slate-400">{step + 1} of {STEPS.length}</p>
                    {step < STEPS.length - 1 ? (
                        <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                            Next <ChevronRight size={14} />
                        </button>
                    ) : (
                        <button onClick={() => setDone(true)} disabled={!canNext()}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                            <Lock size={14} /> Block Account
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
