import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search, Filter, Star, MessageSquare, ThumbsUp, MoreHorizontal, Check, X, Reply
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_REVIEWS = [
  {
    id: 1,
    user: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    product: 'Nike Air Max',
    rating: 5,
    date: '2 hours ago',
    comment: 'Absolutely love these shoes! The comfort is unmatched and the style is perfect for everyday wear.',
    status: 'Pending',
    likes: 12
  },
  {
    id: 2,
    user: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    product: 'Adidas Ultraboost',
    rating: 4,
    date: '1 day ago',
    comment: 'Great running shoes, but they run a bit small. I suggest ordering a half size up.',
    status: 'Approved',
    likes: 5
  },
  {
    id: 3,
    user: 'Charlie Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    product: 'Puma Suede',
    rating: 2,
    date: '3 days ago',
    comment: 'Not what I expected. The color looks different in person than on the website.',
    status: 'Rejected',
    likes: 0
  },
];

const reviewsChartData = [
  { name: '1 Star', count: 12 },
  { name: '2 Star', count: 28 },
  { name: '3 Star', count: 45 },
  { name: '4 Star', count: 125 },
  { name: '5 Star', count: 340 },
];

export function CustomerReviews({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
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
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Customer Review</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><MessageSquare size={14} /> Feedback</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Customer Reviews</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search reviews..."
              className="pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none w-64 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <MessageSquare size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total Reviews</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">1,248</div>
            <div className="text-xs font-medium text-green-500 mt-1 flex items-center gap-1">
              <span className="bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">+12%</span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Star size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Average Rating</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">4.8</div>
            <div className="flex items-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className={cn(i < 4 ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-neutral-700")} />
              ))}
              <span className="text-xs text-slate-400 ml-1">from 1,248 reviews</span>
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <MessageSquare size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Pending</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">12</div>
            <div className="text-xs font-medium text-purple-500 mt-1">
              Needs Moderation
            </div>
          </div>
        </motion.div>
      </div>

      {/* Chart Section */}
      <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden group hover:shadow-2xl transition-all duration-300 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Review Summary</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Distribution of ratings across all products</p>
          </div>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reviewsChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" dark:stroke="#333" />
              <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis dataKey="name" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={60} />
              <Tooltip
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ fontWeight: 500 }}
              />
              <Bar dataKey="count" fill="#fbbf24" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-6">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100, damping: 15 }}
            className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="flex flex-col sm:flex-row gap-6">
              {/* User Info */}
              <div className="flex items-start gap-4 min-w-[200px]">
                <div className="relative">
                  <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-2xl object-cover border-2 border-white dark:border-neutral-800 shadow-sm" />
                  <div className="absolute -bottom-1 -right-1 bg-white dark:bg-neutral-900 rounded-full p-0.5">
                    {review.rating >= 4 ? (
                      <div className="bg-green-500 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900" />
                    ) : (
                      <div className="bg-amber-500 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900" />
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{review.user}</h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{review.date}</div>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={cn(i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-neutral-700")} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm flex items-center gap-2">
                    Review on <span className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-lg">{review.product}</span>
                  </h4>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold",
                    review.status === 'Approved' ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400" :
                      review.status === 'Pending' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                        "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                  )}>
                    {review.status}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 bg-slate-50 dark:bg-neutral-800/50 p-4 rounded-xl italic">
                  "{review.comment}"
                </p>

                <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5 font-medium">
                    <ThumbsUp size={14} /> {review.likes} Helpful
                  </div>
                  <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors font-medium">
                    <Reply size={14} /> Reply
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex sm:flex-col items-center justify-center gap-2 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-neutral-800 pt-4 sm:pt-0 sm:pl-6">
                <button className="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 text-slate-400 hover:text-green-600 rounded-xl transition-colors" title="Approve">
                  <Check size={18} />
                </button>
                <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 rounded-xl transition-colors" title="Reject">
                  <X size={18} />
                </button>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
