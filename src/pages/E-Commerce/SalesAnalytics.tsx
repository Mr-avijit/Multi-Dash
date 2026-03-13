import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, 
  MoreHorizontal, Calendar, Download, Filter, Package, AlertCircle, MapPin, 
  CreditCard, Activity, ChevronRight, Star, BarChart2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnalyticsBarChart } from '@/components/ui/analytics-bar-chart';
import { SalesCategoryChart } from '@/components/ui/sales-category-chart';
import { TrafficSourceChart } from '@/components/ui/traffic-source-chart';
import { CustomerDemographicsChart } from '@/components/ui/customer-demographics-chart';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';

// Mock Data for Top Products
const topProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '$129.99', sales: 1245, revenue: '$161,837', growth: '+12.5%' },
  { id: 2, name: 'Smart Watch Series 7', category: 'Electronics', price: '$399.00', sales: 856, revenue: '$341,544', growth: '+8.2%' },
  { id: 3, name: 'Running Shoes', category: 'Fashion', price: '$89.95', sales: 2103, revenue: '$189,164', growth: '-2.4%' },
  { id: 4, name: 'Leather Wallet', category: 'Accessories', price: '$45.00', sales: 945, revenue: '$42,525', growth: '+5.1%' },
  { id: 5, name: 'Gaming Mouse', category: 'Electronics', price: '$59.99', sales: 1567, revenue: '$94,004', growth: '+15.3%' },
];

// Mock Data for Recent Transactions
const recentTransactions = [
  { id: '#ORD-7829', customer: 'Alice Johnson', date: '2 mins ago', amount: '$129.99', status: 'Completed', method: 'Credit Card' },
  { id: '#ORD-7828', customer: 'Bob Smith', date: '15 mins ago', amount: '$59.99', status: 'Processing', method: 'PayPal' },
  { id: '#ORD-7827', customer: 'Charlie Brown', date: '1 hour ago', amount: '$399.00', status: 'Completed', method: 'Credit Card' },
  { id: '#ORD-7826', customer: 'Diana Prince', date: '3 hours ago', amount: '$89.95', status: 'Pending', method: 'Apple Pay' },
  { id: '#ORD-7825', customer: 'Evan Wright', date: '5 hours ago', amount: '$45.00', status: 'Cancelled', method: 'Credit Card' },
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

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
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
    </div>
  </motion.div>
);

export function SalesAnalytics() {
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Sales Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Detailed insights into your store's performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <DateRangePicker onApply={(range) => console.log('Sales range applied:', range)} />
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
            <Download size={16} />
            <span>Export</span>
          </Button>
          <Button variant="primary" size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/30">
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
          value={<CountUp to={1245890} prefix="$" />} 
          change="+12.5%" 
          trend="up" 
          icon={DollarSign} 
          color="bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/20" 
        />
        <StatCard 
          title="Total Orders" 
          value={<CountUp to={15432} />} 
          change="+8.2%" 
          trend="up" 
          icon={ShoppingBag} 
          color="bg-gradient-to-br from-violet-500 to-violet-600 shadow-lg shadow-violet-500/20" 
        />
        <StatCard 
          title="Avg. Order Value" 
          value={<CountUp to={85.40} prefix="$" decimals={2} />} 
          change="-2.4%" 
          trend="down" 
          icon={CreditCard} 
          color="bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/20" 
        />
        <StatCard 
          title="Conversion Rate" 
          value={<CountUp to={3.24} suffix="%" decimals={2} />} 
          change="+1.8%" 
          trend="up" 
          icon={Activity} 
          color="bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20" 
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
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue vs Target</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Monthly performance comparison</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-slate-100 dark:hover:bg-neutral-900">
              <MoreHorizontal size={18} className="text-slate-400" />
            </Button>
          </div>
          <AnalyticsBarChart />
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sales by Category</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Distribution across categories</p>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center min-h-[300px]">
            <SalesCategoryChart />
          </div>
        </motion.div>
      </motion.div>

      {/* Secondary Charts Section */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Traffic Sources</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Where your customers come from</p>
          </div>
          <div className="flex items-center justify-center h-[250px]">
            <TrafficSourceChart />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Demographics</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Age distribution analysis</p>
          </div>
          <div className="flex items-center justify-center h-[250px]">
            <CustomerDemographicsChart />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest 5 orders</p>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20">View All</Button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 transition-all duration-200 group cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:bg-white dark:group-hover:bg-black group-hover:shadow-sm transition-all">
                    <ShoppingBag size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{tx.customer}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{tx.amount}</p>
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-medium inline-block mt-1",
                    tx.status === 'Completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" :
                    tx.status === 'Processing' ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400" :
                    tx.status === 'Pending' ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400" :
                    "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400"
                  )}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Top Products Table */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Selling Products</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Best performing items this month</p>
          </div>
          <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800">View Report</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-neutral-900/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
              {topProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-400 group-hover:bg-white dark:group-hover:bg-neutral-700 group-hover:shadow-sm transition-all">
                        <Package size={20} />
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-500 dark:text-slate-400">{product.category}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{product.price}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-500 dark:text-slate-400">{product.sales}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{product.revenue}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "text-sm font-medium px-2 py-1 rounded-full inline-flex items-center gap-1",
                      product.growth.startsWith('+') 
                        ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" 
                        : "text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400"
                    )}>
                      {product.growth.startsWith('+') ? <TrendingUp size={12} /> : <ArrowDownRight size={12} />}
                      {product.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
