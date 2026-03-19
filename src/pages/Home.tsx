import React, { Suspense } from 'react';
import { Manifesto } from '../components/UI/Manifesto';
import { Waitlist } from '../components/UI/Waitlist';
import { Hero } from '../components/UI/Hero';
import { Archive } from '../components/UI/Archive';
import { Canvas } from '@react-three/fiber';
import { World } from '../components/Three/World';

const Home = () => {
  return (
    <>
      {/* 3D Background */}
      <div id="world-container" className="fixed inset-0 z-0 pointer-events-none opacity-10 overflow-hidden">
        <Canvas>
          <Suspense fallback={null}>
            <World />
          </Suspense>
        </Canvas>
      </div>

      <Hero />
      
      {/* Manifesto Section (The Hook) */}
      <Manifesto />

      {/* Six Features Section */}
      <Archive />

      {/* Call to Action Section */}
      <section className="bg-foudre-magenta min-h-screen flex flex-col items-center justify-center relative z-10 w-full overflow-hidden py-20">
         <div className="container mx-auto px-6 text-center">
            <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-display text-foudre-white leading-none uppercase mb-12 italic">
               "A sanctuary for presence<br /> in an era of noise."
            </h2>
            <div className="inline-block px-10 py-4 bg-foudre-yellow text-foudre-black font-display text-4xl rounded-full shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] uppercase">
               Unseek 2026
            </div>
         </div>
      </section>

      {/* Waitlist Section */}
      <Waitlist />
    </>
  );
};

export default Home;
