import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, Check, X, User, Shield, Target, Layers,
    Banknote, FileText, CheckCircle2, Info, Send, RefreshCw, Zap, Bell, Calendar
} from 'lucide-react';

interface Props { onClose: () => void; onSuccess: (data: any) => void; }

const STEPS = [
    { id: 1, title: 'Client Profile' }, { id: 2, title: 'Risk Assessment' }, { id: 3, title: 'Portfolio Type' },
    { id: 4, title: 'Goals & Horizon' }, { id: 5, title: 'Asset Allocation' }, { id: 6, title: 'Investment Amount' },
    { id: 7, title: 'Bank Linkage' }, { id: 8, title: 'KYC & Compliance' }, { id: 9, title: 'Manager Assignment' },
    { id: 10, title: 'Nomination' }, { id: 11, title: 'Agreement & OTP' }, { id: 12, title: 'Portfolio Created' },
];

const Inp = ({ label, value, onChange, placeholder, type = 'text', note, required }: any) => (
    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">
        {required && <span className="text-red-500 mr-0.5">*</span>}{label}</label>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50" />
        {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}
    </div>
);
const Sel = ({ label, options, value, onChange }: any) => (
    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{label}</label>
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50">
            {options.map((o: string) => <option key={o}>{o}</option>)}
        </select>
    </div>
);
const Chips = ({ label, options, value, onChange, color = 'violet' }: any) => (
    <div>{label && <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">{label}</p>}
        <div className="flex flex-wrap gap-2">
            {options.map((o: string) => <button key={o} onClick={() => onChange(o)}
                className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all',
                    value === o ? `bg-${color}-500 text-white border-${color}-500` : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/10')}>{o}</button>)}
        </div>
    </div>
);
const IBox = ({ children, warn }: any) => (
    <div className={cn('flex gap-2.5 p-3 rounded-xl text-xs border', warn ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:border-amber-900/30 dark:text-amber-400' : 'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-900/10 dark:border-sky-900/30 dark:text-sky-400')}>
        <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{children}</span>
    </div>
);
const StepTitle = ({ icon, title, sub }: any) => (
    <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white shadow-lg shadow-violet-200 dark:shadow-none flex-shrink-0">{icon}</div>
        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p><p className="text-[11px] text-slate-400">{sub}</p></div>
    </div>
);

const MANAGERS = [
    { name: 'Anjali Kapoor', exp: '14 yrs', speciality: 'Growth Equity', aum: '₹48Cr', xirr: '17.2%', clients: 12 },
    { name: 'Sunil Mathur', exp: '11 yrs', speciality: 'Balanced / Debt', aum: '₹31Cr', xirr: '12.8%', clients: 9 },
    { name: 'Priya Verma', exp: '8 yrs', speciality: 'Mid & Small Cap', aum: '₹22Cr', xirr: '19.4%', clients: 7 },
    { name: 'Arun Mehta', exp: '18 yrs', speciality: 'Conservative Income', aum: '₹67Cr', xirr: '11.1%', clients: 16 },
];

const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;

export default function PortfolioWizard({ onClose, onSuccess }: Props) {
    const [step, setStep] = useState(1);
    // Step 1 — Client
    const [firstName, setFirstName] = useState('Vikram'); const [lastName, setLastName] = useState('Patel');
    const [pan, setPan] = useState('BVKPP2312C'); const [email, setEmail] = useState('vikram.patel@email.com');
    const [mobile, setMobile] = useState('+91 9867000111'); const [dob, setDob] = useState('15/08/1980');
    const [occupation, setOccupation] = useState('Business Owner'); const [income, setIncome] = useState('> ₹50L p.a.');
    // Step 2 — Risk
    const [riskScore, setRiskScore] = useState(0);
    const [q1, setQ1] = useState(''); const [q2, setQ2] = useState(''); const [q3, setQ3] = useState('');
    const [q4, setQ4] = useState(''); const [q5, setQ5] = useState('');
    // Step 3 — Type
    const [pmsType, setPmsType] = useState('Discretionary');
    // Step 4 — Goals
    const [goal, setGoal] = useState('Wealth Creation'); const [horizon, setHorizon] = useState('7–10 years');
    const [targetCorpus, setTargetCorpus] = useState('5000000');
    // Step 5 — Allocation
    const [fdPct, setFdPct] = useState('20'); const [mfPct, setMfPct] = useState('30');
    const [stkPct, setStkPct] = useState('35'); const [bndPct, setBndPct] = useState('15');
    // Step 6 — Amount
    const [investAmt, setInvestAmt] = useState('5000000'); const [topUpFreq, setTopUpFreq] = useState('Annually');
    const [topUpAmt, setTopUpAmt] = useState('500000');
    // Step 7 — Bank
    const [bankName, setBankName] = useState('HDFC Bank'); const [accNo, setAccNo] = useState('HDFC0100102202');
    const [ifsc, setIfsc] = useState('HDFC0003441'); const [accType, setAccType] = useState('Savings');
    // Step 8 — KYC
    const [kycMode, setKycMode] = useState('Full KYC (V-KYC)'); const [kycDone, setKycDone] = useState(false);
    const [fatca, setFatca] = useState('No'); const [pep, setPep] = useState('No');
    // Step 9 — Manager
    const [selectedManager, setSelectedManager] = useState(MANAGERS[0].name);
    // Step 10 — Nominee
    const [addNominee, setAddNominee] = useState('Yes'); const [nomName, setNomName] = useState('Meera Patel');
    const [nomRelation, setNomRelation] = useState('Spouse'); const [nomShare, setNomShare] = useState('100');
    // Step 11 — Agreement
    const [consents, setConsents] = useState([false, false, false, false, false]);
    const [otp, setOtp] = useState(''); const [otpSent, setOtpSent] = useState(false);

    const alloc = [parseInt(fdPct), parseInt(mfPct), parseInt(stkPct), parseInt(bndPct)];
    const allocTotal = alloc.reduce((a, b) => a + (isNaN(b) ? 0 : b), 0);
    const allocValid = allocTotal === 100;

    const riskAnswers = [q1, q2, q3, q4, q5];
    const riskFilled = riskAnswers.filter(Boolean).length;
    const computedRisk = useMemo(() => {
        const scores: Record<string, number> = {
            'Very aggressive / High growth': 5, 'Aggressive': 4, 'Balanced': 3, 'Conservative': 2, 'Capital preservation': 1,
            '10+ years': 5, '7–10 years': 4, '3–7 years': 3, '1–3 years': 2, '< 1 year': 1,
            'Increase investment': 5, 'Hold / wait': 3, 'Reduce exposure': 2, 'Sell immediately': 1,
            'Yes – comfortable': 5, 'Partly – some discomfort': 3, 'No – prefer stable returns': 1,
            '> ₹50L p.a.': 5, '₹25–50L p.a.': 4, '₹10–25L p.a.': 3, '₹5–10L p.a.': 2, '< ₹5L p.a.': 1,
        };
        return riskAnswers.reduce((sum, a) => sum + (scores[a] || 0), 0);
    }, [q1, q2, q3, q4, q5]);

    const riskLabel = computedRisk >= 21 ? 'Aggressive' : computedRisk >= 15 ? 'Moderate-High' : computedRisk >= 10 ? 'Moderate' : 'Conservative';
    const pct = ((step - 1) / 11) * 100;
    const portfolioRef = useMemo(() => `PMS-${['ANE', 'THN', 'POW', 'KUR', 'FOR'][Math.floor(Math.random() * 5)]}-${1000 + Math.floor(Math.random() * 9000)}`, []);

    const goNext = () => { if (step < 12) setStep(s => s + 1); };
    const goBack = () => { if (step > 1) setStep(s => s - 1); };
    const handleSubmit = () => {
        if (!consents.every(Boolean) || otp.length < 4) return;
        setStep(12);
        onSuccess({ portfolioId: portfolioRef, customer: `${firstName} ${lastName}`, manager: selectedManager });
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onClose} className="hover:text-violet-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Portfolio Management</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">New Portfolio Onboarding</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-none"><Zap size={16} className="text-white" /></div>
                        New Portfolio Onboarding
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Step {step} of 12 — {STEPS[step - 1]?.title}</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start"><X size={13} /> Cancel</button>
            </div>

            {/* Progress */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-purple-600" />
                </div>
                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                    {STEPS.map(s => (
                        <div key={s.id} onClick={() => s.id < step && setStep(s.id)}
                            className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all',
                                s.id === step ? 'bg-violet-600 text-white' : s.id < step ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 cursor-pointer' : 'text-slate-400')}>
                            {s.id < step ? <Check size={10} /> : <span className="w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px]">{s.id}</span>}
                            <span className="hidden sm:inline">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Step Content */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="px-6 py-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                        >

                            {/* STEP 1 — Client Profile */}
                            {step === 1 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<User size={16} />} title="Client Profile" sub="Basic KYC and client identity details" />
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 size={14} /> Existing bank customer — details pre-populated from CRM
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="First Name" value={firstName} onChange={setFirstName} placeholder="Vikram" required />
                                        <Inp label="Last Name" value={lastName} onChange={setLastName} placeholder="Patel" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="PAN" value={pan} onChange={setPan} placeholder="ABCDE1234F" required note="Mandatory for PMS investment" />
                                        <Inp label="Date of Birth" value={dob} onChange={setDob} placeholder="DD/MM/YYYY" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Mobile" value={mobile} onChange={setMobile} placeholder="+91 98XXXXXXXX" required />
                                        <Inp label="Email" value={email} onChange={setEmail} placeholder="email@example.com" required type="email" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Sel label="Occupation" options={['Salaried', 'Business Owner', 'Professional', 'Retired', 'HNI / UHNI', 'NRI']} value={occupation} onChange={setOccupation} />
                                        <Sel label="Annual Income" options={['< ₹5L p.a.', '₹5–10L p.a.', '₹10–25L p.a.', '₹25–50L p.a.', '> ₹50L p.a.']} value={income} onChange={setIncome} />
                                    </div>
                                    <IBox>SEBI PMS regulations require minimum investment of ₹50 Lakh. Client must be a Resident Indian or NRI with PAN and full KYC.</IBox>
                                </div>
                            )}

                            {/* STEP 2 — Risk Assessment */}
                            {step === 2 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Target size={16} />} title="Risk Assessment Questionnaire" sub="SEBI-mandated investor profiling" />
                                    {[
                                        { q: '1. What is your primary investment objective?', opts: ['Capital preservation', 'Conservative', 'Balanced', 'Aggressive', 'Very aggressive / High growth'], val: q1, set: setQ1 },
                                        { q: '2. What is your preferred investment horizon?', opts: ['< 1 year', '1–3 years', '3–7 years', '7–10 years', '10+ years'], val: q2, set: setQ2 },
                                        { q: '3. If portfolio value drops 20%, what would you do?', opts: ['Sell immediately', 'Reduce exposure', 'Hold / wait', 'Increase investment'], val: q3, set: setQ3 },
                                        { q: '4. Are you comfortable with market-linked returns (no guarantee)?', opts: ['No – prefer stable returns', 'Partly – some discomfort', 'Yes – comfortable'], val: q4, set: setQ4 },
                                        { q: '5. Your annual income / investable surplus?', opts: ['< ₹5L p.a.', '₹5–10L p.a.', '₹10–25L p.a.', '₹25–50L p.a.', '> ₹50L p.a.'], val: q5, set: setQ5 },
                                    ].map(({ q, opts, val, set }) => (
                                        <div key={q}>
                                            <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-2">{q}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {opts.map(o => <button key={o} onClick={() => set(o)}
                                                    className={cn('px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition-all', val === o ? 'bg-violet-600 text-white border-violet-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-300')}>{o}</button>)}
                                            </div>
                                        </div>
                                    ))}
                                    {riskFilled === 5 && (
                                        <div className={cn('p-4 rounded-xl border text-sm font-bold text-center', computedRisk >= 21 ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-900/10 dark:text-red-400' : computedRisk >= 15 ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:text-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400')}>
                                            Risk Profile: <span className="uppercase">{riskLabel}</span> (Score: {computedRisk}/25)
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* STEP 3 — Portfolio Type */}
                            {step === 3 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Layers size={16} />} title="Portfolio Management Type" sub="Choose the management style best suited for the client" />
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        {[
                                            { type: 'Discretionary', icon: '⚡', desc: 'Manager takes decisions independently on behalf of client', pros: ['Active management', 'No client involvement needed', 'Performance-oriented'] },
                                            { type: 'Non-Discretionary', icon: '🤝', desc: 'Manager recommends; client approves each transaction', pros: ['Client retains control', 'All decisions need approval', 'Best for hands-on clients'] },
                                            { type: 'Advisory', icon: '💡', desc: 'Manager advises only; client executes trades themselves', pros: ['Lowest fee structure', 'Maximum client autonomy', 'No execution by manager'] },
                                        ].map(p => (
                                            <button key={p.type} onClick={() => setPmsType(p.type)}
                                                className={cn('p-4 rounded-xl border text-left transition-all', pmsType === p.type ? 'border-violet-400 bg-violet-50 dark:bg-violet-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-violet-300')}>
                                                <p className="text-2xl mb-2">{p.icon}</p>
                                                <p className={cn('text-xs font-bold', pmsType === p.type ? 'text-violet-700 dark:text-violet-400' : 'text-slate-800 dark:text-white')}>{p.type}</p>
                                                <p className="text-[10px] text-slate-400 mt-1">{p.desc}</p>
                                                <ul className="mt-2 space-y-0.5">{p.pros.map(pr => <li key={pr} className="text-[10px] text-slate-500 flex gap-1"><Check size={9} className="text-violet-500 mt-0.5 flex-shrink-0" />{pr}</li>)}</ul>
                                            </button>
                                        ))}
                                    </div>
                                    <IBox>SEBI-Registered PMS providers manage funds above ₹50L. Discretionary PMS is most common for HNI clients seeking professional management.</IBox>
                                </div>
                            )}

                            {/* STEP 4 — Goals */}
                            {step === 4 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Target size={16} />} title="Investment Goals & Horizon" sub="Define what the portfolio should achieve" />
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {[{ g: 'Wealth Creation', icon: '📈' }, { g: 'Retirement Planning', icon: '🏡' }, { g: 'Capital Preservation', icon: '🛡️' }, { g: 'Tax Optimisation', icon: '📋' }, { g: 'Child Education', icon: '🎓' }, { g: 'Legacy / Estate', icon: '👑' }].map(({ g, icon }) => (
                                            <button key={g} onClick={() => setGoal(g)}
                                                className={cn('p-3 rounded-xl border text-left transition-all', goal === g ? 'border-violet-400 bg-violet-50 dark:bg-violet-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-violet-300')}>
                                                <p className="text-lg">{icon}</p>
                                                <p className={cn('text-xs font-bold mt-1', goal === g ? 'text-violet-700 dark:text-violet-400' : 'text-slate-700 dark:text-slate-300')}>{g}</p>
                                            </button>
                                        ))}
                                    </div>
                                    <Chips label="Investment Horizon" options={['< 1 year', '1–3 years', '3–5 years', '5–7 years', '7–10 years', '10+ years']} value={horizon} onChange={setHorizon} />
                                    <Inp label="Target Corpus (₹)" value={targetCorpus} onChange={setTargetCorpus} placeholder="e.g. 50000000" type="number" note="Desired portfolio value at end of horizon" />
                                    {targetCorpus && <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 text-xs text-violet-700 dark:text-violet-400">
                                        Target Corpus: <strong>{fmtL(parseInt(targetCorpus))}</strong> in <strong>{horizon}</strong> — recommended risk profile: <strong>{riskLabel}</strong>
                                    </div>}
                                </div>
                            )}

                            {/* STEP 5 — Allocation */}
                            {step === 5 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Layers size={16} />} title="Asset Allocation Strategy" sub="Define target portfolio mix — must total 100%" />
                                    <div className="grid grid-cols-2 gap-4">
                                        {[['Fixed Deposits (FD) %', fdPct, setFdPct, '#0ea5e9'], ['Mutual Funds (MF) %', mfPct, setMfPct, '#f59e0b'], ['Stocks & Equities %', stkPct, setStkPct, '#ef4444'], ['Bonds & Securities %', bndPct, setBndPct, '#10b981']].map(([l, v, setter, c]: any) => (
                                            <div key={l as string}>
                                                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 flex items-center gap-1.5 block">
                                                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />{l}</label>
                                                <input type="number" min={0} max={100} value={v as string} onChange={e => setter(e.target.value)}
                                                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50" />
                                            </div>
                                        ))}
                                    </div>
                                    {/* Allocation bar */}
                                    <div>
                                        <div className="h-4 rounded-full overflow-hidden flex gap-0.5 mb-2">
                                            {[parseInt(fdPct) || 0, parseInt(mfPct) || 0, parseInt(stkPct) || 0, parseInt(bndPct) || 0].map((v, i) => (
                                                <div key={i} className="h-full" style={{ width: `${v}%`, background: ['#0ea5e9', '#f59e0b', '#ef4444', '#10b981'][i] }} />
                                            ))}
                                        </div>
                                        <div className={cn('text-center text-xs font-bold py-2 rounded-xl border', allocValid ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700')}>
                                            Total: {allocTotal}% {allocValid ? '✓ Valid allocation' : `— ${allocTotal > 100 ? `reduce by ${allocTotal - 100}%` : `add ${100 - allocTotal}% more`}`}
                                        </div>
                                    </div>
                                    <IBox>Allocation should match the client's risk profile ({riskLabel}). Aggressive clients can have higher equity (Stocks + MF). Conservative clients need more FD + Bonds.</IBox>
                                </div>
                            )}

                            {/* STEP 6 — Investment Amount */}
                            {step === 6 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Banknote size={16} />} title="Investment Amount & Top-Up Plan" sub="Initial corpus and periodic additions" />
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {['5000000', '10000000', '25000000', '50000000', '100000000'].map(amt => (
                                            <button key={amt} onClick={() => setInvestAmt(amt)} className={cn('py-2.5 rounded-xl text-xs font-bold border transition-all', investAmt === amt ? 'bg-violet-600 text-white border-violet-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-400 hover:bg-violet-50')}>
                                                {fmtL(parseInt(amt))}
                                            </button>
                                        ))}
                                        <button className="py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-400">Custom</button>
                                    </div>
                                    <Inp label="Initial Investment Amount (₹)" value={investAmt} onChange={setInvestAmt} placeholder="Minimum ₹50,00,000" type="number" note="SEBI minimum for PMS: ₹50 Lakhs" required />
                                    {parseInt(investAmt) > 0 && parseInt(investAmt) < 5000000 && (
                                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 dark:bg-red-900/10 dark:border-red-900/30 dark:text-red-400">
                                            ⚠️ Minimum PMS investment is ₹50 Lakhs as per SEBI regulations.
                                        </div>
                                    )}
                                    <div className="grid grid-cols-2 gap-4">
                                        <Sel label="Additional Top-Up Frequency" options={['No Top-Up', 'Monthly', 'Quarterly', 'Annually', 'On Request']} value={topUpFreq} onChange={setTopUpFreq} />
                                        {topUpFreq !== 'No Top-Up' && <Inp label={`Top-Up Amount Per ${topUpFreq === 'Annually' ? 'Year' : topUpFreq === 'Quarterly' ? 'Quarter' : 'Month'} (₹)`} value={topUpAmt} onChange={setTopUpAmt} placeholder="e.g. 500000" type="number" />}
                                    </div>
                                    {investAmt && parseInt(investAmt) >= 5000000 && (
                                        <div className="grid grid-cols-3 gap-3">
                                            {[['Corpus', fmtL(parseInt(investAmt))], ['PMS Fee (~2%)', fmtL(parseInt(investAmt) * 0.02)], ['Performance Fee (~20%)', '20% of profits above hurdle']].map(([l, v]) => (
                                                <div key={l} className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                                    <p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-black text-violet-700 dark:text-violet-400 mt-0.5">{v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* STEP 7 — Bank */}
                            {step === 7 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<Banknote size={16} />} title="Bank Account Linkage" sub="Dedicated bank account for portfolio funding and payouts" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Sel label="Bank Name" options={['HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Yes Bank', 'IndusInd Bank']} value={bankName} onChange={setBankName} />
                                        <Sel label="Account Type" options={['Savings', 'Current', 'NRE', 'NRO']} value={accType} onChange={setAccType} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="Account Number" value={accNo} onChange={setAccNo} placeholder="Account number" required />
                                        <Inp label="IFSC Code" value={ifsc} onChange={setIfsc} placeholder="e.g. HDFC0003441" required />
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-2">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Bank Verification Status</p>
                                        {['Account name matches PAN holder ✓', 'Account is active and operational ✓', 'IFSC format valid ✓', 'Penny drop verification — pending'].map((s, i) => (
                                            <div key={i} className="flex items-center gap-2 text-[11px]">
                                                <div className={cn('w-1.5 h-1.5 rounded-full', s.includes('pending') ? 'bg-amber-400' : 'bg-emerald-500')} />
                                                <span className={s.includes('pending') ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 dark:text-slate-400'}>{s}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <IBox>A cancelled cheque / bank statement must be collected for account verification. Funds will only be transferred to this verified account.</IBox>
                                </div>
                            )}

                            {/* STEP 8 — KYC */}
                            {step === 8 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<Shield size={16} />} title="KYC & Compliance Checks" sub="SEBI & PMLA mandatory verification" />
                                    <Chips label="KYC Mode" options={['Full KYC (V-KYC)', 'In-Person Verification (IPV)', 'DigiLocker KYC', 'Branch KYC']} value={kycMode} onChange={setKycMode} />
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-2.5">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Compliance Checklist</p>
                                        {['PAN card — validated with NSDL database', 'Aadhaar / address proof — collected', 'Recent photograph — collected', 'Income proof — ITR / salary slip (for investment > ₹50L)', 'FATCA/CRS self-declaration obtained', 'PEP (Politically Exposed Person) declaration', 'KRA registration check done (CAMS/CVL)'].map(c => (
                                            <div key={c} className="flex items-center justify-between text-xs">
                                                <span className="text-slate-600 dark:text-slate-400">{c}</span>
                                                {kycDone && <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">✓ DONE</span>}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Chips label="Is client a FATCA-reportable person?" options={['No', 'Yes']} value={fatca} onChange={setFatca} />
                                        <Chips label="Is client a PEP?" options={['No', 'Yes']} value={pep} onChange={setPep} />
                                    </div>
                                    {(fatca === 'Yes' || pep === 'Yes') && <IBox warn>Enhanced Due Diligence (EDD) required. Senior management approval needed before onboarding PEP / FATCA-reportable clients.</IBox>}
                                    {!kycDone
                                        ? <button onClick={() => setKycDone(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all"><Shield size={13} /> Run KYC Verification</button>
                                        : <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30"><CheckCircle2 size={16} /> KYC Verified — Client cleared for PMS onboarding</div>}
                                </div>
                            )}

                            {/* STEP 9 — Manager Assignment */}
                            {step === 9 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<User size={16} />} title="Portfolio Manager Assignment" sub="Assign a SEBI-registered portfolio manager" />
                                    <div className="space-y-3">
                                        {MANAGERS.map(m => (
                                            <button key={m.name} onClick={() => setSelectedManager(m.name)}
                                                className={cn('w-full p-4 rounded-xl border text-left transition-all', selectedManager === m.name ? 'border-violet-400 bg-violet-50 dark:bg-violet-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-violet-300')}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white font-black">{m.name[0]}</div>
                                                        <div>
                                                            <p className={cn('text-sm font-bold', selectedManager === m.name ? 'text-violet-700 dark:text-violet-400' : 'text-slate-800 dark:text-white')}>{m.name}</p>
                                                            <p className="text-[10px] text-slate-400">{m.speciality} · {m.exp} experience</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-black text-emerald-600">{m.xirr} XIRR</p>
                                                        <p className="text-[10px] text-slate-400">{m.aum} AUM · {m.clients} clients</p>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <IBox>All portfolio managers are SEBI-registered and bound by Investment Management Agreement (IMA). They cannot exceed mandate defined in the IMA.</IBox>
                                </div>
                            )}

                            {/* STEP 10 — Nomination */}
                            {step === 10 && (
                                <div className="space-y-4">
                                    <StepTitle icon={<User size={16} />} title="Nomination" sub="Nominee receives portfolio value in case of investor's demise" />
                                    <Chips label="Add Nominee?" options={['Yes', 'No']} value={addNominee} onChange={setAddNominee} />
                                    {addNominee === 'Yes' && <>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Inp label="Nominee Full Name" value={nomName} onChange={setNomName} placeholder="Full name as per ID" required />
                                            <Inp label="Date of Birth" value="" onChange={() => { }} placeholder="DD/MM/YYYY" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Sel label="Relationship" options={['Spouse', 'Child', 'Parent', 'Sibling', 'Other']} value={nomRelation} onChange={setNomRelation} />
                                            <Inp label="% Share" value={nomShare} onChange={setNomShare} placeholder="100" note="Must total 100% across all nominees" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Inp label="Nominee PAN / Aadhaar" value="" onChange={() => { }} placeholder="For identification" />
                                            <Inp label="Nominee Mobile" value="" onChange={() => { }} placeholder="+91 XXXXXXXXXX" />
                                        </div>
                                    </>}
                                    {addNominee === 'No' && <IBox warn>Without a nominee, legal heirs must submit succession certificate / probate to claim portfolio assets. Strongly recommended to add a nominee.</IBox>}
                                </div>
                            )}

                            {/* STEP 11 — Agreement & OTP */}
                            {step === 11 && (
                                <div className="space-y-5">
                                    <StepTitle icon={<FileText size={16} />} title="Agreement & Authorization" sub="Investment Management Agreement (IMA) sign-off" />
                                    <div className="rounded-2xl border border-violet-200 dark:border-violet-900/30 bg-violet-50 dark:bg-violet-900/10 overflow-hidden">
                                        <div className="px-4 py-3 bg-violet-600 text-white"><p className="text-xs font-bold">Portfolio Onboarding Summary</p></div>
                                        <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-2">
                                            {[
                                                ['Client', `${firstName} ${lastName}`], ['PAN', pan], ['Portfolio Type', pmsType],
                                                ['Goal', goal], ['Horizon', horizon], ['Target Corpus', fmtL(parseInt(targetCorpus) || 0)],
                                                ['Initial Investment', fmtL(parseInt(investAmt) || 0)], ['Top-Up', topUpFreq !== 'No Top-Up' ? `₹${parseInt(topUpAmt).toLocaleString('en-IN')} ${topUpFreq}` : 'None'],
                                                ['Allocation', `FD ${fdPct}% / MF ${mfPct}% / Stk ${stkPct}% / Bnd ${bndPct}%`],
                                                ['Bank', `${bankName} — ${accType}`], ['KYC', kycMode], ['Manager', selectedManager],
                                                ['Risk Profile', riskLabel], ['Nominee', addNominee === 'Yes' ? `${nomName} (${nomRelation})` : 'None'],
                                                ['Portfolio ID', portfolioRef],
                                            ].map(([l, v]) => (
                                                <div key={l} className="flex justify-between gap-2 py-1.5 border-b border-violet-100 dark:border-violet-900/20 last:border-0">
                                                    <span className="text-[11px] text-slate-500">{l}</span>
                                                    <span className="text-[11px] font-bold text-slate-800 dark:text-white text-right">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        {[
                                            'I confirm all provided information is accurate and complete',
                                            'I have read and understood the Investment Management Agreement (IMA) and Disclosure Document',
                                            'I understand PMS investments are market-linked — no guaranteed returns',
                                            'I authorise the bank debit for initial corpus of ' + fmtL(parseInt(investAmt) || 0),
                                            'FATCA / CRS self-certification is correct — I am not a PEP',
                                        ].map((c, i) => (
                                            <label key={i} className="flex items-start gap-3 cursor-pointer">
                                                <button onClick={() => setConsents(prev => { const n = [...prev]; n[i] = !n[i]; return n; })}
                                                    className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', consents[i] ? 'bg-violet-600 border-violet-600' : 'border-slate-300')}>
                                                    {consents[i] && <Check size={10} className="text-white" />}
                                                </button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 items-end">
                                        <div className="flex-1"><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">OTP Confirmation (sent to {mobile})</label>
                                            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter 6-digit OTP" maxLength={6}
                                                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50" />
                                        </div>
                                        <button onClick={() => setOtpSent(true)} className={cn('px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap', otpSent ? 'bg-emerald-100 text-emerald-700' : 'bg-violet-600 text-white hover:bg-violet-700')}>
                                            {otpSent ? <><Check size={12} className="inline mr-1" />Sent</> : <><Send size={12} className="inline mr-1" />Send OTP</>}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 12 — Success */}
                            {step === 12 && (
                                <div className="text-center py-10 space-y-6">
                                    <div
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-2xl shadow-violet-200 dark:shadow-none mx-auto">
                                        <Check size={36} className="text-white" strokeWidth={3} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black text-slate-800 dark:text-white">Portfolio Successfully Created!</h2>
                                        <p className="text-sm text-slate-400 mt-1">The PMS portfolio has been onboarded and is now active</p>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto text-left">
                                        {[['Portfolio ID', portfolioRef], ['Client', `${firstName} ${lastName}`], ['Manager', selectedManager], ['Corpus', fmtL(parseInt(investAmt) || 0)]].map(([l, v]) => (
                                            <div key={l} className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                                <p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-black text-violet-700 dark:text-violet-400 mt-0.5">{v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2 max-w-sm mx-auto">
                                        {[
                                            'Portfolio account created & fund transfer initiated',
                                            'Investment Management Agreement (IMA) e-signed',
                                            'Manager notified to begin portfolio construction',
                                            'SEBI disclosure document sent to client email',
                                            'Quarterly performance reports scheduled',
                                            'Welcome kit dispatched to registered address',
                                        ].map((a, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 justify-center"><Check size={12} className="flex-shrink-0" />{a}</div>
                                        ))}
                                    </div>
                                    <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 transition-all">Done — Back to Portfolio Management</button>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer Nav */}
                {step < 12 && (
                    <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 rounded-b-2xl">
                        <button onClick={goBack} disabled={step === 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-40 transition-all"><ChevronLeft size={14} /> Back</button>
                        <div className="text-[11px] text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{step}/11</span> — {STEPS[step - 1]?.title}</div>
                        {step === 11
                            ? <button onClick={handleSubmit} disabled={!consents.every(Boolean) || otp.length < 4} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm"><CheckCircle2 size={14} /> Create Portfolio</button>
                            : <button onClick={goNext} disabled={step === 5 && !allocValid} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm">Next <ChevronRight size={14} /></button>}
                    </div>
                )}
            </div>
        </div>
    );
}
