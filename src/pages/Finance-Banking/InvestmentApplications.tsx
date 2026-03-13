import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { FileText, Search, Download, ChevronRight, CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import InvAppDetailView from './InvAppDetailView';

type AppStatus = 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Documents Pending';
type ProdType = 'FD' | 'RD' | 'Mutual Fund' | 'Bonds' | 'SIP';
interface InvApp { id: string; appNo: string; customer: string; customerId: string; product: ProdType; amount: number; submittedDate: string; status: AppStatus; branch: string; officer: string; kycStatus: 'Verified' | 'Pending' | 'Failed'; }
const APPS: InvApp[] = [
    { id: 'A001', appNo: 'INVAPP-2025-0011', customer: 'Rajan Mehta', customerId: 'CUS-10018', product: 'FD', amount: 500000, submittedDate: '28 Feb 2025', status: 'Approved', branch: 'Andheri East', officer: 'Priya Desai', kycStatus: 'Verified' },
    { id: 'A002', appNo: 'INVAPP-2025-0022', customer: 'Nisha Khan', customerId: 'CUS-40011', product: 'SIP', amount: 5000, submittedDate: '02 Mar 2025', status: 'Documents Pending', branch: 'Dadar', officer: 'Anjali Rao', kycStatus: 'Pending' },
    { id: 'A003', appNo: 'INVAPP-2025-0033', customer: 'Arun Verma', customerId: 'CUS-40022', product: 'Mutual Fund', amount: 200000, submittedDate: '01 Mar 2025', status: 'Under Review', branch: 'Powai', officer: 'Suresh Mehta', kycStatus: 'Verified' },
    { id: 'A004', appNo: 'INVAPP-2025-0044', customer: 'Sunita Patil', customerId: 'CUS-40033', product: 'Bonds', amount: 500000, submittedDate: '28 Feb 2025', status: 'Approved', branch: 'Kurla', officer: 'Arun Mehta', kycStatus: 'Verified' },
    { id: 'A005', appNo: 'INVAPP-2025-0055', customer: 'Kartik Rao', customerId: 'CUS-40044', product: 'RD', amount: 10000, submittedDate: '03 Mar 2025', status: 'Submitted', branch: 'Thane', officer: 'Meera Joshi', kycStatus: 'Pending' },
    { id: 'A006', appNo: 'INVAPP-2025-0066', customer: 'Deepa Singh', customerId: 'CUS-40055', product: 'FD', amount: 300000, submittedDate: '01 Mar 2025', status: 'Rejected', branch: 'Fort', officer: 'Ramesh Iyer', kycStatus: 'Failed' },
    { id: 'A007', appNo: 'INVAPP-2025-0077', customer: 'Vinay Kumar', customerId: 'CUS-40066', product: 'SIP', amount: 3000, submittedDate: '03 Mar 2025', status: 'Submitted', branch: 'Mulund', officer: 'Anjali Rao', kycStatus: 'Verified' },
];
const STATUS_CFG: Record<AppStatus, { badge: string; dot: string; icon: React.ReactNode }> = {
    'Submitted': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500', icon: <FileText size={12} /> },
    'Under Review': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', icon: <Clock size={12} /> },
    'Approved': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={12} /> },
    'Rejected': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500', icon: <XCircle size={12} /> },
    'Documents Pending': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', icon: <AlertCircle size={12} /> },
};
const PROD_COLOR: Record<ProdType, string> = { 'FD': '#0ea5e9', 'RD': '#6366f1', 'Mutual Fund': '#f59e0b', 'Bonds': '#10b981', 'SIP': '#8b5cf6' };
const STATUS_COUNTS = [{ name: 'Submitted', value: APPS.filter(a => a.status === 'Submitted').length, color: '#0ea5e9' }, { name: 'Under Review', value: APPS.filter(a => a.status === 'Under Review').length, color: '#f59e0b' }, { name: 'Doc Pending', value: APPS.filter(a => a.status === 'Documents Pending').length, color: '#f97316' }, { name: 'Approved', value: APPS.filter(a => a.status === 'Approved').length, color: '#10b981' }, { name: 'Rejected', value: APPS.filter(a => a.status === 'Rejected').length, color: '#ef4444' }];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
export default function InvestmentApplications({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState(''); const [statusF, setStatusF] = useState<AppStatus | 'All'>('All');
    const [selectedApp, setSelectedApp] = useState<InvApp | null>(null);
    const filtered = [...APPS].filter(a => (!search || (a.customer.toLowerCase().includes(search.toLowerCase()) || a.appNo.toLowerCase().includes(search.toLowerCase()))) && (statusF === 'All' || a.status === statusF));
    const pending = APPS.filter(a => ['Submitted', 'Under Review', 'Documents Pending'].includes(a.status)).length;
    const approved = APPS.filter(a => a.status === 'Approved').length;
    const totalVal = APPS.reduce((s, a) => s + a.amount, 0);
    if (selectedApp) return <InvAppDetailView app={selectedApp} onBack={() => setSelectedApp(null)} />;
    return (
        <div className="space-y-6 pb-10">
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-sky-600 transition-colors">Investments</button><ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Investment Applications</span></div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none"><FileText size={16} className="text-white" /></div>
                        Investment Applications
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{APPS.length} total · {pending} pending action · {approved} approved · {fmtL(totalVal)} applied amount</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start sm:self-auto"><Download size={13} /> Export</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">{STATUS_COUNTS.map((s, i) => (
                <div key={s.name} {...fd(i * 0.05)} className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', statusF === s.name.replace(' ', '_') && 'ring-2 ring-offset-1')} onClick={() => setStatusF(statusF === s.name as any ? 'All' : s.name as AppStatus)}>
                    <div><p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-slate-400 mt-0.5">{s.name}</p></div>
                </div>
            ))}</div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Applications by Product & Status</h3>
                    <div className="h-[170px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={['FD', 'RD', 'Mutual Fund', 'Bonds', 'SIP'].map(p => ({ name: p, approved: APPS.filter(a => a.product === p && a.status === 'Approved').length, pending: APPS.filter(a => a.product === p && ['Submitted', 'Under Review', 'Documents Pending'].includes(a.status)).length, rejected: APPS.filter(a => a.product === p && a.status === 'Rejected').length }))} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}><CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} /><Tooltip /><Bar isAnimationActive={false} dataKey="approved" name="Approved" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} /><Bar isAnimationActive={false} dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} /><Bar isAnimationActive={false} dataKey="rejected" name="Rejected" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={14} /></BarChart></ResponsiveContainer></div>
                </div>
                <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Recent Activity</h3>
                    <div className="space-y-2 mt-3 max-h-[200px] overflow-y-auto pr-1">{APPS.slice(0, 5).map((a, i) => {
                        const sc = STATUS_CFG[a.status]; return (<div key={a.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                            <div className={cn('w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0', sc.badge)}>{sc.icon}</div>
                            <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{a.customer}</p><p className="text-[10px] text-slate-400">{a.product} · {fmtL(a.amount)}</p></div>
                            <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', sc.badge)}>{a.status}</span>
                        </div>);
                    })}</div>
                </div>
            </div>
            <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">Applications Register</h2><p className="text-xs text-slate-400 mt-0.5">{filtered.length} records</p></div>
                    <div className="flex gap-2"><div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / App No..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 w-44" /></div>{statusF !== 'All' && <button onClick={() => setStatusF('All')} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusF}</button>}</div>
                </div>
                <div className="overflow-x-auto"><table className="w-full text-left min-w-[850px]">
                    <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['App No.', 'Customer', 'Product', 'Status', 'KYC', 'Amount', 'Date', 'Branch', 'Officer'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap">{h}</th>)}</tr></thead>
                    <tbody>{filtered.map((a, i) => {
                        const sc = STATUS_CFG[a.status]; return (<tr key={a.id} onClick={() => setSelectedApp(a)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-sky-50/30 dark:hover:bg-sky-900/10 transition-colors cursor-pointer">
                            <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{a.appNo}</span></td>
                            <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{a.customer}</p></td>
                            <td className="py-3.5 pl-5 pr-3"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: PROD_COLOR[a.product] }} /><span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{a.product}</span></span></td>
                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{a.status}</span></td>
                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', a.kycStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : a.kycStatus === 'Failed' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>{a.kycStatus}</span></td>
                            <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(a.amount)}</span></td>
                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{a.submittedDate}</span></td>
                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{a.branch}</span></td>
                            <td className="py-3.5 pl-5 pr-5"><span className="text-[10px] text-slate-500 dark:text-slate-400">{a.officer}</span></td>
                        </tr>);
                    })}
                    </tbody>
                </table></div>
            </div>
        </div>
    );
}
