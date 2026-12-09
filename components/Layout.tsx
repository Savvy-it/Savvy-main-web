import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

interface LayoutProps {
  children: React.ReactNode;
  image: string;
}

const Layout: React.FC<LayoutProps> = ({ children, image }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'HOME' },
    { path: '/services', label: 'IT SUPPORT' },
    { path: '/coaching', label: 'COACHING' },
    { path: '/ai-automation', label: 'AI & AUTOMATION' },
    { path: '/about', label: 'ABOUT' },
    { path: '/contact', label: 'CONTACT' },
  ];

  const emailAddress = "info@savvytechpartners.com";

  return (
    <div className="relative min-h-screen bg-unio-dark text-white selection:bg-unio-cyan selection:text-black">
      
      {/* Global Header */}
      <header className="fixed top-0 left-0 w-full z-[100] flex justify-between items-start pointer-events-none">
        {/* Animated Translucent Header Bar */}
        <motion.div 
          initial={false}
          animate={{ 
            opacity: scrolled ? 1 : 0,
            y: scrolled ? 0 : -20,
            backgroundColor: scrolled ? 'rgba(7, 11, 27, 0.85)' : 'rgba(7, 11, 27, 0)'
          }}
          className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none backdrop-blur-xl border-b border-white/5"
        />

        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="pointer-events-auto relative z-10"
        >
          <NavLink to="/">
            <Logo />
          </NavLink>
        </motion.div>
        
        <div className="p-8 sm:p-12 pointer-events-auto relative z-10">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col gap-2.5 items-end group h-10 justify-center p-2"
            aria-label="Toggle Menu"
          >
            <motion.span 
              animate={isMenuOpen ? { rotate: 45, y: 6, width: 36 } : { rotate: 0, y: 0, width: 36 }}
              className="h-[2px] bg-white block transition-all duration-300 shadow-sm"
            />
            <motion.span 
              animate={isMenuOpen ? { rotate: -45, y: -6, width: 36 } : { rotate: 0, y: 0, width: 26 }}
              className="h-[2px] bg-white block transition-all duration-300 shadow-sm"
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-unio-dark/98 backdrop-blur-2xl flex items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6 sm:gap-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.08, ease: "easeOut" }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => 
                      `text-4xl sm:text-7xl font-oswald font-bold uppercase tracking-tighter transition-all hover:text-unio-cyan ${
                        isActive ? 'text-unio-pink scale-110' : 'text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="absolute bottom-16 text-center text-[11px] font-black uppercase tracking-[0.5em] text-zinc-400">
              <a href={`mailto:${emailAddress}`} className="hover:text-unio-pink transition-colors">{emailAddress}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Content Side */}
        <main className="w-full lg:w-1/2 min-h-screen pt-32 sm:pt-48 pb-12 px-8 sm:px-16 lg:px-24 flex flex-col relative z-10 bg-unio-dark">
          <div className="flex-grow flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Persistent Global Footer */}
          <footer className="mt-28 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">
            <div className="flex items-center gap-4">
              <span className="text-white">© 2025 SAVVY IT</span>
              <span className="hidden sm:block text-zinc-800">|</span>
              <span className="opacity-70">Taylorville, Illinois</span>
            </div>
            <div className="flex gap-10">
              <NavLink to="/about" className="hover:text-unio-pink transition-colors">Strategy</NavLink>
              <NavLink to="/pricing" className="hover:text-unio-cyan transition-colors">Pricing</NavLink>
              <a href={`mailto:${emailAddress}`} className="hover:text-white transition-colors">Support</a>
            </div>
          </footer>
        </main>

        {/* Right Visual Side (Image Slider) */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen sticky top-0 overflow-hidden bg-unio-navy">
          <AnimatePresence mode="wait">
            <motion.div
              key={image}
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <img 
                src={image} 
                alt="Visual contextual asset" 
                className="w-full h-full object-cover grayscale opacity-40 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-unio-dark/90 via-unio-dark/20 to-transparent"></div>
              {/* Noise texture for the image side */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Layout;