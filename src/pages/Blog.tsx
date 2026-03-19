import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/UI/Navbar';
import { Footer } from '../components/UI/Footer';
import { GrainOverlay } from '../components/Effects/GrainOverlay';
import { ArrowRight, BookOpen, Clock, Heart } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "Why we're burning down the broken model",
      excerpt: "Every major social app today runs on the same toxic equation: More time on screen = more money. We're flipping it.",
      date: "March 19, 2026",
      readTime: "6 min read",
      category: "Vision",
      color: "bg-foudre-magenta"
    },
    {
      title: "On-device AI: Why 2B parameters are enough",
      excerpt: "Privacy isn't a feature; it's a technical decision. Here is how we run Gemma-3-2B on your phone.",
      date: "March 15, 2026",
      readTime: "8 min read",
      category: "Tech",
      color: "bg-foudre-yellow"
    },
    {
      title: "The psychology of the AI Pet",
      excerpt: "Can an AI actually care about you? Exploring the emotional bond between humans and their local companions.",
      date: "March 10, 2026",
      readTime: "5 min read",
      category: "Psychology",
      color: "bg-foudre-black"
    }
  ];

  return (
    <main className="bg-foudre-cream min-h-screen font-sans selection:bg-foudre-magenta selection:text-foudre-white">
      <Helmet>
        <title>Blog | UNSEEK - Seek the Unseek</title>
      </Helmet>
      <GrainOverlay />
      <Navbar />
      
      <section className="pt-40 pb-20 container mx-auto px-6">
        <div className="max-w-4xl mb-20">
           <span className="text-foudre-magenta font-mono text-xs uppercase tracking-[0.5em] mb-6 block font-bold">The Journal</span>
           <h1 className="text-6xl md:text-8xl font-display uppercase italic leading-tight text-foudre-black">Seek the <br /> <span className="text-foudre-magenta text-opacity-50">Unseek</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           {posts.map((post, i) => (
             <div key={i} className="group cursor-pointer">
                <div className={`aspect-[16/9] ${post.color} rounded-[2rem] border-4 border-foudre-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] mb-8 overflow-hidden relative p-8 flex flex-col justify-end transition-transform hover:-translate-y-2`}>
                   <div className="absolute top-8 right-8 text-foudre-white bg-black/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">{post.category}</div>
                   <h2 className="text-4xl font-display uppercase italic text-foudre-white leading-none mb-4 group-hover:underline underline-offset-8">{post.title}</h2>
                </div>
                <div className="px-4">
                   <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-foudre-black/40 mb-6 font-mono">
                      <span className="flex items-center gap-2"><Clock className="size-3" /> {post.readTime}</span>
                      <span className="flex items-center gap-2"><BookOpen className="size-3" /> {post.date}</span>
                   </div>
                   <p className="text-xl text-foudre-black/60 font-medium leading-relaxed mb-8">{post.excerpt}</p>
                   <button className="flex items-center gap-3 font-display uppercase text-foudre-black group-hover:text-foudre-magenta transition-colors italic text-lg decoration-2 underline-offset-4 underline">
                      Read Full Entry <ArrowRight className="size-5 group-hover:translate-x-2 transition-transform" />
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
