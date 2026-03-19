import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { motion } from 'framer-motion';
import { Shield, Brain, Heart, Zap, Globe, Users, Target, Rocket, Lock, Sun } from 'lucide-react';

const About = () => {
  const commandments = [
    { title: "Privacy is a Human Right", desc: "Your data never leaves your device. Period." },
    { title: "Humanity First", desc: "Algorithms should serve humans, not the other way around." },
    { title: "No Rage Bait", desc: "A feed designed for peace, not engagement via anger." },
    { title: "Local Intelligence", desc: "AI that lives with you, not on a server farm." },
    { title: "Digital Sovereignty", desc: "You own every byte of your digital life." },
    { title: "Real-World Connection", desc: "The app's goal is to make you put it down." },
    { title: "Anti-Addiction by Design", desc: "No infinite scrolls. No ghost notifications." },
    { title: "Pure Content", desc: "Verified human creators only. No AI slop." },
    { title: "Radical Transparency", desc: "Open-source core logic. No hidden manipulation." },
    { title: "Sustainable Social", desc: "Built to last decades, not to exit in 3 years." }
  ];

  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white overflow-hidden">
      <Helmet>
        <title>The Vision | UNSEEK - The Rebellion Against Toxic Social Media</title>
        <meta name="description" content="Read the 10 Commandments of UNSEEK. Why we're building the world's first anti-social social app." />
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-24 container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl"
        >
          <span className="text-foudre-magenta font-mono text-sm uppercase tracking-[0.4em] mb-8 block font-bold">The Great Reset — 2026</span>
          <h1 className="text-[clamp(3.5rem,12vw,10rem)] font-display uppercase italic leading-[0.8] mb-16 text-foudre-black">
            BEYOND <br />
            <span className="text-foudre-magenta">ADDICTION.</span>
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 text-2xl md:text-3xl text-foudre-black/80 leading-tight font-display italic uppercase">
            <p>
              We didn't build UNSEEK to be another app. We built it to be a <span className="text-foudre-magenta">sanctuary</span>.
            </p>
            <p className="opacity-40">
              In a world optimized for your attention, we optimized for your <span className="text-foudre-black font-bold">presence</span>.
            </p>
          </div>
        </motion.div>
      </section>

      {/* The 10 Commandments (New V2 Section) */}
      <section className="py-32 bg-foudre-black text-foudre-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
             <h2 className="text-6xl md:text-8xl font-display uppercase italic leading-none max-w-2xl">The UNSEEK <br /> <span className="text-foudre-yellow">Commandments</span></h2>
             <p className="text-xl opacity-60 max-w-xs font-medium">The laws that govern our code and our community. Non-negotiable.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-1 bg-foudre-white/10 rounded-[4rem] overflow-hidden border border-foudre-white/10">
             {commandments.map((cmd, i) => (
               <div key={i} className="p-12 bg-foudre-black hover:bg-foudre-magenta/20 transition-colors group flex gap-8">
                  <span className="text-4xl font-display text-foudre-yellow opacity-40 group-hover:opacity-100 transition-opacity italic">{(i+1).toString().padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-3xl font-display uppercase italic mb-4">{cmd.title}</h3>
                    <p className="text-xl opacity-60 font-medium leading-relaxed">{cmd.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* The Soul: On-Device AI */}
      <section className="py-32 bg-foudre-cream">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row gap-24 items-center">
              <div className="flex-1 order-2 md:order-1">
                 <div className="aspect-[4/5] bg-foudre-magenta rounded-[4rem] shadow-[25px_25px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center p-20 relative overflow-hidden">
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                      transition={{ duration: 6, repeat: Infinity }}
                      className="relative z-10"
                    >
                       <Zap className="size-64 text-foudre-yellow fill-foudre-yellow drop-shadow-[0_20px_50px_rgba(255,193,7,0.5)]" />
                    </motion.div>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
                 </div>
              </div>
              <div className="flex-1 order-1 md:order-2">
                 <span className="font-mono text-xs uppercase tracking-[0.6em] mb-8 block text-foudre-magenta font-bold">Technical Philosophy</span>
                 <h2 className="text-6xl md:text-[6vw] font-display uppercase italic leading-[0.9] mb-12">Intelligence <br /> Without <br /> Intrusion.</h2>
                 <p className="text-2xl text-foudre-black/60 font-medium leading-relaxed mb-12">
                   Your AI Pet isn't a surveillance bot. It's a 2B-parameter companion that runs on your NPU. It doesn't report to HQ. It reports to you.
                 </p>
                 <div className="grid grid-cols-2 gap-8">
                    <div className="p-8 bg-foudre-white border-2 border-foudre-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                       <Lock className="size-8 mb-4 text-foudre-magenta" />
                       <h4 className="text-xl font-display uppercase italic mb-2">Private Keys</h4>
                       <p className="text-xs opacity-60 uppercase font-bold tracking-widest">End-to-End Soul Encryption</p>
                    </div>
                    <div className="p-8 bg-foudre-white border-2 border-foudre-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                       <Sun className="size-8 mb-4 text-foudre-yellow fill-foudre-yellow" />
                       <h4 className="text-xl font-display uppercase italic mb-2">Zero Latency</h4>
                       <p className="text-xs opacity-60 uppercase font-bold tracking-widest">Instant Local Inference</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Call to Rebellion */}
      <section className="py-40 bg-foudre-yellow">
         <div className="container mx-auto px-6 text-center">
            <h2 className="text-7xl md:text-[10vw] font-display uppercase italic leading-[0.8] mb-16">SEEK THE <br /> UNSEEK.</h2>
            <div className="flex flex-col md:flex-row justify-center gap-8">
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 className="px-12 py-8 bg-black text-foudre-white font-display text-3xl uppercase rounded-full shadow-[12px_12px_0px_0px_rgba(214,51,132,1)]"
               >
                 Join Waitlist
               </motion.button>
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 className="px-12 py-8 bg-foudre-white text-foudre-black border-4 border-foudre-black font-display text-3xl uppercase rounded-full shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
               >
                 Read Manifesto
               </motion.button>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
