import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Users, 
  Zap, 
  Target, 
  AlertCircle,
  ArrowRight,
  Sparkles,
  BarChart3,
  Clock,
  DollarSign,
  Rocket
} from 'lucide-react';

interface AssessmentStep {
  id: number;
  title: string;
  question: string;
  options: {
    label: string;
    value: string;
    icon?: React.ReactNode;
    score: number;
  }[];
}

const steps: AssessmentStep[] = [
  {
    id: 1,
    title: "Business Size",
    question: "How many employees are in your organization?",
    options: [
      { label: "Solopreneur / 1", value: "1", icon: <Users size={18} />, score: 10 },
      { label: "Small Team (2-10)", value: "2-10", icon: <Users size={18} />, score: 20 },
      { label: "Growing (11-50)", value: "11-50", icon: <Users size={18} />, score: 30 },
      { label: "Enterprise (50+)", value: "50+", icon: <Users size={18} />, score: 40 },
    ]
  },
  {
    id: 2,
    title: "Current AI Usage",
    question: "How would you describe your current use of AI tools?",
    options: [
      { label: "None / Just starting", value: "none", icon: <Sparkles size={18} />, score: 40 },
      { label: "Basic (ChatGPT/Claude)", value: "basic", icon: <Sparkles size={18} />, score: 30 },
      { label: "Intermediate (Some automation)", value: "intermediate", icon: <Zap size={18} />, score: 20 },
      { label: "Advanced (Fully integrated)", value: "advanced", icon: <Rocket size={18} />, score: 10 },
    ]
  },
  {
    id: 3,
    title: "Main Pain Point",
    question: "What is your biggest operational bottleneck?",
    options: [
      { label: "Manual Data Entry", value: "data-entry", icon: <AlertCircle size={18} />, score: 35 },
      { label: "Customer Support Volume", value: "support", icon: <AlertCircle size={18} />, score: 30 },
      { label: "Content Creation", value: "content", icon: <AlertCircle size={18} />, score: 25 },
      { label: "Lead Generation", value: "leads", icon: <AlertCircle size={18} />, score: 20 },
    ]
  },
  {
    id: 4,
    title: "Primary Goal",
    question: "What is your primary goal for implementing AI?",
    options: [
      { label: "Save Time", value: "time", icon: <Clock size={18} />, score: 30 },
      { label: "Reduce Costs", value: "costs", icon: <DollarSign size={18} />, score: 30 },
      { label: "Scale Operations", value: "scale", icon: <BarChart3 size={18} />, score: 20 },
      { label: "Improve Experience", value: "experience", icon: <Target size={18} />, score: 10 },
    ]
  }
];

const BusinessAssessment: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [scores, setScores] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const totalScore = (Object.values(scores) as number[]).reduce((sum, val) => sum + val, 0);

  const handleOptionSelect = (stepId: number, value: string, score: number) => {
    setAnswers(prev => ({ ...prev, [stepId]: value }));
    setScores(prev => ({ ...prev, [stepId]: score }));
    
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    } else {
      setTimeout(() => setIsFinished(true), 300);
    }
  };

  const resetAssessment = () => {
    setCurrentStep(0);
    setAnswers({});
    setScores({});
    setIsFinished(false);
  };

  const getRecommendation = () => {
    if (totalScore >= 120) return "High Potential: Your business is perfectly positioned for significant ROI through AI automation. We should focus on high-impact manual workflows first.";
    if (totalScore >= 80) return "Moderate Potential: There are clear opportunities to streamline your operations. A strategic AI roadmap will help you scale without adding headcount.";
    return "Strategic Refinement: You're already on the right track. Our focus should be on optimizing your existing tools and finding niche automation opportunities.";
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-zinc-900 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
      {/* Progress Bar */}
      {!isFinished && (
        <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
          <motion.div 
            className="h-full bg-unio-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      )}

      <div className="p-8 md:p-12">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-unio-pink text-[10px] font-black uppercase tracking-[0.3em]">
                  Step {currentStep + 1} of {steps.length}
                </span>
                <h3 className="text-3xl font-oswald font-bold uppercase text-white tracking-tight">
                  {steps[currentStep].question}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {steps[currentStep].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleOptionSelect(steps[currentStep].id, option.value, option.score)}
                    className={`flex items-center gap-4 p-6 rounded-2xl border transition-all text-left group ${
                      answers[steps[currentStep].id] === option.value
                        ? 'bg-unio-gradient border-transparent text-white shadow-lg'
                        : 'bg-zinc-800/50 border-white/5 text-zinc-400 hover:border-unio-cyan/30 hover:text-white'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      answers[steps[currentStep].id] === option.value
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-900 text-unio-cyan group-hover:bg-unio-cyan group-hover:text-black'
                    }`}>
                      {option.icon}
                    </div>
                    <span className="font-bold text-sm uppercase tracking-wider">{option.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-8 border-t border-white/5">
                <button
                  onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors disabled:opacity-0"
                >
                  <ChevronLeft size={20} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Previous</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-10 py-8"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-unio-cyan/10 text-unio-cyan mb-4">
                <CheckCircle2 size={40} />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-4xl font-oswald font-bold uppercase text-white tracking-tighter">
                  Assessment <span className="text-unio-pink italic">Complete</span>
                </h3>
                <p className="text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
                  Based on your responses, we've generated a preliminary automation strategy for your business.
                </p>
              </div>

              <div className="p-8 bg-zinc-800/50 border border-white/5 rounded-3xl text-left space-y-4">
                <div className="flex items-center gap-3 text-unio-cyan">
                  <Zap size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Recommendation</span>
                </div>
                <p className="text-white text-lg font-medium leading-relaxed">
                  {getRecommendation()}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link 
                  to="/contact"
                  className="px-10 py-5 bg-unio-gradient text-white font-oswald font-bold uppercase tracking-widest text-[10px] rounded-2xl flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-unio-pink/20 transition-all"
                >
                  Book Discovery Call <ArrowRight size={16} />
                </Link>
                <button 
                  onClick={resetAssessment}
                  className="px-10 py-5 border border-white/10 text-zinc-400 font-oswald font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white/5 hover:text-white transition-all"
                >
                  Retake Assessment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BusinessAssessment;
