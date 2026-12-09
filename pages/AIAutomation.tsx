import React from 'react';
import Layout from '../components/Layout';
import BusinessAssessment from '../components/BusinessAssessment';
import { Bot, Code, Settings, Workflow, CheckCircle2, Cpu, Zap, Share2, Layers, User, Briefcase, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const AIAutomation: React.FC = () => {
  const personalServices = [
    {
      title: 'Personal AI Assistant Setup',
      icon: <Bot size={20} />,
      desc: 'Configure ChatGPT, Claude, or Gemini for your personal use, research, or creative projects with tailored custom instructions.'
    },
    {
      title: 'Smart Home Automation',
      icon: <Layers size={20} />,
      desc: 'Connect your devices for a seamless living experience. Automate lighting, security, and climate control.'
    },
    {
      title: 'Personal Productivity',
      icon: <Zap size={20} />,
      desc: 'Automate your emails, calendar, and task management to reclaim your personal time.'
    }
  ];

  const businessServices = [
    {
      title: 'Custom CRM Workflows',
      icon: <Workflow size={20} />,
      desc: 'Automate lead capture, follow-ups, and data entry across your business applications.'
    },
    {
      title: 'AI Customer Support',
      icon: <Bot size={20} />,
      desc: 'Implement intelligent chatbots that handle common inquiries, freeing your team for complex tasks.'
    },
    {
      title: 'Automated Invoicing',
      icon: <Settings size={20} />,
      desc: 'Streamline your billing process with triggers that generate and send invoices automatically.'
    },
    {
      title: 'Technical Integration',
      icon: <Code size={20} />,
      desc: 'Bespoke scripting to bridge gaps between legacy software and modern AI platforms.'
    }
  ];

  return (
    <Layout image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200&h=1600">
      <div className="space-y-24 pb-20">
        <header>
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-unio-pink font-bold uppercase tracking-[0.4em] text-[10px] block mb-4"
          >
            INTELLIGENT SYSTEMS
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-oswald font-bold uppercase leading-tight tracking-tighter"
          >
            Personalized <br /><span className="bg-unio-gradient bg-clip-text text-transparent italic">Intelligence.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-300 text-sm max-w-md leading-relaxed font-normal"
          >
            We deploy practical automation that actually works for you. Whether it's simplifying your home life or scaling your business operations.
          </motion.p>
        </header>

        {/* Personal Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-unio-cyan/10 flex items-center justify-center text-unio-cyan">
              <User size={24} />
            </div>
            <h3 className="text-2xl font-oswald font-bold uppercase tracking-widest text-white">For Individuals</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {personalServices.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-zinc-900 border border-white/5 rounded-3xl group hover:border-unio-cyan/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-unio-cyan mb-6 group-hover:bg-unio-cyan group-hover:text-black transition-all">
                  {s.icon}
                </div>
                <h4 className="text-white font-bold text-lg mb-3 tracking-tight">{s.title}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed font-normal">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Business Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-unio-pink/10 flex items-center justify-center text-unio-pink">
              <Briefcase size={24} />
            </div>
            <h3 className="text-2xl font-oswald font-bold uppercase tracking-widest text-white">For Business</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {businessServices.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-zinc-900 border border-white/5 rounded-3xl group hover:border-unio-pink/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-unio-pink mb-6 group-hover:bg-unio-pink group-hover:text-black transition-all">
                  {s.icon}
                </div>
                <h4 className="text-white font-bold text-lg mb-3 tracking-tight">{s.title}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed font-normal">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Assessment Tool */}
          <div className="mt-12">
            <div className="text-center mb-12 space-y-4">
              <h3 className="text-3xl font-oswald font-bold uppercase text-white tracking-tight">
                Small Business <span className="text-unio-cyan italic">AI Audit</span>
              </h3>
              <p className="text-zinc-400 text-sm max-w-lg mx-auto leading-relaxed">
                Take our interactive assessment to discover exactly where AI can save you time and money.
              </p>
            </div>
            <BusinessAssessment />
          </div>
        </section>

        {/* CTA */}
        <div className="pt-12 text-center">
          <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8">Ready to evolve?</p>
          <NavLink to="/contact" className="inline-flex items-center gap-6 group">
            <span className="text-3xl sm:text-5xl font-oswald font-bold uppercase hover:text-unio-cyan transition-colors">Book a discovery call</span>
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-unio-cyan group-hover:border-unio-cyan group-hover:text-black transition-all">
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </NavLink>
        </div>
      </div>
    </Layout>
  );
};

export default AIAutomation;