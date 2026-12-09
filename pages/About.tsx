import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <Layout image="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200&h=1600">
      <div className="space-y-16 pb-20">
        <header>
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-unio-pink font-bold uppercase tracking-[0.6em] text-[10px] block mb-4"
          >
            OUR STORY
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-oswald font-bold uppercase leading-tight tracking-tighter text-white mb-8"
          >
            High-tech expertise. <br />
            <span className="bg-unio-gradient bg-clip-text text-transparent italic">Human connection.</span>
          </motion.h2>
        </header>

        <div className="space-y-8 text-zinc-300">
          <p className="text-xl leading-relaxed text-zinc-200 font-normal">
            Savvy IT was founded on a simple realization: the gap between powerful technology and the people who need it is growing wider every day.
          </p>
          <p className="leading-relaxed font-normal">
            We don't just provide "IT support." We provide clarity. We believe that technology should be an invisible engine for your growth, not a constant source of friction. Our approach combines decades of deep technical expertise with a commitment to plain language and transparent partnership.
          </p>
          <p className="leading-relaxed font-normal">
            Based in <span className="text-white font-bold">Taylorville, Illinois</span>, we serve our local community and clients globally. We've helped hundreds of small businesses and high-performing individuals reclaim their time by fixing what's broken and automating what's tedious.
          </p>
        </div>

        <section className="pt-16 border-t border-white/5">
          <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-zinc-500 mb-12">THE SAVVY MANIFESTO</h3>
          <div className="space-y-12">
            {[
              { id: '01.', title: 'Results Over Jargon', desc: "We speak in outcomes, not acronyms. You'll always know exactly what we're doing and why. If you don't understand it, we haven't done our job." },
              { id: '02.', title: 'Proactive Optimization', desc: "A fix is good, but a permanent improvement is better. We look for root causes, not just symptoms. We build systems that last." },
              { id: '03.', title: 'Human-Centric Design', desc: "Systems are only useful if humans can use them effectively. We design for usability, empowerment, and joy in daily operations." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 group"
              >
                <span className="text-unio-pink font-oswald font-bold italic text-4xl group-hover:scale-110 transition-transform">{item.id}</span>
                <div className="space-y-2">
                  <h4 className="text-white font-bold text-lg uppercase tracking-tight group-hover:text-unio-cyan transition-colors">{item.title}</h4>
                  <p className="text-zinc-400 text-sm font-normal max-w-md leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-zinc-900/50 border border-white/5 p-10 rounded-[2.5rem] mt-20 relative overflow-hidden group hover:border-unio-cyan/20 transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-unio-gradient transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700"></div>
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1 space-y-4">
              <h4 className="text-2xl font-oswald font-bold text-white uppercase tracking-tight">Meet the Founder</h4>
              <p className="text-zinc-300 text-sm leading-relaxed font-normal">
                With a passion for bridge-building between human needs and digital power, Renee leads Savvy IT with the belief that anyone can master their technology with the right guide.
              </p>
            </div>
            <div className="w-32 h-32 rounded-3xl bg-unio-cyan/10 border border-unio-cyan/20 flex items-center justify-center text-unio-cyan font-oswald font-bold italic text-4xl shadow-xl shadow-unio-cyan/5 group-hover:rotate-6 transition-transform">
              RI
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;