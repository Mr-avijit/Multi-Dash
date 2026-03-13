import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight,
  MoreHorizontal, Calendar, Download, Filter, Package, AlertCircle, MapPin,
  CreditCard, Activity, ChevronRight, Star
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { cn } from '@/lib/utils';
import LineChart6 from '@/components/ui/demo-chart';
import { SalesCategoryChart } from '@/components/ui/sales-category-chart';
import { CustomerDemographicsChart } from '@/components/ui/customer-demographics-chart';
import { TrafficSourceChart } from '@/components/ui/traffic-source-chart';
import CountUp from '@/components/ui/count-up';

// Mock Data
const salesData = [
  { name: 'Jan', sales: 4000, revenue: 2400, profit: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398, profit: 2210 },
  { name: 'Mar', sales: 2000, revenue: 9800, profit: 2290 },
  { name: 'Apr', sales: 2780, revenue: 3908, profit: 2000 },
  { name: 'May', sales: 1890, revenue: 4800, profit: 2181 },
  { name: 'Jun', sales: 2390, revenue: 3800, profit: 2500 },
  { name: 'Jul', sales: 3490, revenue: 4300, profit: 2100 },
];

const trafficData = [
  { name: 'Direct', value: 400 },
  { name: 'Social', value: 300 },
  { name: 'Organic', value: 300 },
  { name: 'Referral', value: 200 },
];

const categoryData = [
  { name: 'Electronics', value: 45 },
  { name: 'Fashion', value: 32 },
  { name: 'Home', value: 15 },
  { name: 'Beauty', value: 8 },
];

const customerDemographics = [
  { subject: '18-24', A: 120, fullMark: 150 },
  { subject: '25-34', A: 98, fullMark: 150 },
  { subject: '35-44', A: 86, fullMark: 150 },
  { subject: '45-54', A: 99, fullMark: 150 },
  { subject: '55+', A: 85, fullMark: 150 },
  { subject: 'Unknown', A: 65, fullMark: 150 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
const CATEGORY_COLORS = ['#6366f1', '#ec4899', '#14b8a6', '#f97316'];

const recentOrders = [
  { id: '#ORD-001', product: 'Nike Air Jordan', customer: 'Michael Jordan', date: '2 mins ago', amount: '$240.00', status: 'Completed', image: 'https://picsum.photos/seed/nike/50/50' },
  { id: '#ORD-002', product: 'Adidas Yeezy', customer: 'Kanye West', date: '1 hour ago', amount: '$350.00', status: 'Pending', image: 'https://picsum.photos/seed/adidas/50/50' },
  { id: '#ORD-003', product: 'Puma Suede', customer: 'Rihanna Fenty', date: '3 hours ago', amount: '$120.00', status: 'Processing', image: 'https://picsum.photos/seed/puma/50/50' },
  { id: '#ORD-004', product: 'Reebok Classic', customer: 'Kendrick Lamar', date: '5 hours ago', amount: '$95.00', status: 'Completed', image: 'https://picsum.photos/seed/reebok/50/50' },
  { id: '#ORD-005', product: 'New Balance 550', customer: 'Jack Harlow', date: '1 day ago', amount: '$110.00', status: 'Cancelled', image: 'https://picsum.photos/seed/nb/50/50' },
];

const topProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '$120.00', sold: 1234, stock: 45, rating: 4.8, image: 'https://picsum.photos/seed/tech1/50/50' },
  { id: 2, name: 'Smart Watch Series 7', category: 'Electronics', price: '$199.00', sold: 856, stock: 12, rating: 4.9, image: 'https://picsum.photos/seed/tech2/50/50' },
  { id: 3, name: 'Running Shoes', category: 'Fashion', price: '$89.00', sold: 645, stock: 89, rating: 4.5, image: 'https://picsum.photos/seed/shoe1/50/50' },
  { id: 4, name: 'Leather Wallet', category: 'Accessories', price: '$45.00', sold: 432, stock: 120, rating: 4.7, image: 'https://picsum.photos/seed/wallet/50/50' },
];

const stockAlerts = [
  { id: 1, name: 'Gaming Mouse Pro', stock: 2, status: 'Critical' },
  { id: 2, name: 'Mechanical Keyboard', stock: 5, status: 'Low' },
  { id: 3, name: 'USB-C Fast Cable', stock: 8, status: 'Low' },
  { id: 4, name: 'HDMI Cable 2m', stock: 4, status: 'Critical' },
  { id: 5, name: 'Webcam 1080p', stock: 7, status: 'Low' },
  { id: 6, name: 'Laptop Stand', stock: 9, status: 'Low' },
  { id: 7, name: 'Wireless Charger', stock: 3, status: 'Critical' },
];

// `isolate` creates a new stacking context so overflow-hidden + border-radius clipping
// works correctly even when Framer Motion applies a CSS transform (whileHover).
const StatCard = ({ title, value, change, icon: Icon, trend, color }: any) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white dark:bg-black p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden isolate group"
  >
    {/* Background decorative icon — clipped by overflow-hidden, hidden on mobile */}
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none hidden sm:block", color)}>
      <div className="absolute top-0 right-0 p-3 opacity-[0.07] group-hover:opacity-15 transition-opacity">
        <Icon size={56} />
      </div>
    </div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={cn("p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-900 flex-shrink-0", color ? `text-${color.split('-')[1]}-500` : "text-slate-600")}>
        <Icon size={20} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg flex-shrink-0 whitespace-nowrap ml-2",
        trend === 'up' ? "text-green-600 bg-green-50 dark:bg-green-900/20" : "text-red-600 bg-red-50 dark:bg-red-900/20"
      )}>
        {trend === 'up' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium mb-1 relative z-10">{title}</h3>
    <h2 className="text-xl font-bold text-slate-900 dark:text-white relative z-10">{value}</h2>
  </motion.div>
);


const CongratulationsCard = () => {
  // Load the dotlottie web component from CDN once (no npm package needed)
  useEffect(() => {
    if (!customElements.get('dotlottie-wc')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-wc@0.3.0/dist/dotlottie-wc.js';
      document.head.appendChild(script);
    }
  }, []);

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-neutral-950 p-4 sm:p-8 rounded-[2rem] border border-slate-100 dark:border-neutral-900 shadow-xl shadow-slate-200/20 dark:shadow-none relative overflow-hidden isolate flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
    >
      {/* Text content */}
      <div className="flex-1 text-center sm:text-left relative z-10 min-w-0 w-full order-2 sm:order-1 overflow-hidden">
        <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-3 leading-tight break-words">
          Congratulations John! 🎉
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base font-medium leading-relaxed max-w-md">
          You have done <span className="text-blue-600 dark:text-blue-400 font-bold">72% 😎</span> more sales today. Check your new raising badge in your profile.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-2xl font-bold shadow-lg shadow-blue-500/20 transition-all text-sm"
        >
          View Profile
        </motion.button>
      </div>

      {/* Lottie avatar — always visible, responsive size */}
      <div className="relative flex-shrink-0 order-1 sm:order-2 w-32 h-32 sm:w-48 sm:h-48 md:w-60 md:h-60">
        {/* dotlottie web component — loaded via CDN, no package needed */}
        {/* @ts-ignore */}
        <dotlottie-wc
          src="https://lottie.host/a1025b5d-cf87-4563-8bd3-ae66eebad9ff/b0L5T9lqPW.lottie"
          autoplay
          loop
          style={{ width: '100%', height: '100%' }}
        />
        {/* Decorative plant on md+ only */}
        <div className="absolute -left-6 -bottom-2 w-14 h-14 opacity-30 hidden md:block pointer-events-none">
          {/* @ts-ignore */}
          <dotlottie-wc
            src="https://lottie.host/152ffc9e-7a15-43be-a5bb-ba79688c704f/99ogaLGDbL.lottie"
            autoplay
            loop
            style={{ width: '100%', height: '100%' }}
          />
        </div>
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

export function Overview() {
  const [stockPage, setStockPage] = React.useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(stockAlerts.length / itemsPerPage);

  const currentStockAlerts = stockAlerts.slice(
    (stockPage - 1) * itemsPerPage,
    stockPage * itemsPerPage
  );

  return (
    <motion.div
      className="space-y-5 pb-10 pt-6 lg:pt-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Congratulations Card */}
      <motion.div variants={itemVariants}>
        <CongratulationsCard />
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Revenue"
            value={<CountUp to={45231.89} prefix="$" decimals={2} />}
            change="+20.1%"
            icon={DollarSign}
            trend="up"
            color="text-blue-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Orders"
            value={<CountUp to={2350} prefix="+" />}
            change="+180.1%"
            icon={ShoppingBag}
            trend="up"
            color="text-purple-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Customers"
            value={<CountUp to={12234} prefix="+" />}
            change="+19%"
            icon={Users}
            trend="up"
            color="text-orange-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Sales"
            value={<CountUp to={573} prefix="+" />}
            change="-4.5%"
            icon={TrendingUp}
            trend="down"
            color="text-green-500"
          />
        </motion.div>
      </motion.div>

      {/* Main Charts Section */}
      <motion.div
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {/* Revenue Analytics */}
        <motion.div variants={itemVariants} className="xl:col-span-2 bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Analytics</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Revenue vs Profit over time</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-lg text-slate-500 dark:text-slate-400 transition-colors">
                <Calendar size={18} />
              </button>
              <button className="p-2 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-lg text-slate-500 dark:text-slate-400 transition-colors">
                <Download size={18} />
              </button>
            </div>
          </div>
          <div className="w-full">
            <LineChart6 />
          </div>
        </motion.div>

        {/* Sales by Category & Demographics */}
        <div className="space-y-6">
          {/* Sales by Category */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm h-[380px]">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Sales by Category</h3>
            <div className="h-full w-full flex items-center justify-center pb-6">
              <SalesCategoryChart />
            </div>
          </motion.div>

          {/* Stock Alerts */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col justify-between h-[320px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertCircle size={18} className="text-red-500" />
                  Low Stock Alerts
                </h3>
              </div>
              <div className="space-y-3">
                {currentStockAlerts.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-neutral-800 flex items-center justify-center text-red-500">
                        <Package size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{item.name}</p>
                        <p className="text-xs text-red-600 dark:text-red-400">{item.stock} items left</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-red-600 bg-white dark:bg-neutral-800 px-2 py-1 rounded-md shadow-sm">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
              <button
                onClick={() => setStockPage(p => Math.max(1, p - 1))}
                disabled={stockPage === 1}
                className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed text-slate-500 dark:text-slate-400"
              >
                <ChevronRight size={16} className="rotate-180" />
              </button>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Page {stockPage} of {totalPages}
              </span>
              <button
                onClick={() => setStockPage(p => Math.min(totalPages, p + 1))}
                disabled={stockPage === totalPages}
                className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed text-slate-500 dark:text-slate-400"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Secondary Charts Row */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {/* Top Products */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Selling Products</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Best performing items this month</p>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-neutral-900/50">
                <tr>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Product</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Category</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Price</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Sold</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Rating</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                {topProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                        <span className="font-medium text-slate-900 dark:text-white">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{product.category}</td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{product.price}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{product.sold}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star size={14} fill="currentColor" />
                        <span className="text-slate-700 dark:text-slate-300">{product.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-24 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", product.stock < 20 ? "bg-red-500" : "bg-green-500")}
                          style={{ width: `${Math.min(product.stock, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 mt-1 block">{product.stock} left</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Customer Demographics (Radar) */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Customer Demographics</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Age distribution of customers</p>
          <div className="w-full flex items-center justify-center">
            <CustomerDemographicsChart />
          </div>
        </motion.div>
      </motion.div>

      {/* Recent Orders & Traffic */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {/* Recent Orders Table */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Orders</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest transactions from your store</p>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-neutral-900/50">
                <tr>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Order ID</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Product</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Customer</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Amount</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <img src={order.image} alt="" className="w-8 h-8 rounded-md bg-slate-100 object-cover" />
                        <span className="text-slate-600 dark:text-slate-300">{order.product}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{order.customer}</td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium border",
                        order.status === 'Completed' && "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900",
                        order.status === 'Pending' && "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900",
                        order.status === 'Processing' && "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900",
                        order.status === 'Cancelled' && "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900",
                      )}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Traffic Source Chart */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Traffic Source</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Where your customers come from</p>
          <div className="h-[250px] w-full relative flex items-center justify-center">
            <TrafficSourceChart />
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {trafficData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-xs text-slate-500 dark:text-slate-400">{entry.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
