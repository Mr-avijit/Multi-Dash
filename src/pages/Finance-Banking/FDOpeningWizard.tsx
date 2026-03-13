import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    X, ChevronRight, ChevronLeft, Check, DollarSign, User, Shield,
    FileText, Clock, Banknote, AlertCircle, CheckCircle2, RefreshCw,
    Phone, Mail, MapPin, CreditCard, Info, Lock, Send
} from 'lucide-react';

interface FDWizardProps { onClose: () => void; onSuccess: (fdData: any) => void; }

const RATE_TABLE: Record<string, number> = {
    '7-14D': 4.5, '15-45D': 5.0, '46-90D': 5.75, '91-180D': 6.5,
    '181D-1Y': 7.0, '1Y-2Y': 7.8, '2Y-3Y': 7.25, '3Y-5Y': 7.5, '5Y-10Y': 8.0,
};
const TENURE_MONTHS: Record<string, number> = {
    '7-14D': 0.5, '15-45D': 1, '46-90D': 3, '91-180D': 6,
    '181D-1Y': 12, '1Y-2Y': 18, '2Y-3Y': 30, '3Y-5Y': 48, '5Y-10Y': 84,
};

const STEPS = [
    { id: 1, title: 'Linked Account', icon: <Banknote size={16} /> },
    { id: 2, title: 'Personal Details', icon: <User size={16} /> },
    { id: 3, title: 'Senior Citizen', icon: <Shield size={16} /> },
    { id: 4, title: 'FD Details', icon: <DollarSign size={16} /> },
    { id: 5, title: 'Maturity Setup', icon: <Clock size={16} /> },
    { id: 6, title: 'Loan Against FD', icon: <CreditCard size={16} /> },
    { id: 7, title: 'TDS & Tax', icon: <FileText size={16} /> },
    { id: 8, title: 'Nominee', icon: <User size={16} /> },
    { id: 9, title: 'AML / Compliance', icon: <Shield size={16} /> },
    { id: 10, title: 'Deposit Funding', icon: <Banknote size={16} /> },
    { id: 11, title: 'Review & Submit', icon: <CheckCircle2 size={16} /> },
    { id: 12, title: 'FD Activated', icon: <Check size={16} /> },
];

const Input = ({ label, placeholder, value, onChange, required, type = 'text', note }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">
            {required && <span className="text-red-500 mr-0.5">*</span>}{label}
        </label>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all" />
        {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}
    </div>
);
const RadioGroup = ({ label, options, value, onChange }: any) => (
    <div>
        {label && <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">{label}</p>}
        <div className="flex flex-wrap gap-2">
            {options.map((o: string) => (
                <button key={o} onClick={() => onChange(o)}
                    className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', value === o ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:border-sky-300 hover:bg-sky-50 dark:hover:bg-sky-900/10')}>
                    {o}
                </button>
            ))}
        </div>
    </div>
);
const Select = ({ label, options, value, onChange, required }: any) => (
    <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">
            {required && <span className="text-red-500 mr-0.5">*</span>}{label}
        </label>
        <select value={value} onChange={e => onChange(e.target.value)}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all">
            {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);
const InfoBox = ({ children, type = 'info' }: any) => (
    <div className={cn('flex gap-2.5 p-3 rounded-xl text-xs border', type === 'warn' ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/10 dark:border-amber-900/30 dark:text-amber-400' : 'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-900/10 dark:border-sky-900/30 dark:text-sky-400')}>
        <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{children}</span>
    </div>
);
const SectionTitle = ({ icon, title, sub }: any) => (
    <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-sky-200 dark:shadow-none flex-shrink-0">{icon}</div>
        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p><p className="text-[11px] text-slate-400">{sub}</p></div>
    </div>
);

export default function FDOpeningWizard({ onClose, onSuccess }: FDWizardProps) {
    const [step, setStep] = useState(1);
    // Step 1
    const [hasAccount, setHasAccount] = useState('YES');
    const [linkedAccNo, setLinkedAccNo] = useState('SB-10018-ANE');
    const [linkedAccType, setLinkedAccType] = useState('Savings');
    const [linkedVerified, setLinkedVerified] = useState(false);
    // Step 2
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('Male');
    const [mobile, setMobile] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    // Step 3
    const [isSenior, setIsSenior] = useState('No');
    const [isSuper, setIsSuper] = useState('No');
    const [ageProof, setAgeProof] = useState('');
    // Step 4
    const [principal, setPrincipal] = useState('500000');
    const [tenure, setTenure] = useState('1Y-2Y');
    const [interestMode, setInterestMode] = useState('Cumulative / At Maturity');
    // Step 5
    const [maturityAction, setMaturityAction] = useState('AUTO-RENEW');
    const [renewalScope, setRenewalScope] = useState('Principal + Accrued Interest');
    const [renewalTenure, setRenewalTenure] = useState('Same Tenure');
    // Step 6
    const [wantsLaFD, setWantsLaFD] = useState('No');
    const [odLimit, setOdLimit] = useState('');
    const [loanPurpose, setLoanPurpose] = useState('Emergency');
    // Step 7
    const [pan, setPan] = useState('BMMPS7340D');
    const [form15, setForm15] = useState('No — deduct TDS at applicable rate');
    const [isNRI, setIsNRI] = useState('No');
    // Step 8
    const [addNominee, setAddNominee] = useState('Yes');
    const [nomName, setNomName] = useState('Sunita Mehta');
    const [nomDob, setNomDob] = useState('15/04/1980');
    const [nomRelation, setNomRelation] = useState('Spouse');
    const [nomMobile, setNomMobile] = useState('9820123456');
    const [nomMinor, setNomMinor] = useState('No');
    // Step 9
    const [isPEP, setIsPEP] = useState('No');
    const [isFATCA, setIsFATCA] = useState('No');
    const [sourceOfFunds, setSourceOfFunds] = useState('Personal Savings');
    const [thirdParty, setThirdParty] = useState('No');
    const [amlStatus, setAmlStatus] = useState('CLEAR');
    // Step 10
    const [fundingMode, setFundingMode] = useState('Debit from Linked Account');
    const [chequeNo, setChequeNo] = useState('');
    const [amountConfirmed, setAmountConfirmed] = useState(false);
    // Step 11
    const [consents, setConsents] = useState([false, false, false, false]);
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);

    const rate = useMemo(() => {
        const base = RATE_TABLE[tenure] ?? 7.5;
        return isSenior === 'Yes' ? base + (isSuper === 'Yes' ? 0.5 : 0.25) : base;
    }, [tenure, isSenior, isSuper]);

    const principalNum = parseFloat(principal.replace(/,/g, '')) || 0;
    const tenureYears = (TENURE_MONTHS[tenure] ?? 12) / 12;
    const maturityAmt = principalNum * Math.pow(1 + rate / 100, tenureYears);
    const interest = maturityAmt - principalNum;
    const maturityDate = new Date();
    maturityDate.setMonth(maturityDate.getMonth() + (TENURE_MONTHS[tenure] ?? 12));

    const goNext = () => { if (step < 12) setStep(s => s + 1); };
    const goBack = () => { if (step > 1) setStep(s => s - 1); };

    const handleSubmit = () => {
        if (!consents.every(Boolean) || otp.length < 4) return;
        setStep(12);
        onSuccess({ fdNo: `FD-2025-ANE-${String(Math.floor(Math.random() * 9000) + 1000)}`, principal: principalNum, rate, maturityAmt, tenure, interestMode, maturityDate: maturityDate.toLocaleDateString('en-IN') });
    };

    const pct = ((step - 1) / 11) * 100;

    return (
        <div className="space-y-6 pb-10">
            {/* Breadcrumb + Page Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onClose} className="hover:text-sky-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Fixed Deposits</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Open Fixed Deposit</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none">
                            <DollarSign size={16} className="text-white" />
                        </div>
                        Open Fixed Deposit
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">FD Account Code: FD-003 · Step {step} of 12 — {STEPS[step - 1]?.title}</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start">
                    <X size={13} /> Cancel
                </button>
            </div>

            {/* Progress + Step Pills */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Progress bar */}
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full bg-gradient-to-r from-sky-500 to-blue-600" />
                </div>
                {/* Step pills */}
                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                    {STEPS.map(s => (
                        <div key={s.id}
                            className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer transition-all',
                                s.id === step ? 'bg-sky-600 text-white' :
                                    s.id < step ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                        'text-slate-400 hover:text-slate-600')}
                            onClick={() => s.id < step && setStep(s.id)}>
                            {s.id < step ? <Check size={10} /> : <span className="opacity-60">{s.icon}</span>}
                            <span className="hidden sm:inline">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Step Content */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="px-6 py-6">
                    <AnimatePresence mode="wait">
                        <div key={step}>

                            {/* STEP 1 */}
                            {step === 1 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<Banknote size={16} />} title="Linked Operative Account Verification" sub="FD requires a linked Savings or Current account" />
                                    <InfoBox>An FD MUST be linked to an active Savings or Current account for interest credit and maturity proceeds.</InfoBox>
                                    <RadioGroup label="Does the customer have an existing account?" options={['YES', 'NO']} value={hasAccount} onChange={setHasAccount} />
                                    {hasAccount === 'YES' ? (
                                        <div className="space-y-4">
                                            <Input label="Linked Account Number" placeholder="e.g. SB-10018-ANE" value={linkedAccNo} onChange={setLinkedAccNo} required />
                                            <RadioGroup label="Account Type" options={['Savings', 'Current']} value={linkedAccType} onChange={setLinkedAccType} />
                                            <button onClick={() => setLinkedVerified(true)} className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all', linkedVerified ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-sky-600 text-white hover:bg-sky-700')}>
                                                {linkedVerified ? <><Check size={13} /> Account Verified ✔</> : 'Verify Account'}
                                            </button>
                                            {linkedVerified && <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2"><CheckCircle2 size={14} /> Account <strong>{linkedAccNo}</strong> verified — Active {linkedAccType} Account · Balance: ₹8,42,000</div>}
                                        </div>
                                    ) : (
                                        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30">
                                            <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-2">⚠ No operative account found</p>
                                            <p className="text-[11px] text-amber-600 dark:text-amber-500 mb-3">Customer must open a Savings or Current account before FD can be created.</p>
                                            <button className="text-xs font-semibold px-3 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition-all">Open Savings Account (SAV-001)</button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* STEP 2 */}
                            {step === 2 && (
                                <div className="space-y-4">
                                    <SectionTitle icon={<User size={16} />} title="Personal Details" sub="Skip for existing customers — data auto-filled from linked account" />
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2">
                                        <CheckCircle2 size={14} className="text-emerald-600" /><span className="text-xs text-emerald-700 dark:text-emerald-400">Existing customer detected — personal data auto-populated from linked account <strong>{linkedAccNo}</strong></span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input label="First Name" placeholder="e.g. Rajan" value={firstName || 'Rajan'} onChange={setFirstName} required />
                                        <Input label="Last Name" placeholder="e.g. Mehta" value={lastName || 'Mehta'} onChange={setLastName} required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input label="Date of Birth" placeholder="DD/MM/YYYY" value={dob || '12/03/1965'} onChange={setDob} required />
                                        <RadioGroup label="Gender" options={['Male', 'Female', 'Non-Binary']} value={gender} onChange={setGender} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input label="Mobile Number" placeholder="+91 9800000000" value={mobile || '+91 9820118811'} onChange={setMobile} required />
                                        <Input label="Email Address" placeholder="email@example.com" value={email || 'rajan.mehta@email.com'} onChange={setEmail} required type="email" />
                                    </div>
                                    <Input label="Residential Address" placeholder="Street, City, State, Postal Code" value={address || 'A/201 Prabhadevi Heights, Mumbai 400025'} onChange={setAddress} required />
                                </div>
                            )}

                            {/* STEP 3 */}
                            {step === 3 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<Shield size={16} />} title="Senior Citizen Eligibility" sub="Additional interest rate applicable for senior citizens" />
                                    <RadioGroup label="Is applicant 60 years or above?" options={['Yes', 'No']} value={isSenior} onChange={setIsSenior} />
                                    {isSenior === 'Yes' && <RadioGroup label="Is applicant 80 years or above? (Super Senior)" options={['Yes', 'No']} value={isSuper} onChange={setIsSuper} />}
                                    {isSenior === 'Yes' && (
                                        <>
                                            <Select label="Proof of Age Document" options={['Passport', 'National ID', 'Pension Card', 'Aadhaar Card', 'PAN Card']} value={ageProof} onChange={setAgeProof} />
                                            <div className="grid grid-cols-3 gap-3">
                                                {[{ l: 'Standard Rate', v: `${RATE_TABLE[tenure]}%` }, { l: 'Senior Benefit', v: isSuper === 'Yes' ? '+0.50%' : '+0.25%' }, { l: 'Applicable Rate', v: `${rate}%`, bold: true }].map(r => (
                                                    <div key={r.l} className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30 text-center">
                                                        <p className="text-[10px] text-slate-400">{r.l}</p>
                                                        <p className={cn('text-lg mt-0.5', r.bold ? 'font-black text-sky-600' : 'font-bold text-slate-700 dark:text-slate-300')}>{r.v}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                    {isSenior === 'No' && <InfoBox>Standard rate will apply. Senior citizen benefit not applicable.</InfoBox>}
                                </div>
                            )}

                            {/* STEP 4 */}
                            {step === 4 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<DollarSign size={16} />} title="Fixed Deposit Details" sub="Enter deposit amount, tenure, and interest payout preference" />
                                    <Input label="Principal Deposit Amount (₹)" placeholder="e.g. 500000" value={principal} onChange={setPrincipal} required note="Minimum ₹10,000 as per bank policy" type="number" />
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2"><span className="text-red-500">* </span>Deposit Tenure</p>
                                        <div className="grid grid-cols-3 gap-2">
                                            {Object.keys(RATE_TABLE).map(t => (
                                                <button key={t} onClick={() => setTenure(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-center', tenure === t ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:border-sky-300 hover:bg-sky-50 dark:hover:bg-sky-900/10')}>
                                                    {t}<br /><span className="text-[9px] opacity-75">{RATE_TABLE[t]}% p.a.</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Auto calculated */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {[
                                            { l: 'Interest Rate', v: `${rate}% p.a.`, c: 'text-sky-600' },
                                            { l: 'Interest Earned', v: `₹${interest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, c: 'text-emerald-600' },
                                            { l: 'Maturity Amount', v: `₹${maturityAmt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, c: 'text-violet-600' },
                                            { l: 'Maturity Date', v: maturityDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), c: 'text-amber-600' },
                                        ].map(c => (
                                            <div key={c.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                                <p className="text-[10px] text-slate-400">{c.l}</p>
                                                <p className={cn('text-sm font-black mt-0.5', c.c)}>{c.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <RadioGroup label="Interest Payout Frequency" options={['Cumulative / At Maturity', 'Monthly Payout', 'Quarterly Payout', 'Half-Yearly Payout', 'Annual Payout']} value={interestMode} onChange={setInterestMode} />
                                </div>
                            )}

                            {/* STEP 5 */}
                            {step === 5 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<Clock size={16} />} title="Maturity Instructions" sub="What should happen when the FD reaches maturity?" />
                                    <RadioGroup label="On Maturity — Select Action" options={['AUTO-RENEW', 'CREDIT TO ACCOUNT', 'PARTIAL RENEWAL', 'ISSUE DEMAND DRAFT']} value={maturityAction} onChange={setMaturityAction} />
                                    {maturityAction === 'AUTO-RENEW' && (
                                        <div className="space-y-3 p-4 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30">
                                            <RadioGroup label="Renew Amount" options={['Principal Only', 'Principal + Accrued Interest']} value={renewalScope} onChange={setRenewalScope} />
                                            <RadioGroup label="Renewal Tenure" options={['Same Tenure', 'Custom Tenure']} value={renewalTenure} onChange={setRenewalTenure} />
                                        </div>
                                    )}
                                    {maturityAction === 'CREDIT TO ACCOUNT' && <Input label="Credit to Account Number" placeholder="SB-10018-ANE" value={linkedAccNo} onChange={setLinkedAccNo} required />}
                                    {maturityAction === 'PARTIAL RENEWAL' && (
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input label="Amount to Renew (₹)" placeholder="250000" value="" onChange={() => { }} required />
                                            <Input label="Amount to Credit (₹)" placeholder="250000" value="" onChange={() => { }} required />
                                        </div>
                                    )}
                                    {maturityAction === 'ISSUE DEMAND DRAFT' && <Input label="DD In Favour Of" placeholder="Beneficiary Name" value="" onChange={() => { }} required />}
                                    <InfoBox type="warn">Premature withdrawal will incur a penalty of 1% of interest earned. Customer acknowledges this by proceeding.</InfoBox>
                                </div>
                            )}

                            {/* STEP 6 */}
                            {step === 6 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<CreditCard size={16} />} title="Loan Against Fixed Deposit" sub="Enable OD up to 90% of FD Principal without premature closure" />
                                    <RadioGroup label="Enable Loan Against FD?" options={['Yes', 'No']} value={wantsLaFD} onChange={setWantsLaFD} />
                                    {wantsLaFD === 'Yes' && (
                                        <div className="space-y-4 p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                            <Input label="Requested OD Limit (₹)" placeholder={String(Math.floor(principalNum * 0.9))} value={odLimit} onChange={setOdLimit} note={`Max: ₹${(principalNum * 0.9).toLocaleString('en-IN', { maximumFractionDigits: 0 })} (90% of principal)`} required />
                                            <Select label="Purpose of Loan" options={['Emergency', 'Working Capital', 'Medical', 'Education', 'Business', 'Other']} value={loanPurpose} onChange={setLoanPurpose} />
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="p-3 rounded-xl bg-white dark:bg-neutral-800 border border-violet-100 dark:border-neutral-700 text-center">
                                                    <p className="text-[10px] text-slate-400">FD Rate</p>
                                                    <p className="text-sm font-black text-violet-600">{rate}%</p>
                                                </div>
                                                <div className="p-3 rounded-xl bg-white dark:bg-neutral-800 border border-violet-100 dark:border-neutral-700 text-center">
                                                    <p className="text-[10px] text-slate-400">Loan Rate</p>
                                                    <p className="text-sm font-black text-amber-600">{(rate + 2).toFixed(2)}%</p>
                                                </div>
                                            </div>
                                            <InfoBox>FD continues to earn {rate}% while loan remains active. Avoids premature withdrawal penalty.</InfoBox>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* STEP 7 */}
                            {step === 7 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<FileText size={16} />} title="TDS & Tax Declaration" sub="PAN required for correct TDS deduction at 10% (default 20% without PAN)" />
                                    <Input label="PAN / Tax Identification Number" placeholder="ABCDE1234F" value={pan} onChange={setPan} required note="Without PAN: TDS deducted at 20% instead of 10%" />
                                    <Select label="Form 15G / 15H Submission (to avoid TDS)" options={['No — deduct TDS at applicable rate', 'Yes — Form 15G (below 60 years)', 'Yes — Form 15H (Senior 60+)']} value={form15} onChange={setForm15} />
                                    {form15.startsWith('Yes') && (
                                        <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30">
                                            <p className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-2">Upload {form15.includes('15G') ? 'Form 15G' : 'Form 15H'}</p>
                                            <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-sky-300 text-sky-700 text-xs hover:bg-sky-100 dark:hover:bg-sky-900/20 transition-all">
                                                <FileText size={12} /> Upload Form {form15.includes('15G') ? '15G' : '15H'}
                                            </button>
                                        </div>
                                    )}
                                    <RadioGroup label="NRI DTAA Benefit Applicable?" options={['No', 'Yes']} value={isNRI} onChange={setIsNRI} />
                                    {isNRI === 'Yes' && <InfoBox>Upload Tax Residency Certificate (TRC) for DTAA benefit. Reduced TDS under applicable tax treaty.</InfoBox>}
                                </div>
                            )}

                            {/* STEP 8 */}
                            {step === 8 && (
                                <div className="space-y-4">
                                    <SectionTitle icon={<User size={16} />} title="Nominee Details" sub="Strongly recommended — nominee receives FD proceeds on demise" />
                                    <RadioGroup label="Add Nominee?" options={['Yes', 'No']} value={addNominee} onChange={setAddNominee} />
                                    {addNominee === 'Yes' && (
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <Input label="Nominee Full Name" placeholder="Full name" value={nomName} onChange={setNomName} required />
                                                <Input label="Date of Birth" placeholder="DD/MM/YYYY" value={nomDob} onChange={setNomDob} required />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <Select label="Relationship" options={['Spouse', 'Child', 'Parent', 'Sibling', 'Other']} value={nomRelation} onChange={setNomRelation} required />
                                                <Input label="Mobile Number" placeholder="+91 98XXXXXXXX" value={nomMobile} onChange={setNomMobile} required />
                                            </div>
                                            <RadioGroup label="Is Nominee a Minor?" options={['No', 'Yes']} value={nomMinor} onChange={setNomMinor} />
                                            {nomMinor === 'Yes' && <Input label="Guardian Name" placeholder="Guardian full name" value="" onChange={() => { }} required />}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* STEP 9 */}
                            {step === 9 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<Shield size={16} />} title="AML / Compliance Check" sub="Regulatory requirements — FATCA, PEP screening, source of funds" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2"><span className="text-red-500">* </span>Politically Exposed Person (PEP)?</p>
                                            <RadioGroup options={['Yes', 'No']} value={isPEP} onChange={setIsPEP} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2"><span className="text-red-500">* </span>US Person (FATCA)?</p>
                                            <RadioGroup options={['Yes', 'No']} value={isFATCA} onChange={setIsFATCA} />
                                        </div>
                                    </div>
                                    <Select label="Source of Funds" options={['Personal Savings', 'Salary', 'Business Income', 'Property Sale', 'Inheritance', 'Investments', 'Gifts', 'Other']} value={sourceOfFunds} onChange={setSourceOfFunds} required />
                                    <RadioGroup label="Is deposit funded by a third party?" options={['No', 'Yes']} value={thirdParty} onChange={setThirdParty} />
                                    {thirdParty === 'Yes' && <InfoBox type="warn">Third-party funding requires additional KYC documentation of the funding party. Please collect ID proof.</InfoBox>}

                                    <div className="p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/30">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">System Auto-Screening</p>
                                        <div className="space-y-2">
                                            {['Sanctions Check', 'PEP Database', 'Adverse Media'].map(c => (
                                                <div key={c} className="flex items-center justify-between">
                                                    <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                                    <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1"><Check size={10} /> CLEAR</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-600"><CheckCircle2 size={14} /> Overall Status: CLEAR — Proceed</div>
                                    </div>
                                </div>
                            )}

                            {/* STEP 10 */}
                            {step === 10 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<Banknote size={16} />} title="Deposit Funding" sub="Choose how the principal deposit will be funded" />
                                    <RadioGroup label="Funding Mode" options={['Debit from Linked Account', 'Cash', 'Cheque / DD', 'NEFT / RTGS']} value={fundingMode} onChange={setFundingMode} />
                                    {fundingMode === 'Debit from Linked Account' && (
                                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 space-y-2">
                                            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Debit from: {linkedAccNo}</p>
                                            <p className="text-[11px] text-emerald-600 dark:text-emerald-500">Available Balance: ₹8,42,000 ✔</p>
                                            <p className="text-[11px] text-emerald-600 dark:text-emerald-500">Debit Amount: ₹{principalNum.toLocaleString('en-IN')} — Sufficient funds available</p>
                                        </div>
                                    )}
                                    {fundingMode === 'Cheque / DD' && <div className="grid grid-cols-2 gap-4"><Input label="Cheque Number" placeholder="000123" value={chequeNo} onChange={setChequeNo} required /><Input label="Bank & Branch" placeholder="HDFC Fort, Mumbai" value="" onChange={() => { }} required /></div>}
                                    <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-neutral-700">
                                        <button onClick={() => setAmountConfirmed(c => !c)} className={cn('w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', amountConfirmed ? 'bg-sky-600 border-sky-600' : 'border-slate-300')}>{amountConfirmed && <Check size={10} className="text-white" />}</button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">Deposit amount of <strong>₹{principalNum.toLocaleString('en-IN')}</strong> confirmed</span>
                                    </div>
                                </div>
                            )}

                            {/* STEP 11 */}
                            {step === 11 && (
                                <div className="space-y-5">
                                    <SectionTitle icon={<CheckCircle2 size={16} />} title="Review & Submit" sub="Confirm all FD details before final submission" />
                                    {/* FD Summary */}
                                    <div className="rounded-2xl border border-sky-200 dark:border-sky-900/30 bg-sky-50 dark:bg-sky-900/10 overflow-hidden">
                                        <div className="px-4 py-3 bg-sky-600 text-white">
                                            <p className="text-xs font-bold">FD Application Summary — Review Before Submission</p>
                                        </div>
                                        <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-2">
                                            {[
                                                { l: 'Customer', v: `${firstName || 'Rajan'} ${lastName || 'Mehta'}` },
                                                { l: 'Linked Account', v: linkedAccNo },
                                                { l: 'Principal Amount', v: `₹${principalNum.toLocaleString('en-IN')}` },
                                                { l: 'Tenure', v: tenure },
                                                { l: 'Interest Rate', v: `${rate}% p.a.` },
                                                { l: 'Interest Mode', v: interestMode },
                                                { l: 'Maturity Amount', v: `₹${maturityAmt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
                                                { l: 'Maturity Date', v: maturityDate.toLocaleDateString('en-IN') },
                                                { l: 'Maturity Action', v: maturityAction },
                                                { l: 'Nominee', v: addNominee === 'Yes' ? `${nomName} (${nomRelation})` : 'None' },
                                                { l: 'TDS / PAN', v: pan },
                                                { l: 'Funding Mode', v: fundingMode },
                                            ].map(r => (
                                                <div key={r.l} className="flex justify-between gap-2 py-1 border-b border-sky-100 dark:border-sky-900/20 last:border-0">
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{r.l}</span>
                                                    <span className="text-[11px] font-bold text-slate-800 dark:text-white text-right">{r.v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Consents */}
                                    <div className="space-y-2">
                                        {['I confirm all information provided is true and accurate', 'I accept the FD Terms & Conditions', 'I acknowledge the premature withdrawal penalty clause (1%)', 'I confirm the maturity instructions as stated above'].map((c, i) => (
                                            <label key={i} className="flex items-start gap-3 cursor-pointer">
                                                <button onClick={() => setConsents(prev => { const n = [...prev]; n[i] = !n[i]; return n; })} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', consents[i] ? 'bg-sky-600 border-sky-600' : 'border-slate-300')}>
                                                    {consents[i] && <Check size={10} className="text-white" />}
                                                </button>
                                                <span className="text-xs text-slate-600 dark:text-slate-400">{c}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {/* OTP */}
                                    <div className="flex gap-3 items-end">
                                        <div className="flex-1">
                                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">OTP Confirmation</label>
                                            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter OTP sent to +91 9820XXXX11" maxLength={6}
                                                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50" />
                                        </div>
                                        <button onClick={() => setOtpSent(true)} className={cn('px-4 py-2.5 rounded-xl text-xs font-semibold transition-all', otpSent ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20' : 'bg-sky-600 text-white hover:bg-sky-700')}>
                                            {otpSent ? <><Check size={12} className="inline mr-1" />OTP Sent</> : <><Send size={12} className="inline mr-1" />Send OTP</>}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 12 — FD Activated */}
                            {step === 12 && (
                                <div className="text-center py-8 space-y-6">
                                    <div
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-200 dark:shadow-none mx-auto">
                                        <Check size={36} className="text-white" strokeWidth={3} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black text-slate-800 dark:text-white">FD Successfully Opened!</h2>
                                        <p className="text-sm text-slate-400 mt-1">Fixed Deposit has been created and activated</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
                                        {[
                                            { l: 'FD Account No.', v: `FD-2025-ANE-${String(Math.floor(Math.random() * 9000) + 1000)}` },
                                            { l: 'Principal', v: `₹${principalNum.toLocaleString('en-IN')}` },
                                            { l: 'Rate', v: `${rate}% p.a.` },
                                            { l: 'Maturity', v: maturityDate.toLocaleDateString('en-IN') },
                                        ].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                                                <p className="text-[10px] text-slate-400">{r.l}</p>
                                                <p className="text-xs font-black text-emerald-700 dark:text-emerald-400 mt-0.5">{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2">
                                        {['FD Certificate (PDF) generated — sent to customer email', 'Principal debited from linked account', 'TDS / Form 15G status registered', 'Nominee registered in system', 'Confirmation SMS sent to +91 9820XXXX11'].map((a, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 justify-center">
                                                <Check size={12} className="flex-shrink-0" />{a}
                                            </div>
                                        ))}
                                    </div>
                                    <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-all shadow-sm">Done — Back to FD List</button>
                                </div>
                            )}

                        </div>
                    </AnimatePresence>
                </div>

                {/* Footer nav */}
                {step < 12 && (
                    <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 rounded-b-2xl">
                        <button onClick={goBack} disabled={step === 1}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                            <ChevronLeft size={14} /> Back
                        </button>
                        <div className="text-[11px] text-slate-400 text-center">
                            <span className="font-bold text-slate-600 dark:text-slate-300">{step}/12</span> — {STEPS[step - 1]?.title}
                        </div>
                        {step === 11 ? (
                            <button onClick={handleSubmit} disabled={!consents.every(Boolean) || otp.length < 4}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm">
                                <CheckCircle2 size={14} /> Submit FD Application
                            </button>
                        ) : (
                            <button onClick={goNext}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-sm">
                                Next <ChevronRight size={14} />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
