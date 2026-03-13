import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, UserCheck, UserX, TrendingUp, Star, AlertTriangle,
    Search, Download, ChevronDown, ArrowUpRight, Eye,
    MoreHorizontal, MapPin, Briefcase, Shield, Activity,
    BarChart2, PieChart as PieIcon, Globe, CreditCard,
    Home, GraduationCap, BadgeCheck, Filter, RefreshCw, Plus
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar,
    PieChart, Pie, Cell, RadarChart, Radar,
    PolarGrid, PolarAngleAxis,
    XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';

// ─── Types ────────────────────────────────────────────────────────────────────
type Segment = 'HNI' | 'Prime' | 'Regular' | 'Student' | 'Senior';
type RiskTier = 'Low' | 'Medium' | 'High';
type KYCSt = 'Verified' | 'Pending' | 'Expired' | 'In Review';
type LifeStage = 'Prospect' | 'New' | 'Active' | 'Loyal' | 'At Risk' | 'Dormant';

interface Profile {
    id: string; name: string; type: string; segment: Segment;
    city: string; accounts: number; balance: number; loans: number;
    cards: number; kycStatus: KYCSt; risk: RiskTier; joinDate: string;
    ltv: number; status: string; manager: string;
    age: number; income: string; products: number;
    lifeStage: LifeStage; profileScore: number; lastActivity: string;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const ageDistribution = [
    { group: '18–25', count: 284, color: '#6366f1' },
    { group: '26–35', count: 612, color: '#818cf8' },
    { group: '36–45', count: 841, color: '#10b981' },
    { group: '46–55', count: 523, color: '#f59e0b' },
    { group: '56–65', count: 318, color: '#3b82f6' },
    { group: '65+', count: 196, color: '#f97316' },
];

const segmentMix = [
    { name: 'Regular', value: 48, color: '#6366f1' },
    { name: 'Prime', value: 28, color: '#10b981' },
    { name: 'HNI', value: 12, color: '#f59e0b' },
    { name: 'Student', value: 8, color: '#3b82f6' },
    { name: 'Senior', value: 4, color: '#f97316' },
];

const geoDistribution = [
    { city: 'Mumbai', customers: 892, share: 32 },
    { city: 'Delhi', customers: 721, share: 26 },
    { city: 'Bangalore', customers: 548, share: 20 },
    { city: 'Pune', customers: 312, share: 11 },
    { city: 'Chennai', customers: 198, share: 7 },
    { city: 'Other', customers: 103, share: 4 },
];

const lifecycleTrend = [
    { m: 'Sep', prospect: 180, new_: 92, active: 1840, loyal: 720, atRisk: 84, dormant: 210 },
    { m: 'Oct', prospect: 194, new_: 98, active: 1910, loyal: 748, atRisk: 78, dormant: 198 },
    { m: 'Nov', prospect: 212, new_: 85, active: 1980, loyal: 782, atRisk: 72, dormant: 186 },
    { m: 'Dec', prospect: 196, new_: 108, active: 2040, loyal: 810, atRisk: 68, dormant: 174 },
    { m: 'Jan', prospect: 228, new_: 114, active: 2110, loyal: 841, atRisk: 64, dormant: 162 },
    { m: 'Feb', prospect: 241, new_: 122, active: 2184, loyal: 874, atRisk: 59, dormant: 148 },
];

const productHoldings = [
    { segment: 'Regular', savingsAcc: 95, currentAcc: 12, loans: 18, cards: 22, fd: 14 },
    { segment: 'Prime', savingsAcc: 98, currentAcc: 28, loans: 42, cards: 61, fd: 38 },
    { segment: 'HNI', savingsAcc: 100, currentAcc: 64, loans: 58, cards: 82, fd: 71 },
    { segment: 'Student', savingsAcc: 88, currentAcc: 4, loans: 8, cards: 12, fd: 4 },
    { segment: 'Senior', savingsAcc: 96, currentAcc: 14, loans: 22, cards: 18, fd: 62 },
];

const profileCompletion = [
    { m: 'Sep', score: 72 }, { m: 'Oct', score: 74 }, { m: 'Nov', score: 76 },
    { m: 'Dec', score: 79 }, { m: 'Jan', score: 82 }, { m: 'Feb', score: 85 },
];

const PROFILES: Profile[] = [
    { id: 'CIF-00841', name: 'Aarav Sharma', type: 'Individual', segment: 'Prime', city: 'Mumbai', accounts: 2, balance: 284000, loans: 1, cards: 2, kycStatus: 'Verified', risk: 'Low', joinDate: '15 Jan 2022', ltv: 72, status: 'Active', manager: 'Rahul M.', age: 34, income: '₹10L–₹25L', products: 3, lifeStage: 'Loyal', profileScore: 91, lastActivity: '28 Feb' },
    { id: 'CIF-00892', name: 'Priya Mehta', type: 'Individual', segment: 'Regular', city: 'Pune', accounts: 1, balance: 48000, loans: 0, cards: 1, kycStatus: 'Verified', risk: 'Low', joinDate: '03 Mar 2023', ltv: 41, status: 'Active', manager: 'Priya S.', age: 28, income: '₹5L–₹10L', products: 2, lifeStage: 'Active', profileScore: 78, lastActivity: '27 Feb' },
    { id: 'CIF-00102', name: 'Vikram Patel', type: 'NRI', segment: 'HNI', city: 'Mumbai', accounts: 3, balance: 842000, loans: 2, cards: 3, kycStatus: 'In Review', risk: 'Medium', joinDate: '22 Aug 2020', ltv: 88, status: 'Active', manager: 'Sunita R.', age: 42, income: 'Above ₹1Cr', products: 5, lifeStage: 'Loyal', profileScore: 95, lastActivity: '26 Feb' },
    { id: 'CIF-00958', name: 'Anjali Kapoor', type: 'Individual', segment: 'Regular', city: 'Delhi', accounts: 1, balance: 62000, loans: 0, cards: 0, kycStatus: 'Pending', risk: 'Low', joinDate: '11 Nov 2023', ltv: 32, status: 'Onboarding', manager: 'Kiran N.', age: 25, income: '₹2.5L–₹5L', products: 1, lifeStage: 'New', profileScore: 54, lastActivity: '25 Feb' },
    { id: 'CIF-00321', name: 'Mohan Das', type: 'Individual', segment: 'Regular', city: 'Kolkata', accounts: 1, balance: 12000, loans: 1, cards: 0, kycStatus: 'Expired', risk: 'High', joinDate: '05 Apr 2018', ltv: 18, status: 'At Risk', manager: 'Rahul M.', age: 55, income: 'Below ₹2.5L', products: 2, lifeStage: 'At Risk', profileScore: 35, lastActivity: '14 Jan' },
    { id: 'CIF-00471', name: 'Nisha Gupta', type: 'Individual', segment: 'Prime', city: 'Bangalore', accounts: 2, balance: 196000, loans: 1, cards: 2, kycStatus: 'Verified', risk: 'Low', joinDate: '19 Jun 2021', ltv: 65, status: 'Active', manager: 'Priya S.', age: 38, income: '₹10L–₹25L', products: 4, lifeStage: 'Loyal', profileScore: 88, lastActivity: '28 Feb' },
    { id: 'CIF-00614', name: 'Siddharth Kumar', type: 'Individual', segment: 'Student', city: 'Chennai', accounts: 1, balance: 8400, loans: 0, cards: 1, kycStatus: 'In Review', risk: 'Low', joinDate: '28 Feb 2024', ltv: 12, status: 'New', manager: 'Unassigned', age: 22, income: 'Below ₹2.5L', products: 1, lifeStage: 'New', profileScore: 48, lastActivity: '28 Feb' },
    { id: 'CIF-00729', name: 'Fatima Khan', type: 'Individual', segment: 'Regular', city: 'Bangalore', accounts: 1, balance: 54000, loans: 0, cards: 1, kycStatus: 'Verified', risk: 'Low', joinDate: '08 Sep 2022', ltv: 44, status: 'Active', manager: 'Amit T.', age: 31, income: '₹5L–₹10L', products: 2, lifeStage: 'Active', profileScore: 74, lastActivity: '27 Feb' },
    { id: 'CIF-00834', name: 'Arjun Singh', type: 'Individual', segment: 'Regular', city: 'Jaipur', accounts: 2, balance: 31000, loans: 1, cards: 0, kycStatus: 'Pending', risk: 'Medium', joinDate: '14 Feb 2023', ltv: 28, status: 'Active', manager: 'Deepak R.', age: 40, income: '₹5L–₹10L', products: 2, lifeStage: 'Active', profileScore: 61, lastActivity: '20 Feb' },
    { id: 'CIF-00899', name: 'Meera Iyer', type: 'Individual', segment: 'Prime', city: 'Bangalore', accounts: 2, balance: 148000, loans: 0, cards: 2, kycStatus: 'Verified', risk: 'Low', joinDate: '01 Jul 2021', ltv: 58, status: 'Active', manager: 'Kiran N.', age: 36, income: '₹10L–₹25L', products: 3, lifeStage: 'Active', profileScore: 84, lastActivity: '28 Feb' },
    { id: 'CIF-00412', name: 'Rajesh Iyer', type: 'Individual', segment: 'HNI', city: 'Mumbai', accounts: 4, balance: 1240000, loans: 2, cards: 4, kycStatus: 'Verified', risk: 'Medium', joinDate: '10 Jan 2019', ltv: 92, status: 'Active', manager: 'Sunita R.', age: 48, income: 'Above ₹1Cr', products: 6, lifeStage: 'Loyal', profileScore: 97, lastActivity: '28 Feb' },
    { id: 'CIF-00512', name: 'Kavita Sen', type: 'Individual', segment: 'Senior', city: 'Delhi', accounts: 2, balance: 386000, loans: 0, cards: 1, kycStatus: 'Verified', risk: 'Low', joinDate: '22 Mar 2012', ltv: 81, status: 'Active', manager: 'Rahul M.', age: 67, income: '₹5L–₹10L', products: 4, lifeStage: 'Loyal', profileScore: 90, lastActivity: '26 Feb' },
    { id: 'CIF-00623', name: 'Amit Tiwari', type: 'Individual', segment: 'Regular', city: 'Pune', accounts: 1, balance: 14000, loans: 0, cards: 0, kycStatus: 'Expired', risk: 'Medium', joinDate: '30 Aug 2020', ltv: 22, status: 'Dormant', manager: 'Priya S.', age: 45, income: '₹2.5L–₹5L', products: 1, lifeStage: 'Dormant', profileScore: 28, lastActivity: '02 Nov' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const segColors: Record<Segment, string> = { HNI: 'text-amber-600 dark:text-amber-400', Prime: 'text-indigo-600 dark:text-indigo-400', Regular: 'text-slate-600 dark:text-slate-400', Student: 'text-sky-600 dark:text-sky-400', Senior: 'text-orange-600 dark:text-orange-400' };
const segBg: Record<Segment, string> = { HNI: 'bg-amber-50 dark:bg-amber-900/20', Prime: 'bg-indigo-50 dark:bg-indigo-900/20', Regular: 'bg-slate-100 dark:bg-neutral-800', Student: 'bg-sky-50 dark:bg-sky-900/20', Senior: 'bg-orange-50 dark:bg-orange-900/20' };
const riskColors: Record<RiskTier, string> = { Low: 'text-emerald-600 dark:text-emerald-400', Medium: 'text-amber-600 dark:text-amber-400', High: 'text-red-600 dark:text-red-400' };
const kycMeta: Record<KYCSt, { cls: string; dot: string }> = {
    Verified: { cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Pending: { cls: 'bg-amber-50   text-amber-700   dark:bg-amber-900/20   dark:text-amber-400', dot: 'bg-amber-500' },
    Expired: { cls: 'bg-red-50     text-red-700     dark:bg-red-900/20     dark:text-red-400', dot: 'bg-red-500' },
    'In Review': { cls: 'bg-sky-50     text-sky-700     dark:bg-sky-900/20     dark:text-sky-400', dot: 'bg-sky-500' },
};
const lifeBg: Record<LifeStage, string> = {
    Prospect: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400',
    New: 'bg-sky-50   text-sky-700   dark:bg-sky-900/20   dark:text-sky-400',
    Active: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    Loyal: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'At Risk': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    Dormant: 'bg-red-50   text-red-600   dark:bg-red-900/20   dark:text-red-400',
};

function WCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm',
            className
        )}>{children}</div>
    );
}

const CTTP = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold text-slate-700 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

// Score ring
function ScoreBar({ score, label }: { score: number; label: string }) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 w-20 truncate">{label}</span>
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className={cn('h-full rounded-full', score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-indigo-500' : score >= 40 ? 'bg-amber-500' : 'bg-red-500')} />
            </div>
            <span className={cn('text-[10px] font-bold w-8 text-right', score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : score >= 60 ? 'text-indigo-600 dark:text-indigo-400' : score >= 40 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400')}>
                {score}
            </span>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CustomerProfiles() {
    const [view, setView] = useState<'overview' | 'detail'>('overview');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [search, setSearch] = useState('');
    const [segFil, setSegFil] = useState<'All' | Segment>('All');
    const [kycFil, setKycFil] = useState<'All' | KYCSt>('All');
    const [lifeFil, setLifeFil] = useState<'All' | LifeStage>('All');
    const [sortKey, setSortKey] = useState<keyof Profile>('ltv');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 10;

    const filtered = useMemo(() => {
        let rows = PROFILES.filter(p => {
            const q = search.toLowerCase();
            const ms = segFil === 'All' || p.segment === segFil;
            const mk = kycFil === 'All' || p.kycStatus === kycFil;
            const ml = lifeFil === 'All' || p.lifeStage === lifeFil;
            const mq = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
            return ms && mk && ml && mq;
        });
        return [...rows].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, segFil, kycFil, lifeFil, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

    // KPIs
    const total = PROFILES.length;
    const verified = PROFILES.filter(p => p.kycStatus === 'Verified').length;
    const expired = PROFILES.filter(p => p.kycStatus === 'Expired').length;
    const hni = PROFILES.filter(p => p.segment === 'HNI').length;
    const dormant = PROFILES.filter(p => p.lifeStage === 'Dormant').length;
    const atRisk = PROFILES.filter(p => p.lifeStage === 'At Risk').length;
    const avgScore = Math.round(PROFILES.reduce((s, p) => s + p.profileScore, 0) / total);
    const totalAUM = PROFILES.reduce((s, p) => s + p.balance, 0);
    const completePct = Math.round((verified / total) * 100);

    const handleSort = (key: keyof Profile) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };

    const toCustomer = (p: Profile): Customer => ({
        id: p.id, name: p.name, type: p.type, segment: p.segment,
        city: p.city, accounts: p.accounts, balance: p.balance,
        loans: p.loans, cards: p.cards, kycStatus: p.kycStatus,
        risk: p.risk, joinDate: p.joinDate, ltv: p.ltv,
        status: p.status, manager: p.manager,
    });

    // ── Sub-views after all hooks
    if (view === 'detail' && selectedCustomer) {
        return <CustomerDetail
            customer={selectedCustomer}
            onBack={() => { setView('overview'); setSelectedCustomer(null); }}
        />;
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Page Header ──────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Customer Profiles</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">360° view of all registered customers · segments · lifecycle</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} /> Refresh
                    </button>
                </div>
            </div>

            {/* ── KPI Widgets ───────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Profiles', value: total.toString(), delta: '+24 this month', up: true, icon: <Users size={18} />, color: 'indigo' },
                    { label: 'KYC Verified', value: verified.toString(), delta: `${completePct}% complete`, up: true, icon: <BadgeCheck size={18} />, color: 'emerald' },
                    { label: 'KYC Expired', value: expired.toString(), delta: 'Renewal required', up: false, icon: <AlertTriangle size={18} />, color: 'rose' },
                    { label: 'HNI Customers', value: hni.toString(), delta: 'Premium segment', up: true, icon: <Star size={18} />, color: 'amber' },
                    { label: 'At Risk / Dormant', value: (dormant + atRisk).toString(), delta: 'Needs engagement', up: false, icon: <UserX size={18} />, color: 'orange' },
                    { label: 'Avg. Profile Score', value: `${avgScore}`, delta: 'of 100 max', up: true, icon: <Activity size={18} />, color: 'sky' },
                ].map((k, i) => {
                    const bg: Record<string, string> = {
                        indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        rose: 'bg-rose-50   dark:bg-rose-900/20   text-rose-600   dark:text-rose-400',
                        amber: 'bg-amber-50  dark:bg-amber-900/20  text-amber-600  dark:text-amber-400',
                        orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
                        sky: 'bg-sky-50    dark:bg-sky-900/20    text-sky-600    dark:text-sky-400',
                    };
                    return (
                        <WCard key={k.label} delay={0.05 + i * 0.04} className="p-4">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', bg[k.color])}>{k.icon}</div>
                            <p className="text-xl font-bold text-slate-900 dark:text-white">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
                            <p className={cn('text-[10px] font-semibold mt-1.5 flex items-center gap-0.5',
                                k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <AlertTriangle size={9} />}
                                {k.delta}
                            </p>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Segment Highlight Tiles ───────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {segmentMix.map((s, i) => {
                    const n = Math.round((s.value / 100) * total);
                    return (
                        <motion.button key={s.name} {...fadeUp(0.14 + i * 0.03)}
                            onClick={() => { setSegFil(s.name as Segment); setPage(1); }}
                            className={cn('p-4 rounded-xl border text-left transition-all hover:shadow-md',
                                segFil === s.name
                                    ? 'border-indigo-600 shadow-sm'
                                    : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}
                            style={segFil === s.name ? { background: s.color, borderColor: s.color } : {}}>
                            <p className={cn('text-[10px] font-bold uppercase tracking-wider mb-1', segFil === s.name ? 'text-white/80' : 'text-slate-400')}>{s.name}</p>
                            <p className={cn('text-2xl font-bold', segFil === s.name ? 'text-white' : 'text-slate-800 dark:text-white')}>{n}</p>
                            <div className={cn('flex items-center justify-between mt-2')}>
                                <span className={cn('text-[10px]', segFil === s.name ? 'text-white/70' : 'text-slate-400')}>{s.value}% of base</span>
                                <div className={cn('w-8 h-1 rounded-full', segFil === s.name ? 'bg-white/40' : 'bg-slate-100 dark:bg-neutral-800 overflow-hidden')}>
                                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: segFil === s.name ? 'white' : s.color }} />
                                </div>
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Lifecycle Customer Trend */}
                <WCard delay={0.18} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Customer Lifecycle Trend</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Monthly lifecycle stage distribution</p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap justify-end">
                            {[
                                { c: '#6366f1', n: 'Active' }, { c: '#10b981', n: 'Loyal' }, { c: '#f59e0b', n: 'At Risk' }, { c: '#f87171', n: 'Dormant' }
                            ].map(l => (
                                <span key={l.n} className="flex items-center gap-1 text-[10px] text-slate-400">
                                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: l.c }} />
                                    {l.n}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={lifecycleTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    {[['gAct', '#6366f1'], ['gLoy', '#10b981'], ['gRsk', '#f59e0b'], ['gDrm', '#f87171']].map(([id, c]) => (
                                        <linearGradient key={id as string} id={id as string} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor={c as string} stopOpacity={0.18} />
                                            <stop offset="100%" stopColor={c as string} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="active" name="Active" stroke="#6366f1" strokeWidth={2.5} fill="url(#gAct)" dot={false} />
                                <Area isAnimationActive={false} type="monotone" dataKey="loyal" name="Loyal" stroke="#10b981" strokeWidth={2} fill="url(#gLoy)" dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="atRisk" name="At Risk" stroke="#f59e0b" strokeWidth={2} fill="url(#gRsk)" strokeDasharray="4 2" dot={{ r: 2, fill: '#f59e0b' }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="dormant" name="Dormant" stroke="#f87171" strokeWidth={2} fill="url(#gDrm)" strokeDasharray="2 3" dot={{ r: 2, fill: '#f87171' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Segment Donut */}
                <WCard delay={0.20}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Segment Distribution</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Customer base by banking segment</p>
                    </div>
                    <div className="px-3 pb-2 h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={segmentMix} cx="50%" cy="50%" innerRadius={46} outerRadius={72}
                                    dataKey="value" stroke="none" paddingAngle={2}>
                                    {segmentMix.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-2">
                        {segmentMix.map(d => (
                            <div key={d.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                    <span className="text-slate-500 dark:text-slate-400">{d.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{d.value}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Age Distribution */}
                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Age Group Distribution</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Customers by age band</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ageDistribution} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="group" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="count" name="Customers" radius={[4, 4, 0, 0]} barSize={26}>
                                    {ageDistribution.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Geographic Distribution */}
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Geographic Distribution</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Customers by top cities</p>
                    </div>
                    <div className="px-5 pb-5 space-y-3 mt-2">
                        {geoDistribution.map((g, i) => (
                            <div key={g.city}>
                                <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center gap-2">
                                        <MapPin size={11} className="text-slate-400" />
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{g.city}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{g.customers.toLocaleString()}</span>
                                        <span className="text-[10px] text-slate-400">{g.share}%</span>
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                                        style={{ width: `${g.share}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </WCard>

                {/* Product Holdings by Segment */}
                <WCard delay={0.26}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Product Holdings</h3>
                        <p className="text-xs text-slate-400 mt-0.5">% of segment holding each product</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={productHoldings} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="segment" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="savingsAcc" name="Savings Acc" fill="#6366f1" barSize={6} radius={[2, 2, 0, 0]} />
                                <Bar isAnimationActive={false} dataKey="loans" name="Loans" fill="#10b981" barSize={6} radius={[2, 2, 0, 0]} />
                                <Bar isAnimationActive={false} dataKey="cards" name="Cards" fill="#f59e0b" barSize={6} radius={[2, 2, 0, 0]} />
                                <Bar isAnimationActive={false} dataKey="fd" name="Fixed Dep." fill="#3b82f6" barSize={6} radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* ── Profile Completeness + AUM Banner ────────────────────── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <WCard delay={0.27} className="p-5">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-1">Profile Score Leaderboard</h3>
                    <p className="text-xs text-slate-400 mb-4">Top customers by completeness score</p>
                    <div className="space-y-3">
                        {[...PROFILES].sort((a, b) => b.profileScore - a.profileScore).slice(0, 5).map(p => (
                            <ScoreBar key={p.id} score={p.profileScore} label={p.name} />
                        ))}
                    </div>
                </WCard>

                <WCard delay={0.28}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Profile Completeness Trend</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Avg. profile score per month</p>
                    </div>
                    <div className="px-3 pb-5 h-[170px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={profileCompletion} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gScore" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[60, 100]} />
                                <Tooltip formatter={(v: any) => [`${v}`, 'Avg. Score']} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="score" name="Avg. Score" stroke="#6366f1" strokeWidth={2.5} fill="url(#gScore)" dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* ── Customer Profiles Table ───────────────────────────────── */}
            <WCard delay={0.30}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Customer Profile Registry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} profiles · click any row to open 360° profile</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Name, CIF, city…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-40" />
                        </div>
                        {[
                            { value: segFil, onChange: (v: any) => { setSegFil(v); setPage(1); }, options: ['All', 'HNI', 'Prime', 'Regular', 'Student', 'Senior'], label: 'Segment' },
                            { value: kycFil, onChange: (v: any) => { setKycFil(v); setPage(1); }, options: ['All', 'Verified', 'Pending', 'In Review', 'Expired'], label: 'KYC' },
                            { value: lifeFil, onChange: (v: any) => { setLifeFil(v); setPage(1); }, options: ['All', 'New', 'Active', 'Loyal', 'At Risk', 'Dormant'], label: 'Stage' },
                        ].map(f => (
                            <div key={f.label} className="relative">
                                <select value={f.value} onChange={e => f.onChange(e.target.value)}
                                    className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                    {f.options.map(o => <option key={o} value={o}>{o === 'All' ? `All ${f.label}` : o}</option>)}
                                </select>
                                <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1080px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { k: 'id', l: 'CIF / ID' },
                                    { k: 'name', l: 'Customer' },
                                    { k: 'segment', l: 'Segment' },
                                    { k: 'lifeStage', l: 'Lifecycle' },
                                    { k: 'city', l: 'City' },
                                    { k: 'kycStatus', l: 'KYC Status' },
                                    { k: 'products', l: 'Products' },
                                    { k: 'balance', l: 'AUM / Balance' },
                                    { k: 'risk', l: 'Risk' },
                                    { k: 'profileScore', l: 'Score' },
                                    { k: 'manager', l: 'RM' },
                                    { k: 'lastActivity', l: 'Last Active' },
                                    { k: '', l: '' },
                                ].map(h => (
                                    <th key={h.l} onClick={() => h.k && handleSort(h.k as any)}
                                        className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap',
                                            h.k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">
                                            {h.l}
                                            {sortKey === h.k && <span className="text-indigo-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((p, i) => {
                                    const km = kycMeta[p.kycStatus];
                                    return (
                                        <tr key={p.id}
                                            onClick={() => { setSelectedCustomer(toCustomer(p)); setView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">

                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{p.id}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-[9px] font-bold text-white">{p.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white">{p.name}</p>
                                                        <p className="text-[10px] text-slate-400">{p.type} · {p.age}y</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full', segBg[p.segment], segColors[p.segment])}>
                                                    {p.segment}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', lifeBg[p.lifeStage])}>
                                                    {p.lifeStage}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1">
                                                    <MapPin size={10} className="text-slate-400" />
                                                    <span className="text-xs text-slate-600 dark:text-slate-400">{p.city}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', km.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', km.cls)}>{p.kycStatus}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    {Array.from({ length: 5 }).map((_, j) => (
                                                        <div key={j} className={cn('w-3 h-3 rounded-sm', j < p.products ? 'bg-indigo-500' : 'bg-slate-100 dark:bg-neutral-800')} />
                                                    ))}
                                                    <span className="text-[10px] text-slate-400 ml-1">{p.products}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-xs font-bold text-slate-800 dark:text-white">
                                                    ₹{p.balance >= 100000 ? `${(p.balance / 100000).toFixed(1)}L` : `${(p.balance / 1000).toFixed(0)}K`}
                                                </p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-xs font-bold', riskColors[p.risk])}>{p.risk}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className={cn('h-full rounded-full', p.profileScore >= 80 ? 'bg-emerald-500' : p.profileScore >= 60 ? 'bg-indigo-500' : p.profileScore >= 40 ? 'bg-amber-500' : 'bg-red-500')}
                                                            style={{ width: `${p.profileScore}%` }} />
                                                    </div>
                                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{p.profileScore}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px]', p.manager === 'Unassigned' ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-500 dark:text-slate-400')}>
                                                    {p.manager}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] text-slate-400 whitespace-nowrap">{p.lastActivity}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={e => { e.stopPropagation(); setSelectedCustomer(toCustomer(p)); setView('detail'); }}
                                                        className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors">
                                                        <Eye size={12} />
                                                    </button>
                                                    <button onClick={e => e.stopPropagation()}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors">
                                                        <MoreHorizontal size={12} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} profiles · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button key={n} onClick={() => setPage(n)}
                                className={cn('w-7 h-7 text-xs rounded-lg transition-colors',
                                    n === page ? 'bg-indigo-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {n}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
