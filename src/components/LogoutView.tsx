import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { audio } from '../utils/audio';

interface LogoutViewProps {
  onConfirmLogout: () => void;
  onCancel: () => void;
}

export default function LogoutView({ onConfirmLogout, onCancel }: LogoutViewProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    audio.playLogout(); // Play a nice two-tone descending chime for logging out
    
    // Wait a couple of seconds for the animation before actually logging out
    setTimeout(() => {
      onConfirmLogout();
    }, 2800);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {!isLoggingOut ? (
          <motion.div 
            key="confirm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="w-full max-w-md hyper-glass rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 p-8 shadow-2xl text-center"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring' }}
              className="mx-auto w-20 h-20 bg-rose-500/10 dark:bg-rose-500/20 rounded-full flex items-center justify-center mb-6"
            >
              <LogOut className="h-10 w-10 text-rose-500" />
            </motion.div>
            
            <h2 className="text-3xl font-display font-black text-slate-800 dark:text-white mb-3">Ready to Leave?</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-8 font-medium">
              Are you sure you want to securely log out of the Community Hero portal?
            </p>
            
            <div className="flex flex-col gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="w-full py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(244,63,94,0.3)] transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="h-5 w-5" />
                Yes, Log Out
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  audio.playClick();
                  onCancel();
                }}
                className="w-full py-4 bg-white/50 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-700/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="h-5 w-5" />
                Cancel
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thank-you"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            className="w-full max-w-md hyper-glass rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 p-12 shadow-2xl text-center"
          >
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
              className="mx-auto w-24 h-24 bg-gradient-to-tr from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(52,211,153,0.5)]"
            >
              <CheckCircle2 className="h-12 w-12 text-white" />
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-display font-black text-slate-800 dark:text-white mb-4"
            >
              Thank You!
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-slate-600 dark:text-slate-300 font-medium text-lg"
            >
              For helping keep our neighborhood safe and clean. See you next time!
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
