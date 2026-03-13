import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, ChevronLeft, ChevronRight, CheckCircle2,
    AlertTriangle, X, User, Globe, Banknote, FileText,
    Clock, Zap, AlertCircle
} from 'lucide-react';

interface Props { onClose: () => void; }

type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';
type RiskCategory = 'Credit' | 'Operational' | 'Market' | 'Liquidity' | 'Compliance' | 'Reputational' | 'Cyber';

interface Form {
    title: string; category: RiskCategory | ''; description: string;
    likelihood: number; impact: number;
    owner: string; ownerDept: string;
    exposure: string; exposureCurrency: string;
    inherentStatus: string; targetScore: number;
    controls: string; mitigationPlan: string;
    reviewFrequency: string; nextReview: string;
    regulatoryRef: string; boardNotification: boolean;
    attachmentNote: string;
}

const CATEGORIES: { value: RiskCategory; icon: string; desc: string }[] = [
    { value: 'Credit', icon: '💳', desc: 'Borrower default, NPA, concentration' },
    { value: 'Market', icon: '📈', desc: 'Interest rate, forex, equity price risk' },
    { value: 'Operational', icon: '⚙️', desc: 'System failure, process breakdowns' },
    { value: 'Liquidity', icon: '💧', desc: 'Funding gap, LCR/NSFR breach' },
    { value: 'Compliance', icon: '📋', desc: 'Regulatory, legal, AML/KYC gaps' },
    { value: 'Cyber', icon: '🔐', desc: 'Cybersecurity, data breach, fraud' },
    { value: 'Reputational', icon: '🏛️', desc: 'Brand, media, public trust risk' },
];

const OWNERS = ['Priya Menon', 'Rahul Verma', 'Arjun Nair', 'Meera Iyer', 'Karan Shah', 'Rohit Sen', 'Ananya Das'];
const DEPTS = ['Risk Management', 'Credit & Lending', 'Treasury', 'Compliance', 'IT & Cyber', 'Operations', 'Internal Audit'];
const FREQUENCIES = ['Weekly', 'Fortnightly', 'Monthly', 'Quarterly', 'Semi-annual'];

const STEPS = ['Risk Identity', 'Risk Scoring', 'Ownership & Exposure', 'Controls & Mitigation', 'Review & Submit'];

const scoreLevel = (l: number, i: number): RiskLevel => {
    const s = l * i;
    return s >= 20 ? 'Critical' : s >= 12 ? 'High' : s >= 8 ? 'Medium' : 'Low';
};

const LEVEL_COLOR: Record<RiskLevel, string> = {
    Critical: 'text-red-600', High: 'text-orange-500', Medium: 'text-amber-500', Low: 'text-sky-500',
};
const LEVEL_BG: Record<RiskLevel, string> = {
    Critical: 'bg-red-50 border-red-200 text-red-700', High: 'bg-orange-50 border-orange-200 text-orange-700',
    Medium: 'bg-amber-50 border-amber-200 text-amber-700', Low: 'bg-sky-50 border-sky-200 text-sky-700',
};

const LikelihoodLabel: Record<number, string> = { 1: 'Rare', 2: 'Unlikely', 3: 'Possible', 4: 'Likely', 5: 'Almost Certain' };
const ImpactLabel: Record<number, string> = { 1: 'Negligible', 2: 'Minor', 3: 'Moderate', 4: 'Significant', 5: 'Catastrophic' };

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
    <div>
        <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {children}
    </div>
);

const inputCls = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/40 transition-all";

export default function NewRiskWizard({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState<Form>({
        title: '', category: '', description: '',
        likelihood: 3, impact: 3,
        owner: '', ownerDept: '',
        exposure: '', exposureCurrency: 'INR',
        inherentStatus: 'Open', targetScore: 6,
        controls: '', mitigationPlan: '',
        reviewFrequency: 'Monthly', nextReview: '2025-04-05',
        regulatoryRef: '', boardNotification: false,
        attachmentNote: '',
    });

    const set = (k: keyof Form, v: any) => setForm(p => ({ ...p, [k]: v }));

    const score = form.likelihood * form.impact;
    const level = scoreLevel(form.likelihood, form.impact);
    const refNum = `RSK-2025-${String(Math.floor(Math.random() * 900 + 100)).padStart(3, '0')}`;

    const canNext = () => {
        if (step === 0) return form.title.trim() && form.category && form.description.trim();
        if (step === 1) return form.likelihood > 0 && form.impact > 0;
        if (step === 2) return form.owner && form.ownerDept;
        if (step === 3) return form.mitigationPlan.trim();
        return true;
    };

    if (submitted) return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center py-20 space-y-5">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle2 size={40} className="text-emerald-500" />
            </motion.div>
            <motion.div {...fd(0.1)} className="text-center space-y-2">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">Risk Registered</h2>
                <p className="text-sm text-slate-500">Reference: <span className="font-mono font-bold text-rose-600">{refNum}</span></p>
                <p className="text-xs text-slate-400">The risk has been added to the register and the owner notified.</p>
            </motion.div>
            <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 max-w-sm w-full space-y-2">
                {[{ l: 'Title', v: form.title }, { l: 'Category', v: form.category }, { l: 'Level', v: level }, { l: 'Score', v: `${score}/25` }, { l: 'Owner', v: form.owner }].map(r => (
                    <div key={r.l} className="flex justify-between text-xs">
                        <span className="text-slate-400">{r.l}</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{r.v}</span>
                    </div>
                ))}
            </motion.div>
            <motion.div {...fd(0.28)} className="flex gap-3">
                <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                    ↩ Back to Risk Register
                </button>
                <button onClick={() => { setSubmitted(false); setStep(0); setForm({ title: '', category: '', description: '', likelihood: 3, impact: 3, owner: '', ownerDept: '', exposure: '', exposureCurrency: 'INR', inherentStatus: 'Open', targetScore: 6, controls: '', mitigationPlan: '', reviewFrequency: 'Monthly', nextReview: '2025-04-05', regulatoryRef: '', boardNotification: false, attachmentNote: '' }); }}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                    + Register Another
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
                        <button onClick={onClose} className="hover:text-rose-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Risk Assessment
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-800 dark:text-white">Register New Risk</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                            <ShieldAlert size={18} />
                        </div>
                        New Risk Registration
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">RBI Risk-Based Supervision Framework · Basel III · ICAAP Compliant</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-all">
                    <X size={16} />
                </button>
            </motion.div>

            {/* Progress Steps */}
            <motion.div {...fd(0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-1">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-1">
                                <div onClick={() => i < step && setStep(i)}
                                    className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                                        i < step ? 'bg-emerald-500 text-white cursor-pointer hover:scale-105' :
                                            i === step ? 'text-white shadow-lg' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i === step ? { background: 'linear-gradient(135deg,#e11d48,#9f1239)' } : {}}>
                                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold text-center leading-tight hidden sm:block', i === step ? 'text-rose-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>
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

            {/* Form Body */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-black text-slate-800 dark:text-white">Step {step + 1}: {STEPS[step]}</p>
                        <p className="text-[11px] text-slate-400">Fill all required fields to proceed</p>
                    </div>
                    {(step === 1 || score > 0) && (
                        <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold', LEVEL_BG[level])}>
                            <div className="w-2 h-2 rounded-full" style={{ background: level === 'Critical' ? '#ef4444' : level === 'High' ? '#f97316' : level === 'Medium' ? '#f59e0b' : '#94a3b8' }} />
                            {level} · {score}/25
                        </div>
                    )}
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}
                            className="space-y-5">

                            {/* STEP 0 — IDENTITY */}
                            {step === 0 && <>
                                <Field label="Risk Title" required>
                                    <input value={form.title} onChange={e => set('title', e.target.value)} className={inputCls} placeholder="e.g. Concentration Risk — Top 5 Borrowers" />
                                </Field>
                                <Field label="Risk Category" required>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        {CATEGORIES.map(c => (
                                            <button key={c.value} type="button" onClick={() => set('category', c.value)}
                                                className={cn('p-3 rounded-xl border text-left transition-all', form.category === c.value ? 'border-rose-400 ring-2 ring-rose-400/20 bg-rose-50 dark:bg-rose-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-rose-300')}>
                                                <p className="text-xl mb-1">{c.icon}</p>
                                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{c.value}</p>
                                                <p className="text-[9px] text-slate-400 leading-tight">{c.desc}</p>
                                            </button>
                                        ))}
                                    </div>
                                </Field>
                                <Field label="Risk Description" required>
                                    <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4} className={inputCls + ' resize-none'}
                                        placeholder="Describe the risk, root causes, and potential consequences..." />
                                </Field>
                                <Field label="Regulatory Reference">
                                    <input value={form.regulatoryRef} onChange={e => set('regulatoryRef', e.target.value)} className={inputCls}
                                        placeholder="e.g. RBI IRAC Norms 2023, Basel III Chapter 4..." />
                                </Field>
                            </>}

                            {/* STEP 1 — SCORING */}
                            {step === 1 && <>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <Field label="Likelihood (1-5)" required>
                                        <div className="space-y-2 mt-1">
                                            {[1, 2, 3, 4, 5].map(v => (
                                                <button key={v} type="button" onClick={() => set('likelihood', v)}
                                                    className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all', form.likelihood === v ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/10 ring-2 ring-rose-400/20' : 'border-slate-200 dark:border-neutral-700 hover:border-rose-200')}>
                                                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0', form.likelihood === v ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-600')}>{v}</div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{LikelihoodLabel[v]}</p>
                                                        <p className="text-[10px] text-slate-400">{v === 1 ? 'Once in 10+ years' : v === 2 ? 'Once in 5-10 years' : v === 3 ? 'Once in 1-5 years' : v === 4 ? 'Once or more per year' : 'Multiple times per year'}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </Field>
                                    <Field label="Impact (1-5)" required>
                                        <div className="space-y-2 mt-1">
                                            {[1, 2, 3, 4, 5].map(v => (
                                                <button key={v} type="button" onClick={() => set('impact', v)}
                                                    className={cn('w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all', form.impact === v ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/10 ring-2 ring-rose-400/20' : 'border-slate-200 dark:border-neutral-700 hover:border-rose-200')}>
                                                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0', form.impact === v ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-600')}>{v}</div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{ImpactLabel[v]}</p>
                                                        <p className="text-[10px] text-slate-400">{v === 1 ? 'Immaterial loss < ₹10L' : v === 2 ? '₹10L – ₹1Cr loss' : v === 3 ? '₹1Cr – ₹10Cr loss' : v === 4 ? '₹10Cr – ₹100Cr loss' : '> ₹100Cr / systemic impact'}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </Field>
                                </div>
                                {/* Score Result */}
                                <div className={cn('flex items-center gap-5 p-5 rounded-2xl border', LEVEL_BG[level])}>
                                    <div className="text-center">
                                        <p className="text-5xl font-black">{score}</p>
                                        <p className="text-xs font-semibold opacity-70">/25</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-black">{level} Risk</p>
                                        <p className="text-xs opacity-70">{form.likelihood} (Likelihood) × {form.impact} (Impact) = {score}</p>
                                        <p className="text-xs opacity-60 mt-1">{score >= 20 ? 'Immediate board attention required' : score >= 12 ? 'Escalate to risk committee' : score >= 8 ? 'Active monitoring required' : 'Standard monitoring'}</p>
                                    </div>
                                </div>
                            </>}

                            {/* STEP 2 — OWNERSHIP */}
                            {step === 2 && <>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <Field label="Risk Owner" required>
                                        <select value={form.owner} onChange={e => set('owner', e.target.value)} className={inputCls}>
                                            <option value="">Select Risk Owner</option>
                                            {OWNERS.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </Field>
                                    <Field label="Department" required>
                                        <select value={form.ownerDept} onChange={e => set('ownerDept', e.target.value)} className={inputCls}>
                                            <option value="">Select Department</option>
                                            {DEPTS.map(d => <option key={d}>{d}</option>)}
                                        </select>
                                    </Field>
                                    <Field label="Financial Exposure">
                                        <div className="flex gap-2">
                                            <select value={form.exposureCurrency} onChange={e => set('exposureCurrency', e.target.value)} className={cn(inputCls, 'w-20 flex-shrink-0')}>
                                                <option>INR</option><option>USD</option>
                                            </select>
                                            <input value={form.exposure} onChange={e => set('exposure', e.target.value)} className={inputCls}
                                                placeholder="e.g. 28,50,00,000" type="text" />
                                        </div>
                                    </Field>
                                    <Field label="Inherent Status">
                                        <select value={form.inherentStatus} onChange={e => set('inherentStatus', e.target.value)} className={inputCls}>
                                            {['Open', 'Mitigating', 'Accepted'].map(s => <option key={s}>{s}</option>)}
                                        </select>
                                    </Field>
                                </div>
                                <Field label="Board Notification Required">
                                    <div className="flex items-center gap-3 mt-1">
                                        <button type="button" onClick={() => set('boardNotification', !form.boardNotification)}
                                            className={cn('w-12 h-6 rounded-full relative transition-all', form.boardNotification ? 'bg-rose-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                            <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all', form.boardNotification ? 'left-6' : 'left-0.5')} />
                                        </button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">
                                            {form.boardNotification ? 'Yes — board will be notified' : 'No — internal management only'}
                                        </span>
                                    </div>
                                </Field>
                            </>}

                            {/* STEP 3 — CONTROLS */}
                            {step === 3 && <>
                                <Field label="Existing Controls">
                                    <textarea value={form.controls} onChange={e => set('controls', e.target.value)} rows={3} className={inputCls + ' resize-none'}
                                        placeholder="Describe existing controls already in place..." />
                                </Field>
                                <Field label="Mitigation Plan" required>
                                    <textarea value={form.mitigationPlan} onChange={e => set('mitigationPlan', e.target.value)} rows={4} className={inputCls + ' resize-none'}
                                        placeholder="Detail the proposed mitigation actions, owners, and timelines..." />
                                </Field>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <Field label="Target Residual Score">
                                        <div className="flex items-center gap-3">
                                            <input type="range" min={1} max={24} value={form.targetScore} onChange={e => set('targetScore', +e.target.value)} className="flex-1 accent-rose-600" />
                                            <span className="text-sm font-black text-rose-600 w-8">{form.targetScore}</span>
                                        </div>
                                    </Field>
                                    <Field label="Review Frequency">
                                        <select value={form.reviewFrequency} onChange={e => set('reviewFrequency', e.target.value)} className={inputCls}>
                                            {FREQUENCIES.map(f => <option key={f}>{f}</option>)}
                                        </select>
                                    </Field>
                                    <Field label="Next Review Date">
                                        <input type="date" value={form.nextReview} onChange={e => set('nextReview', e.target.value)} className={inputCls} />
                                    </Field>
                                </div>
                            </>}

                            {/* STEP 4 — REVIEW */}
                            {step === 4 && <>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        { label: '📋 Risk Title', value: form.title || '—' },
                                        { label: '🏷️ Category', value: form.category || '—' },
                                        { label: '⚠️ Risk Level', value: level },
                                        { label: '🔢 Score', value: `${score} / 25` },
                                        { label: '📊 Likelihood', value: `${form.likelihood} — ${LikelihoodLabel[form.likelihood]}` },
                                        { label: '💥 Impact', value: `${form.impact} — ${ImpactLabel[form.impact]}` },
                                        { label: '👤 Owner', value: form.owner || '—' },
                                        { label: '🏢 Department', value: form.ownerDept || '—' },
                                        { label: '💰 Exposure', value: form.exposure ? `${form.exposureCurrency} ${form.exposure}` : '—' },
                                        { label: '📅 Next Review', value: form.nextReview },
                                        { label: '🔄 Frequency', value: form.reviewFrequency },
                                        { label: '🎯 Target Score', value: `${form.targetScore}/25` },
                                    ].map(row => (
                                        <div key={row.label} className="flex justify-between gap-3 px-3 py-2.5 bg-slate-50 dark:bg-neutral-800/50 rounded-xl">
                                            <span className="text-[11px] text-slate-500">{row.label}</span>
                                            <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 text-right truncate max-w-[50%]">{row.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className={cn('p-4 rounded-xl border text-sm font-semibold', LEVEL_BG[level])}>
                                    {level === 'Critical' && '🔴 Critical Risk — Immediate board escalation will be triggered.'}
                                    {level === 'High' && '🟠 High Risk — Risk Committee notification scheduled.'}
                                    {level === 'Medium' && '🟡 Medium Risk — Regular monitoring program assigned.'}
                                    {level === 'Low' && '🔵 Low Risk — Standard quarterly review assigned.'}
                                </div>
                                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                    <AlertTriangle size={13} className="inline mr-1.5" />
                                    Submitting this risk will create an immutable audit trail entry and notify the Risk Owner and CRO.
                                </div>
                            </>}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Nav Footer */}
                <div className="p-5 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                    <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                        <ChevronLeft size={14} /> {step === 0 ? 'Cancel' : 'Back'}
                    </button>
                    <p className="text-[11px] text-slate-400">{step + 1} of {STEPS.length}</p>
                    {step < STEPS.length - 1 ? (
                        <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md shadow-rose-200 dark:shadow-none disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                            Next <ChevronRight size={14} />
                        </button>
                    ) : (
                        <button onClick={() => setSubmitted(true)} disabled={!canNext()}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md shadow-rose-200 dark:shadow-none disabled:opacity-40 transition-all"
                            style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                            <CheckCircle2 size={14} /> Register Risk
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
