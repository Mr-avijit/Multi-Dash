import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, Download, Send, Shield,
    AlertTriangle, CheckCircle2, XCircle, Clock, User,
    CreditCard, Banknote, Globe, Star, FileText, Activity,
    Lock, RefreshCw, Phone, Mail, MapPin, Calendar, Flag, Copy
} from 'lucide-react';

export type SegmentType = 'Retail' | 'HNI' | 'Corporate' | 'MSME' | 'NRI';
export type KycStatus = 'Verified' | 'Pending' | 'Expired' | 'Rejected';
export type CustomerStatus = 'Active' | 'Dormant' | 'Blocked' | 'Closed';

export interface Customer {
    id: string; cif: string; name: string; segment: SegmentType;
    kyc: KycStatus; status: CustomerStatus; since: string;
    aum: number; products: number; city: string; rm: string; risk: 'Low' | 'Medium' | 'High';
}

interface Props {
    customer: Customer;
    allCustomers: Customer[];
    onBack: () => void;
    onSelect: (c: Customer) => void;
}

const SEG_CFG: Record<SegmentType, { grad: string; bg: string; text: string; border: string; label: string }> = {
    Retail: { grad: 'from-blue-600 to-indigo-700', bg: 'bg-blue-50 dark:bg-blue-900/10', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-900/30', label: 'Retail Banking Customer' },
    HNI: { grad: 'from-amber-500 to-orange-600', bg: 'bg-amber-50 dark:bg-amber-900/10', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-900/30', label: 'High Net-worth Individual' },
    Corporate: { grad: 'from-violet-600 to-purple-700', bg: 'bg-violet-50 dark:bg-violet-900/10', text: 'text-violet-700 dark:text-violet-400', border: 'border-violet-200 dark:border-violet-900/30', label: 'Corporate Banking — B2B' },
    MSME: { grad: 'from-emerald-600 to-teal-700', bg: 'bg-emerald-50 dark:bg-emerald-900/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-900/30', label: 'Micro / Small / Medium Enterprise' },
    NRI: { grad: 'from-sky-500 to-blue-600', bg: 'bg-sky-50 dark:bg-sky-900/10', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-900/30', label: 'Non-Resident Indian' },
};
const KYC_CFG: Record<KycStatus, { badge: string; icon: React.ReactNode; color: string }> = {
    Verified: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', icon: <CheckCircle2 size={11} />, color: '#059669' },
    Pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', icon: <Clock size={11} />, color: '#f59e0b' },
    Expired: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200', icon: <AlertTriangle size={11} />, color: '#ef4444' },
    Rejected: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200', icon: <XCircle size={11} />, color: '#dc2626' },
};
const ST_CFG: Record<CustomerStatus, { badge: string; dot: string; color: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', dot: 'bg-emerald-500', color: '#059669' },
    Dormant: { badge: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400', color: '#94a3b8' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200', dot: 'bg-rose-500 animate-pulse', color: '#dc2626' },
    Closed: { badge: 'bg-slate-100 text-slate-400', dot: 'bg-slate-300', color: '#cbd5e1' },
};
const RISK_CFG: Record<string, { text: string; bg: string; border: string }> = {
    Low: { text: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-200 dark:border-emerald-900/30' },
    Medium: { text: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-200 dark:border-amber-900/30' },
    High: { text: 'text-rose-600 font-black', bg: 'bg-rose-50 dark:bg-rose-900/10', border: 'border-rose-200 dark:border-rose-900/30' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)} L` : n === 0 ? '—' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TABS = ['Overview', 'Products & AUM', 'KYC & Compliance', 'Risk Profile', 'Response Actions', 'Notes'];

/* Derived mock data per customer */
const getProducts = (c: Customer) => {
    const base = [
        { type: 'Savings Account', no: `SB-${c.cif.slice(-6)}`, balance: Math.round(c.aum * 0.08), status: 'Active', opened: c.since },
        { type: 'Fixed Deposit', no: `FD-${c.cif.slice(-5)}01`, balance: Math.round(c.aum * 0.22), status: 'Active', opened: c.since },
    ];
    if (c.segment === 'HNI' || c.segment === 'Corporate') {
        base.push({ type: 'Mutual Fund Portfolio', no: `MF-${c.cif.slice(-5)}02`, balance: Math.round(c.aum * 0.35), status: 'Active', opened: c.since });
        base.push({ type: 'Home Loan', no: `HL-${c.cif.slice(-5)}03`, balance: Math.round(c.aum * 0.18), status: 'Outstanding', opened: c.since });
    }
    if (c.segment === 'Corporate' || c.segment === 'MSME') {
        base.push({ type: 'Current Account', no: `CA-${c.cif.slice(-5)}04`, balance: Math.round(c.aum * 0.15), status: 'Active', opened: c.since });
        base.push({ type: 'CC Limit (₹ 5Cr)', no: `CC-${c.cif.slice(-5)}05`, balance: Math.round(c.aum * 0.12), status: 'Active', opened: c.since });
    }
    if (c.segment === 'NRI') {
        base.push({ type: 'NRE Account', no: `NRE-${c.cif.slice(-5)}`, balance: Math.round(c.aum * 0.4), status: 'Active', opened: c.since });
        base.push({ type: 'FCNR Deposit', no: `FCNR-${c.cif.slice(-5)}`, balance: Math.round(c.aum * 0.3), status: 'Active', opened: c.since });
    }
    return base.slice(0, c.products || 2);
};

const getKycDocs = (c: Customer) => [
    { doc: 'PAN Card', status: c.kyc === 'Verified' ? 'Verified' : 'Pending', ref: `PAN-${c.cif.slice(-6)}`, verified: c.since },
    { doc: 'Aadhaar / Passport', status: c.kyc === 'Verified' ? 'Verified' : c.kyc === 'Rejected' ? 'Rejected' : 'Pending', ref: `UID-${c.cif.slice(-6)}`, verified: c.kyc === 'Verified' ? c.since : '—' },
    { doc: 'Address Proof', status: c.kyc === 'Verified' ? 'Verified' : 'Pending', ref: `ADDR-${c.cif.slice(-6)}`, verified: c.kyc === 'Verified' ? c.since : '—' },
    { doc: 'CIBIL Score Report', status: c.kyc === 'Verified' ? 'Verified' : 'Awaited', ref: `CIBIL-${c.cif.slice(-5)}`, verified: c.kyc === 'Verified' ? c.since : '—' },
    ...(c.segment === 'Corporate' || c.segment === 'MSME' ? [{ doc: 'GST Certificate', status: 'Verified', ref: `GST-${c.cif.slice(-7)}`, verified: c.since }] : []),
    ...(c.segment === 'NRI' ? [{ doc: 'OCI / PIO Card / Visa', status: c.kyc === 'Verified' ? 'Verified' : 'Pending', ref: `OCI-${c.cif.slice(-6)}`, verified: c.kyc === 'Verified' ? c.since : '—' }] : []),
];

const getTimeline = (c: Customer) => [
    { step: 'Account Opened', done: true, date: c.since, desc: `${c.segment} account created · CIF assigned: ${c.cif}` },
    { step: 'Initial KYC Completed', done: c.kyc !== 'Pending', date: c.kyc !== 'Pending' ? c.since : 'Pending', desc: 'Customer identification and due diligence completed' },
    { step: 'Products Activated', done: c.products > 0, date: c.products > 0 ? c.since : 'Pending', desc: `${c.products} product(s) activated · RM assigned: ${c.rm}` },
    { step: 'Periodic KYC Review', done: c.kyc === 'Verified', date: c.kyc === 'Verified' ? 'Jan 2025' : c.kyc === 'Expired' ? 'Oct 2024 (Expired)' : 'Pending', desc: c.kyc === 'Verified' ? 'KYC refreshed — valid for 2 years' : c.kyc === 'Expired' ? '⚠️ KYC expired — re-KYC required immediately' : 'Periodic review pending' },
    { step: 'Risk Classification', done: true, date: 'Feb 2025', desc: `Customer classified as ${c.risk} Risk · ${c.risk === 'High' ? 'Enhanced Due Diligence (EDD) applicable' : c.risk === 'Medium' ? 'Standard monitoring frequency' : 'Low-frequency monitoring'}` },
    { step: 'Next Review Due', done: false, date: c.risk === 'High' ? 'Jun 2025' : c.risk === 'Medium' ? 'Feb 2026' : 'Feb 2027', desc: `Next periodic KYC + risk review scheduled` },
];

const getActions = (c: Customer) => [
    { label: 'Block Account', icon: <Lock size={14} />, cls: 'bg-red-600 hover:bg-red-700 text-white', dis: c.status === 'Blocked' },
    { label: 'Unblock Account', icon: <CheckCircle2 size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: c.status !== 'Blocked' },
    { label: 'Initiate Re-KYC', icon: <RefreshCw size={14} />, cls: 'bg-amber-600 hover:bg-amber-700 text-white', dis: c.kyc === 'Verified' },
    { label: 'Escalate to Compliance', icon: <AlertTriangle size={14} />, cls: 'bg-orange-600 hover:bg-orange-700 text-white', dis: false },
    { label: 'Mark as High Risk', icon: <Flag size={14} />, cls: 'bg-rose-600 hover:bg-rose-700 text-white', dis: c.risk === 'High' },
    { label: 'File STR (AML)', icon: <FileText size={14} />, cls: 'bg-red-800 hover:bg-red-900 text-white', dis: c.risk !== 'High' && c.status !== 'Blocked' },
    { label: 'Close Account', icon: <XCircle size={14} />, cls: 'bg-slate-700 hover:bg-slate-800 text-white', dis: c.status === 'Closed' },
    { label: 'Download KYC Pack', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: c.kyc !== 'Verified' },
    { label: 'Download CIF Profile', icon: <User size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
    { label: 'Send Email Notification', icon: <Mail size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
];

const getRegulatoryContext = (c: Customer) => {
    const items = [
        { title: 'KYC Master Directions 2016', body: 'Periodic KYC refresh required — ' + (c.kyc === 'Verified' ? 'Compliant' : 'Non-compliant — action required') },
        { title: 'PMLA 2002 — AML Obligation', body: `Risk category: ${c.risk} · ${c.risk === 'High' ? 'Enhanced Due Diligence (EDD) mandatory' : 'Standard Customer Due Diligence (CDD)'}` },
        ...(c.segment === 'NRI' ? [{ title: 'FEMA 1999 — NRI Accounts', body: 'NRE/NRO/FCNR accounts governed by FEMA · Annual FATCA/CRS declaration required' }] : []),
        ...(c.segment === 'Corporate' ? [{ title: 'Companies Act 2013 — Beneficial Owner', body: 'UBO identification required for entities >25% shareholding — RBI circular RBI/2015-16/42' }] : []),
        { title: 'RBI Fair Practices Code', body: 'Loan product communications must comply — interest disclosure + grievance mechanism in place' },
    ];
    return items;
};

export default function CustomerDetailView({ customer: c, allCustomers, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${c.since}] Customer onboarded — ${c.segment} segment · CIF: ${c.cif}`,
        `[Feb 2025] AUM: ${fmt(c.aum)} · ${c.products} active products · Risk: ${c.risk}`,
        ...(c.kyc !== 'Verified' ? [`⚠️ KYC STATUS: ${c.kyc} — action required`] : []),
    ]);
    const [copied, setCopied] = useState(false);

    const seg = SEG_CFG[c.segment];
    const kyc = KYC_CFG[c.kyc];
    const st = ST_CFG[c.status];
    const risk = RISK_CFG[c.risk];
    const idx = allCustomers.findIndex(x => x.id === c.id);
    const prev = idx > 0 ? allCustomers[idx - 1] : null;
    const next = idx < allCustomers.length - 1 ? allCustomers[idx + 1] : null;

    const products = getProducts(c);
    const kycDocs = getKycDocs(c);
    const timeline = getTimeline(c);
    const actions = getActions(c);
    const regulatory = getRegulatoryContext(c);

    const handleCopy = () => {
        navigator.clipboard.writeText(c.cif).catch(() => { });
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-blue-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Customer Reports
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">{c.name}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0 text-lg font-black', seg.grad)}>
                            {c.name[0]}
                        </div>
                        <div>
                            <span className="leading-snug">{c.name}</span>
                            <p className="text-xs font-normal text-slate-400 mt-0.5 flex items-center gap-2">
                                <span className="font-mono">{c.cif}</span>
                                <button onClick={handleCopy} className="hover:text-blue-600 transition-colors"><Copy size={10} /></button>
                                {copied && <span className="text-emerald-600 text-[10px]">Copied!</span>}
                            </p>
                        </div>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', st.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} /> {c.status}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', seg.bg, seg.text)}>{c.segment}</span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1', kyc.badge)}>
                            {kyc.icon} KYC: {c.kyc}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', risk.bg, risk.text)}>{c.risk} Risk</span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1"><MapPin size={10} />{c.city}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allCustomers.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <X size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* KYC Alert */}
            {c.kyc !== 'Verified' && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10">
                    <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400 flex-1">
                        KYC Status: <span className="font-black">{c.kyc}</span> — Re-KYC must be completed per RBI KYC Master Directions 2016 · {c.kyc === 'Expired' ? 'Account may be restricted until updated.' : 'Pending document submission.'}
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-amber-600 text-white flex-shrink-0">Initiate Re-KYC</button>
                </motion.div>
            )}
            {c.risk === 'High' && (
                <motion.div {...fd(0.05)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-900/10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" />
                    <p className="text-xs font-bold text-rose-700 dark:text-rose-400 flex-1">
                        <span className="font-black">High-Risk Customer</span> — Enhanced Due Diligence (EDD) required · PMLA 2002 S.11A applicable · STR filing may be required
                    </p>
                </motion.div>
            )}

            {/* Status Strip */}
            <motion.div {...fd(0.07)} className={cn('grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-4 rounded-2xl border', seg.bg, seg.border)}>
                {[
                    { l: 'Total AUM', v: fmt(c.aum), c: `${seg.text} font-black text-lg` },
                    { l: 'Active Products', v: `${c.products} products`, c: 'text-slate-700 dark:text-white font-bold' },
                    { l: 'Customer Since', v: c.since, c: 'text-slate-600 dark:text-slate-300 font-semibold' },
                    { l: 'Relationship Manager', v: c.rm, c: 'text-slate-600 dark:text-slate-300 font-semibold' },
                ].map(k => (
                    <div key={k.l}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-sm truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tab Panel */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(tb => (
                        <button key={tb} onClick={() => setTab(tb)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === tb ? 'text-blue-600 border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {tb}
                            {tb === 'KYC & Compliance' && c.kyc !== 'Verified' && <span className="ml-1 text-[9px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-black">!</span>}
                            {tb === 'Risk Profile' && c.risk === 'High' && <span className="ml-1 text-[9px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded-full font-black">!</span>}
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {/* ── OVERVIEW ── */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Customer Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'CIF Number', v: c.cif, mono: true },
                                                { l: 'Full Name', v: c.name, bold: true },
                                                { l: 'Customer Segment', v: `${c.segment} — ${seg.label}` },
                                                { l: 'Status', v: c.status, ac: `${st.badge} px-2 py-0.5 rounded-full text-[10px] font-bold inline-block` },
                                                { l: 'KYC Status', v: c.kyc, ac: `${kyc.badge} px-2 py-0.5 rounded-full text-[10px] font-bold inline-block` },
                                                { l: 'Risk Rating', v: c.risk, ac: `${risk.text} font-black` },
                                                { l: 'City / Location', v: c.city },
                                                { l: 'Customer Since', v: c.since },
                                                { l: 'Total AUM', v: fmt(c.aum), bold: true },
                                                { l: 'Active Products', v: `${c.products} products` },
                                                { l: 'Relationship Mgr', v: c.rm },
                                                { l: 'Cross-sell Score', v: c.products >= 6 ? 'Excellent' : c.products >= 4 ? 'Good' : 'Opportunity' },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5 w-28">{row.l}</span>
                                                    <p className={cn('text-xs text-slate-700 dark:text-slate-300 flex-1', row.mono && 'font-mono text-[10px]', row.bold && 'font-bold', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className={cn('rounded-xl border p-4', seg.bg, seg.border)}>
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-black text-sm flex-shrink-0', seg.grad)}>{c.name[0]}</div>
                                                <div>
                                                    <p className={cn('text-sm font-black', seg.text)}>{c.segment} Customer</p>
                                                    <p className="text-[11px] text-slate-500">{seg.label} · {c.risk} Risk Profile</p>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2 mt-3">
                                                {[{ l: 'AUM', v: fmt(c.aum) }, { l: 'Products', v: c.products.toString() }, { l: 'City', v: c.city }, { l: 'RM', v: c.rm.split(' ')[0] }].map(m => (
                                                    <div key={m.l} className="bg-white/60 dark:bg-neutral-900/40 rounded-lg p-2.5">
                                                        <p className="text-[10px] text-slate-400">{m.l}</p>
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5">{m.v}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4">
                                            <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-2"><Shield size={12} className="inline mr-1.5" />Applicable Regulations</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {['RBI KYC MD 2016', 'PMLA 2002', 'IT Act 2000',
                                                    ...(c.segment === 'NRI' ? ['FEMA 1999', 'FATCA/CRS'] : []),
                                                    ...(c.segment === 'Corporate' ? ['Companies Act 2013'] : []),
                                                    ...(c.segment === 'MSME' ? ['MSME Act 2006'] : [])
                                                ].map(r => (
                                                    <span key={r} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">{r}</span>
                                                ))}
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-2">Records retained 7 years · DPDP Act 2023 compliant</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── PRODUCTS & AUM ── */}
                            {tab === 'Products & AUM' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Active Product Holdings</p>
                                    <div className="space-y-2.5">
                                        {products.map((p, i) => {
                                            const colors = ['#1d4ed8', '#059669', '#7c3aed', '#f59e0b', '#0ea5e9', '#ef4444'];
                                            return (
                                                <div key={i} className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: colors[i % colors.length] }}>
                                                            {i === 0 ? <Banknote size={14} /> : i === 1 ? <CreditCard size={14} /> : i === 2 ? <Activity size={14} /> : <Globe size={14} />}
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{p.type}</p>
                                                            <p className="text-[10px] font-mono text-slate-400">{p.no} · Opened: {p.opened}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-black text-slate-800 dark:text-white">{fmt(p.balance)}</p>
                                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{p.status}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-3 mt-4">
                                        {[
                                            { l: 'Total AUM', v: fmt(c.aum) }, { l: 'Products Count', v: c.products.toString() },
                                            { l: 'Cross-sell Score', v: c.products >= 6 ? '9.2/10 Excellent' : c.products >= 4 ? '7.4/10 Good' : '4.1/10 Opportunity' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-3">
                                                <p className="text-[10px] text-slate-400">{m.l}</p>
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-0.5">{m.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── KYC & COMPLIANCE ── */}
                            {tab === 'KYC & Compliance' && (
                                <div className="space-y-4">
                                    <div className={cn('flex items-center gap-3 p-4 rounded-xl border', c.kyc === 'Verified' ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10' : 'border-amber-200 bg-amber-50 dark:bg-amber-900/10')}>
                                        {c.kyc === 'Verified' ? <CheckCircle2 size={18} className="text-emerald-600" /> : <AlertTriangle size={18} className="text-amber-600" />}
                                        <div>
                                            <p className={cn('text-sm font-black', c.kyc === 'Verified' ? 'text-emerald-700' : 'text-amber-700')}>KYC Status: {c.kyc}</p>
                                            <p className="text-[11px] text-slate-500 mt-0.5">{c.kyc === 'Verified' ? 'All KYC documents verified — compliant with RBI KYC Master Directions.' : 'KYC action required — account may be restricted.'}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">KYC Documents</p>
                                    <div className="space-y-2">
                                        {kycDocs.map((d, i) => (
                                            <div key={i} className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                                <div className="flex items-center gap-2">
                                                    <FileText size={13} className="text-slate-400" />
                                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.doc}</span>
                                                    <span className="text-[10px] font-mono text-slate-400">{d.ref}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] text-slate-400">{d.verified}</span>
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', d.status === 'Verified' ? 'bg-emerald-50 text-emerald-700' : d.status === 'Rejected' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700')}>{d.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-5">Regulatory Requirements</p>
                                    <div className="space-y-2.5">
                                        {regulatory.map((r, i) => (
                                            <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/10">
                                                <Shield size={13} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-[11px] font-bold text-blue-700 dark:text-blue-400">{r.title}</p>
                                                    <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{r.body}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── RISK PROFILE ── */}
                            {tab === 'Risk Profile' && (
                                <div className="space-y-4">
                                    <div className={cn('p-4 rounded-xl border', risk.bg, risk.border)}>
                                        <p className={cn('text-lg font-black mb-1', risk.text)}>Risk Rating: {c.risk} Risk</p>
                                        <p className="text-[11px] text-slate-500">
                                            {c.risk === 'High' ? 'Enhanced Due Diligence (EDD) mandatory. Quarterly review cycle. STR filing may be required per PMLA 2002 S.12.' : c.risk === 'Medium' ? 'Standard Due Diligence (SDD). Annual review cycle. Monitor for unusual transaction patterns.' : 'Low-risk customer. Simplified Due Diligence (SDD). Biennial review cycle.'}
                                        </p>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: 'Risk Category', v: c.risk, ac: risk.text },
                                            { l: 'Review Cycle', v: c.risk === 'High' ? 'Quarterly' : c.risk === 'Medium' ? 'Annual' : 'Biennial' },
                                            { l: 'Due Diligence', v: c.risk === 'High' ? 'EDD — Enhanced' : 'SDD — Standard' },
                                            { l: 'AML Monitoring', v: c.risk === 'High' ? 'Real-time FRM alerts' : c.risk === 'Medium' ? 'Weekly pattern review' : 'Monthly threshold review' },
                                            { l: 'CIBIL Score', v: c.kyc === 'Verified' ? '762 (Good)' : 'Awaited' },
                                            { l: 'PEP / Sanctions', v: 'Not listed (OFAC / UN)' },
                                            { l: 'Adverse Media', v: 'None detected' },
                                            { l: 'Fraud History', v: 'None on record' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-3">
                                                <p className="text-[10px] text-slate-400">{m.l}</p>
                                                <p className={cn('text-xs font-semibold mt-0.5 text-slate-700 dark:text-slate-300', m.ac)}>{m.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-4">Account Lifecycle Timeline</p>
                                    <div className="relative pl-8 space-y-3">
                                        <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                        {timeline.map((item, i) => (
                                            <div key={i} className="relative">
                                                <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center', item.done ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                    {item.done && <CheckCircle2 size={9} className="text-white" strokeWidth={3} />}
                                                </div>
                                                <div className={cn('rounded-xl border p-3', item.done ? 'border-emerald-100 dark:border-emerald-900/30 bg-white dark:bg-neutral-900/60' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40')}>
                                                    <div className="flex justify-between items-center mb-0.5">
                                                        <p className="text-xs font-bold text-slate-700 dark:text-white">{item.step}</p>
                                                        <span className="text-[10px] font-mono text-slate-400">{item.date}</span>
                                                    </div>
                                                    <p className={cn('text-[11px] leading-relaxed', item.desc.startsWith('⚠️') ? 'text-rose-600 font-semibold' : 'text-slate-500')}>{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── RESPONSE ACTIONS ── */}
                            {tab === 'Response Actions' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Available Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {actions.map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 text-xs text-blue-700 dark:text-blue-400">
                                        <Shield size={12} className="inline mr-1.5" />All actions are logged in the immutable audit trail. Block/STR actions require dual-officer sign-off per RBI IT Framework 2021 and PMLA 2002.
                                    </div>
                                </div>
                            )}

                            {/* ── NOTES ── */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Relationship Notes</p>
                                    <div className="space-y-2.5">
                                        {notes.map((n, i) => (
                                            <div key={i} className={cn('rounded-xl border p-3.5 text-xs leading-relaxed', n.startsWith('⚠️') ? 'border-amber-200 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-400' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 text-slate-600 dark:text-slate-400')}>{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add relationship / compliance note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar 2025 11:17] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                                        <Send size={12} /> Save Note
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Prev/Next */}
            <motion.div {...fd(0.2)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.name.split(' ')[0] : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-blue-600 transition-colors font-medium">↩ Back to Customer Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.name.split(' ')[0] : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
