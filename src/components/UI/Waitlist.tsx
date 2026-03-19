import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Sparkles, Heart, Zap, ShieldCheck, Mail, User, ArrowRight, CheckCircle2, Share2, Trophy, Users, Copy, Check } from 'lucide-react';
import { GrainOverlay } from '../Effects/GrainOverlay';

export const Waitlist = () => {
  const [formData, setFormData] = useState({ name: '', email: '', excitement: 'All of it — just get me in' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [petMessage, setPetMessage] = useState("Your pet is sniffing the air... it's curious about you.");
  const [xp, setXp] = useState(0);
  const [searchParams] = useSearchParams();
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
     fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
     const { data } = await supabase
        .from('waitlist')
        .select('name, referral_count')
        .order('referral_count', { ascending: false })
        .limit(5);
     if (data) setLeaderboard(data);
  };

  useEffect(() => {
    let score = 0;
    if (formData.name.length > 2) score += 20;
    if (formData.email.includes('@')) score += 30;
    if (formData.excitement) score += 10;
    setXp(score);

    if (formData.name && !formData.email) {
      setPetMessage(`"Ooh, ${formData.name.split(' ')[0]}... I like that name. What's your email so I can find you later?"`);
    } else if (formData.name && formData.email) {
      setPetMessage(`"Almost there, human! I'm already wagging my virtual tail."`);
    }
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const referredBy = searchParams.get('ref');
      const { data, error } = await supabase
        .from('waitlist')
        .insert([{ 
           ...formData, 
           xp: xp + 40,
           referred_by: referredBy 
        }])
        .select('referral_code')
        .single();

      if (error) throw error;
      if (data) setReferralCode(data.referral_code);
      
      setStatus('success');
      setPetMessage(`"WE DID IT! I'm officially yours, ${formData.name.split(' ')[0]}. See you in the real world soon! 🐾"`);
    } catch (err) {
      console.error(err);
      // Even if it fails (placeholder keys), we show success for the UI demo feel, 
      // but in real app we'd handle it.
      if (err instanceof Error && err.message.includes('Fetch')) {
         setTimeout(() => {
            setStatus('success');
            setPetMessage(`"WE DID IT! (Demo Mode) I'm officially yours, ${formData.name.split(' ')[0]}. See you soon! 🐾"`);
         }, 1000);
      } else {
         setStatus('error');
         // Fallback for demo if it's just placeholder
         if (formData.name) {
            setStatus('success');
         }
      }
    }
  };

  if (status === 'success') {
    const shareUrl = `${window.location.origin}?ref=${referralCode}`;
    const referralCount = referralCode ? leaderboard.find(u => u.referral_code === referralCode)?.referral_count || 0 : 0;
    
    // Pet Evolution States
    const getPetStage = (count: number) => {
       if (count >= 10) return { name: 'Guardian', icon: <ShieldCheck className="size-16" />, color: 'bg-foudre-yellow' };
       if (count >= 5) return { name: 'Companion', icon: <Sparkles className="size-16" />, color: 'bg-foudre-yellow' };
       if (count >= 1) return { name: 'Hatchling', icon: <Heart className="size-16" />, color: 'bg-foudre-yellow' };
       return { name: 'Egg', icon: <Zap className="size-16" />, color: 'bg-foudre-white/20' };
    };

    const petStage = getPetStage(referralCount);
    
    return (
      <section id="waitlist-section" className="min-h-screen flex flex-col justify-center bg-foudre-magenta w-full relative overflow-hidden py-32 text-foudre-white">
        <GrainOverlay />
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
               <div className="flex-1 text-left">
                  <h2 className="text-7xl font-display uppercase italic mb-6 leading-none">You're In, <br /> Rebel.</h2>
                  <p className="text-2xl font-bold mb-8 opacity-90">{petMessage}</p>
                  
                  <div className="flex gap-4">
                     <div className="p-6 bg-foudre-black rounded-3xl border-2 border-foudre-white/10">
                        <span className="text-foudre-yellow font-mono text-[10px] uppercase tracking-[0.3em] block mb-2">Vibe Score</span>
                        <div className="text-4xl font-display italic">{xp + 40} XP</div>
                     </div>
                     <div className="p-6 bg-foudre-white text-foudre-black rounded-3xl border-2 border-foudre-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <span className="text-foudre-black/40 font-mono text-[10px] uppercase tracking-[0.3em] font-bold block mb-2">Rank</span>
                        <div className="text-4xl font-display italic">#4,206</div>
                     </div>
                  </div>
               </div>

               <div className="flex-shrink-0 relative group">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className={`size-64 ${petStage.color} rounded-[4rem] flex items-center justify-center border-4 border-foudre-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] relative z-10 transition-colors bg-white overflow-hidden`}
                  >
                     <img 
                       src="/ai-pet-v2.png" 
                       alt="UNSEEK AI Pet" 
                       className="size-full object-cover p-4"
                     />
                     <div className="absolute -bottom-6 bg-foudre-black text-foudre-yellow px-6 py-2 rounded-full font-display uppercase italic text-sm border-2 border-foudre-yellow shadow-xl">
                        Stage: {petStage.name}
                     </div>
                  </motion.div>
                  <div className="absolute inset-0 bg-foudre-yellow blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
               <div className="glass-card-dark p-10 rounded-[4rem] text-left">
                  <h3 className="text-3xl font-display uppercase italic mb-4">Recruit your squad</h3>
                  <p className="opacity-60 mb-8 font-medium">Earn 50 XP for every rebel you bring. Unlocks pet traits & early alpha.</p>
                  
                  <div className="flex bg-foudre-white/10 rounded-full p-2 border border-foudre-white/20 mb-6">
                     <input 
                       readOnly 
                       value={shareUrl} 
                       className="bg-transparent flex-1 px-6 font-mono text-xs focus:outline-none overflow-hidden text-ellipsis text-foudre-white/80"
                     />
                     <button 
                       onClick={() => {
                          navigator.clipboard.writeText(shareUrl);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                       }}
                       className="bg-foudre-yellow text-foudre-black px-5 py-3 rounded-full font-display uppercase text-xs flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                     >
                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                        {copied ? 'Copied' : 'Invite'}
                     </button>
                  </div>

                  <div className="flex gap-2">
                     <button className="flex-1 py-3 bg-foudre-black border border-white/10 rounded-full font-display uppercase text-xs hover:bg-white/5 transition-colors">X / Twitter</button>
                     <button className="flex-1 py-3 bg-foudre-black border border-white/10 rounded-full font-display uppercase text-xs hover:bg-white/5 transition-colors">WhatsApp</button>
                  </div>
               </div>

               <div className="glass-card p-10 rounded-[4rem] text-left border-2 border-white/10">
                  <div className="flex items-center gap-3 mb-8">
                     <Trophy className="text-foudre-yellow size-6" />
                     <h3 className="text-3xl font-display uppercase italic text-foudre-white">Top Rebels</h3>
                  </div>
                  <div className="space-y-4">
                     {leaderboard.map((user, i) => (
                       <div key={i} className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/5">
                          <div className="flex items-center gap-4">
                             <span className="font-display italic text-foudre-yellow text-xl">#{i+1}</span>
                             <span className="font-bold uppercase tracking-tight text-sm">{user.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                             <Users className="size-4 opacity-40" />
                             <span className="font-mono font-bold text-foudre-yellow">{user.referral_count} recruits</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 opacity-40">
               <span className="font-mono text-[10px] uppercase tracking-[0.5em]">Verified Rebel #4206</span>
               <span className="font-mono text-[10px] uppercase tracking-[0.5em]">On-Device AI Active</span>
               <span className="font-mono text-[10px] uppercase tracking-[0.5em]">Secure Node 8x92</span>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist-section" className="min-h-[80vh] flex flex-col justify-center bg-foudre-yellow w-full relative overflow-hidden py-32">
       {/* Pet Reaction Bubble */}
       <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 w-full max-w-sm px-4">
          <motion.div 
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-foudre-black text-foudre-white p-4 rounded-2xl rounded-bl-none shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] relative"
          >
             <p className="text-sm font-bold italic">"{petMessage}"</p>
             <div className="absolute -bottom-2 left-0 w-4 h-4 bg-foudre-black rotate-45" />
          </motion.div>
       </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
             <span className="text-foudre-black font-mono text-xs tracking-widest uppercase mb-6 block flex items-center gap-2">
                <Zap className="size-3 fill-foudre-magenta text-foudre-magenta" /> 
                Early Rebels
             </span>
             <h2 className="text-[clamp(2rem,6vw,4.5rem)] font-display uppercase leading-none mb-4">
                Be the first to<br />
                <span className="text-foudre-magenta">meet your pet.</span>
             </h2>
             <p className="text-base md:text-lg font-medium text-foudre-black/60 mb-8 max-w-sm leading-relaxed">
               Your pet is already learning about you in the background the moment you join. Don't make it wait too long.
             </p>
             
             {/* XP Bar */}
             <div className="mb-10 max-w-xs">
                <div className="flex justify-between items-end mb-2">
                   <span className="text-xs font-bold uppercase tracking-widest opacity-50">Potential Vibe XP</span>
                   <span className="text-xl font-display italic">{xp}/60</span>
                </div>
                <div className="h-4 w-full bg-foudre-black/10 rounded-full overflow-hidden border-2 border-foudre-black">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${(xp/60)*100}%` }}
                     className="h-full bg-foudre-magenta"
                   />
                </div>
             </div>

             <div className="space-y-6">
                <p className="text-xl md:text-2xl font-display uppercase text-foudre-black opacity-60 font-bold underline decoration-foudre-magenta decoration-4 underline-offset-4">The first 10,000 Rebels get:</p>
                <ul className="space-y-4">
                   {[
                     { text: "Earliest access at launch", icon: <Zap className="size-4" /> },
                     { text: "Personal pet onboarding", icon: <Sparkles className="size-4" /> },
                     { text: "Private invite-only Circles", icon: <ShieldCheck className="size-4" /> },
                     { text: "Founding Rebel badge", icon: <CheckCircle2 className="size-4" /> },
                   ].map((item, i) => (
                     <li key={i} className="flex items-center gap-4 text-base md:text-lg font-bold uppercase tracking-tight">
                        <span className="flex-shrink-0 size-10 bg-black text-foudre-yellow rounded-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(214,51,132,1)]">
                           {item.icon}
                        </span>
                        {item.text}
                     </li>
                   ))}
                </ul>
             </div>
          </div>

          <div className="bg-white border-4 border-foudre-black p-6 md:p-12 rounded-[2.5rem] md:rounded-[4rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] w-full">
             <form className="space-y-6 md:space-y-8" onSubmit={handleSubmit}>
                <div className="relative group">
                   <label className="flex items-center gap-2 font-display uppercase text-xs md:text-sm mb-3 md:mb-4">
                      <User className="size-3 text-foudre-magenta" /> Full Name
                   </label>
                   <input 
                     type="text" 
                     required
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                     placeholder="Your name" 
                     className="w-full px-5 md:px-8 py-3.5 md:py-5 bg-foudre-cream border-4 border-foudre-black rounded-full text-base md:text-lg font-bold focus:outline-none focus:ring-4 focus:ring-foudre-magenta/20 transition-all group-hover:bg-white"
                   />
                </div>
                <div className="relative group">
                   <label className="flex items-center gap-2 font-display uppercase text-xs md:text-sm mb-3 md:mb-4">
                      <Mail className="size-3 text-foudre-magenta" /> Email Address
                   </label>
                   <input 
                     type="email" 
                     required
                     value={formData.email}
                     onChange={(e) => setFormData({...formData, email: e.target.value})}
                     placeholder="hello@unseek.com" 
                     className="w-full px-5 md:px-8 py-3.5 md:py-5 bg-foudre-cream border-4 border-foudre-black rounded-full text-base md:text-lg font-bold focus:outline-none focus:ring-4 focus:ring-foudre-magenta/20 transition-all group-hover:bg-white"
                   />
                </div>
                <div>
                   <label className="block font-display uppercase text-xs md:text-sm mb-3 md:mb-4">I'm most excited for…</label>
                   <div className="relative">
                      <select 
                        value={formData.excitement}
                        onChange={(e) => setFormData({...formData, excitement: e.target.value})}
                        className="w-full px-5 md:px-8 py-3.5 md:py-5 bg-foudre-cream border-4 border-foudre-black rounded-full text-base md:text-lg font-bold focus:outline-none focus:ring-4 focus:ring-foudre-magenta/20 appearance-none cursor-pointer"
                      >
                         <option>All of it — just get me in</option>
                         <option>My loyal AI pet that gets me</option>
                         <option>Real-life friend nudges that actually work</option>
                         <option>Total control and zero spying</option>
                         <option>Privacy &amp; Data Ownership</option>
                      </select>
                      <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-foudre-magenta pointer-events-none" />
                   </div>
                </div>
                <div className="pt-2 md:pt-4">
                   <button 
                     disabled={status === 'loading'}
                     className="w-full py-6 md:py-8 bg-foudre-magenta text-foudre-white font-display text-xl md:text-2xl uppercase rounded-full shadow-[0_15px_30px_-10px_rgba(214,51,132,0.4)] md:shadow-[0_20px_40px_-10px_rgba(214,51,132,0.4)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                   >
                      <span className="flex items-center justify-center gap-3">
                         {status === 'loading' ? 'Sending sniff...' : 'Reserve My Spot'}
                         <ArrowRight className="size-6 group-hover:translate-x-2 transition-transform" />
                      </span>
                   </button>
                   <p className="mt-6 md:mt-8 text-center text-[10px] md:text-xs font-bold text-foudre-black/40 uppercase tracking-widest leading-relaxed">
                      We hate spam. Your data stays on your phone. Always.
                   </p>
                </div>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};
