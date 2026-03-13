import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Key, CheckCircle2, AlertCircle, XCircle, Clock, Download, Search, Shield, AlertTriangle, RefreshCw, Lock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });

const PIN_LOG = [
    { id: 'PIN-001', holder: 'Priya Mehta', card: '••8741', type: 'Debit', event: 'PIN Set', channel: 'Net Banking', time: '27 Feb 2025', status: 'Success' },
    { id: 'PIN-002', holder: 'Deepak K.', card: '••3312', type: 'Debit', event: 'PIN Blocked (3 fails)', 'channel': 'ATM', time: '28 Feb 2025', status: 'Blocked' },
    { id: 'PIN-003', holder: 'Rajan Mehta', card: '••4491', type: 'Debit', event: 'PIN Reset', channel: 'Branch', time: '26 Feb 2025', status: 'Success' },
    { id: 'PIN-004', holder: 'Ramesh Kumar', card: '••3390', type: 'Debit', event: 'PIN Change', channel: 'Mobile App', time: '25 Feb 2025', status: 'Success' },
    { id: 'PIN-005', holder: 'Kamla Devi', card: '••8821', type: 'Credit', event: 'PIN Unblocked', channel: 'IVR', time: '24 Feb 2025', status: 'Success' },
    { id: 'PIN-006', holder: 'Vikram Nair', card: '••5644', type: 'Credit', event: 'PIN Failed', channel: 'ATM', time: '23 Feb 2025', status: 'Failed' },
    { id: 'PIN-007', holder: 'Anita Sharma', card: '••3341', type: 'Prepaid', 'event': 'PIN Forgot – OTP', channel: 'Net Banking', time: '22 Feb 2025', status: 'Success' },
    { id: 'PIN-008', holder: 'Sanjay Kapoor', card: '••8812', type: 'Credit', event: 'PIN Blocked', channel: 'POS', time: '21 Feb 2025', status: 'Blocked' },
    { id: 'PIN-009', holder: 'Lakshmi Reddy', card: '••9921', type: 'Credit', event: 'PIN Set (new card)', channel: 'Courier OTP', time: '20 Feb 2025', status: 'Success' },
    { id: 'PIN-010', holder: 'Dinesh Joshi', card: '••0091', type: 'Debit', event: 'PIN Reset', channel: 'Branch', time: '19 Feb 2025', status: 'Success' },
];
const WEEKLY = [{ w: 'W1', success: 14, failed: 3, blocked: 2 }, { w: 'W2', success: 18, failed: 5, blocked: 3 }, { w: 'W3', success: 12, failed: 2, blocked: 4 }, { w: 'W4', success: 22, failed: 4, blocked: 1 }];
const CHANNEL = [{ ch: 'Net Banking', cnt: 12, color: '#6366f1' }, { ch: 'Mobile App', cnt: 9, color: '#10b981' }, { ch: 'Branch', cnt: 7, color: '#f59e0b' }, { ch: 'ATM', cnt: 6, color: '#ef4444' }, { ch: 'IVR / OTP', cnt: 4, color: '#94a3b8' }];
const ST: { [k: string]: { badge: string, icon: any } } = {
    Success: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={10} /> },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', icon: <Lock size={10} /> },
    Failed: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <AlertTriangle size={10} /> },
};
const totalCh = CHANNEL.reduce((s, c) => s + c.cnt, 0);

export default function PINManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [stFilter, setStFilter] = useState('All');
    const filtered = PIN_LOG.filter(r =>
        (stFilter === 'All' || r.status === stFilter) &&
        (search === '' || r.holder.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center"><Key size={16} className="text-violet-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">PIN Management</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {PIN_LOG.length} events · {PIN_LOG.filter(r => r.status === 'Blocked').length} currently blocked</p>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors self-start"><Download size={13} />Export</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { l: 'Total Events', v: PIN_LOG.length, icon: <Key size={18} />, c: 'text-violet-600', b: 'bg-violet-50 dark:bg-violet-900/20' },
                    { l: 'Successful', v: PIN_LOG.filter(r => r.status === 'Success').length, icon: <CheckCircle2 size={18} />, c: 'text-emerald-600', b: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { l: 'Blocked', v: PIN_LOG.filter(r => r.status === 'Blocked').length, icon: <Lock size={18} />, c: 'text-rose-600', b: 'bg-rose-50 dark:bg-rose-900/20' },
                    { l: 'Failed Attempts', v: PIN_LOG.filter(r => r.status === 'Failed').length, icon: <AlertTriangle size={18} />, c: 'text-amber-600', b: 'bg-amber-50 dark:bg-amber-900/20' },
                ].map((k, i) => (
                    <div key={k.l} {...fade(0.04 + i * 0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start hover:shadow-md transition-shadow">
                        <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0', k.b)}><span className={k.c}>{k.icon}</span></div>
                        <div><p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{k.l}</p><p className="text-2xl font-bold text-slate-800 dark:text-white mt-0.5">{k.v}</p></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Weekly PIN Events</h3>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={WEEKLY} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="w" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                <Bar isAnimationActive={false} dataKey="success" name="Success" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="failed" name="Failed" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="blocked" name="Blocked" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">By Channel</h3>
                    <div className="space-y-3">
                        {CHANNEL.map(c => (
                            <div key={c.ch}>
                                <div className="flex justify-between text-xs mb-1"><span className="text-slate-600 dark:text-slate-400 font-medium">{c.ch}</span><span className="font-bold text-slate-800 dark:text-white">{c.cnt}</span></div>
                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ backgroundColor: c.color }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">PIN Activity Log ({filtered.length})</h3>
                    <div className="flex items-center gap-2">
                        {(['All', 'Success', 'Blocked', 'Failed'] as const).map(f => <button key={f} onClick={() => setStFilter(f)} className={cn('px-2.5 py-1.5 text-[10px] font-semibold rounded-lg transition-all', stFilter === f ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{f}</button>)}
                        <div className="relative"><Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" className="pl-7 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 transition w-32" /></div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>{['Ref ID', 'Card Holder', 'Card', 'Type', 'Event', 'Channel', 'Time', 'Status', 'Action'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map((r, i) => (
                                <tr key={r.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-violet-600 dark:text-violet-400">{r.id}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">{r.holder}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-slate-500">{r.card}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-600 dark:text-slate-400">{r.type}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs font-medium text-slate-700 dark:text-slate-300">{r.event}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{r.channel}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400 whitespace-nowrap">{r.time}</span></td>
                                    <td className="px-4 py-3"><span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full', ST[r.status].badge)}>{ST[r.status].icon}{r.status}</span></td>
                                    <td className="px-4 py-3">
                                        {r.status === 'Blocked' && <button className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 transition-colors"><RefreshCw size={10} />Unblock</button>}
                                        {r.status !== 'Blocked' && <button className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-colors">View</button>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
