import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Building2, MapPin, Users, ChevronRight, ChevronLeft, Check,
    ArrowLeft, CreditCard, Phone, Mail, Globe, User, Shield,
    FileText, Wifi, AlertTriangle, CheckCircle2, Landmark, Clock
} from 'lucide-react';

interface Props { onBack: () => void; }

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all';
const labelCls = 'text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block';

const STEPS = [
    { id: 1, label: 'Basic Info', icon: <Building2 size={14} /> },
    { id: 2, label: 'Location', icon: <MapPin size={14} /> },
    { id: 3, label: 'Staff & Ops', icon: <Users size={14} /> },
    { id: 4, label: 'Financials', icon: <Landmark size={14} /> },
    { id: 5, label: 'ATM & Tech', icon: <CreditCard size={14} /> },
    { id: 6, label: 'Review', icon: <FileText size={14} /> },
];

const REGIONS = ['North', 'South', 'East', 'West', 'Central'];
const BRANCH_TYPES = ['Full-Service Branch', 'Mini Branch', 'Regional Hub', 'Satellite Branch', 'Digital Branch'];
const MANAGERS = ['Amit Shah', 'Priya Nair', 'Rajan Pillai', 'Sunita Rao', 'Viral Mehta', 'Sanjay Desai', 'Meera Krishnan', 'Rohan Shah'];

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-neutral-800">{children}</p>;
}

function FormField({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
    return (
        <div>
            <label className={labelCls}>{label}</label>
            {children}
            {hint && <p className="text-[10px] text-slate-400 mt-1">{hint}</p>}
        </div>
    );
}

export default function AddBranchPage({ onBack }: Props) {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        // Step 1
        branchName: '', branchCode: '', branchType: 'Full-Service Branch', region: 'West', established: '',
        // Step 2
        address: '', city: '', state: '', pincode: '', landmark: '',
        // Step 3
        manager: '', managerEmail: '', managerPhone: '', staffCount: '', openTime: '09:00', closeTime: '17:00',
        workingDays: 'Monday – Saturday',
        // Step 4
        depositTarget: '', loanTarget: '', revenueTarget: '', npaTarget: '2.0', collectionTarget: '95',
        // Step 5
        atmCount: '', hasDigitalKiosk: false, hasVideoKYC: false, hasLockerFacility: false,
        hasForexDesk: false, networkProvider: 'Airtel', cbsCode: '',
    });

    const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));
    const toggle = (k: string) => setForm(f => ({ ...f, [k]: !f[k as keyof typeof f] }));

    const progress = ((step - 1) / (STEPS.length - 1)) * 100;

    if (submitted) {
        return (
            <motion.div {...fd(0)} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6 pb-12">
                <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 15 }}
                    className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shadow-xl shadow-emerald-200/40">
                    <CheckCircle2 size={44} className="text-emerald-500" />
                </motion.div>
                <motion.div {...fd(0.15)}>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">Branch Created Successfully!</h2>
                    <p className="text-sm text-slate-500 mt-2">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{form.branchName || 'New Branch'}</span> has been registered.<br />
                        Branch code assigned: <span className="font-mono font-bold text-indigo-600">{form.branchCode || 'BR-011'}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: ADD-{Date.now().toString().slice(-8)}</p>
                </motion.div>
                <motion.div {...fd(0.22)} className="flex gap-3">
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
                        <ArrowLeft size={13} /> Back to All Branches
                    </button>
                    <button onClick={() => { setSubmitted(false); setStep(1); setForm(f => ({ ...f, branchName: '', branchCode: '' })); }}
                        className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                        <Building2 size={13} /> Add Another Branch
                    </button>
                </motion.div>
            </motion.div>
        );
    }

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </motion.button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={onBack}>All Branches</span>
                            <ChevronRight size={11} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Add New Branch</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md"
                                style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                                <Building2 size={16} />
                            </div>
                            Register New Branch
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">Step {step} of {STEPS.length}</span>
                    <span className="text-[11px] font-bold text-indigo-600">{STEPS[step - 1].label}</span>
                </div>
            </motion.div>

            {/* ── Progress & Stepper ── */}
            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                {/* Step icons */}
                <div className="flex items-center justify-between mb-4 overflow-x-auto gap-1">
                    {STEPS.map((s, i) => (
                        <div key={s.id} className="flex items-center flex-1 min-w-0">
                            <button onClick={() => s.id < step && setStep(s.id)}
                                className={cn('flex flex-col items-center gap-1 flex-shrink-0 transition-all', s.id < step && 'cursor-pointer')}>
                                <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold border-2 transition-all',
                                    step === s.id ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200' :
                                        step > s.id ? 'bg-emerald-500 border-emerald-500 text-white' :
                                            'bg-slate-50 dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-400')}>
                                    {step > s.id ? <Check size={14} /> : s.icon}
                                </div>
                                <span className={cn('text-[9px] font-semibold whitespace-nowrap',
                                    step === s.id ? 'text-indigo-600' : step > s.id ? 'text-emerald-500' : 'text-slate-400')}>
                                    {s.label}
                                </span>
                            </button>
                            {i < STEPS.length - 1 && (
                                <div className="flex-1 mx-1 h-0.5 rounded-full overflow-hidden bg-slate-100 dark:bg-neutral-800 min-w-[12px]">
                                    <div className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                                        style={{ width: step > s.id ? '100%' : '0%' }} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                {/* Progress bar */}
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 rounded-full"
                        animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
                </div>
            </motion.div>

            {/* ── Form Content ── */}
            <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.28 }}
                    className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">

                    {/* STEP 1: Basic Info */}
                    {step === 1 && (
                        <div className="space-y-5">
                            <SectionTitle>Basic Branch Information</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <FormField label="Branch Name *" hint="Unique name including location, e.g. 'Andheri West Branch'">
                                    <input className={inputCls} value={form.branchName} onChange={e => set('branchName', e.target.value)}
                                        placeholder="e.g. Andheri West Branch" required />
                                </FormField>
                                <FormField label="Branch Code *" hint="Unique 6-digit code">
                                    <input className={inputCls} value={form.branchCode} onChange={e => set('branchCode', e.target.value)}
                                        placeholder="e.g. BR-011" required />
                                </FormField>
                                <FormField label="Branch Type">
                                    <select className={inputCls} value={form.branchType} onChange={e => set('branchType', e.target.value)}>
                                        {BRANCH_TYPES.map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </FormField>
                                <FormField label="Region">
                                    <select className={inputCls} value={form.region} onChange={e => set('region', e.target.value)}>
                                        {REGIONS.map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </FormField>
                                <FormField label="Establishment Date" hint="Date branch was / will be opened">
                                    <input type="date" className={inputCls} value={form.established} onChange={e => set('established', e.target.value)} />
                                </FormField>
                                <FormField label="IFSC Code" hint="11-character RBI assigned code">
                                    <input className={inputCls} placeholder="FINC0000011" maxLength={11} />
                                </FormField>
                            </div>
                            <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
                                    <AlertTriangle size={13} /> Branch code and IFSC are permanent identifiers — ensure they are accurate before proceeding.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Location */}
                    {step === 2 && (
                        <div className="space-y-5">
                            <SectionTitle>Branch Location & Address</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <FormField label="Street Address *">
                                    <textarea rows={2} className={inputCls + ' resize-none'} value={form.address} onChange={e => set('address', e.target.value)}
                                        placeholder="Plot No., Street Name, Area..." />
                                </FormField>
                                <FormField label="Landmark / Nearby Location">
                                    <textarea rows={2} className={inputCls + ' resize-none'} value={form.landmark} onChange={e => set('landmark', e.target.value)}
                                        placeholder="Opp. XYZ Mall, Near Railway Station..." />
                                </FormField>
                                <FormField label="City *">
                                    <input className={inputCls} value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Mumbai" />
                                </FormField>
                                <FormField label="State *">
                                    <select className={inputCls} value={form.state} onChange={e => set('state', e.target.value)}>
                                        <option value="">Select State</option>
                                        {['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'West Bengal', 'Telangana', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Kerala'].map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </FormField>
                                <FormField label="PIN Code *">
                                    <input className={inputCls} value={form.pincode} onChange={e => set('pincode', e.target.value)} placeholder="400001" maxLength={6} />
                                </FormField>
                                <FormField label="Classification">
                                    <select className={inputCls}>
                                        <option>Urban</option><option>Semi-Urban</option><option>Rural</option><option>Metro</option>
                                    </select>
                                </FormField>
                            </div>
                            <div className="h-40 rounded-xl border-2 border-dashed border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800/50 flex flex-col items-center justify-center gap-2">
                                <MapPin size={24} className="text-slate-300 dark:text-neutral-600" />
                                <p className="text-xs font-semibold text-slate-400">Map preview will appear here</p>
                                <button className="text-[11px] text-indigo-600 font-semibold hover:underline">Pin location on map</button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Staff & Operations */}
                    {step === 3 && (
                        <div className="space-y-5">
                            <SectionTitle>Staff & Operational Details</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <FormField label="Branch Manager *">
                                    <select className={inputCls} value={form.manager} onChange={e => set('manager', e.target.value)}>
                                        <option value="">Select Manager</option>
                                        {MANAGERS.map(m => <option key={m}>{m}</option>)}
                                        <option value="__new">+ Assign New Staff</option>
                                    </select>
                                </FormField>
                                <FormField label="Staff Headcount">
                                    <input type="number" className={inputCls} value={form.staffCount} onChange={e => set('staffCount', e.target.value)} placeholder="e.g. 35" min="1" />
                                </FormField>
                                <FormField label="Manager Email">
                                    <input type="email" className={inputCls} value={form.managerEmail} onChange={e => set('managerEmail', e.target.value)} placeholder="manager@financecore.in" />
                                </FormField>
                                <FormField label="Manager Phone">
                                    <input type="tel" className={inputCls} value={form.managerPhone} onChange={e => set('managerPhone', e.target.value)} placeholder="+91 XX XXXX XXXX" />
                                </FormField>
                                <FormField label="Opening Time">
                                    <input type="time" className={inputCls} value={form.openTime} onChange={e => set('openTime', e.target.value)} />
                                </FormField>
                                <FormField label="Closing Time">
                                    <input type="time" className={inputCls} value={form.closeTime} onChange={e => set('closeTime', e.target.value)} />
                                </FormField>
                                <FormField label="Working Days">
                                    <select className={inputCls} value={form.workingDays} onChange={e => set('workingDays', e.target.value)}>
                                        {['Monday – Saturday', 'Monday – Friday', 'Monday – Sunday', '6 Days (Mon–Sat excl. 2nd Sat)'].map(d => <option key={d}>{d}</option>)}
                                    </select>
                                </FormField>
                                <FormField label="Branch Email" hint="Official contact email">
                                    <input type="email" className={inputCls} placeholder="branchname@financecore.in" />
                                </FormField>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: Financials */}
                    {step === 4 && (
                        <div className="space-y-5">
                            <SectionTitle>Initial Financial Targets (FY 2025-26)</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { label: 'Deposit Target (₹Cr)', key: 'depositTarget', ph: 'e.g. 50', hint: 'Annual deposit mobilization target' },
                                    { label: 'Loan Target (₹Cr)', key: 'loanTarget', ph: 'e.g. 30', hint: 'Annual loan disbursement target' },
                                    { label: 'Revenue Target (₹Cr)', key: 'revenueTarget', ph: 'e.g. 2.0', hint: 'Annual net interest + fee income' },
                                    { label: 'NPA Target (%)', key: 'npaTarget', ph: '≤ 2.0', hint: 'Maximum acceptable NPA ratio' },
                                    { label: 'Collection Efficiency Target (%)', key: 'collectionTarget', ph: 'e.g. 95', hint: 'Min monthly collection efficiency' },
                                    { label: 'New Customer Target', key: '', ph: 'e.g. 200', hint: 'Monthly new customer acquisition' },
                                ].map(f => (
                                    <FormField key={f.label} label={f.label} hint={f.hint}>
                                        <input type="number" className={inputCls} placeholder={f.ph}
                                            value={f.key ? form[f.key as keyof typeof form] as string : ''}
                                            onChange={f.key ? e => set(f.key, e.target.value) : undefined} />
                                    </FormField>
                                ))}
                            </div>
                            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2">
                                    <CheckCircle2 size={13} /> These targets will be used for performance benchmarking and regional comparison dashboards.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* STEP 5: ATM & Technology */}
                    {step === 5 && (
                        <div className="space-y-5">
                            <SectionTitle>ATM, Digital & Technology Setup</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <FormField label="Number of ATMs">
                                    <input type="number" className={inputCls} value={form.atmCount} onChange={e => set('atmCount', e.target.value)} placeholder="e.g. 2" min="0" />
                                </FormField>
                                <FormField label="Network Provider">
                                    <select className={inputCls} value={form.networkProvider} onChange={e => set('networkProvider', e.target.value)}>
                                        {['Airtel', 'BSNL', 'Jio', 'ACT Fibernet', 'Leased Line (Private)'].map(n => <option key={n}>{n}</option>)}
                                    </select>
                                </FormField>
                                <FormField label="CBS Branch Code" hint="Core Banking System integration code">
                                    <input className={inputCls} value={form.cbsCode} onChange={e => set('cbsCode', e.target.value)} placeholder="e.g. CBS0011" />
                                </FormField>
                                <FormField label="DR/BCP Site Assigned">
                                    <select className={inputCls}><option>DR Site A – Mumbai</option><option>DR Site B – Hyderabad</option><option>Cloud (AWS)</option></select>
                                </FormField>
                            </div>
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Facilities & Services</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {[
                                    { key: 'hasDigitalKiosk', label: 'Digital Kiosk / CDM', icon: <Wifi size={14} className="text-indigo-500" /> },
                                    { key: 'hasVideoKYC', label: 'Video KYC Station', icon: <User size={14} className="text-sky-500" /> },
                                    { key: 'hasLockerFacility', label: 'Safe Deposit Lockers', icon: <Shield size={14} className="text-emerald-500" /> },
                                    { key: 'hasForexDesk', label: 'Forex / Currency Desk', icon: <Globe size={14} className="text-amber-500" /> },
                                    { key: '', _label: 'NACH / ECS Processing', _icon: <Clock size={14} className="text-rose-500" /> } as any,
                                    { key: '', _label: 'Pension Disbursement Centre', _icon: <Users size={14} className="text-purple-500" /> } as any,
                                ].map((f, i) => {
                                    const isActive = f.key ? !!form[f.key as keyof typeof form] : false;
                                    const label = f.label ?? f._label;
                                    const icon = f.icon ?? f._icon;
                                    return (
                                        <button key={i} type="button"
                                            onClick={() => f.key && toggle(f.key)}
                                            className={cn('flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left',
                                                isActive
                                                    ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10'
                                                    : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                            <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
                                                isActive ? 'bg-indigo-100 dark:bg-indigo-900/30' : 'bg-slate-50 dark:bg-neutral-800')}>
                                                {icon}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={cn('text-xs font-semibold', isActive ? 'text-indigo-700 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300')}>{label}</p>
                                            </div>
                                            <div className={cn('w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                                                isActive ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-neutral-600')}>
                                                {isActive && <Check size={9} className="text-white" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* STEP 6: Review */}
                    {step === 6 && (
                        <div className="space-y-5">
                            <SectionTitle>Review & Submit</SectionTitle>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {/* Review blocks */}
                                {[
                                    {
                                        title: 'Basic Info', icon: <Building2 size={14} className="text-indigo-600" />, step: 1,
                                        rows: [
                                            { l: 'Branch Name', v: form.branchName || '—' },
                                            { l: 'Branch Code', v: form.branchCode || '—' },
                                            { l: 'Branch Type', v: form.branchType },
                                            { l: 'Region', v: form.region },
                                            { l: 'Established', v: form.established || '—' },
                                        ]
                                    },
                                    {
                                        title: 'Location', icon: <MapPin size={14} className="text-emerald-600" />, step: 2,
                                        rows: [
                                            { l: 'Address', v: form.address || '—' },
                                            { l: 'City', v: form.city || '—' },
                                            { l: 'State', v: form.state || '—' },
                                            { l: 'PIN Code', v: form.pincode || '—' },
                                        ]
                                    },
                                    {
                                        title: 'Staff & Ops', icon: <Users size={14} className="text-amber-600" />, step: 3,
                                        rows: [
                                            { l: 'Branch Manager', v: form.manager || '—' },
                                            { l: 'Staff Count', v: form.staffCount || '—' },
                                            { l: 'Hours', v: `${form.openTime} – ${form.closeTime}` },
                                            { l: 'Working Days', v: form.workingDays },
                                        ]
                                    },
                                    {
                                        title: 'Financial Targets', icon: <Landmark size={14} className="text-blue-600" />, step: 4,
                                        rows: [
                                            { l: 'Deposit Target', v: form.depositTarget ? `₹${form.depositTarget}Cr` : '—' },
                                            { l: 'Loan Target', v: form.loanTarget ? `₹${form.loanTarget}Cr` : '—' },
                                            { l: 'Revenue Target', v: form.revenueTarget ? `₹${form.revenueTarget}Cr` : '—' },
                                            { l: 'NPA Target', v: `${form.npaTarget}%` },
                                        ]
                                    },
                                    {
                                        title: 'ATM & Tech', icon: <CreditCard size={14} className="text-rose-600" />, step: 5,
                                        rows: [
                                            { l: 'ATM Count', v: form.atmCount || '0' },
                                            { l: 'CBS Code', v: form.cbsCode || '—' },
                                            { l: 'Network', v: form.networkProvider },
                                            { l: 'Digital Kiosk', v: form.hasDigitalKiosk ? 'Yes' : 'No' },
                                        ]
                                    },
                                ].map(section => (
                                    <div key={section.title} className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-2">
                                                {section.icon}
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{section.title}</p>
                                            </div>
                                            <button onClick={() => setStep(section.step)}
                                                className="text-[10px] font-semibold text-indigo-600 hover:underline">Edit</button>
                                        </div>
                                        <div className="space-y-1.5">
                                            {section.rows.map(r => (
                                                <div key={r.l} className="flex justify-between gap-2">
                                                    <span className="text-[10px] text-slate-400">{r.l}</span>
                                                    <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 text-right max-w-[150px] truncate">{r.v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-3 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                <input type="checkbox" id="confirmCreate" className="mt-0.5" required />
                                <label htmlFor="confirmCreate" className="text-xs text-indigo-700 dark:text-indigo-400 font-semibold cursor-pointer">
                                    I confirm that all branch details above are accurate and I am authorized to register this branch in the network.
                                </label>
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* ── Navigation ── */}
            <motion.div {...fd(0.1)} className="flex items-center justify-between">
                <button
                    onClick={() => step > 1 ? setStep(s => s - 1) : onBack()}
                    className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                    <ChevronLeft size={14} /> {step === 1 ? 'Cancel' : 'Previous'}
                </button>
                <div className="flex items-center gap-1.5">
                    {STEPS.map(s => (
                        <div key={s.id} className={cn('h-1.5 rounded-full transition-all duration-300',
                            s.id === step ? 'w-6 bg-indigo-600' : s.id < step ? 'w-3 bg-emerald-500' : 'w-3 bg-slate-200 dark:bg-neutral-700')} />
                    ))}
                </div>
                {step < STEPS.length ? (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setStep(s => Math.min(s + 1, STEPS.length))}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                        Continue <ChevronRight size={14} />
                    </motion.button>
                ) : (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setSubmitted(true)}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>
                        <CheckCircle2 size={14} /> Register Branch
                    </motion.button>
                )}
            </motion.div>
        </div>
    );
}
