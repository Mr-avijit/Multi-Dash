import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, Download, Filter, ChevronDown, ChevronUp, ChevronRight, ChevronLeft,
    CreditCard, Eye, EyeOff, CheckCircle2, Lock, Unlock, Globe, FileText,
    Layers, Shield, ShieldAlert, ArrowLeft, Hash, Copy, Check,
    Home, ShoppingCart, MonitorSmartphone, Banknote, ToggleLeft, ToggleRight,
    TrendingUp, TrendingDown, Wifi, Car, Utensils, Coffee, Plane, Fuel,
    AlertCircle, Plus, Star, Zap
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { FlippableCard, type CardNetwork as FCardNetwork } from '@/components/ui/flippable-card';
import CreditCardStatement from '@/pages/Finance-Banking/CreditCardStatement';

// --- Types --------------------------------------------------------------------
type CardType = 'Debit' | 'Credit' | 'Prepaid' | 'Virtual';
type CardStatus = 'Active' | 'Blocked' | 'Expired' | 'Inactive' | 'Lost';
type CardNetwork = 'Visa' | 'Mastercard' | 'RuPay' | 'Amex';

interface BankCard {
    id: string; cardNo: string; rawNumber: string; holder: string; accNo: string;
    type: CardType; network: CardNetwork; status: CardStatus;
    limit: number; used: number; expiry: string; issued: string;
    branch: string; contactless: boolean; international: boolean; cvv: string;
}

// --- Mock Data ----------------------------------------------------------------
const CARDS: BankCard[] = [
    { id: 'CRD-001', cardNo: '4523 •••• •••• 8741', rawNumber: '4523000000008741', holder: 'Priya Mehta', accNo: 'SB1023847', type: 'Debit', network: 'Visa', status: 'Active', limit: 100000, used: 23500, expiry: '03/28', issued: '2023-03-01', branch: 'Bandra West', contactless: true, international: true, cvv: '421' },
    { id: 'CRD-002', cardNo: '5412 •••• •••• 2209', rawNumber: '5412000000002209', holder: 'Priya Mehta', accNo: 'SB1023847', type: 'Credit', network: 'Mastercard', status: 'Active', limit: 500000, used: 187000, expiry: '06/27', issued: '2022-06-15', branch: 'Bandra West', contactless: true, international: true, cvv: '785' },
    { id: 'CRD-003', cardNo: '6070 •••• •••• 4491', rawNumber: '6070000000004491', holder: 'Rajan Mehta', accNo: 'CR4892310', type: 'Debit', network: 'RuPay', status: 'Active', limit: 200000, used: 88000, expiry: '11/26', issued: '2021-11-20', branch: 'Andheri East', contactless: true, international: false, cvv: '234' },
    { id: 'CRD-004', cardNo: '3782 •••• •••• 6603', rawNumber: '3782000000006603', holder: 'Rajan Mehta', accNo: 'CR4892310', type: 'Credit', network: 'Amex', status: 'Active', limit: 2000000, used: 640000, expiry: '09/25', issued: '2020-09-01', branch: 'Andheri East', contactless: false, international: true, cvv: '3421' },
    { id: 'CRD-005', cardNo: '4916 •••• •••• 3312', rawNumber: '4916000000003312', holder: 'Deepak Kulkarni', accNo: 'SB2934810', type: 'Debit', network: 'Visa', status: 'Blocked', limit: 50000, used: 0, expiry: '02/27', issued: '2022-02-10', branch: 'Dadar', contactless: true, international: false, cvv: '182' },
    { id: 'CRD-006', cardNo: 'VIRT-•••• •••• 9982', rawNumber: '4111000000009982', holder: 'TechStar Solns', accNo: 'SA9201847', type: 'Virtual', network: 'Visa', status: 'Active', limit: 50000, used: 12000, expiry: '03/26', issued: '2024-03-01', branch: 'Digital', contactless: false, international: true, cvv: '550' },
    { id: 'CRD-007', cardNo: '5342 •••• •••• 7700', rawNumber: '5342000000007700', holder: 'Neha Sharma', accNo: 'SB6310928', type: 'Prepaid', network: 'Mastercard', status: 'Active', limit: 20000, used: 15800, expiry: '12/25', issued: '2023-12-01', branch: 'Kurla', contactless: true, international: false, cvv: '307' },
    { id: 'CRD-008', cardNo: '6521 •••• •••• 0011', rawNumber: '6521000000000011', holder: 'Sunita Rao', accNo: 'NR1029384', type: 'Debit', network: 'RuPay', status: 'Inactive', limit: 100000, used: 0, expiry: '07/27', issued: '2022-07-05', branch: 'Vile Parle', contactless: false, international: false, cvv: '639' },
    { id: 'CRD-009', cardNo: '4111 •••• •••• 5523', rawNumber: '4111000000005523', holder: 'Mohan Patel', accNo: 'SC1029384', type: 'Credit', network: 'Visa', status: 'Active', limit: 300000, used: 94000, expiry: '05/28', issued: '2023-05-20', branch: 'Mulund', contactless: true, international: true, cvv: '912' },
    { id: 'CRD-010', cardNo: '5543 •••• •••• 8821', rawNumber: '5543000000008821', holder: 'Kamla Devi', accNo: 'SB3847291', type: 'Debit', network: 'Mastercard', status: 'Expired', limit: 50000, used: 0, expiry: '01/26', issued: '2021-01-10', branch: 'Thane', contactless: true, international: false, cvv: '441' },
    { id: 'CRD-011', cardNo: '4532 •••• •••• 3390', rawNumber: '4532000000003390', holder: 'Ramesh Kumar', accNo: 'JT8472910', type: 'Debit', network: 'Visa', status: 'Active', limit: 150000, used: 62000, expiry: '10/27', issued: '2022-10-15', branch: 'Borivali', contactless: true, international: true, cvv: '773' },
    { id: 'CRD-012', cardNo: '5101 •••• •••• 6644', rawNumber: '5101000000006644', holder: 'Global Traders', accNo: 'CR5920183', type: 'Credit', network: 'Mastercard', status: 'Lost', limit: 1000000, used: 0, expiry: '08/26', issued: '2021-08-01', branch: 'Fort', contactless: false, international: true, cvv: '228' },
];

// --- Config -------------------------------------------------------------------
const TYPE_CFG: Record<CardType, { color: string; bg: string }> = {
    Debit: { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' },
    Credit: { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    Prepaid: { color: '#14b8a6', bg: 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400' },
    Virtual: { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400' },
};
const ST_CFG: Record<CardStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' },
    Expired: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Inactive: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' },
    Lost: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
};
const NET_COLOR: Record<CardNetwork, string> = { Visa: '#1a1f71', Mastercard: '#eb001b', RuPay: '#1b6d31', Amex: '#007bc1' };

function toFlipNetwork(n: CardNetwork): FCardNetwork {
    if (n === 'Visa') return 'VISA';
    if (n === 'Mastercard') return 'MASTERCARD';
    return 'RUPAY';
}

// --- Helpers ------------------------------------------------------------------
const fade = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 100000 ? `?${(n / 100000).toFixed(1)}L` : `?${n.toLocaleString('en-IN')}`;
const pct = (u: number, m: number) => m > 0 ? Math.min(Math.round((u / m) * 100), 100) : 0;

function CopyBtn({ value }: { value: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button onClick={() => { navigator.clipboard.writeText(value).catch(() => { }); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
            className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-indigo-500 transition-colors">
            {copied ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
        </button>
    );
}

const ChartTip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">?{p.value}K</span></div>)}
    </div>
);

// --- Mock txn / payment data --------------------------------------------------
const genTxns = (seed: number) => [
    { id: `T-${seed}-01`, date: '28 Feb 2025', desc: 'Amazon Shopping', cat: 'E-Commerce', icon: <ShoppingCart size={13} />, amt: 4299, type: 'debit' },
    { id: `T-${seed}-02`, date: '26 Feb 2025', desc: 'Swiggy Food Delivery', cat: 'Dining', icon: <Utensils size={13} />, amt: 680, type: 'debit' },
    { id: `T-${seed}-03`, date: '25 Feb 2025', desc: 'Petrol – HP Station', cat: 'Fuel', icon: <Fuel size={13} />, amt: 3200, type: 'debit' },
    { id: `T-${seed}-04`, date: '24 Feb 2025', desc: 'Netflix Subscription', cat: 'Entertainment', icon: <MonitorSmartphone size={13} />, amt: 649, type: 'debit' },
    { id: `T-${seed}-05`, date: '22 Feb 2025', desc: 'Payment Received', cat: 'Payment', icon: <CheckCircle2 size={13} />, amt: 40000, type: 'credit' },
    { id: `T-${seed}-06`, date: '20 Feb 2025', desc: 'Starbucks Coffee', cat: 'Dining', icon: <Coffee size={13} />, amt: 520, type: 'debit' },
    { id: `T-${seed}-07`, date: '18 Feb 2025', desc: 'Airtel Bill Payment', cat: 'Utilities', icon: <Wifi size={13} />, amt: 999, type: 'debit' },
    { id: `T-${seed}-08`, date: '17 Feb 2025', desc: 'Ola Ride', cat: 'Transport', icon: <Car size={13} />, amt: 380, type: 'debit' },
];
const PAYMENT_HIST = [
    { month: 'Sep 2024', due: 32400, paid: 32400, paidOn: '03 Oct 2024', status: 'on-time', method: 'NEFT' },
    { month: 'Oct 2024', due: 41200, paid: 41200, paidOn: '02 Nov 2024', status: 'on-time', method: 'Auto Debit' },
    { month: 'Nov 2024', due: 28900, paid: 28900, paidOn: '04 Dec 2024', status: 'on-time', method: 'UPI' },
    { month: 'Dec 2024', due: 58600, paid: 20000, paidOn: '10 Jan 2025', status: 'partial', method: 'IMPS' },
    { month: 'Jan 2025', due: 44100, paid: 44100, paidOn: '03 Feb 2025', status: 'on-time', method: 'NEFT' },
    { month: 'Feb 2025', due: 73840, paid: 40000, paidOn: '22 Feb 2025', status: 'partial', method: 'Net Banking' },
];
const SPEND_TREND = [
    { month: 'Sep', spend: 32400 }, { month: 'Oct', spend: 41200 },
    { month: 'Nov', spend: 28900 }, { month: 'Dec', spend: 58600 },
    { month: 'Jan', spend: 44100 }, { month: 'Feb', spend: 73840 },
];

// --- Amex Card Visual ---------------------------------------------------------
function AmexCard({ holder, number, expiry, revealed }: { holder: string; number: string; expiry: string; revealed: boolean }) {
    return (
        <div className="relative w-72 h-44 rounded-2xl overflow-hidden flex-shrink-0 shadow-2xl" style={{ background: 'linear-gradient(135deg,#007bc1,#005a8e)' }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%,rgba(255,255,255,.6) 0%,transparent 60%)' }} />
            <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
                <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500" />
                <span className="text-white font-black text-xl tracking-widest">AMEX</span>
            </div>
            <div className="absolute bottom-12 left-5 text-white font-mono text-sm tracking-widest">
                {revealed ? number.replace(/(.{4})/g, '$1 ').trim() : '•••• •••• •••• ' + number.slice(-4)}
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex justify-between">
                <div><p className="text-[9px] text-white/60 uppercase tracking-widest">Card Holder</p><p className="text-xs font-bold text-white">{holder.toUpperCase()}</p></div>
                <div className="text-right"><p className="text-[9px] text-white/60 uppercase tracking-widest">Valid Thru</p><p className="text-xs font-bold text-white">{revealed ? expiry : '••/••'}</p></div>
            </div>
        </div>
    );
}

// --- Card Controls Panel ------------------------------------------------------
function ControlsPanel({ cardNo }: { cardNo: string }) {
    const [limits, setLimits] = useState({ domestic: true, international: false, ecommerce: true, contactless: true, atm: true, pos: true });
    const [blocked, setBlocked] = useState<'none' | 'temp' | 'perm'>('none');
    const controls = [
        { key: 'domestic' as const, label: 'Domestic Txns', icon: <Home size={13} /> },
        { key: 'international' as const, label: 'International', icon: <Globe size={13} /> },
        { key: 'ecommerce' as const, label: 'E-Commerce', icon: <ShoppingCart size={13} /> },
        { key: 'contactless' as const, label: 'Contactless', icon: <MonitorSmartphone size={13} /> },
        { key: 'atm' as const, label: 'ATM Withdrawals', icon: <Banknote size={13} /> },
        { key: 'pos' as const, label: 'POS / Swipe', icon: <CreditCard size={13} /> },
    ];
    return (
        <div className="space-y-4">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Card Controls · ••{cardNo.slice(-4)}</p>
            <div className="flex flex-wrap gap-2">
                <button onClick={() => setBlocked(b => b === 'temp' ? 'none' : 'temp')}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all', blocked === 'temp' ? 'bg-amber-100 text-amber-700' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>
                    {blocked === 'temp' ? <Unlock size={12} /> : <Lock size={12} />}{blocked === 'temp' ? 'Unblock' : 'Block Temporarily'}
                </button>
                <button onClick={() => setBlocked(b => b === 'perm' ? 'none' : 'perm')}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all', blocked === 'perm' ? 'bg-red-100 text-red-700' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>
                    <Lock size={12} />{blocked === 'perm' ? 'Unblock' : 'Block Permanently'}
                </button>
                {blocked !== 'none' && <span className={cn('flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full', blocked === 'temp' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600')}><Lock size={9} /> Card {blocked === 'temp' ? 'Temporarily Blocked' : 'Permanently Blocked'}</span>}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {controls.map(c => (
                    <button key={c.key} onClick={() => setLimits(l => ({ ...l, [c.key]: !l[c.key] }))} disabled={blocked !== 'none'}
                        className={cn('flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium transition-all',
                            limits[c.key] && blocked === 'none' ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400' : 'border-slate-200 bg-white text-slate-400 dark:border-neutral-700 dark:bg-neutral-800',
                            blocked !== 'none' && 'opacity-50 cursor-not-allowed')}>
                        <span className="flex items-center gap-1.5">{c.icon}{c.label}</span>
                        {limits[c.key] && blocked === 'none' ? <ToggleRight size={16} className="text-indigo-500" /> : <ToggleLeft size={16} className="text-slate-300" />}
                    </button>
                ))}
            </div>
        </div>
    );
}

// --- Card Detail View (full-page drill-down) ----------------------------------
function CardDetailView({ card, onBack }: { card: BankCard; onBack: () => void }) {
    const [tab, setTab] = useState<'txns' | 'payments' | 'controls' | 'details'>('txns');
    const [revealed, setRevealed] = useState(false);
    const [showStatement, setShowStatement] = useState(false);
    const isCredit = card.type === 'Credit';
    const seed = parseInt(card.id.replace(/\D/g, '') || '1');
    const txns = genTxns(seed);
    const maskedNum = '•••• •••• •••• ' + card.rawNumber.slice(-4);
    const creditLimit = card.limit;
    const usedAmt = card.used;
    const available = creditLimit - usedAmt;
    const utilPct = pct(usedAmt, creditLimit);
    const totalDue = Math.round(usedAmt * 0.4);
    const minDue = Math.round(totalDue * 0.076);
    const statTotal = txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amt, 0);
    const credTotal = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amt, 0);
    const onTimeCnt = PAYMENT_HIST.filter(p => p.status === 'on-time').length;
    const tabs = [
        { key: 'txns' as const, label: isCredit ? 'Statement' : 'Transactions' },
        { key: 'payments' as const, label: 'Payment History' },
        { key: 'controls' as const, label: 'Card Controls' },
        { key: 'details' as const, label: 'Card Details' },
    ];

    // Map BankCard ? CreditCardInfo for statement view
    const creditCardInfo = isCredit ? {
        cardNumber: card.rawNumber.replace(/(.{4})/g, '$1 ').trim(),
        cardHolder: card.holder,
        expiry: card.expiry,
        cvv: card.cvv,
        network: toFlipNetwork(card.network) as any,
        creditLimit: card.limit,
        usedAmount: card.used,
        dueDate: '10 Mar 2025',
        minDue,
        totalDue,
        lastPayment: 40000,
        lastPaymentDate: '22 Feb 2025',
        accountNumber: card.accNo,
        statementDate: '1st',
    } : null;

    // Show full CreditCardStatement when button is clicked
    if (showStatement && creditCardInfo) {
        return (
            <AnimatePresence mode="wait">
                <CreditCardStatement key="stmt" card={creditCardInfo} onBack={() => setShowStatement(false)} />
            </AnimatePresence>
        );
    }

    return (
        <div className="space-y-6 pb-10">

            {/* Breadcrumb */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-colors group">
                        <div className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm group-hover:border-indigo-300 transition-colors">
                            <ArrowLeft size={15} />
                        </div>
                        <span>All Cards</span>
                    </button>
                    <span className="text-slate-300 dark:text-neutral-700">/</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">{card.network} {card.type} ••{card.rawNumber.slice(-4)}</span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Download Statement
                    </button>
                </div>
            </div>

            {/* Hero card + KPIs */}
            <div {...fade(0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Card visual */}
                    <div className="flex flex-col items-center gap-3 flex-shrink-0">
                        {card.network === 'Amex'
                            ? <AmexCard holder={card.holder} number={card.rawNumber} expiry={card.expiry} revealed={revealed} />
                            : <FlippableCard
                                cardholderName={card.holder.toUpperCase()}
                                cardNumber={revealed ? card.rawNumber.replace(/(.{4})/g, '$1 ').trim() : maskedNum}
                                expiryDate={revealed ? card.expiry : '••/••'}
                                cvv={revealed ? card.cvv : '•••'}
                                network={toFlipNetwork(card.network)}
                                cardType={isCredit ? 'credit' : 'debit'}
                            />
                        }
                        <button onClick={() => setRevealed(r => !r)}
                            className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all',
                                revealed ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400' : 'bg-slate-50 dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>
                            {revealed ? <><EyeOff size={13} /> Hide Details</> : <><Eye size={13} /> Reveal Details</>}
                        </button>
                        <div className="flex items-center gap-2">
                            <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide', TYPE_CFG[card.type].bg)}>{card.type} Card</span>
                            <span className="text-[10px] font-semibold text-slate-400">{card.network}</span>
                        </div>
                        <div className="text-center">
                            <p className="text-[9px] text-slate-400 uppercase tracking-wider">Account No.</p>
                            <div className="flex items-center gap-1 mt-0.5">
                                <p className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{card.accNo}</p>
                                <CopyBtn value={card.accNo} />
                            </div>
                        </div>
                        {/* Action buttons */}
                        <div className="flex flex-col gap-2 w-full mt-1">
                            {isCredit && (
                                <button onClick={() => setShowStatement(true)} className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm">
                                    <FileText size={12} /> View Full Statement
                                </button>
                            )}
                            <button className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors">
                                <Lock size={12} /> Block Card
                            </button>
                        </div>
                    </div>

                    {/* KPI grid */}
                    <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="col-span-2 sm:col-span-3 mb-1">
                            <h2 className="text-sm font-bold text-slate-800 dark:text-white">{card.network} {card.type} Card — {card.holder}</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Statement: 01–28 Feb 2025 · {isCredit ? `Due: 10 Mar 2025` : `Branch: ${card.branch}`}</p>
                        </div>
                        {(isCredit ? [
                            { label: 'Credit Limit', value: fmt(creditLimit), sub: 'Total limit', color: 'text-slate-800 dark:text-white' },
                            { label: 'Amount Used', value: fmt(usedAmt), sub: `${utilPct}% utilized`, color: utilPct > 80 ? 'text-red-600' : utilPct > 50 ? 'text-amber-600' : 'text-emerald-600' },
                            { label: 'Available', value: fmt(available), sub: 'Available to spend', color: 'text-sky-600 dark:text-sky-400' },
                            { label: 'Total Due', value: fmt(totalDue), sub: 'Due: 10 Mar 2025', color: 'text-rose-600 dark:text-rose-400' },
                            { label: 'Minimum Due', value: fmt(minDue), sub: 'Pay at least', color: 'text-amber-600 dark:text-amber-400' },
                            { label: 'Last Payment', value: fmt(40000), sub: 'Paid 22 Feb 2025', color: 'text-emerald-600 dark:text-emerald-400' },
                        ] : [
                            { label: 'Daily Limit', value: fmt(card.limit), sub: 'Per day cap', color: 'text-slate-800 dark:text-white' },
                            { label: 'MTD Spend', value: fmt(card.used), sub: 'Month to date', color: 'text-indigo-600 dark:text-indigo-400' },
                            { label: 'Available', value: fmt(card.limit - card.used), sub: 'Remaining', color: 'text-emerald-600 dark:text-emerald-400' },
                            { label: 'Card Status', value: card.status, sub: 'Current state', color: card.status === 'Active' ? 'text-emerald-600' : 'text-rose-600' },
                            { label: 'Expiry', value: card.expiry, sub: 'Valid through', color: 'text-slate-700 dark:text-slate-300' },
                            { label: 'Branch', value: card.branch, sub: 'Issuing branch', color: 'text-slate-700 dark:text-slate-300' },
                        ]).map(k => (
                            <div key={k.label} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                <p className="text-[10px] text-slate-400 mb-1">{k.label}</p>
                                <p className={cn('text-sm font-bold', k.color)}>{k.value}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            </div>
                        ))}
                        {isCredit && (
                            <div className="col-span-2 sm:col-span-3 mt-1">
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-slate-500 dark:text-slate-400">Credit Utilization</span>
                                    <span className={cn('font-bold', utilPct > 80 ? 'text-red-600' : utilPct > 50 ? 'text-amber-600' : 'text-emerald-600')}>{utilPct}%</span>
                                </div>
                                <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className={cn('h-full rounded-full', utilPct > 80 ? 'bg-red-500' : utilPct > 50 ? 'bg-amber-500' : 'bg-emerald-500')} />
                                </div>
                                <div className="flex justify-between text-[10px] text-slate-400 mt-1"><span>?0</span><span>{fmt(creditLimit)}</span></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div {...fade(0.1)} className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 rounded-xl p-1 w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        className={cn('px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap',
                            tab === t.key ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </div>

            {/* TAB: Transactions / Statement */}
            {tab === 'txns' && (
                <div className="space-y-4">
                    {isCredit && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { label: 'Total Billed', value: `?${statTotal.toLocaleString('en-IN')}`, icon: <TrendingUp size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
                                { label: 'Credits/Payments', value: `?${credTotal.toLocaleString('en-IN')}`, icon: <TrendingDown size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                                { label: 'Net Balance Due', value: `?${(statTotal - credTotal).toLocaleString('en-IN')}`, icon: <FileText size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                            ].map(s => (
                                <div key={s.label} {...fade(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-center gap-4">
                                    <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}><span className={s.color}>{s.icon}</span></div>
                                    <div><p className="text-[10px] text-slate-400">{s.label}</p><p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{s.value}</p></div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4">
                            <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Transactions — Feb 2025</h3><p className="text-xs text-slate-400 mt-0.5">{txns.length} transactions</p></div>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"><Download size={13} /> Download</button>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[500px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Date', 'Description', 'Category', 'Amount', 'Type'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {txns.map((t, i) => (
                                        <tr key={t.id}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-[10px] text-slate-400 whitespace-nowrap">{t.date}</td>
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-2">
                                                    <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0', t.type === 'credit' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500')}>{t.icon}</div>
                                                    <span className="text-xs text-slate-700 dark:text-slate-300">{t.desc}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4"><span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{t.cat}</span></td>
                                            <td className="py-3 pr-4"><span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>{t.type === 'credit' ? '-' : '+'}?{t.amt.toLocaleString('en-IN')}</span></td>
                                            <td className="py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', t.type === 'credit' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400')}>{t.type}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: Payment History */}
            {tab === 'payments' && (
                <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { label: 'On-Time Payments', value: `${onTimeCnt}/${PAYMENT_HIST.length}`, icon: <CheckCircle2 size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'Total Paid (6M)', value: fmt(PAYMENT_HIST.reduce((s, p) => s + p.paid, 0)), icon: <TrendingDown size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                            { label: 'Payment Health', value: onTimeCnt >= 5 ? 'Excellent' : onTimeCnt >= 3 ? 'Good' : 'Poor', icon: <TrendingUp size={18} />, color: onTimeCnt >= 5 ? 'text-emerald-600' : 'text-amber-600', bg: onTimeCnt >= 5 ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20' },
                        ].map(s => (
                            <div key={s.label} {...fade(0.08)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-center gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}><span className={s.color}>{s.icon}</span></div>
                                <div><p className="text-[10px] text-slate-400">{s.label}</p><p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{s.value}</p></div>
                            </div>
                        ))}
                    </div>
                    <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <h3 className="text-xs font-semibold text-slate-700 dark:text-white mb-4">Spend Trend (6M)</h3>
                        <div className="h-[180px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={SPEND_TREND} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `?${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Area isAnimationActive={false} type="monotone" dataKey="spend" name="Spend" stroke="#6366f1" strokeWidth={2.5} fill="url(#sg)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div {...fade(0.15)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="px-5 pt-5 pb-4"><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Payment History</h3><p className="text-xs text-slate-400 mt-0.5">Last 6 billing cycles</p></div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[480px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Billing Month', 'Due', 'Paid', 'Paid On', 'Method', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {PAYMENT_HIST.map((p, i) => (
                                        <tr key={p.month}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 transition-colors">
                                            <td className="py-3 pr-4 text-xs font-semibold text-slate-700 dark:text-slate-300">{p.month}</td>
                                            <td className="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400">?{p.due.toLocaleString('en-IN')}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">?{p.paid.toLocaleString('en-IN')}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.paidOn}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.method}</td>
                                            <td className="py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', p.status === 'on-time' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>{p.status === 'on-time' ? '? On Time' : '~ Partial'}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: Card Controls */}
            {tab === 'controls' && (
                <div {...fade(0.08)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                    <ControlsPanel cardNo={card.rawNumber} />
                </div>
            )}

            {tab === 'details' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div {...fade(0.08)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white pb-3 mb-1 border-b border-slate-100 dark:border-neutral-800">Card Information</h3>
                        <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {[
                                { label: 'Card Type', value: `${card.network} ${card.type} Card`, mono: false },
                                { label: 'Card Number', value: revealed ? card.rawNumber.replace(/(.{4})/g, '$1 ').trim() : maskedNum, mono: true },
                                { label: 'Account No.', value: card.accNo, mono: true },
                                { label: 'Card ID', value: card.id, mono: true },
                                { label: 'Valid Thru', value: revealed ? card.expiry : '••/••', mono: true },
                                { label: 'CVV', value: revealed ? card.cvv : '•••', mono: true },
                                { label: 'Card Holder', value: card.holder, mono: false },
                                { label: 'Network', value: card.network, mono: false },
                                { label: 'Branch', value: card.branch, mono: false },
                                { label: 'Issued On', value: card.issued, mono: false },
                                { label: 'Contactless', value: card.contactless ? 'Enabled' : 'Disabled', mono: false },
                                { label: 'International', value: card.international ? 'Enabled' : 'Disabled', mono: false },
                            ].map(r => (
                                <div key={r.label} className="flex items-center justify-between py-2.5">
                                    <span className="text-xs text-slate-400">{r.label}</span>
                                    <span className={cn('text-xs font-semibold text-slate-700 dark:text-slate-300', r.mono && 'font-mono')}>{r.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white pb-3 mb-1 border-b border-slate-100 dark:border-neutral-800">Limits &amp; Charges</h3>
                        <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {[
                                { label: isCredit ? 'Credit Limit' : 'Daily Limit', value: fmt(card.limit) },
                                { label: isCredit ? 'Cash Advance Limit' : 'ATM Limit', value: fmt(Math.round(card.limit * 0.3)) },
                                { label: 'Online Txn Limit', value: fmt(card.limit) },
                                { label: isCredit ? 'APR (Interest Rate)' : 'Overdraft', value: isCredit ? '36% p.a. (3% p.m.)' : '?500 per instance' },
                                { label: 'Cash Advance Fee', value: '2.5% or ?500 min' },
                                { label: 'Late Payment Fee', value: '?750' },
                                { label: 'Foreign Txn Fee', value: '3.5% of txn value' },
                                { label: 'Annual Fee', value: '?999 + GST' },
                            ].map(r => (
                                <div key={r.label} className="flex items-center justify-between py-2.5">
                                    <span className="text-xs text-slate-400">{r.label}</span>
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// --- Chart data ---------------------------------------------------------------
const SPEND_TREND_BAR = [
    { month: 'Oct', debit: 82, credit: 210 }, { month: 'Nov', debit: 95, credit: 185 },
    { month: 'Dec', debit: 120, credit: 290 }, { month: 'Jan', debit: 88, credit: 220 },
    { month: 'Feb', debit: 104, credit: 265 }, { month: 'Mar', debit: 47, credit: 112 },
];
const STATUS_PIE = [
    { name: 'Active', value: 7, color: '#10b981' }, { name: 'Blocked', value: 1, color: '#f43f5e' },
    { name: 'Expired', value: 1, color: '#94a3b8' }, { name: 'Inactive', value: 1, color: '#f59e0b' }, { name: 'Lost', value: 1, color: '#ef4444' },
];
const TYPE_PIE = [
    { name: 'Debit', value: 5, color: '#6366f1' }, { name: 'Credit', value: 4, color: '#f59e0b' },
    { name: 'Prepaid', value: 1, color: '#14b8a6' }, { name: 'Virtual', value: 1, color: '#8b5cf6' },
];
const PAGE_SIZE = 8;

// --- Main Page ----------------------------------------------------------------
export default function AllCards({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<CardType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<CardStatus | 'All'>('All');
    const [netFilter, setNetFilter] = useState<CardNetwork | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof BankCard>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<BankCard | null>(null);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let d = [...CARDS];
        if (search) { const q = search.toLowerCase(); d = d.filter(c => c.holder.toLowerCase().includes(q) || c.accNo.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.branch.toLowerCase().includes(q)); }
        if (typeFilter !== 'All') d = d.filter(c => c.type === typeFilter);
        if (statusFilter !== 'All') d = d.filter(c => c.status === statusFilter);
        if (netFilter !== 'All') d = d.filter(c => c.network === netFilter);
        d.sort((a, b) => {
            const av = a[sortKey], bv = b[sortKey];
            const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
            return sortDir === 'asc' ? cmp : -cmp;
        });
        return d;
    }, [search, typeFilter, statusFilter, netFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const doSort = (k: keyof BankCard) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof BankCard }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const totalLimit = CARDS.reduce((s, c) => s + c.limit, 0);
    const totalUsed = CARDS.reduce((s, c) => s + c.used, 0);
    const activeCount = CARDS.filter(c => c.status === 'Active').length;

    if (selected) return (
        <AnimatePresence mode="wait">
            <CardDetailView key={selected.id} card={selected} onBack={() => setSelected(null)} />
        </AnimatePresence>
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2"><CreditCard size={20} className="text-indigo-500" /> All Cards</h1>
                    <p className="text-xs text-slate-400 mt-1">{CARDS.length} cards across {new Set(CARDS.map(c => c.accNo)).size} accounts</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                    <Download size={13} /> Export CSV
                </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Cards', value: CARDS.length, sub: 'All types', icon: <Layers size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                    { label: 'Active Cards', value: activeCount, sub: `${CARDS.length - activeCount} inactive`, icon: <CheckCircle2 size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { label: 'Total Limit', value: fmt(totalLimit), sub: 'Combined limit', icon: <Shield size={18} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
                    { label: 'Total Used', value: fmt(totalUsed), sub: `${pct(totalUsed, totalLimit)}% utilization`, icon: <ShieldAlert size={18} />, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex items-center gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.color}>{k.icon}</span></div>
                        <div><p className="text-[10px] text-slate-400">{k.label}</p><p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{k.value}</p><p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p></div>
                    </div>
                ))}
            </div>

            {/* -- Cards Management Hub ----------------------------------------- */}
            <div {...fade(0.18)}>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-sm font-bold text-slate-800 dark:text-white">Cards Management Hub</h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">Quick access to all card sections</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
                    {[
                        {
                            label: 'Debit Cards', view: 'Debit Cards',
                            desc: 'Manage all debit cards', stat: '6 active',
                            from: '#6366f1', to: '#818cf8',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="4" y="8" width="72" height="40" rx="6" fill="white" fillOpacity=".15" />
                                    <rect x="4" y="8" width="72" height="40" rx="6" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <rect x="12" y="20" width="16" height="12" rx="2" fill="#fbbf24" fillOpacity=".9" />
                                    <rect x="12" y="34" width="32" height="3" rx="1.5" fill="white" fillOpacity=".6" />
                                    <rect x="12" y="39" width="20" height="2" rx="1" fill="white" fillOpacity=".4" />
                                    <circle cx="60" cy="20" r="8" fill="white" fillOpacity=".15" />
                                    <circle cx="55" cy="20" r="8" fill="#ef4444" fillOpacity=".5" />
                                    <circle cx="65" cy="20" r="8" fill="#fbbf24" fillOpacity=".5" />
                                    <path d="M20 48 Q25 44 30 48 Q35 44 40 48" stroke="white" strokeOpacity=".3" strokeWidth="1" fill="none" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Credit Cards', view: 'Credit Cards',
                            desc: 'Billing & statements', stat: '4 cards',
                            from: '#f43f5e', to: '#fb7185',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="8" y="12" width="64" height="38" rx="6" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <rect x="8" y="20" width="64" height="10" fill="white" fillOpacity=".12" />
                                    <rect x="16" y="34" width="28" height="3" rx="1.5" fill="white" fillOpacity=".7" />
                                    <rect x="16" y="39" width="18" height="2" rx="1" fill="white" fillOpacity=".5" />
                                    <path d="M58 30 L62 26 L66 30 L62 34Z" fill="#fbbf24" fillOpacity=".8" />
                                    <circle cx="20" cy="16" r="4" fill="white" fillOpacity=".3" />
                                    <circle cx="28" cy="16" r="4" fill="white" fillOpacity=".2" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Prepaid Cards', view: 'Prepaid Cards',
                            desc: 'Balance & top-ups', stat: '4 cards',
                            from: '#f59e0b', to: '#fbbf24',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="6" y="10" width="68" height="37" rx="6" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <path d="M6 18h68" stroke="white" strokeOpacity=".3" strokeWidth="1.5" />
                                    <circle cx="22" cy="31" r="10" fill="white" fillOpacity=".1" stroke="white" strokeOpacity=".4" strokeWidth="1.5" />
                                    <path d="M18 31h8M22 27v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                    <rect x="40" y="25" width="24" height="12" rx="3" fill="white" fillOpacity=".15" />
                                    <rect x="44" y="29" width="16" height="4" rx="2" fill="white" fillOpacity=".5" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Virtual Cards', view: 'Virtual Cards',
                            desc: 'Purpose-locked digital cards', stat: '6 cards',
                            from: '#7c3aed', to: '#a78bfa',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="18" y="4" width="44" height="28" rx="5" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <rect x="18" y="11" width="44" height="8" fill="white" fillOpacity=".1" />
                                    <circle cx="55" cy="7" r="3" fill="white" fillOpacity=".5" />
                                    <rect x="24" y="24" width="20" height="2" rx="1" fill="white" fillOpacity=".6" />
                                    <rect x="8" y="28" width="44" height="28" rx="5" fill="white" fillOpacity=".1" stroke="white" strokeOpacity=".2" strokeWidth="1" />
                                    <path d="M30 40 L50 40" stroke="white" strokeOpacity=".4" strokeWidth="1.5" strokeLinecap="round" />
                                    <path d="M30 44 L42 44" stroke="white" strokeOpacity=".3" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Card Issuance', view: 'Card Issuance Requests',
                            desc: 'New card requests', stat: '8 pending',
                            from: '#0ea5e9', to: '#38bdf8',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="8" y="8" width="40" height="28" rx="5" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <rect x="8" y="14" width="40" height="8" fill="white" fillOpacity=".1" />
                                    <rect x="14" y="26" width="18" height="2" rx="1" fill="white" fillOpacity=".6" />
                                    <circle cx="60" cy="36" r="14" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".4" strokeWidth="1.5" />
                                    <path d="M56 36h8M60 32v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Block / Unblock', view: 'Card Block / Unblock',
                            desc: 'Card access control', stat: '3 blocked',
                            from: '#ef4444', to: '#f87171',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="14" y="6" width="52" height="34" rx="6" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".3" strokeWidth="1" />
                                    <rect x="14" y="14" width="52" height="10" fill="white" fillOpacity=".1" />
                                    <circle cx="40" cy="40" r="12" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".4" strokeWidth="1.5" />
                                    <path d="M35 40 h10" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                                    <path d="M34 36 L46 44" stroke="white" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Limit Management', view: 'Card Limit Management',
                            desc: 'Per-channel spend limits', stat: '6 cards',
                            from: '#14b8a6', to: '#34d399',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="8" y="36" width="12" height="14" rx="2" fill="white" fillOpacity=".5" />
                                    <rect x="24" y="28" width="12" height="22" rx="2" fill="white" fillOpacity=".6" />
                                    <rect x="40" y="20" width="12" height="30" rx="2" fill="white" fillOpacity=".7" />
                                    <rect x="56" y="12" width="12" height="38" rx="2" fill="white" fillOpacity=".9" />
                                    <path d="M14 34 L30 26 L46 18 L62 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="14" cy="34" r="2.5" fill="white" />
                                    <circle cx="30" cy="26" r="2.5" fill="white" />
                                    <circle cx="46" cy="18" r="2.5" fill="white" />
                                    <circle cx="62" cy="10" r="2.5" fill="white" />
                                </svg>
                            ),
                        },
                        {
                            label: 'PIN Management', view: 'PIN Management',
                            desc: 'PIN events & resets', stat: '10 events',
                            from: '#8b5cf6', to: '#c084fc',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="22" y="4" width="36" height="48" rx="8" fill="white" fillOpacity=".15" stroke="white" strokeOpacity=".35" strokeWidth="1.5" />
                                    <circle cx="40" cy="18" r="7" fill="white" fillOpacity=".2" stroke="white" strokeOpacity=".5" strokeWidth="1.5" />
                                    <path d="M37 18 L39.5 20.5 L43.5 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="30" y="30" width="6" height="6" rx="1.5" fill="white" fillOpacity=".5" />
                                    <rect x="37" y="30" width="6" height="6" rx="1.5" fill="white" fillOpacity=".5" />
                                    <rect x="44" y="30" width="6" height="6" rx="1.5" fill="white" fillOpacity=".5" />
                                    <rect x="30" y="38" width="6" height="6" rx="1.5" fill="white" fillOpacity=".4" />
                                    <rect x="37" y="38" width="6" height="6" rx="1.5" fill="white" fillOpacity=".6" />
                                    <rect x="44" y="38" width="6" height="6" rx="1.5" fill="white" fillOpacity=".4" />
                                </svg>
                            ),
                        },
                        {
                            label: 'Txn History', view: 'Card Transaction History',
                            desc: 'Full card activity log', stat: '16+ txns',
                            from: '#10b981', to: '#6ee7b7',
                            svg: (
                                <svg viewBox="0 0 80 56" fill="none" className="w-full h-full">
                                    <rect x="6" y="8" width="68" height="40" rx="6" fill="white" fillOpacity=".1" stroke="white" strokeOpacity=".25" strokeWidth="1" />
                                    <rect x="6" y="14" width="68" height="6" fill="white" fillOpacity=".15" />
                                    <rect x="12" y="26" width="30" height="2" rx="1" fill="white" fillOpacity=".6" />
                                    <rect x="12" y="31" width="20" height="2" rx="1" fill="white" fillOpacity=".4" />
                                    <rect x="12" y="36" width="25" height="2" rx="1" fill="white" fillOpacity=".5" />
                                    <rect x="12" y="41" width="16" height="2" rx="1" fill="white" fillOpacity=".3" />
                                    <rect x="56" y="25" width="12" height="4" rx="2" fill="#6ee7b7" fillOpacity=".7" />
                                    <rect x="56" y="31" width="12" height="4" rx="2" fill="#f87171" fillOpacity=".7" />
                                    <rect x="56" y="37" width="12" height="4" rx="2" fill="#6ee7b7" fillOpacity=".7" />
                                    <rect x="56" y="43" width="12" height="4" rx="2" fill="#fbbf24" fillOpacity=".7" />
                                </svg>
                            ),
                        },
                    ].map((item, i) => (
                        <motion.button
                            key={item.view}
                            onClick={() => onNavigate?.(item.view)}
                            className="group relative rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
                            style={{ background: `linear-gradient(135deg, ${item.from}, ${item.to})` }}
                        >
                            {/* Radial glow */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18) 0%, transparent 70%)` }} />
                            {/* SVG illustration */}
                            <div className="px-3 pt-3 h-20 flex items-start">
                                {item.svg}
                            </div>
                            {/* Text */}
                            <div className="px-3 pb-3">
                                <p className="text-[11px] font-bold text-white leading-tight">{item.label}</p>
                                <p className="text-[9px] text-white/70 mt-0.5 leading-tight">{item.desc}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[9px] font-semibold text-white/80 bg-white/15 px-1.5 py-0.5 rounded-full">
                                        {item.stat}
                                    </span>
                                    <svg className="w-3.5 h-3.5 text-white/70 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 16 16">
                                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-xs font-semibold text-slate-700 dark:text-white mb-4">Monthly Spend Trend (?K)</h3>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={SPEND_TREND_BAR} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="debit" name="Debit" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                <Bar isAnimationActive={false} dataKey="credit" name="Credit" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-xs font-semibold text-slate-700 dark:text-white mb-3">Distribution</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {[{ title: 'By Status', data: STATUS_PIE }, { title: 'By Type', data: TYPE_PIE }].map(chart => (
                            <div key={chart.title}>
                                <p className="text-[10px] text-slate-400 mb-1 text-center">{chart.title}</p>
                                <div className="h-[80px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart><Pie isAnimationActive={false} data={chart.data} cx="50%" cy="50%" innerRadius={20} outerRadius={36} dataKey="value" paddingAngle={2}>
                                            {chart.data.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie><Tooltip formatter={(v, n) => [`${v}`, n]} contentStyle={{ fontSize: 10, borderRadius: 8 }} /></PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="space-y-0.5 mt-1">
                                    {chart.data.map(d => (
                                        <div key={d.name} className="flex items-center gap-1.5">
                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                                            <span className="text-[9px] text-slate-500 dark:text-slate-400 truncate">{d.name}</span>
                                            <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300 ml-auto">{d.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Search + Filters + Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Search bar */}
                <div className="p-4 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="text" placeholder="Search holder, account, branch, card ID…" value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1); }}
                            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
                    </div>
                    <button onClick={() => setShowFilters(f => !f)}
                        className={cn('flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl border transition-all',
                            showFilters ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 text-indigo-600' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400')}>
                        <Filter size={13} /> Filters {(typeFilter !== 'All' || statusFilter !== 'All' || netFilter !== 'All') && <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] flex items-center justify-center">!</span>}
                    </button>
                </div>
                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                            <div className="p-4 flex flex-wrap gap-4">
                                {[
                                    { label: 'Type', val: typeFilter, set: (v: any) => { setTypeFilter(v); setPage(1); }, opts: ['All', 'Debit', 'Credit', 'Prepaid', 'Virtual'] },
                                    { label: 'Status', val: statusFilter, set: (v: any) => { setStatusFilter(v); setPage(1); }, opts: ['All', 'Active', 'Blocked', 'Expired', 'Inactive', 'Lost'] },
                                    { label: 'Network', val: netFilter, set: (v: any) => { setNetFilter(v); setPage(1); }, opts: ['All', 'Visa', 'Mastercard', 'RuPay', 'Amex'] },
                                ].map(f => (
                                    <div key={f.label} className="flex items-center gap-2 flex-wrap">
                                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{f.label}:</span>
                                        {f.opts.map(o => (
                                            <button key={o} onClick={() => f.set(o)}
                                                className={cn('px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all',
                                                    f.val === o ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                                {o}
                                            </button>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>
                                {[
                                    { label: 'Card', key: 'cardNo' },
                                    { label: 'Holder', key: 'holder' },
                                    { label: 'Type', key: 'type' },
                                    { label: 'Network', key: 'network' },
                                    { label: 'Status', key: 'status' },
                                    { label: 'Limit / Used', key: 'limit' },
                                    { label: 'Expiry', key: 'expiry' },
                                    { label: 'Branch', key: 'branch' },
                                    { label: '', key: null },
                                ].map(col => (
                                    <th key={col.label} onClick={() => col.key && doSort(col.key as keyof BankCard)}
                                        className={cn('px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap select-none', col.key && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-200')}>
                                        <span className="flex items-center gap-1">{col.label}{col.key && <SI k={col.key as keyof BankCard} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence initial={false}>
                                {pageData.length === 0
                                    ? <tr><td colSpan={9} className="py-16 text-center text-sm text-slate-400">No cards match your search or filters</td></tr>
                                    : pageData.map((card, i) => {
                                        const usedPct = pct(card.used, card.limit);
                                        return (
                                            <tr key={card.id}
                                                onClick={() => setSelected(card)}
                                                className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 cursor-pointer transition-colors group">

                                                <td className="px-4 py-3">
                                                    <p className="text-xs font-mono text-slate-700 dark:text-slate-300">{card.cardNo}</p>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">{card.id}</p>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-400 flex-shrink-0">
                                                            {card.holder.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">{card.holder}</p>
                                                            <p className="text-[10px] text-slate-400">{card.accNo}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-lg', TYPE_CFG[card.type].bg)}>{card.type}</span>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span className="text-xs font-bold" style={{ color: NET_COLOR[card.network] }}>{card.network}</span>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span className={cn('inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full', ST_CFG[card.status].badge)}>
                                                        <span className={cn('w-1.5 h-1.5 rounded-full', ST_CFG[card.status].dot)} />{card.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-3 min-w-[130px]">
                                                    <div className="space-y-1">
                                                        <div className="flex justify-between text-[10px]">
                                                            <span className="text-slate-400">{fmt(card.used)}</span>
                                                            <span className="text-slate-400">{fmt(card.limit)}</span>
                                                        </div>
                                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                            <div className={cn('h-full rounded-full', usedPct > 80 ? 'bg-red-500' : usedPct > 50 ? 'bg-amber-500' : 'bg-emerald-500')} style={{ width: `${usedPct}%` }} />
                                                        </div>
                                                        <p className="text-[9px] text-slate-400">{usedPct}% used</p>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{card.expiry}</td>
                                                <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{card.branch}</td>
                                                <td className="px-4 py-3">
                                                    <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                                                </td>
                                            </tr>
                                        );
                                    })
                                }
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-[11px] text-slate-400">
                        Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                    </p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 dark:border-neutral-700 text-slate-500 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            <ChevronLeft size={13} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 rounded-lg text-[11px] font-medium border transition-all',
                                    page === p ? 'bg-indigo-600 dark:bg-indigo-500 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {p}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                            className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 dark:border-neutral-700 text-slate-500 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
