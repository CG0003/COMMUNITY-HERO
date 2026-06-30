import React, { useState } from 'react';
import { Issue } from '../types';
import { ShieldCheck, Trash2, ArrowRight, CheckCircle2, AlertTriangle, Hammer, HelpCircle, Loader2, Lock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AdminNatureBackground from './AdminNatureBackground';

interface AdminPanelProps {
  issues: Issue[];
  onUpdateStatus: (id: string, status: Issue['status'], note?: string, assignedDept?: string) => void;
  onDeleteIssue: (id: string) => void;
}

export default function AdminPanel({
  issues,
  onUpdateStatus,
  onDeleteIssue,
}: AdminPanelProps) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [statusVal, setStatusVal] = useState<Issue['status']>('Pending');
  const [deptVal, setDeptVal] = useState('');
  const [noteVal, setNoteVal] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const selectedIssue = issues.find(i => i.id === selectedIssueId);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIssueId) {
      setIsUpdating(true);
      await new Promise(r => setTimeout(r, 800)); // smooth UI feel
      onUpdateStatus(selectedIssueId, statusVal, noteVal, deptVal);
      setIsUpdating(false);
      setNoteVal('');
      setSelectedIssueId(null);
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

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    await new Promise(r => setTimeout(r, 1200)); // Cinematic smooth delay
    if (adminId === 'admin' && adminPassword === 'admin123') {
      setIsAdminAuthenticated(true);
    } else {
      setAuthError('Invalid credentials. (Hint: admin / admin123)');
    }
    setAuthLoading(false);
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 relative overflow-hidden">
        <AdminNatureBackground />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="hyper-glass border border-white/40 dark:border-slate-700/50 shadow-2xl rounded-[2.5rem] p-8 sm:p-12 w-full max-w-md relative z-10"
        >
          <div className="flex flex-col items-center mb-8">
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="h-16 w-16 bg-gradient-to-tr from-slate-800 to-slate-950 dark:from-slate-700 dark:to-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl"
            >
              <ShieldCheck className="h-8 w-8 text-primary-400" />
            </motion.div>
            <h2 className="text-3xl font-display font-black text-slate-900 dark:text-white text-center">Admin Portal</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-center text-sm font-medium">Authorized personnel only</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-5">
            <div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <User className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Admin ID"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
            </div>
            <div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
            </div>
            
            <AnimatePresence>
              {authError && (
                <motion.p 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-rose-500 text-xs font-bold text-center"
                >
                  {authError}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full relative group overflow-hidden bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-2xl font-bold shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-primary-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center gap-2">
                {authLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Access System
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8"
    >
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <ShieldCheck className="h-8 w-8 text-rose-500" />
          City Operations Desk
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Here's what neighbors are reporting. Assign teams to fix them or clear out spam.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Reports list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-2">What Needs Fixing ({issues.length})</h3>
          
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {issues.map(issue => (
              <div
                key={issue.id}
                onClick={() => {
                  setSelectedIssueId(issue.id);
                  setStatusVal(issue.status);
                  setDeptVal(issue.assignedDepartment || '');
                }}
                className={`p-4 rounded-2xl border transition cursor-pointer text-xs flex gap-4 ${
                  selectedIssueId === issue.id
                    ? 'bg-rose-50/50 border-rose-500 dark:bg-rose-950/20'
                    : 'hyper-glass-interactive border-white/40 dark:border-slate-700/50 hover:border-slate-300'
                }`}
              >
                {issue.imageUrl && (
                  <div className="h-16 w-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img src={issue.imageUrl} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-900 dark:text-white truncate">{issue.title}</h4>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${getStatusBadgeClass(issue.status)}`}>
                      {issue.status}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 truncate">{issue.description}</p>
                  <div className="flex gap-4 items-center mt-2.5 text-[10px] text-slate-400 font-mono">
                    <span>Department: <strong className="text-slate-700 dark:text-slate-200">{issue.assignedDepartment || "None"}</strong></span>
                    {issue.isFake && <span className="text-rose-500 font-bold">⚠️ Flagged Spam</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Administration Actions Panel */}
        <div className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm h-fit">
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">Assign a Repair Team</h3>

          {selectedIssue ? (
            <form onSubmit={handleUpdate} className="space-y-5">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-white/40 dark:border-slate-700/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Selected Report</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 block truncate">{selectedIssue.title}</span>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">{selectedIssue.address}</p>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Which team should go?</label>
                <select
                  value={deptVal}
                  onChange={(e) => setDeptVal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                >
                  <option value="">-- Assign Agency --</option>
                  <option value="Road Maintenance Department">Road Maintenance Department</option>
                  <option value="Water & Sewerage Department">Water & Sewerage Department</option>
                  <option value="Waste Management Department">Waste Management Department</option>
                  <option value="Electrical Grid Department">Electrical Grid Department</option>
                  <option value="Parks & Recreation Department">Parks & Recreation Department</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Current Status</label>
                <select
                  value={statusVal}
                  onChange={(e) => setStatusVal(e.target.value as Issue['status'])}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                >
                  <option value="Pending">Pending Review</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Verified">Verified Hazard</option>
                  <option value="Assigned">Assigned Contractor</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved & Closed</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Note for the team</label>
                <textarea
                  rows={3}
                  required
                  placeholder="E.g. Sent a team out to fill the pothole this afternoon..."
                  value={noteVal}
                  onChange={(e) => setNoteVal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 justify-between border-t border-white/40 dark:border-slate-700/50 pt-4">
                {/* Delete button */}
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Remove this report completely?")) {
                      onDeleteIssue(selectedIssue.id);
                      setSelectedIssueId(null);
                    }
                  }}
                  className="p-2.5 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl transition border border-rose-100 cursor-pointer"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedIssueId(null)}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
                  >
                    Cancel
                  </button>
                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-xl text-xs shadow-md shadow-rose-500/10 flex items-center gap-1.5 cursor-pointer"
                    >
                      {isUpdating ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <>
                          <Hammer className="h-3.5 w-3.5" />
                          <span>Update Report</span>
                        </>
                      )}
                    </button>
                </div>
              </div>

            </form>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <HelpCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-xs">Select a report from the list to assign a city crew and update its status.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
