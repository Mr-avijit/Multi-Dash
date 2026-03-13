import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { ArrowLeft, ChevronRight, ChevronLeft, Users, UserCheck, Briefcase, Shield, CreditCard, CheckCircle2, User, Phone, Mail, MapPin, Calendar, Building2 } from 'lucide-react';

interface Props { onBack: () => void; }
type Step = 1 | 2 | 3 | 4 | 5;

const BRANCHES = ['HQ – Mumbai', 'Connaught Place', 'Koramangala', 'Banjara Hills', 'Salt Lake', 'Alwarpet', 'Jubilee Hills', 'Airport Road', 'SG Highway', 'Navrangpura'];
const DEPARTMENTS = ['Management', 'Loans', 'Operations', 'Customer', 'Compliance', 'IT', 'Finance', 'HR'];
const ROLES = ['Branch Manager', 'Senior Loan Officer', 'Relationship Manager', 'Operations Head', 'Teller Supervisor', 'Credit Analyst', 'Compliance Officer', 'Customer Service Rep', 'IT Support Analyst', 'Financial Analyst'];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all';
const labelCls = 'block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide';

const STEPS = [
    { n: 1, label: 'Personal Info', icon: <User size={15} /> },
    { n: 2, label: 'Role & Branch', icon: <Briefcase size={15} /> },
    { n: 3, label: 'Compensation', icon: <CreditCard size={15} /> },
    { n: 4, label: 'Compliance', icon: <Shield size={15} /> },
    { n: 5, label: 'Review', icon: <CheckCircle2 size={15} /> },
];

export default function AddStaffPage({ onBack }: Props) {
    const [step, setStep] = useState<Step>(1);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        firstName: '', lastName: '', dob: '', gender: 'Male', nationality: 'Indian',
        phone: '', email: '', address: '', city: '', pincode: '',
        dept: '', role: '', branch: '', region: '', reportTo: '', empType: 'Full-Time',
        joinDate: '', probation: '3 months', workMode: 'On-site',
        basicSalary: '', hra: '', ta: '', pf: 'Enrolled', esic: 'Enrolled', gratuity: 'Yes',
        panNo: '', aadhaarNo: '', bankName: '', accountNo: '', ifscCode: '', pfNo: '',
        bgvStatus: 'Pending', emergencyName: '', emergencyPhone: '', emergencyRelation: '',
    });

    const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

    const StepIndicator = () => (
        <div className="flex items-center gap-0 mb-8 overflow-x-auto pb-1">
            {STEPS.map((s, i) => (
                <React.Fragment key={s.n}>
                    <div className="flex flex-col items-center flex-shrink-0">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300',
                            step === s.n ? 'text-white shadow-lg scale-110' : step > s.n ? 'text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                            style={step >= s.n ? { background: 'linear-gradient(135deg,#6366f1,#4338ca)' } : {}}>
                            {step > s.n ? <CheckCircle2 size={16} /> : s.icon}
                        </div>
                        <p className={cn('text-[9px] font-semibold mt-1 whitespace-nowrap', step === s.n ? 'text-indigo-600' : step > s.n ? 'text-emerald-600' : 'text-slate-400')}>{s.label}</p>
                    </div>
                    {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-2 rounded-full transition-all min-w-[20px]', step > s.n ? 'bg-indigo-400' : 'bg-slate-200 dark:bg-neutral-700')} />}
                </React.Fragment>
            ))}
        </div>
    );

    const NavBtns = ({ onNext, disabled = false }: { onNext?: () => void; disabled?: boolean }) => (
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100 dark:border-neutral-800">
            <button onClick={() => step > 1 ? setStep(s => (s - 1) as Step) : onBack()}
                className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                <ChevronLeft size={14} />{step === 1 ? 'Cancel' : 'Previous'}
            </button>
            <button onClick={onNext ?? (() => step < 5 ? setStep(s => (s + 1) as Step) : setSubmitted(true))} disabled={disabled}
                className={cn('flex items-center gap-2 px-6 py-2.5 text-xs font-bold rounded-xl text-white shadow-md transition-all',
                    disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg')}
                style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                {step === 5 ? 'Submit' : 'Next'}<ChevronRight size={14} />
            </button>
        </div>
    );

    if (submitted) return (
        <div className="space-y-6 pb-12">
            <motion.div {...fd(0)} className="flex items-center gap-3">
                <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm"><ArrowLeft size={16} /></button>
                <div><p className="text-xs text-slate-400 mb-0.5">Branch Staff</p><h1 className="text-xl font-black text-slate-900 dark:text-white">Add New Staff</h1></div>
            </motion.div>
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-16 flex flex-col items-center gap-5 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <CheckCircle2 size={36} className="text-emerald-600" />
                </div>
                <div>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Staff Added Successfully!</h2>
                    <p className="text-sm text-slate-500">Employee <span className="font-bold text-slate-700 dark:text-slate-300">{form.firstName} {form.lastName}</span> has been registered.</p>
                    <div className="mt-4 grid grid-cols-2 gap-3 max-w-xs mx-auto">
                        {[{ l: 'Employee ID', v: `EMP-${Date.now().toString().slice(-4)}` }, { l: 'Department', v: form.dept || 'N/A' }, { l: 'Branch', v: form.branch || 'N/A' }, { l: 'Join Date', v: form.joinDate || 'N/A' }].map(r => (
                            <div key={r.l} className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-3">
                                <p className="text-[9px] text-slate-400 uppercase tracking-wide">{r.l}</p>
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{r.v}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => { setSubmitted(false); setStep(1); setForm(f => ({ ...f, firstName: '', lastName: '', email: '' })); }}
                        className="px-5 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Add Another</button>
                    <button onClick={onBack} className="px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>Back to Staff List</button>
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center gap-3">
                <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm transition-all"><ArrowLeft size={16} /></button>
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
                        <span className="cursor-pointer hover:text-indigo-600" onClick={onBack}>Branch Staff</span>
                        <ChevronRight size={10} /><span className="font-semibold text-slate-700 dark:text-slate-300">Add New Staff</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><Users size={16} /></div>
                        Add New Staff Member
                    </h1>
                </div>
            </motion.div>

            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 lg:p-8">
                <StepIndicator />

                <AnimatePresence mode="wait">
                    {/* STEP 1 – Personal Info */}
                    {step === 1 && (
                        <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                            <p className="text-base font-black text-slate-800 dark:text-white mb-1">Personal Information</p>
                            <p className="text-xs text-slate-400 mb-6">Basic demographic details of the employee.</p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className={labelCls}>First Name *</label><input className={inputCls} placeholder="e.g. Rahul" value={form.firstName} onChange={e => set('firstName', e.target.value)} /></div>
                                <div><label className={labelCls}>Last Name *</label><input className={inputCls} placeholder="e.g. Sharma" value={form.lastName} onChange={e => set('lastName', e.target.value)} /></div>
                                <div><label className={labelCls}>Date of Birth</label><input type="date" className={inputCls} value={form.dob} onChange={e => set('dob', e.target.value)} /></div>
                                <div><label className={labelCls}>Gender</label>
                                    <select className={inputCls} value={form.gender} onChange={e => set('gender', e.target.value)}>
                                        {['Male', 'Female', 'Other', 'Prefer not to say'].map(g => <option key={g}>{g}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Phone *</label><input className={inputCls} placeholder="+91 98XXX XXXXX" value={form.phone} onChange={e => set('phone', e.target.value)} /></div>
                                <div><label className={labelCls}>Email *</label><input type="email" className={inputCls} placeholder="name@finbank.in" value={form.email} onChange={e => set('email', e.target.value)} /></div>
                                <div className="sm:col-span-2"><label className={labelCls}>Residential Address</label><input className={inputCls} placeholder="Full address" value={form.address} onChange={e => set('address', e.target.value)} /></div>
                                <div><label className={labelCls}>City</label><input className={inputCls} placeholder="e.g. Mumbai" value={form.city} onChange={e => set('city', e.target.value)} /></div>
                                <div><label className={labelCls}>Pincode</label><input className={inputCls} placeholder="400001" value={form.pincode} onChange={e => set('pincode', e.target.value)} /></div>
                                <div><label className={labelCls}>Nationality</label><input className={inputCls} value={form.nationality} onChange={e => set('nationality', e.target.value)} /></div>
                                <div><label className={labelCls}>Emergency Contact Name</label><input className={inputCls} placeholder="Full name" value={form.emergencyName} onChange={e => set('emergencyName', e.target.value)} /></div>
                                <div><label className={labelCls}>Emergency Phone</label><input className={inputCls} placeholder="+91 98XXX XXXXX" value={form.emergencyPhone} onChange={e => set('emergencyPhone', e.target.value)} /></div>
                                <div><label className={labelCls}>Emergency Relation</label><input className={inputCls} placeholder="e.g. Spouse" value={form.emergencyRelation} onChange={e => set('emergencyRelation', e.target.value)} /></div>
                            </div>
                            <NavBtns disabled={!form.firstName || !form.lastName || !form.email || !form.phone} />
                        </motion.div>
                    )}

                    {/* STEP 2 – Role & Branch */}
                    {step === 2 && (
                        <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                            <p className="text-base font-black text-slate-800 dark:text-white mb-1">Role & Branch Assignment</p>
                            <p className="text-xs text-slate-400 mb-6">Assign the employee to a branch, department, and role.</p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className={labelCls}>Department *</label>
                                    <select className={inputCls} value={form.dept} onChange={e => set('dept', e.target.value)}>
                                        <option value="">-- Select Department --</option>
                                        {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Role / Designation *</label>
                                    <select className={inputCls} value={form.role} onChange={e => set('role', e.target.value)}>
                                        <option value="">-- Select Role --</option>
                                        {ROLES.map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Branch *</label>
                                    <select className={inputCls} value={form.branch} onChange={e => set('branch', e.target.value)}>
                                        <option value="">-- Select Branch --</option>
                                        {BRANCHES.map(b => <option key={b}>{b}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Region</label>
                                    <select className={inputCls} value={form.region} onChange={e => set('region', e.target.value)}>
                                        <option value="">-- Select Region --</option>
                                        {['West', 'North', 'South', 'East'].map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Reports To</label><input className={inputCls} placeholder="Manager name / Employee ID" value={form.reportTo} onChange={e => set('reportTo', e.target.value)} /></div>
                                <div><label className={labelCls}>Employment Type</label>
                                    <select className={inputCls} value={form.empType} onChange={e => set('empType', e.target.value)}>
                                        {['Full-Time', 'Part-Time', 'Contract', 'Intern'].map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Joining Date *</label><input type="date" className={inputCls} value={form.joinDate} onChange={e => set('joinDate', e.target.value)} /></div>
                                <div><label className={labelCls}>Probation Period</label>
                                    <select className={inputCls} value={form.probation} onChange={e => set('probation', e.target.value)}>
                                        {['None', '1 month', '3 months', '6 months'].map(p => <option key={p}>{p}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Work Mode</label>
                                    <select className={inputCls} value={form.workMode} onChange={e => set('workMode', e.target.value)}>
                                        {['On-site', 'Remote', 'Hybrid'].map(w => <option key={w}>{w}</option>)}
                                    </select>
                                </div>
                            </div>
                            <NavBtns disabled={!form.dept || !form.role || !form.branch || !form.joinDate} />
                        </motion.div>
                    )}

                    {/* STEP 3 – Compensation */}
                    {step === 3 && (
                        <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                            <p className="text-base font-black text-slate-800 dark:text-white mb-1">Compensation & Benefits</p>
                            <p className="text-xs text-slate-400 mb-6">Set salary structure, benefits, and statutory deductions.</p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className={labelCls}>Basic Salary (₹/month) *</label><input type="number" className={inputCls} placeholder="e.g. 80000" value={form.basicSalary} onChange={e => set('basicSalary', e.target.value)} /></div>
                                <div><label className={labelCls}>HRA (₹/month)</label><input type="number" className={inputCls} placeholder="e.g. 20000" value={form.hra} onChange={e => set('hra', e.target.value)} /></div>
                                <div><label className={labelCls}>Travel Allowance (₹/month)</label><input type="number" className={inputCls} placeholder="e.g. 5000" value={form.ta} onChange={e => set('ta', e.target.value)} /></div>
                                <div>
                                    <label className={labelCls}>Gross Salary (₹/month)</label>
                                    <div className={cn(inputCls, 'bg-slate-50 dark:bg-neutral-800/50 font-bold text-indigo-600 cursor-default')}>
                                        ₹ {((Number(form.basicSalary) || 0) + (Number(form.hra) || 0) + (Number(form.ta) || 0)).toLocaleString('en-IN')}
                                    </div>
                                </div>
                                <div><label className={labelCls}>PF Enrollment</label>
                                    <select className={inputCls} value={form.pf} onChange={e => set('pf', e.target.value)}>
                                        {['Enrolled', 'Opted Out'].map(v => <option key={v}>{v}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>ESIC Coverage</label>
                                    <select className={inputCls} value={form.esic} onChange={e => set('esic', e.target.value)}>
                                        {['Enrolled', 'Not Applicable'].map(v => <option key={v}>{v}</option>)}
                                    </select>
                                </div>
                                <div><label className={labelCls}>Gratuity Eligible</label>
                                    <select className={inputCls} value={form.gratuity} onChange={e => set('gratuity', e.target.value)}>
                                        {['Yes', 'No'].map(v => <option key={v}>{v}</option>)}
                                    </select>
                                </div>
                            </div>
                            {form.basicSalary && (
                                <div className="mt-5 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/30">
                                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 mb-2">Annual Cost to Company (CTC)</p>
                                    <p className="text-2xl font-black text-indigo-600">₹{(((Number(form.basicSalary) || 0) + (Number(form.hra) || 0) + (Number(form.ta) || 0)) * 12).toLocaleString('en-IN')}</p>
                                </div>
                            )}
                            <NavBtns disabled={!form.basicSalary} />
                        </motion.div>
                    )}

                    {/* STEP 4 – Compliance */}
                    {step === 4 && (
                        <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                            <p className="text-base font-black text-slate-800 dark:text-white mb-1">Compliance & KYC</p>
                            <p className="text-xs text-slate-400 mb-6">Regulatory identity documents and banking details.</p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className={labelCls}>PAN Number *</label><input className={cn(inputCls, 'uppercase')} placeholder="ABCDE1234F" value={form.panNo} onChange={e => set('panNo', e.target.value)} maxLength={10} /></div>
                                <div><label className={labelCls}>Aadhaar Number</label><input className={inputCls} placeholder="XXXX XXXX XXXX" value={form.aadhaarNo} onChange={e => set('aadhaarNo', e.target.value)} maxLength={14} /></div>
                                <div><label className={labelCls}>Bank Name</label><input className={inputCls} placeholder="e.g. State Bank of India" value={form.bankName} onChange={e => set('bankName', e.target.value)} /></div>
                                <div><label className={labelCls}>Account Number</label><input className={inputCls} placeholder="Salary account number" value={form.accountNo} onChange={e => set('accountNo', e.target.value)} /></div>
                                <div><label className={labelCls}>IFSC Code</label><input className={cn(inputCls, 'uppercase')} placeholder="SBIN0000123" value={form.ifscCode} onChange={e => set('ifscCode', e.target.value)} /></div>
                                <div><label className={labelCls}>PF Account No.</label><input className={inputCls} placeholder="If applicable" value={form.pfNo} onChange={e => set('pfNo', e.target.value)} /></div>
                                <div><label className={labelCls}>Background Verification</label>
                                    <select className={inputCls} value={form.bgvStatus} onChange={e => set('bgvStatus', e.target.value)}>
                                        {['Pending', 'Initiated', 'In Progress', 'Cleared', 'Failed'].map(v => <option key={v}>{v}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="mt-5 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30">
                                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">⚠️ Compliance Notice</p>
                                <p className="text-[11px] text-amber-600 dark:text-amber-500 mt-1">All provided identity documents will be verified under RBI and Banking Regulation Act guidelines. Falsification is a punishable offence.</p>
                            </div>
                            <NavBtns disabled={!form.panNo} />
                        </motion.div>
                    )}

                    {/* STEP 5 – Review */}
                    {step === 5 && (
                        <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                            <p className="text-base font-black text-slate-800 dark:text-white mb-1">Review & Confirm</p>
                            <p className="text-xs text-slate-400 mb-6">Please review all details before submitting the new staff record.</p>
                            <div className="space-y-4">
                                {[
                                    { title: 'Personal Information', step: 1 as Step, rows: [['Full Name', `${form.firstName} ${form.lastName}`], ['Phone', form.phone], ['Email', form.email], ['City', form.city], ['Emergency Contact', `${form.emergencyName} (${form.emergencyRelation})`]] },
                                    { title: 'Role & Branch', step: 2 as Step, rows: [['Department', form.dept], ['Role', form.role], ['Branch', form.branch], ['Region', form.region], ['Join Date', form.joinDate], ['Work Mode', form.workMode]] },
                                    { title: 'Compensation', step: 3 as Step, rows: [['Basic Salary', `₹${Number(form.basicSalary).toLocaleString('en-IN')}/mo`], ['HRA', `₹${Number(form.hra).toLocaleString('en-IN')}/mo`], ['PF', form.pf], ['ESIC', form.esic]] },
                                    { title: 'Compliance', step: 4 as Step, rows: [['PAN', form.panNo], ['Bank', form.bankName], ['IFSC', form.ifscCode], ['BGV Status', form.bgvStatus]] },
                                ].map(section => (
                                    <div key={section.title} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                        <div className="flex justify-between items-center mb-3">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{section.title}</p>
                                            <button onClick={() => setStep(section.step)} className="text-[10px] font-bold text-indigo-600 hover:underline">Edit</button>
                                        </div>
                                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                            {section.rows.map(([l, v]) => (
                                                <div key={l} className="bg-white dark:bg-neutral-900/60 rounded-lg p-2.5">
                                                    <p className="text-[9px] text-slate-400 uppercase tracking-wide">{l}</p>
                                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">{v || '—'}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-start gap-3">
                                <CheckCircle2 size={15} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">By submitting, you confirm all information is accurate and this employee profile complies with HR and regulatory policies.</p>
                            </div>
                            <NavBtns onNext={() => setSubmitted(true)} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
