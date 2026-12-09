import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import AIAutomation from './pages/AIAutomation';
import Coaching from './pages/Coaching';
import About from './pages/About';
import Contact from './pages/Contact';
import CustomCursor from './components/CustomCursor';
import LiveChat from './components/LiveChat';

const App: React.FC = () => {
  return (
    <div className="bg-zinc-950 text-white min-h-screen selection:bg-unio-cyan selection:text-black">
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/ai-automation" element={<AIAutomation />} />
        <Route path="/coaching" element={<Coaching />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <LiveChat />
    </div>
  );
};

export default App;