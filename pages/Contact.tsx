import React, { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Clock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Book a Tech Tune-Up',
    message: ''
  });

  const subjects = [
    'Book a Tech Tune-Up',
    'Training & Coaching Sessions',
    'AI & Automation Audit',
    'Ask a Quick Question'
  ];

  const emailAddress = "info@savvytechpartners.com";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', subject: 'Book a Tech Tune-Up', message: '' });
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectSubject = (subject: string) => {
    setFormData(prev => ({ ...prev, subject }));
    setIsDropdownOpen(false);
  };

  return (
    <Layout image="https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&q=80&w=1200&h=1600">
      <div className="space-y-24">
        <header className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-unio-pink font-bold uppercase tracking-[0.8em] text-[11px] block">CONTACT HUB</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-oswald font-bold uppercase leading-[0.9] tracking-tighter"
          >
            Human support <br />is a <span className="text-unio-cyan">click</span> away.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-5 text-zinc-100 text-sm font-black uppercase tracking-widest bg-white/5 border border-white/10 w-fit px-8 py-4 rounded-2xl shadow-lg"
          >
            <Clock size={18} className="text-unio-pink" />
            Response time: &lt; 4 business hours
          </motion.div>
        </header>

        <div className="relative max-w-2xl">
          <AnimatePresence mode="wait">
            {formState === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-900 border border-unio-cyan/40 p-20 rounded-[4rem] text-center space-y-10 shadow-2xl"
              >
                <div className="w-28 h-28 bg-unio-gradient rounded-full flex items-center justify-center text-white mx-auto shadow-2xl shadow-unio-pink/40 animate-bounce">
                  <CheckCircle2 size={56} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl font-oswald font-bold uppercase italic text-white tracking-tight">Transmission Received.</h3>
                  <p className="text-zinc-300 text-base max-w-xs mx-auto font-normal leading-relaxed">
                    Thank you for reaching out. <span className="text-white font-bold">A technical strategist will contact you shortly.</span>
                  </p>
                </div>
                <button 
                  onClick={() => setFormState('idle')}
                  className="text-[12px] font-black uppercase tracking-[0.5em] text-white hover:text-unio-pink transition-colors pt-8 block mx-auto underline underline-offset-[14px]"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="group relative">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300 group-focus-within:text-unio-cyan transition-colors mb-3 block">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-900/60 border border-white/20 rounded-2xl px-8 py-6 text-white text-lg font-normal focus:outline-none focus:border-unio-cyan focus:ring-1 focus:ring-unio-cyan/20 transition-all placeholder:text-zinc-700" 
                      placeholder="e.g. Alex Sterling" 
                    />
                  </div>
                  <div className="group relative">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300 group-focus-within:text-unio-cyan transition-colors mb-3 block">Email Address</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-900/60 border border-white/20 rounded-2xl px-8 py-6 text-white text-lg font-normal focus:outline-none focus:border-unio-cyan focus:ring-1 focus:ring-unio-cyan/20 transition-all placeholder:text-zinc-700" 
                      placeholder="e.g. alex@provider.com" 
                    />
                  </div>
                </div>
                
                <div className="group relative" ref={dropdownRef}>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300 group-focus-within:text-unio-cyan transition-colors mb-3 block">Service Interest</label>
                  <div 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full bg-zinc-900/60 border border-white/20 rounded-2xl px-8 py-6 flex justify-between items-center cursor-pointer group-hover:border-unio-cyan transition-all"
                  >
                    <span className={`text-lg font-normal ${formData.subject ? 'text-white' : 'text-zinc-600'}`}>
                      {formData.subject}
                    </span>
                    <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }}>
                      <ChevronDown size={24} className="text-zinc-500" />
                    </motion.div>
                  </div>
                  
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 w-full mt-3 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden z-[110] shadow-2xl"
                      >
                        {subjects.map((s) => (
                          <div
                            key={s}
                            onClick={() => selectSubject(s)}
                            className="px-8 py-5 hover:bg-unio-cyan hover:text-black text-zinc-300 text-base font-bold cursor-pointer transition-all border-b border-white/5 last:border-0"
                          >
                            {s}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="group relative">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300 group-focus-within:text-unio-cyan transition-colors mb-3 block">Inquiry Details</label>
                  <textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6} 
                    className="w-full bg-zinc-900/60 border border-white/20 rounded-2xl px-8 py-6 text-white text-lg font-normal focus:outline-none focus:border-unio-cyan focus:ring-1 focus:ring-unio-cyan/20 transition-all resize-none placeholder:text-zinc-700" 
                    placeholder="Describe your current tech landscape and how we can help..."
                  ></textarea>
                </div>

                <button 
                  disabled={formState === 'submitting'}
                  className="group relative overflow-hidden bg-white text-black w-full py-8 rounded-[2rem] font-black uppercase tracking-[0.6em] text-[12px] transition-all duration-700 disabled:opacity-50 shadow-2xl shadow-white/5"
                >
                  <div className="absolute inset-0 bg-unio-gradient translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-700 ease-[0.19,1,0.22,1]"></div>
                  <span className="relative z-10 flex items-center justify-center gap-8 group-hover:text-white transition-colors">
                    {formState === 'submitting' ? (
                      <><Loader2 className="animate-spin" size={24} /> Processing Transmission...</>
                    ) : (
                      <><Send size={24} /> Send Transmission</>
                    )}
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-16 border-t border-white/10">
          <a href="tel:217-986-0863" className="flex flex-col gap-5 p-10 bg-zinc-900/50 backdrop-blur-sm rounded-[2.5rem] border border-white/5 group hover:border-unio-pink/40 transition-all duration-500 shadow-lg">
            <div className="w-12 h-12 bg-unio-pink/10 rounded-2xl flex items-center justify-center text-unio-pink border border-unio-pink/20 group-hover:bg-unio-pink group-hover:text-white transition-all shadow-sm">
              <Phone size={22} />
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 uppercase font-black tracking-[0.4em] mb-2">Direct Line</p>
              <p className="text-white text-xl font-bold group-hover:text-unio-cyan transition-colors tracking-tight">217-986-0863</p>
            </div>
          </a>
          <a href={`mailto:${emailAddress}`} className="flex flex-col gap-5 p-10 bg-zinc-900/50 backdrop-blur-sm rounded-[2.5rem] border border-white/5 group hover:border-unio-pink/40 transition-all duration-500 shadow-lg">
            <div className="w-12 h-12 bg-unio-pink/10 rounded-2xl flex items-center justify-center text-unio-pink border border-unio-pink/20 group-hover:bg-unio-pink group-hover:text-white transition-all shadow-sm">
              <Mail size={22} />
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 uppercase font-black tracking-[0.4em] mb-2">Electronic Mail</p>
              <p className="text-white text-xl font-bold group-hover:text-unio-cyan transition-colors break-all tracking-tight">{emailAddress}</p>
            </div>
          </a>
          <div className="flex flex-col gap-5 p-10 bg-zinc-900/50 backdrop-blur-sm rounded-[2.5rem] border border-white/5 shadow-lg">
            <div className="w-12 h-12 bg-unio-pink/10 rounded-2xl flex items-center justify-center text-unio-pink border border-unio-pink/20 shadow-sm">
              <MapPin size={22} />
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 uppercase font-black tracking-[0.4em] mb-2">Location Hub</p>
              <p className="text-white text-xl font-bold uppercase tracking-widest">Taylorville, IL</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;