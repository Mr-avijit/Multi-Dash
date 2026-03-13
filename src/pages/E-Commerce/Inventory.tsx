import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Search, Filter, Edit2, Trash2, 
  Package, AlertTriangle, CheckCircle, XCircle, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const INITIAL_INVENTORY = [
  { id: 1, product: 'Nike Air Max', sku: 'NK-AM-R-42', stock: 45, status: 'In Stock', incoming: 0 },
  { id: 2, product: 'Adidas Ultraboost', sku: 'AD-UB-B-10', stock: 8, status: 'Low Stock', incoming: 50 },
  { id: 3, product: 'Puma Suede', sku: 'PM-SD-BL-9', stock: 0, status: 'Out of Stock', incoming: 20 },
  { id: 4, product: 'Reebok Classic', sku: 'RB-CL-W-8', stock: 120, status: 'In Stock', incoming: 0 },
  { id: 5, product: 'New Balance 574', sku: 'NB-574-G-11', stock: 15, status: 'Low Stock', incoming: 0 },
];

export function Inventory({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Inventory</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><Package size={14} /> Inventory</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Stock Management</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              className="pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none w-64 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
          <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
            <Plus size={18} />
            Adjust Stock
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg">
                <CheckCircle size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total In Stock</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">1,240</div>
            <div className="text-xs font-medium text-green-500 mt-1 flex items-center gap-1">
              <span className="bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">+12%</span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Low Stock</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">5</div>
            <div className="text-xs font-medium text-amber-500 mt-1">
              Needs Reordering
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
                <XCircle size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Out of Stock</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">2</div>
            <div className="text-xs font-medium text-red-500 mt-1">
              Lost Sales Risk
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stock Level</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Incoming</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
              {inventory.map((item, index) => (
                <motion.tr 
                  key={item.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center">
                        <Package size={18} className="text-slate-400" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">{item.product}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-mono">
                    {item.sku}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold",
                      item.status === 'In Stock' ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400" :
                      item.status === 'Low Stock' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                      "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                    )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-32 bg-slate-100 dark:bg-neutral-800 rounded-full h-2 overflow-hidden mb-1">
                      <div 
                        className={cn("h-full rounded-full", 
                          item.stock > 50 ? "bg-green-500" : item.stock > 10 ? "bg-amber-500" : "bg-red-500"
                        )} 
                        style={{ width: `${Math.min(item.stock, 100)}%` }} 
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.stock} units</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.incoming > 0 ? (
                      <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1">
                        <ArrowDownRight size={14} /> {item.incoming}
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="text-blue-600 hover:text-blue-700 font-bold text-sm">Update</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
