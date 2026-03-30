import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { underlyingPrice, strikePrice, expiration, strategyType, optionType, premium, contracts, volatility, notes } = await req.json();

    const prompt = `You are an expert options trader and financial strategist. Generate a comprehensive options strategy analysis report.

**Trade Parameters:**
${underlyingPrice ? `Underlying Price: $${underlyingPrice}` : "Underlying Price: Not specified"}
${strikePrice ? `Strike Price: $${strikePrice}` : "Strike Price: Not specified"}
Strategy Type: ${strategyType || "Covered Call"}
Option Type: ${optionType || "Call"}
Days to Expiration: ${expiration || "30 days"}
${premium ? `Premium per Share: $${premium}` : "Premium: Not specified"}
${contracts ? `Contracts: ${contracts} (${(Number(contracts) * 100).toLocaleString()} shares)` : "Contracts: 1"}
Implied Volatility: ${volatility || "Moderate"}
${notes ? `Notes: ${notes}` : ""}

Generate a comprehensive options strategy report in markdown:

## Options Strategy Analysis Report

### 1. Strategy Overview
- Strategy mechanics explained in plain language
- Long vs. short position analysis
- Max profit / max loss breakdown

### 2. Greeks Analysis
- Delta: probability of finishing in-the-money
- Gamma: rate of delta change
- Theta: time decay impact per day
- Vega: sensitivity to volatility changes
- Estimated Greeks values

### 3. Profit/Loss Analysis
- Break-even points
- Max profit potential (per trade and annualized)
- Max loss potential
- Risk/reward ratio
- P&L at various price points at expiration

### 4. Probability Analysis
- Probability of profit (POP)
- Probability of max profit / max loss
- ITM / ATM / OTM analysis
- Effect of volatility on probability

### 5. Risk Management
- Position sizing recommendations
- Stop-loss triggers
- Adjustment strategies if trade goes against you
- Assignment risk assessment

### 6. Exit Strategy
- Target profit exit
- Time-based exit
- Delta-based exit
- Rolling strategy if applicable

### 7. Tax Considerations
- Section 1256 treatment (if applicable)
- Wash sale rules
- Holding period implications
- Straddle vs. spread tax treatment

Format as clean markdown with tables. Include specific dollar amounts.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2500 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
