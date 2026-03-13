import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    DollarSign, Activity, Wallet, PieChart as PieChartIcon,
    MoreHorizontal, Download, Calendar, RefreshCw, Send,
    ArrowRightLeft, CreditCard, ChevronRight, Star, Clock, CircleUserRound, CircleUser
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';

// Mock Data
const portfolioData = [
    { name: 'Jan', value: 45000 },
    { name: 'Feb', value: 46200 },
    { name: 'Mar', value: 45800 },
    { name: 'Apr', value: 47500 },
    { name: 'May', value: 46900 },
    { name: 'Jun', value: 48200 },
    { name: 'Jul', value: 49500 },
    { name: 'Aug', value: 52000 },
    { name: 'Sep', value: 51200 },
    { name: 'Oct', value: 54000 },
    { name: 'Nov', value: 58000 },
    { name: 'Dec', value: 62500 },
];

const volumeData = [
    { name: 'Mon', volume: 1200 },
    { name: 'Tue', volume: 1500 },
    { name: 'Wed', volume: 1100 },
    { name: 'Thu', volume: 1800 },
    { name: 'Fri', volume: 2200 },
    { name: 'Sat', volume: 1600 },
    { name: 'Sun', volume: 1300 },
];

const allocationData = [
    { name: 'Bitcoin', value: 45 },
    { name: 'Ethereum', value: 25 },
    { name: 'Solana', value: 15 },
    { name: 'Others', value: 15 },
];

const COLORS = ['#f59e0b', '#6366f1', '#14b8a6', '#8b5cf6'];

const topAssets = [
    { id: 'btc', name: 'Bitcoin', symbol: 'BTC', price: '$62,450.00', change: '+2.4%', isUp: true, balance: '1.24 BTC', value: '$77,438.00', image: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=029' },
    { id: 'eth', name: 'Ethereum', symbol: 'ETH', price: '$3,450.20', change: '+1.8%', isUp: true, balance: '8.5 ETH', value: '$29,326.70', image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=029' },
    { id: 'sol', name: 'Solana', symbol: 'SOL', price: '$145.60', change: '-0.5%', isUp: false, balance: '150 SOL', value: '$21,840.00', image: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=029' },
    { id: 'bnb', name: 'BNB', symbol: 'BNB', price: '$580.40', change: '+0.2%', isUp: true, balance: '25 BNB', value: '$14,510.00', image: 'https://cryptologos.cc/logos/bnb-bnb-logo.png?v=029' },
];

const recentTransactions = [
    { id: 'TX-001', type: 'Buy', amount: '+0.05 BTC', date: '2 mins ago', status: 'Completed', value: '$3,122.50' },
    { id: 'TX-002', type: 'Sell', amount: '-2.5 ETH', date: '1 hour ago', status: 'Completed', value: '$8,625.50' },
    { id: 'TX-003', type: 'Exchange', amount: '100 SOL', date: '3 hours ago', status: 'Pending', value: '$14,560.00' },
    { id: 'TX-004', type: 'Deposit', amount: '+$5,000.00', date: '1 day ago', status: 'Completed', value: '$5,000.00' },
    { id: 'TX-005', type: 'Withdraw', amount: '-$1,200.00', date: '2 days ago', status: 'Failed', value: '$1,200.00' },
];

const StatCard = ({ title, value, change, icon: Icon, trend, color, prefix = "" }: any) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white dark:bg-black p-4 sm:p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group flex flex-col justify-between min-w-0"
    >
        <div className={cn("absolute -right-4 -bottom-4 p-4 opacity-[0.03] dark:opacity-[0.05] group-hover:opacity-10 dark:group-hover:opacity-[0.15] transition-opacity pointer-events-none", color)}>
            <Icon size={120} />
        </div>
        <div className="flex justify-between items-start mb-3 sm:mb-4 relative z-10 gap-2 w-full min-w-0">
            <div className={cn("p-2 sm:p-3 rounded-xl bg-slate-50 dark:bg-neutral-900 shrink-0", color ? `text-${color.split('-')[1]}-500` : "text-slate-600")}>
                <Icon size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div className={cn(
                "flex items-center gap-1 text-[11px] sm:text-sm font-medium px-2 py-1 rounded-lg shrink-0 whitespace-nowrap",
                trend === 'up' ? "text-green-600 bg-green-50 dark:bg-green-900/20" : "text-red-600 bg-red-50 dark:bg-red-900/20"
            )}>
                {trend === 'up' ? <ArrowUpRight size={14} className="sm:w-4 sm:h-4 shrink-0" /> : <ArrowDownRight size={14} className="sm:w-4 sm:h-4 shrink-0" />}
                {change}
            </div>
        </div>
        <div className="relative z-10 w-full overflow-hidden min-w-0">
            <h3 className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium mb-1 truncate w-full block">{title}</h3>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate w-full block flex items-center pr-2 min-w-0">
                {prefix && <span className="text-slate-400 mr-1 shrink-0">{prefix}</span>}
                <span className="truncate min-w-0 whitespace-nowrap">{value}</span>
            </h2>
        </div>
    </motion.div>
);

const AVATAR_LOTTIES = {
    male: {
        type: 'lottie',
        up: "https://lottie.host/a1025b5d-cf87-4563-8bd3-ae66eebad9ff/b0L5T9lqPW.lottie", // 3D Male Happy
        down: "https://lottie.host/152ffc9e-7a15-43be-a5bb-ba79688c704f/99ogaLGDbL.lottie"  // 3D Male Sad/Alternative
    },
    female: {
        type: 'image',
        up: "https://raw.githubusercontent.com/ahampriyanshu/glowing-dollop/main/public/girl-3d.png", // Beautiful 3D Transparent Female Avatar
        down: "https://raw.githubusercontent.com/ahampriyanshu/glowing-dollop/main/public/girl-3d.png"
    }
};

const BalanceCard = ({ trend = 'up' }: { trend?: 'up' | 'down' }) => {
    const [gender, setGender] = React.useState<'male' | 'female'>('male');

    React.useEffect(() => {
        if (!customElements.get('dotlottie-wc')) {
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-wc@0.3.0/dist/dotlottie-wc.js';
            document.head.appendChild(script);
        }
    }, []);

    const lottieSrc = AVATAR_LOTTIES[gender][trend];

    return (
        <motion.div
            variants={itemVariants}
            className="relative overflow-hidden px-5 py-6 sm:p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(79,70,229,0.4)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] flex flex-col sm:flex-row items-center gap-4 sm:gap-6 xl:gap-8 text-white min-h-[220px] min-w-0 w-full isolate"
        >
            {/* Background Image Container */}
            <div
                className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1639762681485-074b7f4ec651?q=80&w=2070&auto=format&fit=crop")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            />

            {/* Premium Solid Background & Gradient Overlay */}
            <div className="absolute inset-0 z-[-1] bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 dark:from-blue-950 dark:via-indigo-950 dark:to-neutral-950 border border-white/10 dark:border-white/5 rounded-[2rem]" />

            {/* Subtle glassmorphism layer */}
            <div className="absolute inset-0 z-0 backdrop-blur-[2px] bg-white/5 dark:bg-black/10 rounded-[2rem]" />

            {/* Decorative ambient blurred lights */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-300 opacity-25 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none z-0"></div>
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-indigo-400 opacity-25 rounded-full blur-3xl -ml-10 -mb-20 pointer-events-none z-0"></div>

            {/* Left Column: Text + Buttons */}
            <div className="flex-1 text-center sm:text-left relative z-10 w-full overflow-hidden flex flex-col items-center sm:items-start max-w-full min-w-0 order-2 sm:order-1">
                <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap w-full mb-3">
                    <p className="text-blue-100/90 text-xs sm:text-sm font-bold tracking-widest uppercase drop-shadow-sm truncate">Total Balance</p>
                    <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20 shadow-inner">
                        <button
                            onClick={() => setGender('male')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all duration-300 ${gender === 'male' ? 'bg-white text-blue-800 shadow-md scale-105' : 'text-slate-200 hover:text-white hover:bg-white/10'}`}
                        >
                            <CircleUserRound size={14} className={gender === 'male' ? 'text-blue-600' : 'text-slate-300'} />
                            Male
                        </button>
                        <button
                            onClick={() => setGender('female')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all duration-300 ${gender === 'female' ? 'bg-white text-pink-700 shadow-md scale-105' : 'text-slate-200 hover:text-white hover:bg-white/10'}`}
                        >
                            <CircleUser size={14} className={gender === 'female' ? 'text-pink-500' : 'text-slate-300'} />
                            Female
                        </button>
                    </div>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4 tracking-tight drop-shadow-sm flex items-center justify-center sm:justify-start w-full whitespace-nowrap overflow-hidden text-ellipsis max-w-full min-w-0">
                    <span className="text-blue-300 mr-1 select-none shrink-0">$</span>
                    <span className="truncate max-w-full min-w-0"><CountUp to={143114.70} decimals={2} /></span>
                </h2>
                <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-4 flex-wrap w-full shrink-0 mb-5">
                    <div className="flex items-center gap-1 sm:gap-1.5 bg-white/10 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full backdrop-blur-md max-w-full shrink-0 min-w-0">
                        <TrendingUp size={14} className="sm:w-4 sm:h-4 text-green-300 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-green-100 truncate min-w-0 whitespace-nowrap">+4.2%</span>
                        <span className="text-[10px] sm:text-xs text-blue-200 ml-1 hidden sm:inline whitespace-nowrap">Today</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/10 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full backdrop-blur-md max-w-full shrink-0 min-w-0">
                        <span className="text-xs sm:text-sm font-semibold truncate min-w-0 whitespace-nowrap">+$5,840.50</span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row shrink-0 gap-2 sm:gap-3 w-full sm:w-auto min-w-0">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:flex-1 sm:w-auto flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-slate-50 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold shadow-lg transition-all text-sm sm:text-base whitespace-nowrap min-w-0 overflow-hidden"
                    >
                        <ArrowDownRight size={18} className="shrink-0" />
                        <span className="truncate">Deposit</span>
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:flex-1 sm:w-auto flex items-center justify-center gap-2 bg-blue-500/30 hover:bg-blue-500/50 text-white border border-blue-400/30 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold backdrop-blur-sm transition-all text-sm sm:text-base whitespace-nowrap min-w-0 overflow-hidden"
                    >
                        <Send size={18} className="shrink-0" />
                        <span className="truncate">Send</span>
                    </motion.button>
                </div>
            </div>

            {/* Right Column: Prominent Lottie/Image Avatar */}
            <div className="relative flex-shrink-0 order-1 sm:order-2 w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 xl:w-56 xl:h-56 z-10 pointer-events-none drop-shadow-2xl flex items-center justify-center">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={AVATAR_LOTTIES[gender][trend]}
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        transition={{ duration: 0.4, type: 'spring', bounce: 0.4 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        {AVATAR_LOTTIES[gender].type === 'lottie' ? (
                            /* @ts-ignore */
                            <dotlottie-wc
                                src={AVATAR_LOTTIES[gender][trend]}
                                autoplay
                                loop
                                style={{ width: '100%', height: '100%' }}
                            />
                        ) : (
                            <motion.img
                                src={AVATAR_LOTTIES[gender][trend]}
                                alt="Female Avatar"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="w-[85%] h-[85%] object-contain drop-shadow-2xl opacity-90"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring" as const,
            stiffness: 100,
            damping: 15
        }
    }
};

// Custom Tooltip for Charts
const CustomTooltip = ({ active, payload, label, isCurrency = true }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 p-3 rounded-lg shadow-lg">
                <p className="text-slate-500 dark:text-slate-400 text-xs mb-1 font-medium">{label}</p>
                <p className="text-slate-900 dark:text-white font-bold text-sm">
                    {isCurrency ? "$" : ""}{payload[0].value.toLocaleString()}
                </p>
            </div>
        );
    }
    return null;
};

export function Overview() {
    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Balance Hero Card */}
            <motion.div variants={itemVariants}>
                <BalanceCard />
            </motion.div>

            {/* Widget Stats Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                variants={containerVariants}
            >
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Portfolio Value"
                        value={<CountUp to={143114.70} decimals={2} />}
                        prefix="$"
                        change="+4.2%"
                        icon={Wallet}
                        trend="up"
                        color="text-blue-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="24h Volume"
                        value={<CountUp to={32450.00} decimals={2} />}
                        prefix="$"
                        change="+12.5%"
                        icon={Activity}
                        trend="up"
                        color="text-purple-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Total Profit"
                        value={<CountUp to={11234} />}
                        prefix="+"
                        change="+2.4%"
                        icon={TrendingUp}
                        trend="up"
                        color="text-green-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Active Trades"
                        value={<CountUp to={15} />}
                        change="-2.1%"
                        icon={ArrowRightLeft}
                        trend="down"
                        color="text-orange-500"
                    />
                </motion.div>
            </motion.div>

            {/* Widgets section with multiple charts */}
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                variants={containerVariants}
            >
                {/* Main Chart: Portfolio Performance */}
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col h-[400px]">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Portfolio Performance</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Your balance over time</p>
                        </div>
                        <div className="flex gap-2 bg-slate-50 dark:bg-neutral-900 p-1 rounded-lg">
                            {['1W', '1M', '3M', '1Y', 'ALL'].map((tf, i) => (
                                <button
                                    key={tf}
                                    className={cn(
                                        "px-3 py-1.5 text-xs font-semibold rounded-md transition-colors",
                                        i === 3
                                            ? "bg-white dark:bg-neutral-800 text-blue-600 dark:text-blue-400 shadow-sm"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-neutral-800/50"
                                    )}
                                >
                                    {tf}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 w-full relative">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <AreaChart data={portfolioData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} className="dark:stroke-neutral-800" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <div className="space-y-6">
                    {/* Asset Allocation Pie Chart */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm h-[188px] flex flex-col">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Asset Allocation</h3>
                        <div className="flex-1 flex items-center">
                            <div className="w-1/2 h-full relative">
                                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                                    <PieChart>
                                        <Pie
                                            data={allocationData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={25}
                                            outerRadius={45}
                                            paddingAngle={5}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {allocationData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip isCurrency={false} />} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="w-1/2 flex flex-col justify-center gap-2">
                                {allocationData.map((entry, index) => (
                                    <div key={entry.name} className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                            <span className="text-slate-500 dark:text-slate-400 truncate max-w-[60px]">{entry.name}</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 dark:text-slate-200">{entry.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Trading Volume Bar Chart */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm h-[188px] flex flex-col">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Trading Volume</h3>
                            <span className="text-xs font-semibold text-green-500">+8.5%</span>
                        </div>
                        <div className="flex-1 w-full relative">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                                <BarChart data={volumeData} barSize={12} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} className="dark:stroke-neutral-800" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={5} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} tickFormatter={(value) => `${value / 1000}k`} />
                                    <Tooltip content={<CustomTooltip isCurrency={false} />} cursor={{ fill: 'transparent' }} />
                                    <Bar dataKey="volume" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Top Assets & Recent Transactions */}
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                variants={containerVariants}
            >
                {/* Top Assets */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center shrink-0">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Assets</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Holdings in your wallet</p>
                        </div>
                        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">View All</button>
                    </div>
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 dark:bg-neutral-900/50">
                                <tr>
                                    <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Asset</th>
                                    <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Balance</th>
                                    <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Price</th>
                                    <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                {topAssets.map((asset) => (
                                    <tr key={asset.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={asset.image} alt={asset.name} className="w-8 h-8 rounded-full object-contain bg-white shrink-0" />
                                                <div>
                                                    <span className="font-bold text-slate-900 dark:text-white block">{asset.name}</span>
                                                    <span className="text-xs text-slate-500">{asset.symbol}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-slate-900 dark:text-white block">{asset.value}</span>
                                            <span className="text-xs text-slate-500">{asset.balance}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-slate-900 dark:text-white block">{asset.price}</span>
                                            <span className={cn(
                                                "text-xs font-semibold flex items-center",
                                                asset.isUp ? "text-green-500" : "text-red-500"
                                            )}>
                                                {asset.isUp ? "+" : ""}{asset.change}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 px-3 py-1.5 rounded-lg transition-colors">
                                                Trade
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center shrink-0">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Latest activity in your account</p>
                        </div>
                        <button className="p-2 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-lg text-slate-500 dark:text-slate-400 transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                    </div>
                    <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto max-h-[352px]">
                        {recentTransactions.map((tx) => (
                            <div key={tx.id} className="flex justify-between items-center group">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                                        tx.type === 'Buy' && "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
                                        tx.type === 'Sell' && "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
                                        tx.type === 'Exchange' && "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
                                        tx.type === 'Deposit' && "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
                                        tx.type === 'Withdraw' && "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
                                    )}>
                                        {tx.type === 'Buy' && <ArrowDownRight size={18} />}
                                        {tx.type === 'Sell' && <ArrowUpRight size={18} />}
                                        {tx.type === 'Exchange' && <RefreshCw size={18} />}
                                        {tx.type === 'Deposit' && <ArrowDownRight size={18} />}
                                        {tx.type === 'Withdraw' && <Wallet size={18} />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{tx.type}</p>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <Clock size={12} className="text-slate-400" />
                                            <span className="text-xs text-slate-500 dark:text-slate-400">{tx.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={cn(
                                        "text-sm font-bold",
                                        (tx.type === 'Buy' || tx.type === 'Deposit') ? "text-green-600 dark:text-green-400" :
                                            (tx.type === 'Sell' || tx.type === 'Withdraw') ? "text-slate-900 dark:text-white" : "text-blue-600 dark:text-blue-400"
                                    )}>{tx.amount}</p>
                                    <span className={cn(
                                        "text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block",
                                        tx.status === 'Completed' && "bg-green-50 text-green-600 border border-green-200 dark:bg-green-900/20 dark:border-green-900",
                                        tx.status === 'Pending' && "bg-yellow-50 text-yellow-600 border border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-900",
                                        tx.status === 'Failed' && "bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/20 dark:border-red-900",
                                    )}>
                                        {tx.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
