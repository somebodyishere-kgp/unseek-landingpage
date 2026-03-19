import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { ArrowRight, BookOpen, Clock, Heart, Zap, Sparkles, Brain, Lock } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "The Architecture of a Loyal Soul",
      excerpt: "How we fit a 2-billion parameter personality into your smartphone's NPU without draining your battery or your privacy.",
      date: "March 19, 2026",
      readTime: "12 min read",
      category: "Engineering",
      color: "bg-foudre-magenta",
      icon: <Brain />
    },
    {
      title: "Why 'Engagement' is a Fail Metric",
      excerpt: "Inside UNSEEK's anti-dopamine feed. Why we celebrate every time a user closes the app to go meet a real friend.",
      date: "March 18, 2026",
      readTime: "8 min read",
      category: "Philosophy",
      color: "bg-foudre-yellow",
      icon: <Zap />
    },
    {
      title: "On-Device LoRA: Private Personalization",
      excerpt: "Exploring the technical breakthroughs that allow your AI pet to learn your quirks without ever sending a single packet home.",
      date: "March 15, 2026",
      readTime: "10 min read",
      category: "Privacy",
      color: "bg-foudre-black",
      icon: <Lock />
    },
    {
      title: "The End of the Infinite Scroll",
      excerpt: "Why the feed of the future is finite, deliberate, and entirely human-verified. No deepfakes, no slop, just souls.",
      date: "March 12, 2026",
      readTime: "6 min read",
      category: "Vision",
      color: "bg-foudre-magenta",
      icon: <Sparkles />
    }
  ];

  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white">
      <Helmet>
        <title>The Journal | UNSEEK - Engineering a Rebellion</title>
        <meta name="description" content="Technical and philosophical deep-dives into the future of social media. Read the UNSEEK journal." />
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      <section className="pt-48 pb-24 container mx-auto px-6">
        <div className="max-w-4xl mb-32">
           <span className="text-foudre-magenta font-mono text-xs uppercase tracking-[0.6em] mb-8 block font-black">Engineering a Rebellion</span>
           <h1 className="text-7xl md:text-[9vw] font-display uppercase italic leading-[0.85] text-foudre-black">THE <br /> <span className="text-foudre-magenta underline decoration-foudre-yellow decoration-[15px] underline-offset-[20px]">JOURNAL.</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
           {posts.map((post, i) => (
             <div key={i} className="group cursor-pointer">
                <div className={`aspect-square ${post.color} rounded-[4rem] border-4 border-foudre-black shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] mb-12 overflow-hidden relative p-16 flex flex-col justify-between transition-all group-hover:-translate-y-4 group-hover:shadow-[25px_25px_0px_0px_rgba(0,0,0,1)]`}>
                   <div className="flex justify-between items-start">
                      <div className="bg-black/20 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                        {React.cloneElement(post.icon as React.ReactElement, { className: "size-12 text-foudre-white" })}
                      </div>
                      <div className="text-foudre-white bg-black/40 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-white/10">{post.category}</div>
                   </div>
                   <div>
                      <h2 className="text-4xl lg:text-5xl font-display uppercase italic text-foudre-white leading-[0.9] group-hover:underline underline-offset-[12px] decoration-[6px]">{post.title}</h2>
                   </div>
                </div>
                <div className="px-6">
                   <div className="flex items-center gap-8 text-xs font-black uppercase tracking-[0.2em] text-foudre-black/40 mb-8 font-mono">
                      <span className="flex items-center gap-2"><Clock className="size-4" /> {post.readTime}</span>
                      <span className="flex items-center gap-2"><BookOpen className="size-4" /> {post.date}</span>
                   </div>
                   <p className="text-2xl text-foudre-black/70 font-medium leading-relaxed mb-10">{post.excerpt}</p>
                   <button className="flex items-center gap-4 font-display uppercase text-foudre-black group-hover:text-foudre-magenta transition-colors italic text-2xl decoration-4 underline-offset-8 underline decoration-foudre-magenta/30">
                      Deep Dive <ArrowRight className="size-6 group-hover:translate-x-3 transition-transform" />
                   </button>
                </div>
             </div>
           ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Blog;
