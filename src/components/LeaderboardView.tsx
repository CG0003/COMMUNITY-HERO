import React from 'react';
import { Trophy, Award, Target, Medal, CheckCircle } from 'lucide-react';
import { motion, Variants } from 'motion/react';

interface LeaderboardViewProps {
  userPoints: number;
  userLevel: number;
}

export default function LeaderboardView({ userPoints, userLevel }: LeaderboardViewProps) {
  const rankScores = [
    { rank: 1, name: "David Kim", points: 1250, level: 6, role: "Neighborhood Guardian", badges: ["Pothole Patrol", "Eagle Eye", "Community Core"], reports: 15, verifications: 32 },
    { rank: 2, name: "Raymond Sterling", points: 980, level: 5, role: "Active Sentinel", badges: ["Hydrologic", "Eagle Eye"], reports: 9, verifications: 22 },
    { rank: 3, name: "Elena Rostova", points: 760, level: 4, role: "Civic Hero", badges: ["Clean Street Pro"], reports: 7, verifications: 15 },
    { rank: 4, name: "Marcus Vance", points: 450, level: 3, role: "Local Scout", badges: ["First Responder"], reports: 4, verifications: 8 },
    { rank: 5, name: "Sarah Jenkins", points: 280, level: 2, role: "Helper", badges: [], reports: 2, verifications: 5 }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  const podiumVariants = (delay: number): Variants => ({
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 14, delay }
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 overflow-hidden">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Trophy className="h-8 w-8 text-amber-500 animate-pulse" />
          Reputation Leaderboard
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">Earn points and badges for making our community a better place to live.</p>
      </motion.div>

      {/* Hero Podium - Top 3 Citizens */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 items-end">
        {/* Rank 2 (Silver) */}
        <motion.div 
          variants={podiumVariants(0.15)}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm text-center md:order-1 order-2 relative"
        >
          <Medal className="h-8 w-8 text-slate-400 mx-auto mb-2" />
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">{rankScores[1].name}</h3>
          <p className="text-xs text-slate-400">{rankScores[1].role}</p>
          <div className="bg-slate-100 dark:bg-slate-800 py-1.5 px-4 rounded-full w-fit mx-auto mt-3 font-bold text-slate-700 dark:text-slate-200 text-xs font-mono">
            🥈 {rankScores[1].points} PTS
          </div>
        </motion.div>

        {/* Rank 1 (Gold - Larger) */}
        <motion.div 
          variants={podiumVariants(0)}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/20 dark:to-slate-900 rounded-3xl p-8 border-2 border-amber-300 dark:border-amber-900 shadow-md text-center md:order-2 order-1 relative md:scale-105"
        >
          <Trophy className="h-12 w-12 text-amber-500 mx-auto mb-2 animate-bounce" />
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">{rankScores[0].name}</h3>
          <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">{rankScores[0].role}</p>
          <div className="bg-amber-500 text-white py-2 px-6 rounded-full w-fit mx-auto mt-4 font-extrabold text-sm shadow-md shadow-amber-500/10 font-mono">
            🥇 {rankScores[0].points} PTS
          </div>
        </motion.div>

        {/* Rank 3 (Bronze) */}
        <motion.div 
          variants={podiumVariants(0.3)}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm text-center md:order-3 order-3 relative"
        >
          <Medal className="h-8 w-8 text-amber-700 mx-auto mb-2" />
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">{rankScores[2].name}</h3>
          <p className="text-xs text-slate-400">{rankScores[2].role}</p>
          <div className="bg-slate-100 dark:bg-slate-800 py-1.5 px-4 rounded-full w-fit mx-auto mt-3 font-bold text-slate-700 dark:text-slate-200 text-xs font-mono">
            🥉 {rankScores[2].points} PTS
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Leaderboard Table */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
        >
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-1.5">
            <Trophy className="h-4.5 w-4.5 text-primary-500 animate-pulse" />
            Community Standings
          </h3>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {rankScores.map((score) => (
              <motion.div 
                key={score.rank} 
                variants={itemVariants}
                whileHover={{ x: 4 }}
                className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-white/40 dark:border-slate-700/50 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-slate-400 font-mono w-5 text-center">#{score.rank}</span>
                  <div>
                    <span className="text-sm font-bold text-slate-800 dark:text-white block">{score.name}</span>
                    <span className="text-[10px] text-slate-400">{score.role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-primary-500 block">{score.points} PTS</span>
                    <span className="text-[9px] text-slate-400 block font-mono">{score.reports} Reports • {score.verifications} Vouched</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Quests and Badges Widget */}
        <div className="space-y-6">
          {/* Active Quests */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
          >
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
              <Target className="h-4.5 w-4.5 text-primary-500 animate-spin-slow" />
              Ways to help out
            </h3>

            <div className="space-y-4">
              {[
                { title: "First Audit", desc: "Confirm one pothole report to help the city fix it faster.", reward: "+50 pts", progress: "100%", done: true },
                { title: "Flood Watch", desc: "Keep an eye out and report any water leaks nearby.", reward: "+100 pts", progress: "0%", done: false },
                { title: "Civic Commenter", desc: "Leave 3 helpful comments on issues your neighbors reported.", reward: "+40 pts", progress: "66%", done: false }
              ].map((q, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.02 }}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-white/40 dark:border-slate-700/50"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <div>
                      <span className="text-xs font-bold block text-slate-850 dark:text-slate-100">{q.title}</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">{q.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-500 font-mono">{q.reward}</span>
                  </div>
                  <div className="flex justify-between items-center mt-3 text-[10px] text-slate-400 font-mono">
                    <span className={q.done ? "text-emerald-500 font-bold flex items-center gap-0.5" : ""}>
                      {q.done ? <CheckCircle className="h-3 w-3" /> : "Progress"} {q.progress}
                    </span>
                    <span className="opacity-80">Claimable</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Sponsoring badges */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
          >
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
              <Award className="h-4.5 w-4.5 text-emerald-500" />
              Badges you can earn
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              {[
                { name: "Pothole Patrol", icon: "🛠️", desc: "Reported 5 road issues" },
                { name: "Water Watcher", icon: "💧", desc: "3 water leakages reported" },
                { name: "Clean Street", icon: "🧹", desc: "4 garbage overflows cleared" },
                { name: "First Responder", icon: "⚡", desc: "First to flag critical report" }
              ].map((badge, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ scale: 1.05, rotate: [0, 3, -3, 0] }}
                  className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100/50 dark:border-slate-800/50 text-center"
                >
                  <span className="text-2xl block mb-1">{badge.icon}</span>
                  <span className="text-[10px] font-bold block truncate text-slate-800 dark:text-slate-200">{badge.name}</span>
                  <p className="text-[9px] text-slate-400 mt-0.5">{badge.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
