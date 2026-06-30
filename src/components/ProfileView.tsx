import React, { useState } from 'react';
import { User, Award, History, Settings, ShieldCheck, Mail, Key, Globe, Eye } from 'lucide-react';

interface ProfileViewProps {
  userName: string;
  setUserName: (name: string) => void;
  userPoints: number;
  userLevel: number;
}

export default function ProfileView({
  userName,
  setUserName,
  userPoints,
  userLevel,
}: ProfileViewProps) {
  const [profileName, setProfileName] = useState(userName);
  const [email, setEmail] = useState('cgeniyan@gmail.com');
  const [prefLanguage, setPrefLanguage] = useState('English');
  const [notifPref, setNotifPref] = useState('Email + Push');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(profileName);
    alert("Profile settings saved successfully!");
  };

  const activityLogs = [
    { type: 'Reported', text: "Deep Double Pothole on Main Street", date: "3 days ago" },
    { type: 'Verified', text: "Vouched Water Line Leak on Oak Boulevard", date: "4 days ago" },
    { type: 'Redeemed', text: "Redeemed Organic Coffee Voucher for 150 points", date: "5 days ago" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">My Profile & Settings</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Update your details, choose how you want to be notified, and see your past activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Reputation Info */}
        <div className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm text-center">
          <div className="h-20 w-20 rounded-full bg-primary-500 text-white font-extrabold text-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/10">
            {profileName.substring(0, 2).toUpperCase()}
          </div>
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">{profileName}</h2>
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mt-1">Level {userLevel} Guardian</span>

          <div className="my-5 border-y border-white/40 dark:border-slate-700/50/80 py-4 grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono">My Points</span>
              <p className="text-xl font-bold text-primary-500 mt-0.5">{userPoints} pts</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono">Quests Finished</span>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-0.5">3 / 5</p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-left text-slate-600 dark:text-slate-300">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">My Badges</span>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/30 text-blue-600 rounded-lg font-semibold border border-blue-100/50">🛠️ Pothole Patrol</span>
              <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 rounded-lg font-semibold border border-emerald-100/50">👁️ Eagle Eye</span>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Profile & Languages */}
        <div className="md:col-span-2 space-y-6">
          <div className="hyper-glass-interactive rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-slate-700/50 shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <Settings className="h-5 w-5 text-primary-500" />
              Account Details
            </h3>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Language</label>
                  <select
                    value={prefLanguage}
                    onChange={(e) => setPrefLanguage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Español (Spanish)</option>
                    <option value="Tagalog">Tagalog (Filipino)</option>
                    <option value="French">Français (French)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Notifications</label>
                  <select
                    value={notifPref}
                    onChange={(e) => setNotifPref(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-xs bg-slate-50 dark:bg-slate-850 focus:outline-none"
                  >
                    <option value="Email + Push">Email + Mobile Push Notifications</option>
                    <option value="Only Email">Only Email Alerts</option>
                    <option value="Muted">Don't send me notifications</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/40 dark:border-slate-700/50/80 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          {/* Activity Logs history cards */}
          <div className="hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
              <History className="h-4.5 w-4.5 text-primary-500" />
              My Activity
            </h3>

            <div className="space-y-3.5 text-xs">
              {activityLogs.map((log, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100/50">
                  <div className="flex gap-2.5 items-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      log.type === 'Reported' ? 'bg-primary-500 text-white' : (log.type === 'Verified' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white')
                    }`}>
                      {log.type}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{log.text}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{log.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
