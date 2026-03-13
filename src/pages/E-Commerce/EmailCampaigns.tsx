import React from 'react';
import { motion } from 'motion/react';
import { Mail, Edit3, Send, MousePointerClick, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function EmailCampaigns() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Mail className="text-blue-500" /> Email Automation
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Drag-and-drop builder, segmentation, and automated flows.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-slate-200 dark:border-neutral-800 shadow-sm"><Edit3 size={16} className="mr-2" /> Templates</Button>
                    <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/20">
                        Create Broadcast
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Subscribers"
                    description="Total mailable contacts."
                    metricValue={<CountUp to={142050} />}
                    metricLabel="+2.4% this month"
                    buttonText="Manage List"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Avg Open Rate"
                    description="Industry average is 18%."
                    metricValue={<><CountUp to={24.8} decimals={1} />%</>}
                    metricLabel="Strong performance"
                    buttonText="View Trends"
                    onButtonClick={() => { }}
                    icon={<Mail className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Avg CTR"
                    description="Click-to-open ratio on links."
                    metricValue={<><CountUp to={4.2} decimals={1} />%</>}
                    metricLabel="Consistently above 3%"
                    buttonText="Analytics"
                    onButtonClick={() => { }}
                    icon={<MousePointerClick className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
                <HighlightCard
                    title="Flow Revenue"
                    description="Income from automated flows."
                    metricValue={<>$<CountUp to={84250} /></>}
                    metricLabel="30 Day rolling total"
                    buttonText="Breakdown"
                    onButtonClick={() => { }}
                    icon={<BarChart3 className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />
            </div>

            <motion.div variants={itemVariants} className="space-y-8">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 mt-8">Automated Flows</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'Welcome Series', trigger: 'Newsletter Signup', rev: '$12,450', stat: 'Active' },
                            { name: 'Abandoned Cart', trigger: 'Checkout Left > 4h', rev: '$48,200', stat: 'Active' },
                            { name: 'Win-back Campaign', trigger: 'No purchase > 90d', rev: '$4,100', stat: 'Draft' }
                        ].map((flow, i) => (
                            <HighlightCard
                                key={i}
                                title={flow.name}
                                description={`Trigger: ${flow.trigger}`}
                                metricValue={flow.rev}
                                metricLabel="Flow Revenue"
                                buttonText="Edit Flow"
                                onButtonClick={() => { }}
                                icon={<Send className="h-6 w-6" />}
                                color={flow.stat === 'Active' ? 'emerald' : 'amber'}
                                className="max-w-none shadow-xl"
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 mt-8">Recent Broadcasts</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'Black Friday VIP', date: 'Nov 22', sent: '142k', open: '34%', click: '8%' },
                            { name: 'Winter Collection', date: 'Nov 15', sent: '160k', open: '22%', click: '4%' },
                            { name: 'CEO Apology', date: 'Nov 02', sent: '201k', open: '65%', click: '2%' }
                        ].map((camp, i) => (
                            <HighlightCard
                                key={i}
                                title={camp.name}
                                description={`Sent: ${camp.date} • ${camp.sent} recipients`}
                                metricValue={camp.open}
                                metricLabel={`Open Rate (${camp.click} clicks)`}
                                buttonText="View Insights"
                                onButtonClick={() => { }}
                                icon={<Mail className="h-6 w-6" />}
                                color="blue"
                                className="max-w-none shadow-xl"
                            />
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
