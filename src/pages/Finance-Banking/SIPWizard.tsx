import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { X, ChevronRight, ChevronLeft, Check, PieChart, User, Shield, FileText, Banknote, CheckCircle2, Info, Send, Calendar, Zap, Target, TrendingUp, RefreshCw } from 'lucide-react';

interface SIPWizardProps { onClose: () => void; onSuccess: (data: any) => void; }

const FUND_LIST = [
    { name: 'Axis Bluechip Fund', amc: 'Axis MF', cat: 'Large Cap', risk: 'Moderate', nav: 58.42, exp: 0.54, ret3y: 14.2 },
    { name: 'SBI Flexicap Fund', amc: 'SBI MF', cat: 'Flexi Cap', risk: 'High', nav: 92.15, exp: 0.88, ret3y: 17.8 },
    { name: 'HDFC Mid-Cap Opportunities', amc: 'HDFC MF', cat: 'Mid Cap', risk: 'High', nav: 112.80, exp: 0.77, ret3y: 21.4 },
    { name: 'Mirae Asset Large & Midcap', amc: 'Mirae MF', cat: 'Large & Mid Cap', risk: 'High', nav: 134.60, exp: 0.65, ret3y: 18.9 },
    { name: 'Parag Parikh Flexi Cap', amc: 'PPFAS MF', cat: 'Flexi Cap', risk: 'Moderate', nav: 77.40, exp: 0.59, ret3y: 19.2 },
    { name: 'Quant Small Cap Fund', amc: 'Quant MF', cat: 'Small Cap', risk: 'Very High', nav: 224.50, exp: 0.64, ret3y: 32.1 },
    { name: 'Nippon India Index Fund Nifty 50', amc: 'Nippon MF', cat: 'Index Fund', risk: 'Moderate', nav: 31.20, exp: 0.20, ret3y: 13.8 },
    { name: 'ICICI Pru ELSS Tax Saver', amc: 'ICICI MF', cat: 'ELSS', risk: 'High', nav: 44.30, exp: 1.05, ret3y: 16.4 },
];
const RISK_COLOR: Record<string, string> = { Low: 'text-emerald-600 bg-emerald-50', Moderate: 'text-amber-600 bg-amber-50', High: 'text-red-600 bg-red-50', 'Very High': 'text-rose-700 bg-rose-50' };
const SIP_GOAL = [{ g: 'Wealth Creation', icon: '📈', fund: 'Mid Cap / Flexi Cap', h: '7–15 years' }, { g: 'Tax Saving', icon: '🛡️', fund: 'ELSS Fund', h: '3+ years' }, { g: 'Retirement', icon: '🏡', fund: 'Large Cap / Index', h: '15–30 years' }, { g: 'Child Education', icon: '🎓', fund: 'Aggressive Hybrid', h: '5–10 years' }, { g: 'Emergency Fund', icon: '💧', fund: 'Liquid / Debt', h: '1–3 months' }, { g: 'Short Goal', icon: '🎯', fund: 'Conservative Hybrid', h: '1–3 years' }];

const calcSIP = (pmt: number, rate: number, n: number) => { const r = rate / 100 / 12; return pmt * ((Math.pow(1 + r, n) - 1) / r) * (1 + r); };

const Inp = ({ label, value, onChange, placeholder, required, type = 'text', note }: any) => (
    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{required && <span className="text-red-500 mr-0.5">*</span>}{label}</label>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50" />
        {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}</div>
);
const Chips = ({ label, options, value, onChange }: any) => (
    <div>{label && <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">{label}</p>}
        <div className="flex flex-wrap gap-2">{options.map((o: string) => <button key={o} onClick={() => onChange(o)} className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', value === o ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-amber-300 hover:bg-amber-50')}>{o}</button>)}</div></div>
);
const Sel = ({ label, options, value, onChange }: any) => (
    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{label}</label>
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50">{options.map((o: string) => <option key={o}>{o}</option>)}</select></div>
);
const IBox = ({ children, warn }: any) => (
    <div className={cn('flex gap-2.5 p-3 rounded-xl text-xs border', warn ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:border-amber-900/30 dark:text-amber-400' : 'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-900/10 dark:border-sky-900/30 dark:text-sky-400')}>
        <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{children}</span></div>
);
const STtl = ({ icon, title, sub }: any) => (
    <div className="flex items-center gap-3 mb-5"><div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-amber-200 dark:shadow-none flex-shrink-0">{icon}</div>
        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p><p className="text-[11px] text-slate-400">{sub}</p></div></div>
);

const STEPS = [
    { id: 1, title: 'Goal Setting' }, { id: 2, title: 'Fund Selection' }, { id: 3, title: 'SIP Parameters' },
    { id: 4, title: 'Investor Details' }, { id: 5, title: 'KYC Check' }, { id: 6, title: 'Folio / Account' },
    { id: 7, title: 'Nomination' }, { id: 8, title: 'Mandate Setup' }, { id: 9, title: 'Review & OTP' }, { id: 10, title: 'SIP Activated' },
];

export default function SIPWizard({ onClose, onSuccess }: SIPWizardProps) {
    const [step, setStep] = useState(1);
    // Step 1
    const [goal, setGoal] = useState('Wealth Creation'); const [riskProfile, setRiskProfile] = useState('Moderate'); const [horizon, setHorizon] = useState('5–10 years');
    // Step 2
    const [selectedFund, setSelectedFund] = useState(FUND_LIST[0]); const [plan, setPlan] = useState('Direct');
    const [option, setOption] = useState('Growth');
    // Step 3
    const [sipAmt, setSipAmt] = useState('5000'); const [freq, setFreq] = useState('Monthly'); const [sipDate, setSipDate] = useState('5th of every month');
    const [sipType, setSipType] = useState('Regular SIP'); const [topUpPct, setTopUpPct] = useState('10'); const [endType, setEndType] = useState('Perpetual'); const [sipTenure, setSipTenure] = useState('60');
    // Step 4
    const [firstName, setFirstName] = useState('Priya'); const [lastName, setLastName] = useState('Shah');
    const [pan, setPan] = useState('CGSPS4234D'); const [email, setEmail] = useState('priya.shah@email.com'); const [mobile, setMobile] = useState('+91 9892100232');
    const [holdMode, setHoldMode] = useState('Single'); const [isMinor, setIsMinor] = useState('No');
    // Step 5
    const [kycDone, setKycDone] = useState(false); const [kycMode, setKycMode] = useState('eKYC (Aadhaar OTP)');
    // Step 6
    const [folioMode, setFolioMode] = useState('Existing Folio'); const [folioNo, setFolioNo] = useState('FOL-2022-000111'); const [bankAcc, setBankAcc] = useState('SB-10137-DAD'); const [ifsc, setIfsc] = useState('HDFC0003441');
    // Step 7
    const [addNominee, setAddNominee] = useState('Yes'); const [nomName, setNomName] = useState('Anil Shah'); const [nomRelation, setNomRelation] = useState('Spouse');
    // Step 8
    const [mandateType, setMandateType] = useState('UPI AutoPay'); const [upiId, setUpiId] = useState('priya@gpay'); const [mandateConfirm, setMandateConfirm] = useState(false);
    // Step 9
    const [consents, setConsents] = useState([false, false, false, false]); const [otp, setOtp] = useState(''); const [otpSent, setOtpSent] = useState(false);

    const p = parseFloat(sipAmt) || 0;
    const n = parseInt(sipTenure) || 60;
    const estReturn = selectedFund.ret3y;
    const projectedValue = calcSIP(p, estReturn, n);
    const totalInvested = p * n;
    const wealthGain = projectedValue - totalInvested;
    const pct = ((step - 1) / 9) * 100;
    const folioRef = useMemo(() => `FOL-2025-ANE-${String(Math.floor(Math.random() * 9000) + 1000)}`, []);

    const goNext = () => { if (step < 10) setStep(s => s + 1); };
    const goBack = () => { if (step > 1) setStep(s => s - 1); };
    const handleSubmit = () => { if (!consents.every(Boolean) || otp.length < 4) return; setStep(10); onSuccess({ fundName: selectedFund.name, sipAmt: p, freq }); };

    return (
        <div className="space-y-6 pb-10">
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onClose} className="hover:text-amber-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Mutual Funds</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Start New SIP</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none"><Zap size={16} className="text-white" /></div>
                        Start New SIP
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Step {step} of 10 — {STEPS[step - 1]?.title}</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start"><X size={13} /> Cancel</button>
            </div>

            {/* Progress + steps */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800"><div className="h-full bg-gradient-to-r from-amber-400 to-orange-500" /></div>
                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                    {STEPS.map(s => (
                        <div key={s.id} onClick={() => s.id < step && setStep(s.id)} className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer transition-all', s.id === step ? 'bg-amber-500 text-white' : s.id < step ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'text-slate-400 hover:text-slate-600')}>
                            {s.id < step ? <Check size={10} /> : <span className="w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px]">{s.id}</span>}
                            <span className="hidden sm:inline">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="px-6 py-6">
                    <AnimatePresence mode="wait">
                        <div key={step}>

                            {/* STEP 1 — Goal Setting */}
                            {step === 1 && (
                                <div className="space-y-5">
                                    <STtl icon={<Target size={16} />} title="Investor Goal & Risk Profile" sub="Match the right fund type to your financial objective" />
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-3">Investment Goal</p>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {SIP_GOAL.map(g => (
                                                <button key={g.g} onClick={() => setGoal(g.g)} className={cn('p-3 rounded-xl border text-left transition-all', goal === g.g ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-amber-300')}>
                                                    <p className="text-base">{g.icon}</p>
                                                    <p className={cn('text-xs font-bold mt-1', goal === g.g ? 'text-amber-700 dark:text-amber-400' : 'text-slate-700 dark:text-slate-300')}>{g.g}</p>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">{g.fund}</p>
                                                    <p className="text-[10px] text-slate-400">Horizon: {g.h}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <Chips label="Risk Appetite" options={['Conservative', 'Moderate', 'Aggressive', 'Very Aggressive']} value={riskProfile} onChange={setRiskProfile} />
                                    <Chips label="Investment Horizon" options={['< 1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years']} value={horizon} onChange={setHorizon} />
                                    <IBox>SIP in equity funds recommended for horizons of 5+ years. For shorter durations, consider debt or hybrid funds.</IBox>
                                </div>
                            )}

                            {/* STEP 2 — Fund Selection */}
                            {step === 2 && (
                                <div className="space-y-4">
                                    <STtl icon={<PieChart size={16} />} title="Fund Selection" sub="Choose a SEBI-registered mutual fund scheme" />
                                    <div className="space-y-2">
                                        {FUND_LIST.map(f => (
                                            <button key={f.name} onClick={() => setSelectedFund(f)} className={cn('w-full p-3.5 rounded-xl border text-left transition-all', selectedFund.name === f.name ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-amber-300')}>
                                                <div className="flex items-center justify-between">
                                                    <div><p className={cn('text-xs font-bold', selectedFund.name === f.name ? 'text-amber-700 dark:text-amber-400' : 'text-slate-800 dark:text-white')}>{f.name}</p>
                                                        <p className="text-[10px] text-slate-400 mt-0.5">{f.amc} · {f.cat}</p></div>
                                                    <div className="text-right flex flex-col items-end gap-1">
                                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_COLOR[f.risk])}>{f.risk}</span>
                                                        <span className="text-[10px] text-emerald-600 font-bold">{f.ret3y}% CAGR (3yr)</span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-4 mt-2 text-[10px] text-slate-500">
                                                    <span>NAV: ₹{f.nav}</span><span>Expense: {f.exp}%</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Chips label="Plan" options={['Direct', 'Regular']} value={plan} onChange={setPlan} />
                                        <Chips label="Option" options={['Growth', 'IDCW (Payout)', 'IDCW (Reinvest)']} value={option} onChange={setOption} />
                                    </div>
                                    <IBox>Direct plans have lower expense ratios — higher returns over long term. Invest directly with the AMC, no distributor commission.</IBox>
                                </div>
                            )}

                            {/* STEP 3 — SIP Parameters */}
                            {step === 3 && (
                                <div className="space-y-5">
                                    <STtl icon={<Calendar size={16} />} title="SIP Parameters" sub="Set amount, frequency, date, and tenure" />
                                    <Chips label="SIP Type" options={['Regular SIP', 'Top-Up SIP', 'Perpetual SIP', 'Flexi SIP']} value={sipType} onChange={setSipType} />
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Inp label="Monthly SIP Amount (₹)" value={sipAmt} onChange={setSipAmt} placeholder="e.g. 5000" required type="number" note="Minimum ₹100/month (varies by AMC)" />
                                        {sipType === 'Top-Up SIP' && <Inp label="Annual Top-Up (%)" value={topUpPct} onChange={setTopUpPct} placeholder="e.g. 10" type="number" note="Increases SIP by this % every year" />}
                                    </div>
                                    <Chips label="Frequency" options={['Monthly', 'Quarterly', 'Weekly', 'Daily']} value={freq} onChange={setFreq} />
                                    <Sel label="SIP Date" options={['1st of every month', '5th of every month', '10th of every month', '15th of every month', '20th of every month', '25th of every month']} value={sipDate} onChange={setSipDate} />
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Chips label="End Date" options={['Perpetual', 'Fixed Tenure']} value={endType} onChange={setEndType} />
                                        {endType === 'Fixed Tenure' && <Inp label="Tenure (months)" value={sipTenure} onChange={setSipTenure} placeholder="e.g. 60" type="number" />}
                                    </div>
                                    {p > 0 && (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                            {[{ l: 'Monthly SIP', v: `₹${p.toLocaleString('en-IN')}`, c: 'text-amber-600' }, { l: 'Total Invested', v: `₹${totalInvested.toLocaleString('en-IN')}`, c: 'text-slate-800 dark:text-white' }, { l: 'Expected Value', v: `₹${Math.round(projectedValue).toLocaleString('en-IN')}`, c: 'text-emerald-600' }, { l: 'Wealth Gain', v: `₹${Math.round(wealthGain).toLocaleString('en-IN')}`, c: 'text-violet-600' }].map(c => (
                                                <div key={c.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                                    <p className="text-[10px] text-slate-400">{c.l}</p><p className={cn('text-sm font-black mt-0.5', c.c)}>{c.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <p className="text-[10px] text-slate-400">* Projection based on {selectedFund.ret3y}% CAGR ({n} months). Actual returns subject to market risks.</p>
                                </div>
                            )}

                            {/* STEP 4 — Investor Details */}
                            {step === 4 && (
                                <div className="space-y-4">
                                    <STtl icon={<User size={16} />} title="Investor Details" sub="PAN is mandatory for all mutual fund investments" />
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 size={14} /> Existing account holder — details auto-populated
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="First Name" value={firstName} onChange={setFirstName} placeholder="Priya" required />
                                        <Inp label="Last Name" value={lastName} onChange={setLastName} placeholder="Shah" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Inp label="PAN (Mandatory)" value={pan} onChange={setPan} placeholder="ABCDE1234F" required note="Required for all MF investments per SEBI" />
                                        <Inp label="Mobile" value={mobile} onChange={setMobile} placeholder="+91 98XXXXXXXX" required />
                                    </div>
                                    <Inp label="Email" value={email} onChange={setEmail} placeholder="email@example.com" required type="email" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Chips label="Mode of Holding" options={['Single', 'Joint', 'Anyone or Survivor']} value={holdMode} onChange={setHoldMode} />
                                        <Chips label="Minor Account?" options={['No', 'Yes']} value={isMinor} onChange={setIsMinor} />
                                    </div>
                                    {holdMode === 'Joint' && <IBox>For joint holding, all joint holders' KYC must be completed. First holder's bank account is used for mandate.</IBox>}
                                </div>
                            )}

                            {/* STEP 5 — KYC */}
                            {step === 5 && (
                                <div className="space-y-5">
                                    <STtl icon={<Shield size={16} />} title="KYC Verification" sub="Mandatory per SEBI — managed via KRA (KYC Registration Agencies)" />
                                    <Chips label="KYC Mode" options={['eKYC (Aadhaar OTP)', 'Video KYC (V-KYC)', 'Physical KYC (Branch)', 'DigiLocker KYC']} value={kycMode} onChange={setKycMode} />
                                    {kycMode === 'eKYC (Aadhaar OTP)' && <IBox warn>eKYC via Aadhaar OTP limits investment to ₹50,000/year per AMC. For higher amounts, upgrade to full KYC via V-KYC or Physical KYC.</IBox>}
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">KYC Verification Checklist</p>
                                        {['PAN verified with NSDL', 'Aadhaar/Address proof verified', 'FATCA / CRS declaration obtained', 'PEP (Politically Exposed Person) declaration', 'KRA registration — CAMS / CVL / Karvy'].map(c => (
                                            <div key={c} className="flex items-center justify-between text-xs">
                                                <span className="text-slate-600 dark:text-slate-400">{c}</span>
                                                {kycDone && <span className="text-[10px] font-bold text-emerald-600">✓ VERIFIED</span>}
                                            </div>
                                        ))}
                                    </div>
                                    {!kycDone ? <button onClick={() => setKycDone(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-all"><Check size={13} /> Run KYC Check</button>
                                        : <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30"><CheckCircle2 size={16} /> KYC Verified — Investor cleared for SIP registration</div>}
                                </div>
                            )}

                            {/* STEP 6 — Folio / Bank */}
                            {step === 6 && (
                                <div className="space-y-4">
                                    <STtl icon={<FileText size={16} />} title="Folio & Bank Account" sub="Folio is your mutual fund account number; bank account for mandate" />
                                    <Chips label="Folio" options={['Existing Folio', 'Create New Folio']} value={folioMode} onChange={setFolioMode} />
                                    {folioMode === 'Existing Folio'
                                        ? <Inp label="Existing Folio No." value={folioNo} onChange={setFolioNo} placeholder="FOL-XXXX-XXXXXX" />
                                        : <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-400"><p className="font-bold">New folio will be created: <span className="font-mono">{folioRef}</span></p><p className="mt-0.5">You will receive folio confirmation via email after first instalment.</p></div>}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Inp label="Linked Bank Account No." value={bankAcc} onChange={setBankAcc} placeholder="Account number" required />
                                        <Inp label="IFSC Code" value={ifsc} onChange={setIfsc} placeholder="e.g. HDFC0003441" required />
                                    </div>
                                    <Sel label="Account Type" options={['Savings Account', 'Current Account']} value="Savings Account" onChange={() => { }} />
                                    <IBox>Bank account must match the name of the investor. A cancelled cheque is required for NACH mandate registration.</IBox>
                                </div>
                            )}

                            {/* STEP 7 — Nomination */}
                            {step === 7 && (
                                <div className="space-y-4">
                                    <STtl icon={<User size={16} />} title="Nomination" sub="Nominee receives fund units/proceeds in case of investor's death" />
                                    <Chips label="Add Nominee?" options={['Yes', 'No']} value={addNominee} onChange={setAddNominee} />
                                    {addNominee === 'Yes' && <>
                                        <div className="grid grid-cols-2 gap-4"><Inp label="Nominee Name" value={nomName} onChange={setNomName} placeholder="Full name" required /><Inp label="Date of Birth" value="12/06/1975" onChange={() => { }} placeholder="DD/MM/YYYY" /></div>
                                        <div className="grid grid-cols-2 gap-4"><Sel label="Relationship" options={['Spouse', 'Child', 'Parent', 'Sibling', 'Other']} value={nomRelation} onChange={setNomRelation} /><Inp label="% Share" value="100" onChange={() => { }} placeholder="100" note="Must total 100% across all nominees" /></div>
                                    </>}
                                    {addNominee === 'No' && <IBox warn>Not adding a nominee is not recommended. Without a nominee, legal heirs must follow a complex claim process.</IBox>}
                                </div>
                            )}

                            {/* STEP 8 — Mandate */}
                            {step === 8 && (
                                <div className="space-y-5">
                                    <STtl icon={<RefreshCw size={16} />} title="SIP Mandate / Auto-Debit Setup" sub="Automated monthly payment — NACH or UPI AutoPay" />
                                    <Chips label="Mandate Type" options={['UPI AutoPay', 'e-NACH (Netbanking)', 'Physical NACH', 'Aadhaar e-Mandate']} value={mandateType} onChange={setMandateType} />
                                    {[['UPI AutoPay', 'Instant', 'Most popular — approve via GPay / PhonePe / BHIM UPI PIN'], ['e-NACH (Netbanking)', '2–5 working days', 'Login to bank netbanking → Authorise mandate online'], ['Physical NACH', '7–21 working days', 'Physical NACH form submitted to AMC / distributor'], ['Aadhaar e-Mandate', 'Instant', 'Aadhaar OTP authorisation — available on select platforms']].map(([type, time, desc]) => mandateType === type && (
                                        <div key={type} className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                            <p className="text-xs font-bold text-amber-700 dark:text-amber-400">{type} — Registration: {time}</p>
                                            <p className="text-[11px] text-amber-600 dark:text-amber-500 mt-1">{desc}</p>
                                        </div>
                                    ))}
                                    {mandateType === 'UPI AutoPay' && <Inp label="UPI ID" value={upiId} onChange={setUpiId} placeholder="yourname@gpay" />}
                                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-xs text-slate-600 dark:text-slate-400">
                                        <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Mandate Details</p>
                                        {[['Max Debit Amount', `₹${(p * 1.2).toLocaleString('en-IN')} (20% buffer recommended)`], ['Debit Frequency', freq], ['Debit Date', sipDate], ['Linked Account', bankAcc]].map(([l, v]) => (
                                            <div key={l} className="flex justify-between py-0.5"><span className="text-slate-400">{l}</span><span className="font-semibold">{v}</span></div>
                                        ))}
                                    </div>
                                    <IBox warn>3 consecutive missed debits may result in SIP auto-cancellation. Maintain buffer on SIP date.</IBox>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <button onClick={() => setMandateConfirm(c => !c)} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', mandateConfirm ? 'bg-amber-500 border-amber-500' : 'border-slate-300')}>{mandateConfirm && <Check size={10} className="text-white" />}</button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">I authorise ₹{p.toLocaleString('en-IN')}/{freq.toLowerCase()} auto-debit from {bankAcc} via {mandateType}.</span>
                                    </label>
                                </div>
                            )}

                            {/* STEP 9 — Review */}
                            {step === 9 && (
                                <div className="space-y-5">
                                    <STtl icon={<CheckCircle2 size={16} />} title="Review & Submit" sub="Confirm all SIP details — final submission" />
                                    <div className="rounded-2xl border border-amber-200 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10 overflow-hidden">
                                        <div className="px-4 py-3 bg-amber-500 text-white"><p className="text-xs font-bold">SIP Application Summary</p></div>
                                        <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-2">
                                            {[['Fund', selectedFund.name], ['AMC', selectedFund.amc], ['Category', selectedFund.cat], ['Plan', `${plan} — ${option}`], ['Investor', `${firstName} ${lastName}`], ['PAN', pan], ['SIP Type', sipType], ['SIP Amount', `₹${p.toLocaleString('en-IN')}/month`], ['Frequency', freq], ['SIP Date', sipDate], ['End', endType === 'Perpetual' ? 'Perpetual' : `${n} months`], ['Folio', folioMode === 'Existing Folio' ? folioNo : folioRef], ['Bank', bankAcc], ['Mandate', mandateType], ['Nominee', addNominee === 'Yes' ? `${nomName} (${nomRelation})` : 'None']].map(([l, v]) => (
                                                <div key={l} className="flex justify-between gap-2 py-1.5 border-b border-amber-100 dark:border-amber-900/20 last:border-0">
                                                    <span className="text-[11px] text-slate-500">{l}</span>
                                                    <span className="text-[11px] font-bold text-slate-800 dark:text-white text-right truncate max-w-[160px]">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        {['I confirm all details are accurate and complete', 'I accept mutual fund investment risks — read SID/SAI/KIM', 'I authorise auto-debit mandate as configured', 'FATCA/CRS self-certification submitted — not a PEP'].map((c, i) => (
                                            <label key={i} className="flex items-start gap-3 cursor-pointer">
                                                <button onClick={() => setConsents(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', consents[i] ? 'bg-amber-500 border-amber-500' : 'border-slate-300')}>{consents[i] && <Check size={10} className="text-white" />}</button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 items-end">
                                        <div className="flex-1"><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">OTP Confirmation (sent to {mobile})</label>
                                            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter OTP" maxLength={6} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50" /></div>
                                        <button onClick={() => setOtpSent(true)} className={cn('px-4 py-2.5 rounded-xl text-xs font-semibold', otpSent ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-500 text-white hover:bg-amber-600')}>
                                            {otpSent ? <><Check size={12} className="inline mr-1" />Sent</> : <><Send size={12} className="inline mr-1" />Send OTP</>}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 10 — Activated */}
                            {step === 10 && (
                                <div className="text-center py-8 space-y-6">
                                    <div
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-2xl shadow-amber-200 dark:shadow-none mx-auto">
                                        <Check size={36} className="text-white" strokeWidth={3} />
                                    </div>
                                    <div><h2 className="text-xl font-black text-slate-800 dark:text-white">SIP Successfully Started!</h2><p className="text-sm text-slate-400 mt-1">Your Systematic Investment Plan has been registered and activated</p></div>
                                    <div className="grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
                                        {[['Fund', selectedFund.name.split(' ').slice(0, 2).join(' ')], ['SIP Amount', `₹${p.toLocaleString('en-IN')}/mo`], ['NAV', `₹${selectedFund.nav}`], ['Mandate', mandateType]].map(([l, v]) => (
                                            <div key={l} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                                <p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-black text-amber-700 dark:text-amber-400 mt-0.5">{v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2">
                                        {['Folio created / SIP linked to existing folio', 'First instalment deducted via selected mode', 'Mandate registered — auto-debit activated', 'Unit allotment confirmation sent to email', 'CAS (Consolidated Account Statement) will be mailed monthly'].map((a, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 justify-center"><Check size={12} className="flex-shrink-0" />{a}</div>
                                        ))}
                                    </div>
                                    <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-all">Done — Back to Mutual Funds</button>
                                </div>
                            )}

                        </div>
                    </AnimatePresence>
                </div>

                {/* Footer nav */}
                {step < 10 && (
                    <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 rounded-b-2xl">
                        <button onClick={goBack} disabled={step === 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-40 transition-all"><ChevronLeft size={14} /> Back</button>
                        <div className="text-[11px] text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{step}/10</span> — {STEPS[step - 1]?.title}</div>
                        {step === 9 ? (
                            <button onClick={handleSubmit} disabled={!consents.every(Boolean) || otp.length < 4} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm"><CheckCircle2 size={14} /> Submit SIP</button>
                        ) : (
                            <button onClick={goNext} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm">Next <ChevronRight size={14} /></button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
