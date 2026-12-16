import React, { useState, useEffect } from "react";
import { Terminal, Activity, Zap, Database, BarChart2, ShieldAlert, Cpu, ArrowRightSquare } from "lucide-react";

export function PowerTerminal() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [loadingText, setLoadingText] = useState("Initializing modeling engine...");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowResult(false);
    
    const messages = [
      "Connecting to market data feed...",
      "Analyzing portfolio variance...",
      "Computing risk-adjusted returns...",
      "Generating strategic outlook..."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < messages.length) {
        setLoadingText(messages[i]);
      }
    }, 500);

    setTimeout(() => {
      clearInterval(interval);
      setIsSubmitting(false);
      setShowResult(true);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-[#e2e8f0] font-sans selection:bg-[#00d4aa]/30 flex flex-col items-center py-8 px-4">
      {/* Top Status Bar */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-6 text-xs font-mono text-[#00d4aa]/70 border-b border-[#1e2d40] pb-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#00d4aa] animate-pulse"></span>
            SYS.LIVE
          </span>
          <span className="text-[#4a5568]">|</span>
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            14ms LATENCY
          </span>
        </div>
        <div className="flex gap-4">
          <span>TERM_v2.4.1</span>
          <span className="text-[#4a5568]">ETH: 3124.00</span>
          <span className="text-[#4a5568]">SPY: 512.45</span>
        </div>
      </div>

      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-2 mb-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-8 h-8 text-[#00d4aa]" />
            <h1 className="text-2xl font-bold tracking-tight text-[#e2e8f0] font-mono uppercase">
              Financial Advisor 2026
            </h1>
          </div>
          <p className="text-sm font-mono text-[#718096]">
            ADVANCED PROJECTION TERMINAL // SECURE CONNECTION ESTABLISHED
          </p>
        </header>

        {/* Query Input Card */}
        <div className="bg-[#0f1623] border border-[#1e2d40] border-l-2 border-l-[#00d4aa] p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#1e2d40] text-xs font-mono px-2 py-1 text-[#a0aec0]">
            INPUT_SEQ: 01
          </div>
          <h2 className="text-xs font-mono text-[#00d4aa] mb-4 uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Query Parameter
          </h2>
          <textarea
            className="w-full bg-[#070b14] border border-[#1e2d40] rounded-none text-[#e2e8f0] p-4 font-mono text-sm focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] focus:outline-none transition-colors"
            rows={3}
            defaultValue="Should I rebalance my portfolio into index funds given current 2026 interest rates?"
            placeholder="Enter query parameters..."
          ></textarea>
        </div>

        {/* Budget & Credit Simulator */}
        <div className="bg-[#0f1623] border border-[#1e2d40] border-l-2 border-l-[#00d4aa] p-5 relative">
          <div className="absolute top-0 right-0 bg-[#1e2d40] text-xs font-mono px-2 py-1 text-[#a0aec0]">
            INPUT_SEQ: 02
          </div>
          <h2 className="text-xs font-mono text-[#00d4aa] mb-4 uppercase tracking-wider flex items-center gap-2">
            <Database className="w-4 h-4" />
            Financial telemetry
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase">Monthly Income [USD]</label>
              <input
                type="text"
                className="w-full bg-[#070b14] border border-[#1e2d40] text-[#00d4aa] p-2.5 font-mono text-sm focus:border-[#00d4aa] focus:outline-none"
                defaultValue="9500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase">Total Debt [USD]</label>
              <input
                type="text"
                className="w-full bg-[#070b14] border border-[#1e2d40] text-[#f59e0b] p-2.5 font-mono text-sm focus:border-[#00d4aa] focus:outline-none"
                defaultValue="5000"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase">Credit Limit [USD]</label>
              <input
                type="text"
                className="w-full bg-[#070b14] border border-[#1e2d40] text-[#00d4aa] p-2.5 font-mono text-sm focus:border-[#00d4aa] focus:outline-none"
                defaultValue="30000"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase flex justify-between">
                <span>Credit Score</span>
                <span className="text-[#00d4aa]">EXCELLENT</span>
              </label>
              <div className="flex bg-[#070b14] border border-[#1e2d40] focus-within:border-[#00d4aa]">
                <input
                  type="text"
                  className="w-full bg-transparent text-[#e2e8f0] p-2.5 font-mono text-sm focus:outline-none"
                  defaultValue="755"
                />
                <div className="flex items-center px-3 bg-[#1e2d40] text-[#a0aec0] font-mono text-xs border-l border-[#1e2d40]">
                  /850
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-4 text-xs font-mono">
            <div className="flex-1 bg-[#070b14] h-2">
              <div className="bg-[#f59e0b] h-full w-[16%]"></div>
            </div>
            <span className="text-[#f59e0b]">UTIL: 16.6%</span>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="bg-[#0f1623] border border-[#1e2d40] border-l-2 border-l-[#00d4aa] p-5 relative">
          <div className="absolute top-0 right-0 bg-[#1e2d40] text-xs font-mono px-2 py-1 text-[#a0aec0]">
            INPUT_SEQ: 03
          </div>
          <h2 className="text-xs font-mono text-[#00d4aa] mb-4 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            Risk Profile Configuration
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase">Investment Horizon</label>
              <select className="w-full bg-[#070b14] border border-[#1e2d40] text-[#e2e8f0] p-2.5 font-mono text-sm focus:border-[#00d4aa] focus:outline-none appearance-none">
                <option>Short (under 3 years)</option>
                <option>Mid (3-10 years)</option>
                <option selected>Long (10+ years)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#718096] uppercase">Drawdown Strategy (-20%)</label>
              <select className="w-full bg-[#070b14] border border-[#1e2d40] text-[#e2e8f0] p-2.5 font-mono text-sm focus:border-[#00d4aa] focus:outline-none appearance-none">
                <option>Liquidate</option>
                <option>Hold Position</option>
                <option selected>Buy more (opportunity)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Execute Button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`w-full py-4 font-mono font-bold text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
            isSubmitting 
              ? "bg-[#1e2d40] text-[#4a5568] cursor-not-allowed" 
              : "bg-[#00d4aa] text-[#0a0e1a] hover:bg-[#00e6b8] hover:shadow-[0_0_15px_rgba(0,212,170,0.4)]"
          }`}
        >
          {isSubmitting ? (
            <>
              <Cpu className="w-5 h-5 animate-pulse" />
              Processing...
            </>
          ) : (
            <>
              <ArrowRightSquare className="w-5 h-5" />
              Execute Analysis Model
            </>
          )}
        </button>

        {/* Loading State */}
        {isSubmitting && (
          <div className="bg-[#0f1623] border border-[#1e2d40] border-l-2 border-l-[#f59e0b] p-6 text-center">
            <div className="font-mono text-xs text-[#f59e0b] mb-2 uppercase animate-pulse">
              System Working
            </div>
            <div className="font-mono text-sm text-[#e2e8f0] flex items-center justify-center gap-2">
              <Activity className="w-4 h-4 text-[#f59e0b] animate-spin-slow" />
              {loadingText}
            </div>
            <div className="w-full h-1 bg-[#070b14] mt-4 overflow-hidden">
              <div className="h-full bg-[#f59e0b] w-full origin-left animate-[scale-x_2.5s_ease-in-out]"></div>
            </div>
          </div>
        )}

        {/* Result Card */}
        {showResult && (
          <div className="bg-[#0f1623] border border-[#1e2d40] border-l-2 border-l-[#00d4aa] p-6 shadow-[0_0_30px_rgba(0,212,170,0.05)] animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between border-b border-[#1e2d40] pb-4 mb-4">
              <h2 className="text-sm font-mono text-[#00d4aa] uppercase tracking-wider flex items-center gap-2">
                <BarChart2 className="w-5 h-5" />
                Strategic Output Log
              </h2>
              <span className="text-xs font-mono text-[#718096]">MODEL: ENSEMBLE_X7</span>
            </div>

            <div className="prose prose-invert max-w-none">
              <p className="text-[#e2e8f0] text-sm leading-relaxed mb-4">
                Based on your <span className="text-[#00d4aa] font-mono text-xs bg-[#00d4aa]/10 px-1 py-0.5">LONG TERM (10+ YRS)</span> horizon and structural liquidity parameters, rebalancing into broad index funds aligns optimally with current 2026 interest rate environments.
              </p>
              
              <div className="bg-[#070b14] p-4 font-mono text-xs border border-[#1e2d40] mb-4">
                <div className="text-[#a0aec0] mb-2">OUTPUT_VECTORS:</div>
                <div className="flex justify-between items-center py-1 border-b border-[#1e2d40]">
                  <span className="text-[#718096]">EXPECTED_YIELD_10Y</span>
                  <span className="text-[#00d4aa]">+8.4% APY</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#1e2d40]">
                  <span className="text-[#718096]">RISK_COEFFICIENT</span>
                  <span className="text-[#f59e0b]">MODERATE (0.64)</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-[#718096]">DEBT_SERVICE_RATIO</span>
                  <span className="text-[#e2e8f0]">HEALTHY</span>
                </div>
              </div>

              <h3 className="text-[#e2e8f0] text-sm font-bold uppercase mb-2">Recommended Allocations</h3>
              <ul className="space-y-2 text-sm text-[#cbd5e0] mb-6 font-mono">
                <li className="flex items-center gap-2">
                  <span className="text-[#00d4aa]">»</span> 
                  <span><strong className="text-white">65%</strong> US Total Market Index (VTI/ITOT equivalent)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#00d4aa]">»</span> 
                  <span><strong className="text-white">20%</strong> International Ex-US Index</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#00d4aa]">»</span> 
                  <span><strong className="text-white">15%</strong> Fixed Income / Short-term Corporate Bonds</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#1e2d40] flex justify-end">
              <button 
                onClick={() => setShowResult(false)}
                className="text-xs font-mono text-[#718096] hover:text-[#00d4aa] transition-colors uppercase flex items-center gap-1"
              >
                Clear buffer & reset <Terminal className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-8">
          <p className="text-xs font-mono text-[#4a5568]">
            // END_OF_STREAM <br/>
            DATA PROVIDED FOR INFORMATIONAL PURPOSES ONLY. <br/>
            NOT LICENSED FINANCIAL ADVICE. SYSTEM LOGS ARE MONITORED.
          </p>
        </footer>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scale-x {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
      `}} />
    </div>
  );
}
