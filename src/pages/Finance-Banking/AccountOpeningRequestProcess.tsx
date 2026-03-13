import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ArrowRight, CheckCircle2, FileText, User,
    Shield, ClipboardList, Send, Upload, AlertTriangle,
    PiggyBank, Building2, Lock, Briefcase, GraduationCap,
    Star, Globe, Users, X, Info, Calendar, MapPin,
    ShieldCheck, Clock, XCircle, Eye, Edit3
} from 'lucide-react';

// ─── Shared Request type (mirrors AccountOpeningRequests.tsx) ─────────────────
export interface AccountRequest {
    id: string; applicantName: string; applicantType: 'Individual' | 'Corporate';
    accountType: string; submittedDate: string; submittedTime: string;
    status: string; risk: string; kycStatus: string; branch: string;
    rm: string; documentScore: number; estimatedBalance: number;
    rejectionReason?: string; daysOpen: number;
}

// ─── Types ─────────────────────────────────────────────────────────────────────
type AccountType = 'Savings' | 'Current' | 'Fixed Deposit' | 'Salary' | 'Student' | 'Senior Citizen' | 'NRI' | 'Joint';
type RiskRating = 'Low' | 'Medium' | 'High';

interface Step { id: number; title: string; icon: React.ReactNode; }

// ─── Constants ─────────────────────────────────────────────────────────────────
const STEPS: Step[] = [
    { id: 1, title: 'Account Type', icon: <ClipboardList size={16} /> },
    { id: 2, title: 'Applicant Info', icon: <User size={16} /> },
    { id: 3, title: 'Documents', icon: <FileText size={16} /> },
    { id: 4, title: 'Compliance', icon: <Shield size={16} /> },
    { id: 5, title: 'Review & Submit', icon: <Send size={16} /> },
];

const ACCOUNT_TYPES: { type: AccountType; icon: React.ReactNode; color: string; lite: string; border: string; desc: string }[] = [
    { type: 'Savings', icon: <PiggyBank size={22} />, color: 'text-indigo-600 dark:text-indigo-400', lite: 'bg-indigo-50 dark:bg-indigo-900/20', border: 'border-indigo-200 dark:border-indigo-800', desc: 'Personal savings with interest' },
    { type: 'Current', icon: <Building2 size={22} />, color: 'text-sky-600 dark:text-sky-400', lite: 'bg-sky-50 dark:bg-sky-900/20', border: 'border-sky-200 dark:border-sky-800', desc: 'Business / high-transaction' },
    { type: 'Fixed Deposit', icon: <Lock size={22} />, color: 'text-amber-600 dark:text-amber-400', lite: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', desc: 'Guaranteed lump-sum returns' },
    { type: 'Salary', icon: <Briefcase size={22} />, color: 'text-emerald-600 dark:text-emerald-400', lite: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800', desc: 'Zero-balance for employees' },
    { type: 'Student', icon: <GraduationCap size={22} />, color: 'text-violet-600 dark:text-violet-400', lite: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-800', desc: 'Simplified banking for students' },
    { type: 'Senior Citizen', icon: <Star size={22} />, color: 'text-rose-600 dark:text-rose-400', lite: 'bg-rose-50 dark:bg-rose-900/20', border: 'border-rose-200 dark:border-rose-800', desc: 'Enhanced benefits for 60+' },
    { type: 'NRI', icon: <Globe size={22} />, color: 'text-teal-600 dark:text-teal-400', lite: 'bg-teal-50 dark:bg-teal-900/20', border: 'border-teal-200 dark:border-teal-800', desc: 'NRE / NRO / FCNR accounts' },
    { type: 'Joint', icon: <Users size={22} />, color: 'text-orange-600 dark:text-orange-400', lite: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', desc: 'Shared account (2–4 holders)' },
];

const REQUIRED_DOCS: Record<AccountType, string[]> = {
    'Savings': ['Passport-size Photo (2)', 'Govt. Photo ID (Aadhaar/PAN/Passport)', 'Address Proof (≤3 months)', 'PAN Card'],
    'Current': ['Photo (all signatories)', 'Business Registration Certificate', 'GST Registration', 'Audited Financials'],
    'Fixed Deposit': ['Linked Account Details', 'PAN Card', 'Form 15G / 15H (if applicable)', 'Source of Funds Declaration'],
    'Salary': ['Employee ID / Offer Letter', 'Company ID Card', 'PAN Card', 'Address Proof'],
    'Student': ['Student ID Card', 'Enrollment Certificate', 'Address Proof (parent OK)', 'Guardian ID (if <18)'],
    'Senior Citizen': ['Proof of Age (passport/birth cert)', 'PAN Card', 'Form 15H', 'Pension Card (if applicable)'],
    'NRI': ['Valid Indian Passport', 'Valid Visa / Residency Permit', 'Overseas Address Proof', 'PAN Card', 'FATCA / CRS Form'],
    'Joint': ['ID Proof (all holders)', 'Address Proof (all holders)', 'PAN (all holders)', 'Joint Application Form'],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
            </label>
            {children}
        </div>
    );
}

const inputCls = "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 focus:border-indigo-400 transition-all";
const selectCls = cn(inputCls, "cursor-pointer appearance-none");

// ─── Status config ───────────────────────────────────────────────────────────
const ST: Record<string, { dot: string; badge: string }> = {
    'Pending': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'Under Review': { dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' },
    'Approved': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Rejected': { dot: 'bg-rose-500', badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' },
    'Action Required': { dot: 'bg-orange-500', badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' },
    'On Hold': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400' },
};
const RISK: Record<string, string> = {
    'Low': 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
    'Medium': 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20',
    'High': 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20',
};

function fmt(n: number) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

// ─── Read-Only Detail View ────────────────────────────────────────────────────
function RequestDetail({ req, onBack }: { req: AccountRequest; onBack: () => void }) {
    const [status, setStatus] = useState(req.status);
    const [action, setAction] = useState<'approve' | 'reject' | 'hold' | 'unhold' | null>(null);
    const [done, setDone] = useState(false);
    const [doneType, setDoneType] = useState<'approve' | 'reject' | 'hold' | 'unhold'>('approve');
    const [checks, setChecks] = useState({ kyc: false, aml: false, docs: false, funds: false, risk: false });
    const allChecked = Object.values(checks).every(Boolean);
    const [rejectReason, setRejectReason] = useState('');
    const [rejectRemark, setRejectRemark] = useState('');
    const [holdReason, setHoldReason] = useState('');
    const [holdDays, setHoldDays] = useState('7');
    const [unholdNote, setUnholdNote] = useState('');

    const st = ST[status] ?? { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600' };
    const docs = REQUIRED_DOCS[req.accountType as keyof typeof REQUIRED_DOCS] ?? [];
    const scoreColor = req.documentScore >= 85 ? '#10b981' : req.documentScore >= 60 ? '#f59e0b' : '#ef4444';
    const generatedAccNo = `SB${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const handleConfirm = (type: 'approve' | 'reject' | 'hold' | 'unhold') => {
        setDoneType(type);
        setStatus(type === 'approve' ? 'Approved' : type === 'reject' ? 'Rejected' : type === 'hold' ? 'On Hold' : 'Under Review');
        setAction(null); setDone(true);
    };

    // ── Done Screen ──────────────────────────────────────────────────────────────
    if (done) {
        const cfg = {
            approve: { bg: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20', icon: <CheckCircle2 size={36} className="text-emerald-500" />, title: 'Application Approved!', sub: 'Account created. Activation email sent to applicant.', detail: `Account No: ${generatedAccNo}`, btn: 'bg-emerald-600 hover:bg-emerald-700' },
            reject: { bg: 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20', icon: <XCircle size={36} className="text-rose-500" />, title: 'Application Rejected', sub: 'Applicant notified via SMS & email.', detail: `Reason: ${rejectReason}`, btn: 'bg-rose-600 hover:bg-rose-700' },
            hold: { bg: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20', icon: <Clock size={36} className="text-amber-500" />, title: 'Application On Hold', sub: `Placed on hold for ${holdDays} days. SLA paused.`, detail: `Reason: ${holdReason}`, btn: 'bg-amber-500 hover:bg-amber-600' },
            unhold: { bg: 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20', icon: <CheckCircle2 size={36} className="text-indigo-500" />, title: 'Hold Released!', sub: 'Application returned to Under Review queue.', detail: `Note: ${unholdNote || 'Resolved and released'}`, btn: 'bg-indigo-600 hover:bg-indigo-700' },
        }[doneType];
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div {...fade(0)} className="text-center max-w-sm mx-auto px-4">
                    <div
                        className={cn('w-20 h-20 rounded-full border-4 flex items-center justify-center mx-auto mb-5', cfg.bg)}>
                        {cfg.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{cfg.title}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">{cfg.sub}</p>
                    <div className="bg-slate-50 dark:bg-neutral-800 rounded-2xl p-4 mb-6 text-left space-y-2">
                        {[['Request ID', req.id], ['Applicant', req.applicantName], [cfg.detail.split(':')[0], cfg.detail.split(':')[1]?.trim()]].map(([l, v]) => (
                            <div key={l} className="flex justify-between text-xs"><span className="text-slate-400">{l}</span><span className="font-bold text-slate-800 dark:text-white">{v}</span></div>
                        ))}
                    </div>
                    <div className="flex gap-3 justify-center">
                        <button onClick={onBack} className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">← Back to List</button>
                        <button onClick={() => setDone(false)} className={cn('px-5 py-2.5 text-sm font-bold rounded-xl text-white transition-colors', cfg.btn)}>View Request</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">
            {/* ── Header ───────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
                        <ArrowLeft size={15} className="text-slate-600 dark:text-slate-300" />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Account Management → Account Opening Requests</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Request Detail — {req.id}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold', st.badge)}>
                        <div className={cn('w-2 h-2 rounded-full', st.dot)} />{status}
                    </div>
                    {(status === 'Pending' || status === 'Under Review' || status === 'Action Required') && (<>
                        <button onClick={() => setAction('approve')} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"><CheckCircle2 size={13} /> Approve</button>
                        <button onClick={() => setAction('hold')} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors"><Clock size={13} /> Hold</button>
                        <button onClick={() => setAction('reject')} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-500 hover:bg-rose-600 text-white transition-colors"><XCircle size={13} /> Reject</button>
                    </>)}
                    {status === 'On Hold' && (
                        <button onClick={() => setAction('unhold')} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"><CheckCircle2 size={13} /> Release Hold</button>
                    )}
                </div>
            </div>

            {/* ── Action Panels ────────────────────────────────────────────── */}
            <AnimatePresence>
                {action === 'approve' && (
                    <div key="ap"
                        className="bg-white dark:bg-neutral-900 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800 shadow-lg p-6 space-y-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center"><CheckCircle2 size={20} className="text-emerald-600" /></div>
                                <div><h3 className="text-sm font-bold text-slate-900 dark:text-white">Approval Checklist</h3><p className="text-xs text-slate-400 mt-0.5">All items must be verified before approving</p></div>
                            </div>
                            <button onClick={() => setAction(null)} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"><X size={14} /></button>
                        </div>
                        <div className="space-y-2">
                            {([
                                { k: 'kyc' as const, label: 'KYC documents verified and originals sighted', sub: `Current: ${req.kycStatus}` },
                                { k: 'aml' as const, label: 'AML / sanctions screening completed — No match found', sub: `Risk: ${req.risk}` },
                                { k: 'docs' as const, label: 'All required documents complete and valid', sub: `Score: ${req.documentScore}%` },
                                { k: 'funds' as const, label: 'Source of funds confirmed and initial deposit received', sub: `Est: ${fmt(req.estimatedBalance)}` },
                                { k: 'risk' as const, label: 'Risk rating assigned and compliance sign-off obtained', sub: req.risk === 'High' ? '⚠️ High risk — requires 2nd approver' : '✓ Standard approval' },
                            ]).map(item => (
                                <label key={item.k} onClick={() => setChecks(c => ({ ...c, [item.k]: !c[item.k] }))}
                                    className={cn('flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all',
                                        checks[item.k] ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800' : 'bg-slate-50 dark:bg-neutral-800/50 border-slate-100 dark:border-neutral-700 hover:border-emerald-200')}>
                                    <div className={cn('w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all',
                                        checks[item.k] ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300 dark:border-neutral-600')}>
                                        {checks[item.k] && <CheckCircle2 size={12} className="text-white" />}
                                    </div>
                                    <div className="flex-1"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{item.label}</p><p className="text-[10px] text-slate-400 mt-0.5">{item.sub}</p></div>
                                </label>
                            ))}
                        </div>
                        {!allChecked && <p className="text-[11px] text-amber-600 dark:text-amber-400 flex items-center gap-1.5"><AlertTriangle size={12} /> Complete all checklist items to enable approval</p>}
                        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <button onClick={() => setAction(null)} className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">Cancel</button>
                            <button onClick={() => allChecked && handleConfirm('approve')} disabled={!allChecked}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors">
                                <CheckCircle2 size={14} /> Confirm Approval — Create Account
                            </button>
                        </div>
                    </div>
                )}
                {action === 'reject' && (
                    <div key="rj"
                        className="bg-white dark:bg-neutral-900 rounded-2xl border-2 border-rose-200 dark:border-rose-800 shadow-lg p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center"><XCircle size={20} className="text-rose-600" /></div>
                                <div><h3 className="text-sm font-bold text-slate-900 dark:text-white">Reject Application</h3><p className="text-xs text-slate-400 mt-0.5">Applicant will be notified via SMS & email</p></div>
                            </div>
                            <button onClick={() => setAction(null)} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"><X size={14} /></button>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Rejection Reason <span className="text-rose-500">*</span></label>
                            <select value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400/40 transition-all">
                                <option value="">Select reason...</option>
                                {['KYC Document Mismatch', 'Incomplete Application', 'AML / Fraud Suspicion', 'Invalid Address Proof', 'Low CIBIL Score', 'Duplicate Application', 'PEP Screening Failed', 'Sanctioned Entity', 'Other'].map(r => <option key={r}>{r}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Detailed Remarks <span className="text-rose-500">*</span></label>
                            <textarea rows={4} value={rejectRemark} onChange={e => setRejectRemark(e.target.value)}
                                placeholder="Enter detailed reasons for rejection. This will be included in the official rejection notice..."
                                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/40 transition-all resize-none" />
                            <p className="text-[10px] text-slate-400">{rejectRemark.length}/500 characters</p>
                        </div>
                        <div className="flex items-start gap-2 p-3 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/40 rounded-xl">
                            <AlertTriangle size={13} className="text-rose-500 flex-shrink-0 mt-0.5" />
                            <p className="text-[11px] text-rose-600 dark:text-rose-400">The applicant will receive formal rejection notice and may re-apply after 30 days.</p>
                        </div>
                        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <button onClick={() => setAction(null)} className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">Cancel</button>
                            <button onClick={() => rejectReason && rejectRemark && handleConfirm('reject')} disabled={!rejectReason || !rejectRemark}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors">
                                <XCircle size={14} /> Confirm Rejection & Notify Applicant
                            </button>
                        </div>
                    </div>
                )}
                {action === 'hold' && (
                    <div key="hd"
                        className="bg-white dark:bg-neutral-900 rounded-2xl border-2 border-amber-200 dark:border-amber-800 shadow-lg p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center"><Clock size={20} className="text-amber-600" /></div>
                                <div><h3 className="text-sm font-bold text-slate-900 dark:text-white">Put Application on Hold</h3><p className="text-xs text-slate-400 mt-0.5">SLA clock will pause until hold is released</p></div>
                            </div>
                            <button onClick={() => setAction(null)} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"><X size={14} /></button>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Hold Reason <span className="text-rose-500">*</span></label>
                            <select value={holdReason} onChange={e => setHoldReason(e.target.value)}
                                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-400/40 transition-all">
                                <option value="">Select reason...</option>
                                {['Awaiting Additional Documents', 'Pending Senior Approval', 'Applicant Unreachable', 'Technical Issue', 'Compliance Review', 'Fraud Investigation', 'Customer Request', 'Other'].map(r => <option key={r}>{r}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Hold Duration</label>
                            <div className="flex gap-2">
                                {['7', '14', '21', '30'].map(d => (
                                    <button key={d} onClick={() => setHoldDays(d)}
                                        className={cn('flex-1 py-2.5 text-xs font-bold rounded-xl border-2 transition-all',
                                            holdDays === d ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:border-amber-300')}>
                                        {d}d
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p-3.5 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl">
                            <p className="text-[11px] text-amber-700 dark:text-amber-400">📋 <strong>{req.id}</strong> will be held for <strong>{holdDays} days</strong>. RM <strong>{req.rm}</strong> will be notified to follow up.</p>
                        </div>
                        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <button onClick={() => setAction(null)} className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">Cancel</button>
                            <button onClick={() => holdReason && handleConfirm('hold')} disabled={!holdReason}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors">
                                <Clock size={14} /> Confirm Hold — Pause SLA
                            </button>
                        </div>
                    </div>
                )}
                {action === 'unhold' && (
                    <div key="uh"
                        className="bg-white dark:bg-neutral-900 rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 shadow-lg p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center"><CheckCircle2 size={20} className="text-indigo-600" /></div>
                                <div><h3 className="text-sm font-bold text-slate-900 dark:text-white">Release Application Hold</h3><p className="text-xs text-slate-400 mt-0.5">Application will return to Under Review queue</p></div>
                            </div>
                            <button onClick={() => setAction(null)} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"><X size={14} /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 dark:bg-neutral-800/50 rounded-xl">
                            {[['Request ID', req.id], ['Applicant', req.applicantName], ['Account Type', req.accountType], ['Days on Hold', `${req.daysOpen}d`]].map(([l, v]) => (
                                <div key={l}><p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-bold text-slate-800 dark:text-white">{v}</p></div>
                            ))}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Resolution Note <span className="text-rose-500">*</span></label>
                            <textarea rows={3} value={unholdNote} onChange={e => setUnholdNote(e.target.value)}
                                placeholder="Describe how the hold reason was resolved. e.g. 'Documents received and verified. Resuming normal review.'"
                                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all resize-none" />
                        </div>
                        <div className="flex items-start gap-2 p-3 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/40 rounded-xl">
                            <Info size={13} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                            <p className="text-[11px] text-indigo-600 dark:text-indigo-400">SLA timer will resume. RM <strong>{req.rm}</strong> will be notified and application re-enters review queue.</p>
                        </div>
                        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <button onClick={() => setAction(null)} className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">Cancel</button>
                            <button onClick={() => unholdNote && handleConfirm('unhold')} disabled={!unholdNote}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors">
                                <CheckCircle2 size={14} /> Release Hold — Resume Review
                            </button>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* ── KPI Strip ────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Account Type', value: req.accountType, icon: <FileText size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' },
                    { label: 'Est. Deposit', value: fmt(req.estimatedBalance), icon: <ShieldCheck size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
                    { label: 'Days Open', value: `${req.daysOpen}d`, icon: <Clock size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' },
                    { label: 'Doc Score', value: `${req.documentScore}%`, icon: <Eye size={15} />, col: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400' },
                ].map(k => (
                    <div key={k.label} {...fade(0.06)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.label}</p>
                    </div>
                ))}
            </div>

            {/* ── Detail Grid ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.08)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Applicant Information</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[['Full Name', req.applicantName], ['Applicant Type', req.applicantType], ['Submitted Date', req.submittedDate], ['Submitted Time', req.submittedTime], ['Branch', req.branch], ['Relationship Manager', req.rm]].map(([l, v]) => (
                            <div key={l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3">
                                <p className="text-[10px] text-slate-400 font-medium mb-1">{l}</p>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">{v}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 dark:border-neutral-800 grid grid-cols-3 gap-3">
                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3"><p className="text-[10px] text-slate-400 mb-1">Risk Level</p><span className={cn('text-xs font-bold px-2 py-0.5 rounded-lg', RISK[req.risk] ?? 'text-slate-600')}>{req.risk}</span></div>
                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3"><p className="text-[10px] text-slate-400 mb-1">KYC Status</p><p className="text-xs font-bold text-slate-800 dark:text-white">{req.kycStatus}</p></div>
                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3">
                            <p className="text-[10px] text-slate-400 mb-2">Document Score</p>
                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${req.documentScore}%`, backgroundColor: scoreColor }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: scoreColor }}>{req.documentScore}%</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div {...fade(0.10)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Required Documents</p>
                    <div className="space-y-2">
                        {docs.map((doc, i) => {
                            const uploaded = req.documentScore > (i / docs.length) * 100;
                            return (
                                <div key={doc} className={cn('flex items-center gap-2.5 p-2.5 rounded-xl', uploaded ? 'bg-emerald-50 dark:bg-emerald-900/10' : 'bg-slate-50 dark:bg-neutral-800/50')}>
                                    <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0', uploaded ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-slate-200 dark:bg-neutral-700 text-slate-400')}>
                                        {uploaded ? <CheckCircle2 size={12} /> : <FileText size={12} />}
                                    </div>
                                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400 leading-tight">{doc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ── Timeline ─────────────────────────────────────────────────── */}
            <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Processing Timeline</p>
                <div className="flex items-start overflow-x-auto pb-2">
                    {[
                        { label: 'Application Received', date: req.submittedDate, done: true },
                        { label: 'Document Verification', date: req.documentScore > 50 ? req.submittedDate : '—', done: req.documentScore > 50 },
                        { label: 'KYC Screening', date: req.kycStatus === 'Verified' ? req.submittedDate : '—', done: req.kycStatus === 'Verified' },
                        { label: 'Compliance Check', date: req.risk === 'Low' ? req.submittedDate : '—', done: req.risk === 'Low' },
                        { label: 'Account Activated', date: status === 'Approved' ? req.submittedDate : '—', done: status === 'Approved' },
                    ].map((t, i, arr) => (
                        <div key={t.label} className="flex flex-col items-center min-w-[110px] flex-1">
                            <div className="flex items-center w-full">
                                {i > 0 && <div className={cn('flex-1 h-0.5', arr[i - 1].done && t.done ? 'bg-indigo-400' : 'bg-slate-200 dark:bg-neutral-700')} />}
                                <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2', t.done ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-400')}>
                                    {t.done ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                                </div>
                                {i < arr.length - 1 && <div className={cn('flex-1 h-0.5', t.done ? 'bg-indigo-400' : 'bg-slate-200 dark:bg-neutral-700')} />}
                            </div>
                            <p className={cn('text-[10px] font-semibold mt-2 text-center px-1 leading-tight', t.done ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400')}>{t.label}</p>
                            <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{t.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
interface Props { onBack: () => void; request?: AccountRequest; }

export default function AccountOpeningRequestProcess({ onBack, request }: Props) {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [uploadedDocs, setUploadedDocs] = useState<Record<string, boolean>>({});

    // Form state
    const [accountType, setAccountType] = useState<AccountType | ''>('');
    const [variant, setVariant] = useState('');
    const [applicantType, setApplicantType] = useState<'Individual' | 'Corporate'>('Individual');
    const [form, setForm] = useState({
        fullName: '', dob: '', gender: '', mobile: '', email: '',
        aadhaar: '', pan: '', address: '', city: '', pincode: '',
        employerCode: '', empId: '', nominee: '', nomineeRel: '',
        initialDeposit: '', depositMode: 'Cash',
        branch: '', rm: '',
    });
    const [compliance, setCompliance] = useState({
        isPEP: false, isUSPerson: false, hasAMLFlag: false,
        sourceOfFunds: '', riskRating: 'Low' as RiskRating,
        amlDeclared: false, termsAccepted: false,
    });

    const at = ACCOUNT_TYPES.find(a => a.type === accountType);
    const docs = accountType ? REQUIRED_DOCS[accountType] : [];
    const uploadedCount = docs.filter(d => uploadedDocs[d]).length;

    const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setForm(f => ({ ...f, [k]: e.target.value }));

    const canAdvance: Record<number, boolean> = {
        1: !!accountType,
        2: !!form.fullName && !!form.mobile && !!form.pan,
        3: uploadedCount > 0,
        4: compliance.amlDeclared && compliance.termsAccepted && !!compliance.sourceOfFunds,
        5: true,
    };

    const handleSubmit = () => setSubmitted(true);

    // If a request is passed → show read-only detail view (after all hooks)
    if (request) return <RequestDetail req={request} onBack={onBack} />;

    // ── Success Screen ──────────────────────────────────────────────────────────
    if (submitted) {
        const reqId = `REQ-${Math.floor(10000 + Math.random() * 89999)}`;
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div {...fade(0)} className="text-center max-w-sm mx-auto px-4">
                    <div
                        className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border-4 border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto mb-6"
                    >
                        <CheckCircle2 size={36} className="text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request Submitted!</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                        The account opening request has been raised and is now under review.
                    </p>
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-2xl p-4 mb-6">
                        <p className="text-xs text-indigo-500 dark:text-indigo-400 font-medium mb-1">Request ID</p>
                        <p className="text-2xl font-black text-indigo-700 dark:text-indigo-300 tracking-wider">{reqId}</p>
                        <p className="text-xs text-slate-400 mt-1">Account Type: <strong>{accountType}</strong></p>
                        <p className="text-xs text-slate-400">Applicant: <strong>{form.fullName || 'N/A'}</strong></p>
                    </div>
                    <div className="flex gap-3 justify-center">
                        <button onClick={onBack}
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">
                            Back to Dashboard
                        </button>
                        <button onClick={() => { setSubmitted(false); setStep(1); setAccountType(''); setForm({ fullName: '', dob: '', gender: '', mobile: '', email: '', aadhaar: '', pan: '', address: '', city: '', pincode: '', employerCode: '', empId: '', nominee: '', nomineeRel: '', initialDeposit: '', depositMode: 'Cash', branch: '', rm: '' }); setUploadedDocs({}); }}
                            className="px-5 py-2.5 text-sm font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
                            New Request
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex items-center gap-3">
                <button onClick={onBack}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
                    <ArrowLeft size={15} className="text-slate-600 dark:text-slate-300" />
                </button>
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Account Management → Account Opening Requests</p>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">New Account Opening Request</h1>
                </div>
            </div>

            {/* ── Stepper ─────────────────────────────────────────────────── */}
            <div {...fade(0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center justify-between relative">
                    {/* Progress line */}
                    <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-100 dark:bg-neutral-800 mx-8 z-0" />
                    <div
                        className="absolute left-0 top-5 h-0.5 bg-indigo-500 mx-8 z-0"
                    />
                    {STEPS.map(s => {
                        const done = s.id < step;
                        const current = s.id === step;
                        return (
                            <div key={s.id} className="flex flex-col items-center gap-2 z-10">
                                <div className={cn(
                                    'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
                                    done ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none'
                                        : current ? 'bg-white dark:bg-neutral-900 border-2 border-indigo-600 text-indigo-600'
                                            : 'bg-white dark:bg-neutral-900 border-2 border-slate-200 dark:border-neutral-700 text-slate-400'
                                )}>
                                    {done ? <CheckCircle2 size={18} /> : s.icon}
                                </div>
                                <span className={cn('text-[10px] font-semibold hidden sm:block whitespace-nowrap',
                                    current ? 'text-indigo-600 dark:text-indigo-400' : done ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'
                                )}>{s.title}</span>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-4 text-center">
                    <p className="text-xs text-slate-400">Step {step} of {STEPS.length} — <span className="font-semibold text-slate-600 dark:text-slate-300">{STEPS[step - 1].title}</span></p>
                </div>
            </div>

            {/* ── Step Content ─────────────────────────────────────────────── */}
            <AnimatePresence mode="wait">

                {/* STEP 1 – Account Type */}
                {step === 1 && (
                    <div key="s1" {...fade(0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 space-y-5">
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">Select Account Type</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Choose the type of account being requested</p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {ACCOUNT_TYPES.map(a => (
                                <button key={a.type} onClick={() => setAccountType(a.type)}
                                    className={cn(
                                        'p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md group',
                                        accountType === a.type
                                            ? `${a.lite} ${a.border} shadow-md`
                                            : 'bg-white dark:bg-neutral-800/50 border-slate-100 dark:border-neutral-700 hover:border-slate-200'
                                    )}>
                                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', a.lite, a.color)}>
                                        {a.icon}
                                    </div>
                                    <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{a.type}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{a.desc}</p>
                                </button>
                            ))}
                        </div>
                        {accountType && (
                            <div {...fade(0.05)} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-neutral-800">
                                <Field label="Applicant Type" required>
                                    <div className="flex gap-2">
                                        {(['Individual', 'Corporate'] as const).map(t => (
                                            <button key={t} onClick={() => setApplicantType(t)}
                                                className={cn('flex-1 py-2.5 text-xs font-semibold rounded-xl border-2 transition-all',
                                                    applicantType === t
                                                        ? 'bg-indigo-600 border-indigo-600 text-white'
                                                        : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300')}>
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </Field>
                                <Field label="Account Variant">
                                    <select value={variant} onChange={e => setVariant(e.target.value)} className={selectCls}>
                                        <option value="">Select variant...</option>
                                        {accountType === 'Savings' && ['Regular', 'Zero-Balance', 'Premium', "Women's", "Kids'"].map(v => <option key={v}>{v}</option>)}
                                        {accountType === 'Current' && ['Sole Proprietor', 'Partnership', 'Pvt Ltd', 'LLP', 'Trust'].map(v => <option key={v}>{v}</option>)}
                                        {accountType === 'Fixed Deposit' && ['Cumulative', 'Monthly Payout', 'Quarterly Payout'].map(v => <option key={v}>{v}</option>)}
                                        {accountType === 'NRI' && ['NRE', 'NRO', 'FCNR', 'NRE + NRO'].map(v => <option key={v}>{v}</option>)}
                                        {!['Savings', 'Current', 'Fixed Deposit', 'NRI'].includes(accountType) && <option value="Standard">Standard</option>}
                                    </select>
                                </Field>
                            </div>
                        )}
                    </div>
                )}

                {/* STEP 2 – Applicant Info */}
                {step === 2 && (
                    <div key="s2" {...fade(0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 space-y-5">
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">Applicant Information</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Personal details of the primary account holder</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Field label="Full Name" required><input className={inputCls} placeholder="As per Govt. ID" value={form.fullName} onChange={set('fullName')} /></Field>
                            <Field label="Date of Birth" required><input type="date" className={inputCls} value={form.dob} onChange={set('dob')} /></Field>
                            <Field label="Gender">
                                <select className={selectCls} value={form.gender} onChange={set('gender')}>
                                    <option value="">Select...</option>
                                    <option>Male</option><option>Female</option><option>Other</option>
                                </select>
                            </Field>
                            <Field label="Mobile Number" required><input className={inputCls} placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={set('mobile')} /></Field>
                            <Field label="Email Address"><input type="email" className={inputCls} placeholder="applicant@email.com" value={form.email} onChange={set('email')} /></Field>
                            <Field label="PAN Number" required><input className={inputCls} placeholder="ABCDE1234F" value={form.pan} onChange={set('pan')} maxLength={10} /></Field>
                            <Field label="Aadhaar Number"><input className={inputCls} placeholder="XXXX XXXX XXXX" value={form.aadhaar} onChange={set('aadhaar')} maxLength={14} /></Field>
                            <Field label="Initial Deposit (₹)" required><input type="number" className={inputCls} placeholder="0.00" value={form.initialDeposit} onChange={set('initialDeposit')} /></Field>
                            <Field label="Deposit Mode">
                                <select className={selectCls} value={form.depositMode} onChange={set('depositMode')}>
                                    <option>Cash</option><option>Cheque</option><option>NEFT/RTGS</option><option>UPI</option>
                                </select>
                            </Field>
                        </div>
                        <div className="border-t border-slate-100 dark:border-neutral-800 pt-4 space-y-4">
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Address Details</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="sm:col-span-2 lg:col-span-3">
                                    <Field label="Permanent Address"><textarea rows={2} className={cn(inputCls, 'resize-none')} placeholder="Full address..." value={form.address} onChange={set('address')} /></Field>
                                </div>
                                <Field label="City"><input className={inputCls} placeholder="City" value={form.city} onChange={set('city')} /></Field>
                                <Field label="PIN Code"><input className={inputCls} placeholder="6-digit PIN" value={form.pincode} onChange={set('pincode')} maxLength={6} /></Field>
                                <Field label="Assigned Branch">
                                    <select className={selectCls} value={form.branch} onChange={set('branch')}>
                                        <option value="">Select branch...</option>
                                        {['Mumbai Andheri', 'Delhi Connaught Place', 'Bengaluru Koramangala', 'Pune Camp', 'Chennai Anna Salai', 'Hyderabad Banjara Hills'].map(b => <option key={b}>{b}</option>)}
                                    </select>
                                </Field>
                            </div>
                        </div>
                        <div className="border-t border-slate-100 dark:border-neutral-800 pt-4 space-y-4">
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Nominee Details</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Nominee Full Name"><input className={inputCls} placeholder="Nominee name" value={form.nominee} onChange={set('nominee')} /></Field>
                                <Field label="Relationship">
                                    <select className={selectCls} value={form.nomineeRel} onChange={set('nomineeRel')}>
                                        <option value="">Select...</option>
                                        {['Spouse', 'Parent', 'Child', 'Sibling', 'Other'].map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </Field>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3 – Documents */}
                {step === 3 && (
                    <div key="s3" {...fade(0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 space-y-5">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">Document Upload</h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Required for {accountType} account — {uploadedCount} of {docs.length} uploaded</p>
                            </div>
                            <span className={cn('text-xs font-bold px-3 py-1.5 rounded-xl',
                                uploadedCount === docs.length
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                                    : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                {uploadedCount}/{docs.length} Done
                            </span>
                        </div>

                        {/* Progress bar */}
                        <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-indigo-500 rounded-full"
                                animate={{ width: docs.length ? `${(uploadedCount / docs.length) * 100}%` : '0%' }}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {docs.map(doc => {
                                const done = !!uploadedDocs[doc];
                                return (
                                    <div key={doc} className={cn(
                                        'flex items-center gap-3 p-4 rounded-2xl border-2 transition-all',
                                        done
                                            ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800'
                                            : 'bg-slate-50 dark:bg-neutral-800/50 border-slate-100 dark:border-neutral-700'
                                    )}>
                                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                                            done ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-white dark:bg-neutral-700 text-slate-400')}>
                                            {done ? <CheckCircle2 size={18} /> : <FileText size={18} />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={cn('text-xs font-semibold leading-tight truncate', done ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300')}>{doc}</p>
                                            {done && <p className="text-[10px] text-emerald-500 mt-0.5">✓ Uploaded</p>}
                                        </div>
                                        {done ? (
                                            <button onClick={() => setUploadedDocs(d => ({ ...d, [doc]: false }))}
                                                className="w-7 h-7 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                                <X size={14} />
                                            </button>
                                        ) : (
                                            <button onClick={() => setUploadedDocs(d => ({ ...d, [doc]: true }))}
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
                                                <Upload size={11} /> Upload
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl">
                            <Info size={13} className="text-amber-600 flex-shrink-0 mt-0.5" />
                            <p className="text-[11px] text-amber-700 dark:text-amber-400">All documents must be clear, valid and not older than 3 months (address proof). Self-attested copies only.</p>
                        </div>
                    </div>
                )}

                {/* STEP 4 – Compliance */}
                {step === 4 && (
                    <div key="s4" {...fade(0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 space-y-5">
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">Compliance & AML Check</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Mandatory declarations before account activation</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Field label="Source of Funds" required>
                                <select className={selectCls} value={compliance.sourceOfFunds} onChange={e => setCompliance(c => ({ ...c, sourceOfFunds: e.target.value }))}>
                                    <option value="">Select source...</option>
                                    {['Salary / Employment', 'Business Income', 'Investment Returns', 'Pension', 'Inheritance / Gift', 'Property Sale', 'Others'].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </Field>
                            <Field label="Risk Rating">
                                <div className="flex gap-2">
                                    {(['Low', 'Medium', 'High'] as RiskRating[]).map(r => (
                                        <button key={r} onClick={() => setCompliance(c => ({ ...c, riskRating: r }))}
                                            className={cn('flex-1 py-2.5 text-xs font-bold rounded-xl border-2 transition-all',
                                                compliance.riskRating === r
                                                    ? r === 'Low' ? 'bg-emerald-500 border-emerald-500 text-white'
                                                        : r === 'Medium' ? 'bg-amber-500 border-amber-500 text-white'
                                                            : 'bg-rose-500 border-rose-500 text-white'
                                                    : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:border-slate-300')}>
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </Field>
                        </div>

                        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Screening Questions</p>
                            {[
                                { key: 'isPEP', label: 'Is the applicant a Politically Exposed Person (PEP) or related to one?', warn: true },
                                { key: 'isUSPerson', label: 'Is the applicant a US Person (citizen, resident, or taxpayer)?', warn: true },
                                { key: 'hasAMLFlag', label: 'Does the applicant appear on any sanctions / watchlist?', warn: true },
                            ].map(({ key, label, warn }) => {
                                const val = compliance[key as keyof typeof compliance] as boolean;
                                return (
                                    <div key={key} className={cn('flex items-start gap-4 p-3.5 rounded-xl border',
                                        val && warn ? 'bg-rose-50 dark:bg-rose-900/10 border-rose-200 dark:border-rose-800' : 'bg-slate-50 dark:bg-neutral-800/50 border-slate-100 dark:border-neutral-700')}>
                                        <p className="text-xs text-slate-700 dark:text-slate-300 flex-1 leading-relaxed">{label}</p>
                                        <div className="flex gap-2 flex-shrink-0">
                                            {(['Yes', 'No'] as const).map(opt => (
                                                <button key={opt}
                                                    onClick={() => setCompliance(c => ({ ...c, [key]: opt === 'Yes' }))}
                                                    className={cn('px-3 py-1.5 text-xs font-bold rounded-lg border transition-all',
                                                        (val && opt === 'Yes') ? 'bg-rose-500 border-rose-500 text-white'
                                                            : (!val && opt === 'No') ? 'bg-emerald-500 border-emerald-500 text-white'
                                                                : 'border-slate-200 dark:border-neutral-700 text-slate-500')}>
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {(compliance.isPEP || compliance.hasAMLFlag) && (
                            <div {...fade(0.05)} className="flex items-start gap-3 p-4 bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-800 rounded-xl">
                                <AlertTriangle size={15} className="text-rose-500 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                                    PEP or AML flag detected. This application will be escalated to the <strong>Compliance Team</strong> for Enhanced Due Diligence (EDD) before approval.
                                </p>
                            </div>
                        )}

                        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                            {[
                                { key: 'amlDeclared', label: 'I confirm that the AML declarations above are accurate and complete.' },
                                { key: 'termsAccepted', label: 'I accept the Bank\'s account opening terms, conditions, and privacy policy.' },
                            ].map(({ key, label }) => (
                                <label key={key} className="flex items-start gap-3 cursor-pointer group">
                                    <div onClick={() => setCompliance(c => ({ ...c, [key]: !c[key as keyof typeof compliance] }))}
                                        className={cn('w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all',
                                            compliance[key as keyof typeof compliance]
                                                ? 'bg-indigo-600 border-indigo-600'
                                                : 'border-slate-300 dark:border-neutral-600 group-hover:border-indigo-400')}>
                                        {compliance[key as keyof typeof compliance] && <CheckCircle2 size={12} className="text-white" />}
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP 5 – Review & Submit */}
                {step === 5 && (
                    <div key="s5" {...fade(0.05)} className="space-y-4">
                        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Review Application Summary</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { label: 'Account Type', value: `${accountType}${variant ? ` (${variant})` : ''}` },
                                    { label: 'Applicant Name', value: form.fullName || '—' },
                                    { label: 'Mobile', value: form.mobile || '—' },
                                    { label: 'PAN Number', value: form.pan || '—' },
                                    { label: 'Initial Deposit', value: form.initialDeposit ? `₹${Number(form.initialDeposit).toLocaleString('en-IN')}` : '—' },
                                    { label: 'Deposit Mode', value: form.depositMode },
                                    { label: 'Branch', value: form.branch || '—' },
                                    { label: 'Risk Rating', value: compliance.riskRating },
                                    { label: 'Documents', value: `${uploadedCount} / ${docs.length} uploaded` },
                                    { label: 'Source of Funds', value: compliance.sourceOfFunds || '—' },
                                    { label: 'PEP Status', value: compliance.isPEP ? '⚠️ Yes — EDD Required' : '✓ No' },
                                    { label: 'AML Flag', value: compliance.hasAMLFlag ? '⚠️ Yes — Escalated' : '✓ Clear' },
                                ].map(row => (
                                    <div key={row.label} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3">
                                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mb-1">{row.label}</p>
                                        <p className="text-xs font-bold text-slate-800 dark:text-white truncate">{row.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {(compliance.isPEP || compliance.hasAMLFlag) && (
                            <div className="flex items-start gap-3 p-4 bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-800 rounded-2xl">
                                <AlertTriangle size={15} className="text-rose-500 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-rose-700 dark:text-rose-400">
                                    This request will be <strong>flagged for Enhanced Due Diligence</strong> due to PEP/AML screening results. Compliance team will be notified automatically.
                                </p>
                            </div>
                        )}

                        <div className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl p-4 flex items-center gap-3">
                            <CheckCircle2 size={18} className="text-indigo-500 flex-shrink-0" />
                            <p className="text-xs text-indigo-700 dark:text-indigo-300">
                                By submitting, you confirm this application is verified. A Request ID will be generated and sent to the Relationship Manager and Compliance queue.
                            </p>
                        </div>
                    </div>
                )}

            </AnimatePresence>

            {/* ── Navigation ──────────────────────────────────────────────── */}
            <div {...fade(0.1)} className="flex items-center justify-between">
                <button
                    onClick={() => step > 1 ? setStep(s => s - 1) : onBack()}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                    <ArrowLeft size={15} /> {step === 1 ? 'Cancel' : 'Previous'}
                </button>

                <div className="flex items-center gap-2">
                    {STEPS.map(s => (
                        <div key={s.id} className={cn('w-2 h-2 rounded-full transition-all',
                            s.id === step ? 'bg-indigo-600 w-6' : s.id < step ? 'bg-indigo-300' : 'bg-slate-200 dark:bg-neutral-700'
                        )} />
                    ))}
                </div>

                {step < STEPS.length ? (
                    <button
                        onClick={() => setStep(s => s + 1)}
                        disabled={!canAdvance[step]}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        Next <ArrowRight size={15} />
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm shadow-emerald-200 dark:shadow-none">
                        <Send size={15} /> Submit Request
                    </button>
                )}
            </div>
        </div>
    );
}
