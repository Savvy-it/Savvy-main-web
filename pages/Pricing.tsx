import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { Check, ArrowRight, Zap, Clock, Building2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Pricing: React.FC = () => {
  const flatRates = [
    {
      tier: 'BASIC',
      price: '$75',
      criteria: 'Remote Single-Issue Resolution',
      features: ['Software bugs & OS errors', 'Remote troubleshooting', 'Single device support', 'Up to 45 mins session'],
      color: 'border-unio-cyan/30'
    },
    {
      tier: 'ADVANCED',
      price: '$150',
      criteria: 'Performance Tuning Bundle',
      features: ['Full system cleanup', 'Malware & virus removal', 'Software installs (up to 3)', 'Up to 90 mins session'],
      color: 'border-unio-pink/40'
    },
    {
      tier: 'COMPLEX',
      price: '$300+',
      criteria: 'Infrastructure & System Design',
      features: ['Network infrastructure', 'Data recovery efforts', 'Hardware replacements', 'Full day on-site (4hr max)'],
      color: 'border-unio-cyan/40'
    }
  ];

  return (
    <Layout image="https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=1200">
      <div className="space-y-32 pb-32">
        {/* Header Section */}
        <section className="space-y-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-unio-pink font-bold uppercase tracking-[0.6em] text-[11px] block">INVESTMENT</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-oswald font-bold uppercase leading-[0.9] tracking-tighter">
            Transparent value, <br />
            <span className="bg-unio-gradient bg-clip-text text-transparent italic">Zero friction.</span>
          </h2>
          <p className="text-zinc-200 text-xl max-w-lg font-normal leading-relaxed">
            We believe in honest work for honest prices. <span className="text-white font-bold">No hidden fees, no technical smoke and mirrors—just results.</span>
          </p>
        </section>

        {/* Flat Rates Grid */}
        <section className="space-y-16">
          <div className="flex items-center gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500 whitespace-nowrap">FLAT RATE PACKAGES</h3>
            <div className="h-[1px] w-full bg-white/5"></div>
          </div>
          <div className="grid grid-cols-1 gap-8">
            {flatRates.map((tier, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className={`p-10 bg-zinc-900/60 backdrop-blur-sm border-l-4 ${tier.color} rounded-r-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-12 group hover:bg-zinc-900 transition-all duration-500 shadow-xl`}
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-5">
                    <span className="text-[11px] font-black tracking-widest bg-unio-cyan/10 px-3 py-1.5 rounded-lg text-unio-cyan border border-unio-cyan/20">{tier.tier}</span>
                    <h4 className="text-2xl sm:text-3xl font-oswald font-bold uppercase tracking-tight text-white">{tier.criteria}</h4>
                  </div>
                  <ul className="flex flex-wrap gap-x-8 gap-y-3 text-zinc-300 text-xs uppercase tracking-widest font-black">
                    {tier.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3">
                        <Check size={14} className="text-unio-pink" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-left md:text-right min-w-[140px]">
                  <span className="text-5xl font-oswald font-bold text-white block group-hover:text-unio-cyan transition-colors">{tier.price}</span>
                  <span className="text-[11px] text-zinc-500 font-black uppercase tracking-[0.2em]">ONE-TIME FEE</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Hourly & Prepaid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-16 border-t border-white/5">
          <div className="space-y-10 p-12 bg-zinc-900/80 rounded-[3rem] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 text-unio-cyan/5 group-hover:text-unio-cyan/10 transition-colors">
              <Clock size={120} strokeWidth={1} />
            </div>
            <div className="space-y-6 relative z-10">
              <h3 className="text-4xl font-oswald font-bold uppercase italic tracking-tight text-white">STANDARD HOURLY</h3>
              <p className="text-zinc-300 text-base leading-relaxed max-w-xs font-normal">
                Perfect for miscellaneous tasks, discovery sessions, or emergency repairs that don't fit into a standard flat-rate tier.
              </p>
              <div className="pt-6">
                <span className="text-6xl font-oswald font-bold text-white">$120</span>
                <span className="text-zinc-500 text-[11px] font-black uppercase tracking-widest ml-5">PER HOUR</span>
              </div>
            </div>
          </div>

          <div className="space-y-10 p-12 bg-unio-gradient text-white rounded-[3rem] relative overflow-hidden group shadow-2xl shadow-unio-pink/30">
            <div className="absolute top-0 right-0 p-10 text-white/10">
              <Zap size={120} strokeWidth={1} />
            </div>
            <div className="space-y-6 relative z-10">
              <h3 className="text-4xl font-oswald font-bold uppercase italic tracking-tight">PREPAID HOURS</h3>
              <p className="text-white/90 text-base leading-relaxed max-w-xs font-normal">
                Lock in priority status and professional rates. Credits never expire and apply to all technical services.
              </p>
              <div className="pt-6">
                <span className="text-6xl font-oswald font-bold">$450</span>
                <span className="text-white/80 text-[11px] font-black uppercase tracking-widest ml-5">5 HOUR BUNDLE <span className="text-white font-black">(25% OFF)</span></span>
              </div>
            </div>
          </div>
        </section>

        {/* Business Subscriptions */}
        <section className="p-16 bg-zinc-900 border border-unio-pink/20 rounded-[4rem] flex flex-col items-center text-center gap-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-radial-gradient from-unio-pink/10 to-transparent pointer-events-none"></div>
          <div className="w-24 h-24 bg-unio-pink/10 rounded-3xl flex items-center justify-center text-unio-pink border border-unio-pink/20 shadow-lg">
            <Building2 size={48} />
          </div>
          <div className="space-y-6 relative z-10">
            <h3 className="text-5xl md:text-6xl font-oswald font-bold uppercase tracking-tighter text-white">BUSINESS SUBSCRIPTIONS</h3>
            <p className="text-zinc-200 text-lg max-w-2xl mx-auto leading-relaxed font-normal">
              Ongoing technical strategy, security monitoring, and on-call support for growing businesses. Custom retainers starting at <span className="text-unio-cyan font-black text-xl">$500/month</span>. 
            </p>
          </div>
          <NavLink 
            to="/contact"
            className="group px-14 py-7 bg-white text-black font-oswald font-bold uppercase tracking-[0.4em] text-sm rounded-2xl flex items-center gap-8 hover:bg-unio-cyan transition-all shadow-xl hover:shadow-unio-cyan/40"
          >
            REQUEST A CUSTOM QUOTE <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
          </NavLink>
        </section>
      </div>
    </Layout>
  );
};

export default Pricing;