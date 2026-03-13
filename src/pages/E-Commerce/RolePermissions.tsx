import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
import {
    Shield, Plus, Settings, Check, X, Search, Filter, AlertCircle, Save,
    ChevronDown, ChevronRight, Edit2, Copy, Trash
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';

const roles = [
    { id: 1, name: 'Administrator', users: 5, description: 'Full access to all system features' },
    { id: 2, name: 'Store Manager', users: 12, description: 'Manage products, orders, and basic settings' },
    { id: 3, name: 'Customer Support', users: 24, description: 'Access to customer data and orders only' },
    { id: 4, name: 'Content Editor', users: 8, description: 'Can modify products and blog posts' },
    { id: 5, name: 'Financial Analyst', users: 3, description: 'Access to analytics and reports' },
];

const permissionModules = [
    {
        id: 'dashboard', name: 'Dashboard Analytics',
        permissions: [
            { id: 'view_analytics', name: 'View Analytics', default: true },
            { id: 'export_reports', name: 'Export Reports', default: false }
        ]
    },
    {
        id: 'products', name: 'Product Management',
        permissions: [
            { id: 'view_products', name: 'View Products', default: true },
            { id: 'create_products', name: 'Create Products', default: false },
            { id: 'edit_products', name: 'Edit Products', default: false },
            { id: 'delete_products', name: 'Delete Products', default: false }
        ]
    },
    {
        id: 'orders', name: 'Order Management',
        permissions: [
            { id: 'view_orders', name: 'View Orders', default: true },
            { id: 'process_orders', name: 'Process Orders', default: false },
            { id: 'refund_orders', name: 'Refund Orders', default: false }
        ]
    },
    {
        id: 'customers', name: 'Customer Data',
        permissions: [
            { id: 'view_customers', name: 'View Customers', default: true },
            { id: 'edit_customers', name: 'Edit Customers', default: false },
            { id: 'manage_wallet', name: 'Manage Wallet', default: false }
        ]
    },
    {
        id: 'settings', name: 'System Settings',
        permissions: [
            { id: 'view_settings', name: 'View Settings', default: false },
            { id: 'edit_settings', name: 'Edit Settings', default: false },
            { id: 'manage_roles', name: 'Manage Roles', default: false }
        ]
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function RolePermissions() {
    const [activeRole, setActiveRole] = useState(roles[0].id);
    const [expandedModules, setExpandedModules] = useState<string[]>(['dashboard', 'products', 'orders']);

    const toggleModule = (id: string) => {
        setExpandedModules(prev =>
            prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
        );
    };

    return (
        <motion.div
            className="space-y-6 pb-10 max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Role Permissions</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Configure access levels and module permissions for different staff roles.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-10 shadow-sm">
                        <Settings size={18} />
                        <span>Role Settings</span>
                    </Button>
                    <Button variant="primary" className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-lg shadow-slate-500/20 rounded-xl h-10 px-5 transform hover:-translate-y-0.5 transition-all">
                        <Plus size={18} />
                        <span>Create Role</span>
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Roles Sidebar */}
                <motion.div variants={itemVariants} className="lg:col-span-4 space-y-4">
                    <div className="bg-white dark:bg-neutral-950 p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search roles..."
                                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2 mt-4">
                            {roles.map(role => (
                                <button
                                    key={role.id}
                                    onClick={() => setActiveRole(role.id)}
                                    className={cn(
                                        "w-full text-left p-4 rounded-xl transition-all duration-300 border group",
                                        activeRole === role.id
                                            ? "bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/50 shadow-sm"
                                            : "bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700"
                                    )}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className={cn(
                                            "font-semibold text-sm",
                                            activeRole === role.id ? "text-blue-700 dark:text-blue-400" : "text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"
                                        )}>{role.name}</span>
                                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">
                                            {role.users} users
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                        {role.description}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Permissions Configuration */}
                <motion.div variants={itemVariants} className="lg:col-span-8">
                    <div className="bg-white dark:bg-neutral-950 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">

                        {/* Active Role Header */}
                        {roles.map(role => role.id === activeRole && (
                            <div key={role.id} className="p-6 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            {role.name}
                                        </h2>
                                        <p className="text-sm text-slate-500 mt-1">{role.description}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="sm" className="hidden sm:flex text-slate-500 hover:text-blue-600"><Edit2 size={16} /></Button>
                                    <Button variant="ghost" size="sm" className="hidden sm:flex text-slate-500 hover:text-slate-900 dark:hover:text-white"><Copy size={16} /></Button>
                                    {role.name !== 'Administrator' && <Button variant="ghost" size="sm" className="hidden sm:flex text-slate-500 hover:text-red-600"><Trash size={16} /></Button>}
                                </div>
                            </div>
                        ))}

                        {/* Permission Modules List */}
                        <div className="p-6 flex-1 space-y-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                                    Module Access
                                    <span className="text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded-full">
                                        {permissionModules.length} Modules
                                    </span>
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><Check size={14} className="text-emerald-500" /> Granted</span>
                                    <span className="flex items-center gap-1 ml-2"><X size={14} className="text-slate-300" /> Denied</span>
                                </div>
                            </div>

                            {permissionModules.map((module) => (
                                <div
                                    key={module.id}
                                    className={cn(
                                        "border rounded-xl transition-all duration-300 overflow-hidden",
                                        expandedModules.includes(module.id)
                                            ? "border-blue-100 dark:border-blue-900/30 shadow-sm bg-white dark:bg-neutral-950"
                                            : "border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20"
                                    )}
                                >
                                    <div
                                        onClick={() => toggleModule(module.id)}
                                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "w-6 h-6 rounded flex items-center justify-center transition-transform",
                                                expandedModules.includes(module.id) ? "rotate-90 text-blue-500" : "text-slate-400"
                                            )}>
                                                <ChevronRight size={18} />
                                            </div>
                                            <span className="font-semibold text-slate-900 dark:text-white">{module.name}</span>
                                        </div>
                                        <div className="text-xs font-medium text-slate-500">
                                            {module.permissions.length} specific permissions
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {expandedModules.includes(module.id) && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden bg-white dark:bg-neutral-950 border-t border-slate-100 dark:border-neutral-800"
                                            >
                                                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                                    {module.permissions.map(perm => (
                                                        <label key={perm.id} className="flex items-center gap-3 p-3 border border-slate-100 dark:border-neutral-800 rounded-lg cursor-pointer hover:border-slate-200 dark:hover:border-neutral-700 transition-colors group">
                                                            <div className={cn(
                                                                "w-5 h-5 rounded border flex items-center justify-center transition-all",
                                                                perm.default || activeRole === 1 // Admin gets all by default visually
                                                                    ? "bg-blue-600 border-blue-600 shadow-inner"
                                                                    : "bg-white dark:bg-neutral-900 border-slate-300 dark:border-neutral-700 group-hover:border-blue-400"
                                                            )}>
                                                                {(perm.default || activeRole === 1) && <Check size={12} className="text-white" />}
                                                            </div>
                                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
                                                                {perm.name}
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>

                        {/* Save Actions */}
                        <div className="p-6 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex justify-end gap-3">
                            <Button variant="outline" className="border-slate-200 dark:border-neutral-800 hover:bg-slate-100 dark:hover:bg-neutral-800">
                                Discard Changes
                            </Button>
                            <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 flex items-center gap-2 transform hover:-translate-y-0.5 transition-all">
                                <Save size={16} /> Save Permissions
                            </Button>
                        </div>

                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
