import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { Lock, Shield, EyeOff, Key, Database, Globe } from 'lucide-react';

const Privacy = () => {
  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white">
      <Helmet>
        <title>Privacy Policy | UNSEEK - Your Soul is Private</title>
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      <section className="pt-40 pb-20 container mx-auto px-6 max-w-5xl">
        <span className="text-foudre-magenta font-mono text-xs uppercase tracking-[0.5em] mb-6 block font-bold">Privacy Manifesto</span>
        <h1 className="text-6xl md:text-8xl font-display uppercase italic mb-16 leading-none">Privacy That <br /> Actually Means <br /> Something.</h1>
        
        <div className="space-y-20">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
             <div className="p-10 bg-foudre-magenta text-foudre-white rounded-[3rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
                <Lock className="size-12 mb-8 text-foudre-yellow" />
                <h2 className="text-3xl font-display uppercase italic mb-6">On-Device AI</h2>
                <p className="text-xl font-bold opacity-90 leading-relaxed">
                  Your personal 2B-parameter AI Pet runs 100% on your phone. Not on our servers. Not in the cloud. It learns your vibe locally, and its memory stays with you.
                </p>
             </div>
             <div className="p-10 border-4 border-foudre-black rounded-[3rem] bg-foudre-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
                <Shield className="size-12 mb-8 text-foudre-magenta" />
                <h2 className="text-3xl font-display uppercase italic mb-6">No Data Sales</h2>
                <p className="text-xl font-bold text-foudre-black/60 leading-relaxed">
                   We don't sell your data because we don't have it. UNSEEK's business model is built on transparency, not exploitation.
                </p>
             </div>
          </section>

          <section className="space-y-12 max-w-3xl">
            <h2 className="text-4xl font-display uppercase italic border-b-4 border-foudre-magenta inline-block pb-2">The 100% Privacy Promise</h2>
            
            <div className="space-y-8">
              {[
                { title: "Local Memory", desc: "Your Pet uses lightweight on-device LoRA adapters. Your emotional state, nicknames, and inside jokes never leave your encryption keys.", icon: <Database /> },
                { title: "Strictly Human", desc: "We use client-side checks to block deepfakes and AI slop. We protect your reality as much as your privacy.", icon: <EyeOff /> },
                { title: "Decentralized Backbone", desc: "Messages and posts move through a decentralized core. One-tap export gives you everything we have, which is almost nothing.", icon: <Globe /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-8">
                  <div className="size-14 bg-foudre-black text-foudre-yellow rounded-2xl flex items-center justify-center flex-shrink-0">
                    {React.cloneElement(item.icon, { className: "size-6" })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-display uppercase italic mb-2">{item.title}</h3>
                    <p className="text-lg text-foudre-black/60 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="p-12 bg-foudre-black text-foudre-white rounded-[4rem] text-center border-4 border-foudre-yellow">
             <Key className="size-16 text-foudre-yellow mx-auto mb-8" />
             <h2 className="text-4xl font-display uppercase italic mb-6">Seek the Unseek, Stay Private.</h2>
             <p className="text-xl opacity-60 max-w-xl mx-auto font-medium">
               In the age of surveillance, privacy is the ultimate rebellion. UNSEEK is your fortress.
             </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Privacy;
