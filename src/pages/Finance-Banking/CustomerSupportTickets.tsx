import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Headphones, Search, ChevronDown, Eye, MoreHorizontal, Download, RefreshCw, Plus, Clock, CheckCircle2, AlertTriangle, ArrowUpRight, XCircle, User, MessageSquare, Flag, Tag, Calendar, TrendingUp, Star, Zap } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
type TStatus = 'Open' | 'In Progress' | 'Pending' | 'Resolved' | 'Closed';
type Category = 'Account' | 'Payment' | 'Loan' | 'Card' | 'KYC' | 'Fraud' | 'Technical' | 'General';

interface Ticket {
    id: string; subject: string; customer: string; cif: string; category: Category;
    priority: Priority; status: TStatus; agent: string; created: string; updated: string;
    slaHrs: number; responseHrs: number; breached: boolean; channel: string; rating?: number;
}

const TICKETS: Ticket[] = [
    { id: 'TKT-4401', subject: 'Unable to transfer funds internationally', customer: 'Ramesh Gupta', cif: 'CIF-00291', category: 'Payment', priority: 'Critical', status: 'In Progress', agent: 'Priya S.', created: '28 Feb 09:10', updated: '28 Feb 11:30', slaHrs: 4, responseHrs: 2.3, breached: false, channel: 'Phone', rating: undefined },
    { id: 'TKT-4402', subject: 'KYC document rejection — resubmission', customer: 'Sunita Verma', cif: 'CIF-00342', category: 'KYC', priority: 'High', status: 'Open', agent: 'Unassigned', created: '28 Feb 08:45', updated: '28 Feb 08:45', slaHrs: 8, responseHrs: 0, breached: false, channel: 'Email' },
    { id: 'TKT-4403', subject: 'Credit card blocked after travel notice', customer: 'Vikram Nair', cif: 'CIF-00481', category: 'Card', priority: 'High', status: 'Resolved', agent: 'Anand R.', created: '27 Feb 14:00', updated: '28 Feb 07:00', slaHrs: 24, responseHrs: 1.2, breached: false, channel: 'App', rating: 5 },
    { id: 'TKT-4404', subject: 'Loan statement missing March 2025', customer: 'Anita Shah', cif: 'CIF-00519', category: 'Loan', priority: 'Medium', status: 'Pending', agent: 'Meena T.', created: '27 Feb 10:30', updated: '27 Feb 16:00', slaHrs: 48, responseHrs: 5.5, breached: false, channel: 'Chat' },
    { id: 'TKT-4405', subject: 'Suspicious debit — fraud suspected', customer: 'Mohit Sharma', cif: 'CIF-00624', category: 'Fraud', priority: 'Critical', status: 'In Progress', agent: 'Priya S.', created: '28 Feb 10:00', updated: '28 Feb 10:45', slaHrs: 2, responseHrs: 0.7, breached: false, channel: 'Phone' },
    { id: 'TKT-4406', subject: 'Account locked after wrong PIN attempts', customer: 'Preet Kaur', cif: 'CIF-00711', category: 'Account', priority: 'High', status: 'Resolved', agent: 'Ravi K.', created: '27 Feb 06:00', updated: '27 Feb 09:30', slaHrs: 8, responseHrs: 0.9, breached: false, channel: 'App', rating: 4 },
    { id: 'TKT-4407', subject: 'Net banking OTP not received', customer: 'Dinesh Rao', cif: 'CIF-00398', category: 'Technical', priority: 'Medium', status: 'Open', agent: 'Anand R.', created: '28 Feb 07:30', updated: '28 Feb 07:30', slaHrs: 12, responseHrs: 0, breached: false, channel: 'Email' },
    { id: 'TKT-4408', subject: 'Fixed deposit premature closure process', customer: 'Fatima Mirza', cif: 'CIF-00822', category: 'Account', priority: 'Low', status: 'Closed', agent: 'Meena T.', created: '25 Feb 11:00', updated: '27 Feb 14:00', slaHrs: 72, responseHrs: 8.2, breached: false, channel: 'Branch', rating: 3 },
    { id: 'TKT-4409', subject: 'SLA breach — loan disbursement delayed', customer: 'Suresh Pillai', cif: 'CIF-00164', category: 'Loan', priority: 'Critical', status: 'Open', agent: 'Unassigned', created: '26 Feb 12:00', updated: '26 Feb 12:00', slaHrs: 4, responseHrs: 0, breached: true, channel: 'Email' },
    { id: 'TKT-4410', subject: 'Bill payment duplicate charge', customer: 'Kavitha Nair', cif: 'CIF-00937', category: 'Payment', priority: 'High', status: 'In Progress', agent: 'Ravi K.', created: '28 Feb 06:15', updated: '28 Feb 09:00', slaHrs: 8, responseHrs: 1.1, breached: false, channel: 'Chat' },
    { id: 'TKT-4411', subject: 'Name mismatch in PAN records', customer: 'Arun Joshi', cif: 'CIF-00483', category: 'KYC', priority: 'Medium', status: 'Pending', agent: 'Priya S.', created: '27 Feb 15:00', updated: '28 Feb 08:00', slaHrs: 48, responseHrs: 4.3, breached: false, channel: 'Branch' },
    { id: 'TKT-4412', subject: 'ATM cash withdrawal failure — debited', customer: 'Riya Bose', cif: 'CIF-01042', category: 'Card', priority: 'High', status: 'Resolved', agent: 'Anand R.', created: '27 Feb 09:00', updated: '27 Feb 22:00', slaHrs: 24, responseHrs: 2.8, breached: false, channel: 'App', rating: 5 },
];

const trendData = [{ m: 'Sep', open: 48, resolved: 39 }, { m: 'Oct', open: 62, resolved: 55 }, { m: 'Nov', open: 53, resolved: 61 }, { m: 'Dec', open: 71, resolved: 58 }, { m: 'Jan', open: 68, resolved: 72 }, { m: 'Feb', open: 44, resolved: 38 }];
const catData = [{ n: 'Payment', v: 22, c: '#6366f1' }, { n: 'Account', v: 18, c: '#3b82f6' }, { n: 'Loan', v: 16, c: '#f59e0b' }, { n: 'Card', v: 14, c: '#10b981' }, { n: 'KYC', v: 12, c: '#8b5cf6' }, { n: 'Fraud', v: 10, c: '#ef4444' }, { n: 'Technical', v: 8, c: '#06b6d4' }];
const resTimeData = [{ cat: 'Critical', avg: 1.2 }, { cat: 'High', avg: 3.4 }, { cat: 'Medium', avg: 7.8 }, { cat: 'Low', avg: 18.2 }];
const channelData = [{ ch: 'Phone', n: 34 }, { ch: 'App', n: 28 }, { ch: 'Email', n: 22 }, { ch: 'Chat', n: 14 }, { ch: 'Branch', n: 8 }];
const agentData = [
    { name: 'Priya S.', resolved: 28, avgRating: 4.7, tickets: 34, breaches: 1 },
    { name: 'Anand R.', resolved: 24, avgRating: 4.8, tickets: 29, breaches: 0 },
    { name: 'Ravi K.', resolved: 21, avgRating: 4.5, tickets: 26, breaches: 2 },
    { name: 'Meena T.', resolved: 18, avgRating: 4.3, tickets: 22, breaches: 1 },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });

const prMeta: Record<Priority, { cls: string; dot: string }> = {
    Critical: { cls: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
    High: { cls: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500' },
    Medium: { cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Low: { cls: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500' },
};
const stMeta: Record<TStatus, { cls: string; dot: string }> = {
    'Open': { cls: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500' },
    'In Progress': { cls: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500' },
    'Pending': { cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    'Resolved': { cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Closed': { cls: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
};

function WCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return <div {...fd(delay)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm', className)}>{children}</div>;
}
const CTTP = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs"><p className="font-semibold mb-1 text-slate-700 dark:text-white">{label}</p>{payload.map((p: any, i: number) => <div key={i} className="flex items-center gap-2 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} /><span className="text-slate-500">{p.name}:</span><span className="font-bold text-slate-800 dark:text-white">{p.value}</span></div>)}</div>;
};

export default function CustomerSupportTickets() {
    const [view, setView] = useState<'list' | 'detail' | 'new'>('list');
    const [search, setSearch] = useState('');
    const [prFil, setPrFil] = useState<'All' | Priority>('All');
    const [stFil, setStFil] = useState<'All' | TStatus>('All');
    const [catFil, setCatFil] = useState<'All' | Category>('All');
    const [sort, setSort] = useState<keyof Ticket>('created');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<Ticket | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    // New ticket form state
    const [nf, setNf] = useState({ subject: '', customer: '', cif: '', category: 'Account' as Category, priority: 'Medium' as Priority, channel: 'Email', description: '' });
    const [nfDone, setNfDone] = useState(false);
    // Chat state per ticket (keyed by ticket id)
    const [chatMsgs, setChatMsgs] = useState<Record<string, { from: string; time: string; msg: string }[]>>({});
    const [replyText, setReplyText] = useState('');
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = TICKETS.filter(t => (prFil === 'All' || t.priority === prFil) && (stFil === 'All' || t.status === stFil) && (catFil === 'All' || t.category === catFil) && (!q || t.subject.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q)));
        return [...r].sort((a, b) => { const av = a[sort] as any, bv = b[sort] as any; return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1); });
    }, [search, prFil, stFil, catFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof Ticket) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };

    const open_n = TICKETS.filter(t => t.status === 'Open').length;
    const inProg_n = TICKETS.filter(t => t.status === 'In Progress').length;
    const resolved_n = TICKETS.filter(t => t.status === 'Resolved').length;
    const breached_n = TICKETS.filter(t => t.breached).length;
    const avgResp = (TICKETS.filter(t => t.responseHrs > 0).reduce((s, t) => s + t.responseHrs, 0) / TICKETS.filter(t => t.responseHrs > 0).length).toFixed(1);

    const doRefresh = () => {
        setRefreshing(true);
        setSearch(''); setPrFil('All'); setStFil('All'); setCatFil('All'); setPage(1);
        setTimeout(() => setRefreshing(false), 800);
    };

    const openDetail = (t: Ticket) => { setSelected(t); setView('detail'); setReplyText(''); };

    const sendReply = () => {
        if (!replyText.trim() || !selected) return;
        const now = new Date();
        const timeStr = `${now.getDate()} Feb ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        setChatMsgs(prev => ({ ...prev, [selected.id]: [...(prev[selected.id] ?? []), { from: 'Agent (You)', time: timeStr, msg: replyText.trim() }] }));
        setReplyText('');
    };

    // ── New Ticket Form Page ─────────────────────────────────────────────────
    if (view === 'new') {
        return (
            <div className="pb-10 max-w-2xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => { setView('list'); setNfDone(false); }} className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all"><ArrowUpRight size={14} style={{ transform: 'rotate(180deg)' }} /></button>
                    <div><p className="text-xs text-slate-400">Support Tickets / New Ticket</p><h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><Plus size={18} className="text-indigo-500" />Create New Ticket</h1></div>
                </div>
                {nfDone ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mb-4"><CheckCircle2 size={30} className="text-emerald-500" /></div>
                        <p className="text-lg font-bold text-slate-800 dark:text-white mb-1">Ticket Created!</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">TKT-{4413 + Math.floor(Math.random() * 10)} has been opened and assigned to the queue.</p>
                        <div className="flex gap-3">
                            <button onClick={() => { setNfDone(false); setNf({ subject: '', customer: '', cif: '', category: 'Account', priority: 'Medium', channel: 'Email', description: '' }); }} className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">New Ticket</button>
                            <button onClick={() => { setView('list'); setNfDone(false); }} className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">Back to Registry</button>
                        </div>
                    </div>
                ) : (
                    <WCard className="p-6 space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[{ l: 'Customer Name', k: 'customer', ph: 'Full name' }, { l: 'CIF / Account ID', k: 'cif', ph: 'CIF-XXXXX' }].map(f => (
                                <div key={f.k}><label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">{f.l} <span className="text-red-500">*</span></label>
                                    <input value={(nf as any)[f.k]} onChange={e => setNf(p => ({ ...p, [f.k]: e.target.value }))} placeholder={f.ph} className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40" /></div>
                            ))}
                        </div>
                        <div><label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Subject <span className="text-red-500">*</span></label>
                            <input value={nf.subject} onChange={e => setNf(p => ({ ...p, subject: e.target.value }))} placeholder="Brief description of the issue" className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40" /></div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[{ l: 'Category', k: 'category', opts: ['Account', 'Payment', 'Loan', 'Card', 'KYC', 'Fraud', 'Technical', 'General'] }, { l: 'Priority', k: 'priority', opts: ['Critical', 'High', 'Medium', 'Low'] }, { l: 'Channel', k: 'channel', opts: ['Phone', 'App', 'Email', 'Chat', 'Branch'] }].map(f => (
                                <div key={f.k}><label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">{f.l}</label>
                                    <select value={(nf as any)[f.k]} onChange={e => setNf(p => ({ ...p, [f.k]: e.target.value }))} className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">{f.opts.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                            ))}
                        </div>
                        <div><label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Description <span className="text-red-500">*</span></label>
                            <textarea value={nf.description} onChange={e => setNf(p => ({ ...p, description: e.target.value }))} rows={4} placeholder="Provide a detailed description of the issue…" className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 resize-none" />
                            <p className="text-[10px] text-slate-400 mt-1">{nf.description.length} characters</p></div>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-neutral-800">
                            <button onClick={() => setView('list')} className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Cancel</button>
                            <button onClick={() => { if (nf.subject && nf.customer && nf.description) setNfDone(true); }} disabled={!nf.subject || !nf.customer || !nf.description}
                                className={cn('flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl transition-all', nf.subject && nf.customer && nf.description ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 dark:shadow-none' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400 cursor-not-allowed')}>
                                <Plus size={13} />Submit Ticket
                            </button>
                        </div>
                    </WCard>
                )}
            </div>
        );
    }

    // ── Ticket Detail ────────────────────────────────────────────────────────
    if (view === 'detail' && selected) {
        const initialMsgs = [
            { from: 'Customer', time: '28 Feb 09:10', msg: 'I tried initiating an international wire transfer of $2,000 to my account in the US but keep receiving an error: "Transaction limit exceeded." My limit is $5,000/day. Please assist.' },
            { from: 'Agent (Priya S.)', time: '28 Feb 09:42', msg: 'Thank you for reaching out! I can see this is flagged by our compliance module. Your international transfer limit has a separate cap of $1,500/transaction for first-time international transfers. I\'ve escalated for a limit review. ETA: 2 hours.' },
            { from: 'Customer', time: '28 Feb 10:15', msg: 'Thank you for the prompt response. Please expedite — I need this done today.' },
        ];
        const allMsgs = [...initialMsgs, ...(chatMsgs[selected.id] ?? [])];
        return (
            <div className="pb-10">
                <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => { setSelected(null); setView('list'); }} className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                        <ArrowUpRight size={14} style={{ transform: 'rotate(180deg)' }} />
                    </button>
                    <div><p className="text-xs text-slate-400">Support Tickets / Ticket Detail</p><h1 className="text-xl font-bold text-slate-900 dark:text-white">{selected.id}</h1></div>
                    <div className="ml-auto flex gap-2">
                        <span className={cn('text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5', prMeta[selected.priority].cls)}><span className={cn('w-1.5 h-1.5 rounded-full', prMeta[selected.priority].dot)} />{selected.priority}</span>
                        <span className={cn('text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5', stMeta[selected.status].cls)}><span className={cn('w-1.5 h-1.5 rounded-full', stMeta[selected.status].dot)} />{selected.status}</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-5">
                        <WCard className="p-5">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-1">{selected.subject}</h3>
                            <div className="flex flex-wrap gap-3 text-[10px] text-slate-400 mt-2">
                                {[{ l: 'Customer', v: selected.customer }, { l: 'CIF', v: selected.cif }, { l: 'Category', v: selected.category }, { l: 'Channel', v: selected.channel }].map(i => <div key={i.l}><span className="text-[9px] uppercase tracking-wide">{i.l}: </span><span className="font-semibold text-slate-600 dark:text-slate-300">{i.v}</span></div>)}
                            </div>
                        </WCard>
                        <WCard className="p-5">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Conversation ({allMsgs.length})</p>
                            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                                {allMsgs.map((m, i) => (
                                    <div key={i} className={cn('flex gap-3', m.from === 'Customer' ? 'flex-row-reverse' : '')}>
                                        <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold', m.from === 'Customer' ? 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400' : 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400')}>
                                            {m.from === 'Customer' ? 'CU' : 'AG'}
                                        </div>
                                        <div className={cn('max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed', m.from === 'Customer' ? 'bg-indigo-50 dark:bg-indigo-900/10 text-indigo-900 dark:text-indigo-200 rounded-tr-none' : 'bg-slate-50 dark:bg-neutral-800/60 text-slate-700 dark:text-slate-300 rounded-tl-none')}>
                                            <p className="font-bold text-[10px] mb-1 opacity-60">{m.from} · {m.time}</p>
                                            {m.msg}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 flex gap-2">
                                <input
                                    value={replyText}
                                    onChange={e => setReplyText(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && sendReply()}
                                    placeholder="Type a reply and press Enter or Send…"
                                    className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
                                />
                                <button onClick={sendReply} disabled={!replyText.trim()}
                                    className={cn('px-4 py-2.5 text-xs font-bold rounded-xl transition-colors flex-shrink-0', replyText.trim() ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400 cursor-not-allowed')}>
                                    Send
                                </button>
                            </div>
                        </WCard>
                    </div>
                    <div className="space-y-4">
                        <WCard className="p-4">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Ticket Info</p>
                            {[{ l: 'Ticket ID', v: selected.id }, { l: 'Created', v: selected.created }, { l: 'Last Updated', v: selected.updated }, { l: 'Assigned To', v: selected.agent }, { l: 'SLA Limit', v: `${selected.slaHrs}h` }, { l: 'Response Time', v: selected.responseHrs > 0 ? `${selected.responseHrs}h` : 'Awaiting' }, { l: 'Channel', v: selected.channel }].map(r => (
                                <div key={r.l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                    <span className="text-[11px] text-slate-400">{r.l}</span><span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{r.v}</span>
                                </div>
                            ))}
                        </WCard>
                        {selected.rating && <WCard className="p-4">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Customer Rating</p>
                            <div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={18} className={s <= selected.rating! ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'} />)}</div>
                        </WCard>}
                        <div className="space-y-2">
                            {[{ l: 'Mark Resolved', cl: 'bg-emerald-600 hover:bg-emerald-700 text-white' }, { l: 'Escalate', cl: 'border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10' }, { l: 'Reassign Agent', cl: 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800' }].map(a => (
                                <button key={a.l} className={cn('w-full py-2.5 text-xs font-semibold rounded-xl border border-transparent transition-colors', a.cl)}>{a.l}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><Headphones size={22} className="text-indigo-500" />Customer Support Tickets</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Account · Payment · Loan · Card · KYC · Fraud · Technical issues</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm"><RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />Refresh</button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm"><Download size={13} />Export</button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none"><Plus size={13} />New Ticket</button>
                </div>
            </div>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { l: 'Total Tickets', v: TICKETS.length.toString(), icon: <MessageSquare size={17} />, col: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400', sub: 'All time' },
                    { l: 'Open', v: open_n.toString(), icon: <Zap size={17} />, col: 'bg-sky-50     dark:bg-sky-900/20     text-sky-600     dark:text-sky-400', sub: 'Awaiting action' },
                    { l: 'In Progress', v: inProg_n.toString(), icon: <Clock size={17} />, col: 'bg-amber-50   dark:bg-amber-900/20   text-amber-600   dark:text-amber-400', sub: 'Being worked on' },
                    { l: 'Resolved', v: resolved_n.toString(), icon: <CheckCircle2 size={17} />, col: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', sub: 'This month' },
                    { l: 'SLA Breached', v: breached_n.toString(), icon: <AlertTriangle size={17} />, col: 'bg-red-50    dark:bg-red-900/20     text-red-600     dark:text-red-400', sub: 'Needs attention' },
                    { l: 'Avg. Response', v: `${avgResp}h`, icon: <TrendingUp size={17} />, col: 'bg-slate-100  dark:bg-neutral-800    text-slate-600   dark:text-slate-400', sub: 'First response', },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.04} className="p-4">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-xl font-bold text-slate-900 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[10px] text-slate-300 dark:text-neutral-600 mt-1">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* Priority Filter Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {([['Critical', '#ef4444', TICKETS.filter(t => t.priority === 'Critical').length], ['High', '#f97316', TICKETS.filter(t => t.priority === 'High').length], ['Medium', '#eab308', TICKETS.filter(t => t.priority === 'Medium').length], ['Low', '#6366f1', TICKETS.filter(t => t.priority === 'Low').length]] as const).map(([p, c, n], i) => {
                    const isA = prFil === p;
                    return (
                        <motion.button key={p} {...fd(0.16 + i * 0.04)} onClick={() => { setPrFil(isA ? 'All' : p as Priority); setPage(1); }}
                            style={isA ? { background: c, borderColor: c } : {}} className={cn('p-4 rounded-xl border text-left transition-all hover:shadow-md', isA ? 'border-transparent shadow-md text-white' : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}>
                            <div className="flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: isA ? 'rgba(255,255,255,0.7)' : c }} /><span className={cn('text-[10px] font-bold uppercase tracking-wider', isA ? 'text-white/80' : 'text-slate-400')}>{p}</span></div>
                            <p className={cn('text-2xl font-bold', isA ? 'text-white' : 'text-slate-800 dark:text-white')}>{n}</p>
                            <p className={cn('text-[10px] mt-0.5', isA ? 'text-white/70' : 'text-slate-400')}>{Math.round((n / TICKETS.length) * 100)}% of total</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <WCard delay={0.20} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Ticket Volume Trend</h3><p className="text-xs text-slate-400 mt-0.5">Open vs resolved per month</p></div>
                        <div className="flex gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Open</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Resolved</span>
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    {[['gi', '#6366f1'], ['ge', '#10b981']].map(([id, c]) => <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} stopOpacity={0.2} /><stop offset="100%" stopColor={c} stopOpacity={0} /></linearGradient>)}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="open" name="Open" stroke="#6366f1" strokeWidth={2} fill="url(#gi)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2} fill="url(#ge)" dot={{ r: 3, fill: '#10b981' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-2"><h3 className="text-sm font-bold text-slate-800 dark:text-white">By Category</h3><p className="text-xs text-slate-400 mt-0.5">Ticket distribution</p></div>
                    <div className="px-3 pb-2 h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie isAnimationActive={false} data={catData} cx="50%" cy="50%" innerRadius={40} outerRadius={62} dataKey="v" stroke="none" paddingAngle={2}>{catData.map((d, i) => <Cell key={i} fill={d.c} />)}</Pie><Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} /></PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-1.5">
                        {catData.map(d => (
                            <div key={d.n} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.c }} /><span className="text-slate-500 dark:text-slate-400">{d.n}</span></div>
                                <div className="flex items-center gap-2"><div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${d.v}%`, backgroundColor: d.c }} /></div><span className="font-semibold text-slate-700 dark:text-slate-300">{d.v}%</span></div>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Avg. Resolution Time</h3><p className="text-xs text-slate-400 mt-0.5">Hours by priority</p></div>
                    <div className="px-3 pb-5 h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={resTimeData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="cat" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="avg" name="Avg Hours" radius={[6, 6, 0, 0]} barSize={32}>
                                    {resTimeData.map((_, i) => <Cell key={i} fill={['#ef4444', '#f97316', '#eab308', '#6366f1'][i]} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
                <WCard delay={0.25}>
                    <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Channel Distribution</h3><p className="text-xs text-slate-400 mt-0.5">Tickets by contact channel</p></div>
                    <div className="px-5 pb-5 space-y-3 mt-2">
                        {channelData.map((d, i) => {
                            const pct = Math.round((d.n / channelData[0].n) * 100);
                            const cols = ['bg-indigo-500', 'bg-sky-500', 'bg-amber-500', 'bg-emerald-500', 'bg-purple-500'];
                            return (
                                <div key={d.ch}>
                                    <div className="flex items-center justify-between mb-1"><span className="text-xs font-medium text-slate-600 dark:text-slate-400">{d.ch}</span><span className="text-xs font-bold text-slate-700 dark:text-slate-300">{d.n}</span></div>
                                    <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className={cn('h-full rounded-full', cols[i])} /></div>
                                </div>
                            );
                        })}
                    </div>
                </WCard>
                <WCard delay={0.26}>
                    <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Agent Leaderboard</h3><p className="text-xs text-slate-400 mt-0.5">Top performers this month</p></div>
                    <div className="px-5 pb-5 space-y-3">
                        {agentData.map((a, i) => (
                            <div key={a.name} className="flex items-center gap-3">
                                <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold', ['bg-amber-100 text-amber-700', 'bg-slate-100 text-slate-600', 'bg-orange-100 text-orange-700', 'bg-indigo-100 text-indigo-700'][i])}>{i + 1}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{a.name}</p><div className="flex items-center gap-0.5"><Star size={10} className="text-amber-400 fill-amber-400" /><span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{a.avgRating}</span></div></div>
                                    <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${(a.resolved / agentData[0].resolved) * 100}%` }} /></div>
                                    <p className="text-[9px] text-slate-400 mt-0.5">{a.resolved} resolved · {a.tickets} total · {a.breaches} breach{a.breaches !== 1 ? 'es' : ''}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* Ticket Table */}
            <WCard delay={0.28}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Ticket Registry</h3><p className="text-xs text-slate-400 mt-0.5">{filtered.length} tickets · click row to open</p></div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative"><Search size={13} className="absolute left-3 top-2.5 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search tickets…" className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-40" /></div>
                        {[{ v: stFil, fn: (v: any) => { setStFil(v); setPage(1); }, opts: ['All', 'Open', 'In Progress', 'Pending', 'Resolved', 'Closed'], l: 'Status' },
                        { v: catFil, fn: (v: any) => { setCatFil(v); setPage(1); }, opts: ['All', 'Account', 'Payment', 'Loan', 'Card', 'KYC', 'Fraud', 'Technical', 'General'], l: 'Category' },
                        ].map(f => (
                            <div key={f.l} className="relative"><select value={f.v} onChange={e => f.fn(e.target.value)} className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"><option value="All">All {f.l}</option>{f.opts.slice(1).map(o => <option key={o} value={o}>{o}</option>)}</select><ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" /></div>
                        ))}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[{ k: 'id', l: 'Ticket ID' }, { k: 'subject', l: 'Subject' }, { k: 'customer', l: 'Customer' }, { k: 'category', l: 'Category' }, { k: 'priority', l: 'Priority' }, { k: 'status', l: 'Status' }, { k: 'agent', l: 'Agent' }, { k: 'created', l: 'Created' }, { k: '', l: '' }].map(h => (
                                    <th key={h.l} onClick={() => h.k && hs(h.k as any)} className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">{h.l}{sort === h.k && <span className="text-indigo-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((t, i) => {
                                    const pr = prMeta[t.priority], st = stMeta[t.status];
                                    return (
                                        <tr key={t.id}
                                            onClick={() => openDetail(t)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1.5"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{t.id}</span>{t.breached && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400">SLA!</span>}</div></td>
                                            <td className="py-3.5 px-4 max-w-[180px]"><p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{t.subject}</p></td>
                                            <td className="py-3.5 px-4"><div><p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t.customer}</p><p className="text-[10px] text-slate-400">{t.cif}</p></div></td>
                                            <td className="py-3.5 px-4"><span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400">{t.category}</span></td>
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1.5"><div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', pr.dot)} /><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', pr.cls)}>{t.priority}</span></div></td>
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1.5"><div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} /><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', st.cls)}>{t.status}</span></div></td>
                                            <td className="py-3.5 px-4"><p className="text-xs text-slate-500 dark:text-slate-400">{t.agent}</p></td>
                                            <td className="py-3.5 px-4"><p className="text-[10px] text-slate-400 whitespace-nowrap">{t.created}</p></td>
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={e => { e.stopPropagation(); setSelected(t); }} className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors"><Eye size={12} /></button>
                                                <button onClick={e => e.stopPropagation()} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors"><MoreHorizontal size={12} /></button>
                                            </div></td>
                                        </tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-4 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} tickets · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs rounded-lg transition-colors', n === page ? 'bg-indigo-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>)}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
