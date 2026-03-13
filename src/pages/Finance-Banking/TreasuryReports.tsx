import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { FileText, ChevronRight, Download, RefreshCw, Plus, Eye, Clock, CheckCircle2, AlertCircle, Calendar, Zap, Send, Shield, BarChart3, Printer } from 'lucide-react';

type ReportStatus = 'Generated' | 'Scheduled' | 'Processing' | 'Failed';
type ReportCat = 'Regulatory' | 'MIS' | 'Risk' | 'Analytics' | 'Compliance';
interface TReport { id: string; name: string; cat: ReportCat; status: ReportStatus; freq: string; lastRun: string; nextRun: string; pages: number; format: string; }

const REPORTS: TReport[] = [
    { id: 'R001', name: 'Daily LCR Report', cat: 'Regulatory', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 06:00', nextRun: '05 Mar 2025 06:00', pages: 4, format: 'PDF' },
    { id: 'R002', name: 'NSFR Compliance Report', cat: 'Regulatory', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 06:00', nextRun: '05 Mar 2025 06:00', pages: 6, format: 'PDF' },
    { id: 'R003', name: 'Treasury MIS Dashboard', cat: 'MIS', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 08:00', nextRun: '05 Mar 2025 08:00', pages: 12, format: 'XLSX' },
    { id: 'R004', name: 'Interbank Exposure Report', cat: 'Risk', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 07:00', nextRun: '05 Mar 2025 07:00', pages: 5, format: 'PDF' },
    { id: 'R005', name: 'Investment Portfolio MTM', cat: 'Analytics', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 08:30', nextRun: '05 Mar 2025 08:30', pages: 8, format: 'PDF' },
    { id: 'R006', name: 'Forex Position Report', cat: 'Risk', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 09:00', nextRun: '05 Mar 2025 09:00', pages: 5, format: 'XLSX' },
    { id: 'R007', name: 'VaR (Value at Risk) Report', cat: 'Risk', status: 'Scheduled', freq: 'Daily', lastRun: '03 Mar 2025 17:00', nextRun: '04 Mar 2025 17:00', pages: 3, format: 'PDF' },
    { id: 'R008', name: 'Weekly Money Market Review', cat: 'MIS', status: 'Scheduled', freq: 'Weekly', lastRun: '28 Feb 2025', nextRun: '07 Mar 2025', pages: 10, format: 'PDF' },
    { id: 'R009', name: 'G-Sec Benchmark YTM', cat: 'Analytics', status: 'Generated', freq: 'Daily', lastRun: '04 Mar 2025 10:00', nextRun: '05 Mar 2025 10:00', pages: 2, format: 'XLSX' },
    { id: 'R010', name: 'RBI Form IV (CRR/SLR)', cat: 'Regulatory', status: 'Processing', freq: 'Fortnightly', lastRun: '04 Mar 2025 11:00', nextRun: '18 Mar 2025', pages: 15, format: 'PDF' },
    { id: 'R011', name: 'Know Your Customer AML Check', cat: 'Compliance', status: 'Failed', freq: 'Monthly', lastRun: '01 Mar 2025', nextRun: '01 Apr 2025', pages: 20, format: 'PDF' },
    { id: 'R012', name: 'CRAR (Capital Adequacy)', cat: 'Regulatory', status: 'Generated', freq: 'Quarterly', lastRun: '01 Jan 2025', nextRun: '01 Apr 2025', pages: 22, format: 'PDF' },
];

const STATUS_CFG: Record<ReportStatus, { badge: string; icon: React.ReactNode }> = {
    Generated: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={10} /> },
    Scheduled: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <Calendar size={10} /> },
    Processing: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={10} /> },
    Failed: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <AlertCircle size={10} /> },
};

const CAT_COLOR: Record<ReportCat, string> = { Regulatory: '#6366f1', MIS: '#0ea5e9', Risk: '#ef4444', Analytics: '#10b981', Compliance: '#f59e0b' };
const TABS = ['All Reports', 'Regulatory', 'MIS', 'Risk', 'Analytics', 'Compliance'] as const;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

export default function TreasuryReports({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [activeTab, setActiveTab] = useState<typeof TABS[number]>('All Reports');
    const [showScheduler, setShowScheduler] = useState(false);
    const [downloaded, setDownloaded] = useState<string | null>(null);

    const visibleReports = REPORTS.filter(r => activeTab === 'All Reports' || r.cat === activeTab);
    const generated = REPORTS.filter(r => r.status === 'Generated').length;
    const scheduled = REPORTS.filter(r => r.status === 'Scheduled').length;
    const failed = REPORTS.filter(r => r.status === 'Failed').length;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('Cash & Liquidity Management')} className="hover:text-rose-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Treasury Reports</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)' }}><FileText size={15} /></div>
                        Treasury Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{REPORTS.length} reports · <span className="text-emerald-600 font-bold">{generated} generated</span> · <span className="text-sky-600 font-bold">{scheduled} scheduled</span> · {failed > 0 && <span className="text-red-600 font-bold">{failed} failed</span>}</p>
                </div>
                <div className="flex gap-2">
                    <motion.button onClick={() => setShowScheduler(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)' }}>
                        <Plus size={13} /> Schedule Report
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50">
                        <Download size={13} /> Export All
                    </button>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Total Reports', v: REPORTS.length, sub: 'This month', from: 'from-rose-500', to: 'to-red-600', delta: 'Active', up: null },
                    { l: 'Generated Today', v: generated, sub: 'Ready to download', from: 'from-emerald-500', to: 'to-teal-600', delta: '✓', up: true },
                    { l: 'Scheduled', v: scheduled, sub: 'Auto-run pending', from: 'from-sky-500', to: 'to-blue-600', delta: 'On track', up: null },
                    { l: 'Failed', v: failed, sub: 'Require attention', from: 'from-red-500', to: 'to-rose-700', delta: failed > 0 ? 'Action needed' : 'None', up: failed === 0 },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}><FileText size={12} /></div>
                            {k.up !== null && <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>{k.delta}</span>}
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Report Summary Bars */}
            <div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">Reports by Category</p>
                <div className="space-y-3">
                    {(['Regulatory', 'MIS', 'Risk', 'Analytics', 'Compliance'] as ReportCat[]).map(cat => {
                        const count = REPORTS.filter(r => r.cat === cat).length;
                        const pct = (count / REPORTS.length) * 100;
                        return (
                            <div key={cat} className="flex items-center gap-3">
                                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 w-24">{cat}</span>
                                <div className="flex-1 h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: CAT_COLOR[cat] }} />
                                </div>
                                <span className="text-[11px] font-bold w-6 text-right" style={{ color: CAT_COLOR[cat] }}>{count}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Tab + Report Cards */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', activeTab === t ? 'text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}
                            style={activeTab === t ? { background: 'linear-gradient(135deg,#f43f5e,#e11d48)' } : {}}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="p-5">
                    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        {visibleReports.map((r, i) => {
                            const sc = STATUS_CFG[r.status];
                            return (
                                <div key={r.id}
                                    className="p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/40 dark:bg-neutral-800/20 hover:shadow-md transition-all">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-start gap-2">
                                            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white flex-shrink-0 mt-0.5" style={{ background: CAT_COLOR[r.cat] }}><FileText size={11} /></div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-tight">{r.name}</p>
                                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: CAT_COLOR[r.cat] }}>{r.cat}</span>
                                            </div>
                                        </div>
                                        <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit flex-shrink-0', sc.badge)}>{sc.icon}{r.status}</span>
                                    </div>
                                    <div className="space-y-1 text-[10px] text-slate-400 mt-3">
                                        <div className="flex justify-between"><span>Frequency</span><span className="font-semibold text-slate-600 dark:text-slate-300">{r.freq}</span></div>
                                        <div className="flex justify-between"><span>Last Run</span><span className="font-semibold text-slate-600 dark:text-slate-300">{r.lastRun}</span></div>
                                        <div className="flex justify-between"><span>Next Run</span><span className="font-semibold text-slate-600 dark:text-slate-300">{r.nextRun}</span></div>
                                        <div className="flex justify-between"><span>Format</span><span className="font-semibold text-slate-600 dark:text-slate-300">{r.format} · {r.pages}pp</span></div>
                                    </div>
                                    <div className="flex gap-2 mt-3">
                                        <button onClick={() => setDownloaded(r.id)} disabled={r.status !== 'Generated'}
                                            className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                                            <Download size={10} /> Download
                                        </button>
                                        <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                                            <Eye size={10} />
                                        </button>
                                        <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                                            <Send size={10} />
                                        </button>
                                    </div>
                                    {downloaded === r.id && (
                                        <motion.p className="text-[10px] text-emerald-600 font-bold mt-1.5 flex items-center gap-1">
                                            <CheckCircle2 size={9} /> Downloaded successfully
                                        </motion.p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Schedule Modal */}
            <AnimatePresence>
                {showScheduler && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
                        <div
                            className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-2xl p-6 w-full max-w-md">
                            <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Schedule New Report</h2>
                            <div className="space-y-3">
                                {[['Report Name', 'text', 'e.g. Daily P&L Summary'], ['Category', 'select', ''], ['Frequency', 'select', ''], ['Delivery Email', 'email', 'officer@bank.com'], ['Format', 'select', '']].map(([l, t]) => (
                                    <div key={l as string}>
                                        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{l as string}</label>
                                        {t === 'select' ? (
                                            <select className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400/40">
                                                {l === 'Category' && ['Regulatory', 'MIS', 'Risk', 'Analytics', 'Compliance'].map(o => <option key={o}>{o}</option>)}
                                                {l === 'Frequency' && ['Daily', 'Weekly', 'Fortnightly', 'Monthly', 'Quarterly'].map(o => <option key={o}>{o}</option>)}
                                                {l === 'Format' && ['PDF', 'XLSX', 'CSV'].map(o => <option key={o}>{o}</option>)}
                                            </select>
                                        ) : (
                                            <input type={t as string} className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400/40" placeholder={''} />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-3 mt-5">
                                <button onClick={() => setShowScheduler(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                <button onClick={() => setShowScheduler(false)} className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white transition-all" style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)' }}>Save Schedule</button>
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
