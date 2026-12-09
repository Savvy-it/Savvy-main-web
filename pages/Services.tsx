import React from 'react';
import Layout from '../components/Layout';
import CostEstimator from '../components/CostEstimator';
import { Monitor, Shield, Zap, Briefcase, User, Server, Wifi, HardDrive, Smartphone, ArrowRight, Quote } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const Services: React.FC = () => {
  const individualServices = [
    {
      title: 'Device Setup & Transfer',
      icon: <Smartphone />,
      desc: 'Seamless migration of your data and settings to a new computer, tablet, or phone. We ensure nothing is left behind during your hardware transition.'
    },
    {
      title: 'Home Network & Wi-Fi',
      icon: <Wifi />,
      desc: 'Eliminate dead zones and ensure secure, high-speed connectivity throughout your entire home for all smart devices and workstations.'
    },
    {
      title: 'Virus & Malware Removal',
      icon: <Shield />,
      desc: 'Deep cleaning of infected systems and implementation of robust security measures to prevent future digital threats and identity theft.'
    },
    {
      title: 'Performance Tuning',
      icon: <Zap />,
      desc: 'Making old devices feel new again through expert software cleanup, strategic hardware optimization, and OS-level refinements.'
    }
  ];

  const businessServices = [
    {
      title: 'Managed IT Support',
      icon: <Monitor />,
      desc: 'Proactive monitoring and on-call assistance to keep your business running smoothly without frustrating technical interruptions.'
    },
    {
      title: 'Network Infrastructure',
      icon: <Server />,
      desc: 'Design and maintenance of secure, scalable business networks and server environments tailored specifically to your operational workflow.'
    },
    {
      title: 'Security Auditing',
      icon: <Shield />,
      desc: 'Comprehensive assessments to protect your company data, employee privacy, and ensure industry-specific digital compliance.'
    },
    {
      title: 'Hardware Lifecycle',
      icon: <HardDrive />,
      desc: 'Strategic planning and deployment of hardware upgrades to maximize productivity and ROI across your entire professional team.'
    }
  ];

  const testimonials = [
    {
      quote: "Savvy IT didn't just fix our network; they fixed our workflow. We're now 30% more efficient and our team actually understands the tools they use every day.",
      name: "Sarah Miller",
      title: "Founding Partner, Miller & Co."
    },
    {
      quote: "The coaching session changed how I approach my digital space. I finally feel in control of my technology instead of the other way around. Pure clarity.",
      name: "James Liao",
      title: "Independent Creative Director"
    },
    {
      quote: "Transparent, fast, and remarkably jargon-free. It's the first time in ten years of business that I've actually enjoyed a tech support interaction.",
      name: "Emily Rodriguez",
      title: "Executive Director, Greenlight Initiative"
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <Layout image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=1600">
      <div className="space-y-24 pb-20">
        <header className="space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-unio-pink font-bold uppercase tracking-[0.5em] text-[11px] block"
          >
            TECHNICAL SERVICES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-oswald font-bold uppercase leading-tight tracking-tighter text-white"
          >
            Technology, <br /><span className="bg-unio-gradient bg-clip-text text-transparent italic">made human.</span>
          </motion.h2>
          
          <div className="pt-2">
            <NavLink to="/pricing" className="text-unio-cyan text-sm font-black uppercase tracking-widest flex items-center gap-3 hover:text-white transition-all group">
              View Pricing Packages <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </NavLink>
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <CostEstimator />
        </motion.div>

        {/* Individual Support Section */}
        <section className="space-y-12 pt-16 border-t border-white/5">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-unio-cyan/10 flex items-center justify-center text-unio-cyan border border-unio-cyan/20">
              <User size={28} />
            </div>
            <h3 className="text-3xl font-oswald font-bold uppercase tracking-tight text-white">For Individuals</h3>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {individualServices.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="group p-10 bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-[2rem] hover:border-unio-cyan/30 transition-all duration-500 shadow-xl"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-unio-cyan mb-8 group-hover:bg-unio-cyan group-hover:text-black transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-base">{item.title}</h4>
                <p className="text-zinc-300 text-sm leading-relaxed font-normal">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Business Support Section */}
        <section className="space-y-12 pt-16 border-t border-white/5">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-unio-pink/10 flex items-center justify-center text-unio-pink border border-unio-pink/20">
              <Briefcase size={28} />
            </div>
            <h3 className="text-3xl font-oswald font-bold uppercase tracking-tight text-white">For Business</h3>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {businessServices.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="group p-10 bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-[2rem] hover:border-unio-pink/30 transition-all duration-500 shadow-xl"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-unio-pink mb-8 group-hover:bg-unio-pink group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-base">{item.title}</h4>
                <p className="text-zinc-300 text-sm leading-relaxed font-normal">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Testimonials Section */}
        <section className="space-y-12 pt-16 border-t border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-unio-gradient/10 flex items-center justify-center text-unio-pink border border-unio-pink/20">
                <Quote size={28} />
              </div>
              <h3 className="text-3xl font-oswald font-bold uppercase tracking-tight text-white">Human Impact</h3>
            </div>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((t, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="flex flex-col p-10 bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] hover:border-unio-cyan/20 transition-all duration-500 shadow-xl relative group"
              >
                <div className="absolute top-6 right-8 text-white/5 group-hover:text-unio-cyan/10 transition-colors duration-500">
                  <Quote size={64} strokeWidth={1} />
                </div>
                <p className="text-zinc-200 text-base italic leading-relaxed font-normal mb-8 relative z-10">
                  "{t.quote}"
                </p>
                <div className="mt-auto pt-6 border-t border-white/5">
                  <h5 className="text-white font-bold text-sm uppercase tracking-widest">{t.name}</h5>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{t.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </Layout>
  );
};

export default Services;
