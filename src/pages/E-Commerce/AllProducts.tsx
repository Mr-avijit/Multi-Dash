import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, Download, MoreHorizontal, 
  Eye, Edit, Trash2, Package, Tag, Layers, 
  ArrowUpDown, ChevronLeft, ChevronRight, Star,
  CheckCircle2, AlertCircle, Clock, X, Activity,
  LayoutGrid, List, ShoppingCart, TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge-2';
import { AnimatedList } from '@/components/ui/animated-list';
import CountUp from '@/components/ui/count-up';
import { MiniAreaChart } from '@/components/ui/mini-area-chart';

// Mock Data
const products = [
  { 
    id: 'PRD-001', 
    name: 'Nike Air Max 270', 
    category: 'Footwear', 
    price: 150.00, 
    stock: 45, 
    status: 'Active', 
    rating: 4.8, 
    sales: 1240,
    image: 'https://picsum.photos/seed/nike1/400/400' 
  },
  { 
    id: 'PRD-002', 
    name: 'Sony WH-1000XM4', 
    category: 'Electronics', 
    price: 349.99, 
    stock: 12, 
    status: 'Low Stock', 
    rating: 4.9, 
    sales: 850,
    image: 'https://picsum.photos/seed/sony/400/400' 
  },
  { 
    id: 'PRD-003', 
    name: 'Levi\'s 501 Original', 
    category: 'Apparel', 
    price: 89.50, 
    stock: 0, 
    status: 'Out of Stock', 
    rating: 4.5, 
    sales: 2100,
    image: 'https://picsum.photos/seed/levis/400/400' 
  },
  { 
    id: 'PRD-004', 
    name: 'MacBook Pro M2', 
    category: 'Electronics', 
    price: 1299.00, 
    stock: 8, 
    status: 'Active', 
    rating: 4.9, 
    sales: 320,
    image: 'https://picsum.photos/seed/macbook/400/400' 
  },
  { 
    id: 'PRD-005', 
    name: 'Adidas Ultraboost', 
    category: 'Footwear', 
    price: 180.00, 
    stock: 65, 
    status: 'Active', 
    rating: 4.7, 
    sales: 1560,
    image: 'https://picsum.photos/seed/adidas1/400/400' 
  },
  { 
    id: 'PRD-006', 
    name: 'Ray-Ban Aviator', 
    category: 'Accessories', 
    price: 161.00, 
    stock: 25, 
    status: 'Active', 
    rating: 4.6, 
    sales: 980,
    image: 'https://picsum.photos/seed/rayban/400/400' 
  },
  { 
    id: 'PRD-007', 
    name: 'Hydro Flask 32oz', 
    category: 'Home & Kitchen', 
    price: 44.95, 
    stock: 120, 
    status: 'Active', 
    rating: 4.8, 
    sales: 4500,
    image: 'https://picsum.photos/seed/flask/400/400' 
  },
  { 
    id: 'PRD-008', 
    name: 'Kindle Paperwhite', 
    category: 'Electronics', 
    price: 139.99, 
    stock: 5, 
    status: 'Low Stock', 
    rating: 4.7, 
    sales: 1100,
    image: 'https://picsum.photos/seed/kindle/400/400' 
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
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

export function AllProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Electronics', 'Footwear', 'Apparel', 'Accessories', 'Home & Kitchen'];
  const statuses = ['All', 'Active', 'Low Stock', 'Out of Stock'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || product.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = [
    { 
      label: 'Total Products', 
      value: products.length, 
      icon: <Package className="text-blue-500" />, 
      trend: '+12%', 
      color: 'blue',
      chartData: [
        { value: 40 }, { value: 35 }, { value: 55 }, { value: 45 }, { value: 70 }, { value: 65 }, { value: 80 }
      ]
    },
    { 
      label: 'Low Stock', 
      value: products.filter(p => p.status === 'Low Stock').length, 
      icon: <Clock className="text-amber-500" />, 
      trend: '-2', 
      color: 'amber',
      chartData: [
        { value: 10 }, { value: 15 }, { value: 8 }, { value: 12 }, { value: 5 }, { value: 7 }, { value: 4 }
      ]
    },
    { 
      label: 'Out of Stock', 
      value: products.filter(p => p.status === 'Out of Stock').length, 
      icon: <AlertCircle className="text-rose-500" />, 
      trend: '0', 
      color: 'rose',
      chartData: [
        { value: 2 }, { value: 3 }, { value: 1 }, { value: 4 }, { value: 2 }, { value: 2 }, { value: 1 }
      ]
    },
    { 
      label: 'Total Sales', 
      value: products.reduce((acc, p) => acc + p.sales, 0), 
      icon: <TrendingUp className="text-emerald-500" />, 
      trend: '+8.4%', 
      color: 'emerald',
      chartData: [
        { value: 2000 }, { value: 2500 }, { value: 2200 }, { value: 3000 }, { value: 2800 }, { value: 3500 }, { value: 4200 }
      ]
    },
  ];

  const renderProductItem = (product: any, index: number, isSelected: boolean) => {
    if (viewMode === 'grid') {
      return (
        <div className={cn(
          "bg-white dark:bg-neutral-950 rounded-3xl border transition-all duration-300 group overflow-hidden h-full flex flex-col",
          isSelected ? "border-blue-500 shadow-2xl shadow-blue-500/10 scale-[1.02]" : "border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none"
        )}>
          <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-neutral-900">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <Badge className={cn(
                "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border",
                product.status === 'Active' ? "bg-emerald-500/90 text-white border-emerald-400" :
                product.status === 'Low Stock' ? "bg-amber-500/90 text-white border-amber-400" :
                "bg-rose-500/90 text-white border-rose-400"
              )}>
                {product.status}
              </Badge>
            </div>
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <Button size="icon" className="rounded-full bg-white text-black hover:bg-blue-600 hover:text-white transition-colors">
                <Eye size={18} />
              </Button>
              <Button size="icon" className="rounded-full bg-white text-black hover:bg-amber-500 hover:text-white transition-colors">
                <Edit size={18} />
              </Button>
            </div>
          </div>
          
          <div className="p-5 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">{product.name}</h3>
              </div>
              <div className="flex items-center gap-1 text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg">
                <Star size={14} fill="currentColor" />
                <span className="text-xs font-bold">{product.rating}</span>
              </div>
            </div>

            <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50 dark:border-neutral-900">
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                <span className={cn(
                  "text-[11px] font-bold",
                  product.stock === 0 ? "text-rose-500" : 
                  product.stock < 10 ? "text-amber-500" : "text-slate-400"
                )}>
                  {product.stock} in stock
                </span>
              </div>
              <Button variant="ghost" size="icon" className="rounded-2xl hover:bg-slate-100 dark:hover:bg-neutral-800">
                <MoreHorizontal size={20} />
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={cn(
        "bg-white dark:bg-neutral-950 p-4 rounded-2xl border transition-all duration-300 group flex items-center gap-6",
        isSelected ? "border-blue-500 shadow-xl shadow-blue-500/5 bg-blue-50/30 dark:bg-blue-900/5" : "border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md"
      )}>
        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-neutral-900 flex-shrink-0 border border-slate-100 dark:border-neutral-800">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="md:col-span-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{product.id}</p>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{product.name}</h3>
            <Badge variant="outline" className="mt-1 text-[10px] font-bold border-slate-200 dark:border-neutral-800">
              {product.category}
            </Badge>
          </div>

          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Price & Stock</p>
            <p className="text-lg font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</p>
            <p className={cn(
              "text-xs font-bold",
              product.stock === 0 ? "text-rose-500" : 
              product.stock < 10 ? "text-amber-500" : "text-emerald-500"
            )}>
              {product.stock} units
            </p>
          </div>

          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Performance</p>
            <div className="flex items-center gap-1 text-amber-500 mb-1">
              <Star size={14} fill="currentColor" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
            </div>
            <p className="text-xs font-bold text-slate-500">{product.sales} sales</p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <div className={cn(
              "px-3 py-1 rounded-full text-[10px] font-bold border mr-4",
              product.status === 'Active' ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" :
              product.status === 'Low Stock' ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20" :
              "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
            )}>
              {product.status}
            </div>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20">
              <Eye size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-900/20">
              <Edit size={18} />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      className="space-y-8 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Inventory</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-medium">Manage your products, stock levels, and pricing strategy.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-100 dark:bg-neutral-900 p-1 rounded-2xl flex items-center gap-1 border border-slate-200 dark:border-neutral-800">
            <Button 
              variant={viewMode === 'grid' ? 'default' : 'ghost'} 
              size="icon" 
              onClick={() => setViewMode('grid')}
              className={cn("h-9 w-9 rounded-xl transition-all", viewMode === 'grid' ? "bg-white dark:bg-neutral-800 shadow-sm text-blue-600 dark:text-blue-400" : "text-slate-400")}
            >
              <LayoutGrid size={18} />
            </Button>
            <Button 
              variant={viewMode === 'list' ? 'default' : 'ghost'} 
              size="icon" 
              onClick={() => setViewMode('list')}
              className={cn("h-9 w-9 rounded-xl transition-all", viewMode === 'list' ? "bg-white dark:bg-neutral-800 shadow-sm text-blue-600 dark:text-blue-400" : "text-slate-400")}
            >
              <List size={18} />
            </Button>
          </div>
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-11 px-4">
            <Download size={18} />
            <span className="font-bold">Export</span>
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 rounded-2xl h-11 px-6 transition-all hover:scale-105 active:scale-95">
            <Plus size={20} strokeWidth={3} />
            <span className="font-bold">New Product</span>
          </Button>
        </div>
      </motion.div>

      {/* Stats Widgets */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-neutral-950 p-6 rounded-[2rem] border border-slate-100 dark:border-neutral-900 shadow-xl shadow-slate-200/20 dark:shadow-none flex flex-col gap-4 group hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center bg-opacity-10", 
                stat.color === 'blue' ? 'bg-blue-500' : 
                stat.color === 'amber' ? 'bg-amber-500' : 
                stat.color === 'rose' ? 'bg-rose-500' : 'bg-emerald-500'
              )}>
                {stat.icon}
              </div>
              <Badge variant="outline" className="rounded-full border-slate-100 dark:border-neutral-800 text-[10px] font-bold">
                {stat.trend}
              </Badge>
            </div>
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">
                  <CountUp to={stat.value} />
                </div>
              </div>
              <div className="flex-1 max-w-[100px]">
                <MiniAreaChart 
                  data={stat.chartData} 
                  color={
                    stat.color === 'blue' ? '#3b82f6' : 
                    stat.color === 'amber' ? '#f59e0b' : 
                    stat.color === 'rose' ? '#ef4444' : '#10b981'
                  } 
                />
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Filters & Search */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-5 rounded-[2rem] border border-slate-100 dark:border-neutral-900 shadow-2xl shadow-slate-200/40 dark:shadow-none flex flex-col lg:flex-row gap-4 items-center sticky top-0 z-20 backdrop-blur-xl bg-white/80 dark:bg-neutral-950/80">
        <div className="relative flex-1 w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search products by name, SKU, or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400"
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl px-4 py-2">
            <Layers size={18} className="text-slate-400" />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-sm font-bold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl px-4 py-2">
            <Activity size={18} className="text-slate-400" />
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-transparent text-sm font-bold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              {statuses.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>

          <Button variant="outline" className="rounded-2xl border-slate-100 dark:border-neutral-800 h-11 px-5 font-bold text-slate-600 dark:text-slate-400">
            <Filter size={18} className="mr-2" />
            Filters
          </Button>
        </div>
      </motion.div>

      {/* Products Display */}
      <motion.div variants={itemVariants} className="relative">
        <AnimatedList 
          items={filteredProducts}
          renderItem={renderProductItem}
          listClassName={cn(
            "grid gap-6",
            viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
          )}
          showGradients={false}
          disableScroll={true}
        />
        
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-slate-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-4">
              <Package size={40} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No products found</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs mt-1">Try adjusting your search or filters to find what you're looking for.</p>
            <Button 
              variant="link" 
              className="mt-4 text-blue-600"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </motion.div>

      {/* Pagination / Footer Info */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-neutral-900">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-black bg-slate-100 dark:bg-neutral-800 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?img=${i}`} alt="User" />
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-black bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
              +12
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            <span className="text-slate-900 dark:text-white font-bold">{filteredProducts.length}</span> products currently listed
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-2xl border-slate-200 dark:border-neutral-800">
            <ChevronLeft size={20} />
          </Button>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-900 p-1 rounded-2xl border border-slate-200 dark:border-neutral-800">
            <Button size="sm" className="h-8 w-8 rounded-xl bg-white dark:bg-neutral-800 shadow-sm text-blue-600 dark:text-blue-400 font-bold">1</Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 rounded-xl text-slate-500 font-bold">2</Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 rounded-xl text-slate-500 font-bold">3</Button>
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-2xl border-slate-200 dark:border-neutral-800">
            <ChevronRight size={20} />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

