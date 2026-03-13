import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Lock, Unlock, Shield, AlertCircle, CheckCircle2, Clock, Search, Download, ChevronRight, CreditCard, Eye, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });

const BLOCK_LOG = [
    { id: 'BU-001', holder: 'Priya Mehta', card: '••8741', type: 'Debit', action: 'Blocked', reason: 'Reported Lost', by: 'Customer Request', time: '28 Feb 2025 10:22 AM', status: 'Active Block' },
    { id: 'BU-002', holder: 'Deepak K.', card: '••3312', type: 'Debit', action: 'Blocked', reason: 'Suspicious Transaction', by: 'System Auto-block', time: '28 Feb 2025 09:15 AM', status: 'Active Block' },
    { id: 'BU-003', holder: 'Kamla Devi', card: '••8821', type: 'Debit', action: 'Blocked', reason: 'Customer Inactive Request', by: 'Customer Request', time: '27 Feb 2025 03:45 PM', status: 'Active Block' },
    { id: 'BU-004', holder: 'Vikram Nair', card: '••5644', type: 'Credit', action: 'Unblocked', reason: 'OTP Verified, Card Found', by: 'Branch Officer', time: '26 Feb 2025 11:00 AM', status: 'Unblocked' },
    { id: 'BU-005', holder: 'Sanjay Kapoor', card: '••8812', type: 'Credit', action: 'Blocked', reason: 'Multiple failed PINs', by: 'System Auto-block', time: '25 Feb 2025 08:30 AM', status: 'Active Block' },
    { id: 'BU-006', holder: 'Lakshmi Reddy', card: '••9921', type: 'Credit', action: 'Unblocked', reason: 'Verified by KYC', by: 'KYC Officer', time: '24 Feb 2025 02:10 PM', status: 'Unblocked' },
    { id: 'BU-007', holder: 'Anita Sharma', card: '••3341', type: 'Prepaid', action: 'Blocked', reason: 'Repeated merchant dispute', by: 'Risk Team', time: '23 Feb 2025 04:55 PM', status: 'Active Block' },
    { id: 'BU-008', holder: 'Dinesh Joshi', card: '••0091', type: 'Debit', action: 'Unblocked', reason: 'New card issued — old closed', by: 'Branch Officer', time: '22 Feb 2025 10:00 AM', status: 'Unblocked' },
];
const WEEKLY = [{ w: 'W1', blocks: 8, unblocks: 4 }, { w: 'W2', blocks: 12, unblocks: 7 }, { w: 'W3', blocks: 6, unblocks: 10 }, { w: 'W4', blocks: 9, unblocks: 6 }];
const REASON_DATA = [{ r: 'Lost/Stolen', cnt: 12, color: '#f43f5e' }, { r: 'Auto-block', cnt: 9, color: '#f59e0b' }, { r: 'Failed PIN', cnt: 6, color: '#6366f1' }, { r: 'Dispute', cnt: 3, color: '#10b981' }, { r: 'Other', cnt: 4, color: '#94a3b8' }];

export default function CardBlockUnblock({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [actionFilter, setActionFilter] = useState('All');
    const filtered = BLOCK_LOG.filter(r =>
        (actionFilter === 'All' || r.action === actionFilter) &&
        (search === '' || r.holder.toLowerCase().includes(search.toLowerCase()))
    );
    const blocked = BLOCK_LOG.filter(r => r.status === 'Active Block').length;
    const unblocked = BLOCK_LOG.filter(r => r.status === 'Unblocked').length;

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center"><Lock size={16} className="text-rose-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Card Block / Unblock</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {BLOCK_LOG.length} events · {blocked} currently blocked</p>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors self-start"><Download size={13} />Export</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Events', value: BLOCK_LOG.length, icon: <CreditCard size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', delay: 0.04 },
                    { label: 'Active Blocks', value: blocked, icon: <Lock size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', delay: 0.08 },
                    { label: 'Unblocked Today', value: unblocked, icon: <Unlock size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', delay: 0.12 },
                    { label: 'Auto-blocks', value: BLOCK_LOG.filter(r => r.by.includes('Auto')).length, icon: <AlertTriangle size={18} />, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', delay: 0.16 },
                ].map(k => (
                    <div key={k.label} {...fade(k.delay)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start hover:shadow-md transition-shadow">
                        <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.color}>{k.icon}</span></div>
                        <div><p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{k.label}</p><p className="text-2xl font-bold text-slate-800 dark:text-white mt-0.5">{k.value}</p></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Weekly Block vs Unblock</h3>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={WEEKLY} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="w" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                <Bar isAnimationActive={false} dataKey="blocks" name="Blocks" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={20} />
                                <Bar isAnimationActive={false} dataKey="unblocks" name="Unblocks" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Block Reasons</h3>
                    <div className="space-y-3">
                        {REASON_DATA.map(r => (
                            <div key={r.r}>
                                <div className="flex items-center justify-between text-xs mb-1"><span className="text-slate-600 dark:text-slate-400 font-medium">{r.r}</span><span className="font-bold text-slate-800 dark:text-white">{r.cnt}</span></div>
                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ backgroundColor: r.color }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Activity Log ({filtered.length})</h3>
                    <div className="flex items-center gap-2">
                        {(['All', 'Blocked', 'Unblocked'] as const).map(f => <button key={f} onClick={() => setActionFilter(f)} className={cn('px-3 py-1.5 text-[10px] font-semibold rounded-lg transition-all', actionFilter === f ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{f}</button>)}
                        <div className="relative"><Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition w-36" /></div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>{['Ref ID', 'Card Holder', 'Card', 'Type', 'Action', 'Reason', 'Actioned By', 'Time', 'Status'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map((r, i) => (
                                <tr key={r.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{r.id}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">{r.holder}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs font-mono text-slate-500">{r.card}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-600 dark:text-slate-400">{r.type}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', r.action === 'Blocked' ? 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400')}>{r.action === 'Blocked' ? <Lock size={10} className="inline mr-1" /> : <Unlock size={10} className="inline mr-1" />}{r.action}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-500 max-w-[120px] block truncate">{r.reason}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400">{r.by}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400 whitespace-nowrap">{r.time}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', r.status === 'Active Block' ? 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' : 'bg-slate-100 text-slate-500 dark:bg-neutral-800')}>{r.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
