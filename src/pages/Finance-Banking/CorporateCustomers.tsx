import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Building2, TrendingUp, TrendingDown, CreditCard, Briefcase,
    Shield, MapPin, Search, Download, ChevronDown,
    ArrowUpRight, ArrowDownRight, Eye, MoreHorizontal,
    CheckCircle2, AlertCircle, Clock, BarChart2,
    Wallet, Activity, RefreshCw, Users, Globe, FileText,
    Landmark, Banknote, PieChart as PieIcon, Star
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import CustomerDetail from './CustomerDetail';

// ─── Types ────────────────────────────────────────────────────────────────────
type BizStatus = 'active' | 'watch' | 'npa' | 'closed';
type Industry = 'Manufacturing' | 'IT / Tech' | 'Real Estate' | 'FMCG / Retail'
    | 'Healthcare' | 'Infrastructure' | 'Agri / Food' | 'Financial Services' | 'Other';
type EntityType = 'Pvt. Ltd.' | 'Ltd. (Listed)' | 'LLP' | 'Partnership' | 'Proprietorship';
type RiskGrade = 'A+' | 'A' | 'BBB' | 'BB' | 'B' | 'C';

interface CorpCustomer {
    id: string; name: string; regNo: string; pan: string;
    industry: Industry; entityType: EntityType; city: string; state: string;
    status: BizStatus; riskGrade: RiskGrade;
    creditLimit: number; utilised: number;
    annualTurnover: number; employees: number;
    loans: number; accounts: number;
    kycStatus: 'Verified' | 'Pending' | 'Expired';
    onboardDate: string; ltv: number; rm: string;
    npa: boolean; npaAmount: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const portfolioTrend = [
    { m: 'Sep', exposure: 2840, utilised: 1920, npa: 82 },
    { m: 'Oct', exposure: 3010, utilised: 2080, npa: 78 },
    { m: 'Nov', exposure: 3140, utilised: 2210, npa: 91 },
    { m: 'Dec', exposure: 3380, utilised: 2410, npa: 88 },
    { m: 'Jan', exposure: 3520, utilised: 2580, npa: 74 },
    { m: 'Feb', exposure: 3780, utilised: 2720, npa: 69 },
];

const sectorMix = [
    { name: 'Manufacturing', value: 28, color: '#6366f1' },
    { name: 'Real Estate', value: 18, color: '#10b981' },
    { name: 'IT / Tech', value: 16, color: '#f59e0b' },
    { name: 'FMCG / Retail', value: 12, color: '#3b82f6' },
    { name: 'Healthcare', value: 9, color: '#8b5cf6' },
    { name: 'Infrastructure', value: 8, color: '#06b6d4' },
    { name: 'Agri / Food', value: 5, color: '#84cc16' },
    { name: 'Financial Services', value: 4, color: '#f97316' },
];

const rmPerformance = [
    { rm: 'Arjun V.', clients: 14, exposure: 840, revenue: 62 },
    { rm: 'Priya S.', clients: 11, exposure: 710, revenue: 55 },
    { rm: 'Kiran M.', clients: 9, exposure: 620, revenue: 48 },
    { rm: 'Deepak R.', clients: 12, exposure: 780, revenue: 59 },
    { rm: 'Sneha T.', clients: 8, exposure: 430, revenue: 34 },
];

const revenueBand = [
    { band: '<₹1Cr', count: 12 }, { band: '₹1–5Cr', count: 24 },
    { band: '₹5–25Cr', count: 31 }, { band: '₹25–100Cr', count: 18 },
    { band: '₹100–500Cr', count: 9 }, { band: '>₹500Cr', count: 4 },
];

const npaTrend = [
    { m: 'Sep', ratio: 2.89 }, { m: 'Oct', ratio: 2.59 },
    { m: 'Nov', ratio: 3.25 }, { m: 'Dec', ratio: 3.11 },
    { m: 'Jan', ratio: 2.64 }, { m: 'Feb', ratio: 2.42 },
];

const radarData = [
    { subject: 'Credit Quality', score: 82 },
    { subject: 'Revenue', score: 74 },
    { subject: 'KYC Compliance', score: 91 },
    { subject: 'Collateral Cover', score: 68 },
    { subject: 'Profitability', score: 77 },
    { subject: 'Digital Adoption', score: 63 },
];

const CORPS: CorpCustomer[] = [
    { id: 'CORP-00041', name: 'ResourcePen Infra Pvt Ltd', regNo: 'U45100MH2010PTC214321', pan: 'AACFN4321B', industry: 'Infrastructure', entityType: 'Pvt. Ltd.', city: 'Mumbai', state: 'MH', status: 'active', riskGrade: 'A', creditLimit: 50000000, utilised: 31000000, annualTurnover: 220000000, employees: 840, loans: 2, accounts: 3, kycStatus: 'Verified', onboardDate: 'Mar 2018', ltv: 8400000, rm: 'Arjun V.', npa: false, npaAmount: 0 },
    { id: 'CORP-00052', name: 'BlueChip Technologies Ltd', regNo: 'L72200KA2006PLC189042', pan: 'AACCB6789C', industry: 'IT / Tech', entityType: 'Ltd. (Listed)', city: 'Bangalore', state: 'KA', status: 'active', riskGrade: 'A+', creditLimit: 80000000, utilised: 42000000, annualTurnover: 560000000, employees: 2400, loans: 1, accounts: 4, kycStatus: 'Verified', onboardDate: 'Jan 2017', ltv: 14200000, rm: 'Priya S.', npa: false, npaAmount: 0 },
    { id: 'CORP-00063', name: 'Sunrise Agro Foods LLP', regNo: 'AAD-0841', pan: 'AACFS1234A', industry: 'Agri / Food', entityType: 'LLP', city: 'Nashik', state: 'MH', status: 'watch', riskGrade: 'BB', creditLimit: 12000000, utilised: 10800000, annualTurnover: 48000000, employees: 210, loans: 3, accounts: 2, kycStatus: 'Verified', onboardDate: 'Oct 2020', ltv: 1840000, rm: 'Deepak R.', npa: false, npaAmount: 0 },
    { id: 'CORP-00074', name: 'Greenfield Realty Pvt Ltd', regNo: 'U70109DL2015PTC284721', pan: 'AACFG5678D', industry: 'Real Estate', entityType: 'Pvt. Ltd.', city: 'Delhi', state: 'DL', status: 'active', riskGrade: 'BBB', creditLimit: 35000000, utilised: 18000000, annualTurnover: 180000000, employees: 420, loans: 2, accounts: 3, kycStatus: 'Verified', onboardDate: 'Jun 2019', ltv: 4200000, rm: 'Kiran M.', npa: false, npaAmount: 0 },
    { id: 'CORP-00085', name: 'MedCure Healthcare Ltd', regNo: 'L85110TG2012PLC098431', pan: 'AACCM2345E', industry: 'Healthcare', entityType: 'Ltd. (Listed)', city: 'Hyderabad', state: 'TG', status: 'active', riskGrade: 'A', creditLimit: 28000000, utilised: 14000000, annualTurnover: 320000000, employees: 1800, loans: 1, accounts: 3, kycStatus: 'Verified', onboardDate: 'Aug 2016', ltv: 6800000, rm: 'Sneha T.', npa: false, npaAmount: 0 },
    { id: 'CORP-00096', name: 'PrimePack Industries', regNo: 'U25200GJ2009PTC178432', pan: 'AACFP9012F', industry: 'Manufacturing', entityType: 'Pvt. Ltd.', city: 'Surat', state: 'GJ', status: 'npa', riskGrade: 'C', creditLimit: 18000000, utilised: 17200000, annualTurnover: 62000000, employees: 380, loans: 3, accounts: 2, kycStatus: 'Expired', onboardDate: 'Feb 2015', ltv: 1200000, rm: 'Deepak R.', npa: true, npaAmount: 5400000 },
    { id: 'CORP-00107', name: 'FreshMart Retail Pvt Ltd', regNo: 'U52100MH2018PTC311243', pan: 'AACFF3456G', industry: 'FMCG / Retail', entityType: 'Pvt. Ltd.', city: 'Pune', state: 'MH', status: 'active', riskGrade: 'BBB', creditLimit: 22000000, utilised: 9800000, annualTurnover: 140000000, employees: 560, loans: 2, accounts: 2, kycStatus: 'Verified', onboardDate: 'Apr 2021', ltv: 3600000, rm: 'Arjun V.', npa: false, npaAmount: 0 },
    { id: 'CORP-00118', name: 'Sigma Capital Services', regNo: 'U67120MH2013PTC241851', pan: 'AACFS7890H', industry: 'Financial Services', entityType: 'Pvt. Ltd.', city: 'Mumbai', state: 'MH', status: 'active', riskGrade: 'A', creditLimit: 65000000, utilised: 38000000, annualTurnover: 480000000, employees: 340, loans: 1, accounts: 4, kycStatus: 'Verified', onboardDate: 'Nov 2015', ltv: 11400000, rm: 'Priya S.', npa: false, npaAmount: 0 },
    { id: 'CORP-00129', name: 'BuildFast Construction', regNo: 'AAE-1247', pan: 'AACFB4567I', industry: 'Infrastructure', entityType: 'Partnership', city: 'Chennai', state: 'TN', status: 'watch', riskGrade: 'B', creditLimit: 8000000, utilised: 7200000, annualTurnover: 34000000, employees: 180, loans: 2, accounts: 2, kycStatus: 'Pending', onboardDate: 'Sep 2022', ltv: 840000, rm: 'Kiran M.', npa: false, npaAmount: 0 },
    { id: 'CORP-00140', name: 'HealthFirst Diagnostics', regNo: 'U85190KA2020PTC391204', pan: 'AACFH8901J', industry: 'Healthcare', entityType: 'Pvt. Ltd.', city: 'Bangalore', state: 'KA', status: 'active', riskGrade: 'A', creditLimit: 14000000, utilised: 6800000, annualTurnover: 84000000, employees: 290, loans: 1, accounts: 2, kycStatus: 'Verified', onboardDate: 'Jan 2023', ltv: 2100000, rm: 'Sneha T.', npa: false, npaAmount: 0 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmtCr = (v: number) =>
    v >= 10_000_000 ? `₹${(v / 10_000_000).toFixed(2)}Cr`
        : v >= 100_000 ? `₹${(v / 100_000).toFixed(2)}L`
            : `₹${v.toLocaleString('en-IN')}`;

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const statusStyle: Record<BizStatus, string> = {
    active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    watch: 'bg-amber-50   text-amber-700   dark:bg-amber-900/20   dark:text-amber-400',
    npa: 'bg-red-50     text-red-700     dark:bg-red-900/20     dark:text-red-400',
    closed: 'bg-slate-100  text-slate-500   dark:bg-neutral-800    dark:text-slate-500',
};

const gradeColor: Record<RiskGrade, string> = {
    'A+': 'text-emerald-600 dark:text-emerald-400',
    'A': 'text-emerald-600 dark:text-emerald-400',
    'BBB': 'text-sky-600     dark:text-sky-400',
    'BB': 'text-amber-600   dark:text-amber-400',
    'B': 'text-orange-600  dark:text-orange-400',
    'C': 'text-red-600     dark:text-red-400',
};

const kycStyle: Record<string, string> = {
    Verified: 'text-emerald-600 dark:text-emerald-400',
    Pending: 'text-amber-600   dark:text-amber-400',
    Expired: 'text-red-600     dark:text-red-400',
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
                    <span className="font-bold text-slate-800 dark:text-white">{
                        typeof p.value === 'number' && p.value > 100
                            ? `₹${p.value.toLocaleString()}Cr`
                            : typeof p.value === 'number' && p.value <= 10
                                ? `${p.value.toFixed(2)}%`
                                : p.value
                    }</span>
                </div>
            ))}
        </div>
    );
};

// Map to CustomerDetail props
function toCustomer(c: CorpCustomer) {
    return {
        id: c.id, name: c.name, type: 'Corporate',
        segment: 'Corporate', city: c.city,
        accounts: c.accounts, balance: c.utilised, loans: c.loans, cards: 0,
        kycStatus: c.kycStatus === 'Verified' ? 'verified' : c.kycStatus === 'Pending' ? 'pending' : 'expired',
        risk: (c.riskGrade === 'A+' || c.riskGrade === 'A') ? 'low'
            : (c.riskGrade === 'BBB' || c.riskGrade === 'BB') ? 'medium' : 'high',
        joinDate: c.onboardDate, ltv: c.ltv, status: c.status === 'active' ? 'active'
            : c.status === 'npa' ? 'inactive' : c.status,
        manager: c.rm,
    };
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CorporateCustomers() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | BizStatus>('All');
    const [industryFil, setIndustryFil] = useState<'All' | Industry>('All');
    const [sortKey, setSortKey] = useState<keyof CorpCustomer>('creditLimit');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [view, setView] = useState<'list' | 'detail'>('list');
    const [selected, setSelected] = useState<CorpCustomer | null>(null);
    const PAGE_SIZE = 8;

    const filtered = useMemo(() => {
        let rows = CORPS.filter(c => {
            const q = search.toLowerCase();
            const ms = statusFil === 'All' || c.status === statusFil;
            const mi = industryFil === 'All' || c.industry === industryFil;
            const mq = !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
            return ms && mi && mq;
        });
        return [...rows].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, industryFil, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

    // KPIs
    const totalClients = CORPS.length;
    const activeClients = CORPS.filter(c => c.status === 'active').length;
    const totalExposure = CORPS.reduce((s, c) => s + c.creditLimit, 0);
    const totalUtilised = CORPS.reduce((s, c) => s + c.utilised, 0);
    const npaClients = CORPS.filter(c => c.npa).length;
    const totalNPA = CORPS.reduce((s, c) => s + c.npaAmount, 0);
    const npaRatio = ((totalNPA / totalUtilised) * 100).toFixed(2);
    const totalRevenue = CORPS.reduce((s, c) => s + c.ltv * 0.08, 0);
    const utilisationPct = Math.round((totalUtilised / totalExposure) * 100);

    const handleSort = (key: keyof CorpCustomer) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };

    // Sub-views — after all hooks
    if (view === 'detail' && selected) {
        return <CustomerDetail customer={toCustomer(selected) as any}
            onBack={() => { setView('list'); setSelected(null); }} />;
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Page Header ─────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Corporate Customers</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Business banking · corporate credit portfolio</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={13} /> Export Report
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Building2 size={13} /> + Onboard Corporate
                    </button>
                </div>
            </div>

            {/* ── KPI Row ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Corporates', value: totalClients.toString(), delta: '+6.8%', up: true, icon: <Building2 size={18} />, color: 'indigo' },
                    { label: 'Active Clients', value: activeClients.toString(), delta: '+4.2%', up: true, icon: <CheckCircle2 size={18} />, color: 'emerald' },
                    { label: 'Total Exposure', value: fmtCr(totalExposure), delta: '+11.4%', up: true, icon: <Landmark size={18} />, color: 'sky' },
                    { label: 'Credit Utilisation', value: `${utilisationPct}%`, delta: '+3pts', up: false, icon: <BarChart2 size={18} />, color: 'amber' },
                    { label: 'NPA Ratio', value: `${npaRatio}%`, delta: '-0.47%', up: true, icon: <AlertCircle size={18} />, color: 'rose' },
                    { label: 'Est. Revenue (YTD)', value: fmtCr(Math.round(totalRevenue)), delta: '+18.3%', up: true, icon: <Activity size={18} />, color: 'purple' },
                ].map((k, i) => {
                    const bg: Record<string, string> = {
                        indigo: 'bg-indigo-50  dark:bg-indigo-900/20  text-indigo-600  dark:text-indigo-400',
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        sky: 'bg-sky-50     dark:bg-sky-900/20     text-sky-600     dark:text-sky-400',
                        amber: 'bg-amber-50   dark:bg-amber-900/20   text-amber-600   dark:text-amber-400',
                        rose: 'bg-rose-50    dark:bg-rose-900/20    text-rose-600    dark:text-rose-400',
                        purple: 'bg-purple-50  dark:bg-purple-900/20  text-purple-600  dark:text-purple-400',
                    };
                    return (
                        <WCard key={k.label} delay={0.05 + i * 0.04} className="p-4">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', bg[k.color])}>
                                {k.icon}
                            </div>
                            <p className="text-xl font-bold text-slate-900 dark:text-white">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
                            <div className={cn('flex items-center gap-0.5 mt-1.5 text-[10px] font-semibold',
                                k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                                {k.delta}<span className="text-slate-400 font-normal ml-0.5">vs last mo.</span>
                            </div>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Utilisation Banner ───────────────────────────────────── */}
            <WCard delay={0.11} className="px-6 py-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-1.5">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Portfolio Credit Utilisation</p>
                            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{utilisationPct}% of {fmtCr(totalExposure)}</p>
                        </div>
                        <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600" />
                        </div>
                    </div>
                    <div className="flex items-center gap-6 text-center sm:text-right flex-wrap">
                        <div><p className="text-xs text-slate-400">Sanctioned</p><p className="text-sm font-bold text-slate-800 dark:text-white">{fmtCr(totalExposure)}</p></div>
                        <div><p className="text-xs text-slate-400">Utilised</p><p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{fmtCr(totalUtilised)}</p></div>
                        <div><p className="text-xs text-slate-400">Available</p><p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{fmtCr(totalExposure - totalUtilised)}</p></div>
                        <div><p className="text-xs text-slate-400">NPA (Gross)</p><p className="text-sm font-bold text-red-600 dark:text-red-400">{fmtCr(totalNPA)}</p></div>
                    </div>
                </div>
            </WCard>

            {/* ── Charts Row 1 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Portfolio Trend */}
                <WCard delay={0.14} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Credit Portfolio Trend</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Sanctioned exposure, utilised & NPA (₹ Cr, 6 months)</p>
                        </div>
                        <button className="flex items-center gap-1.5 text-xs text-slate-500 border border-slate-200 dark:border-neutral-700 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            <RefreshCw size={11} /> Refresh
                        </button>
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={portfolioTrend} margin={{ top: 5, right: 5, left: -5, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gUse" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="l" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} yAxisId="l" type="monotone" dataKey="exposure" name="Sanctioned" stroke="#6366f1" strokeWidth={2.5} fill="url(#gExp)" dot={false} />
                                <Area isAnimationActive={false} yAxisId="l" type="monotone" dataKey="utilised" name="Utilised" stroke="#10b981" strokeWidth={2} fill="url(#gUse)" dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
                                <Line isAnimationActive={false} yAxisId="r" type="monotone" dataKey="npa" name="NPA (₹Cr)" stroke="#f87171" strokeWidth={2} dot={{ r: 3, fill: '#f87171' }} strokeDasharray="5 2" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Sector Mix */}
                <WCard delay={0.16}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Sector Exposure Mix</h3>
                        <p className="text-xs text-slate-400 mt-0.5">% of total sanctioned credit</p>
                    </div>
                    <div className="px-3 pb-1 h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={sectorMix} cx="50%" cy="50%" innerRadius={46} outerRadius={72}
                                    dataKey="value" stroke="none" paddingAngle={2}>
                                    {sectorMix.map((s, i) => <Cell key={i} fill={s.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-4 space-y-1">
                        {sectorMix.slice(0, 5).map(s => (
                            <div key={s.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                                    <span className="text-slate-500 dark:text-slate-400 truncate">{s.name}</span>
                                </div>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{s.value}%</span>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* RM Performance */}
                <WCard delay={0.2} className="lg:col-span-1">
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">RM Portfolio Performance</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Clients, exposure & revenue by RM</p>
                    </div>
                    <div className="px-3 pb-5 h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={rmPerformance} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="rm" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={58} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="exposure" name="Exposure (₹Cr)" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={10} opacity={0.85} />
                                <Bar isAnimationActive={false} dataKey="revenue" name="Revenue (₹L)" fill="#10b981" radius={[0, 4, 4, 0]} barSize={10} opacity={0.85} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Revenue Band Distribution */}
                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Annual Turnover Bands</h3>
                        <p className="text-xs text-slate-400 mt-0.5">No. of corporates by revenue size</p>
                    </div>
                    <div className="px-3 pb-5 h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueBand} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="band" tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="count" name="Clients" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={26} opacity={0.85} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* NPA Trend + Portfolio Health Radar */}
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Portfolio Health</h3>
                        <p className="text-xs text-slate-400 mt-0.5">NPA ratio trend & quality radar</p>
                    </div>
                    <div className="px-3 pb-1 h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={npaTrend} margin={{ top: 4, right: 5, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[2, 3.5]} />
                                <Tooltip formatter={(v: any) => [`${v}%`, 'NPA Ratio']} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                                <Line isAnimationActive={false} type="monotone" dataKey="ratio" name="NPA Ratio" stroke="#f87171" strokeWidth={2.5} dot={{ r: 3, fill: '#f87171' }} activeDot={{ r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-3 pb-3 h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={radarData} margin={{ top: 0, right: 14, left: 14, bottom: 0 }}>
                                <PolarGrid stroke="rgba(0,0,0,0.08)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* ── Status Breakdown ─────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {([
                    { label: 'Active', count: CORPS.filter(c => c.status === 'active').length, icon: <CheckCircle2 size={16} />, color: 'emerald' },
                    { label: 'Watch List', count: CORPS.filter(c => c.status === 'watch').length, icon: <AlertCircle size={16} />, color: 'amber' },
                    { label: 'NPA', count: CORPS.filter(c => c.status === 'npa').length, icon: <AlertCircle size={16} />, color: 'rose' },
                    { label: 'Closed', count: CORPS.filter(c => c.status === 'closed').length, icon: <Clock size={16} />, color: 'slate' },
                ] as const).map((s, i) => {
                    const bg: Record<string, string> = {
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        amber: 'bg-amber-50   dark:bg-amber-900/20   text-amber-600   dark:text-amber-400',
                        rose: 'bg-rose-50    dark:bg-rose-900/20    text-rose-600    dark:text-rose-400',
                        slate: 'bg-slate-100  dark:bg-neutral-800    text-slate-500   dark:text-slate-400',
                    };
                    const pct = Math.round((s.count / totalClients) * 100);
                    return (
                        <WCard key={s.label} delay={0.28 + i * 0.03} className="p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', bg[s.color])}>
                                    {s.icon}
                                </div>
                                <span className="text-xs font-bold text-slate-400">{pct}%</span>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.count}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{s.label} clients</p>
                            <div className="mt-2 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                <div className={cn('h-full rounded-full', {
                                    emerald: 'bg-emerald-500', amber: 'bg-amber-500',
                                    rose: 'bg-rose-500', slate: 'bg-slate-300',
                                }[s.color])} />
                            </div>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Corporate Table ──────────────────────────────────────── */}
            <WCard delay={0.32}>
                {/* Toolbar */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Corporate Client Registry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} entities · showing {paged.length}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Entity, ID, city…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-44" />
                        </div>
                        <div className="relative">
                            <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Status</option>
                                {(['active', 'watch', 'npa', 'closed'] as BizStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select value={industryFil} onChange={e => { setIndustryFil(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Industries</option>
                                {(['Manufacturing', 'IT / Tech', 'Real Estate', 'FMCG / Retail', 'Healthcare', 'Infrastructure', 'Agri / Food', 'Financial Services'] as Industry[]).map(i => <option key={i} value={i}>{i}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                            <Download size={12} /> Export
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { k: 'id', l: 'Entity ID' },
                                    { k: 'name', l: 'Company' },
                                    { k: 'industry', l: 'Industry' },
                                    { k: 'entityType', l: 'Entity Type' },
                                    { k: 'riskGrade', l: 'Grade' },
                                    { k: 'status', l: 'Status' },
                                    { k: 'creditLimit', l: 'Credit Limit' },
                                    { k: 'utilised', l: 'Utilised' },
                                    { k: 'annualTurnover', l: 'Turnover' },
                                    { k: 'kycStatus', l: 'KYC' },
                                    { k: 'rm', l: 'RM' },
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
                                {paged.map((c, i) => {
                                    const utilPct = Math.round((c.utilised / c.creditLimit) * 100);
                                    return (
                                        <tr key={c.id}
                                            onClick={() => { setSelected(c); setView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{c.id}</span>
                                            </td>
                                            <td className="py-3.5 px-4 max-w-[180px]">
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{c.name}</p>
                                                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                                                        <MapPin size={9} />{c.city}, {c.state}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">{c.industry}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-500">{c.entityType}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-xs font-bold', gradeColor[c.riskGrade])}>{c.riskGrade}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', statusStyle[c.status])}>
                                                    {c.status === 'npa' ? 'NPA' : c.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-xs font-bold text-slate-800 dark:text-white">{fmtCr(c.creditLimit)}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtCr(c.utilised)}</p>
                                                    <div className="flex items-center gap-1.5 mt-1">
                                                        <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                            <div className={cn('h-full rounded-full', utilPct > 85 ? 'bg-red-500' : utilPct > 65 ? 'bg-amber-500' : 'bg-emerald-500')}
                                                                style={{ width: `${utilPct}%` }} />
                                                        </div>
                                                        <span className="text-[9px] text-slate-400">{utilPct}%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtCr(c.annualTurnover)}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-semibold', kycStyle[c.kycStatus])}>
                                                    {c.kycStatus === 'Verified' ? '✓ ' : c.kycStatus === 'Pending' ? '⏳ ' : '⚠ '}
                                                    {c.kycStatus}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-[10px] font-medium text-slate-600 dark:text-slate-400">{c.rm}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={e => { e.stopPropagation(); setSelected(c); setView('detail'); }}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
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
                    <p className="text-xs text-slate-400">{filtered.length} total · page {page} of {totalPgs}</p>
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
