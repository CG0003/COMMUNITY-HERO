import React from 'react';
import { ShieldCheck, AlertTriangle, Users, Heart, ArrowRight, Zap, CheckCircle, Brain, Smile, HelpCircle, Sparkles, MapPin, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import { motion, Variants } from 'motion/react';
import ThreeDBackground from './ThreeDBackground';

interface LandingViewProps {
  setTab: (tab: string) => void;
}

export default function LandingView({ setTab }: LandingViewProps) {
  // Stagger Container Animation for coordinated item entrances
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      }
    }
  };

  // Upward smooth spring animations for interactive items
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 16 } 
    }
  };

  // Card Grid Animation Coordinator
  const gridVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden font-sans pb-16 selection:bg-purple-500/30 selection:text-white">
      {/* Scroll-triggered interactive 3D background */}
      <ThreeDBackground />

      {/* Hero Container with generous padding and vertical spacing */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
      >
        <div className="text-center max-w-4xl mx-auto">

          {/* Centered Glowing large Hero Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-7xl font-display font-black text-white tracking-tight mb-8 leading-[1.12]"
          >
            Welcome to the <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(168,85,247,0.25)]">
              Neighborhood
            </span>
          </motion.h1>

          {/* Clean, high-legibility balanced glassmorphic subheading */}
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-light mb-12 leading-relaxed"
          >
            Join your neighbors in making our streets cleaner and safer. Just snap a picture of what's broken, and we'll make sure the right city team gets on it!
          </motion.p>

          {/* Glassy action buttons below the text */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center gap-5 max-w-md mx-auto"
          >
            <motion.button
              onClick={() => setTab('report')}
              whileHover={{ 
                scale: 1.04, 
                boxShadow: "0 10px 30px rgba(168, 85, 247, 0.4)",
                backgroundColor: "rgba(147, 51, 234, 0.9)"
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 bg-purple-600/80 text-white font-semibold rounded-2xl shadow-lg border border-purple-500/30 backdrop-blur-xl transition-all flex items-center justify-center gap-3 text-base cursor-pointer"
            >
              <AlertTriangle className="h-5 w-5 text-amber-300 animate-bounce" />
              Tell Us What's Broken
            </motion.button>

            <motion.button
              onClick={() => setTab('dashboard')}
              whileHover={{ 
                scale: 1.04, 
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                borderColor: "rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/10 backdrop-blur-xl transition-all flex items-center justify-center gap-2 text-base shadow-[0_4px_24px_rgba(0,0,0,0.2)] cursor-pointer"
            >
              See Local Updates
              <ArrowRight className="h-4 w-4 text-purple-400" />
            </motion.button>
          </motion.div>

          {/* Stats grid in light frosted glass format */}
          <motion.div 
            variants={gridVariants}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {[
              { label: 'Neighbors Joined', value: '2,481', suffix: '', icon: <Users className="text-purple-400 h-5 w-5" /> },
              { label: 'Problems Fixed', value: '492', suffix: '+', icon: <CheckCircle className="text-emerald-400 h-5 w-5" /> },
              { label: 'Active Repairs', value: '47', suffix: '', icon: <Zap className="text-amber-400 h-5 w-5" /> },
              { label: 'Community Trust', value: '99.1', suffix: '%', icon: <Smile className="text-pink-400 h-5 w-5" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ 
                  y: -6, 
                  scale: 1.03, 
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  borderColor: "rgba(255, 255, 255, 0.18)"
                }}
                className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.2)] flex flex-col justify-between text-left transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-400 font-mono tracking-wider uppercase">{stat.label}</span>
                  {stat.icon}
                </div>
                <div className="text-3xl font-display font-black text-white">
                  {stat.value}
                  <span className="text-purple-400 font-bold">{stat.suffix}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Two-Column Previews of Real-time components styled as gorgeous glassmorphic cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Glass Card A: Live Geo-Location Map Preview */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(139,92,246,0.15)] hover:border-purple-500/20 transition-all duration-300 group">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-mono border border-purple-500/30 flex items-center gap-1.5 font-bold">
                  <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                  LIVE NEIGHBORHOOD MAP
                </span>
              </div>
              <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-purple-400 transition-colors">
                See exactly what's happening nearby
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                Watch issues pop up on the map as your neighbors report them. Every pin helps city teams know exactly where to go.
              </p>
            </div>

            {/* Simulated Live Map Layout */}
            <div className="h-64 rounded-2xl bg-black/30 border border-white/5 relative overflow-hidden flex items-center justify-center p-4 shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.1]" />
              
              {/* Simulated Map Pins */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute top-[30%] left-[45%] flex flex-col items-center cursor-pointer"
              >
                <div className="bg-rose-500 text-white p-2 rounded-full shadow-[0_4px_12px_rgba(239,68,68,0.5)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="h-3.5 w-3.5 rounded-full bg-rose-400/30 absolute top-5 animate-ping" />
                <span className="text-[10px] font-mono mt-1 bg-slate-900/90 text-white px-2 py-0.5 rounded-md border border-white/10 shadow-sm font-bold">Pothole</span>
              </motion.div>

              <motion.div 
                animate={{ scale: [1, 1.15, 1] }} 
                transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                className="absolute top-[60%] left-[20%] flex flex-col items-center cursor-pointer"
              >
                <div className="bg-amber-500 text-white p-2 rounded-full shadow-[0_4px_12px_rgba(245,158,11,0.5)]">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono mt-1 bg-slate-900/90 text-white px-2 py-0.5 rounded-md border border-white/10 shadow-sm font-bold">Streetlight Out</span>
              </motion.div>

              <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-sm flex items-center gap-2 text-xs font-mono font-semibold text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>38 ACTIVE REPORTS</span>
              </div>
            </div>

            <motion.button 
              onClick={() => setTab('map')}
              whileHover={{ x: 5 }}
              className="mt-6 inline-flex items-center gap-2 text-sm text-purple-400 font-bold hover:text-purple-300 cursor-pointer self-start"
            >
              Open the Map <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Glass Card B: Live Community Feed Preview */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(16,185,129,0.1)] hover:border-emerald-500/20 transition-all duration-300 group">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-mono border border-emerald-500/30 flex items-center gap-1.5 font-bold">
                  <span className="h-2 w-2 bg-emerald-400 rounded-full animate-ping" />
                  COMMUNITY ACTIVITY
                </span>
              </div>
              <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-emerald-400 transition-colors">
                Neighbors looking out for neighbors
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                Upvote reports to show they matter, or verify them to help city teams prioritize. Working together gets things fixed faster!
              </p>
            </div>

            {/* Simulated Live Feed List */}
            <div className="space-y-3.5 h-64 overflow-hidden relative">
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#02020a]/80 to-transparent pointer-events-none z-10" />

              <motion.div 
                whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 shadow-sm flex justify-between items-center transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                    <Zap className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Water Main Burst</h5>
                    <p className="text-[11px] text-slate-400 font-mono">1200 Oak Blvd • 12 mins ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-lg border border-emerald-500/30 text-[10px] font-mono font-bold">
                  <ThumbsUp className="h-3 w-3 animate-pulse" /> +42 upvotes
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 shadow-sm flex justify-between items-center transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                    <Eye className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Trash Overflow</h5>
                    <p className="text-[11px] text-slate-400 font-mono">Central Park • 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-lg border border-purple-500/30 text-[10px] font-mono font-bold">
                  Pending Review
                </div>
              </motion.div>
            </div>

            <motion.button 
              onClick={() => setTab('dashboard')}
              whileHover={{ x: 5 }}
              className="mt-6 inline-flex items-center gap-2 text-sm text-emerald-400 font-bold hover:text-emerald-300 cursor-pointer self-start"
            >
              Join the Conversation <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Modern Workflow Step Guide with Glass Columns */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">
            How We Fix Things
          </h2>
          <p className="text-slate-300 text-base font-light">
            Four simple steps to a better neighborhood.
          </p>
        </motion.div>

        <motion.div 
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6"
        >
          {[
            {
              step: '01',
              title: 'Snap a Picture',
              desc: 'See a pothole or a broken streetlight? Just take a photo and tell us where it is.',
              color: 'text-purple-400',
              borderColor: 'hover:border-purple-500/30'
            },
            {
              step: '02',
              title: 'Smart Sorting',
              desc: 'Our smart helper checks out the photo, guesses how urgent it is, and writes up a quick summary for the repair crew.',
              color: 'text-indigo-400',
              borderColor: 'hover:border-indigo-500/30'
            },
            {
              step: '03',
              title: 'Team Up',
              desc: 'Neighbors see your post and can hit "upvote" to let the city know it\'s a big deal.',
              color: 'text-emerald-400',
              borderColor: 'hover:border-emerald-300'
            },
            {
              step: '04',
              title: 'Watch it Get Fixed',
              desc: 'Follow along as city teams claim the job and get it sorted out.',
              color: 'text-fuchsia-400',
              borderColor: 'hover:border-fuchsia-500/30'
            },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              className={`p-6 rounded-3xl bg-white/5 border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.2)] flex flex-col justify-between transition-all duration-300 ${item.borderColor}`}
            >
              <div>
                <span className={`text-4xl font-display font-black ${item.color} mb-3.5 block font-mono`}>{item.step}</span>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FAQ Accordion Section in Premium Dark Glass Design */}
      <section className="py-20 border-t border-white/5 bg-white/[0.01] relative z-10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white flex items-center justify-center gap-3">
              <HelpCircle className="h-7 w-7 text-purple-400 animate-bounce" />
              Got Questions?
            </h2>
            <p className="text-slate-300 font-light mt-2.5">Here's what you need to know about making our neighborhood better.</p>
          </motion.div>

          <div className="space-y-5">
            {[
              { q: "Is submission entirely anonymous?", a: "Yes! You can toggle reporting anonymously under the Submit screen. Your username is masked with a premium shield icon, protecting your privacy while ensuring report data is cataloged correctly." },
              { q: "How does the AI categorize issues?", a: "Google Gemini 1.5 analyzes your uploaded image, reads adjacent text labels, and instantly predicts the category, severity level, safety steps, and corresponding municipality crew." },
              { q: "Can we redeem community reward points?", a: "Yes! Climbing from Civic Scout to Neighborhood Guardian awards you points that can be redeemed for carbon offsets, transit discounts, or city park eco-vouchers." },
              { q: "Who manages status transitions?", a: "Both city administrators and community Sentinels (users with high reputations) can update statuses from Reported to Verified, In Progress, and Resolved." }
            ].map((faq, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.15)] transition-all duration-300"
              >
                <h4 className="font-bold text-white mb-2 text-base">{faq.q}</h4>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Triggered Video Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group"
        >
          {/* Glass Overlay on Video */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 flex flex-col justify-end p-8 sm:p-12 pointer-events-none">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-5xl font-display font-black text-white mb-4"
            >
              See the difference we make
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-slate-300 max-w-2xl text-sm sm:text-base font-light"
            >
              Watch how our community transforms when we all work together to show a little love to our streets.
            </motion.p>
          </div>
          
          <video 
            src="https://videos.pexels.com/video-files/3121459/3121459-uhd_2560_1440_24fps.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
          />
        </motion.div>
      </section>

      {/* Work We've Done — Video Showcase */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-400 font-mono bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            Real Results
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-black text-white mt-6 leading-tight">
            Work We've Done
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base font-light">
            Here's what happens when a city listens and a community shows up. Real fixes, real neighborhoods, real impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Video 1: Road Repair */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 font-mono">✅ Completed</span>
                <h4 className="text-lg font-bold text-white mt-1">Road Repair & Pothole Patching</h4>
                <p className="text-xs text-slate-300 mt-1">City crews fixing dangerous road damage reported by our community members.</p>
              </div>
              <video 
                src="https://videos.pexels.com/video-files/6647033/6647033-uhd_2560_1440_30fps.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </div>
          </motion.div>

          {/* Video 2: City Cleanup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 font-mono">✅ Completed</span>
                <h4 className="text-lg font-bold text-white mt-1">Community Park Cleanup</h4>
                <p className="text-xs text-slate-300 mt-1">Volunteers and city teams clearing waste and restoring public green spaces.</p>
              </div>
              <video 
                src="https://videos.pexels.com/video-files/6010489/6010489-uhd_2560_1440_25fps.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </div>
          </motion.div>

          {/* Video 3: Infrastructure Fix */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 font-mono">✅ Completed</span>
                <h4 className="text-lg font-bold text-white mt-1">Water Pipeline Repair</h4>
                <p className="text-xs text-slate-300 mt-1">Emergency water board crews fixing underground pipe bursts to prevent flooding.</p>
              </div>
              <video 
                src="https://videos.pexels.com/video-files/3191572/3191572-uhd_2560_1440_25fps.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </div>
          </motion.div>

          {/* Video 4: Streetlight Restoration */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 font-mono">✅ Completed</span>
                <h4 className="text-lg font-bold text-white mt-1">City Infrastructure Upgrade</h4>
                <p className="text-xs text-slate-300 mt-1">Modern city upgrades driven by community reports and smart planning.</p>
              </div>
              <video 
                src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </div>
          </motion.div>
        </div>

        {/* Summary stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-wrap justify-center gap-12"
        >
          {[
            { value: "127", label: "Problems Fixed" },
            { value: "48", label: "City Crews Dispatched" },
            { value: "3,400+", label: "Volunteer Hours" },
            { value: "98%", label: "Satisfaction Rate" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-3xl sm:text-4xl font-display font-black text-white font-mono">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Premium Glass Footer */}
      <footer className="border-t border-white/5 bg-black/40 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400 text-xs font-mono tracking-wider">
          <p>© 2026 COMMUNITY HERO CO.</p>
          <p className="mt-2 text-[10px] text-slate-500">WEBSITE POWERED BY GOOD NEIGHBORS AND GOOGLE CLOUD.</p>
        </div>
      </footer>
    </div>
  );
}
