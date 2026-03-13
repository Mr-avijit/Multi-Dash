import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Users, Search, Filter, Plus, MoreHorizontal, Mail, Phone,
    MapPin, Clock, Edit, Trash2, CheckCircle, XCircle, Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';

const staffMembers = [
    {
        id: '#STF-001',
        name: 'Eleanor Pena',
        email: 'eleanor.pena@example.com',
        phone: '+1 (555) 123-4567',
        role: 'Administrator',
        department: 'Management',
        status: 'Active',
        joinDate: '12 Jan 2023',
        lastActive: 'Just now',
        avatar: 'https://i.pravatar.cc/150?u=eleanor'
    },
    {
        id: '#STF-002',
        name: 'Ralph Edwards',
        email: 'ralph.edwards@example.com',
        phone: '+1 (555) 987-6543',
        role: 'Store Manager',
        department: 'Operations',
        status: 'Active',
        joinDate: '24 Mar 2023',
        lastActive: '2 hours ago',
        avatar: 'https://i.pravatar.cc/150?u=ralph'
    },
    {
        id: '#STF-003',
        name: 'Courtney Henry',
        email: 'courtney.henry@example.com',
        phone: '+1 (555) 456-7890',
        role: 'Customer Support',
        department: 'Support',
        status: 'On Leave',
        joinDate: '05 May 2023',
        lastActive: '3 days ago',
        avatar: 'https://i.pravatar.cc/150?u=courtney'
    },
    {
        id: '#STF-004',
        name: 'Darrell Steward',
        email: 'darrell.steward@example.com',
        phone: '+1 (555) 234-5678',
        role: 'Content Editor',
        department: 'Marketing',
        status: 'Active',
        joinDate: '18 Aug 2023',
        lastActive: '15 mins ago',
        avatar: 'https://i.pravatar.cc/150?u=darrell'
    },
    {
        id: '#STF-005',
        name: 'Theresa Webb',
        email: 'theresa.webb@example.com',
        phone: '+1 (555) 345-6789',
        role: 'Financial Analyst',
        department: 'Finance',
        status: 'Inactive',
        joinDate: '02 Nov 2023',
        lastActive: '2 weeks ago',
        avatar: 'https://i.pravatar.cc/150?u=theresa'
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring" as const, stiffness: 100, damping: 15 }
    }
};

export function StaffMembers() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <motion.div
            className="space-y-6 pb-10 max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Staff Members</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your internal team members and their assignments.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="primary" className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-lg shadow-slate-500/20 rounded-xl h-10 px-5 transform hover:-translate-y-0.5 transition-all">
                        <Plus size={18} />
                        <span>Add Staff</span>
                    </Button>
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search staff..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 pr-4 py-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full sm:w-64 transition-all"
                            />
                        </div>
                        <button className="p-2 border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-slate-500 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Staff Member</th>
                                <th className="px-6 py-4 font-semibold">Contact Summary</th>
                                <th className="px-6 py-4 font-semibold">Role & Department</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {staffMembers.map((staff, idx) => (
                                <motion.tr
                                    key={staff.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors group"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={staff.avatar} alt={staff.name} className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-neutral-800 shadow-sm" />
                                            <div>
                                                <div className="font-semibold text-slate-900 dark:text-white">{staff.name}</div>
                                                <div className="text-xs text-slate-500">{staff.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-slate-600 dark:text-slate-300 space-y-1">
                                            <div className="flex items-center gap-1.5"><Mail size={12} className="text-slate-400" /> {staff.email}</div>
                                            <div className="flex items-center gap-1.5"><Phone size={12} className="text-slate-400" /> {staff.phone}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-900 dark:text-white flex items-center gap-1.5">
                                            <Shield size={14} className="text-indigo-500" /> {staff.role}
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1">{staff.department}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5",
                                            staff.status === 'Active' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                staff.status === 'On Leave' ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400" :
                                                    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                                        )}>
                                            {staff.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                                            {staff.status === 'On Leave' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                                            {staff.status === 'Inactive' && <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />}
                                            {staff.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                                                <Edit size={16} />
                                            </button>
                                            <button className="p-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </motion.div>
        </motion.div>
    );
}
