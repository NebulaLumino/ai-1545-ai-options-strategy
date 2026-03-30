"use client";
import { useState } from "react";

const STRATEGIES = ["Covered Call", "Protective Put", "Bull Call Spread", "Bear Put Spread", "Iron Condor", "Iron Butterfly", "Straddle", "Strangle", "Cash-Secured Put", "Diagonal Spread"];

export default function OptionsStrategyPage() {
  const [underlyingPrice, setUnderlyingPrice] = useState("");
  const [strikePrice, setStrikePrice] = useState("");
  const [expiration, setExpiration] = useState("30 days");
  const [strategyType, setStrategyType] = useState("Covered Call");
  const [optionType, setOptionType] = useState("Call");
  const [premium, setPremium] = useState("");
  const [contracts, setContracts] = useState("1");
  const [volatility, setVolatility] = useState("Moderate (25-35%)");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ underlyingPrice, strikePrice, expiration, strategyType, optionType, premium, contracts, volatility, notes }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating options analysis."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(90deg, 70%, 50%)" }}>AI Options Strategy Analyzer</h1>
          <p className="text-gray-400">Analyze and plan options strategies with AI-powered insights</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Trade Parameters</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Underlying Price ($)</label>
                  <input type="number" value={underlyingPrice} onChange={(e) => setUnderlyingPrice(e.target.value)} placeholder="150.00" step="0.01" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Strike Price ($)</label>
                  <input type="number" value={strikePrice} onChange={(e) => setStrikePrice(e.target.value)} placeholder="155.00" step="0.01" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Strategy Type</label>
                  <select value={strategyType} onChange={(e) => setStrategyType(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {STRATEGIES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Option Type</label>
                  <select value={optionType} onChange={(e) => setOptionType(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Call</option><option>Put</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Days to Expiration</label>
                  <select value={expiration} onChange={(e) => setExpiration(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>7 days</option><option>14 days</option><option>21 days</option>
                    <option>30 days</option><option>45 days</option><option>60 days</option>
                    <option>90 days</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Premium per Share ($)</label>
                  <input type="number" value={premium} onChange={(e) => setPremium(e.target.value)} placeholder="2.50" step="0.01" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Contracts</label>
                  <input type="number" value={contracts} onChange={(e) => setContracts(e.target.value)} placeholder="1" min="1" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Implied Volatility</label>
                  <select value={volatility} onChange={(e) => setVolatility(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Low (&lt;20%)</option><option>Moderate (25-35%)</option>
                    <option>High (40-60%)</option><option>Very High (&gt;60%)</option>
                  </select>
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Market outlook, existing positions, assignment risk tolerance..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm resize-none mt-1" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(90deg, 70%, 50%)" }}>
              {loading ? "Analyzing..." : "Analyze Options Strategy"}
            </button>
          </div>
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Options Analysis</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your options analysis will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
