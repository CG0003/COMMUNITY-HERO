import React, { useState } from 'react';
import { Menu, X, Bell, Sun, Moon, Award, ShieldAlert, ShieldCheck, Volume2, VolumeX, LogOut, Bird } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { audio } from '../utils/audio';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  userPoints: number;
  userLevel: number;
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
  onLogout?: () => void;
}

export default function Navbar({
  currentTab,
  setTab,
  darkMode,
  setDarkMode,
  userPoints,
  userLevel,
  isAdmin,
  setIsAdmin,
  onLogout
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [isMuted, setIsMuted] = useState(audio.getMuted());
  const [birds, setBirds] = useState<{id: number, top: string, delay: number, scale: number}[]>([]);

  const toggleSound = () => {
    const nextMute = audio.toggleMute();
    setIsMuted(nextMute);
    if (!nextMute) {
      audio.playToggle();
    }
  };

  const triggerBirds = () => {
    setTab('landing');
    if (!isMuted) audio.playSuccess();

    const newBirds = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      top: `${15 + Math.random() * 50}%`,
      delay: Math.random() * 0.4,
      scale: 0.6 + Math.random() * 0.6
    }));
    
    setBirds(prev => [...prev, ...newBirds]);
    
    setTimeout(() => {
      setBirds(prev => prev.filter(b => !newBirds.find(n => n.id === b.id)));
    }, 4500);
  };

  const navItems = [
    { id: 'landing', label: 'Home', icon: 'fa-home' },
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-columns' },
    { id: 'report', label: 'Report Issue', icon: 'fa-plus-circle' },
    { id: 'map', label: 'Interactive Map', icon: 'fa-map-marked-alt' },
    { id: 'analytics', label: 'Impact Dashboard', icon: 'fa-chart-bar' },
    { id: 'leaderboard', label: 'Leaderboard', icon: 'fa-trophy' },
    { id: 'insights', label: 'Predictive Insights', icon: 'fa-brain' },
    { id: 'profile', label: 'Profile', icon: 'fa-user-circle' },
    { id: 'logout', label: 'Logout', icon: 'fa-sign-out-alt' },
  ];

  const notifications = [
    { id: 1, text: "🎉 Pothole patch on Main Street completed!", time: "2 hrs ago", unread: true },
    { id: 2, text: "⚠️ New Water Leakage report verified near you", time: "1 day ago", unread: false },
    { id: 3, text: "⭐ You earned +50 points for verifying 'Oak Blvd Leak'", time: "2 days ago", unread: false }
  ];

  return (
    <>
      {/* Easter Egg Flying Birds */}
      {birds.map(bird => (
        <motion.div
          key={bird.id}
          className="fixed z-[9999] text-amber-500 pointer-events-none drop-shadow-[0_0_15px_rgba(245,158,11,1)]"
          style={{ top: bird.top }}
          initial={{ x: '-10vw', y: 0, opacity: 0 }}
          animate={{ 
            x: '110vw', 
            y: [0, -30, 0, 40, 0, -20, 0], 
            opacity: [0, 1, 1, 1, 0] 
          }}
          transition={{ 
            duration: 3.5 + Math.random(), 
            delay: bird.delay,
            ease: "easeInOut"
          }}
        >
          <Bird size={32 * bird.scale} strokeWidth={2.5} fill="currentColor" />
        </motion.div>
      ))}

    <motion.nav 
      initial={{ x: -50, opacity: 0, scale: 0.95 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 15 }}
      className={`lg:sticky lg:top-0 z-50 transition-all duration-500 backdrop-blur-2xl flex flex-col justify-between 
        lg:w-64 lg:h-screen lg:rounded-none lg:border-r lg:border-b-0
        mx-4 lg:mx-0 mt-4 lg:mt-0 rounded-[2.5rem] border
        ${
        currentTab === 'landing' 
          ? 'bg-black/20 border-white/10 text-white lg:shadow-[4px_0_24px_rgba(0,0,0,0.2)]' 
          : 'glass shadow-[0_8px_30px_rgb(0,0,0,0.08)] lg:shadow-[4px_0_24px_rgba(0,0,0,0.08)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.3)] border-slate-200/60 dark:border-slate-700/60 bg-white/70 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100'
      }`}
    >
      <div className="w-full px-4 lg:px-6 lg:py-8 flex flex-col h-full pointer-events-auto">
        {/* Mobile Header (Horizontal) & Desktop Header (Vertical) */}
        <div className="flex items-center justify-between lg:flex-col lg:items-start lg:gap-8 h-16 lg:h-auto">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={triggerBirds}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div 
              className="bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 text-white p-2.5 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30 relative overflow-hidden shrink-0"
              whileHover={{ rotate: 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/40"
                initial={{ x: '-100%', skewX: -15 }}
                animate={{ x: '200%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", repeatDelay: 3 }}
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="relative z-10"
              >
                <ShieldCheck className="h-6 w-6 drop-shadow-md" strokeWidth={2.5} />
              </motion.div>
            </motion.div>
            <div className="flex flex-col justify-center overflow-hidden">
              <motion.span 
                className="font-display font-black text-lg lg:text-xl tracking-tight bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent whitespace-nowrap leading-tight drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              >
                Neighborhood
              </motion.span>
              <p className={`text-[9px] font-bold tracking-widest uppercase hidden sm:block font-mono mt-0.5 truncate ${
                currentTab === 'landing' ? 'text-amber-200/90' : 'text-amber-600/80 dark:text-amber-400/80'
              }`}>
                Community Hub
              </p>
            </div>
          </motion.div>
 
          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-1">
            <button
              onClick={toggleSound}
              className="p-2 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              {isMuted ? <VolumeX className="h-5 w-5 text-rose-400" /> : <Volume2 className="h-5 w-5 text-emerald-400" />}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-400" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex flex-col flex-1 mt-8 space-y-1 overflow-y-auto pr-2 pb-4 pointer-events-auto">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 ml-3">Menu</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-3 outline-none w-full text-left ${
                currentTab === item.id
                  ? 'text-white font-semibold z-10'
                  : currentTab === 'landing'
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-primary-500 dark:text-slate-300 dark:hover:text-primary-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
              }`}
            >
              {currentTab === item.id && (
                <motion.span
                  layoutId="desktopActiveTabIndicator"
                  className="absolute inset-0 bg-primary-500 rounded-xl -z-10 shadow-md shadow-primary-500/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <i className={`fas ${item.icon} w-5 text-center text-sm opacity-85`}></i>
              {item.label}
            </button>
          ))}

          <div className="mt-8 mb-2 border-t border-slate-200/50 dark:border-slate-700/50 pt-4" />
          
          {/* Admin Toggle Button */}
          <motion.button
            onClick={() => {
              setIsAdmin(!isAdmin);
              if (!isAdmin) setTab('admin');
              else setTab('dashboard');
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-3 w-full text-left ${
              isAdmin
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/15 font-semibold'
                : 'text-rose-500 hover:bg-rose-500/10'
            }`}
          >
            <ShieldAlert className="h-4 w-4" />
            {isAdmin ? 'Admin View: On' : 'Switch to Admin View'}
          </motion.button>
        </div>

        {/* Desktop Bottom User Actions */}
        <div className="hidden lg:flex flex-col mt-auto pt-4 border-t border-slate-200/50 dark:border-slate-700/50 space-y-4 pointer-events-auto">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="relative">
              <motion.button
                onClick={() => setShowNotif(!showNotif)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-xl transition-all relative ${
                  currentTab === 'landing'
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-500 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500"></span>
              </motion.button>

              <AnimatePresence>
                {showNotif && (
                  <motion.div 
                    initial={{ opacity: 0, x: -12, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -12, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute left-12 bottom-0 w-80 hyper-glass-interactive rounded-2xl shadow-xl border border-slate-200/60 dark:border-slate-800/60 py-2 z-50 origin-bottom-left"
                  >
                    <div className="px-4 py-2 border-b border-white/40 dark:border-slate-700/50 flex justify-between items-center">
                      <span className="font-semibold text-sm text-slate-800">Neighborhood Updates</span>
                      <button className="text-[11px] text-primary-500 font-medium hover:underline">Mark all read</button>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <p className={`text-xs ${n.unread ? 'font-medium text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>
                            {n.text}
                          </p>
                          <span className="text-[10px] text-slate-400 mt-1 block font-mono">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode */}
            <motion.button
              onClick={() => setDarkMode(!darkMode)}
              whileHover={{ scale: 1.05, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-xl transition-all ${
                currentTab === 'landing'
                  ? 'text-slate-300 hover:text-white hover:bg-white/5'
                  : 'text-slate-500 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-indigo-500" />}
            </motion.button>

            {/* Sound Toggle */}
            <motion.button
              onClick={toggleSound}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-xl transition-all ${
                currentTab === 'landing'
                  ? 'text-slate-300 hover:text-white hover:bg-white/5'
                  : 'text-slate-500 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
              title={isMuted ? "Unmute Sounds" : "Mute Sounds"}
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5 text-rose-500" />
              ) : (
                <Volume2 className="h-5 w-5 text-emerald-500 animate-pulse" />
              )}
            </motion.button>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50">
             <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                L{userLevel}
             </div>
             <div>
                <p className={`text-xs font-semibold ${currentTab === 'landing' ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'}`}>Local Hero</p>
                <p className="text-[10px] text-slate-400">{userPoints} pts earned</p>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden px-2 pt-2 pb-4 space-y-1 hyper-glass-interactive border-t border-slate-200/50 dark:border-slate-800/50 shadow-inner overflow-hidden rounded-b-[2.5rem] pointer-events-auto"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 relative ${
                  currentTab === item.id
                    ? 'text-white font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50'
                }`}
              >
                {currentTab === item.id && (
                  <motion.span
                    layoutId="mobileActiveTabIndicator"
                    className="absolute inset-0 bg-primary-500 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <i className={`fas ${item.icon} text-sm opacity-80 w-5 text-center`}></i>
                {item.label}
              </button>
            ))}

            {/* Admin Toggle (Mobile) */}
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                setIsOpen(false);
                if (!isAdmin) setTab('admin');
                else setTab('dashboard');
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 text-rose-500 relative mt-2 ${
                isAdmin ? 'text-white font-semibold' : 'hover:bg-rose-500/10'
              }`}
            >
              {isAdmin && (
                <motion.span
                  layoutId="mobileActiveTabIndicator"
                  className="absolute inset-0 bg-rose-500 rounded-xl -z-10"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <ShieldAlert className="h-4 w-4" />
              {isAdmin ? 'Turn Admin View Off' : 'Switch to Admin View'}
            </button>

            {/* Mobile User Stats */}
            <div className="mt-4 pt-4 border-t border-white/40 dark:border-slate-700/50 px-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-emerald-500" />
                <div className="text-left">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Level {userLevel} Neighbor</p>
                  <p className="text-[10px] text-slate-400">{userPoints} pts earned</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-primary-500 uppercase tracking-wider font-mono">Active</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
    </>
  );
}
