import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, Smartphone, Monitor, TrendingUp, Users, Clock, 
  ArrowUpRight, ArrowDownRight, Filter, Download, Share2, 
  MapPin, Activity, Zap, MousePointer
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { TrafficOverviewChart } from '@/components/ui/traffic-overview-chart';
import { TrafficDeviceChart } from '@/components/ui/traffic-device-chart';
import { TrafficGeoChart } from '@/components/ui/traffic-geo-chart';
import { TrafficSourceChart } from '@/components/ui/traffic-source-chart';
import CountUp from '@/components/ui/count-up';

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

const StatCard = ({ title, value, change, trend, icon: Icon, color, index }: any) => (
  <motion.div 
    variants={itemVariants}
    className="relative overflow-hidden bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-xl transition-all duration-300 group"
  >
    <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 rounded-bl-full transition-transform duration-500 group-hover:scale-110", color)} />
    
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={cn("p-3 rounded-xl bg-gradient-to-br shadow-inner text-white", color)}>
        <Icon size={22} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-md border",
        trend === 'up' 
          ? "text-emerald-600 bg-emerald-50/80 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" 
          : "text-rose-600 bg-rose-50/80 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
      )}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <div className="relative z-10">
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1 tracking-wide uppercase text-[10px]">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
    </div>
  </motion.div>
);

export function TrafficInsights() {
  return (
    <motion.div 
      className="space-y-8 p-1"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight mb-2">
            Traffic Insights
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">
            Deep dive into your audience behavior, acquisition channels, and geographic distribution.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl">
            <Share2 size={18} />
            <span>Share</span>
          </Button>
          <Button variant="primary" className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 rounded-xl px-6">
            <Download size={18} />
            <span>Export Report</span>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        <StatCard 
          title="Active Users Now" 
          value={<CountUp to={1248} />} 
          change="+12.5%" 
          trend="up" 
          icon={Activity} 
          color="from-indigo-500 to-purple-600" 
          index={0}
        />
        <StatCard 
          title="Avg. Session Duration" 
          value={<><CountUp to={4} suffix="m" /> <CountUp to={32} suffix="s" /></>} 
          change="+8.2%" 
          trend="up" 
          icon={Clock} 
          color="from-blue-500 to-cyan-600" 
          index={1}
        />
        <StatCard 
          title="Bounce Rate" 
          value={<CountUp to={42.3} suffix="%" decimals={1} />} 
          change="-2.4%" 
          trend="down" 
          icon={Zap} 
          color="from-amber-500 to-orange-600" 
          index={2}
        />
        <StatCard 
          title="Pages / Session" 
          value={<CountUp to={3.8} decimals={1} />} 
          change="+5.1%" 
          trend="up" 
          icon={MousePointer} 
          color="from-emerald-500 to-teal-600" 
          index={3}
        />
      </motion.div>

      {/* Main Chart Section */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        variants={containerVariants}
      >
        <motion.div 
          variants={itemVariants} 
          className="lg:col-span-2 bg-white dark:bg-black p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Traffic Overview</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Visitors vs Page Views over the last 14 days</p>
            </div>
            <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl">
              <button className="px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 text-slate-900 dark:text-white rounded-lg shadow-sm">Daily</button>
              <button className="px-4 py-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">Weekly</button>
            </div>
          </div>
          <TrafficOverviewChart />
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="bg-white dark:bg-black p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col"
        >
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Device Breakdown</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">User devices distribution</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <TrafficDeviceChart />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl">
              <Smartphone className="mx-auto mb-2 text-blue-500" size={20} />
              <p className="text-xs font-semibold text-slate-900 dark:text-white">52%</p>
              <p className="text-[10px] text-slate-500 uppercase">Mobile</p>
            </div>
            <div className="text-center p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl">
              <Monitor className="mx-auto mb-2 text-purple-500" size={20} />
              <p className="text-xs font-semibold text-slate-900 dark:text-white">35%</p>
              <p className="text-[10px] text-slate-500 uppercase">Desktop</p>
            </div>
            <div className="text-center p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl">
              <Globe className="mx-auto mb-2 text-emerald-500" size={20} />
              <p className="text-xs font-semibold text-slate-900 dark:text-white">13%</p>
              <p className="text-[10px] text-slate-500 uppercase">Tablet</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Secondary Charts Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={containerVariants}
      >
        <motion.div 
          variants={itemVariants} 
          className="bg-white dark:bg-black p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Top Locations</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Traffic by country</p>
            </div>
            <MapPin className="text-slate-400" />
          </div>
          <TrafficGeoChart />
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="bg-white dark:bg-black p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Acquisition Channels</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">How users find you</p>
            </div>
            <Filter className="text-slate-400" />
          </div>
          <div className="flex items-center justify-center h-[350px]">
            <TrafficSourceChart />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
