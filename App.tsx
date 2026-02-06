import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Session } from '@supabase/supabase-js';
import { ViewState, Profile, Connection, Wish } from './types';
import { Input } from './components/Input';
import { Button } from './components/Button';
import * as api from './services/api';
import { Heart, Check, LogOut, Loader2, Sparkles, Link as LinkIcon, Lock, Activity, Shield, Smile, ArrowRight, Trash2, HeartCrack, BarChart3, MoreVertical, X, Edit2, Zap, MessageCircle, Moon, Sun, Send, Plane } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- SHARED UI COMPONENTS ---

const ModernBackground = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-slate-50">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/50 blur-[100px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 blur-[100px] animate-pulse delay-1000" />
    <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-purple-100/40 blur-[80px] animate-pulse delay-700" />
  </div>
);

const GlassCard = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/50 rounded-2xl ${className}`}>
    {children}
  </div>
);

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children?: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
           <h3 className="font-bold text-slate-800">{title}</h3>
           <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-full transition-colors"><X className="h-4 w-4 text-slate-500"/></button>
        </div>
        <div className="p-6">
           {children}
        </div>
      </motion.div>
    </div>
  );
};

// --- VIEW COMPONENTS (Defined outside App to maintain focus) ---

const LandingView = ({ setView }: { setView: (v: ViewState) => void }) => {
  return (
    <div className="min-h-screen text-slate-800 relative overflow-x-hidden">
      <ModernBackground />
      
      {/* Navbar */}
      <nav className="fixed w-full z-50 top-0 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/70 border-b border-white/50 supports-[backdrop-filter]:bg-white/50">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-xl tracking-tight cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <div className="bg-gradient-to-tr from-teal-600 to-emerald-500 text-white p-1.5 rounded-lg shadow-lg shadow-teal-600/20">
             <Heart className="h-4 w-4 fill-white" />
          </div>
          Carelink
        </div>
        <div className="flex items-center gap-3">
           <button 
              onClick={() => setView('ADMIN_LOGIN')} 
              className="hidden sm:block text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors px-3 py-2"
            >
              Admin
           </button>
           <Button variant="outline" className="border-teal-200 text-teal-700 hover:bg-teal-50" onClick={() => setView('AUTH')}>
             Sign In
           </Button>
           <Button className="shadow-lg shadow-teal-600/20 bg-gradient-to-r from-teal-600 to-emerald-600 border-none hover:scale-105 transition-transform" onClick={() => setView('AUTH')}>
             Get Started
           </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-sm font-bold tracking-wide uppercase">
              <Sparkles className="h-3 w-3" /> The Anti-Social Network
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Connect with your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-600 animate-gradient-x">favorite person.</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              A minimalist sanctuary for couples. No feed, no likes, no noise. Just daily wishes and habits to build a healthier relationship together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                onClick={() => setView('AUTH')} 
                className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 shadow-xl shadow-teal-600/30 hover:-translate-y-1 transition-transform"
              >
                Create Free Account
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 text-slate-400 text-sm font-medium">
               <div className="flex items-center gap-2"><Shield className="h-4 w-4"/> Private & Encrypted</div>
               <div className="flex items-center gap-2"><Zap className="h-4 w-4"/> Real-time Sync</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-teal-300/30 to-purple-300/30 rounded-full blur-3xl animate-pulse" />
             <GlassCard className="relative p-6 max-w-sm mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 font-bold">M</div>
                      <div>
                         <p className="font-bold text-slate-800">My Partner</p>
                         <p className="text-xs text-slate-500">Online</p>
                      </div>
                   </div>
                   <Heart className="h-5 w-5 text-red-500 fill-red-500 animate-pulse"/>
                </div>
                <div className="space-y-3">
                   <div className="bg-teal-50 p-4 rounded-xl border border-teal-100">
                      <p className="text-teal-800 font-medium text-sm">"Take a 5 min break and stretch!"</p>
                      <div className="mt-2 flex justify-end">
                         <span className="text-[10px] bg-white px-2 py-1 rounded-full text-teal-600 font-bold shadow-sm">Completed</span>
                      </div>
                   </div>
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 opacity-60">
                      <p className="text-slate-600 font-medium text-sm">"Drink a glass of water."</p>
                   </div>
                </div>
             </GlassCard>
          </motion.div>
        </div>
      </header>

      {/* Philosophy Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-500 via-slate-900 to-black"></div>
         <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-16">
            <div className="space-y-4">
               <h2 className="text-3xl md:text-5xl font-bold">Less Noise. More Care.</h2>
               <p className="text-slate-400 text-lg max-w-2xl mx-auto">Social media isolates us. Carelink brings you back together with intentional limits.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <Moon className="h-8 w-8 text-teal-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Daily Reset</h3>
                  <p className="text-slate-400 text-sm">Wishes disappear at midnight. No hoarding history, just being present today.</p>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <Activity className="h-8 w-8 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Finite Limits</h3>
                  <p className="text-slate-400 text-sm">Max 10 wishes a day. Scarcity creates value. Make every wish count.</p>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <Lock className="h-8 w-8 text-amber-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Radical Privacy</h3>
                  <p className="text-slate-400 text-sm">Only two people exist in this universe: You and your partner.</p>
               </div>
            </div>
         </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 bg-white">
         <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16 text-slate-800">Simple by Design</h2>
            <div className="grid md:grid-cols-3 gap-12 relative">
               <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-teal-100 via-purple-100 to-teal-100"></div>
               
               {[
                  { step: "01", title: "Sign Up", desc: "Create a private profile. No phone number required, just email." },
                  { step: "02", title: "Connect", desc: "Share your unique username with your partner to link accounts." },
                  { step: "03", title: "Care", desc: "Send daily wishes, track habits, and watch your relationship health grow." }
               ].map((item, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.2 }}
                     className="relative text-center space-y-4"
                  >
                     <div className="h-16 w-16 mx-auto bg-white border-2 border-teal-100 rounded-2xl flex items-center justify-center text-xl font-bold text-teal-600 shadow-sm relative z-10">
                        {item.step}
                     </div>
                     <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                     <p className="text-slate-500">{item.desc}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      <footer className="py-12 text-center text-slate-400 text-sm bg-slate-50 border-t border-slate-100">
        <div className="flex items-center justify-center gap-2 mb-4">
           <Heart className="h-4 w-4 text-red-400 fill-red-400" />
           <span className="font-medium text-slate-600">Carelink</span>
        </div>
        <p>&copy; {new Date().getFullYear()} Carelink Inc. Built for better relationships.</p>
      </footer>
    </div>
  );
};

const AuthView = ({ 
  isSignUp, 
  setIsSignUp, 
  email, 
  setEmail, 
  password, 
  setPassword, 
  onSubmit, 
  loading, 
  error, 
  onBack 
}: any) => (
  <div className="min-h-screen relative flex items-center justify-center p-4">
    <ModernBackground />
    <GlassCard className="p-8 w-full max-w-md mx-auto space-y-6">
      <div className="text-center">
        <div className="bg-teal-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="h-6 w-6 text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="text-slate-500 text-sm mt-2">Begin your journey of shared care.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input 
          type="email" 
          label="Email" 
          placeholder="you@example.com" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          autoFocus
        />
        <Input 
          type="password" 
          label="Password" 
          placeholder="••••••••" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
        />
        {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>}
        <Button type="submit" className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:shadow-lg transition-all" isLoading={loading}>
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </Button>
      </form>
      <div className="text-center text-sm text-slate-600">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="text-teal-600 font-medium hover:underline">
          {isSignUp ? 'Log in' : 'Sign up'}
        </button>
      </div>
      <div className="text-center mt-4">
         <button type="button" onClick={onBack} className="text-slate-400 text-sm hover:text-slate-600">Back to Home</button>
      </div>
    </GlassCard>
  </div>
);

const OnboardingView = ({ username, setUsername, onSubmit, loading, error, onLogout }: any) => (
  <div className="min-h-screen relative flex items-center justify-center p-4">
    <ModernBackground />
    <GlassCard className="p-8 w-full max-w-md mx-auto space-y-6">
       <h2 className="text-2xl font-bold text-slate-800 text-center">Set your Username</h2>
       <p className="text-slate-500 text-center text-sm">This is how your partner will find you.</p>
       <form onSubmit={onSubmit} className="space-y-4">
         <Input placeholder="username" value={username} onChange={e => setUsername(e.target.value)} required />
         {error && <div className="text-red-500 text-sm text-center">{error}</div>}
         <Button type="submit" className="w-full" isLoading={loading}>Continue</Button>
       </form>
       <Button variant="outline" className="w-full" onClick={onLogout}>Logout</Button>
    </GlassCard>
  </div>
);

const ConnectView = ({ partnerName, setPartnerName, onSubmit, loading, error, myUsername, onLogout }: any) => (
  <div className="min-h-screen relative flex items-center justify-center p-4">
    <ModernBackground />
    <GlassCard className="p-8 w-full max-w-md mx-auto space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="bg-teal-100 p-4 rounded-full mb-4 animate-bounce">
          <LinkIcon className="h-6 w-6 text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Connect with Partner</h2>
        <p className="text-slate-500 text-sm mt-1">Hello, <span className="font-semibold text-teal-700">{myUsername}</span>.</p>
        <p className="text-slate-500 mt-2">Enter your partner's username to start sharing wishes.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input placeholder="Partner's username" value={partnerName} onChange={e => setPartnerName(e.target.value)} required />
        {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>}
        <Button type="submit" className="w-full bg-teal-600 text-white" isLoading={loading}>Connect</Button>
      </form>
      <Button variant="outline" className="w-full" onClick={onLogout}>Logout</Button>
    </GlassCard>
  </div>
);

const DashboardView = ({ 
  profile, 
  partnerProfile, 
  wishes, 
  stats, 
  remaining, 
  wishInput, 
  setWishInput, 
  onSendWish, 
  onToggleWish, 
  onDeleteWish, 
  onLogout, 
  onDelink, 
  loading, 
  error,
  menuOpen,
  setMenuOpen,
  onUpdateUsername
}: any) => {
  const [showEdit, setShowEdit] = useState(false);
  const [newUsername, setNewUsername] = useState(profile?.username || '');
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError('');
    try {
      await onUpdateUsername(newUsername);
      setShowEdit(false);
    } catch (err: any) {
      setEditError(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  const handleSendAndAnimate = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSendWish(e);
    if (!error && wishInput.trim()) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 2000);
    }
  };

  const myWishes = wishes.filter((w: Wish) => w.sender_id === profile?.id);
  const partnerWishes = wishes.filter((w: Wish) => w.sender_id === partnerProfile?.id);

  return (
    <div className="min-h-screen relative flex flex-col">
      <ModernBackground />
      
      {/* Navigation */}
      <nav className="bg-white/60 backdrop-blur-md shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-40 border-b border-white/50">
        <div className="flex items-center gap-2 font-bold text-teal-800 text-lg">
          <div className="bg-teal-600 p-1 rounded-md">
             <Heart className="h-4 w-4 fill-white text-white" />
          </div>
          <span className="hidden sm:inline">Carelink</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
             <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <MoreVertical className="h-5 w-5 text-slate-600"/>
             </button>
             {menuOpen && (
               <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                  <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                     <LogOut className="h-4 w-4"/> Logout
                  </button>
                  <div className="h-px bg-slate-100 my-1"/>
                  <button onClick={onDelink} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                     <HeartCrack className="h-4 w-4"/> Unlink Partner
                  </button>
               </div>
             )}
          </div>
        </div>
      </nav>

      {/* Main Content - 3 Column Layout */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 lg:p-8 grid lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Stats & Profile (3 cols) */}
        <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
           <GlassCard className="p-4 space-y-4">
               <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Your Profile</h3>
                  <button onClick={() => setShowEdit(true)} className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-teal-600 transition-colors" title="Edit Username">
                     <Edit2 className="h-4 w-4"/>
                  </button>
               </div>
               <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                     {profile?.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                     <p className="font-bold text-slate-800">{profile?.username}</p>
                     <p className="text-xs text-slate-500">Connected to {partnerProfile?.username}</p>
                  </div>
               </div>
           </GlassCard>

           <GlassCard className="p-4 flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Heart className="h-5 w-5"/></div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
                <p className="text-xs text-slate-500 font-medium uppercase">Total Wishes</p>
              </div>
           </GlassCard>
           
           <GlassCard className="p-4 flex items-center gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-600"><Activity className="h-5 w-5"/></div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{stats.completion}%</p>
                <p className="text-xs text-slate-500 font-medium uppercase">Completion Rate</p>
              </div>
           </GlassCard>

           <div className="hidden lg:block p-4 bg-teal-50/50 rounded-2xl border border-teal-100 text-center">
              <p className="text-xs text-teal-800 font-medium">"Small acts, when multiplied by millions of people, can transform the world."</p>
           </div>
        </div>

        {/* CENTER COLUMN: Core Functionality (6 cols) */}
        <div className="lg:col-span-6 space-y-8 order-1 lg:order-2">
           
           {/* Create Wish Card */}
           <div className="relative">
              <AnimatePresence>
                {isAnimating && (
                   <motion.div
                      initial={{ opacity: 0, scale: 0.5, y: 0, x: 0 }}
                      animate={{ 
                         opacity: [0, 1, 1, 0], 
                         scale: [0.5, 1.2, 0.8], 
                         y: -400, 
                         x: 200,
                         rotate: 15
                      }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute z-50 pointer-events-none left-1/2 top-1/2"
                   >
                     <div className="bg-gradient-to-tr from-teal-400 to-emerald-400 p-3 rounded-full shadow-xl shadow-teal-500/30">
                        <Send className="h-6 w-6 text-white" />
                     </div>
                   </motion.div>
                )}
              </AnimatePresence>

              <GlassCard className="p-6 md:p-8 border-t-4 border-t-teal-500 shadow-2xl shadow-teal-900/5">
                <div className="text-center mb-6 space-y-2">
                  <div className="inline-flex items-center justify-center p-2 bg-teal-50 text-teal-600 rounded-full mb-2">
                     <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Send a Wish</h3>
                  <p className="text-slate-500 text-sm">Send a gentle thought to {partnerProfile?.username}.</p>
                </div>
                
                <form onSubmit={handleSendAndAnimate} className="space-y-4">
                  <textarea
                    rows={2}
                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all text-lg resize-none text-center placeholder:text-slate-400"
                    placeholder="E.g., Take a deep breath, I love you..."
                    value={wishInput}
                    onChange={e => setWishInput(e.target.value)}
                    disabled={remaining <= 0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        if(wishInput.trim() && remaining > 0) handleSendAndAnimate(e);
                      }
                    }}
                  />
                  <div className="flex items-center justify-between gap-4">
                     <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full">
                        <span className={`${remaining === 0 ? 'text-red-500' : 'text-teal-600'}`}>{remaining}</span> / 10 daily
                     </div>
                     <Button type="submit" disabled={!wishInput.trim() || remaining <= 0} isLoading={loading} className="px-8 rounded-xl bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/20 w-full sm:w-auto">
                       Send <ArrowRight className="h-4 w-4 ml-2" />
                     </Button>
                  </div>
                </form>
                {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
              </GlassCard>
           </div>

           {/* Wishes Feed */}
           <div className="grid gap-6">
              
              {/* Partner's Wishes (Received) */}
              <div className="space-y-4">
                 <div className="flex items-center gap-3 px-2">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">{partnerProfile?.username.charAt(0).toUpperCase()}</div>
                    <h4 className="font-bold text-slate-700 text-lg">For You</h4>
                    <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-medium ml-auto">{partnerWishes.length} wishes</span>
                 </div>
                 
                 <div className="space-y-3">
                   {partnerWishes.length === 0 && (
                     <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                        <p className="text-slate-400 text-sm">No wishes received today yet.</p>
                     </div>
                   )}
                   {partnerWishes.map((wish: Wish) => (
                      <motion.div 
                        key={wish.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={() => onToggleWish(wish)}
                        className={`group relative overflow-hidden p-5 rounded-2xl border cursor-pointer transition-all ${
                          wish.is_completed 
                          ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white border-transparent shadow-lg shadow-emerald-500/20' 
                          : 'bg-white border-slate-200 hover:border-teal-300 hover:shadow-md'
                        }`}
                      >
                         <div className="flex items-start justify-between gap-4 relative z-10">
                            <p className={`text-lg font-medium leading-relaxed ${wish.is_completed ? 'text-white' : 'text-slate-800'}`}>{wish.content}</p>
                            <div className={`shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                               wish.is_completed ? 'border-white bg-white/20' : 'border-slate-300 group-hover:border-teal-400'
                            }`}>
                               {wish.is_completed && <Check className="h-3.5 w-3.5 text-white" />}
                            </div>
                         </div>
                         {wish.is_completed && <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />}
                      </motion.div>
                   ))}
                 </div>
              </div>

              {/* My Wishes (Sent) */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-3 px-2 opacity-80">
                    <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold text-xs">Me</div>
                    <h4 className="font-bold text-slate-600 text-sm uppercase tracking-wide">Sent by You</h4>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full font-medium ml-auto">{myWishes.length} sent</span>
                 </div>

                 <div className="space-y-3">
                    {myWishes.map((wish: Wish) => (
                       <motion.div 
                         key={wish.id}
                         layout
                         className="flex items-center justify-between p-4 rounded-xl bg-white/50 border border-slate-100 text-sm group hover:bg-white transition-colors"
                       >
                          <div className="flex items-center gap-3">
                             <div className={`h-2 w-2 rounded-full ${wish.is_completed ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                             <span className={`${wish.is_completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{wish.content}</span>
                          </div>
                          <div className="flex items-center gap-3">
                             {wish.is_completed && <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Done</span>}
                             <button onClick={() => onDeleteWish(wish.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                                <Trash2 className="h-4 w-4" />
                             </button>
                          </div>
                       </motion.div>
                    ))}
                    {myWishes.length === 0 && (
                       <p className="text-center text-slate-400 text-xs py-4">You haven't sent any wishes today.</p>
                    )}
                 </div>
              </div>

           </div>
        </div>

        {/* RIGHT COLUMN: Charts (3 cols) */}
        <div className="lg:col-span-3 space-y-4 order-3 lg:order-3">
           <GlassCard className="p-6 flex flex-col justify-between h-auto min-h-[250px] sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                  <div className="bg-purple-100 p-2 rounded-full text-purple-600"><BarChart3 className="h-4 w-4"/></div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Activity (7 Days)</p>
              </div>
              
              <div className="flex items-end gap-2 h-40 w-full justify-between">
                 {stats.chart.map((d: any, i: number) => {
                   const maxCount = Math.max(...stats.chart.map((s:any) => s.count), 5); 
                   const heightPercentage = Math.max(4, (d.count / maxCount) * 100);
                   
                   return (
                   <div key={i} className="relative group flex-1 flex flex-col items-center gap-2">
                      <div className="w-full relative flex items-end justify-center h-full">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPercentage}%` }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={`w-full max-w-[12px] lg:max-w-[16px] rounded-t-sm transition-colors duration-300 ${
                                d.count > 0 
                                ? 'bg-gradient-to-t from-teal-400 to-purple-400 hover:from-teal-500 hover:to-purple-500' 
                                : 'bg-slate-100'
                            }`}
                          />
                          <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg pointer-events-none transition-all z-10 whitespace-nowrap">
                             {d.count}
                          </div>
                      </div>
                      <span className="text-[9px] font-medium text-slate-400 uppercase">{d.day.substring(0, 1)}</span>
                   </div>
                 )})}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                 <p className="text-xs text-slate-400">Keep the streak alive!</p>
              </div>
           </GlassCard>
        </div>

      </main>

      {/* Edit Username Modal */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Update Username">
         <form onSubmit={handleUpdate} className="space-y-4">
            <p className="text-sm text-slate-500">Change your public username. Your partner will see this update immediately.</p>
            <Input 
              value={newUsername} 
              onChange={e => setNewUsername(e.target.value)} 
              placeholder="New username"
              required
            />
            {editError && <p className="text-red-500 text-sm">{editError}</p>}
            <Button type="submit" isLoading={editLoading} className="w-full">Save Changes</Button>
         </form>
      </Modal>
    </div>
  );
};

const AdminView = ({ onBack, onLogin, user, setUser, pass, setPass, profiles, error, loading, onClearAll, onRefresh }: any) => {
   if (!profiles) {
      // Login Form
      return (
         <div className="min-h-screen relative flex items-center justify-center p-4">
            <ModernBackground />
            <GlassCard className="p-8 w-full max-w-sm mx-auto space-y-6 bg-slate-900/90 border-slate-700 text-white">
               <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Lock className="h-5 w-5"/> Admin Access</h2>
               <form onSubmit={onLogin} className="space-y-4">
                  <div>
                     <label className="text-slate-400 text-xs uppercase font-bold">Username</label>
                     <input className="w-full bg-slate-800 text-white p-2 rounded mt-1 border border-slate-600 focus:border-teal-500 outline-none" value={user} onChange={e => setUser(e.target.value)} />
                  </div>
                  <div>
                     <label className="text-slate-400 text-xs uppercase font-bold">Password</label>
                     <input type="password" className="w-full bg-slate-800 text-white p-2 rounded mt-1 border border-slate-600 focus:border-teal-500 outline-none" value={pass} onChange={e => setPass(e.target.value)} />
                  </div>
                  {error && <p className="text-red-400 text-sm">{error}</p>}
                  <Button variant="primary" className="w-full bg-teal-600 hover:bg-teal-500 border-none">Login</Button>
               </form>
               <button onClick={onBack} className="mt-4 text-slate-500 text-sm w-full text-center hover:text-slate-300">Exit Admin</button>
            </GlassCard>
         </div>
      );
   }

   return (
      <div className="min-h-screen bg-slate-50 text-slate-800">
         <header className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
         <div className="font-bold flex items-center gap-2"><Shield className="h-5 w-5"/> Carelink Admin</div>
         <button onClick={onBack} className="text-xs font-bold uppercase bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded transition-colors">Logout</button>
         </header>
         <main className="p-8 max-w-7xl mx-auto">
         <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div>
                  <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
                  <p className="text-slate-500">Overview of all registered profiles</p>
            </div>
            <div className="flex gap-3">
               <Button onClick={onClearAll} variant="danger" className="bg-red-600 hover:bg-red-700">Clear All Wishes</Button>
               <Button onClick={onRefresh} isLoading={loading} variant="primary" className="bg-slate-900 text-white hover:bg-slate-800">Refresh Data</Button>
            </div>
         </div>
         
         <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
               <thead className="bg-slate-50 border-b border-slate-200">
               <tr>
                  <th className="p-5 font-bold text-slate-700 uppercase text-xs tracking-wider">ID</th>
                  <th className="p-5 font-bold text-slate-700 uppercase text-xs tracking-wider">Username</th>
                  <th className="p-5 font-bold text-slate-700 uppercase text-xs tracking-wider">Role</th>
                  <th className="p-5 font-bold text-slate-700 uppercase text-xs tracking-wider">Joined</th>
               </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
               {profiles.length === 0 && (
                  <tr>
                     <td colSpan={4} className="p-12 text-center text-slate-400">
                        No users found. (Note: RLS may prevent viewing all users unless logged in as DB admin)
                     </td>
                  </tr>
               )}
               {profiles.map((p: Profile) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                     <td className="p-5 font-mono text-xs text-slate-500">{p.id}</td>
                     <td className="p-5 font-medium text-slate-900">{p.username}</td>
                     <td className="p-5"><span className="bg-blue-50 text-blue-700 border border-blue-100 text-xs px-2 py-1 rounded-full font-medium">{p.role}</span></td>
                     <td className="p-5 text-slate-500">{new Date(p.created_at).toLocaleDateString()}</td>
                  </tr>
               ))}
               </tbody>
            </table>
         </div>
         </main>
      </div>
   );
};

// --- MAIN CONTROLLER ---

const App: React.FC = () => {
  // State
  const [initializing, setInitializing] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [view, setView] = useState<ViewState>('LANDING');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Data
  const [profile, setProfile] = useState<Profile | null>(null);
  const [partnerProfile, setPartnerProfile] = useState<Profile | null>(null);
  const [connection, setConnection] = useState<Connection | null>(null);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [historyWishes, setHistoryWishes] = useState<Wish[]>([]);

  // Forms
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [partnerUsernameInput, setPartnerUsernameInput] = useState('');
  const [wishInput, setWishInput] = useState('');

  // Admin
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminProfiles, setAdminProfiles] = useState<Profile[] | null>(null);

  // Initialize
  useEffect(() => {
    let mounted = true;
    const initialize = async () => {
      try {
        const { data: { session: initialSession } } = await supabase.auth.getSession();
        if (mounted && initialSession) {
          setSession(initialSession);
          await loadUserData(initialSession.user.id);
        } else {
          setInitializing(false);
        }
      } catch (err) {
        console.error("Initialization failed:", err);
        if (mounted) setInitializing(false);
      }
    };
    initialize();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT') {
        setSession(null); setProfile(null); setConnection(null); setPartnerProfile(null);
        setWishes([]); setHistoryWishes([]); setView('LANDING'); setInitializing(false);
      } else if (event === 'SIGNED_IN' && currentSession) {
        setSession(currentSession);
      }
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  const loadUserData = async (userId: string) => {
    try {
      const userProfile = await api.getProfile(userId);
      if (!userProfile) {
        setView('ONBOARDING');
      } else {
        setProfile(userProfile);
        const conn = await api.getConnection(userId);
        if (conn) {
          setConnection(conn);
          const partnerId = conn.user_id === userId ? conn.partner_id : conn.user_id;
          try {
             const partner = await api.getProfile(partnerId);
             if (partner) setPartnerProfile(partner);
          } catch (e) { console.error("Partner load error", e); }
          await refreshWishes(userId, partnerId);
          setView('DASHBOARD');
        } else {
          setView('CONNECT');
        }
      }
    } catch (err) {
      console.error("Load error:", err);
      setView('LANDING');
    } finally {
      setInitializing(false);
    }
  };

  const refreshWishes = async (userId: string, partnerId: string) => {
    try {
      const allWishes = await api.getPairWishes(userId, partnerId);
      setHistoryWishes(allWishes);
      const today = new Date().toDateString();
      const todays = allWishes.filter((w: Wish) => new Date(w.created_at).toDateString() === today);
      todays.sort((a: Wish, b: Wish) => Number(a.is_completed) - Number(b.is_completed));
      setWishes(todays);
    } catch (err) { console.error(err); }
  };

  // Handlers
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email: authEmail, password: authPassword });
        if (error) throw error;
        if (data.session) await loadUserData(data.session.user.id);
        else { alert("Account created! Log in."); setIsSignUp(false); }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email: authEmail, password: authPassword });
        if (error) throw error;
        if (data.session) await loadUserData(data.session.user.id);
      }
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  const handleCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setLoading(true); setError(null);
    try {
      const newProfile = await api.createProfile(session.user.id, usernameInput);
      setProfile(newProfile);
      setView('CONNECT');
    } catch (err: any) { setError(err.message.includes('unique') ? 'Username taken' : err.message); } finally { setLoading(false); }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session || !profile) return;
    setLoading(true); setError(null);
    try {
      const partner = await api.findProfileByUsername(partnerUsernameInput);
      if (!partner) throw new Error("User not found");
      if (partner.id === profile.id) throw new Error("Cannot connect to yourself");
      await api.createConnection(profile.id, partner.id);
      await loadUserData(session.user.id);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !partnerProfile) return;
    const myCount = wishes.filter(w => w.sender_id === profile.id).length;
    if (myCount >= 10) { setError("Daily limit reached"); return; }
    setLoading(true);
    try {
      await api.sendWish(profile.id, partnerProfile.id, wishInput);
      setWishInput('');
      refreshWishes(profile.id, partnerProfile.id);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  const handleToggleWish = async (wish: Wish) => {
    const newWishes = wishes.map(w => w.id === wish.id ? { ...w, is_completed: !w.is_completed } : w);
    setWishes(newWishes);
    try { await api.toggleWishCompletion(wish.id, wish.is_completed); }
    catch (e) { if(profile && partnerProfile) refreshWishes(profile.id, partnerProfile.id); }
  };

  const handleDeleteWish = async (id: string) => {
    if(!confirm("Delete this wish?")) return;
    try {
      await api.deleteWish(id);
      setWishes(wishes.filter(w => w.id !== id));
      setHistoryWishes(historyWishes.filter(w => w.id !== id));
    } catch (e:any) { alert(e.message); }
  };

  const handleDelink = async () => {
    if(!connection || !confirm("Disconnect from partner?")) return;
    try {
       await api.deleteConnection(connection.id);
       setConnection(null); setPartnerProfile(null); setView('CONNECT');
    } catch (e:any) { setError(e.message); } finally { setMenuOpen(false); }
  };

  const handleUpdateUsername = async (newUsername: string) => {
     if(!profile) return;
     const updated = await api.updateProfile(profile.id, { username: newUsername });
     setProfile(updated);
  };

  // Admin
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === 'admin' && adminPass === '3303') { fetchAdminData(); }
    else { setError('Invalid credentials'); }
  };
  const fetchAdminData = async () => {
     setLoading(true);
     try { const data = await api.getAllProfiles(); setAdminProfiles(data || []); }
     catch(e) { setError("Fetch failed"); } finally { setLoading(false); }
  };
  const handleAdminClear = async () => {
     if(!confirm("DELETE ALL WISHES?")) return;
     try { await api.deleteAllWishes(); alert("Cleared"); } catch(e:any) { alert(e.message); }
  };

  // Stats
  const calculateStats = () => {
     if (!profile) return { total: 0, completion: 0, chart: [] };
     const total = historyWishes.length;
     const completed = historyWishes.filter(w => w.is_completed).length;
     const completion = total === 0 ? 0 : Math.round((completed / total) * 100);
     const days = [...Array(7)].map((_, i) => {
        const d = new Date(); d.setDate(d.getDate() - i); return d.toDateString();
     }).reverse();
     const chart = days.map(day => ({
        day: day.split(' ')[0],
        count: historyWishes.filter(w => new Date(w.created_at).toDateString() === day).length
     }));
     return { total, completion, chart };
  };

  if (initializing) return (
     <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <ModernBackground /><Loader2 className="animate-spin text-teal-600 h-10 w-10"/>
     </div>
  );

  return (
     <>
       {view === 'LANDING' && <LandingView setView={setView} />}
       {view === 'AUTH' && (
          <AuthView 
             isSignUp={isSignUp} setIsSignUp={setIsSignUp}
             email={authEmail} setEmail={setAuthEmail}
             password={authPassword} setPassword={setAuthPassword}
             onSubmit={handleAuth} loading={loading} error={error}
             onBack={() => setView('LANDING')}
          />
       )}
       {view === 'ONBOARDING' && (
          <OnboardingView 
             username={usernameInput} setUsername={setUsernameInput}
             onSubmit={handleCreateProfile} loading={loading} error={error}
             onLogout={async () => { await supabase.auth.signOut(); }}
          />
       )}
       {view === 'CONNECT' && (
          <ConnectView 
             partnerName={partnerUsernameInput} setPartnerName={setPartnerUsernameInput}
             myUsername={profile?.username}
             onSubmit={handleConnect} loading={loading} error={error}
             onLogout={async () => { await supabase.auth.signOut(); }}
          />
       )}
       {view === 'DASHBOARD' && (
          <DashboardView 
             profile={profile} partnerProfile={partnerProfile} wishes={wishes}
             stats={calculateStats()} remaining={10 - wishes.filter(w => w.sender_id === profile?.id).length}
             wishInput={wishInput} setWishInput={setWishInput}
             onSendWish={handleSendWish} onToggleWish={handleToggleWish} onDeleteWish={handleDeleteWish}
             onLogout={async () => { await supabase.auth.signOut(); }} onDelink={handleDelink}
             loading={loading} error={error}
             menuOpen={menuOpen} setMenuOpen={setMenuOpen}
             onUpdateUsername={handleUpdateUsername}
          />
       )}
       {(view === 'ADMIN_LOGIN' || view === 'ADMIN_DASHBOARD') && (
          <AdminView 
             onBack={() => { setView('LANDING'); setAdminProfiles(null); }}
             onLogin={handleAdminLogin}
             user={adminUser} setUser={setAdminUser}
             pass={adminPass} setPass={setAdminPass}
             profiles={adminProfiles} error={error} loading={loading}
             onClearAll={handleAdminClear} onRefresh={fetchAdminData}
          />
       )}
     </>
  );
};

export default App;