import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { X, ChevronRight, ChevronLeft, Check, RefreshCw, User, Shield, FileText, Clock, Banknote, AlertCircle, CheckCircle2, CreditCard, Info, Send, Calendar, Phone } from 'lucide-react';

interface RDWizardProps { onClose: () => void; onSuccess: (data: any) => void; }

const RATE_TABLE: Record<string, number> = { '6M': 5.5, '9M': 5.75, '12M': 6.5, '18M': 6.75, '24M': 7.0, '36M': 7.25, '48M': 7.0, '60M': 7.5, '84M': 7.25, '120M': 7.0 };
const TENURE_MONTHS: Record<string, number> = { '6M': 6, '9M': 9, '12M': 12, '18M': 18, '24M': 24, '36M': 36, '48M': 48, '60M': 60, '84M': 84, '120M': 120 };
const calcRD = (p: number, r: number, n: number) => { const q = r / 100 / 4; let t = 0; for (let i = 1; i <= n; i++) t += p * Math.pow(1 + q, (n - i + 1) / 3); return t; };

const STEPS = [
    { id: 1, title: 'RD Type' }, { id: 2, title: 'Parameters' }, { id: 3, title: 'Personal Details' },
    { id: 4, title: 'Senior / Minor' }, { id: 5, title: 'KYC' }, { id: 6, title: 'Nomination' },
    { id: 7, title: 'Auto-Debit' }, { id: 8, title: 'TDS & Tax' }, { id: 9, title: 'First Instalment' },
    { id: 10, title: 'Review & Submit' }, { id: 11, title: 'RD Activated' },
];

const Inp = ({ label, value, onChange, placeholder, required, type = 'text', note }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{required && <span className="text-red-500 mr-0.5">*</span>}{label}</label>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50" />
        {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}
    </div>
);
const Chips = ({ label, options, value, onChange }: any) => (
    <div>
        {label && <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">{label}</p>}
        <div className="flex flex-wrap gap-2">{options.map((o: string) => (
            <button key={o} onClick={() => onChange(o)} className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', value === o ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50')}>{o}</button>
        ))}</div>
    </div>
);
const Sel = ({ label, options, value, onChange, required }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{required && <span className="text-red-500 mr-0.5">*</span>}{label}</label>
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
            {options.map((o: string) => <option key={o}>{o}</option>)}
        </select>
    </div>
);
const IBox = ({ children, warn }: any) => (
    <div className={cn('flex gap-2.5 p-3 rounded-xl text-xs border', warn ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:border-amber-900/30 dark:text-amber-400' : 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/10 dark:border-indigo-900/30 dark:text-indigo-400')}>
        <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{children}</span>
    </div>
);
const STtl = ({ icon, title, sub }: any) => (
    <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none flex-shrink-0">{icon}</div>
        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p><p className="text-[11px] text-slate-400">{sub}</p></div>
    </div>
);

export default function RDOpeningWizard({ onClose, onSuccess }: RDWizardProps) {
    const [step, setStep] = useState(1);
    const [rdType, setRdType] = useState('Regular RD');
    const [monthlyAmt, setMonthlyAmt] = useState('5000');
    const [tenure, setTenure] = useState('12M');
    const [maturityAction, setMaturityAction] = useState('Credit to Savings Account');
    const [firstName, setFirstName] = useState('Rajan'); const [lastName, setLastName] = useState('Mehta');
    const [dob, setDob] = useState('12/03/1965'); const [gender, setGender] = useState('Male');
    const [mobile, setMobile] = useState('+91 9820118811'); const [email, setEmail] = useState('rajan.mehta@email.com');
    const [pan, setPan] = useState('BMMPS7340D'); const [linkedAcc, setLinkedAcc] = useState('SB-10018-ANE');
    const [isSenior, setIsSenior] = useState('No'); const [isMinor, setIsMinor] = useState('No');
    const [guardianName, setGuardianName] = useState('');
    const [kycVerified, setKycVerified] = useState(false);
    const [addNominee, setAddNominee] = useState('Yes'); const [nomName, setNomName] = useState('Sunita Mehta');
    const [nomRelation, setNomRelation] = useState('Spouse'); const [nomDob, setNomDob] = useState('15/04/1980');
    const [nomMinor, setNomMinor] = useState('No');
    const [debitMode, setDebitMode] = useState('Standing Instruction (Same Bank)'); const [debitDate, setDebitDate] = useState('5th of every month');
    const [nachConfirm, setNachConfirm] = useState(false);
    const [form15, setForm15] = useState('No — deduct TDS at applicable rate');
    const [firstInstMode, setFirstInstMode] = useState('Debit from Linked Account');
    const [amtConfirmed, setAmtConfirmed] = useState(false);
    const [consents, setConsents] = useState([false, false, false, false]);
    const [otp, setOtp] = useState(''); const [otpSent, setOtpSent] = useState(false);

    const p = parseFloat(monthlyAmt) || 0;
    const n = TENURE_MONTHS[tenure] ?? 12;
    const baseRate = RATE_TABLE[tenure] ?? 6.5;
    const rate = isSenior === 'Yes' ? baseRate + 0.25 : baseRate;
    const maturity = calcRD(p, rate, n);
    const totalDeposit = p * n;
    const interest = maturity - totalDeposit;
    const pct = ((step - 1) / 10) * 100;
    const rdNo = useMemo(() => `RD-2025-ANE-${String(Math.floor(Math.random() * 9000) + 1000)}`, []);

    const goNext = () => { if (step < 11) setStep(s => s + 1); };
    const goBack = () => { if (step > 1) setStep(s => s - 1); };
    const handleSubmit = () => { if (!consents.every(Boolean) || otp.length < 4) return; setStep(11); onSuccess({ rdNo, monthlyAmt: p, rate, maturity, tenure }); };

    return (
        <div className="space-y-6 pb-10">
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onClose} className="hover:text-indigo-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Recurring Deposits</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Open Recurring Deposit</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none"><RefreshCw size={16} className="text-white" /></div>
                        Open Recurring Deposit
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Step {step} of 11 — {STEPS[step - 1]?.title}</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start"><X size={13} /> Cancel</button>
            </div>

            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-600" />
                </div>
                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                    {STEPS.map(s => (
                        <div key={s.id} onClick={() => s.id < step && setStep(s.id)}
                            className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer transition-all',
                                s.id === step ? 'bg-indigo-600 text-white' : s.id < step ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'text-slate-400 hover:text-slate-600')}>
                            {s.id < step ? <Check size={10} /> : <span className="w-3.5 h-3.5 rounded-full border border-current flex items-center justify-center text-[8px]">{s.id}</span>}
                            <span className="hidden sm:inline">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="px-6 py-6">
                    <AnimatePresence mode="wait">
                        <div key={step}>

                            {step === 1 && (
                                <div className="space-y-5">
                                    <STtl icon={<Phone size={16} />} title="Customer Inquiry & RD Type" sub="Select the type of Recurring Deposit" />
                                    <IBox>RD allows a fixed monthly deposit with interest. Choose the right type for the customer's profile.</IBox>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {[{ t: 'Regular RD', s: 'Standard monthly savings' }, { t: 'Senior Citizen RD', s: '+0.25% extra (60+)' }, { t: 'Minor RD', s: 'Children below 18' }, { t: 'NRE RD', s: 'Repatriable, tax-free' }, { t: 'NRO RD', s: 'NRI India income' }, { t: 'Flexi RD', s: 'Variable monthly amount' }].map(({ t, s }) => (
                                            <button key={t} onClick={() => setRdType(t)} className={cn('p-3 rounded-xl border text-left transition-all', rdType === t ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-indigo-300')}>
                                                <p className={cn('text-xs font-bold', rdType === t ? 'text-indigo-700 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300')}>{t}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{s}</p>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[{ l: 'Min. monthly', v: '₹100/month' }, { l: 'Tenure range', v: '6M–10Y' }, { l: 'Compounding', v: 'Quarterly' }, { l: 'TDS threshold', v: '₹40K/yr' }, { l: 'Penalty', v: '0.5–1%' }, { l: 'Loan', v: 'Up to 90%' }].map(r => (
                                            <div key={r.l} className="p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p><p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-5">
                                    <STtl icon={<Calendar size={16} />} title="RD Parameters" sub="Monthly amount, tenure, and maturity instructions" />
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Inp label="Monthly Instalment (₹)" value={monthlyAmt} onChange={setMonthlyAmt} placeholder="5000" required type="number" note="Min ₹100/month" />
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2"><span className="text-red-500">* </span>Tenure</p>
                                            <div className="flex flex-wrap gap-2">
                                                {Object.keys(RATE_TABLE).map(t => (
                                                    <button key={t} onClick={() => setTenure(t)} className={cn('px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center', tenure === t ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50')}>
                                                        {t}<br /><span className="text-[9px] opacity-75">{RATE_TABLE[t]}%</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {[{ l: 'Rate', v: `${rate}%`, c: 'text-indigo-600' }, { l: 'Total Deposit', v: `₹${totalDeposit.toLocaleString('en-IN')}`, c: 'text-slate-800 dark:text-white' }, { l: 'Interest', v: `₹${Math.round(interest).toLocaleString('en-IN')}`, c: 'text-emerald-600' }, { l: 'Maturity', v: `₹${Math.round(maturity).toLocaleString('en-IN')}`, c: 'text-violet-600' }].map(c => (
                                            <div key={c.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                                <p className="text-[10px] text-slate-400">{c.l}</p><p className={cn('text-sm font-black mt-0.5', c.c)}>{c.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <Chips label="On Maturity" options={['Credit to Savings Account', 'Auto-Renew', 'Issue Demand Draft']} value={maturityAction} onChange={setMaturityAction} />
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-4">
                                    <STtl icon={<User size={16} />} title="Personal Details" sub="Auto-filled from linked account — verify if needed" />
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 size={14} /> Existing customer — data auto-populated from <strong className="ml-1">{linkedAcc}</strong>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4"><Inp label="First Name" value={firstName} onChange={setFirstName} placeholder="Rajan" required /><Inp label="Last Name" value={lastName} onChange={setLastName} placeholder="Mehta" required /></div>
                                    <div className="grid grid-cols-2 gap-4"><Inp label="Date of Birth" value={dob} onChange={setDob} placeholder="DD/MM/YYYY" required /><Chips label="Gender" options={['Male', 'Female', 'Non-Binary']} value={gender} onChange={setGender} /></div>
                                    <div className="grid grid-cols-2 gap-4"><Inp label="Mobile" value={mobile} onChange={setMobile} placeholder="+91 98XXXXXXXX" required /><Inp label="Email" value={email} onChange={setEmail} placeholder="email@example.com" required type="email" /></div>
                                    <div className="grid grid-cols-2 gap-4"><Inp label="PAN" value={pan} onChange={setPan} placeholder="ABCDE1234F" required note="10% TDS with PAN, 20% without" /><Inp label="Linked Account No." value={linkedAcc} onChange={setLinkedAcc} placeholder="SB-XXXXX" required /></div>
                                </div>
                            )}

                            {step === 4 && (
                                <div className="space-y-5">
                                    <STtl icon={<Shield size={16} />} title="Senior Citizen / Minor" sub="Additional benefits and guardian details" />
                                    <Chips label="Is applicant 60+ (Senior Citizen)?" options={['Yes', 'No']} value={isSenior} onChange={setIsSenior} />
                                    {isSenior === 'Yes' && <div className="grid grid-cols-3 gap-3">
                                        {[{ l: 'Standard', v: `${RATE_TABLE[tenure]}%` }, { l: 'Benefit', v: '+0.25%' }, { l: 'Final Rate', v: `${rate}%`, b: true }].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p><p className={cn('text-lg mt-0.5', r.b ? 'font-black text-indigo-600' : 'font-bold text-slate-700 dark:text-slate-300')}>{r.v}</p>
                                            </div>
                                        ))}
                                    </div>}
                                    <Chips label="Is applicant a Minor (below 18)?" options={['No', 'Yes']} value={isMinor} onChange={setIsMinor} />
                                    {isMinor === 'Yes' && <Inp label="Guardian Full Name" value={guardianName} onChange={setGuardianName} placeholder="Parent/Guardian name" required />}
                                    {isSenior === 'No' && isMinor === 'No' && <IBox>Standard rate {RATE_TABLE[tenure]}% p.a. for {tenure} tenure applies.</IBox>}
                                </div>
                            )}

                            {step === 5 && (
                                <div className="space-y-5">
                                    <STtl icon={<CheckCircle2 size={16} />} title="KYC Verification" sub="Mandatory per RBI guidelines — FATCA, AML, Dedupe" />
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Verification Checklist</p>
                                        {['Identity Proof (PAN/Aadhaar)', 'Address Proof verified', 'Dedupe — no duplicate CIF', 'FATCA/CRS Declaration obtained', 'AML Screening — CLEAR'].map(c => (
                                            <div key={c} className="flex items-center justify-between">
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                                {kycVerified && <span className="text-[10px] font-bold text-emerald-600">✓ VERIFIED</span>}
                                            </div>
                                        ))}
                                    </div>
                                    {!kycVerified ? (
                                        <button onClick={() => setKycVerified(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all"><Check size={13} /> Run KYC Verification</button>
                                    ) : (
                                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30"><CheckCircle2 size={16} /> KYC Verified — Customer cleared for RD opening</div>
                                    )}
                                </div>
                            )}

                            {step === 6 && (
                                <div className="space-y-4">
                                    <STtl icon={<User size={16} />} title="Nomination" sub="Nominee receives maturity proceeds in case of account holder's demise" />
                                    <Chips label="Add Nominee?" options={['Yes', 'No']} value={addNominee} onChange={setAddNominee} />
                                    {addNominee === 'Yes' && <>
                                        <div className="grid grid-cols-2 gap-4"><Inp label="Nominee Full Name" value={nomName} onChange={setNomName} placeholder="Full name" required /><Inp label="Date of Birth" value={nomDob} onChange={setNomDob} placeholder="DD/MM/YYYY" required /></div>
                                        <div className="grid grid-cols-2 gap-4"><Sel label="Relationship" options={['Spouse', 'Child', 'Parent', 'Sibling', 'Other']} value={nomRelation} onChange={setNomRelation} required /><Chips label="Is nominee a Minor?" options={['No', 'Yes']} value={nomMinor} onChange={setNomMinor} /></div>
                                        {nomMinor === 'Yes' && <Inp label="Guardian Name" value={guardianName} onChange={setGuardianName} placeholder="Guardian full name" required />}
                                    </>}
                                    {addNominee === 'No' && <IBox warn>Not adding a nominee is not recommended. Legal heirs will require additional documentation for claim.</IBox>}
                                </div>
                            )}

                            {step === 7 && (
                                <div className="space-y-5">
                                    <STtl icon={<RefreshCw size={16} />} title="Auto-Debit Setup" sub="Mandatory standing instruction for monthly instalment deduction" />
                                    <Chips label="Debit Mode" options={['Standing Instruction (Same Bank)', 'NACH Mandate (Other Bank)', 'Manual Deposit']} value={debitMode} onChange={setDebitMode} />
                                    {debitMode === 'Standing Instruction (Same Bank)' && (
                                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 space-y-1 text-xs text-emerald-700 dark:text-emerald-400">
                                            <p className="font-bold">Standing Instruction Details</p>
                                            <p>Debit from: <strong>{linkedAcc}</strong> · Amount: <strong>₹{p.toLocaleString('en-IN')}/month</strong></p>
                                            <p>Free of charge — No separate NACH registration needed</p>
                                        </div>
                                    )}
                                    {debitMode === 'NACH Mandate (Other Bank)' && <IBox warn>NACH registration takes 3–5 working days via NPCI. First instalment taken manually.</IBox>}
                                    <Sel label="Debit Date" options={['1st', '5th', '10th', '15th', '20th', '25th'].map(d => `${d} of every month`)} value={debitDate} onChange={setDebitDate} />
                                    <IBox warn>Bounce charge ₹50–₹500 if auto-debit fails. Grace period: 1–5 days.</IBox>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <button onClick={() => setNachConfirm(c => !c)} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', nachConfirm ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300')}>{nachConfirm && <Check size={10} className="text-white" />}</button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">I authorise debit of ₹{p.toLocaleString('en-IN')}/month on the {debitDate} via {debitMode.split(' ')[0]}.</span>
                                    </label>
                                </div>
                            )}

                            {step === 8 && (
                                <div className="space-y-5">
                                    <STtl icon={<FileText size={16} />} title="TDS & Tax Declaration" sub="PAN needed for 10% TDS rate — 20% without PAN" />
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {[{ l: 'With PAN', v: '10% TDS' }, { l: 'Without PAN', v: '20% TDS' }, { l: 'General Limit', v: '₹40K/yr' }, { l: 'Senior Limit', v: '₹50K/yr' }].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p><p className="text-sm font-black text-amber-700 dark:text-amber-400 mt-0.5">{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <Sel label="Form 15G / 15H" options={['No — deduct TDS at applicable rate', 'Yes — Form 15G (non-senior)', 'Yes — Form 15H (Senior Citizen 60+)']} value={form15} onChange={setForm15} />
                                    {form15.startsWith('Yes') && <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                        <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 mb-2">Upload {form15.includes('15G') ? 'Form 15G' : 'Form 15H'}</p>
                                        <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-indigo-300 text-indigo-700 text-xs hover:bg-indigo-100 transition-all"><FileText size={12} /> Upload Form</button>
                                    </div>}
                                </div>
                            )}

                            {step === 9 && (
                                <div className="space-y-5">
                                    <STtl icon={<Banknote size={16} />} title="First Instalment" sub="First instalment must be paid at account opening — sets the due date" />
                                    <Chips label="Payment Mode" options={['Debit from Linked Account', 'Cash', 'Cheque / DD', 'NEFT / IMPS']} value={firstInstMode} onChange={setFirstInstMode} />
                                    {firstInstMode === 'Debit from Linked Account' && (
                                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 space-y-1 text-xs text-emerald-700 dark:text-emerald-400">
                                            <p className="font-bold">Debit from: {linkedAcc}</p>
                                            <p>Available Balance: ₹8,42,000 ✔ · Debit: ₹{p.toLocaleString('en-IN')}</p>
                                        </div>
                                    )}
                                    <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                        <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 mb-2">Auto-Debit Schedule</p>
                                        <div className="space-y-1.5">
                                            {[`Month 1: Today (First Instalment)`, `Month 2+: ${debitDate}`, `Total instalments: ${n}`, `Total deposit: ₹${totalDeposit.toLocaleString('en-IN')}`].map((l, i) => (
                                                <div key={i} className="flex items-center gap-2 text-[11px] text-indigo-600 dark:text-indigo-400">
                                                    <span className="w-4 h-4 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-[9px] font-bold text-indigo-700 dark:text-indigo-300">{i + 1}</span>{l}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <button onClick={() => setAmtConfirmed(c => !c)} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', amtConfirmed ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300')}>{amtConfirmed && <Check size={10} className="text-white" />}</button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">First instalment of <strong>₹{p.toLocaleString('en-IN')}</strong> confirmed for debit.</span>
                                    </label>
                                </div>
                            )}

                            {step === 10 && (
                                <div className="space-y-5">
                                    <STtl icon={<CheckCircle2 size={16} />} title="Review & Submit" sub="Confirm all details before final submission" />
                                    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-900/10 overflow-hidden">
                                        <div className="px-4 py-3 bg-indigo-600 text-white"><p className="text-xs font-bold">RD Application Summary</p></div>
                                        <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-2">
                                            {[['RD Type', rdType], ['Customer', `${firstName} ${lastName}`], ['PAN', pan], ['Linked Account', linkedAcc], ['Monthly Instalment', `₹${p.toLocaleString('en-IN')}`], ['Tenure', `${tenure} (${n} months)`], ['Interest Rate', `${rate}% p.a.`], ['Total Deposit', `₹${totalDeposit.toLocaleString('en-IN')}`], ['Maturity Amount', `₹${Math.round(maturity).toLocaleString('en-IN')}`], ['On Maturity', maturityAction], ['Auto-Debit', debitDate], ['Nominee', addNominee === 'Yes' ? `${nomName} (${nomRelation})` : 'None']].map(([l, v]) => (
                                                <div key={l} className="flex justify-between gap-2 py-1.5 border-b border-indigo-100 dark:border-indigo-900/20 last:border-0">
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{l}</span>
                                                    <span className="text-[11px] font-bold text-slate-800 dark:text-white text-right">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        {['I confirm all information is accurate', 'I accept RD Terms & Conditions and penalty clause', 'I authorise auto-debit setup as configured', 'I acknowledge maturity instructions as stated'].map((c, i) => (
                                            <label key={i} className="flex items-start gap-3 cursor-pointer">
                                                <button onClick={() => setConsents(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', consents[i] ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300')}>{consents[i] && <Check size={10} className="text-white" />}</button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 items-end">
                                        <div className="flex-1">
                                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">OTP Confirmation</label>
                                            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter OTP sent to mobile" maxLength={6}
                                                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50" />
                                        </div>
                                        <button onClick={() => setOtpSent(true)} className={cn('px-4 py-2.5 rounded-xl text-xs font-semibold transition-all', otpSent ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-600 text-white hover:bg-indigo-700')}>
                                            {otpSent ? <><Check size={12} className="inline mr-1" />OTP Sent</> : <><Send size={12} className="inline mr-1" />Send OTP</>}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {step === 11 && (
                                <div className="text-center py-8 space-y-6">
                                    <div
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center shadow-2xl shadow-indigo-200 dark:shadow-none mx-auto">
                                        <Check size={36} className="text-white" strokeWidth={3} />
                                    </div>
                                    <div><h2 className="text-xl font-black text-slate-800 dark:text-white">RD Successfully Opened!</h2><p className="text-sm text-slate-400 mt-1">Recurring Deposit account created and activated</p></div>
                                    <div className="grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
                                        {[['RD Account No.', rdNo], ['Monthly', `₹${p.toLocaleString('en-IN')}`], ['Rate', `${rate}% p.a.`], ['Maturity Amt', `₹${Math.round(maturity).toLocaleString('en-IN')}`]].map(([l, v]) => (
                                            <div key={l} className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                                <p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-black text-indigo-700 dark:text-indigo-400 mt-0.5">{v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2">
                                        {['RD Passbook generated — sent to email', 'First instalment debited', 'Auto-debit standing instruction created', 'Nominee registered', 'Confirmation SMS & Email sent'].map((a, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 justify-center"><Check size={12} className="flex-shrink-0" />{a}</div>
                                        ))}
                                    </div>
                                    <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all">Done — Back to RD List</button>
                                </div>
                            )}
                        </div>
                    </AnimatePresence>
                </div>

                {step < 11 && (
                    <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 rounded-b-2xl">
                        <button onClick={goBack} disabled={step === 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-40 transition-all"><ChevronLeft size={14} /> Back</button>
                        <div className="text-[11px] text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{step}/11</span> — {STEPS[step - 1]?.title}</div>
                        {step === 10 ? (
                            <button onClick={handleSubmit} disabled={!consents.every(Boolean) || otp.length < 4} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm"><CheckCircle2 size={14} /> Submit RD Application</button>
                        ) : (
                            <button onClick={goNext} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm">Next <ChevronRight size={14} /></button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
