import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, User, Lock } from 'lucide-react';
import { audio } from '../utils/audio';
import Login3DBackgroundCity from './Login3DBackgroundCity';

interface LoginViewProps {
  onLogin: (username: string) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  const fullGreetingText = `${greeting}, Hero`;
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i <= fullGreetingText.length) {
          setDisplayText(fullGreetingText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 70);
      return () => clearInterval(interval);
    }, 400);
    
    return () => clearTimeout(timeout);
  }, [fullGreetingText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    setIsLoggingIn(true);
    
    // Simulate network delay for a premium transition effect
    setTimeout(() => {
      // Play the success chime immediately upon "verification"
      audio.playSuccess();
      onLogin(username);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans">
      {/* 3D Motion Background */}
      <Login3DBackgroundCity />
      {/* Light Overlay with slight blur to keep things soft and pleasant while still noticing the 3D motion */}
      <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-[2px] z-0" />

      {/* Glassmorphic Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="relative z-10 w-full max-w-md p-8 sm:p-12 mx-4 bg-white/10 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="flex flex-col items-center mb-10">
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
            className="h-16 w-16 bg-gradient-to-tr from-primary-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-500/30"
          >
            <ShieldCheck className="h-8 w-8 text-white" />
          </motion.div>
          <div className="flex items-center justify-center min-h-[40px]">
            <motion.h2 
              className="text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-300 via-white to-slate-400 text-center"
            >
              {displayText}
            </motion.h2>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-[3px] h-8 bg-slate-200 ml-1 rounded-full shadow-[0_0_8px_rgba(226,232,240,0.8)]"
            />
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-slate-300 font-light mt-2 text-center text-sm"
          >
            Sign in to your Community Hero portal
          </motion.p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Username (Try any name)" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-all"
            />
          </div>
          
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary-400 transition-colors" />
            <input 
              type="password" 
              placeholder="Password (Mock)" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-all"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(29, 158, 117, 0.9)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoggingIn || !username}
            className="w-full py-4 mt-4 bg-primary-500 text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(29,158,117,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
          >
            {isLoggingIn ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Sign In
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
