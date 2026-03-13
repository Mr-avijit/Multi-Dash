import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Filter, Eye, Edit2, Trash2,
  ShoppingCart, Clock, CheckCircle, XCircle, RotateCcw, FileText, MoreHorizontal, ArrowRight, Calendar as CalendarIcon, X,
  TrendingUp, DollarSign, Activity, Package
} from 'lucide-react';
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from 'recharts';
import { cn } from '@/lib/utils';
import { DayPicker, DateRange } from 'react-day-picker';
import { format, subDays } from 'date-fns';
import 'react-day-picker/dist/style.css';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/area-chart";
import { Badge } from "@/components/ui/badge";
import { DonutChart, type DonutChartSegment } from "@/components/ui/donut-chart";

const INITIAL_ORDERS = [
  {
    id: '#ORD-7829',
    customer: { name: 'Alice Johnson', email: 'alice@example.com', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
    date: 'Oct 24, 2023',
    amount: '$120.00',
    status: 'Completed',
    payment: 'Paid',
    items: 3
  },
  {
    id: '#ORD-7830',
    customer: { name: 'Bob Smith', email: 'bob@example.com', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    date: 'Oct 24, 2023',
    amount: '$350.50',
    status: 'Processing',
    payment: 'Paid',
    items: 1
  },
  {
    id: '#ORD-7831',
    customer: { name: 'Charlie Brown', email: 'charlie@example.com', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d' },
    date: 'Oct 23, 2023',
    amount: '$85.00',
    status: 'Pending',
    payment: 'Unpaid',
    items: 2
  },
  {
    id: '#ORD-7832',
    customer: { name: 'Diana Prince', email: 'diana@example.com', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e' },
    date: 'Oct 23, 2023',
    amount: '$210.00',
    status: 'Cancelled',
    payment: 'Refunded',
    items: 4
  },
  {
    id: '#ORD-7833',
    customer: { name: 'Evan Wright', email: 'evan@example.com', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' },
    date: 'Oct 22, 2023',
    amount: '$45.00',
    status: 'Completed',
    payment: 'Paid',
    items: 1
  },
];

const SPARKLINE_DATA_1 = [
  { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
];
const SPARKLINE_DATA_2 = [
  { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }, { value: 30 }, { value: 28 }, { value: 35 }
];
const SPARKLINE_DATA_3 = [
  { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }, { value: 30 }
];
const SPARKLINE_DATA_4 = [
  { value: 5 }, { value: 8 }, { value: 6 }, { value: 10 }, { value: 8 }, { value: 12 }, { value: 10 }
];

// Mock data for charts
const ORDER_TREND_DATA = [
  { name: 'Mon', orders: 45, returns: 2 },
  { name: 'Tue', orders: 52, returns: 3 },
  { name: 'Wed', orders: 38, returns: 1 },
  { name: 'Thu', orders: 65, returns: 5 },
  { name: 'Fri', orders: 48, returns: 2 },
  { name: 'Sat', orders: 59, returns: 4 },
  { name: 'Sun', orders: 42, returns: 1 },
];

const ORDER_STATUS_DATA: DonutChartSegment[] = [
  { label: 'Completed', value: 65, color: '#22c55e' },
  { label: 'Processing', value: 15, color: '#3b82f6' },
  { label: 'Pending', value: 10, color: '#f59e0b' },
  { label: 'Cancelled', value: 5, color: '#ef4444' },
  { label: 'Returned', value: 5, color: '#8b5cf6' },
];

const REVENUE_DATA = [
  { name: 'Week 1', revenue: 4500, refunds: 200 },
  { name: 'Week 2', revenue: 5200, refunds: 350 },
  { name: 'Week 3', revenue: 4800, refunds: 150 },
  { name: 'Week 4', revenue: 6100, refunds: 400 },
];

const chartConfig = {
  orders: {
    label: "Orders",
    color: "#3b82f6",
  },
  returns: {
    label: "Returns",
    color: "#ef4444",
  },
} satisfies ChartConfig;

export function OrderOverview({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 7),
    to: new Date(),
  });
  const calendarRef = useRef<HTMLDivElement>(null);

  const [hoveredStatus, setHoveredStatus] = useState<DonutChartSegment | null>(null);
  const totalOrders = ORDER_STATUS_DATA.reduce((sum, item) => sum + item.value, 0);
  const displayStatusValue = hoveredStatus ? hoveredStatus.value : totalOrders;
  const displayStatusLabel = hoveredStatus ? hoveredStatus.label : "Total Orders";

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Order Overview</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><ShoppingCart size={14} /> Orders</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Overview</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full xl:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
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
                    className="absolute left-0 md:left-auto md:right-0 top-full mt-2 z-50 bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-xl p-4 min-w-[300px]"
                  >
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm flex-shrink-0">
              <Filter size={18} />
            </button>
            <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 whitespace-nowrap flex-shrink-0">
              <FileText size={18} />
              Export Orders
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                  <ShoppingCart size={20} />
                </div>
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total Orders</span>
              </div>
              <span className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-2 py-1 rounded-lg text-xs font-bold">+12%</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">1,248</div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SPARKLINE_DATA_1}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg">
                  <Clock size={20} />
                </div>
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Pending</span>
              </div>
              <span className="bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 px-2 py-1 rounded-lg text-xs font-bold">45</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">45</div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SPARKLINE_DATA_2}>
                  <defs>
                    <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#f59e0b" fillOpacity={1} fill="url(#colorPending)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Completed</span>
              </div>
              <span className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-2 py-1 rounded-lg text-xs font-bold">98%</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">1,180</div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SPARKLINE_DATA_3}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#22c55e" fillOpacity={1} fill="url(#colorCompleted)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
                  <RotateCcw size={20} />
                </div>
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Returns</span>
              </div>
              <span className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 rounded-lg text-xs font-bold">23</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">23</div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SPARKLINE_DATA_4}>
                  <defs>
                    <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#ef4444" fillOpacity={1} fill="url(#colorReturns)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Order Trend Chart */}
        <div className="lg:col-span-2">
          <Card className="h-full bg-white dark:bg-neutral-900/80 backdrop-blur-xl border-slate-100 dark:border-neutral-800 shadow-sm rounded-[1.5rem]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                Order Volume
                <Badge variant="outline" className="text-green-500 bg-green-500/10 border-none ml-2">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>+12.5%</span>
                </Badge>
              </CardTitle>
              <CardDescription className="text-sm text-slate-500 dark:text-slate-400">
                Daily order trends vs returns for the last 7 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <AreaChart accessibilityLayer data={ORDER_TREND_DATA}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-neutral-800" />
                  <defs>
                    <HatchedBackgroundPattern config={chartConfig} />
                  </defs>
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                  <Area
                    dataKey="returns"
                    type="natural"
                    fill={"url(#bar-background-pattern-returns)"}
                    fillOpacity={0.4}
                    stroke="var(--color-returns)"
                    stackId="a"
                    strokeWidth={2}
                  />
                  <Area
                    dataKey="orders"
                    type="natural"
                    fill={"url(#bar-background-pattern-orders)"}
                    fillOpacity={0.4}
                    stroke="var(--color-orders)"
                    stackId="a"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Order Status Chart */}
        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Order Status</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Distribution by status</p>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
            <DonutChart
              data={ORDER_STATUS_DATA}
              size={220}
              strokeWidth={20}
              highlightOnHover={true}
              onSegmentHover={setHoveredStatus}
              centerContent={
                <AnimatePresence mode="wait">
                  <motion.div
                    key={displayStatusLabel}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2, ease: "circOut" }}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium truncate max-w-[150px]">
                      {displayStatusLabel}
                    </p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">
                      {displayStatusValue}
                    </p>
                  </motion.div>
                </AnimatePresence>
              }
            />
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {ORDER_STATUS_DATA.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center gap-1.5 transition-opacity duration-200 cursor-pointer",
                  hoveredStatus && hoveredStatus.label !== item.label ? "opacity-40" : "opacity-100"
                )}
                onMouseEnter={() => setHoveredStatus(item)}
                onMouseLeave={() => setHoveredStatus(null)}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue vs Refunds */}
        <div className="lg:col-span-3 bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue vs Refunds</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Financial performance overview</p>
            </div>
            <div className="p-2 bg-slate-50 dark:bg-neutral-800 rounded-lg">
              <DollarSign size={20} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-neutral-800" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="revenue" name="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="refunds" name="Refunds" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Payment</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
              {orders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-blue-600 dark:text-blue-400">{order.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img src={order.customer.avatar} alt={order.customer.name} className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-neutral-700" />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm">{order.customer.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{order.customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-medium">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900 dark:text-white">{order.amount}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{order.items} items</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold",
                      order.status === 'Completed' ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400" :
                        order.status === 'Processing' ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" :
                          order.status === 'Pending' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                            "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "flex items-center gap-1.5 text-xs font-bold",
                      order.payment === 'Paid' ? "text-green-600 dark:text-green-400" :
                        order.payment === 'Unpaid' ? "text-amber-600 dark:text-amber-400" :
                          "text-slate-500 dark:text-slate-400"
                    )}>
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        order.payment === 'Paid' ? "bg-green-600 dark:bg-green-400" :
                          order.payment === 'Unpaid' ? "bg-amber-600 dark:bg-amber-400" :
                            "bg-slate-500 dark:bg-slate-400"
                      )} />
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-blue-600 transition-colors" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-amber-600 transition-colors" title="Edit Order">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-100 dark:border-neutral-800 p-4 flex items-center justify-between bg-slate-50/50 dark:bg-neutral-900/50">
          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Showing <span className="text-slate-900 dark:text-white font-bold">1-5</span> of <span className="text-slate-900 dark:text-white font-bold">1,248</span> orders
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-50 transition-colors">
              Previous
            </button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded-lg bg-blue-600 text-white text-sm font-bold flex items-center justify-center shadow-md shadow-blue-500/20">1</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 text-sm font-bold flex items-center justify-center transition-colors">2</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 text-sm font-bold flex items-center justify-center transition-colors">3</button>
              <span className="text-slate-400 px-1">...</span>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 text-sm font-bold flex items-center justify-center transition-colors">12</button>
            </div>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-50 transition-colors flex items-center gap-1">
              Next <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const HatchedBackgroundPattern = ({ config }: { config: ChartConfig }) => {
  const items = Object.fromEntries(
    Object.entries(config).map(([key, value]) => [key, value.color])
  );
  return (
    <>
      {Object.entries(items).map(([key, value]) => (
        <g key={key}>
          <linearGradient
            id={`bar-pattern-gradient-${key}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="50%" stopColor={value} stopOpacity={0.2} />
            <stop offset="50%" stopColor={value} />
          </linearGradient>
          <pattern
            id={`bar-background-pattern-${key}`}
            x="0"
            y="0"
            width="40"
            height="10"
            patternUnits="userSpaceOnUse"
            overflow="visible"
          >
            <rect
              width="40"
              height="10"
              fill={`url(#bar-pattern-gradient-${key})`}
            />
          </pattern>
        </g>
      ))}
    </>
  );
};
