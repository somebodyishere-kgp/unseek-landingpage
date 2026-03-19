import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { Lock, Shield, EyeOff, Key, Database, Globe, Scale, Heart, Zap, History } from 'lucide-react';

const Privacy = () => {
  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white">
      <Helmet>
        <title>Professional Privacy Policy | UNSEEK - Your Soul is Private</title>
        <meta name="description" content="Technical breakdown of UNSEEK's local-first privacy architecture. How we protect your data in 2026." />
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      <section className="pt-48 pb-24 container mx-auto px-6 max-w-6xl">
        <span className="text-foudre-magenta font-mono text-xs uppercase tracking-[0.6em] mb-8 block font-bold">The Privacy Standard — v2.0</span>
        <h1 className="text-7xl md:text-[8vw] font-display uppercase italic mb-20 leading-[0.85]">PRIVACY AS <br /> AN <span className="text-foudre-magenta">ARCHITECTURE.</span></h1>
        
        <div className="space-y-32">
          {/* Section 1: The Local-First Philosophy */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
             <div>
                <h2 className="text-4xl font-display uppercase italic mb-8 border-b-4 border-foudre-magenta inline-block pb-2">1. Local Intelligence</h2>
                <div className="space-y-6 text-xl font-medium text-foudre-black/70 leading-relaxed">
                   <p>Unlike traditional AI social platforms, UNSEEK does not process your personal data on centralized server farms. Your AI companion is a 2B-parameter Large Language Model (LLM) that resides entirely within your device's Secure Enclave/NPU.</p>
                   <p>Personalization happens through <span className="text-foudre-black font-bold">Incremental LoRA (Low-Rank Adaptation)</span>. These lightweight 5–15 MB adapters store your pet’s learning about your personality, but they never leave your device.</p>
                </div>
             </div>
             <div className="p-12 bg-foudre-black text-foudre-white rounded-[4rem] shadow-[20px_20px_0px_0px_rgba(214,51,132,1)]">
                <Database className="size-12 mb-8 text-foudre-yellow" />
                <h3 className="text-2xl font-display uppercase italic mb-4">Storage Metrics</h3>
                <ul className="space-y-4 font-mono text-sm opacity-60 uppercase tracking-widest">
                   <li>• Model: 2B GGUF / Int4</li>
                   <li>• Local Data: ~200MB Peak</li>
                   <li>• Cloud Sync: 0 bytes/month</li>
                   <li>• Data Sales: Impossible</li>
                </ul>
             </div>
          </section>

          {/* Section 2: Data Ownership */}
          <section className="space-y-16">
             <div className="max-w-3xl">
                <h2 className="text-4xl font-display uppercase italic mb-8 border-b-4 border-foudre-magenta inline-block pb-2">2. Sovereign Sovereignty</h2>
                <p className="text-2xl font-bold leading-tight mb-12">You own your digital soul. We are merely the architects of the fortress.</p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "Zero Tracking", desc: "No heatmaps. No session recordings. No 'anonymized' telemetry. We don't even know if you're using the app right now.", icon: <EyeOff /> },
                  { title: "Full Export", desc: "One-tap export of your pet's full neural memory. Take your 'soul' to any other compatible node anytime.", icon: <Key /> },
                  { title: "No Metadata", desc: "We use onion-routing for message delivery. Even our backbone doesn't see which IP is talking to whom.", icon: <Globe /> }
                ].map((item, i) => (
                  <div key={i} className="p-10 border-4 border-foudre-black rounded-[3rem] bg-foudre-white hover:bg-foudre-cream transition-colors">
                    <div className="size-14 bg-foudre-magenta text-foudre-white rounded-2xl flex items-center justify-center mb-8">
                       {React.cloneElement(item.icon, { className: "size-7" })}
                    </div>
                    <h3 className="text-2xl font-display uppercase italic mb-4">{item.title}</h3>
                    <p className="text-lg text-foudre-black/60 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
          </section>

          {/* Section 3: Professional Rules */}
          <section className="bg-foudre-yellow p-12 md:p-24 rounded-[5rem] border-4 border-foudre-black">
             <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-6 mb-12">
                   <Scale className="size-16 text-foudre-magenta" />
                   <h2 className="text-5xl md:text-7xl font-display uppercase italic leading-none">The Rebel <br /> Protocol</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm md:text-base font-bold uppercase tracking-widest border-t-4 border-foudre-black pt-12">
                   <div className="space-y-8">
                      <div>
                        <h4 className="text-foudre-magenta mb-2">Age and Eligibility</h4>
                        <p>UNSEEK is for humans aged 13+. We use local age-verification that never sees your ID. If you lie, your pet will know.</p>
                      </div>
                      <div>
                        <h4 className="text-foudre-magenta mb-2">Prohibited Conduct</h4>
                        <p>No AI-generated slop. No scraping. No harassment. Our decentralized moderation is community-driven and lightning-fast.</p>
                      </div>
                   </div>
                   <div className="space-y-8">
                      <div>
                        <h4 className="text-foudre-magenta mb-2">Liability</h4>
                        <p>Your pet's actions are yours. We provide the intelligence; you provide the soul. We are not responsible for your missed deadlines.</p>
                      </div>
                      <div>
                        <h4 className="text-foudre-magenta mb-2">Termination</h4>
                        <p>Delete means DELETE. In 2026, 'soft-delete' is a sin. When you kill your account, we purge the local adapters instantly.</p>
                      </div>
                   </div>
                </div>
             </div>
          </section>

          <section className="text-center py-20">
             <History className="size-16 mx-auto mb-8 text-foudre-black/20" />
             <h2 className="text-4xl font-display uppercase italic mb-6 text-foudre-black/40">Last Updated: March 19, 2026</h2>
             <p className="max-w-xl mx-auto font-mono text-xs uppercase tracking-[0.4em] text-foudre-black/40">Revision 8.4-BETA // Secure Hash: 0x92f...a1c</p>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Privacy;
