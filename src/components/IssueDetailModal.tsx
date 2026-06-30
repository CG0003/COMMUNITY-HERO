import React, { useState } from 'react';
import { Issue } from '../types';
import { X, ThumbsUp, ThumbsDown, Send, Clock, User, CheckCircle2, ShieldAlert } from 'lucide-react';

interface IssueDetailModalProps {
  issue: Issue;
  onClose: () => void;
  onVote: (id: string, type: 'up' | 'down') => void;
  onComment: (id: string, comment: string) => void;
}

export default function IssueDetailModal({
  issue,
  onClose,
  onVote,
  onComment,
}: IssueDetailModalProps) {
  const [newComment, setNewComment] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment(issue.id, newComment);
      setNewComment('');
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
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="hyper-glass-interactive rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-white/40 dark:border-slate-700/50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-white/40 dark:border-slate-700/50 flex justify-between items-center shrink-0">
          <div>
            <span className="text-[10px] font-bold text-primary-500 uppercase font-mono">{issue.category}</span>
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mt-0.5">{issue.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Main Visual Image details */}
          {issue.imageUrl && (
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-slate-50 relative shrink-0">
              <img src={issue.imageUrl} className="w-full h-full object-cover" />
              <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${getStatusBadgeClass(issue.status)} shadow-lg`}>
                {issue.status}
              </span>
            </div>
          )}

          {/* Description */}
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Citizen Statement</span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mt-1">{issue.description}</p>
            <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 font-semibold">
              <User className="h-3 w-3" />
              <span>Reported by: {issue.reporterName}</span>
              <span>•</span>
              <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* AI Copilot Suggestion Box */}
          {issue.aiSummary && (
            <div className="p-4 bg-violet-50/60 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900/30 rounded-2xl">
              <span className="text-[10px] font-bold text-violet-700 dark:text-violet-400 font-mono tracking-wider uppercase block">Gemini AI Audit summary</span>
              <p className="text-xs text-violet-600 dark:text-violet-300 mt-1.5 leading-relaxed">{issue.aiSummary}</p>
              
              <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-violet-100/30 text-[10px] text-slate-500">
                <div>
                  <span className="block text-slate-400 font-semibold">ESTIMATED REPAIR TIMEFRAME</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">{issue.estimatedRepairTime || "3 days"}</p>
                </div>
                <div>
                  <span className="block text-slate-400 font-semibold">ESCALATION THREAT LOG</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">{issue.escalationRisk || "High Risk"}</p>
                </div>
              </div>
            </div>
          )}

          {/* Live Progress Pipeline Timeline */}
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block mb-3">Live Repair Dispatch Timeline</span>
            <div className="space-y-4">
              {issue.timeline.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-4 w-4 rounded-full bg-primary-500 flex items-center justify-center text-white ring-4 ring-primary-500/10 shrink-0">
                      <Clock className="h-2 w-2" />
                    </div>
                    {index < issue.timeline.length - 1 && (
                      <div className="w-0.5 bg-slate-200 dark:bg-slate-800 grow my-1" />
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 block">{item.status}</span>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{item.note}</p>
                    <span className="text-[9px] text-slate-400 font-mono block mt-1">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comments list */}
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block mb-3">Comments ({issue.comments.length})</span>
            <div className="space-y-3">
              {issue.comments.length === 0 ? (
                <p className="text-[11px] text-slate-400">No comments posted yet. Be the first to start the civic conversation!</p>
              ) : (
                issue.comments.map((comment) => (
                  <div key={comment.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100/50">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <User className="h-2.5 w-2.5" />
                        {comment.userName}
                      </span>
                      <span>{new Date(comment.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{comment.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Write comment form */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Post a helpful suggestion or query..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
            >
              <Send className="h-3 w-3" />
              <span>Post</span>
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
