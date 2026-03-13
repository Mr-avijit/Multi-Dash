import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Save, User, MapPin, Phone, Mail, Calendar,
    Briefcase, Building, Hash, FileText, Check, Shield,
    Heart, Flag, Globe, CreditCard, AlertTriangle, Users,
    ChevronDown, ChevronUp, Lock, Star, Landmark
} from 'lucide-react';
import type { Customer } from './CustomerDetail';

interface Props { customer: Customer; onBack: () => void; onSave: (updated: Customer) => void; }

// ─── Shared field styles ───────────────────────────────────────────────────────
const inputCls = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all";
const selectCls = inputCls;

// ─── Building blocks ───────────────────────────────────────────────────────────
function FF({ label, required, children, span }: { label: string; required?: boolean; children: React.ReactNode; span?: 'full' | '2' }) {
    return (
        <div className={cn('flex flex-col gap-1', span === 'full' && 'col-span-full', span === '2' && 'col-span-2 sm:col-span-2')}>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
            </label>
            {children}
        </div>
    );
}

function Section({ icon, title, subtitle, color = 'indigo', children, defaultOpen = true }:
    { icon: React.ReactNode; title: string; subtitle?: string; color?: string; children: React.ReactNode; defaultOpen?: boolean }) {
    const [open, setOpen] = useState(defaultOpen);
    const colors: Record<string, string> = {
        indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
        amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
        rose: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
        sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
        slate: 'bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-slate-400',
    };
    return (
        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
            <button type="button" onClick={() => setOpen(o => !o)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                <div className="flex items-center gap-3">
                    <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', colors[color])}>
                        {icon}
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-bold text-slate-800 dark:text-white">{title}</p>
                        {subtitle && <p className="text-[10px] text-slate-400 mt-0.5">{subtitle}</p>}
                    </div>
                </div>
                {open ? <ChevronUp size={15} className="text-slate-400" /> : <ChevronDown size={15} className="text-slate-400" />}
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <div key="content">
                        <div className="px-6 pb-6 pt-1 border-t border-slate-100 dark:border-neutral-800">
                            {children}
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

const Grid = ({ children }: { children: React.ReactNode }) =>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">{children}</div>;

// ─── Main Component ────────────────────────────────────────────────────────────
export default function EditCustomer({ customer, onBack, onSave }: Props) {
    const [saved, setSaved] = useState(false);

    /* ── Personal Information ── */
    const [personal, setPersonal] = useState({
        fullName: customer.name,
        dob: '1985-03-14',
        gender: 'Male',
        fatherName: 'Rajesh Kumar',
        motherName: 'Sunita Kumar',
        maritalStatus: 'Married',
        spouseName: 'Priya Kumar',
        nationality: 'Indian',
        religion: '',
        category: 'General',
    });

    /* ── Contact Information ── */
    const [contact, setContact] = useState({
        mobile: '+91 98765 43210',
        alternateMobile: '+91 91234 56789',
        email: `${customer.name.toLowerCase().split(' ')[0]}@gmail.com`,
        alternateEmail: '',
        preferredContact: 'Mobile',
    });

    /* ── Permanent Address ── */
    const [permAddr, setPermAddr] = useState({
        line1: '42, Greenwood Society',
        line2: 'Bandra West',
        landmark: 'Near Linking Road',
        city: customer.city,
        state: 'Maharashtra',
        pincode: '400050',
        country: 'India',
    });

    /* ── Communication Address ── */
    const [sameAsPermAddr, setSameAsPermAddr] = useState(true);
    const [commAddr, setCommAddr] = useState({ ...permAddr });

    /* ── Identity Documents ── */
    const [identity, setIdentity] = useState({
        aadhaarNo: '2345 6789 0123',
        panNo: 'ABCDE1234F',
        passportNo: 'P1234567',
        passportExpiry: '2030-06-15',
        voterIdNo: 'MH/01/234/567890',
        drivingLicenseNo: 'MH01 20150012345',
        drivingLicenseExpiry: '2028-03-14',
    });

    /* ── Employment & Income ── */
    const [employment, setEmployment] = useState({
        occupation: customer.type === 'Corporate' ? 'Business Owner' : 'Salaried Professional',
        employer: customer.type === 'Corporate' ? customer.name + ' Pvt. Ltd.' : 'Infosys Technologies Ltd.',
        designation: customer.type === 'Corporate' ? 'Director' : 'Senior Manager',
        employerAddress: 'MIDC, Andheri East, Mumbai',
        yearsAtJob: '6',
        annualIncome: customer.balance > 1000000 ? '2500000' : '800000',
        incomeSource: 'Salary',
        otherIncomeSource: '',
        itr: 'Filed',
        taxBracket: '30%',
    });

    /* ── Banking Profile ── */
    const [banking, setBanking] = useState({
        segment: customer.segment,
        subSegment: '',
        status: customer.status,
        accountOpenDate: customer.joinDate,
        manager: customer.manager,
        branchCode: 'FINB001042',
        branchName: 'Main Branch, Mumbai',
        referralCode: '',
        nomineeRelation: 'Spouse',
        nomineeName: 'Priya Kumar',
        nomineeContact: '+91 91234 56789',
    });

    /* ── KYC & Compliance ── */
    const [kyc, setKyc] = useState({
        kycStatus: customer.kycStatus,
        kycDate: '2024-01-12',
        risk: customer.risk,
        pep: 'No',
        aml: 'Cleared',
        fatf: 'No',
        cibilScore: customer.risk === 'low' ? '784' : customer.risk === 'medium' ? '692' : '621',
        cibilDate: '2025-02-28',
    });

    /* ── Internal Notes ── */
    const [notes, setNotes] = useState({ internal: '', flag: 'None', watchlist: false });

    const set = (setter: React.Dispatch<React.SetStateAction<any>>) =>
        (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
            setter((prev: any) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...customer, name: personal.fullName, city: permAddr.city, segment: banking.segment, manager: banking.manager, status: banking.status as any, risk: kyc.risk, kycStatus: kyc.kycStatus });
        setSaved(true);
        setTimeout(() => { setSaved(false); onBack(); }, 1400);
    };

    return (
        <div className="space-y-4 pb-12">

            {/* ── Page Header ───────────────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button type="button" onClick={onBack}
                        className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                        <ArrowLeft size={15} />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Customer Management</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Edit Customer Profile</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <Hash size={12} />{customer.id}
                    </div>
                    <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold',
                        kyc.kycStatus === 'verified' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                            kyc.kycStatus === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' :
                                'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400')}>
                        <Shield size={10} /> KYC {kyc.kycStatus}
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">

                {/* ══ 1. Personal Information ════════════════════════════════════ */}
                <Section icon={<User size={16} />} title="Personal Information" subtitle="Basic demographic & identification details" color="indigo">
                    <Grid>
                        <FF label="Full Legal Name" required>
                            <input className={inputCls} value={personal.fullName} onChange={e => setPersonal(p => ({ ...p, fullName: e.target.value }))} required />
                        </FF>
                        <FF label="Date of Birth" required>
                            <input type="date" className={inputCls} value={personal.dob} onChange={set(setPersonal)('dob')} />
                        </FF>
                        <FF label="Gender">
                            <select className={selectCls} value={personal.gender} onChange={set(setPersonal)('gender')}>
                                {['Male', 'Female', 'Third Gender', 'Prefer not to say'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="Father's Name">
                            <input className={inputCls} value={personal.fatherName} onChange={set(setPersonal)('fatherName')} placeholder="Full name" />
                        </FF>
                        <FF label="Mother's Name">
                            <input className={inputCls} value={personal.motherName} onChange={set(setPersonal)('motherName')} placeholder="Full name" />
                        </FF>
                        <FF label="Marital Status">
                            <select className={selectCls} value={personal.maritalStatus} onChange={set(setPersonal)('maritalStatus')}>
                                {['Single', 'Married', 'Divorced', 'Widowed'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        {personal.maritalStatus === 'Married' && (
                            <FF label="Spouse Name">
                                <input className={inputCls} value={personal.spouseName} onChange={set(setPersonal)('spouseName')} />
                            </FF>
                        )}
                        <FF label="Nationality">
                            <select className={selectCls} value={personal.nationality} onChange={set(setPersonal)('nationality')}>
                                {['Indian', 'NRI', 'OCI', 'Foreign National'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="Category">
                            <select className={selectCls} value={personal.category} onChange={set(setPersonal)('category')}>
                                {['General', 'OBC', 'SC', 'ST', 'Minority', 'EWS'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                    </Grid>
                </Section>

                {/* ══ 2. Contact Information ═════════════════════════════════════ */}
                <Section icon={<Phone size={16} />} title="Contact Information" subtitle="Phone, email and communication preferences" color="sky">
                    <Grid>
                        <FF label="Primary Mobile" required>
                            <input className={inputCls} value={contact.mobile} onChange={set(setContact)('mobile')} type="tel" />
                        </FF>
                        <FF label="Alternate Mobile">
                            <input className={inputCls} value={contact.alternateMobile} onChange={set(setContact)('alternateMobile')} type="tel" />
                        </FF>
                        <FF label="Primary Email" required>
                            <input className={inputCls} value={contact.email} onChange={set(setContact)('email')} type="email" />
                        </FF>
                        <FF label="Alternate Email">
                            <input className={inputCls} value={contact.alternateEmail} onChange={set(setContact)('alternateEmail')} type="email" placeholder="Optional" />
                        </FF>
                        <FF label="Preferred Contact Mode">
                            <select className={selectCls} value={contact.preferredContact} onChange={set(setContact)('preferredContact')}>
                                {['Mobile', 'Email', 'SMS', 'WhatsApp', 'Branch Visit'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                    </Grid>
                </Section>

                {/* ══ 3. Address Details ═════════════════════════════════════════ */}
                <Section icon={<MapPin size={16} />} title="Address Details" subtitle="Permanent and communication address" color="emerald">
                    <div className="mt-4">
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Permanent Address</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <FF label="Address Line 1" required span="2">
                                <input className={inputCls} value={permAddr.line1} onChange={set(setPermAddr)('line1')} placeholder="House/Flat No., Building, Street" />
                            </FF>
                            <FF label="Address Line 2">
                                <input className={inputCls} value={permAddr.line2} onChange={set(setPermAddr)('line2')} placeholder="Area, Colony" />
                            </FF>
                            <FF label="Landmark">
                                <input className={inputCls} value={permAddr.landmark} onChange={set(setPermAddr)('landmark')} placeholder="Near..." />
                            </FF>
                            <FF label="City" required>
                                <input className={inputCls} value={permAddr.city} onChange={set(setPermAddr)('city')} />
                            </FF>
                            <FF label="State" required>
                                <select className={selectCls} value={permAddr.state} onChange={set(setPermAddr)('state')}>
                                    {['Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other'].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </FF>
                            <FF label="PIN Code" required>
                                <input className={inputCls} value={permAddr.pincode} onChange={set(setPermAddr)('pincode')} maxLength={6} />
                            </FF>
                            <FF label="Country">
                                <select className={selectCls} value={permAddr.country} onChange={set(setPermAddr)('country')}>
                                    {['India', 'UAE', 'UK', 'USA', 'Singapore', 'Other'].map(c => <option key={c}>{c}</option>)}
                                </select>
                            </FF>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Communication / Current Address</p>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={sameAsPermAddr} onChange={e => setSameAsPermAddr(e.target.checked)} className="accent-indigo-600 w-3.5 h-3.5" />
                                <span className="text-xs text-slate-500 dark:text-slate-400">Same as permanent address</span>
                            </label>
                        </div>
                        {!sameAsPermAddr && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <FF label="Address Line 1" span="2"><input className={inputCls} value={commAddr.line1} onChange={set(setCommAddr)('line1')} /></FF>
                                <FF label="Address Line 2"><input className={inputCls} value={commAddr.line2} onChange={set(setCommAddr)('line2')} /></FF>
                                <FF label="City"><input className={inputCls} value={commAddr.city} onChange={set(setCommAddr)('city')} /></FF>
                                <FF label="State"><select className={selectCls} value={commAddr.state} onChange={set(setCommAddr)('state')}>{['Maharashtra', 'Delhi', 'Karnataka', 'Gujarat', 'Other'].map(s => <option key={s}>{s}</option>)}</select></FF>
                                <FF label="PIN Code"><input className={inputCls} value={commAddr.pincode} onChange={set(setCommAddr)('pincode')} maxLength={6} /></FF>
                            </div>
                        )}
                    </div>
                </Section>

                {/* ══ 4. Identity Documents ══════════════════════════════════════ */}
                <Section icon={<CreditCard size={16} />} title="Identity Documents" subtitle="Government-issued identity proofs on file" color="amber">
                    <Grid>
                        <FF label="Aadhaar Number">
                            <div className="relative"><input className={inputCls} value={identity.aadhaarNo} onChange={set(setIdentity)('aadhaarNo')} maxLength={14} placeholder="XXXX XXXX XXXX" /><Lock size={11} className="absolute right-3 top-3 text-slate-300" /></div>
                        </FF>
                        <FF label="PAN Number" required>
                            <div className="relative"><input className={cn(inputCls, 'uppercase')} value={identity.panNo} onChange={set(setIdentity)('panNo')} maxLength={10} placeholder="ABCDE1234F" /><Lock size={11} className="absolute right-3 top-3 text-slate-300" /></div>
                        </FF>
                        <FF label="Passport Number">
                            <input className={inputCls} value={identity.passportNo} onChange={set(setIdentity)('passportNo')} placeholder="Optional" />
                        </FF>
                        <FF label="Passport Expiry">
                            <input type="date" className={inputCls} value={identity.passportExpiry} onChange={set(setIdentity)('passportExpiry')} />
                        </FF>
                        <FF label="Voter ID Number">
                            <input className={inputCls} value={identity.voterIdNo} onChange={set(setIdentity)('voterIdNo')} placeholder="Optional" />
                        </FF>
                        <FF label="Driving License No.">
                            <input className={inputCls} value={identity.drivingLicenseNo} onChange={set(setIdentity)('drivingLicenseNo')} placeholder="Optional" />
                        </FF>
                    </Grid>
                </Section>

                {/* ══ 5. Employment & Income ═════════════════════════════════════ */}
                <Section icon={<Briefcase size={16} />} title="Employment & Income" subtitle="Occupation, employer and income details" color="rose">
                    <Grid>
                        <FF label="Occupation" required>
                            <select className={selectCls} value={employment.occupation} onChange={set(setEmployment)('occupation')}>
                                {['Salaried Professional', 'Business Owner', 'Self Employed', 'Doctor', 'Lawyer', 'CA/CS', 'Retired', 'Student', 'Homemaker', 'Other'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="Employer / Business Name">
                            <input className={inputCls} value={employment.employer} onChange={set(setEmployment)('employer')} />
                        </FF>
                        <FF label="Designation">
                            <input className={inputCls} value={employment.designation} onChange={set(setEmployment)('designation')} />
                        </FF>
                        <FF label="Years at Current Job">
                            <input className={inputCls} value={employment.yearsAtJob} onChange={set(setEmployment)('yearsAtJob')} type="number" min={0} max={50} />
                        </FF>
                        <FF label="Annual Income (₹)">
                            <input className={inputCls} value={employment.annualIncome} onChange={set(setEmployment)('annualIncome')} type="number" placeholder="e.g. 2500000" />
                        </FF>
                        <FF label="Primary Income Source">
                            <select className={selectCls} value={employment.incomeSource} onChange={set(setEmployment)('incomeSource')}>
                                {['Salary', 'Business Profit', 'Rental Income', 'Agriculture', 'Pension', 'Investments', 'Other'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="ITR Filed">
                            <select className={selectCls} value={employment.itr} onChange={set(setEmployment)('itr')}>
                                {['Filed', 'Not Filed', 'Exempted'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="Tax Bracket">
                            <select className={selectCls} value={employment.taxBracket} onChange={set(setEmployment)('taxBracket')}>
                                {['Nil', '5%', '10%', '15%', '20%', '30%'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </FF>
                        <FF label="Employer Address" span="full">
                            <input className={inputCls} value={employment.employerAddress} onChange={set(setEmployment)('employerAddress')} />
                        </FF>
                    </Grid>
                </Section>

                {/* ══ 6. Banking Profile ═════════════════════════════════════════ */}
                <Section icon={<Landmark size={16} />} title="Banking Profile" subtitle="Segment, RM assignment, nominee and branch" color="slate">
                    <Grid>
                        <FF label="Customer Segment" required>
                            <select className={selectCls} value={banking.segment} onChange={set(setBanking)('segment')}>
                                {['Retail', 'HNI', 'Corporate', 'SME', 'NRI', 'Priority', 'Ultra HNI'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </FF>
                        <FF label="Account Status" required>
                            <select className={selectCls} value={banking.status} onChange={set(setBanking)('status')}>
                                {['active', 'dormant', 'new', 'suspended', 'frozen', 'closed'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </FF>
                        <FF label="Relationship Manager">
                            <select className={selectCls} value={banking.manager} onChange={set(setBanking)('manager')}>
                                {['Priya N.', 'Kiran M.', 'Amit S.', 'Sundar P.', 'Karthik I.', 'Viral M.', 'Rajan P.', 'Deepa R.'].map(m => <option key={m}>{m}</option>)}
                            </select>
                        </FF>
                        <FF label="Branch">
                            <input className={inputCls} value={banking.branchName} onChange={set(setBanking)('branchName')} />
                        </FF>
                        <FF label="Branch Code">
                            <input className={inputCls} value={banking.branchCode} onChange={set(setBanking)('branchCode')} />
                        </FF>
                        <FF label="Account Open Date">
                            <input type="date" className={inputCls} value={banking.accountOpenDate} onChange={set(setBanking)('accountOpenDate')} />
                        </FF>
                        <FF label="Nominee Name">
                            <input className={inputCls} value={banking.nomineeName} onChange={set(setBanking)('nomineeName')} />
                        </FF>
                        <FF label="Nominee Relation">
                            <select className={selectCls} value={banking.nomineeRelation} onChange={set(setBanking)('nomineeRelation')}>
                                {['Spouse', 'Son', 'Daughter', 'Father', 'Mother', 'Sibling', 'Other'].map(r => <option key={r}>{r}</option>)}
                            </select>
                        </FF>
                        <FF label="Nominee Contact">
                            <input className={inputCls} value={banking.nomineeContact} onChange={set(setBanking)('nomineeContact')} type="tel" />
                        </FF>
                        <FF label="Referral Code">
                            <input className={inputCls} value={banking.referralCode} onChange={set(setBanking)('referralCode')} placeholder="Optional" />
                        </FF>
                    </Grid>
                </Section>

                {/* ══ 7. KYC & Compliance ════════════════════════════════════════ */}
                <Section icon={<Shield size={16} />} title="KYC & Compliance" subtitle="Risk classification, AML, FATF and CIBIL" color="rose">
                    <Grid>
                        <FF label="KYC Status" required>
                            <select className={selectCls} value={kyc.kycStatus} onChange={set(setKyc)('kycStatus')}>
                                {['verified', 'pending', 'rejected', 're-kyc required'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </FF>
                        <FF label="KYC Date">
                            <input type="date" className={inputCls} value={kyc.kycDate} onChange={set(setKyc)('kycDate')} />
                        </FF>
                        <FF label="Risk Category">
                            <select className={selectCls} value={kyc.risk} onChange={set(setKyc)('risk')}>
                                {['low', 'medium', 'high', 'very high'].map(r => <option key={r}>{r}</option>)}
                            </select>
                        </FF>
                        <FF label="PEP Status">
                            <select className={selectCls} value={kyc.pep} onChange={set(setKyc)('pep')}>
                                {['No', 'Yes — Domestic', 'Yes — Foreign', 'Close Associate'].map(p => <option key={p}>{p}</option>)}
                            </select>
                        </FF>
                        <FF label="AML Screening">
                            <select className={selectCls} value={kyc.aml} onChange={set(setKyc)('aml')}>
                                {['Cleared', 'Flagged — Review', 'Blocked'].map(a => <option key={a}>{a}</option>)}
                            </select>
                        </FF>
                        <FF label="FATF High-Risk Country">
                            <select className={selectCls} value={kyc.fatf} onChange={set(setKyc)('fatf')}>
                                {['No', 'Yes'].map(f => <option key={f}>{f}</option>)}
                            </select>
                        </FF>
                        <FF label="CIBIL Score">
                            <input className={inputCls} value={kyc.cibilScore} onChange={set(setKyc)('cibilScore')} type="number" min={300} max={900} />
                        </FF>
                        <FF label="CIBIL Last Checked">
                            <input type="date" className={inputCls} value={kyc.cibilDate} onChange={set(setKyc)('cibilDate')} />
                        </FF>
                    </Grid>
                    {(kyc.pep !== 'No' || kyc.aml !== 'Cleared' || kyc.fatf === 'Yes') && (
                        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-900/10">
                            <AlertTriangle size={14} className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-amber-800 dark:text-amber-300">
                                Compliance flag detected. This customer profile requires enhanced due diligence (EDD) review before update is saved.
                            </p>
                        </div>
                    )}
                </Section>

                {/* ══ 8. Internal Remarks ════════════════════════════════════════ */}
                <Section icon={<FileText size={16} />} title="Internal Remarks & Flags" subtitle="For branch staff only — not visible to customer" color="slate" defaultOpen={false}>
                    <div className="mt-4 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FF label="Internal Flag">
                                <select className={selectCls} value={notes.flag} onChange={e => setNotes(n => ({ ...n, flag: e.target.value }))}>
                                    {['None', 'VIP Customer', 'Fraud Watch', 'Collection Follow-up', 'Legal Notice', 'Document Pending', 'Deceased'].map(f => <option key={f}>{f}</option>)}
                                </select>
                            </FF>
                            <FF label="Watchlist">
                                <div className="flex items-center gap-3 mt-1">
                                    {['No', 'Yes'].map(v => (
                                        <label key={v} className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="watchlist" value={v} checked={(notes.watchlist ? 'Yes' : 'No') === v}
                                                onChange={() => setNotes(n => ({ ...n, watchlist: v === 'Yes' }))} className="accent-indigo-600" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{v}</span>
                                        </label>
                                    ))}
                                </div>
                            </FF>
                        </div>
                        <FF label="Internal Notes" span="full">
                            <textarea rows={3} className={cn(inputCls, 'resize-none')}
                                placeholder="Add any internal notes (branch staff only, not shared with customer)..."
                                value={notes.internal} onChange={e => setNotes(n => ({ ...n, internal: e.target.value }))} />
                        </FF>
                    </div>
                </Section>

                {/* ── Actions ────────────────────────────────────────────────── */}
                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Ready to update?</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">All changes will be audit-logged with your operator ID and timestamp.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={onBack}
                            className="px-5 py-2.5 text-sm font-medium rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            Discard
                        </button>
                        <button type="submit"
                            className={cn('flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-sm',
                                saved ? 'bg-emerald-600 text-white shadow-emerald-200 dark:shadow-none scale-95' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 dark:shadow-none')}>
                            {saved ? <Check size={15} /> : <Save size={15} />}
                            {saved ? 'Saved!' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
