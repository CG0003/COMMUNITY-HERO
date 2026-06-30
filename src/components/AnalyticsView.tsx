import React from 'react';
import { Issue } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Wrench, BarChart2, DollarSign, Award, Clock, ThumbsUp } from 'lucide-react';
import { motion, Variants } from 'motion/react';

interface AnalyticsViewProps {
  issues: Issue[];
}

export default function AnalyticsView({ issues }: AnalyticsViewProps) {
  // Compute analytics from active issues state
  const total = issues.length;
  const resolved = issues.filter(i => i.status === 'Resolved' || i.status === 'Closed').length;
  const inProgress = issues.filter(i => i.status === 'In Progress' || i.status === 'Assigned').length;
  const pending = total - resolved - inProgress;

  // Compute category counts
  const categoryMap: Record<string, number> = {};
  issues.forEach(i => {
    categoryMap[i.category] = (categoryMap[i.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key],
  }));

  const COLORS = ['#2563eb', '#10b981', '#f97316', '#a855f7', '#06b6d4', '#ec4899', '#eab308'];

  // Mock data for weekly trends
  const trendData = [
    { week: 'Wk 1', Reported: 12, Resolved: 8 },
    { week: 'Wk 2', Reported: 18, Resolved: 12 },
    { week: 'Wk 3', Reported: 15, Resolved: 14 },
    { week: 'Wk 4', Reported: 22, Resolved: 16 },
    { week: 'Wk 5', Reported: total, Resolved: resolved }
  ];

  // Department workload mock dataset
  const departmentData = [
    { name: 'Roads Dept', Active: 5, Resolved: 18, efficiency: 92 },
    { name: 'Water Board', Active: 3, Resolved: 12, efficiency: 88 },
    { name: 'Sanitation', Active: 2, Resolved: 22, efficiency: 95 },
    { name: 'Power Grid', Active: 4, Resolved: 15, efficiency: 90 },
    { name: 'Parks Forestry', Active: 1, Resolved: 9, efficiency: 85 }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-hidden">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <BarChart2 className="h-8 w-8 text-primary-500 animate-pulse" />
          Neighborhood Impact
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">See how our community is doing at fixing issues and rewarding helpers.</p>
      </motion.div>

      {/* KPI Counters */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
      >
        {[
          { label: "Total Reports", value: total, icon: <BarChart2 className="h-5 w-5 text-primary-500" />, change: "+14% this week" },
          { label: "Fix Rate", value: `${Math.round((resolved / (total || 1)) * 100)}%`, icon: <Wrench className="h-5 w-5 text-emerald-500" />, change: "Avg resolution: 3 days" },
          { label: "Neighbor Agreement", value: "98.2%", icon: <ThumbsUp className="h-5 w-5 text-orange-500" />, change: "3,142 times neighbors agreed" },
          { label: "Rewards Claimed", value: "$1,820", icon: <DollarSign className="h-5 w-5 text-indigo-500" />, change: "182 micro-vouchers paid" }
        ].map((kpi, idx) => (
          <motion.div 
            key={idx} 
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="hyper-glass-interactive rounded-3xl p-5 border border-white/40 dark:border-slate-700/50 shadow-sm flex flex-col justify-between cursor-pointer"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">{kpi.label}</span>
              <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl h-fit">
                {kpi.icon}
              </div>
            </div>
            <div>
              <p className="text-3xl font-display font-extrabold text-slate-900 dark:text-white font-mono">{kpi.value}</p>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold">{kpi.change}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Weekly Submission & Resolution Trends */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
        >
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <TrendingUp className="h-4.5 w-4.5 text-primary-500" />
            How fast are we fixing things? (Reported vs Resolved)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#888888" fontSize={11} tickLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="Reported" stroke="#2563eb" fillOpacity={1} fill="url(#colorReported)" strokeWidth={2} />
                <Area type="monotone" dataKey="Resolved" stroke="#10b981" fillOpacity={1} fill="url(#colorResolved)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Hazard Categories distribution */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
        >
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <BarChart2 className="h-4.5 w-4.5 text-primary-500 animate-pulse" />
            What kind of problems are we seeing?
          </h3>
          <div className="h-64 flex flex-col sm:flex-row justify-center items-center gap-6">
            <div className="h-full w-full sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 w-full flex flex-wrap gap-x-4 gap-y-2">
              {categoryData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs font-mono">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{entry.name}: {entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Secondary Analytics: Department Load & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Department Workloads (Column) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-2 hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
        >
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Clock className="h-4.5 w-4.5 text-primary-500 animate-spin-slow" />
            Who is fixing what?
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} />
                <Tooltip />
                <Bar dataKey="Resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Active" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Real-time Eco reward catalog widget */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
        >
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Award className="h-4.5 w-4.5 text-amber-500 animate-bounce" />
            Local Rewards
          </h3>
          <p className="text-xs text-slate-400 mt-1">Support local businesses with your earned points.</p>
          
          <div className="space-y-4 mt-5">
            {[
              { name: "EcoGrid Bus Card", cost: "300 pts", discount: "$5 Transit Value", icon: "🚌" },
              { name: "Civic Cafe Voucher", cost: "150 pts", discount: "Free Organic Coffee", icon: "☕" },
              { name: "Supermarket Green Rebate", cost: "500 pts", discount: "15% off groceries", icon: "🍏" }
            ].map((p, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="flex justify-between items-center p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-white/40 dark:border-slate-700/50"
              >
                <div className="flex gap-2.5 items-center">
                  <span className="text-xl">{p.icon}</span>
                  <div>
                    <span className="text-xs font-bold block text-slate-850 dark:text-slate-100">{p.name}</span>
                    <span className="text-[10px] text-emerald-500 font-bold font-mono">{p.discount}</span>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="px-3 py-1.5 bg-primary-500 text-white rounded-xl text-[10px] font-bold hover:bg-primary-600 transition cursor-pointer"
                >
                  Redeem
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
