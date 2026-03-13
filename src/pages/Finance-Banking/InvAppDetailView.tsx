import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, Download, FileText, Check, Shield, TrendingUp,
    Info, Send, CheckCircle2, Banknote, Calendar, AlertCircle,
    XCircle, Clock, RefreshCw, Bell, User, Upload, Eye, Edit3,
    MessageSquare, Printer, ChevronDown, ChevronUp
} from 'lucide-react';

type AppStatus = 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Documents Pending';
type ProdType = 'FD' | 'RD' | 'Mutual Fund' | 'Bonds' | 'SIP';

interface InvApp {
    id: string; appNo: string; customer: string; customerId: string;
    product: ProdType; amount: number; submittedDate: string;
    status: AppStatus; branch: string; officer: string;
    kycStatus: 'Verified' | 'Pending' | 'Failed';
}
interface Props { app: InvApp; onBack: () => void; }

const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;

const STATUS_CFG: Record<AppStatus, { badge: string; dot: string; icon: React.ReactNode; label: string }> = {
    Submitted: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500', icon: <FileText size={13} />, label: 'Submitted' },
    'Under Review': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', icon: <Clock size={13} />, label: 'Under Review' },
    Approved: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={13} />, label: 'Approved' },
    Rejected: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500', icon: <XCircle size={13} />, label: 'Rejected' },
    'Documents Pending': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', icon: <AlertCircle size={13} />, label: 'Documents Pending' },
};

const PROD_COLOR: Record<ProdType, { from: string; to: string; text: string }> = {
    FD: { from: 'from-sky-500', to: 'to-blue-600', text: 'text-sky-600' },
    RD: { from: 'from-indigo-500', to: 'to-violet-600', text: 'text-indigo-600' },
    'Mutual Fund': { from: 'from-amber-400', to: 'to-orange-600', text: 'text-amber-600' },
    Bonds: { from: 'from-emerald-500', to: 'to-teal-600', text: 'text-emerald-600' },
    SIP: { from: 'from-violet-500', to: 'to-purple-600', text: 'text-violet-600' },
};

const PROD_DETAILS: Record<ProdType, { fields: [string, string][] }> = {
    FD: { fields: [['Tenure', '12 months'], ['Interest Rate', '7.25% p.a.'], ['Payout', 'On Maturity'], ['Auto-Renewal', 'No'], ['Maturity Date', 'Mar 2026'], ['Maturity Amount', '₹5,36,250']] },
    RD: { fields: [['Monthly Instalment', '₹10,000'], ['Tenure', '12 months'], ['Interest Rate', '6.8% p.a.'], ['Payout', 'On Maturity'], ['Maturity Date', 'Mar 2026'], ['Maturity Amount', '₹1,24,680']] },
    'Mutual Fund': { fields: [['Fund Name', 'Axis Bluechip Fund'], ['Plan', 'Direct – Growth'], ['Category', 'Large Cap'], ['Investment Mode', 'Lump Sum'], ['NAV Date', '01 Mar 2025'], ['Units Allotted', '3,421.87']] },
    Bonds: { fields: [['Bond Name', 'GoI 7.26% 2033'], ['ISIN', 'IN0020201120'], ['Type', 'G-Sec'], ['Coupon Rate', '7.26% p.a.'], ['Maturity', 'Aug 2033'], ['Rating', 'Sovereign']] },
    SIP: { fields: [['Fund Name', 'Parag Parikh Flexi Cap'], ['SIP Amount', '₹5,000/month'], ['SIP Date', '5th of every month'], ['Mandate', 'UPI AutoPay'], ['End Date', 'Perpetual'], ['Folio No.', 'FOL-2025-001']] },
};

const TIMELINE_STAGES: Record<AppStatus, string[]> = {
    Submitted: ['Application Submitted'],
    'Under Review': ['Application Submitted', 'Under Review'],
    'Documents Pending': ['Application Submitted', 'Documents Pending'],
    Approved: ['Application Submitted', 'Under Review', 'KYC Verified', 'Approved'],
    Rejected: ['Application Submitted', 'Under Review', 'Rejected'],
};

const DOCS_REQUIRED: Record<ProdType, string[]> = {
    FD: ['PAN Card', 'Aadhaar / Address Proof', 'Recent Photograph', 'Bank Account Details', 'Signed Application Form'],
    RD: ['PAN Card', 'Aadhaar / Address Proof', 'Recent Photograph', 'Bank Account Details', 'Signed Application Form'],
    'Mutual Fund': ['PAN Card', 'KYC Documents (KRA)', 'Bank Cancelled Cheque', 'Signed SoA / Form', 'FATCA / CRS Declaration'],
    Bonds: ['PAN Card', 'Demat Account Statement', 'Bank Account Proof', 'Signed Application', 'ISIN Allotment Letter'],
    SIP: ['PAN Card', 'KYC Documents (KRA)', 'Bank Cancelled Cheque', 'Signed SoA / Form', 'UPI Authorization / NACH Form'],
};

const TABS = ['Overview', 'Documents', 'Timeline', 'Actions', 'Notes'];

export default function InvAppDetailView({ app, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // approve / reject
    const [approveNote, setApproveNote] = useState('');
    const [rejectReason, setRejectReason] = useState('Incomplete KYC documents');
    const [rejectConfirm, setRejectConfirm] = useState(false);
    const [actionDone, setActionDone] = useState<'approved' | 'rejected' | null>(null);
    // doc upload
    const [docUploaded, setDocUploaded] = useState<string[]>([]);
    // alert
    const [alertMsg, setAlertMsg] = useState('');
    const [alertSent, setAlertSent] = useState(false);
    // note
    const [noteText, setNoteText] = useState('');
    const [notes, setNotes] = useState<{ time: string; text: string }[]>([
        { time: '02 Mar 2025, 10:14', text: 'Application received via online portal. KYC status pending verification.' },
    ]);
    // status override (local)
    const [currentStatus, setCurrentStatus] = useState<AppStatus>(app.status);
    const sc = STATUS_CFG[currentStatus];
    const pc = PROD_COLOR[app.product];
    const prodFields = PROD_DETAILS[app.product].fields;
    const docs = DOCS_REQUIRED[app.product];
    const timeline = TIMELINE_STAGES[currentStatus];
    const isActionable = !['Approved', 'Rejected'].includes(currentStatus) && !actionDone;

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-sky-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Applications Register</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium font-mono">{app.appNo}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg', pc.from, pc.to)}>
                            <FileText size={16} className="text-white" />
                        </div>
                        {app.product} Application — {app.customer}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-lg">{app.appNo}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon}{currentStatus}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full',
                            app.kycStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' :
                                app.kycStatus === 'Failed' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700')}>
                            KYC: {app.kycStatus}
                        </span>
                        <span className={cn('text-[11px] font-bold', pc.text)}>{app.product}</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Printer size={13} /> Print</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Download</button>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Applied Amount', v: fmtL(app.amount), sub: app.product, icon: <Banknote size={14} />, from: pc.from, to: pc.to },
                    { l: 'Application Date', v: app.submittedDate, sub: 'Submission date', icon: <Calendar size={14} />, from: 'from-slate-500', to: 'to-slate-700' },
                    { l: 'Processing Officer', v: app.officer, sub: app.branch + ' Branch', icon: <User size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
                    { l: 'KYC Status', v: app.kycStatus, sub: app.kycStatus === 'Verified' ? 'Cleared for processing' : 'Action required', icon: <Shield size={14} />, from: app.kycStatus === 'Verified' ? 'from-emerald-500' : 'from-red-500', to: app.kycStatus === 'Verified' ? 'to-teal-600' : 'to-rose-600' },
                ].map((c, i) => (
                    <div key={c.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 shadow-sm">
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-3 shadow-sm', c.from, c.to)}>{c.icon}</div>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{c.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{c.l}</p>
                        <p className="text-[10px] text-slate-400">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Status banner — actionable only */}
            {currentStatus === 'Documents Pending' && !actionDone && (
                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900/30 flex items-start gap-3">
                    <AlertCircle size={16} className="text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-orange-700 dark:text-orange-400">Documents Required</p>
                        <p className="text-[11px] text-orange-600 dark:text-orange-300 mt-0.5">Upload pending documents to move this application forward. Click the <strong>Documents</strong> tab to upload.</p>
                    </div>
                </div>
            )}
            {currentStatus === 'Rejected' && (
                <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 flex items-start gap-3">
                    <XCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-red-700 dark:text-red-400">This application has been <strong>rejected</strong>. Reason: {rejectReason}. Customer can reapply after resolving the issue.</p>
                </div>
            )}

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-500 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900/10')}>
                            {t}{t === 'Notes' && notes.length > 0 && <span className="ml-1 text-[9px] bg-sky-100 dark:bg-sky-900/30 text-sky-600 rounded-full px-1.5">{notes.length}</span>}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ─── OVERVIEW ─── */}
                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {/* Application Details */}
                                    <div>
                                        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><FileText size={13} /> Application Details</h3>
                                        <div className="space-y-0">
                                            {[
                                                ['Application No.', app.appNo],
                                                ['Customer', app.customer],
                                                ['Customer ID', app.customerId],
                                                ['Product', app.product],
                                                ['Applied Amount', fmtL(app.amount)],
                                                ['Submitted Date', app.submittedDate],
                                                ['Branch', app.branch],
                                                ['Processing Officer', app.officer],
                                                ['Current Status', currentStatus],
                                                ['KYC Status', app.kycStatus],
                                            ].map(([l, v]) => (
                                                <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                                    <span className="text-[11px] text-slate-400">{l}</span>
                                                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Product-specific Details */}
                                    <div>
                                        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><TrendingUp size={13} /> {app.product} Details</h3>
                                        <div className="space-y-0">
                                            {prodFields.map(([l, v]) => (
                                                <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                                    <span className="text-[11px] text-slate-400">{l}</span>
                                                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                        {/* Status progress bar */}
                                        <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400 mb-2">Processing Progress</p>
                                            <div className="flex items-center gap-1">
                                                {['Submitted', 'Under Review', 'Approved'].map((s, i) => {
                                                    const done = timeline.includes(s) || currentStatus === 'Approved';
                                                    const active = s === currentStatus;
                                                    return (
                                                        <React.Fragment key={s}>
                                                            <div className={cn('flex flex-col items-center', i > 0 ? 'flex-1' : '')}>
                                                                {i > 0 && <div className={cn('h-0.5 w-full mb-1', done ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-neutral-700')} />}
                                                                <div className={cn('w-4 h-4 rounded-full flex items-center justify-center', done ? 'bg-emerald-500' : active ? 'bg-amber-400' : 'bg-slate-200 dark:bg-neutral-600')}>
                                                                    {done && <Check size={7} className="text-white" />}
                                                                </div>
                                                                <p className="text-[8px] text-slate-400 mt-0.5 whitespace-nowrap">{s}</p>
                                                            </div>
                                                        </React.Fragment>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── DOCUMENTS ─── */}
                        {tab === 'Documents' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Document Checklist</h3>
                                        <p className="text-[11px] text-slate-400">Required documents for {app.product} application</p>
                                    </div>
                                    <span className="text-xs font-bold text-emerald-600">{docUploaded.length}/{docs.length} uploaded</span>
                                </div>
                                {/* Progress bar */}
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" />
                                </div>
                                <div className="space-y-2">
                                    {docs.map((doc, i) => {
                                        const uploaded = docUploaded.includes(doc);
                                        return (
                                            <div key={doc} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20">
                                                <div className="flex items-center gap-3">
                                                    <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center', uploaded ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20')}>
                                                        {uploaded ? <CheckCircle2 size={14} className="text-emerald-600" /> : <FileText size={14} className="text-amber-600" />}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{doc}</p>
                                                        <p className="text-[10px] text-slate-400">{uploaded ? 'Uploaded — verified' : 'Required — pending upload'}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    {uploaded ? (
                                                        <>
                                                            <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 hover:bg-slate-50"><Eye size={10} />View</button>
                                                            <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600"><Download size={10} />DL</button>
                                                        </>
                                                    ) : (
                                                        <button onClick={() => setDocUploaded(p => [...p, doc])}
                                                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-sky-600 text-white hover:bg-sky-700 transition-all">
                                                            <Upload size={10} /> Upload
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                {docUploaded.length === docs.length && (
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 size={14} /> All documents uploaded — application ready for review
                                    </div>
                                )}
                                <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/20 flex items-start gap-2 text-[11px] text-sky-700 dark:text-sky-400">
                                    <Info size={12} className="flex-shrink-0 mt-0.5" />
                                    Accepted formats: PDF, JPG, PNG — max 5MB per file. All documents must be self-attested.
                                </div>
                            </div>
                        )}

                        {/* ─── TIMELINE ─── */}
                        {tab === 'Timeline' && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Application Timeline</h3>
                                <div className="space-y-0 relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {[
                                        { event: 'Application Submitted', time: app.submittedDate + ', 09:30', by: app.customer, desc: 'Online portal submission. Application assigned to ' + app.officer + '.', done: true },
                                        { event: 'Documents Received', time: app.submittedDate + ', 10:15', by: app.officer, desc: 'Physical / digital documents received. Scanning and indexing initiated.', done: true },
                                        { event: 'KYC Verification', time: app.submittedDate + ', 11:00', by: 'System — KRA', desc: 'KYC status: ' + app.kycStatus + '. PAN verified via NSDL. Address proof validated.', done: app.kycStatus === 'Verified' },
                                        { event: 'Under Review', time: '01 Mar 2025, 09:00', by: app.officer, desc: 'Application under review by processing officer. All documents being verified.', done: ['Under Review', 'Approved', 'Rejected'].includes(currentStatus) },
                                        { event: 'Approval Decision', time: currentStatus === 'Approved' ? '02 Mar 2025, 14:20' : '—', by: currentStatus === 'Approved' ? app.officer : 'Pending', desc: currentStatus === 'Approved' ? 'Application approved. Investment has been activated.' : currentStatus === 'Rejected' ? 'Application rejected — ' + rejectReason : 'Awaiting review completion.', done: currentStatus === 'Approved' || currentStatus === 'Rejected' },
                                        { event: 'Customer Notified', time: currentStatus === 'Approved' ? '02 Mar 2025, 14:25' : '—', by: 'System', desc: currentStatus === 'Approved' ? 'Approval SMS + email sent to customer. Investment confirmation dispatched.' : 'Will be sent upon decision.', done: currentStatus === 'Approved' },
                                    ].map((e, i) => (
                                        <div key={i} className="flex gap-4 pb-6 last:pb-0 relative">
                                            <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900', e.done ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                {e.done ? <Check size={11} className="text-white" /> : <div className="w-2 h-2 rounded-full bg-slate-400" />}
                                            </div>
                                            <div className="flex-1 pb-2">
                                                <div className="flex items-center justify-between">
                                                    <p className={cn('text-xs font-bold', e.done ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{e.event}</p>
                                                    <span className="text-[10px] text-slate-400">{e.time}</span>
                                                </div>
                                                <p className="text-[10px] text-slate-500 mt-0.5">By: {e.by}</p>
                                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{e.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ─── ACTIONS ─── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {/* Approve */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <button disabled={!isActionable} onClick={() => setActivePanel(activePanel === 'approve' ? null : 'approve')}
                                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-sm"><CheckCircle2 size={16} /></div>
                                            <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">Approve Application</p><p className="text-[10px] text-slate-400">Activate the investment and notify the customer</p></div>
                                        </div>
                                        {isActionable && <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === 'approve' ? 'rotate-90' : '-rotate-90')} />}
                                        {!isActionable && <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">{currentStatus}</span>}
                                    </button>
                                    <AnimatePresence>
                                        {activePanel === 'approve' && (
                                            <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                <div className="p-4 space-y-3 bg-emerald-50/30 dark:bg-emerald-900/5">
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {[['Customer', app.customer], ['Product', app.product], ['Amount', fmtL(app.amount)], ['KYC', app.kycStatus]].map(([l, v]) => (
                                                            <div key={l} className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                                                <p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-bold text-emerald-600">{v}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Approval Note (optional)</label>
                                                        <textarea value={approveNote} onChange={e => setApproveNote(e.target.value)} rows={2} placeholder="Internal note for records..."
                                                            className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 resize-none" />
                                                    </div>
                                                    {!actionDone ? (
                                                        <button onClick={() => { setCurrentStatus('Approved'); setActionDone('approved'); setActivePanel(null); }}
                                                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all">
                                                            <CheckCircle2 size={13} /> Approve & Activate Investment
                                                        </button>
                                                    ) : (
                                                        <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 p-3 rounded-xl">
                                                            <CheckCircle2 size={14} /> Application approved. Investment activated.
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Reject */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <button disabled={!isActionable} onClick={() => setActivePanel(activePanel === 'reject' ? null : 'reject')}
                                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white flex items-center justify-center shadow-sm"><XCircle size={16} /></div>
                                            <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">Reject Application</p><p className="text-[10px] text-slate-400">Reject with reason and notify the customer</p></div>
                                        </div>
                                        {isActionable && <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === 'reject' ? 'rotate-90' : '-rotate-90')} />}
                                    </button>
                                    <AnimatePresence>
                                        {activePanel === 'reject' && (
                                            <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                <div className="p-4 space-y-3 bg-red-50/20 dark:bg-red-900/5">
                                                    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Rejection Reason</label>
                                                        <select value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                                                            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/50">
                                                            {['Incomplete KYC documents', 'PAN verification failed', 'Insufficient documents', 'Address proof mismatch', 'Customer request', 'Compliance / AML issue', 'Other'].map(o => <option key={o}>{o}</option>)}
                                                        </select>
                                                    </div>
                                                    <label className="flex items-start gap-2 cursor-pointer">
                                                        <button onClick={() => setRejectConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', rejectConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>
                                                            {rejectConfirm && <Check size={8} className="text-white" />}
                                                        </button>
                                                        <span className="text-[11px] text-slate-600 dark:text-slate-400">I confirm this rejection. Customer will be notified with the reason.</span>
                                                    </label>
                                                    <button disabled={!rejectConfirm} onClick={() => { setCurrentStatus('Rejected'); setActionDone('rejected'); setActivePanel(null); }}
                                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-red-700 transition-all">
                                                        <XCircle size={13} /> Reject Application
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Request More Documents */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <button onClick={() => setActivePanel(activePanel === 'docs' ? null : 'docs')}
                                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-sm"><Upload size={16} /></div>
                                            <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">Request Additional Documents</p><p className="text-[10px] text-slate-400">Ask customer to submit missing documents</p></div>
                                        </div>
                                        <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === 'docs' ? 'rotate-90' : '-rotate-90')} />
                                    </button>
                                    <AnimatePresence>
                                        {activePanel === 'docs' && (
                                            <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                <div className="p-4 space-y-3 bg-amber-50/20 dark:bg-amber-900/5">
                                                    <div className="flex flex-wrap gap-2">
                                                        {['PAN Card', 'Aadhaar', 'Address Proof', 'Income Proof', 'Bank Statement', 'Photograph'].map(d => (
                                                            <button key={d} className="px-2.5 py-1.5 rounded-xl text-[10px] font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-amber-400 hover:bg-amber-50 transition-all">{d}</button>
                                                        ))}
                                                    </div>
                                                    <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Additional Instructions</label>
                                                        <textarea rows={2} placeholder="Specify any additional instructions..." className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 resize-none" />
                                                    </div>
                                                    <button onClick={() => { setCurrentStatus('Documents Pending'); setActivePanel(null); }}
                                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-all">
                                                        <Send size={13} /> Send Document Request
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Notify Customer */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <button onClick={() => setActivePanel(activePanel === 'notify' ? null : 'notify')}
                                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-sm"><Bell size={16} /></div>
                                            <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">Send Customer Notification</p><p className="text-[10px] text-slate-400">Send custom SMS / email to customer</p></div>
                                        </div>
                                        <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === 'notify' ? 'rotate-90' : '-rotate-90')} />
                                    </button>
                                    <AnimatePresence>
                                        {activePanel === 'notify' && (
                                            <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                <div className="p-4 space-y-3 bg-sky-50/20 dark:bg-sky-900/5">
                                                    <div className="flex gap-2">
                                                        {['SMS', 'Email', 'In-App'].map(t => (
                                                            <button key={t} className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 transition-all">{t}</button>
                                                        ))}
                                                    </div>
                                                    <textarea value={alertMsg} onChange={e => setAlertMsg(e.target.value)} rows={3} placeholder="Type message to send to customer..."
                                                        className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 resize-none" />
                                                    {!alertSent
                                                        ? <button onClick={() => setAlertSent(true)} disabled={!alertMsg} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-sky-700 transition-all"><Send size={13} /> Send Notification</button>
                                                        : <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 p-3 rounded-xl"><CheckCircle2 size={14} /> Notification sent to {app.customer}</div>}
                                                </div>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Escalate */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <button onClick={() => setActivePanel(activePanel === 'escalate' ? null : 'escalate')}
                                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white flex items-center justify-center shadow-sm"><RefreshCw size={16} /></div>
                                            <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">Escalate / Reassign</p><p className="text-[10px] text-slate-400">Transfer to senior officer or compliance team</p></div>
                                        </div>
                                        <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === 'escalate' ? 'rotate-90' : '-rotate-90')} />
                                    </button>
                                    <AnimatePresence>
                                        {activePanel === 'escalate' && (
                                            <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                <div className="p-4 space-y-3 bg-violet-50/20 dark:bg-violet-900/5">
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Reassign To</label>
                                                            <select className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                {['Senior Officer', 'Branch Manager', 'Compliance Team', 'Legal Team'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                        </div>
                                                        <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Priority</label>
                                                            <select className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                {['Normal', 'High', 'Urgent'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <textarea rows={2} placeholder="Reason for escalation..." className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 resize-none" />
                                                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all"><RefreshCw size={13} /> Escalate Application</button>
                                                </div>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        )}

                        {/* ─── NOTES ─── */}
                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Internal Notes</h3>
                                    <p className="text-[11px] text-slate-400">Private notes visible to bank officers only — not shared with customer</p>
                                </div>
                                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                                    {notes.map((n, i) => (
                                        <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center justify-between mb-1">
                                                <div className="flex items-center gap-1.5"><User size={11} className="text-slate-400" /><span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{app.officer}</span></div>
                                                <span className="text-[10px] text-slate-400">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-slate-100 dark:border-neutral-800 pt-4 space-y-3">
                                    <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block">Add Note</label>
                                    <textarea value={noteText} onChange={e => setNoteText(e.target.value)} rows={3} placeholder="Add internal note or processing comment..."
                                        className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 resize-none" />
                                    <button disabled={!noteText.trim()} onClick={() => { setNotes(prev => [...prev, { time: 'Mar 4, 2025, ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), text: noteText }]); setNoteText(''); }}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-sky-700 transition-all">
                                        <MessageSquare size={13} /> Save Note
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
