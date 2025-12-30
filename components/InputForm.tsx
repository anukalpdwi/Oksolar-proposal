import React, { useState, useEffect } from 'react';
import { UserInput } from '../types';
import { MapPin, DollarSign, User, Calculator, Sun, ArrowRight, Home, Mail, Phone, Lock, Sparkles } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
  initialData?: UserInput | null;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading, initialData }) => {
  const [formData, setFormData] = useState<UserInput>({
    clientName: '',
    email: '',
    phone: '',
    state: '',
    district: '',
    address: '',
    monthlyBill: 2500,
    capacity: 3,
    roofArea: 500,
    ...initialData // Override defaults with initialData if present
  });

  const [estimatedSavings, setEstimatedSavings] = useState(0);

  // Sync state if initialData changes later (optional, but good practice)
  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bill = params.get('bill');
    const state = params.get('state');
    const district = params.get('district');
    
    // Only apply URL params if we don't have initialData (to avoid overwriting user edits)
    if (!initialData && (bill || state || district)) {
      setFormData(prev => ({
        ...prev,
        monthlyBill: bill ? parseFloat(bill) : prev.monthlyBill,
        state: state || prev.state,
        district: district || prev.district
      }));
    }
  }, [initialData]);

  useEffect(() => {
    // Logic: 1kW ~ 120 units/month. Bill / Rate (approx 8) = Units. Units / 120 = kW.
    const suggestedCapacity = Math.max(1, Math.round((formData.monthlyBill / 800) * 2) / 2);
    setEstimatedSavings(Math.round(formData.monthlyBill * 12 * 0.90)); // 90% savings
  }, [formData.monthlyBill]);

  const handleBillChange = (val: number) => {
    const newCapacity = Math.max(1, Math.round((val / 800) * 2) / 2); 
    setFormData(prev => ({ ...prev, monthlyBill: val, capacity: newCapacity <= 50 ? newCapacity : 50 }));
  };

  const sendLeadToCRM = async (data: UserInput) => {
    // Lead capture stub
    console.log("Lead captured:", data);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendLeadToCRM(formData);
    onSubmit(formData);
  };

  return (
    <div id="calculator-section" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[1000px] h-[500px] bg-ok-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
           <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 rounded-full px-4 py-1 mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-ok-500" />
              <span className="text-slate-600 text-xs font-bold uppercase tracking-wider">Instant Analysis</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-4">Calculate Your Solar Savings</h2>
           <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
             Stop guessing. Enter your electricity bill below to generate an engineering-grade proposal instantly.
           </p>
        </div>

        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col lg:flex-row border border-slate-100">
          
          {/* Left: Interactive Calculator */}
          <div className="lg:w-5/12 p-8 md:p-12 bg-slate-900 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-ok-500 rounded-full mix-blend-overlay filter blur-[80px] opacity-20"></div>
            
            <div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-8 flex items-center">
                  <Calculator className="w-5 h-5 md:w-6 md:h-6 mr-3 text-ok-400" />
                  Consumption Config
                </h3>
                
                <div className="space-y-10">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Avg. Monthly Bill</label>
                    <div className="flex items-baseline mb-6">
                       <span className="text-xl md:text-2xl text-slate-400 mr-2">₹</span>
                       <input
                        type="number"
                        value={formData.monthlyBill}
                        onChange={(e) => handleBillChange(parseFloat(e.target.value) || 0)}
                        className="bg-transparent text-5xl md:text-6xl font-display font-bold text-white outline-none w-full border-none p-0 focus:ring-0 placeholder-slate-700"
                        placeholder="0"
                      />
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="20000"
                      step="100"
                      value={formData.monthlyBill}
                      onChange={(e) => handleBillChange(parseFloat(e.target.value))}
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-ok-500 hover:accent-ok-400 transition-all"
                    />
                    <div className="flex justify-between mt-2 text-[10px] md:text-xs text-slate-500 font-mono">
                        <span>₹500</span>
                        <span>₹20,000+</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <p className="text-xs md:text-sm text-slate-400 mb-1">Recommended System</p>
                        <p className="text-2xl md:text-3xl font-display font-bold text-white">{formData.capacity} <span className="text-base md:text-lg text-slate-500">kW</span></p>
                     </div>
                     <div className="bg-ok-600 rounded-2xl p-6 border border-ok-500 shadow-lg shadow-ok-900/20">
                        <p className="text-xs md:text-sm text-ok-100 mb-1 font-medium">Est. Annual Savings</p>
                        <p className="text-2xl md:text-3xl font-display font-bold text-white">₹{estimatedSavings.toLocaleString()}</p>
                     </div>
                  </div>
                </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10 text-[10px] md:text-xs text-slate-500 leading-relaxed">
               *Estimates based on average solar irradiance and standard panel efficiency. Actual savings may vary based on roof orientation and shadowing.
            </div>
          </div>

          {/* Right: Lead Form */}
          <div className="lg:w-7/12 p-8 md:p-16">
             <div className="max-w-lg mx-auto">
                <div className="mb-8 md:mb-10">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">Finalize Your Proposal</h3>
                  <p className="text-sm md:text-base text-slate-500">
                    We've calibrated the system for you. Where should we send the detailed PDF report?
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="space-y-4">
                      <div className="relative group">
                        <User className="absolute left-4 top-4 text-slate-400 w-5 h-5 group-focus-within:text-ok-600 transition-colors" />
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-ok-500 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                          value={formData.clientName}
                          onChange={e => setFormData({...formData, clientName: e.target.value})}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                          <Mail className="absolute left-4 top-4 text-slate-400 w-5 h-5 group-focus-within:text-ok-600 transition-colors" />
                          <input
                            type="email"
                            required
                            placeholder="Email Address"
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-ok-500 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                         <div className="relative group">
                          <Phone className="absolute left-4 top-4 text-slate-400 w-5 h-5 group-focus-within:text-ok-600 transition-colors" />
                          <input
                            type="tel"
                            required
                            placeholder="Phone Number"
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-ok-500 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                          <MapPin className="absolute left-4 top-4 text-slate-400 w-5 h-5 group-focus-within:text-ok-600 transition-colors" />
                           <input 
                             type="text" 
                             placeholder="State"
                             className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-ok-500 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                             value={formData.state}
                             onChange={e => setFormData({...formData, state: e.target.value})}
                           />
                        </div>
                        <div className="relative group">
                           <input 
                             type="text" 
                             placeholder="City / District"
                             className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-ok-500 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                             value={formData.district}
                             onChange={e => setFormData({...formData, district: e.target.value})}
                           />
                        </div>
                      </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                         <>
                           <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                           Generating...
                         </>
                      ) : (
                         <>
                           Get My Free Proposal
                           <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                         </>
                      )}
                    </button>
                    <p className="text-xs text-center text-slate-400 mt-4 flex items-center justify-center">
                      <Lock className="w-3 h-3 mr-1" />
                      100% Privacy Guaranteed. No Spam.
                    </p>
                  </div>
                </form>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};