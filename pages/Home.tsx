import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const words = ["WE FIX.", "WE AUTOMATE.", "WE TRANSFORM.", "WE ARE SAVVY.", "WE ARE HUMAN-CENTERED.", "WE ARE TECH EXPERTS.", "WE ARE SAVVY HUMANS."];
  const typingSpeed = isDeleting ? 40 : 120;

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  const skills = [
    { label: 'TECH SUPPORT', value: 96 },
    { label: 'COACHING & TRAINING', value: 84 },
    { label: 'AI & AUTOMATION', value: 90 },
  ];

  return (
    <Layout image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200">
      <div className="space-y-36">
        {/* Section 1: Hero */}
        <section className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-oswald font-bold uppercase leading-[0.9] tracking-tighter">
              GREETINGS! <br />
              <span className="bg-unio-gradient bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="text-unio-cyan animate-pulse">_</span>
            </h1>
          </div>
          
          <p className="text-zinc-200 text-xl max-w-lg leading-relaxed font-normal">
            We fix your tech, optimize your workflows, and teach you to actually understand it. <span className="text-white font-bold">No Jargon. No Judgments. Just Solutions.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 max-w-xl">
            <NavLink 
              to="/contact"
              className="group relative overflow-hidden bg-unio-gradient text-white py-6 px-10 font-oswald font-bold uppercase tracking-widest text-sm text-center transition-all shadow-xl shadow-unio-pink/30 hover:shadow-unio-pink/50 rounded-2xl"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10">Book a Tech Tune Up</span>
            </NavLink>
            <NavLink 
              to="/services" 
              className="group border-2 border-white/20 text-white py-6 px-10 font-oswald font-bold uppercase tracking-widest text-sm text-center hover:bg-white hover:text-black hover:border-white transition-all rounded-2xl"
            >
              EXPLORE OUR SERVICES
            </NavLink>
          </div>
        </section>

        {/* Section 2: Skills/What We Do */}
        <section className="space-y-16 pt-16 border-t border-white/10">
          <div className="space-y-6">
            <h2 className="text-5xl sm:text-6xl font-oswald font-bold uppercase tracking-tight">
              Our Core <span className="text-unio-pink italic">Focus</span>
            </h2>
          </div>

          <div className="space-y-12 max-w-2xl">
            {skills.map((skill) => (
              <div key={skill.label} className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="font-oswald font-bold text-xs tracking-[0.3em] text-zinc-400 uppercase">{skill.label}</span>
                  <span className="font-oswald font-black text-2xl text-unio-cyan">{skill.value}%</span>
                </div>
                <div className="h-[4px] bg-zinc-900 relative w-full overflow-hidden rounded-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                    className="h-full bg-unio-gradient"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Home;