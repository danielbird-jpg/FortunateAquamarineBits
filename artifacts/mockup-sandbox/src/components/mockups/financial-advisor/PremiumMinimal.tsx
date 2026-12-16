import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export function PremiumMinimal() {
  const [budgetOpen, setBudgetOpen] = useState(true);
  const [riskOpen, setRiskOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  
  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowResult(true);
    }, 2000);
  };

  const handleReset = () => {
    setShowResult(false);
    setIsSubmitting(false);
  };
  
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#0d1117] font-sans selection:bg-[#3730a3] selection:text-white pb-20">
      <header className="border-b border-[#e5e7eb] bg-[#f8f9fa]/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-xl mx-auto px-6 py-6 flex items-baseline justify-between">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-[#0d1117]">FinAdviser</h1>
            <p className="text-[10px] text-[#9ca3af] mt-1 tracking-[0.15em] uppercase">Wealth Management Intel</p>
          </div>
          <div className="text-[10px] font-medium text-[#3730a3] tracking-widest uppercase border border-[#3730a3]/20 px-3 py-1 rounded-sm bg-[#3730a3]/5">
            Private Client
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-6 pt-12 flex flex-col gap-10">
        
        {/* Question Section */}
        <section>
          <label className="block text-[10px] font-semibold text-[#9ca3af] uppercase tracking-[0.1em] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3730a3]"></span>
            Current Inquiry
          </label>
          <div className="bg-white border border-[#e5e7eb] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)]">
            <textarea 
              className="w-full bg-transparent border-none text-[#374151] text-[15px] leading-relaxed resize-none focus:ring-0 p-0 placeholder:text-[#d1d5db] focus:outline-none"
              rows={2}
              defaultValue="What's the optimal strategy for paying off $18,000 in credit card debt?"
              readOnly={showResult || isSubmitting}
            />
            {!showResult && !isSubmitting && (
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-[#f3f4f6]">
                <span className="text-[10px] text-[#9ca3af] tracking-wider uppercase">Status: Analyzed</span>
                <button className="flex items-center gap-1.5 text-[10px] font-medium text-[#9ca3af] hover:text-[#3730a3] tracking-wider uppercase transition-colors">
                  <span>Refine</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </section>

        {!showResult && !isSubmitting && (
          <>
            {/* Budget Module */}
            <section>
              <div 
                className="flex items-center justify-between cursor-pointer group mb-4"
                onClick={() => setBudgetOpen(!budgetOpen)}
              >
                <h2 className="text-[10px] font-semibold text-[#9ca3af] uppercase tracking-[0.1em] group-hover:text-[#3730a3] transition-colors flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full border border-[#9ca3af] group-hover:border-[#3730a3] ${budgetOpen ? 'bg-[#9ca3af] group-hover:bg-[#3730a3]' : ''}`}></span>
                  Budget & Credit Simulator
                </h2>
                {budgetOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#9ca3af] group-hover:text-[#3730a3]" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-[#9ca3af] group-hover:text-[#3730a3]" />
                )}
              </div>
              
              {budgetOpen && (
                <div className="bg-white border border-[#e5e7eb] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        Monthly Net Income
                      </label>
                      <div className="relative">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#9ca3af] text-sm font-medium">$</span>
                        <input 
                          type="text" 
                          defaultValue="7,200" 
                          className="w-full bg-transparent border-b border-[#d1d5db] pb-2 pl-4 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none"
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        Total Credit Debt
                      </label>
                      <div className="relative">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#9ca3af] text-sm font-medium">$</span>
                        <input 
                          type="text" 
                          defaultValue="18,000" 
                          className="w-full bg-transparent border-b border-[#d1d5db] pb-2 pl-4 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        Total Credit Limit
                      </label>
                      <div className="relative">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#9ca3af] text-sm font-medium">$</span>
                        <input 
                          type="text" 
                          defaultValue="24,000" 
                          className="w-full bg-transparent border-b border-[#d1d5db] pb-2 pl-4 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        FICO Score
                      </label>
                      <input 
                        type="text" 
                        defaultValue="710" 
                        className="w-full bg-transparent border-b border-[#d1d5db] pb-2 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Risk Module */}
            <section>
              <div 
                className="flex items-center justify-between cursor-pointer group mb-4"
                onClick={() => setRiskOpen(!riskOpen)}
              >
                <h2 className="text-[10px] font-semibold text-[#9ca3af] uppercase tracking-[0.1em] group-hover:text-[#3730a3] transition-colors flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full border border-[#9ca3af] group-hover:border-[#3730a3] ${riskOpen ? 'bg-[#9ca3af] group-hover:bg-[#3730a3]' : ''}`}></span>
                  Risk Assessment
                </h2>
                {riskOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#9ca3af] group-hover:text-[#3730a3]" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-[#9ca3af] group-hover:text-[#3730a3]" />
                )}
              </div>
              
              {riskOpen && (
                <div className="bg-white border border-[#e5e7eb] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        Time Horizon
                      </label>
                      <select className="w-full bg-transparent border-b border-[#d1d5db] pb-2 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none appearance-none">
                        <option>Short (under 3 years)</option>
                        <option>Mid (3–10 years)</option>
                        <option>Long (10+ years)</option>
                      </select>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-medium text-[#9ca3af] uppercase tracking-widest">
                        Market Drop Tolerance
                      </label>
                      <select className="w-full bg-transparent border-b border-[#d1d5db] pb-2 text-sm font-medium text-[#374151] focus:border-[#3730a3] focus:ring-0 transition-colors focus:outline-none rounded-none appearance-none">
                        <option>Sell (move to cash)</option>
                        <option>Wait it out</option>
                        <option>Buy more (opportunity)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Submit */}
            <section className="pt-6">
              <button 
                onClick={handleSubmit}
                className="w-full bg-[#3730a3] hover:bg-[#2e2882] text-white py-4 text-xs font-medium tracking-[0.15em] uppercase transition-all shadow-[0_4px_14px_rgba(55,48,163,0.3)] hover:shadow-[0_6px_20px_rgba(55,48,163,0.4)] flex items-center justify-center gap-3"
              >
                Generate Advisory Report
                <ArrowRight className="w-4 h-4" />
              </button>
            </section>
          </>
        )}

        {/* Loading State */}
        {isSubmitting && (
          <section className="py-20 flex flex-col items-center justify-center gap-6">
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-[#3730a3] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-[#3730a3] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-[#3730a3] rounded-full animate-bounce"></div>
            </div>
            <p className="text-[11px] text-[#9ca3af] tracking-widest uppercase font-medium">
              Synthesizing personalized advisory...
            </p>
          </section>
        )}

        {/* Result Card */}
        {showResult && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <label className="block text-[10px] font-semibold text-[#9ca3af] uppercase tracking-[0.1em] mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#3730a3]" />
              Strategic Advisory
            </label>
            <div className="bg-white border border-[#e5e7eb] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              <div className="prose prose-sm max-w-none prose-p:text-[#374151] prose-headings:text-[#0d1117] prose-headings:font-medium prose-a:text-[#3730a3]">
                <h3 className="text-lg mb-6 tracking-tight">Debt Restructuring & Optimisation</h3>
                
                <p className="leading-relaxed">
                  With a net income of $7,200 and a $18,000 credit card balance (75% utilization on $24,000 limit), your primary objective is reducing utilization to preserve your 710 FICO score while minimizing interest drag.
                </p>

                <h4 className="text-sm uppercase tracking-wider text-[#9ca3af] mt-8 mb-4">Phase 1: Tactical Restructuring</h4>
                <ul className="space-y-3 text-[14px] text-[#374151] list-none pl-0">
                  <li className="flex gap-3">
                    <span className="text-[#3730a3] font-bold">—</span>
                    <span><strong>Balance Transfer:</strong> Your 710 score qualifies for a 0% introductory APR card. Transfer $10,000 to halt interest accumulation immediately.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#3730a3] font-bold">—</span>
                    <span><strong>Avalanche Method:</strong> Allocate $1,200/month (16% of net income) toward the remaining $8,000 balance bearing the highest interest.</span>
                  </li>
                </ul>

                <h4 className="text-sm uppercase tracking-wider text-[#9ca3af] mt-8 mb-4">Phase 2: Utilization Normalization</h4>
                <p className="leading-relaxed text-[14px]">
                  At the proposed paydown rate, your utilization will drop below the critical 30% threshold within 7 months, likely boosting your FICO score into the ~740 range, unlocking tier-1 mortgage and auto loan rates.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-[#f3f4f6]">
                <button 
                  onClick={handleReset}
                  className="text-[11px] font-medium text-[#374151] hover:text-[#3730a3] tracking-widest uppercase transition-colors"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Disclaimer */}
        <footer className="mt-16 text-center pt-8 border-t border-[#e5e7eb]">
          <p className="text-[9px] text-[#9ca3af] max-w-sm mx-auto leading-loose tracking-widest uppercase">
            For illustrative purposes only. Not professional financial advice. Consult a licensed advisor.
          </p>
        </footer>

      </main>
    </div>
  );
}
