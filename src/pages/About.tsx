import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { motion } from 'framer-motion';
import { Shield, Brain, Heart, Zap, Globe, Users } from 'lucide-react';

const About = () => {
  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white overflow-hidden">
      <Helmet>
        <title>About | UNSEEK - The World's First Social App With a Loyal AI Pet</title>
        <meta name="description" content="UNSEEK is the rebellion against toxic social media. Built around a private on-device AI Pet that wants you to log off and live." />
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <span className="text-foudre-magenta font-mono text-sm uppercase tracking-[0.4em] mb-6 block">The Manifesto — 2026</span>
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-display uppercase italic leading-[0.85] mb-12 text-foudre-black">
            CONNECTION <br />
            <span className="text-foudre-magenta">WITHOUT</span> <br />
            SURVEILLANCE.
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-xl md:text-2xl text-foudre-black/80 leading-relaxed font-medium">
            <p>
              In 2026, social media is exhausted. Instagram makes you compare, X makes you rage, and every "alternative" just copied the same addiction machine.
            </p>
            <p className="text-foudre-black">
              Users are done. They want feeds without rage bait, and an app that finally respects their time instead of stealing it. <strong>Enter UNSEEK.</strong>
            </p>
          </div>
        </motion.div>
      </section>

      {/* The Broken Model Section */}
      <section className="py-32 bg-foudre-black text-foudre-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-display uppercase italic mb-8">The Broken Model We’re Burning Down</h2>
            <p className="text-xl md:text-2xl opacity-60">Every major social app today runs on the same toxic equation: More time on screen = more money.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Zero Ads", desc: "No dopamine-driven algorithms designed to sell your attention to the highest bidder.", icon: <Zap /> },
              { title: "100% Human", desc: "No AI-generated slop. Client-side checks block deepfakes to keep the feed pure.", icon: <Users /> },
              { title: "On-Device AI", desc: "Your pet lives on your phone. Not on our servers. Your soul stays private.", icon: <Shield /> },
            ].map((item, i) => (
              <div key={i} className="p-10 border border-foudre-white/10 rounded-[3rem] bg-foudre-white/5 hover:bg-foudre-magenta/10 transition-colors group">
                <div className="size-16 bg-foudre-yellow text-foudre-black rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {React.cloneElement(item.icon as React.ReactElement, { className: "size-8" })}
                </div>
                <h3 className="text-3xl font-display uppercase mb-4 italic">{item.title}</h3>
                <p className="text-lg opacity-60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Star: AI Pet */}
      <section className="py-32 bg-foudre-magenta text-foudre-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="flex-1">
              <span className="font-mono text-xs uppercase tracking-[0.5em] mb-8 block opacity-60">The Soul of the App</span>
              <h2 className="text-6xl md:text-8xl font-display uppercase italic leading-none mb-10">Your Loyal <br /> AI Pet</h2>
              <div className="space-y-6 text-xl md:text-2xl font-bold opacity-90">
                <p>It's a 2B-parameter companion that lives entirely on your phone.</p>
                <p>Over weeks, it learns your emotional patterns and becomes eerily good at knowing when you need a nudge, a vent, or a "go touch grass" reminder.</p>
                <div className="p-6 bg-foudre-black/20 rounded-2xl border border-foudre-white/10 italic">
                  "Hey human, you’ve been here 37 minutes... Go make memories. I’ll be waiting."
                </div>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square bg-foudre-yellow rounded-[4rem] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden border-4 border-foudre-black">
                 {/* Imagine a cute 3D pet or an illustration here */}
                 <Heart className="size-40 text-foudre-black fill-foudre-black animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-32 bg-foudre-cream">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
             <h2 className="text-5xl md:text-7xl font-display uppercase italic mb-12">Privacy That Actually Means Something</h2>
             <ul className="space-y-12">
               {[
                 { title: "Local First", desc: "Incremental LoRA personalization updates only while charging. 5–15 MB adapters stay with you." },
                 { title: "One-Tap Export", desc: "Download everything—posts, chats, and your Pet’s full memory—anytime you want." },
                 { title: "100% Private", desc: "We don't track your taps. We don't sell your soul. We don't even have a 'cloud' that knows who you are." }
               ].map((item, i) => (
                 <li key={i} className="flex gap-8 border-l-4 border-foudre-magenta pl-8">
                   <div>
                     <h3 className="text-2xl font-display uppercase italic mb-2">{item.title}</h3>
                     <p className="text-xl text-foudre-black/60 leading-relaxed font-medium">{item.desc}</p>
                   </div>
                 </li>
               ))}
             </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 bg-foudre-yellow text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl md:text-[8vw] font-display uppercase italic leading-none mb-12">Ready to <br /> seek the unseek?</h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo(0, 0)}
            className="px-12 py-6 bg-foudre-magenta text-foudre-white font-display text-2xl uppercase rounded-full shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
          >
            Join the Rebellion
          </motion.button>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default About;
