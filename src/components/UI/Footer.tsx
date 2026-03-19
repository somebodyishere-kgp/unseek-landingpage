import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.85, 1], [0.8, 1.1]);
  const opacity = useTransform(scrollYProgress, [0.85, 0.95, 1], [0, 0.1, 0.2]);
  const letterSpacing = useTransform(scrollYProgress, [0.85, 1], ["0.05em", "-0.02em"]);

  return (
    <footer className="bg-foudre-black text-foudre-white pt-40 pb-20 px-0 relative overflow-hidden w-full">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-40">
           <h2 className="text-4xl md:text-6xl font-display uppercase italic mb-8">
             "Privacy isn't a feature. It's the foundation."
           </h2>
           <div className="h-1 w-20 bg-foudre-yellow mb-12" />
           <p className="text-xl md:text-2xl text-foudre-white/60 font-medium max-w-2xl mb-12">
             Made with fire in Kharagpur, India. Built by people tired of being the product of current social media.
           </p>
           <Link to="/privacy" className="text-foudre-yellow font-display text-xl uppercase underline decoration-2 underline-offset-8">
             Read Our Full Privacy Promise
           </Link>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-20 border-t border-foudre-white/10 gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl uppercase tracking-tighter">UNSEEK — 2026</span>
            <span className="text-[10px] font-bold text-foudre-white/30 uppercase tracking-widest">Seek the Unseek. Your data. Your rules. Always.</span>
          </div>
           <div className="flex gap-8 text-foudre-white/40 font-bold uppercase text-xs">
              <Link to="/about" className="hover:text-foudre-white transition-colors">About</Link>
              <Link to="/blog" className="hover:text-foudre-white transition-colors">Blog</Link>
              <Link to="/privacy" className="hover:text-foudre-white transition-colors">Privacy</Link>
              <a href="https://twitter.com/unseek" target="_blank" rel="noopener noreferrer" className="hover:text-foudre-white transition-colors">Twitter</a>
           </div>
        </div>
      </div>

      {/* Massive Morphing Branding */}
      <div className="relative mt-20 pointer-events-none select-none border-t border-foudre-white/5 pt-10 w-full overflow-hidden flex justify-center">
        <motion.h1 
          style={{ 
            scale: useTransform(scrollYProgress, [0.85, 1], [0.4, 1]), 
            opacity: useTransform(scrollYProgress, [0.85, 0.95, 1], [0.1, 0.6, 1]), 
            letterSpacing: useTransform(scrollYProgress, [0.85, 1], ["0.1em", "-0.02em"]),
            originY: 1
          }}
          className="text-[17.5vw] font-display leading-[0.7] text-foudre-white text-center uppercase tracking-tight whitespace-nowrap"
        >
          Unseek
        </motion.h1>
      </div>
      
      <div className="text-center py-12 md:py-20 bg-black text-white font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] relative z-20 border-t border-foudre-white/5 mt-20">
         © 2026 UNSEEK • Seek the Unseek.
      </div>
    </footer>
  );
};
