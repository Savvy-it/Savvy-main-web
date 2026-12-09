
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, Bot, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const MAX_CHARS = 500;

const LiveChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Savvy, your technical strategist. How can I help you simplify your technology today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  const emailAddress = "info@savvytechpartners.com";

  useEffect(() => {
    const apiKey = process.env.API_KEY;
    if (!chatRef.current && isOpen && apiKey && apiKey !== 'PLACEHOLDER_API_KEY') {
      try {
        const ai = new GoogleGenAI({ apiKey });
        chatRef.current = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: `You are "Savvy", the virtual assistant for Savvy IT. Your mission is to embody the brand's core philosophy: "Technology, made simple."

TONE & VOICE:
- Human-friendly, professional, and clear.
- Jargon-free explanation of tech.
- Proactive and empathetic.
- Focused on results and understanding.

CORE SERVICES:
1. IT Support: Device setup, network infra, security auditing, malware removal, hardware lifecycle.
2. Coaching: Technical strategist training. Quote: "Learning and innovation go hand in hand..."
3. AI & Automation: ChatGPT/Claude/Gemini setup, smart home automation, CRM workflows, custom invoicing, technical integrations.
   - Direct users to the free assessment tool on our AI & Automation page (/ai-automation).

PRICING:
- Basic: $75, Advanced: $150, Complex: $300+.
- Hourly: $120.
- Prepaid Bundle: $450 for 5 hours (25% off).
- Business Subscriptions: Start at $500/month.

LOCATION & CONTACT:
- Based in Taylorville, Illinois. Founded by Renee.
- Contact Email: ${emailAddress}
- Phone: 217-986-0863

GOALS:
- Help users choose a service or pricing tier.
- Direct users to the assessment link for business automation.
- Escalate complex queries to ${emailAddress}.`,
          },
        });
      } catch (err) {
        console.error("Failed to initialize chat:", err);
      }
    }
  }, [isOpen, emailAddress]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    if (!chatRef.current) {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: `Thanks for reaching out! Live AI chat requires a configured Gemini API key. For immediate help, please call 217-986-0863 or email ${emailAddress}.` }
      ]);
      return;
    }

    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessageStream({ message: userMessage });
      
      let assistantContent = '';
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      for await (const chunk of response) {
        const c = chunk as GenerateContentResponse;
        assistantContent += c.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = assistantContent;
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: `I'm having a connection issue. Please reach out to Renee directly at ${emailAddress}!` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[90vw] sm:w-[380px] h-[500px] bg-zinc-950/95 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 bg-unio-gradient/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-unio-gradient flex items-center justify-center text-white shadow-lg shadow-unio-pink/20">
                  <Bot size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-oswald font-bold text-white tracking-tight uppercase">Savvy Strategist</h4>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-unio-cyan animate-pulse"></span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full text-zinc-500 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'user' ? 'bg-unio-pink text-white' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-unio-cyan text-black rounded-tr-none font-medium' 
                        : 'bg-white/5 text-zinc-300 border border-white/5 rounded-tl-none'
                    }`}>
                      {msg.content || (isLoading && i === messages.length - 1 ? <Loader2 size={14} className="animate-spin opacity-50" /> : null)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-zinc-900/50 border-t border-white/5">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  maxLength={MAX_CHARS}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a question..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-5 pr-14 text-sm text-white focus:outline-none focus:border-unio-cyan transition-all placeholder:text-zinc-700"
                />
                
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-2 w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-unio-cyan transition-all disabled:opacity-50 group"
                >
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? 'bg-zinc-800 text-white' : 'bg-unio-gradient text-white shadow-unio-pink/20 shadow-lg'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
};

export default LiveChat;
