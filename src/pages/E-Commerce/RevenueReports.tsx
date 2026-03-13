import React from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, TrendingUp, TrendingDown, CreditCard, Wallet, 
  ArrowUpRight, ArrowDownRight, Calendar, Download, Filter, 
  MoreHorizontal, PieChart, BarChart3, Activity, FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { RevenueAreaChart } from '@/components/ui/revenue-area-chart';
import { RevenueByRegionChart } from '@/components/ui/revenue-by-region-chart';
import { RevenueSourceChart } from '@/components/ui/revenue-source-chart';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';

// Mock Data for Revenue Transactions
const revenueTransactions = [
  { id: 'INV-001', date: 'Oct 24, 2023', description: 'Enterprise Subscription', amount: '$2,499.00', status: 'Paid', method: 'Wire Transfer' },
  { id: 'INV-002', date: 'Oct 23, 2023', description: 'Consulting Services', amount: '$1,200.00', status: 'Pending', method: 'PayPal' },
  { id: 'INV-003', date: 'Oct 22, 2023', description: 'Product License (Pro)', amount: '$899.00', status: 'Paid', method: 'Credit Card' },
  { id: 'INV-004', date: 'Oct 21, 2023', description: 'Custom Development', amount: '$4,500.00', status: 'Overdue', method: 'Wire Transfer' },
  { id: 'INV-005', date: 'Oct 20, 2023', description: 'Maintenance Plan', amount: '$299.00', status: 'Paid', method: 'Stripe' },
];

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

const StatCard = ({ title, value, change, trend, icon: Icon, color, subtext }: any) => (
  <motion.div 
    variants={itemVariants}
    className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-300 group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl transition-transform duration-300 group-hover:scale-110", color)}>
        <Icon size={22} className="text-white" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full backdrop-blur-sm",
        trend === 'up' 
          ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" 
          : "text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400"
      )}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
      {subtext && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{subtext}</p>}
    </div>
  </motion.div>
);

export function RevenueReports() {
  return (
    <motion.div 
      className="space-y-6 p-1"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Revenue Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Financial performance and growth analysis.</p>
        </div>
        <div className="flex items-center gap-3">
          <DateRangePicker mode="year-only" onApply={(range) => console.log('Revenue year range applied:', range)} />
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
            <Download size={16} />
            <span>Download PDF</span>
          </Button>
          <Button variant="primary" size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 transition-all hover:shadow-emerald-500/30">
            <Filter size={16} />
            <span>Filter</span>
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        <StatCard 
          title="Total Revenue" 
          value={<CountUp to={2845200} prefix="$" />} 
          change="+18.2%" 
          trend="up" 
          icon={DollarSign} 
          color="bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20"
          subtext="+$432k vs last year"
        />
        <StatCard 
          title="Net Profit" 
          value={<CountUp to={845120} prefix="$" />} 
          change="+12.4%" 
          trend="up" 
          icon={Wallet} 
          color="bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/20"
          subtext="29.7% profit margin"
        />
        <StatCard 
          title="Expenses" 
          value={<CountUp to={1998080} prefix="$" />} 
          change="+5.1%" 
          trend="down" 
          icon={CreditCard} 
          color="bg-gradient-to-br from-rose-500 to-rose-600 shadow-lg shadow-rose-500/20"
          subtext="Within budget"
        />
        <StatCard 
          title="Avg. Revenue / User" 
          value={<CountUp to={124.50} prefix="$" decimals={2} />} 
          change="+3.8%" 
          trend="up" 
          icon={Activity} 
          color="bg-gradient-to-br from-violet-500 to-violet-600 shadow-lg shadow-violet-500/20"
          subtext="Based on active users"
        />
      </motion.div>

      {/* Main Chart Section */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Trend</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Revenue vs Profit over time</p>
            </div>
            <div className="flex gap-2">
               <Button variant="ghost" size="sm" className="text-xs h-7">Weekly</Button>
               <Button variant="ghost" size="sm" className="text-xs h-7 bg-slate-100 dark:bg-neutral-800">Monthly</Button>
               <Button variant="ghost" size="sm" className="text-xs h-7">Yearly</Button>
            </div>
          </div>
          <RevenueAreaChart />
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue by Source</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Breakdown by channel</p>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center min-h-[300px]">
             <RevenueSourceChart />
          </div>
        </motion.div>
      </motion.div>

      {/* Secondary Section */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="lg:col-span-1 bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300">
           <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue by Region</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Top performing territories</p>
          </div>
          <RevenueByRegionChart />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest revenue entries</p>
            </div>
            <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-neutral-900/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Invoice ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                {revenueTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{tx.id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-500 dark:text-slate-400">{tx.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{tx.description}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{tx.amount}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn(
                        "text-xs px-2.5 py-1 rounded-full font-medium border",
                        tx.status === 'Paid' ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/30" :
                        tx.status === 'Pending' ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900/30" :
                        "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/30"
                      )}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <CreditCard size={14} />
                        {tx.method}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
