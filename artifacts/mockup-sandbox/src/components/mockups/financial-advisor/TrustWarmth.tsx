import React from 'react';

export function TrustWarmth() {
  return (
    <div className="min-h-screen bg-[#faf7f2] font-sans text-[#4a4238]">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        `}
      </style>
      
      {/* Header */}
      <header className="bg-white border-b border-[#e8ddd0] py-6 px-6 sm:px-12 flex flex-col sm:flex-row items-center sm:items-start sm:justify-center gap-4 shadow-sm relative z-10">
        <div className="max-w-2xl w-full flex items-center gap-5">
          <div className="text-3xl bg-[#faf7f2] text-[#2d6a4f] p-3 rounded-full shadow-sm border border-[#e8ddd0] w-14 h-14 flex items-center justify-center">
            🪴
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2d6a4f] font-['Playfair_Display'] tracking-tight">Financial Advisor</h1>
            <p className="text-sm text-[#8c7a6b] mt-0.5 font-medium">Warm, personalized guidance for your future</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto w-full px-5 py-10 flex flex-col gap-8 relative z-0">
        
        {/* Question Card */}
        <div className="bg-white border border-[#e8ddd0] rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(215,205,190,0.3)] relative overflow-hidden transition-all hover:shadow-[0_8px_35px_rgba(215,205,190,0.4)]">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-[#2d6a4f] opacity-90"></div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#2d6a4f] mb-4 font-['Playfair_Display']">
            What's on your mind today?
          </h2>
          <textarea 
            className="w-full bg-[#faf7f2] border border-[#e8ddd0] rounded-xl text-[#4a4238] p-5 text-base sm:text-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 focus:border-[#2d6a4f] transition-all min-h-[120px] leading-relaxed placeholder-[#b5a898]"
            defaultValue="How can I improve my credit score from 640 to 720?"
            placeholder="e.g. How can I improve my credit score? Should I invest in index funds?"
          />
          <button className="mt-5 w-full bg-[#2d6a4f] hover:bg-[#204f3a] text-white py-3.5 px-6 rounded-xl font-medium text-base transition-colors flex items-center justify-center gap-2 shadow-sm focus:ring-4 focus:ring-[#2d6a4f]/20">
            <span>Analyze My Question</span>
          </button>
        </div>

        {/* Budget Module */}
        <div className="bg-white border border-[#e8ddd0] rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(215,205,190,0.3)]">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#faf7f2]">
            <h2 className="text-xl font-bold text-[#2d6a4f] font-['Playfair_Display'] flex items-center gap-2">
              <span className="text-xl opacity-80">💰</span> Budget & Credit Simulator
            </h2>
            <span className="text-[11px] px-3 py-1 bg-[#faf7f2] text-[#8c7a6b] rounded-full font-bold tracking-wider uppercase border border-[#e8ddd0]">
              Fill in
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#8c7a6b]">Monthly Take-Home Pay</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b5a898] font-medium">$</span>
                <input 
                  type="text" 
                  defaultValue="4500"
                  className="w-full bg-[#faf7f2] border border-[#e8ddd0] rounded-xl text-[#4a4238] py-3 pl-8 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 focus:border-[#2d6a4f] transition-all font-medium placeholder-[#b5a898]"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#8c7a6b]">Total Credit Card Balances</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b5a898] font-medium">$</span>
                <input 
                  type="text" 
                  defaultValue="2000"
                  className="w-full bg-[#faf7f2] border border-[#e8ddd0] rounded-xl text-[#4a4238] py-3 pl-8 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 focus:border-[#2d6a4f] transition-all font-medium placeholder-[#b5a898]"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#8c7a6b]">Total Credit Limits</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b5a898] font-medium">$</span>
                <input 
                  type="text" 
                  defaultValue="8000"
                  className="w-full bg-[#faf7f2] border border-[#e8ddd0] rounded-xl text-[#4a4238] py-3 pl-8 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 focus:border-[#2d6a4f] transition-all font-medium placeholder-[#b5a898]"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#8c7a6b]">Current Credit Score</label>
              <input 
                type="text" 
                defaultValue="640"
                className="w-full bg-[#faf7f2] border border-[#e8ddd0] rounded-xl text-[#4a4238] py-3 px-4 text-base focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 focus:border-[#2d6a4f] transition-all font-medium placeholder-[#b5a898]"
              />
            </div>
          </div>
        </div>
        
        {/* Submit Wrapper */}
        <div className="pt-2">
          <button className="w-full bg-[#e76f51] hover:bg-[#d56143] text-white py-4 px-6 rounded-xl font-medium text-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_14px_rgba(231,111,81,0.3)] hover:shadow-[0_6px_20px_rgba(231,111,81,0.4)] hover:-translate-y-0.5 focus:ring-4 focus:ring-[#e76f51]/30 focus:outline-none">
            <span>Get My Financial Advisory</span>
            <span className="text-xl leading-none">→</span>
          </button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-[#a3988b] mt-6 pb-12 font-['Playfair_Display'] italic">
          This is not professional financial advice. Consult a licensed advisor for personal decisions.
        </p>

      </main>
    </div>
  );
}
