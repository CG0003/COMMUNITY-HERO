import React, { useState } from 'react';
import { Issue } from '../types';
import { AlertTriangle, MapPin, ThumbsUp, ThumbsDown, Eye, MessageSquare, Plus, Trophy, Clock, CheckCircle2, Search, ArrowRight, ShieldAlert, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardViewProps {
  issues: Issue[];
  setTab: (tab: string) => void;
  onVote: (id: string, type: 'up' | 'down') => void;
  onVerify: (id: string, type: 'confirm' | 'reject', comment: string) => void;
  onComment: (id: string, comment: string) => void;
  userName: string;
  setSelectedIssueForDetail: (issue: Issue | null) => void;
}

export default function DashboardView({
  issues,
  setTab,
  onVote,
  onVerify,
  onComment,
  userName,
  setSelectedIssueForDetail,
}: DashboardViewProps) {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Verification modal state
  const [verifyingIssueId, setVerifyingIssueId] = useState<string | null>(null);
  const [verifyType, setVerifyType] = useState<'confirm' | 'reject'>('confirm');
  const [verifyComment, setVerifyComment] = useState<string>('');

  // Local comments draft state
  const [commentsDrafts, setCommentsDrafts] = useState<Record<string, string>>({});

  // Calculations
  const resolvedCount = issues.filter(i => i.status === 'Resolved' || i.status === 'Closed').length;
  const verifiedCount = issues.filter(i => i.status === 'Verified' || i.status === 'In Progress').length;
  const activeCount = issues.length - resolvedCount;

  // Filter logic
  const filteredIssues = issues.filter(i => {
    const matchesCategory = filterCategory === 'All' || i.category === filterCategory;
    const matchesSeverity = filterSeverity === 'All' || i.severity === filterSeverity;
    const matchesSearch = i.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          i.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          i.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSeverity && matchesSearch;
  });

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyingIssueId && verifyComment.trim()) {
      onVerify(verifyingIssueId, verifyType, verifyComment);
      setVerifyComment('');
      setVerifyingIssueId(null);
    }
  };

  const handleCommentSubmit = (issueId: string) => {
    const text = commentsDrafts[issueId];
    if (text && text.trim()) {
      onComment(issueId, text);
      setCommentsDrafts({ ...commentsDrafts, [issueId]: '' });
    }
  };

  const getSeverityBadgeClass = (sev: string) => {
    switch (sev) {
      case 'Critical': return 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200';
      case 'High': return 'bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200';
    }
  };

  const getSeverityShadowClass = (sev: string) => {
    switch (sev) {
      case 'Critical': return 'hover:shadow-[0_30px_60px_-15px_rgba(244,63,94,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(244,63,94,0.5)]';
      case 'High': return 'hover:shadow-[0_30px_60px_-15px_rgba(249,115,22,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(249,115,22,0.5)]';
      case 'Medium': return 'hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.5)]';
      default: return 'hover:shadow-[0_30px_60px_-15px_rgba(100,116,139,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(100,116,139,0.5)]';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-emerald-500 text-white';
      case 'In Progress': return 'bg-primary-500 text-white';
      case 'Verified': return 'bg-teal-500 text-white';
      case 'Under Review': return 'bg-violet-500 text-white';
      default: return 'bg-slate-400 text-white';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden mb-8">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold">Welcome back, {userName}!</h1>
            <p className="text-primary-100 text-xs sm:text-sm mt-1 max-w-xl">
              Thanks for looking out for our neighborhood! Today, 5 local crews are out making things better based on your reports.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setTab('report')}
              className="px-6 py-3.5 bg-emerald-500 text-white font-semibold rounded-2xl shadow-lg hover:bg-emerald-600 transition flex items-center gap-2 text-sm cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              Report an Issue
            </button>
            <a
              href="/api/export/resolved"
              download="solved_problems.csv"
              className="px-6 py-3.5 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-2xl shadow-lg transition flex items-center gap-2 text-sm cursor-pointer backdrop-blur-sm border border-white/20"
            >
              <Download className="h-4.5 w-4.5" />
              Export Solved Problems
            </a>
          </div>
        </div>
      </div>

      {/* Community Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {[
          { label: "Needs Fixing", value: activeCount, color: "text-amber-500", glow: "hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.5)]", desc: "Waiting for a city crew", icon: <AlertTriangle className="h-6 w-6" /> },
          { label: "Verified by Neighbors", value: verifiedCount, color: "text-teal-500", glow: "hover:shadow-[0_30px_60px_-15px_rgba(20,184,166,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(20,184,166,0.5)]", desc: "Double-checked by the community", icon: <CheckCircle2 className="h-6 w-6" /> },
          { label: "Fixed!", value: resolvedCount, color: "text-emerald-500", glow: "hover:shadow-[0_30px_60px_-15px_rgba(16,185,129,0.3)] dark:hover:shadow-[0_30px_60px_-15px_rgba(16,185,129,0.5)]", desc: "Problems solved this month", icon: <Trophy className="h-6 w-6" /> }

        ].map((item, idx) => {
          const floatClass = idx % 3 === 0 ? 'animate-float' : idx % 3 === 1 ? 'animate-float-alt' : 'animate-float-fast';
          return (
          <div key={idx} className={floatClass}>
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.08 }}
              className={`hyper-glass transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] ${item.glow} active:translate-y-0 active:scale-[0.99] active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] dark:active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.3)] hover:bg-white/80 dark:hover:bg-slate-900/80 rounded-3xl p-6 border border-white/40 dark:border-slate-700/50/80 shadow-sm flex gap-4 transition-shadow cursor-pointer h-full`}
            >
              <div className={`p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl h-fit ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider font-mono">{item.label}</span>
                <p className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mt-1">{item.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
              </div>
            </motion.div>
          </div>
        )})}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Issues List Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filter Bar */}
          <div className="hyper-glass-interactive p-4 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-sm flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search reported issues (e.g., Pine Street, Pothole)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/40 dark:border-slate-700 text-xs font-semibold"
              >
                <option value="All">All Categories</option>
                <option value="Road Damage">Road Damage</option>
                <option value="Water Leakage">Water Leakage</option>
                <option value="Garbage Overflow">Garbage Overflow</option>
                <option value="Streetlight">Streetlight</option>
                <option value="Public Infrastructure">Public Infrastructure</option>
                <option value="Sewage">Sewage</option>
                <option value="Traffic Signal">Traffic Signal</option>
              </select>

              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/40 dark:border-slate-700 text-xs font-semibold"
              >
                <option value="All">All Severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          {/* Issues list */}
          <motion.div className="space-y-6" layout="position">
            <AnimatePresence mode="popLayout">
              {filteredIssues.length === 0 ? (
                <motion.div 
                  key="empty-state"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="hyper-glass-interactive p-12 rounded-3xl border border-white/40 dark:border-slate-700/50 text-center"
                >
                  <AlertTriangle className="h-10 w-10 text-slate-400 mx-auto mb-3" />
                  <p className="font-semibold text-slate-700 dark:text-slate-300">No issues match filters</p>
                  <p className="text-xs text-slate-400 mt-1">Try resetting the category filter or searching for a different area.</p>
                </motion.div>
              ) : (
                filteredIssues.map((issue) => (
                  <motion.div 
                    key={issue.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -15 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 1,
                      layout: { type: "spring", stiffness: 350, damping: 33 }
                    }}
                    whileHover={{ y: -4 }}
                    className={`hyper-glass transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] ${getSeverityShadowClass(issue.severity)} active:translate-y-0 active:scale-[0.99] active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] dark:active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.3)] hover:bg-white/80 dark:hover:bg-slate-900/80 rounded-3xl overflow-hidden border border-white/40 dark:border-slate-700/50 shadow-sm transition-all duration-300`}
                  >
                    <div className="p-5 flex flex-col sm:flex-row gap-5">
                      {/* Left: Image */}
                      {issue.imageUrl && (
                        <div className="w-full sm:w-44 h-32 rounded-2xl overflow-hidden bg-slate-100 relative shrink-0">
                          <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
                          <span className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold ${getStatusBadgeClass(issue.status)}`}>
                            {issue.status}
                          </span>
                        </div>
                      )}

                      {/* Right: Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 text-[10px] font-bold tracking-wider uppercase border border-primary-100 dark:border-primary-900/50 font-mono">
                            {issue.category}
                          </span>
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold border font-mono ${getSeverityBadgeClass(issue.severity)}`}>
                            {issue.severity}
                          </span>
                          {issue.isFake && (
                            <span className="px-2 py-1 rounded-lg bg-rose-500 text-white text-[10px] font-bold font-mono">
                              ⚠️ Flagged Inaccurate
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 cursor-pointer hover:text-primary-500 transition line-clamp-1" onClick={() => setSelectedIssueForDetail(issue)}>
                          {issue.title}
                        </h3>

                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {issue.description}
                        </p>

                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-3 font-mono">
                          <MapPin className="h-3 w-3 text-primary-500" />
                          <span className="truncate">{issue.address}</span>
                        </div>
                      </div>
                    </div>

                    {/* AI Copilot Suggestion Box */}
                    {issue.aiSummary && (
                      <div className="mx-5 mb-4 p-3.5 bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-indigo-950/20 dark:to-violet-950/20 rounded-2xl border border-violet-100/50 dark:border-violet-900/30 flex gap-2.5 items-start">
                        <div className="bg-violet-100 dark:bg-violet-900/40 p-1.5 rounded-lg text-violet-600 dark:text-violet-400 h-fit shrink-0">
                          <i className="fas fa-brain text-xs"></i>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-violet-700 dark:text-violet-400 tracking-wider uppercase font-mono">Smart Summary</p>
                          <p className="text-[11px] text-violet-600/90 dark:text-violet-300 mt-0.5 leading-relaxed">{issue.aiSummary}</p>
                          {issue.temporarySafetyMeasures && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {issue.temporarySafetyMeasures.map((measure, i) => (
                                <span key={i} className="text-[10px] px-2 py-0.5 bg-violet-100/60 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-md font-mono">
                                  🛡️ {measure}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Footer Interactive bar */}
                    <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-t border-white/40 dark:border-slate-700/50/80 flex flex-wrap gap-4 justify-between items-center text-xs text-slate-500">
                      <div className="flex gap-4">
                        {/* Upvote button */}
                        <button
                          onClick={() => onVote(issue.id, 'up')}
                          className="flex items-center gap-1.5 hover:text-primary-500 transition font-semibold cursor-pointer"
                        >
                          <ThumbsUp className="h-3.5 w-3.5 text-primary-500" />
                          <span>{issue.upvotes}</span>
                        </button>

                        {/* Comment counter trigger */}
                        <button 
                          onClick={() => setSelectedIssueForDetail(issue)}
                          className="flex items-center gap-1.5 hover:text-primary-500 transition font-semibold cursor-pointer"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{issue.comments.length} Comments</span>
                        </button>

                        {/* Verification Badge */}
                        <span className="flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold font-mono">
                          <CheckCircle2 className="h-3 w-3" />
                          {issue.verifications.length} Verifications
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setVerifyingIssueId(issue.id);
                            setVerifyType('confirm');
                          }}
                          className="px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-emerald-500 hover:text-white rounded-xl transition text-xs border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          ✅ Confirm It's Real
                        </button>

                        <button
                          onClick={() => setSelectedIssueForDetail(issue)}
                          className="px-3 py-1.5 bg-primary-500 text-white rounded-xl text-xs font-semibold hover:bg-primary-600 transition flex items-center gap-1 cursor-pointer"
                        >
                          View Details
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Sidebar Widgets Column */}
        <div className="space-y-6">
          {/* Quick Info & Guidelines */}
          <div className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Neighborhood Heroes
            </h3>
            <p className="text-xs text-slate-400 mt-1">The neighbors who help out the most.</p>

            <div className="space-y-3.5 mt-5">
              {[
                { name: "David Kim", level: 6, points: 1250, avatar: "DK" },
                { name: "Raymond Sterling", level: 5, points: 980, avatar: "RS" },
                { name: "Elena Rostova", level: 4, points: 760, avatar: "ER" }
              ].map((user, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">#{idx + 1}</span>
                    <div className="h-8 w-8 rounded-full bg-primary-500/10 text-primary-500 font-bold flex items-center justify-center text-xs">
                      {user.avatar}
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-slate-800 dark:text-slate-200">{user.name}</span>
                      <span className="text-[9px] text-slate-400 font-mono">Level {user.level} Guardian</span>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-primary-500">{user.points} pts</span>
                </div>
              ))}
            </div>

            <button onClick={() => setTab('leaderboard')} className="w-full text-center text-xs font-semibold text-primary-500 hover:underline mt-5 block cursor-pointer">
              View All Standings →
            </button>
          </div>

          {/* Gamified Challenge Box */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#ffffff22,transparent)]" />
            <span className="text-[9px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full text-slate-100">This Week's Challenge</span>
            <h3 className="text-lg font-display font-bold mt-3">Pothole Patrol</h3>
            <p className="text-xs text-emerald-50 mt-1 leading-relaxed">
              Help us confirm 3 road damage reports with photos and comments by Sunday night to earn a badge and 150 points!
            </p>
            <div className="mt-4 bg-white/10 rounded-full h-1.5 w-full overflow-hidden">
              <div className="bg-white h-full rounded-full" style={{ width: "66%" }} />
            </div>
            <span className="text-[10px] text-emerald-100 font-mono mt-1 block text-right">2 / 3 Completed</span>
          </div>

          {/* Real-time feed of resolutions */}
          <div className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Clock className="h-4.5 w-4.5 text-primary-500" />
              Recent City Updates
            </h3>
            <div className="space-y-4 mt-4">
              {[
                { label: "Waste Management dispatched", text: "Bin pickup assigned on Central Park East Entrance", time: "10 mins ago" },
                { label: "Electrical repair scheduled", text: "Pine St & 14th St lamp replacement scheduled", time: "1 hr ago" },
                { label: "New Water Board deployment", text: "Oak Blvd pipeline check initialized", time: "3 hrs ago" }
              ].map((feed, idx) => (
                <div key={idx} className="border-l-2 border-primary-500/30 pl-3">
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block">{feed.label}</span>
                  <p className="text-[10px] text-slate-400">{feed.text}</p>
                  <span className="text-[9px] text-slate-400 font-mono">{feed.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verify Issue Modal */}
      {verifyingIssueId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="hyper-glass-interactive rounded-3xl max-w-md w-full p-6 border border-white/40 dark:border-slate-700/50 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">Help Verify This</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Help out your neighbors and the city. Is this report accurate and real?
            </p>

            <form onSubmit={handleVerifySubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1.5 uppercase">Your Verdict</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVerifyType('confirm')}
                    className={`p-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      verifyType === 'confirm'
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    👍 Yes, it's real
                  </button>
                  <button
                    type="button"
                    onClick={() => setVerifyType('reject')}
                    className={`p-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      verifyType === 'reject'
                        ? 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/10'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    👎 No, it's fake or spam
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1 uppercase">Add a Comment</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell us what you saw when you passed by..."
                  value={verifyComment}
                  onChange={(e) => setVerifyComment(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 p-3 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setVerifyingIssueId(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-xs font-semibold shadow-md transition cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
