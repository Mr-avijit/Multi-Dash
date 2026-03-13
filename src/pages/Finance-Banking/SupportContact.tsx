import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    MessageSquare, Phone, Mail, Clock, MapPin, Send, CheckCircle2,
    ChevronRight, Headphones, Zap, Shield, AlertTriangle, FileText,
    ArrowUpRight, Star, Users, Building2, Globe, Activity
} from 'lucide-react';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all';
const labelCls = 'block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide';

const TICKETS = [
    { id: 'TKT-8821', subject: 'ATM cash sync delay after refill', priority: 'High', status: 'In Progress', updated: '2h ago', agent: 'Ravi Kumar' },
    { id: 'TKT-8814', subject: 'KYC document re-upload not working', priority: 'Medium', status: 'Open', updated: '6h ago', agent: 'Assigned' },
    { id: 'TKT-8806', subject: 'Branch report export failing', priority: 'Low', status: 'Resolved', updated: '1 day ago', agent: 'Sunita R.' },
    { id: 'TKT-8798', subject: '2FA OTP not received on SMS', priority: 'Urgent', status: 'Escalated', updated: '2 days ago', agent: 'Amita V.' },
];

const STATUS_CFG: Record<string, { badge: string; dot: string }> = {
    'In Progress': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500' },
    'Open': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500 animate-pulse' },
    'Resolved': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Escalated': { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse' },
};

const PRIORITY_CFG: Record<string, string> = {
    'Urgent': 'bg-rose-100 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
    'High': 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    'Medium': 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'Low': 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400',
};

export default function SupportContact() {
    const [tab, setTab] = useState<'new' | 'tickets' | 'channels'>('new');
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', dept: '', category: '', priority: 'Medium', subject: '', desc: '' });
    const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
    const [rating, setRating] = useState(0);

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)}>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <MessageSquare size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">Support / Contact Us</span>
                </div>
                <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><Headphones size={18} /></div>
                    Support & Contact
                </h1>
            </motion.div>

            {/* Hero Banner */}
            <motion.div {...fd(0.04)} className="relative rounded-2xl overflow-hidden shadow-xl p-7 text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#7c3aed)' }}>
                <div className="absolute inset-0 opacity-10">{[...Array(3)].map((_, i) => <div key={i} className="absolute rounded-full border-2 border-white" style={{ width: 140 + i * 120, height: 140 + i * 120, bottom: -40, right: -20 + i * 30 }} />)}</div>
                <div className="relative grid sm:grid-cols-3 gap-6 items-center">
                    <div className="sm:col-span-2">
                        <p className="text-white/70 text-xs mb-1">24/7 Banking Support</p>
                        <h2 className="text-xl font-black mb-2">We're here to help</h2>
                        <p className="text-white/70 text-xs leading-relaxed">Our specialist support team is available round the clock for all banking, technical, and compliance queries.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { l: 'Avg Response', v: '< 2 hrs', i: <Clock size={13} /> },
                            { l: 'Resolution Rate', v: '97.4%', i: <CheckCircle2 size={13} /> },
                            { l: 'Support Agents', v: '48', i: <Users size={13} /> },
                            { l: 'Uptime SLA', v: '99.9%', i: <Activity size={13} /> },
                        ].map(s => (
                            <div key={s.l} className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                                <div className="flex items-center gap-1 text-white/70 text-[10px] mb-1">{s.i}{s.l}</div>
                                <p className="text-white font-black text-base">{s.v}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Contact Channels */}
            <motion.div {...fd(0.08)}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Contact Channels</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                        { l: 'Live Chat', d: 'Chat with an agent instantly', icon: <MessageSquare size={18} />, color: '#6366f1', status: 'Online · 6 agents', available: true },
                        { l: 'Phone Support', d: '1800-XXX-XXXX (Toll Free)', icon: <Phone size={18} />, color: '#10b981', status: 'Mon–Sat 8am–8pm', available: true },
                        { l: 'Email Support', d: 'support@finbank.in', icon: <Mail size={18} />, color: '#3b82f6', status: 'Replies in ~2 hours', available: true },
                        { l: 'Branch Visit', d: 'Visit any FinBank branch', icon: <MapPin size={18} />, color: '#f59e0b', status: 'Mon–Sat 9am–5pm', available: true },
                    ].map((c, i) => (
                        <motion.div key={c.l} {...fd(0.08 + i * 0.03)} whileHover={{ y: -2 }}
                            className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 cursor-pointer hover:shadow-md transition-all group">
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm" style={{ background: `linear-gradient(135deg,${c.color},${c.color}88)` }}>{c.icon}</div>
                                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1" />
                            </div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">{c.l}</p>
                            <p className="text-[11px] text-slate-500 mb-2">{c.d}</p>
                            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{c.status}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.14)}>
                <div className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl mb-5 w-fit">
                    {[
                        { key: 'new', label: 'Raise a Ticket', icon: <Send size={12} /> },
                        { key: 'tickets', label: 'My Tickets', icon: <FileText size={12} /> },
                        { key: 'channels', label: 'Escalation Matrix', icon: <Zap size={12} /> },
                    ].map(t => (
                        <button key={t.key} onClick={() => setTab(t.key as any)}
                            className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                                tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300')}>
                            {t.icon}{t.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {/* NEW TICKET */}
                    {tab === 'new' && (
                        <motion.div key="new" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                            {submitted ? (
                                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-12 flex flex-col items-center gap-5 text-center">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center">
                                        <CheckCircle2 size={28} className="text-emerald-600" />
                                    </div>
                                    <div>
                                        <p className="text-xl font-black text-slate-800 dark:text-white mb-2">Ticket Submitted!</p>
                                        <p className="text-sm text-slate-500">Reference: <span className="font-bold text-indigo-600">TKT-{Math.floor(Math.random() * 1000) + 8900}</span></p>
                                        <p className="text-xs text-slate-400 mt-1">Our team will respond within <span className="font-bold">2 working hours</span></p>
                                        <div className="mt-5">
                                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2">Rate your submission experience</p>
                                            <div className="flex justify-center gap-1">
                                                {[1, 2, 3, 4, 5].map(s => (
                                                    <button key={s} onClick={() => setRating(s)}>
                                                        <Star size={20} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-neutral-700'} />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', dept: '', category: '', priority: 'Medium', subject: '', desc: '' }); }}
                                        className="px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                                        Raise Another Ticket
                                    </button>
                                </div>
                            ) : (
                                <div className="grid lg:grid-cols-3 gap-5">
                                    <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Raise a Support Ticket</p>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className={labelCls}>Your Name *</label><input className={inputCls} placeholder="Full name" value={form.name} onChange={e => set('name', e.target.value)} /></div>
                                            <div><label className={labelCls}>Email Address *</label><input type="email" className={inputCls} placeholder="you@finbank.in" value={form.email} onChange={e => set('email', e.target.value)} /></div>
                                            <div><label className={labelCls}>Department</label>
                                                <select className={inputCls} value={form.dept} onChange={e => set('dept', e.target.value)}>
                                                    <option value="">-- Select Department --</option>
                                                    {['Management', 'Operations', 'IT', 'Compliance', 'Loans', 'Customer Service'].map(d => <option key={d}>{d}</option>)}
                                                </select>
                                            </div>
                                            <div><label className={labelCls}>Category *</label>
                                                <select className={inputCls} value={form.category} onChange={e => set('category', e.target.value)}>
                                                    <option value="">-- Select Category --</option>
                                                    {['Technical Issue', 'Account Query', 'Transaction Problem', 'Fraud / Security', 'Compliance', 'ATM Issue', 'Card Issue', 'Loan Query', 'General Inquiry'].map(c => <option key={c}>{c}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className={labelCls}>Priority</label>
                                                <div className="flex gap-2">
                                                    {['Low', 'Medium', 'High', 'Urgent'].map(p => (
                                                        <button key={p} onClick={() => set('priority', p)}
                                                            className={cn('flex-1 py-2 text-[10px] font-bold rounded-xl border transition-all', form.priority === p ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500')}>{p}</button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div><label className={labelCls}>Subject *</label><input className={inputCls} placeholder="Brief subject of issue" value={form.subject} onChange={e => set('subject', e.target.value)} /></div>
                                            <div className="sm:col-span-2">
                                                <label className={labelCls}>Description *</label>
                                                <textarea className={cn(inputCls, 'resize-none h-28')} placeholder="Describe your issue in detail — include step-by-step actions taken, any error messages, and your expected outcome..." value={form.desc} onChange={e => set('desc', e.target.value)} />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label className={labelCls}>Attach Screenshot (optional)</label>
                                                <div className="border-2 border-dashed border-slate-200 dark:border-neutral-700 rounded-xl p-5 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/20 dark:hover:bg-indigo-900/5 transition-all">
                                                    <p className="text-xs text-slate-400">Drag & drop a file or <span className="text-indigo-600 font-bold">browse</span></p>
                                                    <p className="text-[10px] text-slate-300 dark:text-neutral-600 mt-1">PNG, JPG, PDF up to 5MB</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-5 flex justify-end">
                                            <button onClick={() => { if (form.name && form.email && form.category && form.subject && form.desc) setSubmitted(true); }}
                                                disabled={!form.name || !form.email || !form.category || !form.subject || !form.desc}
                                                className={cn('flex items-center gap-2 px-6 py-2.5 text-xs font-bold rounded-xl text-white shadow-md transition-all', (!form.name || !form.email || !form.category || !form.subject || !form.desc) ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg')}
                                                style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                                                <Send size={12} />Submit Ticket
                                            </button>
                                        </div>
                                    </div>

                                    {/* Side Panel */}
                                    <div className="space-y-4">
                                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Clock size={13} className="text-indigo-500" />SLA Response Times</p>
                                            <div className="space-y-2">
                                                {[{ p: 'Urgent', t: '< 1 hour', c: 'text-rose-600' }, { p: 'High', t: '< 4 hours', c: 'text-orange-600' }, { p: 'Medium', t: '< 24 hours', c: 'text-amber-600' }, { p: 'Low', t: '< 48 hours', c: 'text-slate-500' }].map(s => (
                                                    <div key={s.p} className="flex justify-between items-center p-2 rounded-lg bg-slate-50 dark:bg-neutral-800/50">
                                                        <span className={cn('text-[10px] font-bold', PRIORITY_CFG[s.p], 'px-2 py-0.5 rounded-full')}>{s.p}</span>
                                                        <span className={cn('text-[11px] font-bold', s.c)}>{s.t}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30 p-4">
                                            <div className="flex items-start gap-2">
                                                <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">Fraud / Security Issues?</p>
                                                    <p className="text-[11px] text-amber-600 dark:text-amber-500">Call our dedicated security hotline immediately: <strong>1800-XXX-0000</strong> (24/7)</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Quick Links</p>
                                            <div className="space-y-1.5">
                                                {['Track my ticket', 'View FAQs', 'System Status', 'RBI Complaint Portal'].map(l => (
                                                    <div key={l} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer group transition-colors">
                                                        <ChevronRight size={12} className="text-indigo-500" />
                                                        <span className="text-[11px] text-slate-600 dark:text-slate-400 group-hover:text-indigo-600 transition-colors">{l}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* MY TICKETS */}
                    {tab === 'tickets' && (
                        <motion.div key="tickets" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                                    <div><p className="text-sm font-bold text-slate-800 dark:text-white">My Support Tickets</p><p className="text-[11px] text-slate-400">Recent 4 tickets from your account</p></div>
                                    <button onClick={() => setTab('new')} className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><Send size={11} />New Ticket</button>
                                </div>
                                <div className="divide-y divide-slate-50 dark:divide-neutral-800/60">
                                    {TICKETS.map((tk, i) => {
                                        const sc = STATUS_CFG[tk.status] ?? STATUS_CFG['Open'];
                                        return (
                                            <motion.div key={tk.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                                className="p-5 hover:bg-slate-50/50 dark:hover:bg-neutral-800/20 transition-colors cursor-pointer group">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1.5">
                                                            <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-full">{tk.id}</span>
                                                            <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded-full', PRIORITY_CFG[tk.priority])}>{tk.priority}</span>
                                                        </div>
                                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">{tk.subject}</p>
                                                        <p className="text-[10px] text-slate-400">Agent: <span className="font-semibold">{tk.agent}</span> · Updated {tk.updated}</p>
                                                    </div>
                                                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 flex-shrink-0', sc.badge)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{tk.status}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ESCALATION MATRIX */}
                    {tab === 'channels' && (
                        <motion.div key="channels" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Zap size={14} className="text-amber-500" />Escalation Levels</p>
                                    <div className="space-y-3">
                                        {[
                                            { l: 'Level 1 — Front Desk', d: 'General queries, account help', contact: 'Live Chat / Phone', time: '< 1 hr', color: '#10b981' },
                                            { l: 'Level 2 — Technical Support', d: 'System issues, ATM, digital banking', contact: 'support@finbank.in', time: '< 4 hrs', color: '#6366f1' },
                                            { l: 'Level 3 — Branch Manager', d: 'Unresolved complaints, escalated issues', contact: 'manager@finbank.in', time: '< 24 hrs', color: '#f59e0b' },
                                            { l: 'Level 4 — Compliance & Legal', d: 'Fraud, RBI complaints, legal matters', contact: 'compliance@finbank.in', time: '< 48 hrs', color: '#ef4444' },
                                        ].map(e => (
                                            <div key={e.l} className="flex gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                                <div className="w-1 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                                <div className="min-w-0">
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{e.l}</p>
                                                    <p className="text-[10px] text-slate-500">{e.d}</p>
                                                    <p className="text-[10px] mt-1"><span className="text-slate-400">Contact:</span> <span className="font-semibold" style={{ color: e.color }}>{e.contact}</span></p>
                                                    <p className="text-[10px]"><span className="text-slate-400">SLA:</span> <span className="font-bold text-slate-600 dark:text-slate-400">{e.time}</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Globe size={14} className="text-indigo-500" />Regional Support Offices</p>
                                        <div className="space-y-2.5">
                                            {[
                                                { region: 'West — Mumbai HQ', phone: '+91 22 XXXX XXXX', email: 'west@finbank.in' },
                                                { region: 'North — Delhi NCR', phone: '+91 11 XXXX XXXX', email: 'north@finbank.in' },
                                                { region: 'South — Bengaluru', phone: '+91 80 XXXX XXXX', email: 'south@finbank.in' },
                                                { region: 'East — Kolkata', phone: '+91 33 XXXX XXXX', email: 'east@finbank.in' },
                                            ].map(r => (
                                                <div key={r.region} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 flex items-center justify-between gap-3">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0"><Building2 size={12} className="text-indigo-600" /></div>
                                                        <div>
                                                            <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{r.region}</p>
                                                            <p className="text-[10px] text-slate-400">{r.phone}</p>
                                                        </div>
                                                    </div>
                                                    <span className="text-[10px] text-indigo-600 font-semibold">{r.email}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Shield size={14} className="text-rose-500" />Regulatory Contacts</p>
                                        <div className="space-y-2">
                                            {[
                                                { l: 'RBI Banking Ombudsman', v: 'cms.rbi.org.in', icon: <ArrowUpRight size={10} /> },
                                                { l: 'NPCI Helpdesk', v: '1800-891-3333', icon: <Phone size={10} /> },
                                                { l: 'SEBI SCORES Portal', v: 'scores.gov.in', icon: <ArrowUpRight size={10} /> },
                                                { l: 'Internal Compliance Hotline', v: '+91 22 XXXX 9999', icon: <Phone size={10} /> },
                                            ].map(r => (
                                                <div key={r.l} className="flex justify-between items-center p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer">
                                                    <span className="text-[11px] text-slate-600 dark:text-slate-400">{r.l}</span>
                                                    <span className="text-[10px] font-bold text-indigo-600 flex items-center gap-1">{r.v}{r.icon}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
