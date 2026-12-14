# StockPulse AI • Stock Market Analysis & ML Prediction Platform

A financial analytics and machine learning dashboard web application built to mirror, extend, and showcase the **Power BI Stock Market Analysis & Prediction** project.

---

## 🌟 The 4 Integrated Dashboards

### 1. Market Overview & Performance
- **Historical Closing Price Trend:** Synchronized dual-axis time-series chart showing closing prices alongside daily trading volumes.
- **Dynamic Timeframe Slicers:** Instant switching between `1M`, `3M`, `1Y`, and `ALL` historical sessions.
- **Percentage Returns Distribution:** Histogram analyzing daily return skewness and market momentum.
- **Real-Time KPIs:** Live ticker index, 30-day moving average volume, period high/low spreads, and cumulative return rates.

### 2. Multi-Company Comparison
- **Normalized Relative Price Trends (Base 100):** Side-by-side performance tracking of leading equities (`AAPL`, `MSFT`, `NVDA`, `TSLA`, `AMZN`, `GOOGL`, `JPM`, `UNH`).
- **Yearly Returns Comparison (2021 – 2025):** Grouped bar charts contrasting multi-year performance across tech, healthcare, and finance sectors.
- **Risk vs. Return Positioning Matrix:** Scatter plot mapping annualized volatility against annual alpha to pinpoint high-Sharpe opportunities.
- **Company Fundamentals Matrix:** Tabular comparison of market capitalization, P/E ratios, Beta, realized volatility, and year-to-date returns.

### 3. Industry Volatility & Market Risk
- **Industry Trading Volume Allocation:** Donut distribution highlighting capital concentration (Technology, Consumer Discretionary, Health Care, Financials, Energy).
- **Volatility vs. Daily High-Low Price Spread:** Horizontal dual-bar visual quantifying intraday oscillation and price dispersion across sectors.
- **Market Risk Regimen (VIX Index):** Composite risk gauge classifying market environments (Low, Moderate, Elevated, High).
- **Sector Profiles & A/D Ratios:** Detailed sector table with advance/decline ratios and dominant stocks.

### 4. Machine Learning Model Evaluation
- **Directional Classification:** Rigorous evaluation of machine learning models predicting next-day price movement into `UP`, `DOWN`, or `HOLD`.
- **Confusion Matrix:** 3x3 heatmap contrasting actual market moves against model predictions across 12,450 out-of-sample test instances.
- **Performance Metrics Breakdown:** Class-level Precision, Recall, Macro F1-Score (76.9%), prediction counts, and realized next-day returns.
- **Cumulative Strategy Backtest:** Equity curve benchmarking an ML-guided directional strategy (+34.8%) against the S&P 500 Buy & Hold benchmark (+18.2%).
- **Interactive Inference Sandbox:** Real-time parameter sliders (RSI, MACD, Volatility, Volume Spike) simulating live model inference with probability confidence scores.

### 5. Interactive Deep Stock Analyzer & Quant Valuation Lab
- **Executive Verdict & Quant Scorecard:** Circular SVG animated score gauge (0–100), analyst consensus (`STRONG BUY`, `BUY`, `HOLD`, `SELL`), 12-month base, bull, and bear price targets.
- **Dynamic Multi-Stage DCF Intrinsic Valuation:** Interactive sensitivity sliders (5Y FCF Growth Rate, WACC Discount Rate, Terminal Multiple) instantly recalculating Fair Value and Margin of Safety in real-time.
- **Technical Breakout & Moving Average Overlays:** Dynamic price chart with toggleable EMA 20, EMA 50, Bollinger Bands (±2σ), Support & Resistance key price pivot levels, and synchronized RSI (14) momentum oscillator.
- **5-Pillar Spider / Radar Factor Matrix:** Multi-dimensional diagnostic benchmarking Valuation, Growth, Profitability, Price Momentum, and Balance Sheet Safety against sector medians.
- **Monte Carlo Scenarios & Risk Stress-Testing:** Probabilistic bull, base, and bear scenarios with 95% Daily VaR, Maximum Historical Drawdown, Sharpe, and Sortino risk-adjusted returns.
- **Automated AI Analyst Synthesis & Trade Execution Plan:** Algorithmic breakdown of bullish drivers, risk factors, recommended accumulation buy zones, and protective stop-loss levels.
- **One-Click Quick Actions:** Export printable PDF briefing, copy analyst report to clipboard, and save to tracked watchlist with confetti animations.

### 6. Power BI Architecture & DAX Specifications
- **Star Schema Mapping:** Entity relationship overview connecting Fact tables (`cleaned_stock_prices`, `AAPL_FINAL_predictions`) with Dimension tables (`DimDate`, `DimCompany`, `DimSector`).
- **DAX Formula Reference:** Complete DAX measures for `[Percentage Return]`, `[Period Volatility]`, `[ML Accuracy]`, and `[F1 Score]`.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+) or Python (3.9+)

### Running Locally
```bash
# Start the local development server
npm start
# or
node server.js
```
Then open your browser at:
```
http://localhost:3000
```

---

## 🎨 Technology Stack
- **Structure:** Semantic HTML5 with unique element identifiers
- **Styling:** Custom Vanilla CSS with dark obsidian palette, glassmorphism, glowing financial semantics (`#10b981`, `#f43f5e`, `#6366f1`), and responsive layouts
- **Visualizations:** Chart.js with custom dark canvas themes and tooltips
- **Icons:** Lucide Icons
- **Server:** Built-in zero-dependency Node HTTP server
