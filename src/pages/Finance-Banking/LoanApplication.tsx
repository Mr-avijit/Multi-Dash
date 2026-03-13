import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ArrowRight, CheckCircle2, X, AlertCircle, Info,
    User, FileText, Shield, Search, Calculator, Check,
    Home, Car, Briefcase, GraduationCap, Landmark, Gem,
    Building2, Leaf, CreditCard, Zap, Users, TrendingUp,
    Upload, ChevronDown, CheckSquare, Square, Clock,
    Phone, Mail, MapPin, Calendar, Hash, DollarSign
} from 'lucide-react';

// ─── Loan Types ───────────────────────────────────────────────────────────────
const LOAN_TYPES = [
    { id: 'personal', label: 'Personal Loan', icon: <User size={20} />, color: '#6366f1', bg: 'from-indigo-500 to-indigo-600', tat: '1–5 working days', maxAmount: '40L', rate: '10.5%–18%', subtypes: ['Secured Personal Loan', 'Unsecured Personal Loan', 'Salary Advance Loan', 'Consumer Durable Loan', 'Medical Emergency Loan', 'Wedding / Travel Loan'] },
    { id: 'home', label: 'Home / Mortgage Loan', icon: <Home size={20} />, color: '#0ea5e9', bg: 'from-sky-500 to-sky-600', tat: '7–21 working days', maxAmount: '5Cr', rate: '8.5%–11%', subtypes: ['Home Purchase Loan', 'Home Construction Loan', 'Home Improvement Loan', 'Home Extension Loan', 'Plot Purchase Loan', 'Balance Transfer Loan', 'NRI Home Loan'] },
    { id: 'auto', label: 'Auto / Vehicle Loan', icon: <Car size={20} />, color: '#f59e0b', bg: 'from-amber-500 to-amber-600', tat: '1–3 working days', maxAmount: '50L', rate: '9%–13%', subtypes: ['New Car Loan', 'Used Car Loan', 'Two-Wheeler Loan', 'Commercial Vehicle Loan', 'Electric Vehicle (EV) Loan'] },
    { id: 'gold', label: 'Gold Loan', icon: <Gem size={20} />, color: '#d97706', bg: 'from-yellow-500 to-amber-500', tat: '30 mins – 2 hours', maxAmount: '50L', rate: '9%–15%', subtypes: ['Gold Jewelry Loan', 'Sovereign Gold Bond Loan'] },
    { id: 'business', label: 'Business Loan', icon: <Briefcase size={20} />, color: '#10b981', bg: 'from-emerald-500 to-emerald-600', tat: '3–7 working days', maxAmount: '10Cr', rate: '12%–18%', subtypes: ['Term Loan', 'Working Capital Loan', 'Overdraft Facility', 'Letter of Credit (LC)', 'MSME Loan', 'Startup Loan', 'Equipment / Machinery Loan', 'Merchant Cash Advance'] },
    { id: 'education', label: 'Education Loan', icon: <GraduationCap size={20} />, color: '#8b5cf6', bg: 'from-violet-500 to-violet-600', tat: '7–15 working days', maxAmount: '75L', rate: '9%–13.5%', subtypes: ['Domestic Education Loan', 'Overseas Education Loan', 'Vocational / Skill Loan', 'Top-Up Education Loan'] },
    { id: 'lap', label: 'Loan Against Property', icon: <Building2 size={20} />, color: '#f43f5e', bg: 'from-rose-500 to-rose-600', tat: '10–21 working days', maxAmount: '10Cr', rate: '9.5%–14%', subtypes: ['Residential Property', 'Commercial Property', 'Plot / Land'] },
    { id: 'agri', label: 'Agricultural / Rural Loan', icon: <Leaf size={20} />, color: '#16a34a', bg: 'from-green-600 to-green-700', tat: '3–7 working days', maxAmount: '25L', rate: '7%–12%', subtypes: ['Crop Loan', 'Farm Equipment Loan', 'Dairy / Fishery Loan', 'Kisan Credit Card (KCC)', 'PM Kisan Loan'] },
];

// ─── Documents by loan type ───────────────────────────────────────────────────
const DOCS_BY_TYPE: Record<string, { cat: string; items: string[] }[]> = {
    personal: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Passport / Voter ID (any 1)', 'Passport-size photograph'] },
        { cat: 'Income Proof', items: ['Last 3 months salary slips', '6 months bank statement', 'Form 16 / ITR (2 years)', 'Appointment / Offer letter'] },
    ],
    home: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Income Proof', items: ['Last 3 months salary slips', '6 months bank statement', 'Form 16 / ITR (2 years)'] },
        { cat: 'Property Documents', items: ['Sale deed / Agreement to sell', 'Title documents', 'NOC from builder', 'Approved building plan', 'Property valuation report'] },
    ],
    auto: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Driving License'] },
        { cat: 'Income Proof', items: ['Last 3 months salary slips', '6 months bank statement'] },
        { cat: 'Vehicle Documents', items: ['Proforma invoice (new vehicle)', 'RC book (used vehicle)', 'Vehicle insurance', 'Dealer quotation'] },
    ],
    gold: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Gold Collateral', items: ['Gold ornaments (physical submission)', 'Ownership declaration / affidavit', 'Original purchase receipts (if available)', 'Gold appraisal certificate'] },
    ],
    business: [
        { cat: 'KYC / Identity', items: ['PAN Card (Business & Proprietor)', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Business Documents', items: ['Business registration / MOA / AOA', 'GST Certificate & Returns (12 months)', 'Trade license / MSME certificate', 'Audited financials (2–3 years)', '12 months bank statement'] },
        { cat: 'Financial Proof', items: ['ITR (2–3 years)', 'P&L and Balance Sheet', 'Board resolution (for companies)'] },
    ],
    education: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Academic Documents', items: ['Admission letter from institution', 'Fee structure / prospectus', 'Course details and duration', 'Mark sheets (10th, 12th, UG if applicable)'] },
        { cat: 'Co-applicant Documents', items: ['Co-applicant PAN & Aadhaar', 'Co-applicant income proof', 'Bank statement (6 months)'] },
    ],
    lap: [
        { cat: 'KYC / Identity', items: ['PAN Card', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Income Proof', items: ['Last 3 months salary slips', '6 months bank statement', 'ITR / Form 16 (2 years)'] },
        { cat: 'Property Documents', items: ['Original property title deed', 'Title search report', 'Encumbrance certificate', 'Property tax receipts', 'Valuation report'] },
    ],
    agri: [
        { cat: 'KYC / Identity', items: ['PAN Card / Voter ID', 'Aadhaar Card', 'Passport-size photograph'] },
        { cat: 'Agricultural Documents', items: ['Land records (Khasra / Khatoni)', 'Income certificate from revenue dept.', 'Crop details and acreage', 'Crop insurance documents'] },
    ],
};

// ─── Steps config ─────────────────────────────────────────────────────────────
const STEPS = [
    { id: 1, label: 'Loan Type', icon: <Landmark size={15} /> },
    { id: 2, label: 'Eligibility', icon: <Calculator size={15} /> },
    { id: 3, label: 'Personal Info', icon: <User size={15} /> },
    { id: 4, label: 'Employment', icon: <Briefcase size={15} /> },
    { id: 5, label: 'Documents', icon: <FileText size={15} /> },
    { id: 6, label: 'Verification', icon: <Shield size={15} /> },
    { id: 7, label: 'Review', icon: <Search size={15} /> },
    { id: 8, label: 'Confirm', icon: <Check size={15} /> },
];

const inputCls = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all";
const labelCls = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5";

function FF({ label, children, note }: { label: string; children: React.ReactNode; note?: string }) {
    return (
        <div>
            <label className={labelCls}>{label}</label>
            {children}
            {note && <p className="text-[10px] text-slate-400 mt-1">{note}</p>}
        </div>
    );
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">{title}</h3>
            {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
interface Props { onBack: () => void; }

export default function LoanApplication({ onBack }: Props) {
    const [step, setStep] = useState(1);
    const [selectedType, setSelectedType] = useState<string>('');
    const [selectedSubtype, setSelectedSubtype] = useState<string>('');
    const [submitted, setSubmitted] = useState(false);
    const [appRef] = useState(`FCB-APP-${Date.now().toString().slice(-8)}`);

    // Form state
    const [form, setForm] = useState({
        // Step 2 — eligibility
        loanAmount: '', tenure: '36', purpose: '',
        // Step 3 — personal
        fullName: '', dob: '', gender: 'Male', marital: 'Single',
        mobile: '', email: '', pan: '', aadhaar: '',
        address: '', city: '', pincode: '', state: '',
        // Step 4 — employment
        empType: 'Salaried', employer: '', designation: '',
        monthlyIncome: '', existingEMI: '', experience: '',
        // Step 5 — docs (checkboxes)
        docsAcknowledged: false,
        // Step 6 — verification
        cibil: '', coApplicant: false, coName: '', coIncome: '',
        hasCollateral: false, collateralDesc: '',
        // Gold specific
        goldWeight: '', goldPurity: '22K', goldValue: '',
        // Step 7 — review
        channelMode: 'Branch',
        // agree
        agreed: false,
    });

    const loanInfo = LOAN_TYPES.find(l => l.id === selectedType);
    const docs = DOCS_BY_TYPE[selectedType] || [];

    const set = (field: string, val: any) => setForm(f => ({ ...f, [field]: val }));

    // FOIR calculator
    const foir = form.monthlyIncome && form.existingEMI
        ? Math.round((parseInt(form.existingEMI) / parseInt(form.monthlyIncome)) * 100)
        : null;

    const canNext = () => {
        if (step === 1) return !!selectedType && !!selectedSubtype;
        if (step === 2) return !!form.loanAmount && !!form.tenure;
        if (step === 3) return !!form.fullName && !!form.mobile && !!form.pan;
        if (step === 4) return !!form.empType && !!form.monthlyIncome;
        if (step === 5) return form.docsAcknowledged;
        if (step === 7) return form.agreed;
        return true;
    };

    const handleSubmit = () => setSubmitted(true);

    if (submitted) {
        return (
            <div
                className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4">
                <div
                    className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none">
                    <CheckCircle2 size={48} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Application Submitted!</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Your loan application is under review by our credit team.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 w-full max-w-md space-y-3">
                    {[
                        { label: 'Application Ref', value: appRef },
                        { label: 'Loan Type', value: loanInfo?.label ?? '' },
                        { label: 'Sub-Type', value: selectedSubtype },
                        { label: 'Loan Amount', value: `₹${parseInt(form.loanAmount || '0').toLocaleString('en-IN')}` },
                        { label: 'Applicant', value: form.fullName },
                        { label: 'TAT', value: loanInfo?.tat ?? '' },
                        { label: 'Status', value: 'Under Review' },
                    ].map(r => (
                        <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-slate-50 dark:border-neutral-800 last:border-0">
                            <span className="text-xs text-slate-400">{r.label}</span>
                            <span className="text-xs font-semibold text-slate-800 dark:text-white">{r.value}</span>
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-800 rounded-xl px-4 py-3">
                    <Info size={14} className="text-sky-500 flex-shrink-0" />
                    You will receive an SMS & email confirmation at <strong className="text-slate-700 dark:text-slate-300">{form.mobile}</strong>
                </div>
                <button onClick={onBack}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors shadow-sm">
                    <ArrowLeft size={14} /> Back to All Loans
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div className="flex items-center gap-3">
                <button onClick={onBack}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                    <ArrowLeft size={15} />
                </button>
                <div>
                    <p className="text-xs text-slate-400">Loans & Credit</p>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">New Loan Application</h1>
                </div>
                <div className="ml-auto text-xs font-mono bg-slate-100 dark:bg-neutral-800 text-slate-500 px-3 py-1.5 rounded-lg">
                    Ref: {appRef}
                </div>
            </div>

            {/* Step progress bar */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-1 overflow-x-auto pb-1">
                    {STEPS.map((s, i) => {
                        const done = step > s.id;
                        const active = step === s.id;
                        return (
                            <React.Fragment key={s.id}>
                                <div className={cn('flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer transition-all',
                                    active ? 'opacity-100' : done ? 'opacity-100' : 'opacity-40')}
                                    onClick={() => done && setStep(s.id)}>
                                    <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs transition-all',
                                        done ? 'bg-emerald-500 shadow-sm shadow-emerald-200' :
                                            active ? 'bg-indigo-600 shadow-md shadow-indigo-300' : 'bg-slate-200 dark:bg-neutral-700')}>
                                        {done ? <Check size={13} /> : <span className={active ? 'text-white' : 'text-slate-500 dark:text-slate-400'}>{s.icon}</span>}
                                    </div>
                                    <span className={cn('text-[9px] font-semibold whitespace-nowrap',
                                        active ? 'text-indigo-600 dark:text-indigo-400' : done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400')}>{s.label}</span>
                                </div>
                                {i < STEPS.length - 1 && (
                                    <div className={cn('h-0.5 flex-1 min-w-[16px] rounded-full transition-all', done ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 text-center">Step {step} of {STEPS.length} — {STEPS[step - 1].label}</p>
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
                <div key={step}
                    className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">

                    {/* ── STEP 1: Loan Type Selection ── */}
                    {step === 1 && (
                        <div>
                            <SectionHead title="Choose Loan Type" sub="Select the loan product that best matches your requirement" />
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                                {LOAN_TYPES.map(lt => (
                                    <motion.button key={lt.id}
                                        onClick={() => { setSelectedType(lt.id); setSelectedSubtype(''); }}
                                        className={cn('p-4 rounded-2xl border-2 text-left transition-all',
                                            selectedType === lt.id
                                                ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-700'
                                                : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 hover:border-slate-200')}>
                                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br text-white mb-3', lt.bg)}>
                                            {lt.icon}
                                        </div>
                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{lt.label}</p>
                                        <p className="text-[10px] text-slate-400 mt-1">Rate: {lt.rate}</p>
                                        <p className="text-[10px] text-slate-400">Max: ₹{lt.maxAmount}</p>
                                        <p className="text-[10px] text-indigo-500 mt-1 font-medium">TAT: {lt.tat}</p>
                                    </motion.button>
                                ))}
                            </div>

                            {/* Sub-type selection */}
                            {selectedType && loanInfo && (
                                <div>
                                    <p className={labelCls}>Select Sub-Type for {loanInfo.label}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {loanInfo.subtypes.map(st => (
                                            <button key={st} onClick={() => setSelectedSubtype(st)}
                                                className={cn('px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                                                    selectedSubtype === st
                                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                                        : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:border-indigo-300')}>
                                                {st}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── STEP 2: Eligibility / Loan Details ── */}
                    {step === 2 && (
                        <div className="space-y-6">
                            <SectionHead title="Loan Requirement & Eligibility Check"
                                sub="Enter your loan requirement. Soft credit check — this will NOT affect your CIBIL score." />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FF label="Loan Amount (₹)" note="Indicative — subject to eligibility">
                                    <input className={inputCls} type="number" placeholder="e.g. 500000"
                                        value={form.loanAmount} onChange={e => set('loanAmount', e.target.value)} />
                                </FF>
                                <FF label="Preferred Tenure (Months)">
                                    <select className={inputCls} value={form.tenure} onChange={e => set('tenure', e.target.value)}>
                                        {['12', '24', '36', '48', '60', '84', '120', '180', '240'].map(t => <option key={t} value={t}>{t} months ({Math.round(parseInt(t) / 12)} yr{parseInt(t) > 12 ? 's' : ''})</option>)}
                                    </select>
                                </FF>
                                <FF label="Purpose / Loan Use" note="Brief description">
                                    <input className={inputCls} placeholder="e.g. Home renovation, Vehicle purchase..."
                                        value={form.purpose} onChange={e => set('purpose', e.target.value)} />
                                </FF>
                                <FF label="Application Channel">
                                    <select className={inputCls} value={form.channelMode} onChange={e => set('channelMode', e.target.value)}>
                                        {['Branch', 'Online Portal', 'Mobile App', 'Phone Banking', 'DSA Agent'].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </FF>
                            </div>

                            {/* Eligibility info */}
                            <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-4 border border-slate-100 dark:border-neutral-800">
                                <p className="text-xs font-semibold text-slate-700 dark:text-white mb-3">General Eligibility Criteria</p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[
                                        { l: 'Age', v: '21 – 65 years' },
                                        { l: 'Min CIBIL', v: '700+' },
                                        { l: 'Employment', v: 'Salaried / SE / Business' },
                                        { l: 'Max FOIR', v: '50–60% of income' },
                                        { l: 'Rate', v: loanInfo?.rate ?? '—' },
                                        { l: 'Max Amount', v: `₹${loanInfo?.maxAmount ?? '—'}` },
                                    ].map(r => (
                                        <div key={r.l} className="p-2 rounded-lg bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{r.v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 3: Personal Information ── */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <SectionHead title="Personal Information" sub="Primary applicant's KYC details" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FF label="Full Name (as per PAN)">
                                    <input className={inputCls} placeholder="John Smith" value={form.fullName} onChange={e => set('fullName', e.target.value)} />
                                </FF>
                                <FF label="Date of Birth">
                                    <input type="date" className={inputCls} value={form.dob} onChange={e => set('dob', e.target.value)} />
                                </FF>
                                <FF label="Gender">
                                    <select className={inputCls} value={form.gender} onChange={e => set('gender', e.target.value)}>
                                        {['Male', 'Female', 'Non-binary', 'Prefer not to say'].map(g => <option key={g}>{g}</option>)}
                                    </select>
                                </FF>
                                <FF label="Marital Status">
                                    <select className={inputCls} value={form.marital} onChange={e => set('marital', e.target.value)}>
                                        {['Single', 'Married', 'Divorced', 'Widowed'].map(m => <option key={m}>{m}</option>)}
                                    </select>
                                </FF>
                                <FF label="Mobile Number">
                                    <input className={inputCls} placeholder="+91 9XXXXXXXXX" value={form.mobile} onChange={e => set('mobile', e.target.value)} />
                                </FF>
                                <FF label="Email Address">
                                    <input type="email" className={inputCls} placeholder="name@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
                                </FF>
                                <FF label="PAN Number" note="Required for CIBIL pull">
                                    <input className={inputCls} placeholder="ABCDE1234F" maxLength={10}
                                        value={form.pan} onChange={e => set('pan', e.target.value.toUpperCase())} />
                                </FF>
                                <FF label="Aadhaar Number (Last 4 digits)">
                                    <input className={inputCls} placeholder="XXXX XXXX XXXX" maxLength={12}
                                        value={form.aadhaar} onChange={e => set('aadhaar', e.target.value)} />
                                </FF>
                                <FF label="Residential Address" note="">
                                    <input className={inputCls} placeholder="Flat / Building / Street" value={form.address} onChange={e => set('address', e.target.value)} />
                                </FF>
                                <FF label="City / State / Pincode">
                                    <div className="flex gap-2">
                                        <input className={inputCls} placeholder="City" value={form.city} onChange={e => set('city', e.target.value)} />
                                        <input className={inputCls} placeholder="Pincode" maxLength={6} value={form.pincode} onChange={e => set('pincode', e.target.value)} />
                                    </div>
                                </FF>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 4: Employment / Income ── */}
                    {step === 4 && (
                        <div className="space-y-4">
                            <SectionHead title="Employment & Financial Details" sub="Used for income assessment and FOIR calculation" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FF label="Employment Type">
                                    <select className={inputCls} value={form.empType} onChange={e => set('empType', e.target.value)}>
                                        {['Salaried', 'Self-Employed (Professional)', 'Self-Employed (Business)', 'Farmer / Rural', 'Other'].map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </FF>
                                <FF label="Employer / Business Name">
                                    <input className={inputCls} placeholder="Company / Business name" value={form.employer} onChange={e => set('employer', e.target.value)} />
                                </FF>
                                <FF label="Designation / Role">
                                    <input className={inputCls} placeholder="e.g. Software Engineer, Director" value={form.designation} onChange={e => set('designation', e.target.value)} />
                                </FF>
                                <FF label="Work Experience (years)">
                                    <input className={inputCls} type="number" placeholder="e.g. 5" value={form.experience} onChange={e => set('experience', e.target.value)} />
                                </FF>
                                <FF label="Gross Monthly Income (₹)" note="Salary / assessed income before deductions">
                                    <input className={inputCls} type="number" placeholder="e.g. 80000" value={form.monthlyIncome} onChange={e => set('monthlyIncome', e.target.value)} />
                                </FF>
                                <FF label="Existing Monthly EMIs (₹)" note="Total of all current loan EMIs">
                                    <input className={inputCls} type="number" placeholder="e.g. 15000" value={form.existingEMI} onChange={e => set('existingEMI', e.target.value)} />
                                </FF>
                            </div>

                            {/* FOIR widget */}
                            {foir !== null && (
                                <div
                                    className={cn('p-4 rounded-xl border', foir > 55 ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800' : 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800')}>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-white">FOIR (Fixed Obligation to Income Ratio)</p>
                                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Current EMIs ÷ Gross Income × 100</p>
                                        </div>
                                        <span className={cn('text-2xl font-black', foir > 55 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400')}>{foir}%</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-white dark:bg-neutral-800 mt-3 overflow-hidden">
                                        <div className={cn('h-full rounded-full', foir > 55 ? 'bg-red-500' : foir > 40 ? 'bg-amber-500' : 'bg-emerald-500')} />
                                    </div>
                                    <p className={cn('text-[10px] mt-2 font-medium', foir > 55 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400')}>
                                        {foir > 55 ? '⚠ FOIR exceeds 55% — loan eligibility may be reduced' : '✓ FOIR is within acceptable limits (≤55%)'}
                                    </p>
                                </div>
                            )}

                            {/* Gold-specific */}
                            {selectedType === 'gold' && (
                                <div
                                    className="border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/10 rounded-xl p-4 space-y-3">
                                    <p className="text-xs font-bold text-amber-800 dark:text-amber-400 flex items-center gap-2"><Gem size={13} />Gold Collateral Details</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <FF label="Gold Weight (grams)">
                                            <input className={inputCls} type="number" placeholder="e.g. 50" value={form.goldWeight} onChange={e => set('goldWeight', e.target.value)} />
                                        </FF>
                                        <FF label="Gold Purity">
                                            <select className={inputCls} value={form.goldPurity} onChange={e => set('goldPurity', e.target.value)}>
                                                {['24K (99.9%)', '22K (91.6%)', '18K (75%)'].map(p => <option key={p}>{p}</option>)}
                                            </select>
                                        </FF>
                                        <FF label="Estimated Gold Value (₹)" note="Appraised at branch">
                                            <input className={inputCls} type="number" placeholder="e.g. 250000" value={form.goldValue} onChange={e => set('goldValue', e.target.value)} />
                                        </FF>
                                    </div>
                                    <div className="bg-white dark:bg-neutral-800 rounded-lg p-3 text-xs text-slate-600 dark:text-slate-400">
                                        <p className="font-semibold mb-1">LTV up to 75% of gold value</p>
                                        {form.goldValue && <p>Max eligible loan: <span className="font-bold text-amber-700 dark:text-amber-400">₹{Math.round(parseInt(form.goldValue) * 0.75).toLocaleString('en-IN')}</span></p>}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── STEP 5: Documents ── */}
                    {step === 5 && (
                        <div className="space-y-5">
                            <SectionHead title="Document Checklist" sub="Ensure all required documents are ready for submission" />
                            {docs.map(cat => (
                                <div key={cat.cat} className="space-y-2">
                                    <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{cat.cat}</p>
                                    <div className="space-y-1.5">
                                        {cat.items.map(doc => (
                                            <div key={doc} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                                <div className="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                                                    <FileText size={13} className="text-indigo-500" />
                                                </div>
                                                <span className="text-xs text-slate-700 dark:text-slate-300 flex-1">{doc}</span>
                                                <div className="flex items-center gap-2">
                                                    <button className="text-[10px] text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 px-2 py-1 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 flex items-center gap-1 transition-colors">
                                                        <Upload size={10} /> Upload
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div className="flex items-start gap-3 mt-4 p-4 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-200 dark:border-indigo-800 rounded-xl">
                                <button onClick={() => set('docsAcknowledged', !form.docsAcknowledged)}
                                    className="mt-0.5 flex-shrink-0">
                                    {form.docsAcknowledged
                                        ? <CheckSquare size={16} className="text-indigo-600 dark:text-indigo-400" />
                                        : <Square size={16} className="text-slate-400" />}
                                </button>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                    I confirm that I have read the document checklist and will submit all required documents (physical or digital) as part of this loan application.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 6: Verification ── */}
                    {step === 6 && (
                        <div className="space-y-5">
                            <SectionHead title="Credit & Collateral Verification" sub="This is a soft pull — does not affect CIBIL score" />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FF label="CIBIL Score (Self-Declared)" note="Actual score will be fetched from bureau">
                                    <input className={inputCls} type="number" placeholder="e.g. 750" min="300" max="900"
                                        value={form.cibil} onChange={e => set('cibil', e.target.value)} />
                                </FF>
                                <div className="flex flex-col justify-end">
                                    {form.cibil && (() => {
                                        const score = parseInt(form.cibil);
                                        const band = score >= 750 ? { label: 'Excellent', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' } :
                                            score >= 700 ? { label: 'Good', color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' } :
                                                score >= 650 ? { label: 'Fair', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' } :
                                                    { label: 'Poor — Secured loans only', color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' };
                                        return (
                                            <div className={cn('p-3 rounded-xl border', band.bg, 'border-transparent')}>
                                                <p className="text-[10px] text-slate-400">Credit Band</p>
                                                <p className={cn('text-sm font-bold', band.color)}>{band.label}</p>
                                            </div>
                                        );
                                    })()}
                                </div>
                            </div>

                            {/* Co-applicant */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <button onClick={() => set('coApplicant', !form.coApplicant)}>
                                        {form.coApplicant ? <CheckSquare size={15} className="text-indigo-600" /> : <Square size={15} className="text-slate-400" />}
                                    </button>
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Add Co-Applicant / Guarantor</p>
                                </div>
                                {form.coApplicant && (
                                    <div
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-4 border-l-2 border-indigo-200 dark:border-indigo-800">
                                        <FF label="Co-Applicant Name">
                                            <input className={inputCls} placeholder="Full name" value={form.coName} onChange={e => set('coName', e.target.value)} />
                                        </FF>
                                        <FF label="Co-Applicant Monthly Income (₹)">
                                            <input className={inputCls} type="number" placeholder="e.g. 60000" value={form.coIncome} onChange={e => set('coIncome', e.target.value)} />
                                        </FF>
                                    </div>
                                )}
                            </div>

                            {/* Verification steps info */}
                            <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-4 border border-slate-100 dark:border-neutral-800">
                                <p className="text-xs font-bold text-slate-700 dark:text-white mb-3">Verification Process</p>
                                <div className="space-y-2">
                                    {[
                                        { step: '4A', label: 'Document Verification (OCR + Aadhaar XML)', time: 'Auto / Same day' },
                                        { step: '4B', label: 'Field Investigation (FI Report)', time: '1–3 days' },
                                        { step: '4C', label: 'Credit Bureau Hard Pull (CIBIL / Experian)', time: 'Real-time' },
                                        { step: '4D', label: 'Telephonic / Video Verification', time: '1–2 days' },
                                        { step: '4E', label: 'Collateral / Property Valuation (if applicable)', time: '2–5 days' },
                                    ].map(v => (
                                        <div key={v.step} className="flex items-center gap-3 py-2 border-b border-slate-100 dark:border-neutral-800 last:border-0">
                                            <span className="w-8 h-6 rounded-md bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0">{v.step}</span>
                                            <span className="text-xs text-slate-600 dark:text-slate-400 flex-1">{v.label}</span>
                                            <span className="text-[10px] text-slate-400">{v.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 7: Review ── */}
                    {step === 7 && (
                        <div className="space-y-5">
                            <SectionHead title="Review Application" sub="Please verify all details before final submission" />

                            {[
                                {
                                    title: 'Loan Details', rows: [
                                        { l: 'Loan Type', v: loanInfo?.label ?? '—' },
                                        { l: 'Sub-Type', v: selectedSubtype },
                                        { l: 'Loan Amount', v: `₹${parseInt(form.loanAmount || '0').toLocaleString('en-IN')}` },
                                        { l: 'Tenure', v: `${form.tenure} months` },
                                        { l: 'Purpose', v: form.purpose || '—' },
                                        { l: 'Channel', v: form.channelMode },
                                    ]
                                },
                                {
                                    title: 'Personal Details', rows: [
                                        { l: 'Name', v: form.fullName },
                                        { l: 'Mobile', v: form.mobile },
                                        { l: 'Email', v: form.email || '—' },
                                        { l: 'PAN', v: form.pan },
                                        { l: 'DOB', v: form.dob || '—' },
                                        { l: 'City', v: form.city || '—' },
                                    ]
                                },
                                {
                                    title: 'Financial Details', rows: [
                                        { l: 'Employment', v: form.empType },
                                        { l: 'Employer', v: form.employer || '—' },
                                        { l: 'Monthly Income', v: form.monthlyIncome ? `₹${parseInt(form.monthlyIncome).toLocaleString('en-IN')}` : '—' },
                                        { l: 'Existing EMIs', v: form.existingEMI ? `₹${parseInt(form.existingEMI).toLocaleString('en-IN')}` : '—' },
                                        { l: 'CIBIL Score', v: form.cibil || '—' },
                                        { l: 'Co-Applicant', v: form.coApplicant ? form.coName || 'Yes' : 'No' },
                                    ]
                                },
                            ].map(sec => (
                                <div key={sec.title} className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="px-4 py-2.5 bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-800">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{sec.title}</p>
                                    </div>
                                    <div className="divide-y divide-slate-50 dark:divide-neutral-800/50 px-4">
                                        {sec.rows.map(r => (
                                            <div key={r.l} className="flex justify-between items-center py-2.5">
                                                <span className="text-xs text-slate-400">{r.l}</span>
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 text-right">{r.v}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {/* Consent */}
                            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl">
                                <button onClick={() => set('agreed', !form.agreed)} className="mt-0.5 flex-shrink-0">
                                    {form.agreed ? <CheckSquare size={16} className="text-indigo-600 dark:text-indigo-400" /> : <Square size={16} className="text-slate-400" />}
                                </button>
                                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                    I hereby declare that the information provided is true and correct. I authorise FinanceCore Bank to verify my credit history, employment, and other details. I have read and agree to the loan terms, privacy policy, and consent to CIBIL enquiry.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 8: Processing ── */}
                    {step === 8 && (
                        <div className="space-y-6">
                            <SectionHead title="Final Submission" sub="Your application will be submitted for processing" />

                            {/* Status workflow */}
                            <div className="relative">
                                {[
                                    { label: 'Application Submitted', desc: 'Reference ID generated, CRM record created', status: 'done' },
                                    { label: 'Documents Collected', desc: 'All required documents received and logged', status: 'done' },
                                    { label: 'Verification In Progress', desc: 'FI, CIBIL, OCR checks underway', status: 'active' },
                                    { label: 'Credit Assessment / Underwriting', desc: 'Credit team review and decision', status: 'pending' },
                                    { label: 'Approval & Sanction Letter', desc: 'Sanction letter issued to applicant', status: 'pending' },
                                    { label: 'Agreement & Disbursement', desc: 'Loan agreement executed, amount disbursed', status: 'pending' },
                                ].map((s, i) => (
                                    <div key={i} className="flex gap-4 mb-4 last:mb-0">
                                        <div className="flex flex-col items-center">
                                            <div className={cn('w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0',
                                                s.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white' :
                                                    s.status === 'active' ? 'bg-indigo-600 border-indigo-600 text-white animate-pulse' :
                                                        'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700')}>
                                                {s.status === 'done' ? <Check size={13} /> :
                                                    s.status === 'active' ? <Clock size={11} className="text-white" /> :
                                                        <span className="text-[10px] text-slate-400 font-bold">{i + 1}</span>}
                                            </div>
                                            {i < 5 && <div className={cn('w-0.5 h-8 mt-1', s.status === 'done' ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />}
                                        </div>
                                        <div className="pb-4">
                                            <p className={cn('text-xs font-semibold', s.status === 'pending' ? 'text-slate-400' : 'text-slate-800 dark:text-white')}>{s.label}</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-800 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-3">
                                <Info size={14} className="text-sky-500 flex-shrink-0 mt-0.5" />
                                <span>Estimated turnaround time: <strong className="text-slate-800 dark:text-white">{loanInfo?.tat ?? '—'}</strong>. You will receive status updates via SMS and email.</span>
                            </div>
                        </div>
                    )}
                </div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between">
                <button onClick={() => step > 1 ? setStep(s => s - 1) : onBack()}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                    <ArrowLeft size={14} /> {step === 1 ? 'Cancel' : 'Back'}
                </button>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{step} / {STEPS.length}</span>
                    {step < STEPS.length ? (
                        <button disabled={!canNext()} onClick={() => setStep(s => s + 1)}
                            className={cn('flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm',
                                canNext() ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400 cursor-not-allowed')}>
                            Next <ArrowRight size={14} />
                        </button>
                    ) : (
                        <button onClick={handleSubmit}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors shadow-sm">
                            <CheckCircle2 size={14} /> Submit Application
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
