import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Magnetic } from '../Effects/Magnetic'

export const Navbar = () => {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1])
  const y = useTransform(scrollYProgress, [0, 0.05], [-20, 0])
  const navigate = useNavigate()
  const location = useLocation()

  const handleWaitlistClick = () => {
    if (location.pathname === '/') {
      const element = document.getElementById('waitlist-section')
      element?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/?scroll=waitlist')
    }
  }

  return (
    <motion.nav 
      style={{ opacity, y }}
      className="fixed top-4 md:top-8 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 z-[100] flex items-center justify-between md:justify-center gap-2 md:gap-4 p-1 md:p-2 bg-foudre-white border-2 md:border-4 border-foudre-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
    >
      <Magnetic strength={0.2}>
        <Link to="/" className="flex items-center gap-1 px-4 md:px-6 py-1.5 md:py-2 bg-foudre-black rounded-full cursor-pointer group">
          <span className="text-foudre-white font-display uppercase tracking-widest text-[10px] md:text-sm">UNSEEK</span>
        </Link>
      </Magnetic>
      
      <div className="hidden md:flex items-center gap-2">
        {[
          { name: 'About', path: '/about' },
          { name: 'Blog', path: '/blog' },
          { name: 'Theory', path: '/#theory' },
        ].map((item) => (
          <Magnetic key={item.name} strength={0.3}>
            <Link 
              to={item.path}
              className="px-6 py-2 text-foudre-black hover:bg-foudre-magenta hover:text-foudre-white font-display text-xs transition-all rounded-full uppercase italic"
            >
              {item.name}
            </Link>
          </Magnetic>
        ))}
      </div>

      <Magnetic strength={0.4}>
        <button 
          onClick={handleWaitlistClick}
          className="px-5 md:px-8 py-2 md:py-3 bg-foudre-yellow text-foudre-black font-display text-[10px] md:text-xs uppercase rounded-full border-2 border-foudre-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
        >
          Join Waitlist
        </button>
      </Magnetic>
    </motion.nav>
  )
}
