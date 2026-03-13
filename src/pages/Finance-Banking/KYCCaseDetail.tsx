import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, CheckCircle2, XCircle, Clock, AlertTriangle,
    Shield, User, FileText, Eye, EyeOff, Flag,
    MessageSquare, RefreshCw, UserCheck, Send, Check,
    X, ChevronRight, Fingerprint, Camera, Globe,
    Phone, Mail, MapPin, Calendar, Hash, Star,
    MoreHorizontal, Download, Printer, AlertCircle,
    ClipboardCheck, Activity, Lock, Unlock, ExternalLink,
    BadgeCheck, TriangleAlert
} from 'lucide-react';

// ─── Types (mirrored from KYCVerification) ───────────────────────────────────
type KYCStatus = 'pending' | 'in_review' | 'verified' | 'rejected' | 'expired' | 're_kyc';
type RiskClass = 'Low' | 'Medium' | 'High' | 'PEP';
type Priority = 'Critical' | 'High' | 'Normal' | 'Low';

interface KYCCase {
    id: string; customerId: string; customerName: string;
    custType: string; docType: string; docNumber: string;
    status: KYCStatus; riskClass: RiskClass; priority: Priority;
    submittedOn: string; lastUpdated: string; assignedTo: string;
    tat: number; tatLimit: number; flags: string[];
    branch: string; country: string;
}

interface Props { kyc: KYCCase; onBack: () => void; onStatusChange: (id: string, status: KYCStatus) => void; }

// ─── Helpers ──────────────────────────────────────────────────────────────────
const statusMeta: Record<KYCStatus, { label: string; cls: string; dot: string }> = {
    pending: { label: 'Pending', cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    in_review: { label: 'In Review', cls: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500' },
    verified: { label: 'Verified', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    rejected: { label: 'Rejected', cls: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
    expired: { label: 'Expired', cls: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    re_kyc: { label: 'Re-KYC Due', cls: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500' },
};

const priorityColors: Record<Priority, string> = {
    Critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border border-red-200 dark:border-red-900',
    High: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 border border-orange-200 dark:border-orange-900',
    Normal: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400 border border-slate-200 dark:border-neutral-700',
    Low: 'bg-slate-50 text-slate-400 dark:bg-neutral-800 dark:text-slate-500 border border-slate-100 dark:border-neutral-800',
};

const riskColors: Record<RiskClass, { bg: string; text: string; badge: string }> = {
    Low: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', badge: 'border-emerald-200 dark:border-emerald-900' },
    Medium: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', badge: 'border-amber-200 dark:border-amber-900' },
    High: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-400', badge: 'border-red-200 dark:border-red-900' },
    PEP: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-400', badge: 'border-purple-200 dark:border-purple-900' },
};

// Deterministic but plausible verification scores based on case id hash
function scoreFromId(id: string, offset: number) {
    const n = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    return Math.min(99, 72 + ((n + offset) % 27));
}

// Build extended mock data from a KYCCase
function buildExtended(c: KYCCase) {
    const score = scoreFromId(c.id, 0);
    return {
        // Customer personal
        dob: '15 / 06 / 1988',
        gender: 'Male',
        nationality: c.country === 'UAE' ? 'Indian (NRI)' : 'Indian',
        mobile: '+91 98765 ' + c.id.slice(-4).padStart(5, '0'),
        email: c.customerName.split(' ')[0].toLowerCase() + '@email.com',
        address: `Flat 12A, Sunrise Towers, ${c.branch.replace(' Branch', '').replace(' Desk', '').replace(' HQ', '')}`,
        pan: 'ABCDE' + c.id.slice(-4) + 'F',
        // Document
        issueDate: '10 / 03 / 2020',
        expiryDate: '09 / 03 / 2030',
        issuedBy: c.docType === 'Passport' ? 'Ministry of External Affairs, India'
            : c.docType === 'Aadhaar' ? 'UIDAI, Government of India'
                : 'Government of India',
        // Verification scores
        faceMatchScore: score,
        docQualityScore: scoreFromId(c.id, 5),
        livenessScore: scoreFromId(c.id, 11),
        amlCheckScore: c.riskClass === 'High' ? 41 : c.riskClass === 'Medium' ? 68 : 92,
        // Checklist
        checklist: [
            { label: 'Document clearly legible', done: score > 75 },
            { label: 'Photo matches applicant', done: score > 78 },
            { label: 'Expiry date valid', done: c.status !== 'expired' },
            { label: 'ID number format correct', done: true },
            { label: 'Address verified via utility bill', done: c.riskClass === 'Low' },
            { label: 'AML / Sanctions screen clear', done: c.flags.length === 0 },
            { label: 'PEP/Watchlist check done', done: !c.flags.includes('Watchlist') },
            { label: 'Income source documented', done: c.custType !== 'Individual' || score > 80 },
        ],
        // Timeline
        timeline: [
            { time: c.submittedOn, actor: 'System', event: 'Case created — documents uploaded by customer' },
            { time: c.submittedOn.replace(/(..)$/, '10'), actor: 'System', event: 'Auto-screening complete — ' + (c.flags.length ? 'flags raised: ' + c.flags.join(', ') : 'no automated flags') },
            ...(c.assignedTo !== 'Unassigned' ? [{ time: c.lastUpdated, actor: 'System', event: `Assigned to ${c.assignedTo}` }] : []),
            ...(c.status === 'in_review' ? [{ time: c.lastUpdated, actor: c.assignedTo, event: 'Case opened for manual review' }] : []),
            ...(c.status === 'verified' ? [{ time: c.lastUpdated, actor: c.assignedTo, event: '✓ KYC Verified — all checks passed' }] : []),
            ...(c.status === 'rejected' ? [{ time: c.lastUpdated, actor: c.assignedTo, event: '✗ KYC Rejected — AML flag / document mismatch' }] : []),
        ],
    };
}

// ─── Score Ring ───────────────────────────────────────────────────────────────
function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
    const r = 28, circ = 2 * Math.PI * r;
    const dash = (score / 100) * circ;
    return (
        <div className="flex flex-col items-center gap-1">
            <div className="relative w-16 h-16">
                <svg width={64} height={64} viewBox="0 0 64 64" className="rotate-[-90deg]">
                    <circle cx={32} cy={32} r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={6} />
                    <circle cx={32} cy={32} r={r} fill="none" stroke={color} strokeWidth={6}
                        strokeDasharray={`${circ}`} strokeDashoffset={circ - dash}
                        strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-slate-800 dark:text-white">{score}</span>
                </div>
            </div>
            <p className="text-[10px] text-slate-400 text-center max-w-[60px] leading-tight">{label}</p>
        </div>
    );
}

// ─── Section Card ─────────────────────────────────────────────────────────────
function SCard({ title, icon, children, className = '' }: { title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }) {
    return (
        <div className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden', className)}>
            <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                <span className="text-indigo-500">{icon}</span>
                <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{title}</h3>
            </div>
            <div className="p-5">{children}</div>
        </div>
    );
}

function InfoRow({ label, value, mono = false, highlight = false }: { label: string; value: string; mono?: boolean; highlight?: boolean }) {
    return (
        <div className="flex items-start justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0 gap-4">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 flex-shrink-0">{label}</span>
            <span className={cn('text-xs text-right font-medium',
                mono ? 'font-mono' : '',
                highlight ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-slate-700 dark:text-slate-300')}>
                {value}
            </span>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function KYCCaseDetail({ kyc, onBack, onStatusChange }: Props) {
    const ext = buildExtended(kyc);
    const sm = statusMeta[kyc.status];
    const rc = riskColors[kyc.riskClass];

    const [note, setNote] = useState('');
    const [notes, setNotes] = useState<{ text: string; time: string; actor: string }[]>([]);
    const [tab, setTab] = useState<'details' | 'timeline' | 'checklist'>('details');
    const [action, setAction] = useState<null | 'approve' | 'reject' | 'request'>(null);
    const [rejectReason, setRejectReason] = useState('');
    const [requestInfo, setRequestInfo] = useState('');
    const [showDocNum, setShowDocNum] = useState(false);
    const [confirmed, setConfirmed] = useState(false);

    const breachSLA = kyc.tat > kyc.tatLimit;
    const tatPct = Math.min(100, Math.round((kyc.tat / kyc.tatLimit) * 100));

    const submitNote = () => {
        if (!note.trim()) return;
        setNotes(n => [{ text: note.trim(), time: 'Just now', actor: 'You' }, ...n]);
        setNote('');
    };

    const handleApprove = () => {
        onStatusChange(kyc.id, 'verified');
        setAction(null);
        setConfirmed(true);
    };

    const handleReject = () => {
        onStatusChange(kyc.id, 'rejected');
        setAction(null);
        setConfirmed(true);
    };

    const checklistDone = ext.checklist.filter(i => i.done).length;
    const checklistPct = Math.round((checklistDone / ext.checklist.length) * 100);

    if (confirmed) {
        return (
            <div
                className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
                <div
                    className={cn('w-20 h-20 rounded-full flex items-center justify-center',
                        kyc.status === 'verified' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-red-100 dark:bg-red-900/30')}>
                    {kyc.status === 'verified'
                        ? <CheckCircle2 size={36} className="text-emerald-600 dark:text-emerald-400" />
                        : <XCircle size={36} className="text-red-600 dark:text-red-400" />}
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        Case {kyc.status === 'verified' ? 'Verified' : 'Rejected'}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">{kyc.id} · {kyc.customerName}</p>
                </div>
                <button onClick={onBack} className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm">
                    <ArrowLeft size={14} /> Back to Queue
                </button>
            </div>
        );
    }

    return (
        <div className="pb-10 space-y-5">

            {/* ── Header ─────────────────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                    <button onClick={onBack} className="w-8 h-8 mt-0.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all flex-shrink-0">
                        <ArrowLeft size={15} />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400">KYC Verification / Case Review</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{kyc.customerName}</h1>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded">{kyc.id}</span>
                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1', sm.cls)}>
                                <span className={cn('w-1.5 h-1.5 rounded-full', sm.dot)} />
                                {sm.label}
                            </span>
                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', priorityColors[kyc.priority])}>
                                {kyc.priority} Priority
                            </span>
                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border', rc.bg, rc.text, rc.badge)}>
                                Risk: {kyc.riskClass}
                            </span>
                            {kyc.flags.map(f => (
                                <span key={f} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">{f}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                        <Printer size={12} /> Print
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                        <Download size={12} /> Export
                    </button>
                </div>
            </div>

            {/* ── SLA Banner ──────────────────────────────────────────────── */}
            <div className={cn('flex items-center justify-between px-5 py-3 rounded-xl border',
                breachSLA
                    ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/50'
                    : 'bg-slate-50 dark:bg-neutral-800/40 border-slate-200 dark:border-neutral-700')}>
                <div className="flex items-center gap-2">
                    {breachSLA
                        ? <AlertTriangle size={14} className="text-red-600 dark:text-red-400" />
                        : <Clock size={14} className="text-slate-500" />}
                    <span className={cn('text-xs font-semibold', breachSLA ? 'text-red-700 dark:text-red-300' : 'text-slate-700 dark:text-slate-300')}>
                        {breachSLA ? `SLA Breached — ${kyc.tat - kyc.tatLimit}h overdue` : `Turnaround: ${kyc.tat}h of ${kyc.tatLimit}h SLA`}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-40 h-2 bg-white dark:bg-neutral-800 rounded-full overflow-hidden border border-slate-200 dark:border-neutral-700">
                        <div className={cn('h-full rounded-full', breachSLA ? 'bg-red-500' : tatPct > 75 ? 'bg-amber-500' : 'bg-emerald-500')}
                            style={{ width: `${Math.min(100, tatPct)}%` }} />
                    </div>
                    <span className={cn('text-xs font-bold', breachSLA ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-400')}>{tatPct}%</span>
                </div>
            </div>

            {/* ── Action Buttons ──────────────────────────────────────────── */}
            {(kyc.status === 'pending' || kyc.status === 'in_review' || kyc.status === 're_kyc') && (
                <div className="flex items-center gap-3 flex-wrap">
                    <button onClick={() => setAction('approve')}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm shadow-emerald-200 dark:shadow-none">
                        <Check size={15} /> Approve KYC
                    </button>
                    <button onClick={() => setAction('reject')}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm shadow-red-200 dark:shadow-none">
                        <X size={15} /> Reject KYC
                    </button>
                    <button onClick={() => setAction('request')}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
                        <MessageSquare size={15} /> Request More Info
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                        <UserCheck size={15} /> Reassign
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:text-red-600 hover:border-red-200 transition-colors">
                        <Flag size={15} /> Flag Case
                    </button>
                </div>
            )}

            {/* ── Action Confirmation Modals ──────────────────────────────── */}
            <AnimatePresence>
                {action === 'approve' && (
                    <div
                        className="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/80 dark:bg-emerald-900/10">
                        <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-1">Confirm KYC Approval</p>
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 mb-4">
                            You are about to mark <strong>{kyc.customerName}</strong> ({kyc.id}) as KYC Verified. This action will be logged.
                        </p>
                        <div className="flex items-center gap-3">
                            <button onClick={handleApprove} className="px-5 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors">
                                ✓ Confirm Approval
                            </button>
                            <button onClick={() => setAction(null)} className="px-4 py-2 text-xs font-medium rounded-xl border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-colors">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
                {action === 'reject' && (
                    <div
                        className="p-5 rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-900/10">
                        <p className="text-sm font-bold text-red-800 dark:text-red-300 mb-1">Confirm KYC Rejection</p>
                        <p className="text-xs text-red-700 dark:text-red-400 mb-3">Provide a reason for rejection (mandatory).</p>
                        <select value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                            className="w-full text-xs px-3 py-2.5 rounded-xl border border-red-200 dark:border-red-900 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-400/40 mb-3">
                            <option value="">Select reason…</option>
                            {['Document tampered or forged', 'Photo mismatch', 'Document expired', 'AML watchlist hit', 'Incomplete information', 'PEP / High-risk profile — escalation needed', 'Other'].map(r => <option key={r}>{r}</option>)}
                        </select>
                        <div className="flex items-center gap-3">
                            <button onClick={handleReject} disabled={!rejectReason}
                                className="px-5 py-2 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-50">
                                ✗ Confirm Rejection
                            </button>
                            <button onClick={() => setAction(null)} className="px-4 py-2 text-xs font-medium rounded-xl border border-red-200 text-red-700 hover:bg-red-100 transition-colors">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
                {action === 'request' && (
                    <div
                        className="p-5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/80 dark:bg-amber-900/10">
                        <p className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">Request Additional Information</p>
                        <textarea rows={3} value={requestInfo} onChange={e => setRequestInfo(e.target.value)} placeholder="Describe what additional documents or information are required…"
                            className="w-full text-xs px-3 py-2.5 rounded-xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-none mb-3" />
                        <div className="flex items-center gap-3">
                            <button onClick={() => setAction(null)} className="px-5 py-2 text-xs font-semibold rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition-colors">
                                <Send size={11} className="inline mr-1" /> Send Request
                            </button>
                            <button onClick={() => setAction(null)} className="px-4 py-2 text-xs font-medium rounded-xl border border-amber-200 text-amber-700 hover:bg-amber-100 transition-colors">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* ── Verification Score Rings ─────────────────────────────────── */}
            <SCard title="AI-Assisted Verification Scores" icon={<Activity size={14} />}>
                <div className="flex items-center justify-around flex-wrap gap-4">
                    <ScoreRing score={ext.faceMatchScore} label="Face Match" color="#6366f1" />
                    <ScoreRing score={ext.docQualityScore} label="Doc Quality" color="#10b981" />
                    <ScoreRing score={ext.livenessScore} label="Liveness Check" color="#f59e0b" />
                    <ScoreRing score={ext.amlCheckScore} label="AML Clearance" color={ext.amlCheckScore < 60 ? '#f87171' : ext.amlCheckScore < 80 ? '#f59e0b' : '#10b981'} />
                    <div className="flex flex-col items-center gap-1">
                        <div className={cn('w-16 h-16 rounded-full flex items-center justify-center border-4',
                            checklistPct >= 100 ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'border-amber-500 bg-amber-50 dark:bg-amber-900/20')}>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">{checklistPct}%</span>
                        </div>
                        <p className="text-[10px] text-slate-400 text-center max-w-[60px] leading-tight">Checklist Complete</p>
                    </div>
                </div>
            </SCard>

            {/* ── Tab Navigation ──────────────────────────────────────────── */}
            <div className="flex items-center gap-1 border-b border-slate-100 dark:border-neutral-800">
                {([
                    { id: 'details', label: 'Case Details' },
                    { id: 'timeline', label: 'Activity Timeline' },
                    { id: 'checklist', label: 'Compliance Checklist' },
                ] as const).map(t => (
                    <button key={t.id} onClick={() => setTab(t.id)}
                        className={cn('px-4 py-2.5 text-xs font-semibold border-b-2 transition-all whitespace-nowrap',
                            tab === t.id
                                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300')}>
                        {t.label}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {tab === 'details' && (
                    <div key="details" className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {/* Customer Info */}
                        <SCard title="Customer Information" icon={<User size={14} />}>
                            <InfoRow label="Full Name" value={kyc.customerName} />
                            <InfoRow label="Customer ID" value={kyc.customerId} highlight mono />
                            <InfoRow label="Account Type" value={kyc.custType} />
                            <InfoRow label="Date of Birth" value={ext.dob} />
                            <InfoRow label="Gender" value={ext.gender} />
                            <InfoRow label="Nationality" value={ext.nationality} />
                            <InfoRow label="Mobile" value={ext.mobile} />
                            <InfoRow label="Email" value={ext.email} />
                            <InfoRow label="Address" value={ext.address} />
                            <InfoRow label="Branch" value={kyc.branch} />
                            <InfoRow label="Country" value={kyc.country} />
                        </SCard>

                        {/* Document Info */}
                        <SCard title="Identity Document" icon={<FileText size={14} />}>
                            <InfoRow label="Document Type" value={kyc.docType} />
                            <div className="flex items-start justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 gap-4">
                                <span className="text-[10px] text-slate-400">Document Number</span>
                                <div className="flex items-center gap-2">
                                    <span className={cn('text-xs font-mono font-semibold text-slate-700 dark:text-slate-300',
                                        !showDocNum && 'blur-[4px] select-none')}>
                                        {kyc.docNumber}
                                    </span>
                                    <button onClick={() => setShowDocNum(v => !v)}
                                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                                        {showDocNum ? <EyeOff size={12} /> : <Eye size={12} />}
                                    </button>
                                </div>
                            </div>
                            <InfoRow label="Issue Date" value={ext.issueDate} />
                            <InfoRow label="Expiry Date" value={ext.expiryDate} />
                            <InfoRow label="Issuing Authority" value={ext.issuedBy} />
                            <InfoRow label="PAN (linked)" value={ext.pan} mono />
                            <InfoRow label="Submitted On" value={kyc.submittedOn} />
                            <InfoRow label="Last Updated" value={kyc.lastUpdated} />
                            <InfoRow label="Assigned Officer" value={kyc.assignedTo} />

                            {/* Document preview placeholder */}
                            <div className="mt-4 rounded-xl border-2 border-dashed border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800/40 h-28 flex flex-col items-center justify-center gap-2">
                                <Camera size={20} className="text-slate-300 dark:text-neutral-600" />
                                <p className="text-[10px] text-slate-400">Document scan preview</p>
                                <button className="text-[10px] font-semibold text-indigo-500 hover:text-indigo-700 flex items-center gap-1">
                                    <ExternalLink size={10} /> Open in Document Viewer
                                </button>
                            </div>
                        </SCard>

                        {/* Risk Assessment */}
                        <SCard title="Risk & AML Assessment" icon={<Shield size={14} />}>
                            <div className={cn('flex items-center justify-between p-3.5 rounded-xl mb-4 border', rc.bg, rc.badge)}>
                                <div>
                                    <p className={cn('text-xs font-bold', rc.text)}>Risk Classification: {kyc.riskClass}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">Based on automated + manual assessment</p>
                                </div>
                                <Shield size={22} className={rc.text} />
                            </div>
                            <InfoRow label="Risk Class" value={kyc.riskClass} />
                            <InfoRow label="AML Score" value={`${ext.amlCheckScore} / 100`} />
                            <InfoRow label="FATF Country Risk" value={kyc.country === 'India' ? 'Standard' : 'Elevated'} />
                            <InfoRow label="PEP Status" value={kyc.flags.includes('Watchlist') ? 'HIT — Review Required' : 'Clear'} />
                            <InfoRow label="Sanctions Screen" value={kyc.flags.includes('AML Hit') ? '⚠ Potential Match' : '✓ Clear'} />
                            {kyc.flags.length > 0 && (
                                <div className="mt-3">
                                    <p className="text-[10px] font-semibold text-slate-400 mb-2">Active Flags</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {kyc.flags.map(f => (
                                            <span key={f} className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 border border-red-100 dark:border-red-900">
                                                ⚠ {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </SCard>

                        {/* Officer Notes */}
                        <SCard title="Officer Notes" icon={<MessageSquare size={14} />}>
                            <div className="space-y-2.5 mb-4 max-h-48 overflow-y-auto">
                                {[...notes].length === 0 && (
                                    <p className="text-xs text-slate-400 text-center py-4">No notes yet. Add your observations below.</p>
                                )}
                                {notes.map((n, i) => (
                                    <div key={i} className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/40">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">{n.actor}</span>
                                            <span className="text-[10px] text-slate-400">{n.time}</span>
                                        </div>
                                        <p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <textarea rows={2} value={note} onChange={e => setNote(e.target.value)}
                                    placeholder="Add observation or note…"
                                    className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 resize-none" />
                                <button onClick={submitNote} disabled={!note.trim()}
                                    className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:opacity-40">
                                    <Send size={13} />
                                </button>
                            </div>
                        </SCard>
                    </div>
                )}

                {tab === 'timeline' && (
                    <div key="timeline">
                        <SCard title="Activity Timeline" icon={<Activity size={14} />}>
                            <div className="relative">
                                <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-100 dark:bg-neutral-800" />
                                <div className="space-y-5">
                                    {[...ext.timeline, ...notes.map(n => ({ time: n.time, actor: n.actor, event: n.text }))].reverse().map((ev, i) => (
                                        <div key={i} className="flex items-start gap-4 pl-2">
                                            <div className="w-5 h-5 rounded-full bg-white dark:bg-neutral-900 border-2 border-indigo-400 flex-shrink-0 z-10 mt-0.5" />
                                            <div className="flex-1 pb-1">
                                                <div className="flex items-center justify-between mb-0.5">
                                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{ev.actor}</span>
                                                    <span className="text-[10px] text-slate-400">{ev.time}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{ev.event}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </SCard>
                    </div>
                )}

                {tab === 'checklist' && (
                    <div key="checklist">
                        <SCard title="Compliance Verification Checklist" icon={<ClipboardCheck size={14} />}>
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-xs text-slate-500">
                                    {checklistDone} of {ext.checklist.length} items complete
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className={cn('h-full rounded-full transition-all duration-700', checklistPct >= 100 ? 'bg-emerald-500' : 'bg-indigo-500')} style={{ width: `${checklistPct}%` }} />
                                    </div>
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{checklistPct}%</span>
                                </div>
                            </div>
                            <div className="space-y-2.5">
                                {ext.checklist.map((item, i) => (
                                    <div key={i}
                                        className={cn('flex items-center gap-3 p-3.5 rounded-xl border transition-all',
                                            item.done
                                                ? 'border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-900/10'
                                                : 'border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/10')}>
                                        <div className={cn('w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0',
                                            item.done ? 'bg-emerald-500' : 'bg-red-400')}>
                                            {item.done ? <Check size={12} className="text-white" /> : <X size={12} className="text-white" />}
                                        </div>
                                        <span className={cn('text-xs font-medium', item.done ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-700 dark:text-red-300')}>
                                            {item.label}
                                        </span>
                                        {!item.done && (
                                            <span className="ml-auto text-[10px] text-red-500 dark:text-red-400 font-semibold">Action Required</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </SCard>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
