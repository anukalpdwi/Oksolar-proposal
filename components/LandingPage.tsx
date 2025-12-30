import React, { useState } from 'react';
import { ArrowRight, BarChart3, Zap, CheckCircle2, Home as HomeIcon, ExternalLink, Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { InputForm } from './InputForm';
import { UserInput } from '../types';

interface LandingPageProps {
  onProposalGenerated: (data: UserInput) => void;
  isLoading: boolean;
  initialData?: UserInput | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onProposalGenerated, isLoading, initialData }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const scrollToCalculator = () => {
    document.getElementById('calculator-section')?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
            <a href="https://www.oksolar.in/" className="flex items-center hover:opacity-80 transition-opacity">
              <img 
                src="https://www.oksolar.in/newlogo2-removebg-preview.png" 
                alt="OkSolar Logo" 
                className="h-12 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="https://www.oksolar.in/" 
              className="text-sm font-semibold text-slate-600 hover:text-ok-600 transition-colors flex items-center"
            >
              <HomeIcon className="w-4 h-4 mr-2" />
              Back to Home
            </a>
            <button 
              onClick={scrollToCalculator}
              className="bg-ok-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-ok-700 transition-all shadow-lg shadow-ok-500/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top-5">
            <div className="px-4 pt-2 pb-6 space-y-4">
              <a 
                href="https://www.oksolar.in/" 
                className="block py-2 text-base font-medium text-slate-600 hover:text-ok-600"
              >
                Back to Home
              </a>
              <button 
                onClick={scrollToCalculator}
                className="w-full bg-ok-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero with Background Image */}
      <main className="flex-grow">
        <div className="relative pt-20 pb-20 lg:pt-32 lg:pb-40 overflow-hidden">
           {/* Background Image */}
           <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop" 
               alt="Solar Roof Background" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
           </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8 shadow-sm animate-in slide-in-from-bottom-4 fade-in duration-700">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ok-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-ok-500"></span>
              </span>
              <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-wider">AI Powered Engineering V2.0</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 md:mb-8 tracking-tighter leading-[1.1] animate-in slide-in-from-bottom-8 fade-in duration-1000 text-shadow-lg">
              The Future of <br className="hidden md:block"/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ok-400 to-emerald-300">Solar Energy</span> is Here.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed font-light animate-in slide-in-from-bottom-12 fade-in duration-1000 delay-100 px-4">
              Generate engineering-grade proposals in seconds. Our AI analyzes your roof, calculates precise financial returns, and designs your perfect system instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 animate-in slide-in-from-bottom-16 fade-in duration-1000 delay-200">
              <button 
                onClick={scrollToCalculator}
                className="w-full sm:w-auto group relative px-8 py-4 bg-ok-600 text-white rounded-full font-bold text-lg hover:bg-ok-500 transition-all shadow-xl shadow-ok-900/30 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center border border-transparent"
              >
                Start Solar Calculator
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://www.oksolar.in/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center hover:border-white/40 shadow-sm"
              >
                Talk to Expert
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-white py-16 md:py-24 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-ok-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-ok-600 group-hover:scale-110 transition-transform">
                  <BarChart3 size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Precise ROI Analysis</h3>
                <p className="text-slate-500 leading-relaxed">
                  Advanced financial modeling calculates payback periods, lifetime savings, and internal rate of return instantly based on local tariffs.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-ok-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-ok-600 group-hover:scale-110 transition-transform">
                  <Zap size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Custom System Design</h3>
                <p className="text-slate-500 leading-relaxed">
                  Automated Bill of Materials (BOM) generation including Tier-1 panels, inverters, and structure details tailored to your specific needs.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-ok-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-ok-600 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Instant Proposal</h3>
                <p className="text-slate-500 leading-relaxed">
                  Skip the manual sales process. Get a full PDF-ready proposal with warranty terms and financial breakdowns in under 30 seconds.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Calculator Section */}
        <InputForm onSubmit={onProposalGenerated} isLoading={isLoading} initialData={initialData} />

      </main>

      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center mb-8">
             <img src="https://www.oksolar.in/newlogo2-removebg-preview.png" alt="OkSolar Logo" className="h-16 w-auto opacity-90 grayscale hover:grayscale-0 transition-all duration-500 mb-6" />
             <p className="max-w-md text-center text-slate-500">OkSolar Consultancy is a leading provider of AI-driven solar solutions. We empower homeowners to make informed energy decisions.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-900 pt-8 mb-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold mb-4 flex items-center"><MapPin className="w-4 h-4 mr-2 text-ok-600" /> Address</h4>
              <p className="text-sm">57, Harvansh Vihar,<br/>Danish nagar road,<br/>Bagmugalia Bhopal MP</p>
            </div>
             <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold mb-4 flex items-center"><Phone className="w-4 h-4 mr-2 text-ok-600" /> Contact</h4>
              <p className="text-sm hover:text-white transition-colors cursor-pointer">+91 99935 11331</p>
              <p className="text-sm hover:text-white transition-colors cursor-pointer mt-1">Whatsapp: +91 99935 11331</p>
            </div>
             <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold mb-4 flex items-center"><Mail className="w-4 h-4 mr-2 text-ok-600" /> Links</h4>
               <div className="flex flex-col space-y-2 text-sm">
                <a href="https://www.oksolar.in/" className="hover:text-white transition-colors">Home</a>
                <a href="https://www.oksolar.in/projects" className="hover:text-white transition-colors">Projects</a>
                <a href="https://www.oksolar.in/contact" className="hover:text-white transition-colors">Contact</a>
               </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 text-xs text-slate-600 text-center">
            <p>© {new Date().getFullYear()} OkSolar Solar Consultancy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};