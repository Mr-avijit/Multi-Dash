import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ArrowRight, Check, CheckCircle2, AlertCircle, Upload,
    Landmark, Wallet, Building2, Lock, Briefcase, GraduationCap, Users,
    Globe, UserCheck, ChevronRight, Shield, AlertTriangle, Eye, EyeOff,
    User, FileText, Phone, Home, Settings, ClipboardCheck, Folder,
    Info, Star, CreditCard, Banknote, RefreshCw, X, PiggyBank
} from 'lucide-react';

interface Props { onBack: () => void; }

// ─── Types ──────────────────────────────────────────────────────────────────
type AccType = 'SAVINGS' | 'CURRENT' | 'FIXED_DEPOSIT' | 'SALARY' | 'STUDENT' | 'SENIOR_CITIZEN' | 'NRI' | 'JOINT';
interface Addr { line1: string; line2: string; city: string; state: string; postal: string; country: string; }
const emptyAddr = (): Addr => ({ line1: '', line2: '', city: '', state: '', postal: '', country: 'India' });

interface FormData {
    // Step 0 – account type
    accountType: AccType | '';
    accountForSelf: string; isJoint: boolean; purposes: string[];
    // Step 1 – personal
    fullName: string; dob: string; gender: string; maritalStatus: string;
    nationality: string; countryOfBirth: string; fatherName: string; motherMaidenName: string;
    // Step 2 – KYC
    primaryIdType: string; idNumber: string; idIssueDate: string; idExpiry: string; issuingAuthority: string;
    secondaryIdType: string;
    // Step 3 – contact
    permAddr: Addr; sameAddr: boolean; corrAddr: Addr;
    mobile: string; email: string; altPhone: string; commChannels: string[];
    // Step 4 – employment
    employmentStatus: string; annualIncome: string; incomeSource: string; employerName: string; employerAddr: string;
    // Step 5 – preferences
    minBalance: string; services: string[]; statementPref: string; statementFreq: string;
    // Step 6 – nominee
    nomineeName: string; nomineeRelation: string; nomineeDob: string; nomineePhone: string; nomineeAddr: string;
    nomineeIsMinor: boolean; guardianName: string; guardianId: string;
    // Step 7 – compliance
    isPEP: boolean; familyPEP: boolean; isUSPerson: boolean; tinNumber: string;
    taxCountries: string; financialCrime: boolean; agreedDeclaration: boolean; otpCode: string;
    // Step 8 – deposit
    depositAmount: string; depositMode: string; fundsSource: string;
    // CURRENT specific
    businessName: string; businessType: string; businessReg: string; businessDate: string;
    businessNature: string; annualTurnover: string; gstNumber: string; bizAddr: Addr;
    monthlyCredits: string; monthlyDebits: string; txnVolume: string; maxTxn: string;
    intlPayments: boolean; intlCountries: string;
    wantsOD: boolean; odLimit: string; odPurpose: string; odCollateral: string;
    // FD specific
    hasExistingAcc: boolean; linkedAccNo: string;
    fdPrincipal: string; fdTenure: string; fdInterestPayout: string; fdAtMaturity: string;
    isSeniorCitizenFD: boolean; wantsLoanAgainstFD: boolean;
    form15: string; fdPAN: string;
    // SALARY specific
    salaryEmployer: string; corporateCode: string; employeeId: string; department: string;
    designation: string; dateOfJoining: string; monthlySalary: string;
    hrName: string; hrEmail: string; hrPhone: string; salaryBenefits: string[];
    // STUDENT specific
    isMinor: boolean;
    institutionName: string; course: string; yearOfStudy: string; studentIdNum: string;
    instAddr: Addr;
    guardianFullName: string; guardianRelation: string; guardianDob: string;
    guardianIdType: string; guardianIdNum: string; guardianMobile: string; guardianEmail: string;
    studentBenefits: string[]; isIntlStudent: boolean;
    studentOriginCountry: string; studentVisaNum: string; studentVisaExpiry: string;
    // SENIOR CITIZEN specific
    ageProof: string; isPensioner: boolean; pensionType: string; pensionAccNo: string;
    accessibilityNeeds: string[]; seniorBenefits: string[];
    wantsAuthRep: boolean; authRepName: string; authRepRelation: string;
    authRepIdType: string; authRepIdNum: string; authRepScope: string;
    // NRI specific
    nriAccType: string; countryOfResidence: string; residentSince: string;
    visaType: string; visaNumber: string; visaExpiry: string;
    passportNum: string; passportCountry: string; passportExpiry: string;
    overseasAddr: Addr; overseasPhone: string; overseasEmail: string; indianAddr: Addr;
    remittanceCountry: string; annualRemittance: string; remittancePurpose: string; remittanceChannel: string;
    indianPAN: string; taxResidentIndia: boolean; taxResidentAbroad: boolean;
    taxCountryAbroad: string; tinAbroad: string; wantsDTAA: boolean;
    wantsPOA: boolean; poaHolderName: string;
    // JOINT specific
    jointBaseType: string; modeOfOperation: string; jointHolderCount: number;
    jointHolders: Array<{ name: string; dob: string; relation: string; nationality: string; idType: string; idNumber: string; idExpiry: string; mobile: string; email: string; pan: string; isPEP: boolean; isUS: boolean; }>;
    allHoldersAgree: boolean;
}

const defaultForm = (): FormData => ({
    accountType: '', accountForSelf: 'Yes', isJoint: false, purposes: [],
    fullName: '', dob: '', gender: '', maritalStatus: '', nationality: 'Indian', countryOfBirth: 'India', fatherName: '', motherMaidenName: '',
    primaryIdType: '', idNumber: '', idIssueDate: '', idExpiry: '', issuingAuthority: '', secondaryIdType: '',
    permAddr: emptyAddr(), sameAddr: true, corrAddr: emptyAddr(),
    mobile: '', email: '', altPhone: '', commChannels: [],
    employmentStatus: '', annualIncome: '', incomeSource: '', employerName: '', employerAddr: '',
    minBalance: '', services: [], statementPref: '', statementFreq: '',
    nomineeName: '', nomineeRelation: '', nomineeDob: '', nomineePhone: '', nomineeAddr: '',
    nomineeIsMinor: false, guardianName: '', guardianId: '',
    isPEP: false, familyPEP: false, isUSPerson: false, tinNumber: '', taxCountries: '', financialCrime: false, agreedDeclaration: false, otpCode: '',
    depositAmount: '', depositMode: '', fundsSource: '',
    businessName: '', businessType: '', businessReg: '', businessDate: '', businessNature: '', annualTurnover: '', gstNumber: '', bizAddr: emptyAddr(),
    monthlyCredits: '', monthlyDebits: '', txnVolume: '', maxTxn: '', intlPayments: false, intlCountries: '',
    wantsOD: false, odLimit: '', odPurpose: '', odCollateral: '',
    hasExistingAcc: true, linkedAccNo: '',
    fdPrincipal: '', fdTenure: '', fdInterestPayout: '', fdAtMaturity: '',
    isSeniorCitizenFD: false, wantsLoanAgainstFD: false, form15: '', fdPAN: '',
    salaryEmployer: '', corporateCode: '', employeeId: '', department: '', designation: '', dateOfJoining: '', monthlySalary: '',
    hrName: '', hrEmail: '', hrPhone: '', salaryBenefits: [],
    isMinor: false,
    institutionName: '', course: '', yearOfStudy: '', studentIdNum: '', instAddr: emptyAddr(),
    guardianFullName: '', guardianRelation: '', guardianDob: '', guardianIdType: '', guardianIdNum: '', guardianMobile: '', guardianEmail: '',
    studentBenefits: [], isIntlStudent: false, studentOriginCountry: '', studentVisaNum: '', studentVisaExpiry: '',
    ageProof: '', isPensioner: false, pensionType: '', pensionAccNo: '', accessibilityNeeds: [], seniorBenefits: [],
    wantsAuthRep: false, authRepName: '', authRepRelation: '', authRepIdType: '', authRepIdNum: '', authRepScope: '',
    nriAccType: '', countryOfResidence: '', residentSince: '', visaType: '', visaNumber: '', visaExpiry: '',
    passportNum: '', passportCountry: '', passportExpiry: '',
    overseasAddr: emptyAddr(), overseasPhone: '', overseasEmail: '', indianAddr: emptyAddr(),
    remittanceCountry: '', annualRemittance: '', remittancePurpose: '', remittanceChannel: '',
    indianPAN: '', taxResidentIndia: false, taxResidentAbroad: false, taxCountryAbroad: '', tinAbroad: '', wantsDTAA: false,
    wantsPOA: false, poaHolderName: '',
    jointBaseType: '', modeOfOperation: '', jointHolderCount: 1,
    jointHolders: [{ name: '', dob: '', relation: '', nationality: 'Indian', idType: '', idNumber: '', idExpiry: '', mobile: '', email: '', pan: '', isPEP: false, isUS: false }],
    allHoldersAgree: false,
});

// ─── Account Type Config ────────────────────────────────────────────────────
const ACC_TYPES: { id: AccType; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
    { id: 'SAVINGS', label: 'Savings Account', desc: 'Personal savings & interest earning', icon: <PiggyBank size={22} />, color: 'bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800' },
    { id: 'CURRENT', label: 'Current / Checking', desc: 'Business transactions, overdraft', icon: <Building2 size={22} />, color: 'bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-800' },
    { id: 'FIXED_DEPOSIT', label: 'Fixed Deposit', desc: 'Lump-sum, fixed tenure, high interest', icon: <Lock size={22} />, color: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800' },
    { id: 'SALARY', label: 'Salary Account', desc: 'Zero-balance for salaried employees', icon: <Briefcase size={22} />, color: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' },
    { id: 'STUDENT', label: 'Student Account', desc: 'Low balance, educational benefits', icon: <GraduationCap size={22} />, color: 'bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:border-violet-800' },
    { id: 'SENIOR_CITIZEN', label: 'Senior Citizen', desc: 'Exclusive benefits for 60+ customers', icon: <Star size={22} />, color: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800' },
    { id: 'NRI', label: 'NRI Account', desc: 'NRE / NRO / FCNR  FEMA compliant', icon: <Globe size={22} />, color: 'bg-teal-50 text-teal-600 border-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:border-teal-800' },
    { id: 'JOINT', label: 'Joint Account', desc: 'Two or more account holders', icon: <Users size={22} />, color: 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800' },
];

// ─── Step Definitions per Account Type ─────────────────────────────────────
interface StepDef { id: string; title: string; icon: React.ReactNode; }

const BASE_STEPS: StepDef[] = [
    { id: 'type', title: 'Account Type', icon: <Wallet size={14} /> },
    { id: 'personal', title: 'Personal Info', icon: <User size={14} /> },
    { id: 'kyc', title: 'Identity (KYC)', icon: <Shield size={14} /> },
    { id: 'contact', title: 'Contact & Address', icon: <Phone size={14} /> },
];
const END_STEPS: StepDef[] = [
    { id: 'compliance', title: 'Compliance & AML', icon: <AlertTriangle size={14} /> },
    { id: 'deposit', title: 'Initial Deposit', icon: <Banknote size={14} /> },
    { id: 'review', title: 'Review & Submit', icon: <ClipboardCheck size={14} /> },
];

const TYPE_STEPS: Record<string, StepDef[]> = {
    SAVINGS: [{ id: 'employment', title: 'Employment & Income', icon: <Briefcase size={14} /> }, { id: 'preferences', title: 'Account Preferences', icon: <Settings size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    CURRENT: [{ id: 'business', title: 'Business Info', icon: <Building2 size={14} /> }, { id: 'transactions', title: 'Transaction Volume', icon: <Banknote size={14} /> }, { id: 'overdraft', title: 'Overdraft Facility', icon: <CreditCard size={14} /> }, { id: 'employment', title: 'Employment & Income', icon: <Briefcase size={14} /> }, { id: 'preferences', title: 'Account Preferences', icon: <Settings size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    FIXED_DEPOSIT: [{ id: 'fd_linked', title: 'Linked Account', icon: <Landmark size={14} /> }, { id: 'fd_details', title: 'FD Details', icon: <Lock size={14} /> }, { id: 'fd_senior', title: 'Senior Citizen', icon: <Star size={14} /> }, { id: 'fd_loan', title: 'Loan Against FD', icon: <CreditCard size={14} /> }, { id: 'fd_tds', title: 'TDS Declaration', icon: <FileText size={14} /> }],
    SALARY: [{ id: 'employer', title: 'Employer Info', icon: <Building2 size={14} /> }, { id: 'salary_benefits', title: 'Salary Benefits', icon: <Star size={14} /> }, { id: 'employment_proof', title: 'Employment Proof', icon: <Folder size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    STUDENT: [{ id: 'student_verify', title: 'Student Details', icon: <GraduationCap size={14} /> }, { id: 'guardian', title: 'Guardian Details', icon: <Users size={14} /> }, { id: 'student_benefits', title: 'Student Benefits', icon: <Star size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    SENIOR_CITIZEN: [{ id: 'age_verify', title: 'Age Verification', icon: <Star size={14} /> }, { id: 'accessibility', title: 'Accessibility Needs', icon: <Home size={14} /> }, { id: 'senior_benefits', title: 'Senior Benefits', icon: <CheckCircle2 size={14} /> }, { id: 'auth_rep', title: 'Authorised Rep.', icon: <Users size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    NRI: [{ id: 'nri_type', title: 'NRI Account Type', icon: <Globe size={14} /> }, { id: 'nri_residential', title: 'Residential Status', icon: <FileText size={14} /> }, { id: 'nri_overseas', title: 'Overseas Address', icon: <Globe size={14} /> }, { id: 'nri_indian', title: 'Indian Address', icon: <Home size={14} /> }, { id: 'nri_remittance', title: 'Remittance Info', icon: <Banknote size={14} /> }, { id: 'nri_fema', title: 'FEMA & Tax', icon: <Shield size={14} /> }, { id: 'nominee', title: 'Nominee Details', icon: <Users size={14} /> }],
    JOINT: [{ id: 'joint_base', title: 'Base Account Type', icon: <Landmark size={14} /> }, { id: 'joint_mode', title: 'Mode of Operation', icon: <Settings size={14} /> }, { id: 'joint_holders', title: 'Joint Holders (KYC)', icon: <Users size={14} /> }, { id: 'employment', title: 'Employment & Income', icon: <Briefcase size={14} /> }, { id: 'preferences', title: 'Account Preferences', icon: <Settings size={14} /> }, { id: 'joint_nominee', title: 'Nominee / Dispute', icon: <ClipboardCheck size={14} /> }],
};

// ─── Helper UI components ───────────────────────────────────────────────────
function Label({ text, required }: { text: string; required?: boolean }) {
    return <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">{text}{required && <span className="text-red-500 ml-0.5">*</span>}</label>;
}
function TInput({ label, required, placeholder, value, onChange, type = 'text', half }: { label: string; required?: boolean; placeholder?: string; value: string; onChange: (v: string) => void; type?: string; half?: boolean }) {
    return (
        <div className={half ? 'col-span-1' : ''}>
            <Label text={label} required={required} />
            <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder ?? ''} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 focus:border-indigo-400 transition-all" />
        </div>
    );
}
function TSelect({ label, required, value, onChange, options }: { label: string; required?: boolean; value: string; onChange: (v: string) => void; options: string[] | { v: string; l: string }[] }) {
    return (
        <div>
            <Label text={label} required={required} />
            <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 focus:border-indigo-400 transition-all">
                <option value=''> Select </option>
                {options.map(o => typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
        </div>
    );
}
function RadioGroup({ label, required, value, onChange, options }: { label: string; required?: boolean; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
    return (
        <div>
            <Label text={label} required={required} />
            <div className="flex flex-wrap gap-2 mt-1">
                {options.map(o => (
                    <button key={o.v} type="button" onClick={() => onChange(o.v)} className={cn('px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all', value === o.v ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-neutral-700 hover:border-indigo-300')}>
                        {o.l}
                    </button>
                ))}
            </div>
        </div>
    );
}
function CheckboxList({ label, value, onChange, options }: { label?: string; value: string[]; onChange: (v: string[]) => void; options: { v: string; l: string }[] }) {
    const toggle = (v: string) => value.includes(v) ? onChange(value.filter(x => x !== v)) : onChange([...value, v]);
    return (
        <div>
            {label && <Label text={label} />}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
                {options.map(o => (
                    <button key={o.v} type="button" onClick={() => toggle(o.v)} className={cn('flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border text-left transition-all', value.includes(o.v) ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:border-slate-300')}>
                        <div className={cn('w-4 h-4 rounded flex-shrink-0 flex items-center justify-center border', value.includes(o.v) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-neutral-600')}>
                            {value.includes(o.v) && <Check size={10} className="text-white" />}
                        </div>
                        {o.l}
                    </button>
                ))}
            </div>
        </div>
    );
}
function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
    return (
        <button type="button" onClick={() => onChange(!value)} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 transition-all hover:border-indigo-300 w-full text-left">
            <div className={cn('w-10 h-6 rounded-full transition-all flex items-center px-0.5 flex-shrink-0', value ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-neutral-700')}>
                <div className={cn('w-5 h-5 rounded-full bg-white shadow-sm transition-all', value ? 'translate-x-4' : 'translate-x-0')} />
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</span>
        </button>
    );
}
function AddrBlock({ label, value, onChange }: { label: string; value: Addr; onChange: (v: Addr) => void }) {
    const set = (k: keyof Addr) => (v: string) => onChange({ ...value, [k]: v });
    return (
        <div className="space-y-3">
            <Label text={label} required />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TInput label="House / Flat / Street" value={value.line1} onChange={set('line1')} required />
                <TInput label="Area / Locality" value={value.line2} onChange={set('line2')} />
                <TInput label="City" value={value.city} onChange={set('city')} required />
                <TInput label="State / Province" value={value.state} onChange={set('state')} required />
                <TInput label="Postal / ZIP Code" value={value.postal} onChange={set('postal')} required />
                <TInput label="Country" value={value.country} onChange={set('country')} required />
            </div>
        </div>
    );
}
function FileUploadBox({ label }: { label: string }) {
    return (
        <div className="border-2 border-dashed border-slate-200 dark:border-neutral-700 rounded-xl p-5 flex flex-col items-center justify-center gap-2 hover:border-indigo-400 transition-colors cursor-pointer bg-slate-50/50 dark:bg-neutral-800/30">
            <Upload size={20} className="text-slate-400" />
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</p>
            <p className="text-[10px] text-slate-400">PDF, JPG, PNG, TIFF · max 5 MB</p>
        </div>
    );
}
function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) {
    return (
        <div className="flex items-start gap-3 pb-5 border-b border-slate-100 dark:border-neutral-800 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">{icon}</div>
            <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">{title}</h2>
                {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
        </div>
    );
}
function InfoNote({ text }: { text: string }) {
    return (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-800 text-xs text-sky-700 dark:text-sky-400">
            <Info size={13} className="flex-shrink-0 mt-0.5" /><span>{text}</span>
        </div>
    );
}
function WarnNote({ text }: { text: string }) {
    return (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-400">
            <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" /><span>{text}</span>
        </div>
    );
}

// ─── Step Content Components ────────────────────────────────────────────────
function StepAccountType({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const PURPOSES = ['Personal Savings', 'Salary Credit', 'Daily Transactions', 'Emergency Fund', 'Business Operations', 'Other'].map(v => ({ v, l: v }));
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Wallet size={18} />} title="Select Account Type" subtitle="Choose the banking product that best fits your needs." />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {ACC_TYPES.map(t => (
                    <button key={t.id} type="button" onClick={() => set('accountType', t.id)}
                        className={cn('p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md group', f.accountType === t.id ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-900/20 shadow-md' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-slate-300')}>
                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3 border', t.color)}>{t.icon}</div>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{t.label}</p>
                        <p className="text-[10px] text-slate-400 mt-1 leading-tight">{t.desc}</p>
                        {f.accountType === t.id && <div className="mt-2 flex items-center gap-1 text-indigo-600 dark:text-indigo-400"><CheckCircle2 size={12} /><span className="text-[10px] font-semibold">Selected</span></div>}
                    </button>
                ))}
            </div>
            {f.accountType && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <RadioGroup label="Opening account for yourself?" required value={f.accountForSelf} onChange={v => set('accountForSelf', v)} options={[{ v: 'Yes', l: 'Yes  Self' }, { v: 'No', l: 'No  On Behalf' }]} />
                    <RadioGroup label="Account holders?" required value={f.isJoint ? 'Joint' : 'Individual'} onChange={v => set('isJoint', v === 'Joint')} options={[{ v: 'Individual', l: 'Individual' }, { v: 'Joint', l: 'Joint' }]} />
                </div>
            )}
            {f.accountType && <CheckboxList label="Primary Purpose for Opening Account" value={f.purposes} onChange={v => set('purposes', v)} options={PURPOSES} />}
        </div>
    );
}

function StepPersonalInfo({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<User size={18} />} title="Personal Information" subtitle="All fields marked * are mandatory. Name must match government-issued ID exactly." />
            <InfoNote text="Age must be 18 years or above. Customers below 18 must apply under Student / Minor account flow." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Full Legal Name (as per ID)" required value={f.fullName} onChange={v => set('fullName', v)} placeholder="Exactly as on government ID" />
                <TInput label="Date of Birth" required type="date" value={f.dob} onChange={v => set('dob', v)} />
                <TSelect label="Gender" required value={f.gender} onChange={v => set('gender', v)} options={['Male', 'Female', 'Other', 'Prefer not to say']} />
                <TSelect label="Marital Status" required value={f.maritalStatus} onChange={v => set('maritalStatus', v)} options={['Single', 'Married', 'Divorced', 'Widowed', 'Separated']} />
                <TInput label="Nationality" required value={f.nationality} onChange={v => set('nationality', v)} placeholder="e.g. Indian" />
                <TInput label="Country of Birth" required value={f.countryOfBirth} onChange={v => set('countryOfBirth', v)} placeholder="e.g. India" />
                <TInput label="Father's / Spouse's Name" value={f.fatherName} onChange={v => set('fatherName', v)} />
                <TInput label="Mother's Maiden Name" value={f.motherMaidenName} onChange={v => set('motherMaidenName', v)} />
            </div>
        </div>
    );
}

function StepKYC({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const idTypes = ['National ID / Aadhaar', 'Passport', 'Driver\'s License', 'Voter ID', 'OCI Card', 'PIO Card'];
    const addrProof = ['Utility Bill (max 3 months)', 'Bank Statement', 'Rental Agreement', 'Employer Letter', 'Municipal Tax Receipt'];
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Shield size={18} />} title="Identity Verification (KYC)" subtitle="Primary ID must be valid and not expired. Address proof must be within the last 3 months." />
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30 space-y-4">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Primary Identity Document</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TSelect label="Primary ID Type" required value={f.primaryIdType} onChange={v => set('primaryIdType', v)} options={idTypes} />
                    <TInput label="ID / Document Number" required value={f.idNumber} onChange={v => set('idNumber', v)} placeholder="e.g. 1234 5678 9012" />
                    <TInput label="Issue Date" required type="date" value={f.idIssueDate} onChange={v => set('idIssueDate', v)} />
                    <TInput label="Expiry Date" required type="date" value={f.idExpiry} onChange={v => set('idExpiry', v)} />
                    <div className="sm:col-span-2"><TInput label="Issuing Authority" required value={f.issuingAuthority} onChange={v => set('issuingAuthority', v)} placeholder="e.g. Government of India / UIDAI" /></div>
                </div>
                <FileUploadBox label="Upload Primary ID (Front & Back)" />
            </div>
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30 space-y-4">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Secondary ID / Proof of Address</p>
                <TSelect label="Address Proof Type" required value={f.secondaryIdType} onChange={v => set('secondaryIdType', v)} options={addrProof} />
                <FileUploadBox label="Upload Address Proof Document" />
                <WarnNote text="Document must be dated within the last 3 months. Name on all documents must match the application name exactly." />
            </div>
            <div>
                <Label text="Recent Passport-Size Photograph" required />
                <FileUploadBox label="Upload Clear Photograph (JPG / PNG)" />
            </div>
        </div>
    );
}

function StepContact({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const commOpts = ['SMS', 'Email', 'WhatsApp', 'Post'].map(v => ({ v, l: v }));
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Phone size={18} />} title="Contact & Address Details" subtitle="Provide your permanent residential address and preferred contact information." />
            <AddrBlock label="Permanent Address" value={f.permAddr} onChange={v => set('permAddr', v)} />
            <Toggle label="Correspondence address is same as permanent address" value={f.sameAddr} onChange={v => set('sameAddr', v)} />
            {!f.sameAddr && <AddrBlock label="Correspondence Address" value={f.corrAddr} onChange={v => set('corrAddr', v)} />}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Mobile Number" required value={f.mobile} onChange={v => set('mobile', v)} placeholder="+91 98765 43210" />
                <TInput label="Email Address" required type="email" value={f.email} onChange={v => set('email', v)} placeholder="name@example.com" />
                <TInput label="Alternate Phone Number" value={f.altPhone} onChange={v => set('altPhone', v)} placeholder="Optional" />
            </div>
            <CheckboxList label="Preferred Communication Channel" value={f.commChannels} onChange={v => set('commChannels', v)} options={commOpts} />
        </div>
    );
}

function StepEmployment({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const empStatus = ['Salaried', 'Self-Employed', 'Business Owner', 'Retired', 'Homemaker', 'Student', 'Unemployed'];
    const incomeRanges = ['Below ₹2,00,000', '₹2,00,001–₹5,00,000', '₹5,00,001–₹10,00,000', '₹10,00,001–₹25,00,000', 'Above ₹25,00,000'];
    const sources = ['Salary', 'Business Income', 'Investments / Trading', 'Pension', 'Rental Income', 'Other'];
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Briefcase size={18} />} title="Employment & Income Details" subtitle="Provide your current occupation and income details for risk assessment." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TSelect label="Employment Status" required value={f.employmentStatus} onChange={v => set('employmentStatus', v)} options={empStatus} />
                <TSelect label="Annual Income Range" required value={f.annualIncome} onChange={v => set('annualIncome', v)} options={incomeRanges} />
                <TSelect label="Primary Source of Income" required value={f.incomeSource} onChange={v => set('incomeSource', v)} options={sources} />
                <TInput label="Employer / Business Name" value={f.employerName} onChange={v => set('employerName', v)} placeholder="If applicable" />
                <div className="sm:col-span-2"><TInput label="Employer / Business Address" value={f.employerAddr} onChange={v => set('employerAddr', v)} placeholder="Full address" /></div>
            </div>
            <FileUploadBox label="Upload Salary Slip / Business Proof (Optional)" />
        </div>
    );
}

function StepPreferences({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const svcOpts = ['Debit Card', 'Internet Banking', 'Mobile Banking App', 'Cheque Book', 'SMS Alerts', 'Auto-Sweep FD', 'NEFT / RTGS', 'PoS Machine (Current A/c)'].map(v => ({ v, l: v }));
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Settings size={18} />} title="Account Preferences" subtitle="Customize your account services and statement delivery options." />
            <RadioGroup label="Minimum Balance Preference" required value={f.minBalance} onChange={v => set('minBalance', v)} options={[{ v: 'Zero Balance', l: 'Zero Balance' }, { v: 'Standard', l: 'Standard' }, { v: 'Premium', l: 'Premium' }]} />
            <CheckboxList label="Services Required" value={f.services} onChange={v => set('services', v)} options={svcOpts} />
            <RadioGroup label="Statement Preference" required value={f.statementPref} onChange={v => set('statementPref', v)} options={[{ v: 'E-Statement', l: 'E-Statement (Email)' }, { v: 'Physical', l: 'Physical (Post)' }, { v: 'Both', l: 'Both' }]} />
            <RadioGroup label="Statement Frequency" required value={f.statementFreq} onChange={v => set('statementFreq', v)} options={[{ v: 'Monthly', l: 'Monthly' }, { v: 'Quarterly', l: 'Quarterly' }, { v: 'Annually', l: 'Annually' }]} />
        </div>
    );
}

function StepNominee({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Users size={18} />} title="Nominee Details" subtitle="Add a beneficiary who will receive account proceeds in the event of your demise." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Nominee Full Name" required value={f.nomineeName} onChange={v => set('nomineeName', v)} />
                <TInput label="Relationship to Account Holder" required value={f.nomineeRelation} onChange={v => set('nomineeRelation', v)} placeholder="e.g. Spouse, Son, Daughter" />
                <TInput label="Nominee Date of Birth" required type="date" value={f.nomineeDob} onChange={v => set('nomineeDob', v)} />
                <TInput label="Nominee Contact Number" required value={f.nomineePhone} onChange={v => set('nomineePhone', v)} />
                <div className="sm:col-span-2"><TInput label="Nominee Address" value={f.nomineeAddr} onChange={v => set('nomineeAddr', v)} /></div>
            </div>
            <Toggle label="Is the nominee a minor (below 18 years)?" value={f.nomineeIsMinor} onChange={v => set('nomineeIsMinor', v)} />
            {f.nomineeIsMinor && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-900/10">
                    <TInput label="Guardian Full Name" required value={f.guardianName} onChange={v => set('guardianName', v)} />
                    <TInput label="Guardian ID Type & Number" required value={f.guardianId} onChange={v => set('guardianId', v)} placeholder="e.g. Aadhaar 1234 5678 9012" />
                </div>
            )}
        </div>
    );
}

// ─── Account-Type Specific Steps ────────────────────────────────────────────
function StepBusiness({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Building2 size={18} />} title="Business Information" subtitle="Required for Current / Checking Account. EDD applies for high-turnover businesses." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Business / Trading Name" required value={f.businessName} onChange={v => set('businessName', v)} />
                <TSelect label="Type of Business" required value={f.businessType} onChange={v => set('businessType', v)} options={['Sole Proprietorship', 'Partnership', 'Private Limited', 'LLP', 'Public Limited', 'Individual Professional', 'Other']} />
                <TInput label="Business Registration Number" required value={f.businessReg} onChange={v => set('businessReg', v)} />
                <TInput label="Date of Establishment" required type="date" value={f.businessDate} onChange={v => set('businessDate', v)} />
                <TInput label="Nature of Business / Industry" required value={f.businessNature} onChange={v => set('businessNature', v)} placeholder="e.g. Retail, IT Services" />
                <TSelect label="Annual Turnover (Approx)" required value={f.annualTurnover} onChange={v => set('annualTurnover', v)} options={['Below ₹10L', '₹10L–₹1Cr', '₹1Cr–₹10Cr', '₹10Cr–₹100Cr', 'Above ₹100Cr']} />
                <TInput label="GST / VAT Number (if applicable)" value={f.gstNumber} onChange={v => set('gstNumber', v)} placeholder="Optional" />
            </div>
            <AddrBlock label="Business Address" value={f.bizAddr} onChange={v => set('bizAddr', v)} />
            <FileUploadBox label="Upload Business Registration Certificate" />
        </div>
    );
}
function StepTransactions({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Banknote size={18} />} title="Expected Transaction Volume" subtitle="Used for AML risk assessment and transaction limit setting." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Expected Monthly Credits (₹)" required value={f.monthlyCredits} onChange={v => set('monthlyCredits', v)} />
                <TInput label="Expected Monthly Debits (₹)" required value={f.monthlyDebits} onChange={v => set('monthlyDebits', v)} />
                <TSelect label="Transactions / Month" required value={f.txnVolume} onChange={v => set('txnVolume', v)} options={['1–50', '51–200', '201–500', '500+']} />
                <TInput label="Max Single Transaction (₹)" required value={f.maxTxn} onChange={v => set('maxTxn', v)} />
            </div>
            <Toggle label="Will you be receiving / sending international payments?" value={f.intlPayments} onChange={v => set('intlPayments', v)} />
            {f.intlPayments && <TInput label="Countries Involved" value={f.intlCountries} onChange={v => set('intlCountries', v)} placeholder="e.g. USA, UAE, Singapore" />}
            <WarnNote text="FATF high-risk country check is auto-performed. UBO declaration mandatory for turnover above ₹1Cr." />
        </div>
    );
}
function StepOverdraft({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<CreditCard size={18} />} title="Overdraft (OD) Facility" subtitle="Apply for an overdraft limit on your Current Account." />
            <Toggle label="I would like to apply for an Overdraft (OD) facility" value={f.wantsOD} onChange={v => set('wantsOD', v)} />
            {f.wantsOD && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/40">
                    <TInput label="Requested OD Limit (₹)" required value={f.odLimit} onChange={v => set('odLimit', v)} />
                    <TInput label="Purpose of Overdraft" required value={f.odPurpose} onChange={v => set('odPurpose', v)} />
                    <TSelect label="Collateral Available" value={f.odCollateral} onChange={v => set('odCollateral', v)} options={['Property', 'Fixed Deposit', 'Stocks / Securities', 'None']} />
                </div>
            )}
            <InfoNote text="OD facility is subject to credit assessment and branch manager approval. Interest charged only on utilised amount." />
        </div>
    );
}
function StepFDLinked({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Landmark size={18} />} title="Linked Operative Account" subtitle="A Fixed Deposit requires a linked Savings or Current account." />
            <RadioGroup label="Do you have an existing account with us?" required value={f.hasExistingAcc ? 'Yes' : 'No'} onChange={v => set('hasExistingAcc', v === 'Yes')} options={[{ v: 'Yes', l: 'Yes  existing account' }, { v: 'No', l: 'No  open Savings first' }]} />
            {f.hasExistingAcc && <TInput label="Existing Account Number" required value={f.linkedAccNo} onChange={v => set('linkedAccNo', v)} />}
            {!f.hasExistingAcc && <WarnNote text="A Savings Account will be opened simultaneously." />}
        </div>
    );
}
function StepFDDetails({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Lock size={18} />} title="Fixed Deposit Details" subtitle="Specify principal, tenure, interest payout, TDS and loan preferences." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Principal Amount (₹)" required value={f.fdPrincipal} onChange={v => set('fdPrincipal', v)} placeholder="Minimum ₹1,000" />
                <TSelect label="Deposit Tenure" required value={f.fdTenure} onChange={v => set('fdTenure', v)} options={['7–14 days', '15–45 days', '46–90 days', '91–180 days', '181 days–1 year', '1–3 years', '3–5 years', '5–10 years']} />
                <TSelect label="Interest Payout Preference" required value={f.fdInterestPayout} onChange={v => set('fdInterestPayout', v)} options={['Cumulative (at maturity)', 'Monthly', 'Quarterly', 'Half-Yearly', 'Annual']} />
                <TSelect label="At Maturity" required value={f.fdAtMaturity} onChange={v => set('fdAtMaturity', v)} options={['Auto-Renew (same tenure)', 'Credit to linked account', 'Partial Renewal']} />
                <TInput label="PAN / Tax ID" required value={f.fdPAN} onChange={v => set('fdPAN', v)} placeholder="AAAPA0000A" />
            </div>
            <Toggle label="Senior Citizen (60+)?  Additional 0.25–0.50% p.a. interest" value={f.isSeniorCitizenFD} onChange={v => set('isSeniorCitizenFD', v)} />
            <Toggle label="Enable Loan Against FD (up to 90% of FD value)" value={f.wantsLoanAgainstFD} onChange={v => set('wantsLoanAgainstFD', v)} />
            <RadioGroup label="Form 15G / 15H to avoid TDS deduction" value={f.form15} onChange={v => set('form15', v)} options={[{ v: '15G', l: '15G (Below 60 yrs)' }, { v: '15H', l: '15H (Senior Citizen)' }, { v: 'None', l: 'No  Deduct TDS' }]} />
        </div>
    );
}
function StepEmployer({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Building2 size={18} />} title="Employer Verification" subtitle="Corporate Code must match the bank's registered employer database." />
            <InfoNote text="Corporate Code is provided by your HR / Payroll department." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Employer Name" required value={f.salaryEmployer} onChange={v => set('salaryEmployer', v)} />
                <TInput label="Corporate / Company Code (from HR)" required value={f.corporateCode} onChange={v => set('corporateCode', v)} />
                <TInput label="Employee ID" required value={f.employeeId} onChange={v => set('employeeId', v)} />
                <TInput label="Department" required value={f.department} onChange={v => set('department', v)} />
                <TInput label="Designation / Job Title" required value={f.designation} onChange={v => set('designation', v)} />
                <TInput label="Date of Joining" required type="date" value={f.dateOfJoining} onChange={v => set('dateOfJoining', v)} />
                <TInput label="Monthly Net Salary (₹)" required value={f.monthlySalary} onChange={v => set('monthlySalary', v)} />
                <TInput label="HR Contact Name" required value={f.hrName} onChange={v => set('hrName', v)} />
                <TInput label="HR Email" required type="email" value={f.hrEmail} onChange={v => set('hrEmail', v)} />
                <TInput label="HR Phone" required value={f.hrPhone} onChange={v => set('hrPhone', v)} />
            </div>
        </div>
    );
}
function StepSalaryBenefits({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const benefits = ['Zero Balance Maintenance', 'Free Debit Card (Platinum)', 'Free Cheque Book (25 leaves/mo)', 'Free NEFT / RTGS Transactions', 'Pre-approved Personal Loan (up to 20x salary)', 'Pre-approved Credit Card', 'Free Accident Insurance', 'Free Health Insurance (employer)', 'Preferential Home / Auto Loan Rates'].map(v => ({ v, l: v }));
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Star size={18} />} title="Salary Account Benefits & Employment Proof" subtitle="Select benefits and upload employment documents." />
            <CheckboxList label="Benefits to Activate" value={f.salaryBenefits} onChange={v => set('salaryBenefits', v)} options={benefits} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FileUploadBox label="Latest Salary Slip (last 3 months)" />
                <FileUploadBox label="Offer Letter / Employment Certificate" />
            </div>
        </div>
    );
}
function StepStudentVerify({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<GraduationCap size={18} />} title="Student Details" subtitle="Students aged 16–25. Guardian required for minors below 18." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Institution / University Name" required value={f.institutionName} onChange={v => set('institutionName', v)} />
                <TInput label="Course / Program of Study" required value={f.course} onChange={v => set('course', v)} />
                <TSelect label="Year of Study" required value={f.yearOfStudy} onChange={v => set('yearOfStudy', v)} options={['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate', 'PhD / Research']} />
                <TInput label="Student ID Number" required value={f.studentIdNum} onChange={v => set('studentIdNum', v)} />
            </div>
            <AddrBlock label="Institution Address" value={f.instAddr} onChange={v => set('instAddr', v)} />
            <Toggle label="Student is below 18 years (Guardian / Parent required)" value={f.isMinor} onChange={v => set('isMinor', v)} />
            <Toggle label="International Student?" value={f.isIntlStudent} onChange={v => set('isIntlStudent', v)} />
            {f.isIntlStudent && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-teal-200 bg-teal-50/40">
                    <TInput label="Country of Origin" required value={f.studentOriginCountry} onChange={v => set('studentOriginCountry', v)} />
                    <TInput label="Student Visa Number" required value={f.studentVisaNum} onChange={v => set('studentVisaNum', v)} />
                    <TInput label="Visa Expiry" required type="date" value={f.studentVisaExpiry} onChange={v => set('studentVisaExpiry', v)} />
                </div>
            )}
            <InfoNote text="Auto-limits: ATM ₹10K/day · POS ₹25K/day · Online ₹10K/day (per RBI guidelines)" />
            <FileUploadBox label="Upload Student ID Card / Enrollment Certificate" />
        </div>
    );
}
function StepGuardian({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Users size={18} />} title="Guardian Details" subtitle="Guardian will operate the account on behalf of the minor student." />
            <WarnNote text="Guardian signature required on all account opening forms. Guardian fully responsible for all transactions." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Guardian Full Name" required value={f.guardianFullName} onChange={v => set('guardianFullName', v)} />
                <TSelect label="Relationship to Student" required value={f.guardianRelation} onChange={v => set('guardianRelation', v)} options={['Father', 'Mother', 'Legal Guardian', 'Grandparent', 'Other']} />
                <TInput label="Guardian Date of Birth" required type="date" value={f.guardianDob} onChange={v => set('guardianDob', v)} />
                <TSelect label="Guardian ID Type" required value={f.guardianIdType} onChange={v => set('guardianIdType', v)} options={['Aadhaar', 'Passport', 'PAN Card', 'Driver\'s License', 'Voter ID']} />
                <TInput label="Guardian ID Number" required value={f.guardianIdNum} onChange={v => set('guardianIdNum', v)} />
                <TInput label="Guardian Mobile" required value={f.guardianMobile} onChange={v => set('guardianMobile', v)} />
                <TInput label="Guardian Email" required type="email" value={f.guardianEmail} onChange={v => set('guardianEmail', v)} />
            </div>
            <FileUploadBox label="Upload Guardian ID Proof (Front & Back)" />
        </div>
    );
}
function StepSeniorAge({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Star size={18} />} title="Senior Citizen Verification" subtitle="Exclusive account for customers aged 60 years and above." />
            <InfoNote text="Additional 0.25–0.50% p.a. interest on FDs and Savings. Priority banking and dedicated Relationship Manager." />
            <TSelect label="Proof of Age Document" required value={f.ageProof} onChange={v => set('ageProof', v)} options={['Passport', 'National ID Card', 'Birth Certificate', 'Pension Card', 'School Leaving Certificate']} />
            <FileUploadBox label="Upload Age Proof Document" />
            <Toggle label="Are you a pensioner?" value={f.isPensioner} onChange={v => set('isPensioner', v)} />
            {f.isPensioner && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-rose-200 bg-rose-50/40">
                    <TSelect label="Pension Type" value={f.pensionType} onChange={v => set('pensionType', v)} options={['Government', 'Private', 'Military', 'Other']} />
                    <TInput label="Pension Account Number" value={f.pensionAccNo} onChange={v => set('pensionAccNo', v)} />
                </div>
            )}
        </div>
    );
}
function StepAccessibility({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const needs = ['Home Banking / Doorstep Service', 'Large Print Statements', 'Assisted Account Management', 'Wheelchair Accessible Branch', 'Dedicated Relationship Manager', 'Regular Portfolio Review Calls'].map(v => ({ v, l: v }));
    const benefits = ['Higher Interest Rate (+0.25–0.50% p.a.)', 'Priority Queue / Dedicated Counters', 'Free Passbook & Physical Statements', 'Free RTGS / NEFT Transactions', 'Doorstep Banking', 'Preferential FD Rates', 'Senior Citizen Health Insurance', 'Emergency Medical Assistance'].map(v => ({ v, l: v }));
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Home size={18} />} title="Accessibility, Benefits & Authorized Representative" subtitle="Accessible banking and benefit selection for Senior Citizens." />
            <CheckboxList label="Special Accessibility Requirements (if any)" value={f.accessibilityNeeds} onChange={v => set('accessibilityNeeds', v)} options={needs} />
            <CheckboxList label="Senior Citizen Benefits  Confirm Services to Activate" value={f.seniorBenefits} onChange={v => set('seniorBenefits', v)} options={benefits} />
            <Toggle label="Authorize a family member or caregiver to manage your account" value={f.wantsAuthRep} onChange={v => set('wantsAuthRep', v)} />
            {f.wantsAuthRep && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-rose-200 bg-rose-50/40">
                    <TInput label="Authorized Person Full Name" required value={f.authRepName} onChange={v => set('authRepName', v)} />
                    <TInput label="Relationship" required value={f.authRepRelation} onChange={v => set('authRepRelation', v)} />
                    <TSelect label="ID Type" required value={f.authRepIdType} onChange={v => set('authRepIdType', v)} options={['Aadhaar', 'Passport', 'PAN Card', 'Driver\'s License']} />
                    <TInput label="ID Number" required value={f.authRepIdNum} onChange={v => set('authRepIdNum', v)} />
                    <div className="sm:col-span-2"><TSelect label="Scope of Authority" required value={f.authRepScope} onChange={v => set('authRepScope', v)} options={['Enquiry Only', 'Withdrawals (up to limit)', 'Full Access']} /></div>
                </div>
            )}
        </div>
    );
}
function StepNRIType({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const types = [
        { v: 'NRE', l: 'NRE  Non-Resident External', d: 'Foreign currency, fully repatriable, tax-free interest in India' },
        { v: 'NRO', l: 'NRO  Non-Resident Ordinary', d: 'Manages Indian income (rent/dividends/pension). Interest taxable in India.' },
        { v: 'FCNR', l: 'FCNR  Foreign Currency Non-Resident', d: 'Fixed Deposit in foreign currency (USD/GBP/EUR). Fully repatriable.' },
    ];
    return (
        <div className="space-y-5">
            <SectionTitle icon={<Globe size={18} />} title="NRI Account Type" subtitle="Select the NRI account type based on income source and repatriation needs." />
            {types.map(t => (
                <button key={t.v} type="button" onClick={() => set('nriAccType', t.v)} className={cn('w-full p-4 rounded-2xl border-2 text-left transition-all', f.nriAccType === t.v ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-slate-300')}>
                    <div className="flex items-center justify-between"><p className="text-sm font-bold text-slate-800 dark:text-white">{t.l}</p>{f.nriAccType === t.v && <CheckCircle2 size={16} className="text-indigo-600" />}</div>
                    <p className="text-xs text-slate-500 mt-1">{t.d}</p>
                </button>
            ))}
            <InfoNote text="FEMA regulations apply to all NRI accounts. OFAC / UN sanctions check will be automatically performed." />
        </div>
    );
}
function StepNRIResidential({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<FileText size={18} />} title="Residential Status Proof" subtitle="Confirm your NRI status with valid visa / residency documentation." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Country of Current Residence" required value={f.countryOfResidence} onChange={v => set('countryOfResidence', v)} />
                <TInput label="Resident Since" required type="date" value={f.residentSince} onChange={v => set('residentSince', v)} />
                <TSelect label="Visa / Residency Type" required value={f.visaType} onChange={v => set('visaType', v)} options={['Work Visa', 'Student Visa', 'Permanent Residency', 'Citizenship of Another Country', 'OCI Card Holder', 'PIO Card Holder']} />
                <TInput label="Visa / Permit Number" required value={f.visaNumber} onChange={v => set('visaNumber', v)} />
                <TInput label="Visa Expiry Date" required type="date" value={f.visaExpiry} onChange={v => set('visaExpiry', v)} />
                <TInput label="Passport Number" required value={f.passportNum} onChange={v => set('passportNum', v)} />
                <TInput label="Passport Issuing Country" required value={f.passportCountry} onChange={v => set('passportCountry', v)} />
                <TInput label="Passport Expiry Date" required type="date" value={f.passportExpiry} onChange={v => set('passportExpiry', v)} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FileUploadBox label="Valid Passport (all pages)" />
                <FileUploadBox label="Valid Visa / Residence Permit" />
                <FileUploadBox label="Overseas Address Proof" />
                <FileUploadBox label="OCI / PIO Card (if applicable)" />
            </div>
        </div>
    );
}
function StepNRIFEMA({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Shield size={18} />} title="FEMA & Tax Compliance" subtitle="Mandatory for all NRI accounts under FEMA, FATCA, and CRS regulations." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TInput label="Indian PAN Number" required value={f.indianPAN} onChange={v => set('indianPAN', v)} placeholder="AAAPA0000A" />
                <TInput label="Country of Tax Residence Abroad" required value={f.taxCountryAbroad} onChange={v => set('taxCountryAbroad', v)} />
                <TInput label="TIN in Country of Residence" required value={f.tinAbroad} onChange={v => set('tinAbroad', v)} />
            </div>
            <Toggle label="Are you a tax resident of India?" value={f.taxResidentIndia} onChange={v => set('taxResidentIndia', v)} />
            <Toggle label="Paying tax in country of residence?" value={f.taxResidentAbroad} onChange={v => set('taxResidentAbroad', v)} />
            <Toggle label="Claim DTAA benefit to reduce TDS on interest? (Upload TRC)" value={f.wantsDTAA} onChange={v => set('wantsDTAA', v)} />
            {f.wantsDTAA && <FileUploadBox label="Upload Tax Residency Certificate (TRC)" />}
            <Toggle label="Assign local Power of Attorney (POA) holder to operate account?" value={f.wantsPOA} onChange={v => set('wantsPOA', v)} />
            {f.wantsPOA && <TInput label="POA Holder Full Name" required value={f.poaHolderName} onChange={v => set('poaHolderName', v)} />}
        </div>
    );
}
function StepJointHolders({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    const upd = (i: number, k: string, v: any) => { const arr = [...f.jointHolders]; (arr[i] as any)[k] = v; set('jointHolders', arr); };
    const count = Math.min(Math.max(f.jointHolderCount, 1), 3);
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Users size={18} />} title="Joint Holder KYC Details" subtitle="Complete KYC required for each additional account holder." />
            <RadioGroup label="Number of Additional Holders" required value={String(count)} onChange={v => { set('jointHolderCount', Number(v)); const arr = [...f.jointHolders]; while (arr.length < Number(v)) arr.push({ name: '', dob: '', relation: '', nationality: 'Indian', idType: '', idNumber: '', idExpiry: '', mobile: '', email: '', pan: '', isPEP: false, isUS: false }); set('jointHolders', arr.slice(0, Number(v))); }} options={[{ v: '1', l: '1 holder' }, { v: '2', l: '2 holders' }, { v: '3', l: '3 holders' }]} />
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 space-y-4">
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Joint Holder {i + 1}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TInput label="Full Legal Name" required value={f.jointHolders[i]?.name ?? ''} onChange={v => upd(i, 'name', v)} />
                        <TInput label="Date of Birth" required type="date" value={f.jointHolders[i]?.dob ?? ''} onChange={v => upd(i, 'dob', v)} />
                        <TInput label="Relationship to Primary" required value={f.jointHolders[i]?.relation ?? ''} onChange={v => upd(i, 'relation', v)} />
                        <TInput label="Nationality" required value={f.jointHolders[i]?.nationality ?? 'Indian'} onChange={v => upd(i, 'nationality', v)} />
                        <TSelect label="Primary ID Type" required value={f.jointHolders[i]?.idType ?? ''} onChange={v => upd(i, 'idType', v)} options={['Aadhaar', 'Passport', 'PAN Card', 'Driver\'s License', 'Voter ID']} />
                        <TInput label="ID Number" required value={f.jointHolders[i]?.idNumber ?? ''} onChange={v => upd(i, 'idNumber', v)} />
                        <TInput label="Mobile Number" required value={f.jointHolders[i]?.mobile ?? ''} onChange={v => upd(i, 'mobile', v)} />
                        <TInput label="Email Address" required type="email" value={f.jointHolders[i]?.email ?? ''} onChange={v => upd(i, 'email', v)} />
                        <TInput label="PAN / TIN Number" required value={f.jointHolders[i]?.pan ?? ''} onChange={v => upd(i, 'pan', v)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Toggle label="PEP (Politically Exposed Person)?" value={f.jointHolders[i]?.isPEP ?? false} onChange={v => upd(i, 'isPEP', v)} />
                        <Toggle label="US Person (FATCA applicable)?" value={f.jointHolders[i]?.isUS ?? false} onChange={v => upd(i, 'isUS', v)} />
                    </div>
                    <div className="grid grid-cols-3 gap-3"><FileUploadBox label="ID Proof" /><FileUploadBox label="Address Proof" /><FileUploadBox label="Photo" /></div>
                </div>
            ))}
        </div>
    );
}
function StepCompliance({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<AlertTriangle size={18} />} title="Compliance & Regulatory Verification" subtitle="Mandatory under KYC, AML, FATCA, CRS and PEP regulations for ALL account types." />
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">PEP Check</p>
                <Toggle label="Are you a Politically Exposed Person (PEP)?" value={f.isPEP} onChange={v => set('isPEP', v)} />
                <Toggle label="Is any close family member / associate a PEP?" value={f.familyPEP} onChange={v => set('familyPEP', v)} />
                {(f.isPEP || f.familyPEP) && <WarnNote text="PEP identified  Enhanced Due Diligence (EDD) mandatory. Senior RM approval required before account activation." />}
            </div>
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">FATCA / CRS Declaration</p>
                <Toggle label="Are you a US Person? (Citizen / Green Card / Tax Resident)" value={f.isUSPerson} onChange={v => set('isUSPerson', v)} />
                {f.isUSPerson && <><WarnNote text="FATCA W-9 Form required. Please upload signed declaration." /><FileUploadBox label="Upload W-9 / FATCA Declaration" /></>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TInput label="PAN / TIN / SSN" required value={f.tinNumber} onChange={v => set('tinNumber', v)} />
                    <TInput label="Countries of Tax Residence" required value={f.taxCountries} onChange={v => set('taxCountries', v)} placeholder="e.g. India, USA" />
                </div>
            </div>
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">AML / Sanctions Screening  Auto-Run</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {['OFAC Sanctions List', 'UN Sanctions List', 'Local Blacklist / Watchlist', 'PEP Database', 'Adverse Media Screening'].map(c => (
                        <div key={c} className="flex items-center gap-1.5 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                            <CheckCircle2 size={12} className="text-emerald-600 flex-shrink-0" />
                            <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">{c}</span>
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-800">
                    <CheckCircle2 size={13} /> AML Result: CLEAR  No adverse findings. Risk Rating: LOW
                </div>
            </div>
            <Toggle label="I confirm I have not been convicted of any financial crime" value={f.financialCrime} onChange={v => set('financialCrime', v)} />
            <div className="p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-900/10 space-y-3">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Final Declaration</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">"I/We confirm all information provided is true, accurate, and complete. I/We authorise the bank to verify this information with relevant authorities and agree to the Terms & Conditions, Privacy Policy, and Account Operating Guidelines."</p>
                <Toggle label="I / We Agree to the above declaration" value={f.agreedDeclaration} onChange={v => set('agreedDeclaration', v)} />
                <TInput label="Digital Consent via OTP (sent to registered mobile)" required value={f.otpCode} onChange={v => set('otpCode', v)} placeholder="Enter 6-digit OTP" />
            </div>
        </div>
    );
}
function StepDeposit({ f, set }: { f: FormData; set: (k: keyof FormData, v: any) => void }) {
    return (
        <div className="space-y-6">
            <SectionTitle icon={<Banknote size={18} />} title="Initial Deposit" subtitle="Activate your account with an opening deposit." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><TInput label="Deposit Amount (₹)" required value={f.depositAmount} onChange={v => set('depositAmount', v)} placeholder="Minimum varies by account type" /></div>
                <TSelect label="Mode of Deposit" required value={f.depositMode} onChange={v => set('depositMode', v)} options={['Cash', 'Cheque', 'Online Transfer', 'NEFT / RTGS', 'IMPS', 'UPI']} />
                <TSelect label="Source of Funds" required value={f.fundsSource} onChange={v => set('fundsSource', v)} options={['Personal Savings', 'Salary', 'Gift', 'Business Income', 'Investments', 'Inheritance']} />
            </div>
            <InfoNote text="Source of funds declaration is mandatory under AML regulations. Documents may be requested for deposits above ₹50,000." />
        </div>
    );
}
function StepReview({ f }: { f: FormData }) {
    const accLabel = ACC_TYPES.find(t => t.id === f.accountType)?.label ?? f.accountType;
    const rows: [string, string][] = [
        ['Account Type', accLabel], ['Full Name', f.fullName], ['Date of Birth', f.dob], ['Gender', f.gender],
        ['Nationality', f.nationality], ['Mobile', f.mobile], ['Email', f.email],
        ['Permanent Address', [f.permAddr.line1, f.permAddr.city, f.permAddr.state, f.permAddr.postal, f.permAddr.country].filter(Boolean).join(', ')],
        ['Primary ID', `${f.primaryIdType}  ${f.idNumber}`],
        ['Nominee', f.nomineeName ? `${f.nomineeName} (${f.nomineeRelation})` : ''],
        ['Initial Deposit', f.depositAmount ? `₹${f.depositAmount} via ${f.depositMode}` : ''],
        ['Services', f.services.join(', ') || ''], ['Statement', `${f.statementPref} · ${f.statementFreq}`],
        ['AML Status', 'CLEAR'], ['Risk Rating', 'LOW'],
        ['PEP Status', f.isPEP ? 'YES  EDD Required' : 'No'], ['FATCA', f.isUSPerson ? 'Yes  W-9 Required' : 'No'],
    ];
    return (
        <div className="space-y-6">
            <SectionTitle icon={<ClipboardCheck size={18} />} title="Review & Confirm Application" subtitle="Verify all details before final submission. Go back to correct any information." />
            <div className="rounded-2xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                {rows.map(([k, v], i) => (
                    <div key={k} className={cn('flex items-start gap-3 px-5 py-3 text-xs', i % 2 === 0 ? 'bg-white dark:bg-neutral-900' : 'bg-slate-50/60 dark:bg-neutral-800/40')}>
                        <span className="text-slate-400 w-36 flex-shrink-0">{k}</span>
                        <span className="font-semibold text-slate-800 dark:text-white flex-1">{v || ''}</span>
                    </div>
                ))}
            </div>
            <InfoNote text="Session ID: SES-2026-0228-7741 · Auto-saved. Submission triggers account creation, KYC verification, and AML screening in real time." />
        </div>
    );
}

// ─── Main Wizard ─────────────────────────────────────────────────────────────
export default function OnboardCustomer({ onBack }: Props) {
    const [f, setF] = useState<FormData>(defaultForm());
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const set = (k: keyof FormData, v: any) => setF(p => ({ ...p, [k]: v }));

    const steps: StepDef[] = useMemo(() => [...BASE_STEPS, ...(TYPE_STEPS[f.accountType] ?? TYPE_STEPS['SAVINGS']), ...END_STEPS], [f.accountType]);
    const curId = steps[step]?.id;
    const progress = Math.round((step / (steps.length - 1)) * 100);

    const handleSubmit = () => { setSubmitting(true); setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 2000); };

    // ── Success Screen ────────────────────────────────────────────────────────
    if (submitted) {
        const accNum = Date.now().toString().slice(-11);
        const accLabel = ACC_TYPES.find(t => t.id === f.accountType)?.label ?? 'Account';
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 px-4">
                <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <CheckCircle2 size={40} className="text-emerald-600" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Application Submitted!</h2>
                    <p className="text-slate-500 text-sm mt-2">Your {accLabel} has been created successfully.</p>
                </div>
                <div className="w-full max-w-md rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden text-left">
                    {[['Account Number', accNum], ['IFSC Code', 'FINB0001042'], ['Branch', 'Main Branch – Mumbai'], ['Relationship Manager', 'Rajesh Kumar'], ['KYC Status', 'Verification in Progress'], ['AML Screening', 'CLEAR'], ['Debit Card', 'Dispatched (5–7 working days)'], ['Internet Banking', 'Credentials sent to email']].map(([k, v]) => (
                        <div key={k} className="flex justify-between px-5 py-3 border-b border-slate-50 dark:border-neutral-800 last:border-0 text-xs">
                            <span className="text-slate-400">{k}</span>
                            <span className="font-semibold text-slate-800 dark:text-white">{v}</span>
                        </div>
                    ))}
                </div>
                <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
                    <ArrowLeft size={15} /> Back to All Accounts
                </button>
            </div>
        );
    }

    // ── Step Router ───────────────────────────────────────────────────────────
    const renderStep = () => {
        if (curId === 'type') return <StepAccountType f={f} set={set} />;
        if (curId === 'personal') return <StepPersonalInfo f={f} set={set} />;
        if (curId === 'kyc') return <StepKYC f={f} set={set} />;
        if (curId === 'contact') return <StepContact f={f} set={set} />;
        if (curId === 'employment') return <StepEmployment f={f} set={set} />;
        if (curId === 'preferences') return <StepPreferences f={f} set={set} />;
        if (curId === 'nominee' || curId === 'joint_nominee') return <StepNominee f={f} set={set} />;
        if (curId === 'business') return <StepBusiness f={f} set={set} />;
        if (curId === 'transactions') return <StepTransactions f={f} set={set} />;
        if (curId === 'overdraft') return <StepOverdraft f={f} set={set} />;
        if (curId === 'fd_linked') return <StepFDLinked f={f} set={set} />;
        if (curId === 'fd_details' || curId === 'fd_senior' || curId === 'fd_loan' || curId === 'fd_tds') return <StepFDDetails f={f} set={set} />;
        if (curId === 'employer') return <StepEmployer f={f} set={set} />;
        if (curId === 'salary_benefits' || curId === 'employment_proof') return <StepSalaryBenefits f={f} set={set} />;
        if (curId === 'student_verify') return <StepStudentVerify f={f} set={set} />;
        if (curId === 'guardian') return f.isMinor ? <StepGuardian f={f} set={set} /> : <div className="py-10 text-center"><CheckCircle2 size={36} className="mx-auto text-emerald-400 mb-3" /><p className="text-sm text-slate-500">Guardian details not required  student is 18+.</p></div>;
        if (curId === 'student_benefits') return <StepSalaryBenefits f={f} set={set} />;
        if (curId === 'age_verify') return <StepSeniorAge f={f} set={set} />;
        if (curId === 'accessibility' || curId === 'senior_benefits' || curId === 'auth_rep') return <StepAccessibility f={f} set={set} />;
        if (curId === 'nri_type') return <StepNRIType f={f} set={set} />;
        if (curId === 'nri_residential') return <StepNRIResidential f={f} set={set} />;
        if (curId === 'nri_overseas') return <div className="space-y-4"><SectionTitle icon={<Globe size={18} />} title="Overseas Residential Address" subtitle="Your current residential address abroad." /><AddrBlock label="Overseas Address" value={f.overseasAddr} onChange={v => set('overseasAddr', v)} /><TInput label="Overseas Phone Number" required value={f.overseasPhone} onChange={v => set('overseasPhone', v)} /><TInput label="Overseas Email" required type="email" value={f.overseasEmail} onChange={v => set('overseasEmail', v)} /></div>;
        if (curId === 'nri_indian') return <div className="space-y-4"><SectionTitle icon={<Home size={18} />} title="Indian Permanent Address" subtitle="Used for NRO accounts and domestic correspondence." /><AddrBlock label="Indian Address" value={f.indianAddr} onChange={v => set('indianAddr', v)} /></div>;
        if (curId === 'nri_remittance') return <div className="space-y-4"><SectionTitle icon={<Banknote size={18} />} title="Foreign Inward Remittance" subtitle="Expected remittance details for AML assessment." /><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><TInput label="Primary Remittance Country" required value={f.remittanceCountry} onChange={v => set('remittanceCountry', v)} /><TInput label="Annual Remittance Amount" required value={f.annualRemittance} onChange={v => set('annualRemittance', v)} /><TSelect label="Remittance Purpose" required value={f.remittancePurpose} onChange={v => set('remittancePurpose', v)} options={['Family Maintenance', 'Investment', 'Savings', 'Property Purchase', 'Other']} /><TSelect label="Preferred Channel" required value={f.remittanceChannel} onChange={v => set('remittanceChannel', v)} options={['SWIFT', 'Wire Transfer', 'Online Remittance Service']} /></div></div>;
        if (curId === 'nri_fema') return <StepNRIFEMA f={f} set={set} />;
        if (curId === 'joint_base') return <div className="space-y-4"><SectionTitle icon={<Landmark size={18} />} title="Base Account Type" subtitle="Select the underlying account type for this joint account." /><TSelect label="Base Account Type" required value={f.jointBaseType} onChange={v => set('jointBaseType', v)} options={['Savings Account', 'Current Account', 'Fixed Deposit']} /></div>;
        if (curId === 'joint_mode') return <div className="space-y-5"><SectionTitle icon={<Settings size={18} />} title="Mode of Operation" subtitle="Determines how transactions can be authorized by joint holders." /><RadioGroup label="Mode of Operation" required value={f.modeOfOperation} onChange={v => set('modeOfOperation', v)} options={[{ v: 'EOS', l: 'Either or Survivor (EOS)' }, { v: 'Jointly', l: 'Jointly (all must sign)' }, { v: 'Anyone', l: 'Anyone or Survivor' }, { v: 'Former', l: 'Former or Survivor' }]} /><InfoNote text="EOS recommended for most retail joint accounts  any one holder can transact independently." /><div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 text-xs text-amber-700 space-y-1"><p className="font-bold">Dispute Policy:</p><p>Bank will freeze the account in the event of any dispute until written consent from all holders or a court order is presented. All holders agree to this policy by signing the account opening form.</p></div><Toggle label="All joint holders agree to the Dispute Resolution Policy" value={f.allHoldersAgree} onChange={v => set('allHoldersAgree', v)} /></div>;
        if (curId === 'joint_holders') return <StepJointHolders f={f} set={set} />;
        if (curId === 'compliance') return <StepCompliance f={f} set={set} />;
        if (curId === 'deposit') return <StepDeposit f={f} set={set} />;
        if (curId === 'review') return <StepReview f={f} />;
        return null;
    };

    return (
        <div className="flex flex-col pb-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <button onClick={onBack} className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm"><ArrowLeft size={15} /></div>
                    All Accounts
                </button>
                <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">Step {step + 1} of {steps.length}</span>
                    <div className="w-32 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full" />
                    </div>
                    <span className="text-xs font-semibold text-indigo-600">{progress}%</span>
                </div>
            </div>

            <div className="flex gap-6">
                {/* Sidebar progress */}
                <div className="hidden lg:block w-52 flex-shrink-0">
                    <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 p-3 sticky top-4">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Onboarding Progress</p>
                        <div className="space-y-0.5 max-h-[70vh] overflow-y-auto">
                            {steps.map((s, i) => (
                                <button key={s.id + i} onClick={() => i < step && setStep(i)}
                                    className={cn('w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left transition-all text-xs font-medium',
                                        i === step ? 'bg-indigo-600 text-white' : i < step ? 'text-emerald-600 dark:text-emerald-400 hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer' : 'text-slate-400 cursor-default')}>
                                    <div className={cn('w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-bold',
                                        i === step ? 'bg-white/20 text-white' : i < step ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}>
                                        {i < step ? <Check size={9} /> : i + 1}
                                    </div>
                                    <span className="truncate leading-tight">{s.title}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main form */}
                <div className="flex-1 min-w-0 space-y-5">
                    <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 min-h-[440px]">
                        <AnimatePresence mode="wait">
                            <div key={step}>
                                {renderStep()}
                            </div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation bar */}
                    <div className="flex items-center justify-between">
                        <button onClick={() => step > 0 ? setStep(s => s - 1) : onBack()} className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                            <ArrowLeft size={14} />{step === 0 ? 'Cancel' : 'Previous'}
                        </button>
                        <div className="flex items-center gap-1">
                            {steps.map((_, i) => (
                                <div key={i} className={cn('rounded-full transition-all duration-300', i === step ? 'w-5 h-1.5 bg-indigo-600' : i < step ? 'w-1.5 h-1.5 bg-emerald-400' : 'w-1.5 h-1.5 bg-slate-200 dark:bg-neutral-700')} />
                            ))}
                        </div>
                        {step < steps.length - 1 ? (
                            <button onClick={() => setStep(s => s + 1)} className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                                Next Step<ArrowRight size={14} />
                            </button>
                        ) : (
                            <button onClick={handleSubmit} disabled={submitting} className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm shadow-emerald-200 dark:shadow-none disabled:opacity-70">
                                {submitting ? <><RefreshCw size={14} className="animate-spin" />Processing...</> : <><CheckCircle2 size={14} />Submit Application</>}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
