import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, Loader, Truck, CheckCircle, XCircle, RotateCcw, 
  DollarSign, FileText, Search, Filter, MoreHorizontal, 
  Eye, Edit2, Download, ChevronDown, Calendar as CalendarIcon, X, AlertCircle, ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, 
  BarChart, Bar, Legend
} from 'recharts';
import { DayPicker, DateRange } from 'react-day-picker';
import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, subMonths } from 'date-fns';
import 'react-day-picker/dist/style.css';
import { CardSpotlight } from "@/components/ui/card-spotlight";

// Mock Data
const ORDERS_DATA = [
  { id: '#ORD-7829', customer: 'Alice Johnson', date: 'Oct 24, 2023', amount: '$120.00', status: 'Pending', items: 3 },
  { id: '#ORD-7830', customer: 'Bob Smith', date: 'Oct 24, 2023', amount: '$350.50', status: 'Processing', items: 1 },
  { id: '#ORD-7831', customer: 'Charlie Brown', date: 'Oct 23, 2023', amount: '$85.00', status: 'Shipped', items: 2 },
  { id: '#ORD-7832', customer: 'Diana Prince', date: 'Oct 23, 2023', amount: '$210.00', status: 'Delivered', items: 4 },
  { id: '#ORD-7833', customer: 'Evan Wright', date: 'Oct 22, 2023', amount: '$45.00', status: 'Cancelled', items: 1 },
  { id: '#ORD-7834', customer: 'Frank Miller', date: 'Oct 21, 2023', amount: '$150.00', status: 'Returned', items: 2 },
  { id: '#ORD-7835', customer: 'Grace Lee', date: 'Oct 20, 2023', amount: '$95.00', status: 'Refund Requests', items: 1 },
  { id: '#ORD-7836', customer: 'Henry Ford', date: 'Oct 19, 2023', amount: '$500.00', status: 'Invoices', items: 5 },
  // Add more mock data as needed to populate tabs
  { id: '#ORD-7837', customer: 'Ivy Thomas', date: 'Oct 24, 2023', amount: '$110.00', status: 'Pending', items: 2 },
  { id: '#ORD-7838', customer: 'Jack Wilson', date: 'Oct 23, 2023', amount: '$220.00', status: 'Processing', items: 3 },
];

const TABS = [
  { id: 'Pending', label: 'Pending', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { id: 'Processing', label: 'Processing', icon: Loader, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { id: 'Shipped', label: 'Shipped', icon: Truck, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  { id: 'Delivered', label: 'Delivered', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
  { id: 'Cancelled', label: 'Cancelled', icon: XCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
  { id: 'Returned', label: 'Returned', icon: RotateCcw, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  { id: 'Refund Requests', label: 'Refunds', icon: DollarSign, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-900/20' },
  { id: 'Invoices', label: 'Invoices', icon: FileText, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-900/20' },
];

const CHART_DATA = [
  { name: 'Mon', orders: 400, revenue: 2400, returns: 20 },
  { name: 'Tue', orders: 300, revenue: 1398, returns: 15 },
  { name: 'Wed', orders: 500, revenue: 9800, returns: 40 },
  { name: 'Thu', orders: 280, revenue: 3908, returns: 10 },
  { name: 'Fri', orders: 590, revenue: 4800, returns: 25 },
  { name: 'Sat', orders: 320, revenue: 3800, returns: 30 },
  { name: 'Sun', orders: 450, revenue: 4300, returns: 18 },
];

export function OrderManage({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 7),
    to: new Date(),
  });
  const calendarRef = useRef<HTMLDivElement>(null);

  // Reset page when tab or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [calendarRef]);

  const handleDateShortcut = (type: 'today' | 'yesterday' | 'week' | 'month' | 'year') => {
    const today = new Date();
    let from, to;

    switch (type) {
      case 'today':
        from = today;
        to = today;
        break;
      case 'yesterday':
        from = subDays(today, 1);
        to = subDays(today, 1);
        break;
      case 'week':
        from = startOfWeek(today);
        to = endOfWeek(today);
        break;
      case 'month':
        from = startOfMonth(today);
        to = endOfMonth(today);
        break;
      case 'year':
        from = startOfYear(today);
        to = endOfYear(today);
        break;
    }
    setDateRange({ from, to });
    setIsCalendarOpen(false);
  };

  const filteredOrders = ORDERS_DATA.filter(order => {
    const matchesTab = activeTab === 'Invoices' ? true : order.status === activeTab; 
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'Invoices') {
        return (order.status === 'Completed' || order.status === 'Delivered') && matchesSearch;
    }

    return matchesTab && matchesSearch;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

  // Calculate dynamic stats based on activeTab
  const activeTabOrders = ORDERS_DATA.filter(order => activeTab === 'Invoices' ? (order.status === 'Completed' || order.status === 'Delivered') : order.status === activeTab);
  const activeTabCount = activeTabOrders.length;
  
  // Mock calculation for total value
  const totalValue = activeTabOrders.reduce((acc, order) => {
    return acc + parseFloat(order.amount.replace('$', '').replace(',', ''));
  }, 0);

  // Mock data generator for charts based on tab
  const getChartData = (tab: string) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      name: day,
      value: Math.floor(Math.random() * 50) + 10, // Random data for demo
      revenue: Math.floor(Math.random() * 5000) + 1000,
    }));
  };

  const chartData = getChartData(activeTab);

  // Get action pending label and count
  const getActionPending = (tab: string) => {
    switch(tab) {
      case 'Pending': return { label: 'Awaiting Approval', count: 12 };
      case 'Processing': return { label: 'Late Processing', count: 5 };
      case 'Shipped': return { label: 'Delayed', count: 3 };
      case 'Delivered': return { label: 'Disputed', count: 2 };
      case 'Cancelled': return { label: 'Refund Pending', count: 8 };
      case 'Returned': return { label: 'Inspection Pending', count: 4 };
      case 'Refund Requests': return { label: 'Action Required', count: 15 };
      case 'Invoices': return { label: 'Overdue', count: 7 };
      default: return { label: 'Pending Actions', count: 0 };
    }
  };

  const actionPending = getActionPending(activeTab);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Order Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            Manage and track orders across all stages
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
           <div className="relative" ref={calendarRef}>
             <button 
               onClick={() => setIsCalendarOpen(!isCalendarOpen)}
               className={cn(
                 "px-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm flex items-center gap-2 font-medium text-sm whitespace-nowrap",
                 isCalendarOpen && "ring-2 ring-blue-500/20 border-blue-500/50"
               )}
             >
               <CalendarIcon size={18} />
               <span>
                 {dateRange?.from ? (
                   dateRange.to ? (
                     <>
                       {format(dateRange.from, "MMM dd")} - {format(dateRange.to, "MMM dd, yyyy")}
                     </>
                   ) : (
                     format(dateRange.from, "MMM dd, yyyy")
                   )
                 ) : (
                   <span>Pick a date</span>
                 )}
               </span>
             </button>

             <AnimatePresence>
               {isCalendarOpen && (
                 <motion.div
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, y: 10, scale: 0.95 }}
                   className="absolute right-0 top-full mt-2 z-50 bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-xl p-4 min-w-[320px] flex flex-col md:flex-row gap-4"
                 >
                   <div className="flex flex-col gap-2 min-w-[120px]">
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Presets</span>
                     <button onClick={() => handleDateShortcut('today')} className="text-left px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">Today</button>
                     <button onClick={() => handleDateShortcut('yesterday')} className="text-left px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">Yesterday</button>
                     <button onClick={() => handleDateShortcut('week')} className="text-left px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">This Week</button>
                     <button onClick={() => handleDateShortcut('month')} className="text-left px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">This Month</button>
                     <button onClick={() => handleDateShortcut('year')} className="text-left px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">This Year</button>
                   </div>
                   <div className="border-l border-slate-100 dark:border-neutral-800 pl-4 md:pl-0 md:border-l-0">
                     <DayPicker
                       mode="range"
                       defaultMonth={dateRange?.from}
                       selected={dateRange}
                       onSelect={setDateRange}
                       numberOfMonths={1}
                       styles={{
                         caption: { color: 'inherit' },
                         head_cell: { color: 'inherit', opacity: 0.5 },
                         day: { color: 'inherit' },
                         nav_button_previous: { color: 'inherit' },
                         nav_button_next: { color: 'inherit' },
                       }}
                       modifiersClassNames={{
                         selected: 'bg-blue-600 text-white hover:bg-blue-600 hover:text-white focus:bg-blue-600 focus:text-white rounded-full',
                         today: 'text-blue-600 font-bold',
                         range_middle: 'bg-blue-50 dark:bg-blue-900/20 !text-blue-600 dark:!text-blue-400 !rounded-none',
                         range_start: 'bg-blue-600 text-white rounded-l-full rounded-r-none',
                         range_end: 'bg-blue-600 text-white rounded-r-full rounded-l-none',
                       }}
                       className="!m-0"
                     />
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
           </div>
           <button className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <Download size={18} />
              Export Report
           </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-8">
        <div className="bg-slate-100 dark:bg-neutral-900/50 p-1.5 rounded-2xl inline-flex flex-wrap gap-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 flex items-center gap-2 z-10",
                  isActive 
                    ? "text-slate-900 dark:text-white shadow-sm" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 bg-white dark:bg-neutral-800 rounded-xl shadow-sm -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={cn("transition-colors", isActive ? tab.color : "text-slate-400")}>
                  <tab.icon size={16} />
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Widgets / Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2 bg-white dark:bg-neutral-900/80 backdrop-blur-xl border-slate-100 dark:border-neutral-800 shadow-sm rounded-[1.5rem]">
            <CardHeader>
                <CardTitle>{activeTab} Trends</CardTitle>
                <CardDescription>Weekly volume of {activeTab.toLowerCase()} orders</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-neutral-800" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                                borderRadius: '12px', 
                                border: 'none', 
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                            }}
                        />
                        <Area type="monotone" dataKey="value" name="Orders" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <CardSpotlight className="p-6 rounded-[1.5rem] border-none shadow-lg h-full flex flex-col justify-center">
                <div className="relative z-20">
                    <p className="text-white/90 text-lg font-medium mb-2">Total Value</p>
                    <div className="text-3xl font-black text-white mb-1">${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-blue-200 text-sm font-medium">in {activeTab.toLowerCase()} orders</div>
                </div>
            </CardSpotlight>
            
            <div className="grid grid-cols-2 gap-4">
               <Card className="bg-white dark:bg-neutral-900/80 border-slate-100 dark:border-neutral-800 shadow-sm rounded-[1.5rem] flex flex-col justify-center p-4">
                    <div className="text-3xl font-black mb-1 text-slate-900 dark:text-white">{activeTabCount}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Total Count</div>
               </Card>
               <Card className="bg-white dark:bg-neutral-900/80 border-slate-100 dark:border-neutral-800 shadow-sm rounded-[1.5rem] flex flex-col justify-center p-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                        <AlertCircle size={40} />
                    </div>
                    <div className="text-3xl font-black mb-1 text-amber-500">{actionPending.count}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{actionPending.label}</div>
               </Card>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden min-h-[400px]">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder={`Search ${activeTab.toLowerCase()}...`}
                  className="w-full pl-11 pr-4 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex items-center gap-2">
                <button className="px-3 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 text-sm font-medium hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-2">
                    <Filter size={16} />
                    Filter
                </button>
                 <button className="px-3 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 text-sm font-medium hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-2">
                    <ChevronDown size={16} />
                    Sort
                </button>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="bg-slate-50/50 dark:bg-neutral-900/50 border-b border-slate-100 dark:border-neutral-800">
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                    <AnimatePresence mode="popLayout">
                        {currentOrders.length > 0 ? (
                            currentOrders.map((order, index) => (
                                <motion.tr 
                                    key={order.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="font-bold text-blue-600 dark:text-blue-400">{order.id}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="font-bold text-slate-900 dark:text-white text-sm">{order.customer}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-medium">
                                        {order.date}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="font-bold text-slate-900 dark:text-white">{order.amount}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{order.items} items</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <Badge variant="outline" className={cn(
                                            "border-none px-3 py-1",
                                            order.status === 'Pending' && "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
                                            order.status === 'Processing' && "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
                                            order.status === 'Shipped' && "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400",
                                            order.status === 'Delivered' && "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400",
                                            order.status === 'Cancelled' && "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
                                            order.status === 'Returned' && "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
                                            order.status === 'Refund Requests' && "bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400",
                                            order.status === 'Invoices' && "bg-slate-50 text-slate-600 dark:bg-slate-900/20 dark:text-slate-400",
                                        )}>
                                            {order.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-blue-600 transition-colors" title="View">
                                                <Eye size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-amber-600 transition-colors" title="Edit">
                                                <Edit2 size={16} />
                                            </button>
                                            {activeTab === 'Invoices' && (
                                                <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-green-600 transition-colors" title="Download Invoice">
                                                    <Download size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))
                        ) : (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-neutral-800 flex items-center justify-center mb-2">
                                            <Search size={24} className="text-slate-300 dark:text-slate-600" />
                                        </div>
                                        <p className="font-medium">No orders found</p>
                                        <p className="text-xs">Try adjusting your search or filter</p>
                                    </div>
                                </td>
                            </motion.tr>
                        )}
                    </AnimatePresence>
                </tbody>
            </table>
        </div>

        {/* Pagination */}
        {filteredOrders.length > 0 && (
          <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Showing <span className="font-medium text-slate-900 dark:text-white">{startIndex + 1}</span> to <span className="font-medium text-slate-900 dark:text-white">{Math.min(startIndex + itemsPerPage, filteredOrders.length)}</span> of <span className="font-medium text-slate-900 dark:text-white">{filteredOrders.length}</span> results
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "w-8 h-8 rounded-lg text-sm font-medium transition-colors",
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800"
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
