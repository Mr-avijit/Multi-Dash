import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, Download, FileText, X, Check, RefreshCw, Shield, TrendingUp,
    TrendingDown, Info, Send, CheckCircle2, Banknote, ArrowUpCircle, ArrowDownCircle,
    BarChart2, Activity, AlertTriangle, CreditCard, Bell, BellOff, Target,
    Clock, Zap, Star
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, ReferenceLine, LineChart, Line
} from 'recharts';

interface Stock {
    id: string; accountNo: string; customer: string; customerId: string; symbol: string;
    company: string; sector: string; qty: number; avgBuyPrice: number; currentPrice: number;
    invested: number; currentValue: number; gainLoss: number; gainPct: number; branch: string;
}
interface Props { stock: Stock; onBack: () => void; }

const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const TABS = ['Overview', 'Price History', 'Transactions', 'Actions', 'Fundamentals'];

// Sector badge colors
const SECTOR_C: Record<string, string> = {
    Energy: 'bg-amber-50 text-amber-700 dark:bg-amber-900/10 dark:text-amber-400',
    Banking: 'bg-blue-50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400',
    IT: 'bg-violet-50 text-violet-700 dark:bg-violet-900/10 dark:text-violet-400',
    Consumer: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    Pharma: 'bg-rose-50 text-rose-700 dark:bg-rose-900/10 dark:text-rose-400',
};

// Build synthetic price history (~18 months)
const buildPriceHistory = (current: number, avgBuy: number, months = 18) => {
    const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data: any[] = [];
    let price = avgBuy * 0.85;
    for (let i = 0; i < months; i++) {
        const volatility = (Math.random() * 0.06 - 0.02);
        price = price * (1 + volatility);
        data.push({
            month: `${mo[i % 12]} '${24 + Math.floor(i / 12)}`,
            price: +price.toFixed(2),
            high: +(price * 1.03).toFixed(2),
            low: +(price * 0.97).toFixed(2),
            vol: Math.round(100000 + Math.random() * 500000),
        });
    }
    data.push({ month: `${mo[months % 12]} '25`, price: current, high: +(current * 1.02).toFixed(2), low: +(current * 0.98).toFixed(2), vol: 350000 });
    return data;
};

// Build trade history
const buildTrades = (stock: Stock) => {
    const types = ['Buy', 'Buy', 'Buy', 'Sell', 'Buy'];
    const mo = ['Jan', 'Mar', 'Jun', 'Aug', 'Nov'];
    return types.map((type, i) => {
        const qty = Math.round(stock.qty * (0.15 + Math.random() * 0.35));
        const price = stock.avgBuyPrice * (0.9 + Math.random() * 0.25);
        return {
            date: `${mo[i]} 10, 2024`, type, qty, price: +price.toFixed(2),
            total: +(qty * price).toFixed(0),
            exchange: i % 2 === 0 ? 'NSE' : 'BSE',
            status: 'Executed',
        };
    });
};

// Fundamentals (generated from sector)
const FUNDAMENTALS: Record<string, any> = {
    Energy: { pe: 28.4, pb: 2.1, eps: 102.1, dividend: 3.5, mktCap: '19.8L Cr', beta: 1.12, week52H: 3024, week52L: 2220, roe: 12.4, debtEquity: 0.42 },
    Banking: { pe: 19.2, pb: 2.8, eps: 85.8, dividend: 1.2, mktCap: '12.3L Cr', beta: 0.88, week52H: 1794, week52L: 1363, roe: 16.2, debtEquity: 0.0 },
    IT: { pe: 24.8, pb: 7.4, eps: 71.8, dividend: 2.8, mktCap: '7.4L Cr', beta: 0.72, week52H: 1924, week52L: 1307, roe: 29.4, debtEquity: 0.02 },
    Consumer: { pe: 42.1, pb: 14.2, eps: 90.2, dividend: 0.8, mktCap: '3.4L Cr', beta: 0.65, week52H: 4113, week52L: 3002, roe: 44.8, debtEquity: 0.01 },
    Pharma: { pe: 34.6, pb: 4.8, eps: 35.9, dividend: 0.6, mktCap: '2.9L Cr', beta: 0.54, week52H: 1499, week52L: 1021, roe: 20.1, debtEquity: 0.08 },
};

const T2 = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => (
            <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                <div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.stroke ?? '#ef4444' }} />
                <span className="text-slate-400">{p.name}:</span>
                <span className="font-bold">₹{typeof p.value === 'number' ? p.value.toLocaleString('en-IN') : p.value}</span>
            </div>
        ))}
    </div>
);

export default function StockDetailView({ stock, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // sell state
    const [sellQty, setSellQty] = useState('');
    const [sellType, setSellType] = useState('Market');
    const [sellLimit, setSellLimit] = useState('');
    const [sellConfirm, setSellConfirm] = useState(false);
    // buy state
    const [buyQty, setBuyQty] = useState('');
    const [buyType, setBuyType] = useState('Market');
    // alert state
    const [alertPrice, setAlertPrice] = useState('');
    const [alertType, setAlertType] = useState('Above');
    const [alertSet, setAlertSet] = useState(false);
    // pledge
    const [pledgeQty, setPledgeQty] = useState('');
    // SIP overlay
    const [yearFilter, setYearFilter] = useState('FY 2024-25');

    const priceData = useMemo(() => buildPriceHistory(stock.currentPrice, stock.avgBuyPrice), [stock]);
    const trades = useMemo(() => buildTrades(stock), [stock]);
    const fund = FUNDAMENTALS[stock.sector] ?? FUNDAMENTALS.IT;

    const isGain = stock.gainLoss >= 0;
    const unrealisedPct = stock.gainPct;
    const dayChange = (stock.currentPrice * 0.009 * (isGain ? 1 : -1)).toFixed(2);
    const dayChangePct = (Math.abs(parseFloat(dayChange)) / stock.currentPrice * 100).toFixed(2);
    const sellUnits = parseInt(sellQty) || 0;
    const sellEst = sellUnits * stock.currentPrice;
    const brokerage = +(sellEst * 0.0005).toFixed(0);
    const stt = +(sellEst * 0.001).toFixed(0);
    const pledgeVal = Math.round((parseInt(pledgeQty) || 0) * stock.currentPrice * 0.5);

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-red-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Holdings Register</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{stock.symbol}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center shadow-lg shadow-red-200 dark:shadow-none">
                            <TrendingUp size={16} className="text-white" />
                        </div>
                        {stock.company}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="text-[13px] font-black text-red-600">{stock.symbol}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', SECTOR_C[stock.sector] ?? 'bg-slate-100 text-slate-500')}>{stock.sector}</span>
                        <span className="text-[11px] font-mono text-slate-400">{stock.accountNo}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', isGain ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' : 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400')}>
                            {isGain ? <ArrowUpCircle size={10} /> : <ArrowDownCircle size={10} />}
                            {isGain ? 'Profit' : 'Loss'}
                        </span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Statement</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><FileText size={13} /> Tax P&L</button>
                </div>
            </div>

            {/* Live Price Band */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'CMP (Current Market Price)', v: `₹${stock.currentPrice.toLocaleString('en-IN')}`, sub: `${isGain ? '+' : ''}₹${dayChange} (${dayChangePct}%) today`, icon: <Activity size={14} />, from: isGain ? 'from-emerald-500' : 'from-red-500', to: isGain ? 'to-teal-600' : 'to-rose-600' },
                    { l: 'Avg. Buy Price', v: `₹${stock.avgBuyPrice.toLocaleString('en-IN')}`, sub: `${stock.qty} shares held`, icon: <Banknote size={14} />, from: 'from-amber-400', to: 'to-orange-600' },
                    { l: 'Unrealised P&L', v: `${isGain ? '+' : ''}${fmtL(stock.gainLoss)}`, sub: `${isGain ? '+' : ''}${unrealisedPct}% return`, icon: isGain ? <TrendingUp size={14} /> : <TrendingDown size={14} />, from: isGain ? 'from-emerald-500' : 'from-red-500', to: isGain ? 'to-teal-600' : 'to-rose-600' },
                    { l: 'Portfolio Value', v: fmtL(stock.currentValue), sub: `Invested: ${fmtL(stock.invested)}`, icon: <BarChart2 size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
                ].map((c, i) => (
                    <div key={c.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 shadow-sm">
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-3 shadow-sm', c.from, c.to)}>{c.icon}</div>
                        <p className="text-xs font-bold text-slate-800 dark:text-white">{c.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{c.l}</p>
                        <p className="text-[10px] text-slate-400">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Progress bar — breakeven */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Price vs Avg Cost</p>
                    <p className={cn('text-xs font-bold', isGain ? 'text-emerald-600' : 'text-red-600')}>{isGain ? '▲' : '▼'} {stock.gainPct > 0 ? '+' : ''}{stock.gainPct}% from avg buy</p>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center px-1" style={{ left: '50%' }}><div className="w-px h-full bg-slate-400 opacity-40" /></div>
                    <div className={cn('h-full rounded-full', isGain ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : 'bg-gradient-to-r from-red-400 to-rose-500')} />
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-slate-400">
                    <span>Avg Buy: ₹{stock.avgBuyPrice.toLocaleString('en-IN')}</span>
                    <span>Breakeven</span>
                    <span>CMP: ₹{stock.currentPrice.toLocaleString('en-IN')}</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-red-500 text-white shadow-sm' : 'text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10')}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ─── OVERVIEW ─── */}
                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Price Chart — 18M</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Historical price movement for {stock.symbol} on NSE/BSE</p>
                                    <div className="h-[220px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={priceData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gPrice" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor={isGain ? '#10b981' : '#ef4444'} stopOpacity={0.3} />
                                                        <stop offset="100%" stopColor={isGain ? '#10b981' : '#ef4444'} stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} domain={['auto', 'auto']} />
                                                <Tooltip content={<T2 />} />
                                                <ReferenceLine y={stock.avgBuyPrice} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: 'Avg Buy', position: 'right', fontSize: 9, fill: '#f59e0b' }} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="price" name="Price (₹)" stroke={isGain ? '#10b981' : '#ef4444'} strokeWidth={2.5} fill="url(#gPrice)" dot={false} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[['Company', stock.company], ['Symbol', stock.symbol], ['Exchange', 'NSE / BSE'], ['Sector', stock.sector], ['Account No.', stock.accountNo], ['Branch', stock.branch], ['Customer', stock.customer], ['Customer ID', stock.customerId], ['Shares Held', `${stock.qty} shares`], ['Avg Buy Price', `₹${stock.avgBuyPrice.toLocaleString('en-IN')}`], ['Total Invested', fmtL(stock.invested)], ['Current Value', fmtL(stock.currentValue)]].map(([l, v]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 break-all">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ─── PRICE HISTORY ─── */}
                        {tab === 'Price History' && (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">OHLC — High / Price / Low</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Monthly high-low range with closing price</p>
                                    <div className="h-[220px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={priceData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                                <Tooltip content={<T2 />} />
                                                <Line isAnimationActive={false} dataKey="high" name="High" stroke="#10b981" strokeWidth={1.5} dot={false} strokeDasharray="3 3" />
                                                <Line isAnimationActive={false} dataKey="price" name="Close" stroke="#ef4444" strokeWidth={2.5} dot={false} />
                                                <Line isAnimationActive={false} dataKey="low" name="Low" stroke="#f59e0b" strokeWidth={1.5} dot={false} strokeDasharray="3 3" />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[['52W High', `₹${fund.week52H.toLocaleString('en-IN')}`, 'text-emerald-600'], ['52W Low', `₹${fund.week52L.toLocaleString('en-IN')}`, 'text-red-600'], ['CMP', `₹${stock.currentPrice.toLocaleString('en-IN')}`, 'text-slate-800 dark:text-white'], ['Beta', fund.beta.toString(), 'text-sky-600']].map(([l, v, c]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-sm font-black mt-1', c)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                {/* Volume bar chart */}
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Trading Volume</h3>
                                    <div className="h-[120px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={priceData.slice(-8)} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                                                <Tooltip content={<T2 />} />
                                                <Bar isAnimationActive={false} dataKey="vol" name="Volume" fill="#ef4444" opacity={0.7} radius={[3, 3, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── TRANSACTIONS ─── */}
                        {tab === 'Transactions' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Trade History</h3><p className="text-[11px] text-slate-400">All executed buy/sell orders for {stock.symbol}</p></div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600"><Download size={12} /> Export</button>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Current Holdings', v: `${stock.qty} shares`, c: 'text-slate-800 dark:text-white' }, { l: 'Avg Cost Basis', v: `₹${stock.avgBuyPrice.toLocaleString('en-IN')}`, c: 'text-amber-600' }, { l: 'Total Invested', v: fmtL(stock.invested), c: 'text-red-600' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[560px]">
                                            <thead><tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-700">
                                                {['Date', 'Type', 'Qty', 'Price', 'Total', 'Exchange', 'Status'].map(h => (
                                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-2.5 px-4">{h}</th>
                                                ))}
                                            </tr></thead>
                                            <tbody>{trades.map((t, i) => (
                                                <tr key={i} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">{t.date}</td>
                                                    <td className="py-2.5 px-4"><div className="flex items-center gap-1.5">
                                                        {t.type === 'Buy' ? <ArrowDownCircle size={12} className="text-emerald-500" /> : <ArrowUpCircle size={12} className="text-red-500" />}
                                                        <span className={cn('text-[11px] font-bold', t.type === 'Buy' ? 'text-emerald-600' : 'text-red-600')}>{t.type}</span>
                                                    </div></td>
                                                    <td className="py-2.5 px-4 text-[11px] font-semibold text-slate-700 dark:text-slate-300">{t.qty}</td>
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-700 dark:text-slate-300">₹{t.price.toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4 text-[11px] font-bold text-slate-800 dark:text-white">₹{t.total.toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4"><span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-300">{t.exchange}</span></td>
                                                    <td className="py-2.5 px-4"><span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400">{t.status}</span></td>
                                                </tr>
                                            ))}</tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── ACTIONS ─── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {[
                                    { key: 'sell', icon: <ArrowUpCircle size={16} />, title: 'Sell Shares', sub: 'Place a sell order at market or limit price', color: 'from-red-500 to-rose-600' },
                                    { key: 'buy', icon: <ArrowDownCircle size={16} />, title: 'Buy More Shares', sub: 'Add more shares to your existing holding', color: 'from-emerald-500 to-teal-600' },
                                    { key: 'alert', icon: <Bell size={16} />, title: 'Set Price Alert', sub: 'Get notified when price crosses a target level', color: 'from-amber-500 to-orange-600' },
                                    { key: 'sip', icon: <Zap size={16} />, title: 'Start Stock SIP', sub: 'Auto-buy shares at regular intervals on DMAT account', color: 'from-violet-500 to-purple-600' },
                                    { key: 'pledge', icon: <CreditCard size={16} />, title: 'Pledge Shares (Margin)', sub: 'Get margin by pledging shares — up to 50% LTV', color: 'from-sky-500 to-blue-600' },
                                    { key: 'nominee', icon: <Shield size={16} />, title: 'Update Nominee on DMAT', sub: 'Change nominee for this DMAT account holding', color: 'from-teal-500 to-emerald-600' },
                                ].map(a => (
                                    <div key={a.key} className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                        <button onClick={() => setActivePanel(activePanel === a.key ? null : a.key)} className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-sm', a.color)}>{a.icon}</div>
                                                <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">{a.title}</p><p className="text-[10px] text-slate-400">{a.sub}</p></div>
                                            </div>
                                            <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === a.key ? 'rotate-90' : '-rotate-90')} />
                                        </button>
                                        <AnimatePresence>
                                            {activePanel === a.key && (
                                                <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                    <div className="p-4 space-y-3 bg-slate-50/50 dark:bg-neutral-800/20">

                                                        {a.key === 'sell' && (<>
                                                            <div className="flex gap-2">{['Market', 'Limit', 'Stop Loss'].map(t => <button key={t} onClick={() => setSellType(t)} className={cn('px-3 py-1.5 rounded-xl text-xs font-bold border', sellType === t ? 'bg-red-600 text-white border-red-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{t}</button>)}</div>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Qty to Sell (max {stock.qty})</label>
                                                                    <input type="number" max={stock.qty} value={sellQty} onChange={e => setSellQty(e.target.value)} placeholder={`1–${stock.qty}`} className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50" /></div>
                                                                {sellType !== 'Market' && <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">{sellType === 'Limit' ? 'Limit Price' : 'Stop Loss Price'} (₹)</label>
                                                                    <input type="number" value={sellLimit} onChange={e => setSellLimit(e.target.value)} placeholder={stock.currentPrice.toString()} className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50" /></div>}
                                                            </div>
                                                            {sellQty && parseInt(sellQty) > 0 && (
                                                                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 space-y-1">
                                                                    {[['Shares to Sell', `${sellQty} shares`], ['Est. Sale Value', `₹${sellEst.toLocaleString('en-IN')}`], ['Brokerage (~0.05%)', `−₹${brokerage.toLocaleString('en-IN')}`], ['STT (0.1%) NSE/BSE', `−₹${stt.toLocaleString('en-IN')}`], ['Net Proceeds', `₹${(sellEst - brokerage - stt).toLocaleString('en-IN')}`]].map(([l, v]) => (
                                                                        <div key={l} className="flex justify-between"><span className="text-[11px] text-red-600 opacity-80">{l}</span><span className="text-[11px] font-bold text-red-700 dark:text-red-300">{v}</span></div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setSellConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', sellConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>{sellConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">I confirm this sell order. Shares will be debited from DMAT within T+1.</span>
                                                            </label>
                                                            <button disabled={!sellQty || !sellConfirm || parseInt(sellQty) > stock.qty} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><ArrowUpCircle size={13} /> Place Sell Order</button>
                                                        </>)}

                                                        {a.key === 'buy' && (<>
                                                            <div className="flex gap-2">{['Market', 'Limit'].map(t => <button key={t} onClick={() => setBuyType(t)} className={cn('px-3 py-1.5 rounded-xl text-xs font-bold border', buyType === t ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{t}</button>)}</div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Qty to Buy</label>
                                                                <input type="number" value={buyQty} onChange={e => setBuyQty(e.target.value)} placeholder="e.g. 10" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" /></div>
                                                            {buyQty && (
                                                                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 text-[11px] space-y-1">
                                                                    {[['Est. Cost', `₹${(parseInt(buyQty) * stock.currentPrice).toLocaleString('en-IN')}`], ['New Qty', `${stock.qty + parseInt(buyQty)} shares`], ['New Avg Price (approx)', `₹${(((stock.qty * stock.avgBuyPrice) + (parseInt(buyQty) * stock.currentPrice)) / (stock.qty + parseInt(buyQty))).toFixed(2)}`]].map(([l, v]) => (
                                                                        <div key={l} className="flex justify-between"><span className="text-emerald-600 opacity-80">{l}</span><span className="font-bold text-emerald-700 dark:text-emerald-300">{v}</span></div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                            <button disabled={!buyQty} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><ArrowDownCircle size={13} /> Place Buy Order</button>
                                                        </>)}

                                                        {a.key === 'alert' && (<>
                                                            <div className="flex gap-2">{['Above', 'Below'].map(t => <button key={t} onClick={() => setAlertType(t)} className={cn('px-3 py-1.5 rounded-xl text-xs font-bold border', alertType === t ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{t}</button>)}</div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Alert Price (₹) — Current: ₹{stock.currentPrice}</label>
                                                                <input type="number" value={alertPrice} onChange={e => setAlertPrice(e.target.value)} placeholder={`Price ${alertType === 'Above' ? '>' : '<'} current`} className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50" /></div>
                                                            {!alertSet ? <button onClick={() => setAlertSet(true)} disabled={!alertPrice} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold disabled:opacity-40 transition-all"><Bell size={13} /> Set Price Alert</button>
                                                                : <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 p-3 rounded-xl"><CheckCircle2 size={14} /> Alert set for {stock.symbol} {alertType} ₹{alertPrice}</div>}
                                                        </>)}

                                                        {a.key === 'sip' && (<>
                                                            <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 text-[11px] text-violet-700 dark:text-violet-400">
                                                                <p className="font-bold mb-1">Stock SIP — Auto Buy on DMAT</p>
                                                                <p>Automatically buy fixed qty of {stock.symbol} every month on a chosen date. Amount debited from linked bank via Standing Instruction.</p>
                                                            </div>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Monthly Qty</label><input type="number" placeholder="e.g. 5" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50" /></div>
                                                                <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">SIP Date</label><select className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none"><option>5th every month</option><option>10th every month</option><option>15th every month</option></select></div>
                                                            </div>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold transition-all"><Zap size={13} /> Start Stock SIP</button>
                                                        </>)}

                                                        {a.key === 'pledge' && (<>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                {[['Holdings', `${stock.qty} shares`], ['Share Value', fmtL(stock.currentValue)], ['Max LTV (50%)', fmtL(stock.currentValue * 0.5)], ['Margin Rate', '~10% p.a.']].map(([l, v]) => (
                                                                    <div key={l} className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/20"><p className="text-[10px] text-slate-400">{l}</p><p className="text-sm font-black text-sky-600">{v}</p></div>
                                                                ))}
                                                            </div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Qty to Pledge (max {stock.qty})</label>
                                                                <input type="number" value={pledgeQty} max={stock.qty} onChange={e => setPledgeQty(e.target.value)} placeholder={`1–${stock.qty}`} className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50" /></div>
                                                            {pledgeQty && <div className="text-[11px] text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/20 p-2 rounded-xl">Estimated margin available: <strong>{fmtL(pledgeVal)}</strong></div>}
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold transition-all"><CreditCard size={13} /> Pledge Shares for Margin</button>
                                                        </>)}

                                                        {a.key === 'nominee' && (<>
                                                            <input placeholder="Nominee Full Name" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50" />
                                                            <select className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">{['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}</select>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold transition-all"><Shield size={13} /> Update DMAT Nominee</button>
                                                        </>)}
                                                    </div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ─── FUNDAMENTALS ─── */}
                        {tab === 'Fundamentals' && (
                            <div className="space-y-5">
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                    {[['P/E Ratio', fund.pe, 'text-amber-600'], ['P/B Ratio', fund.pb, 'text-slate-800 dark:text-white'], ['EPS (₹)', `₹${fund.eps}`, 'text-emerald-600'], ['Dividend Yield', `${fund.dividend}%`, 'text-violet-600'], ['Market Cap', fund.mktCap, 'text-red-600']].map(([l, v, c]) => (
                                        <div key={l as string} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-sm font-black mt-1', c as string)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Financial Ratios</p>
                                        {[['Return on Equity (ROE)', `${fund.roe}%`], ['Debt / Equity', fund.debtEquity.toString()], ['Beta (vs Nifty)', fund.beta.toString()], ['52W High', `₹${fund.week52H.toLocaleString('en-IN')}`], ['52W Low', `₹${fund.week52L.toLocaleString('en-IN')}`]].map(([l, v]) => (
                                            <div key={l} className="flex justify-between py-2 border-b border-slate-100 dark:border-neutral-700 last:border-0">
                                                <span className="text-[11px] text-slate-500">{l}</span>
                                                <span className="text-[11px] font-bold text-slate-800 dark:text-white">{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Tax on Equity Gains (India)</p>
                                        <div className="space-y-3">
                                            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">STCG — Holding &lt; 12 months</p>
                                                <p className="text-xl font-black text-amber-600">20%</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">Short-Term Capital Gains Tax (Budget 2024)</p>
                                            </div>
                                            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                                                <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">LTCG — Holding &gt; 12 months</p>
                                                <p className="text-xl font-black text-emerald-600">12.5%</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">Above ₹1.25L exemption per year</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 mt-4">
                                            <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 font-semibold hover:bg-slate-50 transition-all"><Download size={12} /> P&L Statement</button>
                                            <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 font-semibold hover:bg-slate-50 transition-all"><FileText size={12} /> Contract Notes</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
