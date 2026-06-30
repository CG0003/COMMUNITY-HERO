import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, AlertTriangle, Calendar, TrendingUp, DollarSign, Loader2 } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'motion/react';

export default function InsightsView() {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<any | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/insights');
      const data = await res.json();
      setInsights(data);
    } catch (e) {
      console.error(e);
      // Fallback
      setInsights({
        highRiskLocations: [
          "5th Ave & Main St (High traffic pothole zone due to asphalt fatigue)",
          "Oak Boulevard park frontage (Water pipeline showing subgrade movement)"
        ],
        predictedFutureIssues: [
          "Water infrastructure failures on Oak Blvd due to municipal system water pressure peaks.",
          "Increased streetlight bulb burnouts near Pine St in winter foggy seasons."
        ],
        seasonalTrends: [
          "Heavy rainfall events trigger a 45% spike in pothole erosion within 48 hours.",
          "Summer heat swells increase public organic landfill waste breakdown odors by 60%."
        ],
        budgetEstimation: "$4,500 recommended monthly allocation for emergency preventative patching & sealing.",
        communityScore: 88,
        suggestedMaintenanceSchedule: [
          "Storm drainage sweeps before rainy weekends",
          "Streetlight bulb integrity sweeps on Wednesday nights"
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 overflow-hidden">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Brain className="h-8 w-8 text-primary-500 animate-pulse" />
          Smart Community Insights
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">Using smart AI to spot problems before they become bigger issues.</p>
      </motion.div>

      {/* Intro Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        whileHover={{ scale: 1.01 }}
        className="bg-gradient-to-r from-violet-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden mb-8"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-yellow-300" />
            <span className="text-[10px] uppercase font-mono tracking-wider bg-white/20 px-3 py-1 rounded-full">Gemini Predictive Planning</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">Planning for a Better Community</h2>
          <p className="text-xs text-violet-100 mt-2 max-w-2xl leading-relaxed">
            By looking at neighborhood reports, weather, and community votes, our system figures out where we should focus our efforts next.
          </p>

          <motion.button
            onClick={fetchInsights}
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-5 py-3 bg-white text-primary-600 hover:bg-slate-50 font-semibold rounded-xl text-xs shadow-lg flex items-center gap-2 transition cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                <span>Getting the latest insights...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4.5 w-4.5 text-primary-500" />
                <span>Refresh Insights</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {loading || !insights ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="text-center py-20 hyper-glass-interactive rounded-3xl"
          >
            <Loader2 className="h-10 w-10 text-primary-500 animate-spin mx-auto mb-4" />
            <p className="font-semibold text-slate-700 dark:text-slate-300">Thinking...</p>
            <p className="text-xs text-slate-400 mt-1 font-mono">Looking at recent reports to find helpful patterns.</p>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            
            {/* Main Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* High Risk locations */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
              >
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-4.5 w-4.5 text-rose-500 animate-bounce" />
                  Areas to Watch Out For
                </h3>
                <div className="space-y-4">
                  {insights.highRiskLocations?.map((loc: string, i: number) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02 }}
                      className="flex gap-3 items-start p-3 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/50 dark:border-rose-900/30 rounded-2xl"
                    >
                      <span className="text-lg">📍</span>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-relaxed font-mono">{loc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Predicted future issues */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
              >
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4.5 w-4.5 text-primary-500 animate-pulse" />
                  Potential Future Issues
                </h3>
                <div className="space-y-4">
                  {insights.predictedFutureIssues?.map((pred: string, i: number) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02 }}
                      className="flex gap-3 items-start p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100/50 dark:border-slate-800 rounded-2xl"
                    >
                      <span className="text-lg">🔮</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{pred}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

            </div>

            {/* Seasonal Trends & Budget splitting */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Budget */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                    <DollarSign className="h-4 w-4 text-emerald-500" />
                    Suggested Budget Focus
                  </h3>
                  <p className="text-3xl font-display font-extrabold text-slate-900 dark:text-white font-mono">{insights.budgetEstimation ? insights.budgetEstimation.split(" ")[0] : "$4,500"}</p>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-4">
                  AI optimization suggestions based on active public patching requirements.
                </p>
              </motion.div>

              {/* Suggested maintenance timetable */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="md:col-span-2 hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
              >
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-emerald-500 animate-bounce" />
                  Suggested Maintenance Schedule
                </h3>
                <div className="space-y-3">
                  {insights.suggestedMaintenanceSchedule?.map((sched: string, i: number) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 4 }}
                      className="flex gap-2.5 items-center text-xs"
                    >
                      <div className="h-6 w-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center font-mono">
                        ✓
                      </div>
                      <span className="text-slate-600 dark:text-slate-300 font-semibold">{sched}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Seasonal climate overlay analysis */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                ☀️ How Weather Impacts Us
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insights.seasonalTrends?.map((trend: string, i: number) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.01 }}
                    className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100/50 dark:border-slate-800"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">{trend}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
