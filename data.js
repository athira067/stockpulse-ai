/**
 * STOCK MARKET & ML PREDICTION DATA STORE
 * Matches the Power BI semantic model with cleaned_stock_prices, AAPL_FINAL_predictions, and DimTables
 */

const StockDataStore = (() => {
  // 1. CURATED TICKERS & COMPANIES (Enriched with qualitative thesis)
  const curatedCompanies = [
    {
      ticker: "AAPL",
      name: "Apple Inc.",
      sector: "Information Technology",
      price: 232.40,
      prevClose: 228.10,
      change: 4.30,
      changePct: 1.88,
      dayHigh: 234.15,
      dayLow: 227.80,
      year52High: 237.23,
      year52Low: 164.08,
      volume: "58.4M",
      volumeRaw: 58420000,
      avgVolume: "52.1M",
      marketCap: "$3.54T",
      pe: 34.2,
      forwardPe: 29.8,
      pegRatio: 2.2,
      revenueGrowth: 8.4,
      profitMargin: 26.4,
      debtToEquity: 1.45,
      freeCashFlow: "$108.8B",
      fcfRaw: 108.8,
      sharesCount: 15.2,
      beta: 1.08,
      volatility: 19.4,
      rsi: 58.4,
      macd: 1.42,
      sma50: 224.50,
      sma200: 201.20,
      support1: 226.00,
      support2: 218.50,
      resistance1: 237.50,
      resistance2: 245.00,
      quantScore: 88,
      verdict: "STRONG BUY",
      targetPriceBase: 268.00,
      targetPriceBull: 295.00,
      targetPriceBear: 205.00,
      defaultGrowth: 11.5,
      defaultDiscount: 8.5,
      defaultTerminalPe: 28,
      dcfBaseFairValue: 258.40,
      pillarScores: { valuation: 72, growth: 88, profitability: 96, momentum: 86, safety: 92 },
      bullCatalysts: [
        "Apple Intelligence iPhone upgrade supercycle accelerating average selling prices (ASPs)",
        "High-margin Services division (>24% of revenue) growing 14% YoY with gross margins above 74%",
        "Unmatched $110B annual capital return commitment via share buybacks and dividends",
        "Hardware-software ecosystem lock-in sustaining 98% consumer brand retention rate"
      ],
      bearRisks: [
        "DOJ antitrust litigation challenging App Store take rates and default Safari search royalties",
        "Sluggish consumer upgrade cycles in Greater China amid competitive smartphone alternatives",
        "Elevated forward P/E multiple (34.2x) leaves narrow buffer for earnings or guidance misses"
      ],
      tradePlan: {
        buyZone: "$226 – $230",
        target: "$268.00 (+15.3%)",
        stopLoss: "$218.50 (-6.0%)",
        horizon: "Medium-to-Long Term (6–12 Mos)"
      },
      yearlyReturns: { 2021: 34.6, 2022: -26.4, 2023: 48.2, 2024: 31.8, 2025: 14.2 }
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corporation",
      sector: "Information Technology",
      price: 428.15,
      prevClose: 422.50,
      change: 5.65,
      changePct: 1.34,
      dayHigh: 430.80,
      dayLow: 421.90,
      year52High: 468.35,
      year52Low: 326.93,
      volume: "24.8M",
      volumeRaw: 24800000,
      avgVolume: "22.3M",
      marketCap: "$3.18T",
      pe: 35.8,
      forwardPe: 31.5,
      pegRatio: 2.1,
      revenueGrowth: 15.2,
      profitMargin: 36.1,
      debtToEquity: 0.38,
      freeCashFlow: "$74.1B",
      fcfRaw: 74.1,
      sharesCount: 7.43,
      beta: 1.15,
      volatility: 21.2,
      rsi: 61.2,
      macd: 2.15,
      sma50: 418.50,
      sma200: 395.20,
      support1: 420.00,
      support2: 405.00,
      resistance1: 438.00,
      resistance2: 450.00,
      quantScore: 91,
      verdict: "STRONG BUY",
      targetPriceBase: 495.00,
      targetPriceBull: 540.00,
      targetPriceBear: 380.00,
      defaultGrowth: 14.0,
      defaultDiscount: 8.2,
      defaultTerminalPe: 30,
      dcfBaseFairValue: 472.50,
      pillarScores: { valuation: 68, growth: 94, profitability: 98, momentum: 90, safety: 96 },
      bullCatalysts: [
        "Azure cloud revenue re-accelerating (+29% YoY) with multi-billion commercial AI backlog",
        "Microsoft 365 Copilot enterprise monetization penetrating Fortune 500 seats with premium ARPU",
        "Pristine AAA balance sheet with over $80B liquid reserves funding infrastructure expansion",
        "Dominant enterprise software lock-in spanning cybersecurity, developer tools (GitHub), and ERP"
      ],
      bearRisks: [
        "Aggressive CapEx ramp in GPU clusters and datacenters temporarily weighing on free cash flow margins",
        "Heightened regulatory scrutiny in Europe and the US regarding AI model partnerships and acquisitions",
        "Potential macro slowdown in enterprise IT corporate spending budgets"
      ],
      tradePlan: {
        buyZone: "$418 – $425",
        target: "$495.00 (+15.6%)",
        stopLoss: "$404.00 (-5.6%)",
        horizon: "Core Growth & Compounder"
      },
      yearlyReturns: { 2021: 52.5, 2022: -28.0, 2023: 56.8, 2024: 18.4, 2025: 11.6 }
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      sector: "Information Technology",
      price: 135.50,
      prevClose: 131.20,
      change: 4.30,
      changePct: 3.28,
      dayHigh: 137.20,
      dayLow: 130.85,
      year52High: 140.76,
      year52Low: 39.23,
      volume: "68.2M",
      volumeRaw: 68200000,
      avgVolume: "59.4M",
      marketCap: "$3.32T",
      pe: 58.4,
      forwardPe: 36.8,
      pegRatio: 1.15,
      revenueGrowth: 122.4,
      profitMargin: 55.3,
      debtToEquity: 0.17,
      freeCashFlow: "$52.8B",
      fcfRaw: 52.8,
      sharesCount: 24.5,
      beta: 1.68,
      volatility: 44.5,
      rsi: 67.5,
      macd: 3.48,
      sma50: 124.80,
      sma200: 98.40,
      support1: 128.00,
      support2: 118.00,
      resistance1: 142.00,
      resistance2: 155.00,
      quantScore: 94,
      verdict: "STRONG BUY",
      targetPriceBase: 168.00,
      targetPriceBull: 195.00,
      targetPriceBear: 105.00,
      defaultGrowth: 28.0,
      defaultDiscount: 10.5,
      defaultTerminalPe: 35,
      dcfBaseFairValue: 158.20,
      pillarScores: { valuation: 64, growth: 99, profitability: 99, momentum: 96, safety: 94 },
      bullCatalysts: [
        "Next-generation Blackwell GPU architecture booked out for four consecutive quarters across hyperscalers",
        "Proprietary CUDA software ecosystem creates nearly insurmountable developer switching barriers",
        "Operating leverage generating stellar gross margins of 75%+ and annualized FCF over $50B",
        "Expanding sovereign AI initiatives and enterprise inference workloads broadening revenue diversity"
      ],
      bearRisks: [
        "Hyperscaler customer concentration: top 4 cloud providers account for roughly 40% of shipments",
        "Geopolitical export licensing restrictions potentially curtailing advanced compute shipments to China",
        "High implied volatility (44.5%) increases risk of sharp intraday drawdowns during tech rotations"
      ],
      tradePlan: {
        buyZone: "$128 – $134",
        target: "$168.00 (+24.0%)",
        stopLoss: "$120.00 (-11.4%)",
        horizon: "High-Alpha Momentum"
      },
      yearlyReturns: { 2021: 125.1, 2022: -50.3, 2023: 238.9, 2024: 174.5, 2025: 38.4 }
    },
    {
      ticker: "GOOGL",
      name: "Alphabet Inc.",
      sector: "Communication Services",
      price: 182.90,
      prevClose: 180.40,
      change: 2.50,
      changePct: 1.39,
      dayHigh: 184.20,
      dayLow: 179.90,
      year52High: 191.75,
      year52Low: 120.21,
      volume: "21.6M",
      volumeRaw: 21600000,
      avgVolume: "20.1M",
      marketCap: "$2.26T",
      pe: 24.1,
      forwardPe: 20.8,
      pegRatio: 1.22,
      revenueGrowth: 14.1,
      profitMargin: 27.8,
      debtToEquity: 0.11,
      freeCashFlow: "$69.5B",
      fcfRaw: 69.5,
      sharesCount: 12.35,
      beta: 1.05,
      volatility: 22.8,
      rsi: 54.8,
      macd: 0.85,
      sma50: 178.20,
      sma200: 162.40,
      support1: 176.00,
      support2: 168.00,
      resistance1: 188.00,
      resistance2: 195.00,
      quantScore: 89,
      verdict: "ACCUMULATE",
      targetPriceBase: 215.00,
      targetPriceBull: 238.00,
      targetPriceBear: 162.00,
      defaultGrowth: 12.0,
      defaultDiscount: 8.5,
      defaultTerminalPe: 22,
      dcfBaseFairValue: 212.00,
      pillarScores: { valuation: 88, growth: 86, profitability: 92, momentum: 78, safety: 96 },
      bullCatalysts: [
        "Most attractive valuation multiple among Big Tech peers (forward P/E under 21x with PEG of 1.22)",
        "Gemini multimodal foundation models successfully integrating into Search with growing ad yields",
        "Google Cloud operating margin inflecting sharply upwards to 11%+ alongside 29% YoY revenue expansion",
        "Significant $70B annual share repurchase plan systematically lowering share float"
      ],
      bearRisks: [
        "Antitrust remedy litigation following court rulings on default search distribution agreements",
        "Generative conversational search tools posing potential long-term friction to traditional ad clicks",
        "Digital advertising budgets sensitive to macro retail and consumer discretionary health"
      ],
      tradePlan: {
        buyZone: "$176 – $181",
        target: "$215.00 (+17.5%)",
        stopLoss: "$169.00 (-7.6%)",
        horizon: "Core Compounder / Value"
      },
      yearlyReturns: { 2021: 65.2, 2022: -39.1, 2023: 58.3, 2024: 36.2, 2025: 9.8 }
    },
    {
      ticker: "AMZN",
      name: "Amazon.com Inc.",
      sector: "Consumer Discretionary",
      price: 191.45,
      prevClose: 188.60,
      change: 2.85,
      changePct: 1.51,
      dayHigh: 193.10,
      dayLow: 187.95,
      year52High: 201.20,
      year52Low: 118.35,
      volume: "35.1M",
      volumeRaw: 35100000,
      avgVolume: "38.6M",
      marketCap: "$1.99T",
      pe: 42.6,
      forwardPe: 32.4,
      pegRatio: 1.35,
      revenueGrowth: 11.8,
      profitMargin: 9.2,
      debtToEquity: 0.58,
      freeCashFlow: "$51.4B",
      fcfRaw: 51.4,
      sharesCount: 10.4,
      beta: 1.14,
      volatility: 25.4,
      rsi: 59.1,
      macd: 1.12,
      sma50: 185.60,
      sma200: 174.10,
      support1: 184.00,
      support2: 176.00,
      resistance1: 198.00,
      resistance2: 205.00,
      quantScore: 87,
      verdict: "BUY",
      targetPriceBase: 228.00,
      targetPriceBull: 252.00,
      targetPriceBear: 165.00,
      defaultGrowth: 13.5,
      defaultDiscount: 9.0,
      defaultTerminalPe: 28,
      dcfBaseFairValue: 224.50,
      pillarScores: { valuation: 70, growth: 89, profitability: 84, momentum: 85, safety: 91 },
      bullCatalysts: [
        "AWS Cloud re-accelerating to 19% YoY growth powered by custom Trainium & Inferentia AI chips",
        "High-margin Digital Advertising business exceeding $50B run-rate with Prime Video ad tiers",
        "Regionalized North American fulfillment network drastically reducing per-unit delivery cost and cycle time",
        "Free cash flow generation turning decisively positive following post-pandemic infrastructure buildout"
      ],
      bearRisks: [
        "Price-sensitive consumer retail environment in lower-income demographics facing inflation pressures",
        "Fierce cross-border e-commerce competition from discount global direct-to-consumer platforms",
        "Substantial capital expenditures dedicated to generative AI data center buildouts"
      ],
      tradePlan: {
        buyZone: "$185 – $190",
        target: "$228.00 (+19.1%)",
        stopLoss: "$178.00 (-7.0%)",
        horizon: "Growth & E-Commerce Moat"
      },
      yearlyReturns: { 2021: 2.4, 2022: -49.6, 2023: 80.9, 2024: 44.3, 2025: 12.1 }
    },
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      sector: "Consumer Discretionary",
      price: 242.80,
      prevClose: 248.90,
      change: -6.10,
      changePct: -2.45,
      dayHigh: 251.40,
      dayLow: 240.20,
      year52High: 271.00,
      year52Low: 138.80,
      volume: "82.5M",
      volumeRaw: 82500000,
      avgVolume: "78.0M",
      marketCap: "$774.2B",
      pe: 61.2,
      forwardPe: 72.0,
      pegRatio: 3.4,
      revenueGrowth: 7.8,
      profitMargin: 7.4,
      debtToEquity: 0.08,
      freeCashFlow: "$6.2B",
      fcfRaw: 6.2,
      sharesCount: 3.19,
      beta: 2.42,
      volatility: 52.8,
      rsi: 44.2,
      macd: -0.65,
      sma50: 236.40,
      sma200: 215.80,
      support1: 230.00,
      support2: 212.00,
      resistance1: 260.00,
      resistance2: 275.00,
      quantScore: 71,
      verdict: "HOLD / SPECULATIVE",
      targetPriceBase: 255.00,
      targetPriceBull: 320.00,
      targetPriceBear: 175.00,
      defaultGrowth: 18.0,
      defaultDiscount: 11.5,
      defaultTerminalPe: 45,
      dcfBaseFairValue: 215.00,
      pillarScores: { valuation: 42, growth: 76, profitability: 68, momentum: 70, safety: 85 },
      bullCatalysts: [
        "Unsupervised Full Self-Driving (FSD) architecture and Cybercab commercial launch potential",
        "Tesla Energy Megapack storage installations doubling YoY with record 30%+ gross margins",
        "Optimus general-purpose humanoid robot platform unlocking colossal long-term TAM in manufacturing",
        "Industry-low debt load with over $33B in balance sheet liquidity providing counter-cyclical cushion"
      ],
      bearRisks: [
        "Automotive gross margins under pressure from international electric vehicle price wars",
        "Slowing global EV adoption pace relative to conventional and plug-in hybrid powertrains",
        "Premium multiple (P/E > 60x) relies heavily on future autonomous robotaxi monetization realization"
      ],
      tradePlan: {
        buyZone: "$222 – $232",
        target: "$275.00 (+13.3%)",
        stopLoss: "$210.00 (-13.5%)",
        horizon: "High-Beta / Speculative Growth"
      },
      yearlyReturns: { 2021: 49.8, 2022: -65.0, 2023: 101.7, 2024: -10.4, 2025: 22.5 }
    },
    {
      ticker: "JPM",
      name: "JPMorgan Chase & Co.",
      sector: "Financials",
      price: 218.60,
      prevClose: 216.80,
      change: 1.80,
      changePct: 0.83,
      dayHigh: 220.10,
      dayLow: 216.20,
      year52High: 225.48,
      year52Low: 140.32,
      volume: "11.2M",
      volumeRaw: 11200000,
      avgVolume: "9.8M",
      marketCap: "$624.5B",
      pe: 12.3,
      forwardPe: 11.8,
      pegRatio: 1.45,
      revenueGrowth: 9.4,
      profitMargin: 33.8,
      debtToEquity: 1.82,
      freeCashFlow: "$38.5B",
      fcfRaw: 38.5,
      sharesCount: 2.86,
      beta: 0.94,
      volatility: 16.2,
      rsi: 57.6,
      macd: 1.05,
      sma50: 212.40,
      sma200: 196.80,
      support1: 212.00,
      support2: 204.00,
      resistance1: 224.00,
      resistance2: 232.00,
      quantScore: 88,
      verdict: "BUY",
      targetPriceBase: 245.00,
      targetPriceBull: 265.00,
      targetPriceBear: 188.00,
      defaultGrowth: 6.5,
      defaultDiscount: 8.5,
      defaultTerminalPe: 13,
      dcfBaseFairValue: 242.00,
      pillarScores: { valuation: 92, growth: 72, profitability: 94, momentum: 84, safety: 92 },
      bullCatalysts: [
        "Best-in-class fortress balance sheet delivering industry-leading Return on Tangible Common Equity (19%+)",
        "Net Interest Income maintaining strength through structurally resilient yield curve spreads",
        "Strong recovery in investment banking underwriting, debt issuance, and M&A advisory revenues",
        "Premier counter-party deposit flight destination during regional financial institution distress"
      ],
      bearRisks: [
        "Eventual credit cost normalization in consumer credit cards and commercial real estate provisions",
        "Upcoming regulatory capital requirement revisions (Basel III Endgame) potentially restricting leverage",
        "Peak net interest margins facing modest compression if short-term benchmark rates drop quickly"
      ],
      tradePlan: {
        buyZone: "$210 – $216",
        target: "$245.00 (+12.1%)",
        stopLoss: "$202.00 (-7.6%)",
        horizon: "Dividend & Defensive Capital Growth"
      },
      yearlyReturns: { 2021: 24.6, 2022: -15.3, 2023: 26.9, 2024: 29.8, 2025: 10.4 }
    },
    {
      ticker: "UNH",
      name: "UnitedHealth Group Inc.",
      sector: "Health Care",
      price: 585.20,
      prevClose: 582.40,
      change: 2.80,
      changePct: 0.48,
      dayHigh: 589.50,
      dayLow: 581.10,
      year52High: 606.37,
      year52Low: 436.38,
      volume: "3.4M",
      volumeRaw: 3400000,
      avgVolume: "3.1M",
      marketCap: "$539.1B",
      pe: 28.5,
      forwardPe: 19.5,
      pegRatio: 1.62,
      revenueGrowth: 8.6,
      profitMargin: 5.9,
      debtToEquity: 0.72,
      freeCashFlow: "$29.2B",
      fcfRaw: 29.2,
      sharesCount: 0.92,
      beta: 0.62,
      volatility: 14.1,
      rsi: 52.8,
      macd: 0.42,
      sma50: 576.20,
      sma200: 540.80,
      support1: 572.00,
      support2: 554.00,
      resistance1: 602.00,
      resistance2: 618.00,
      quantScore: 84,
      verdict: "ACCUMULATE",
      targetPriceBase: 645.00,
      targetPriceBull: 690.00,
      targetPriceBear: 520.00,
      defaultGrowth: 9.0,
      defaultDiscount: 7.8,
      defaultTerminalPe: 22,
      dcfBaseFairValue: 638.00,
      pillarScores: { valuation: 80, growth: 78, profitability: 82, momentum: 76, safety: 95 },
      bullCatalysts: [
        "Optum Health Services segment delivering consistent double-digit revenue expansion and diversified cash flow",
        "Defensive, non-cyclical healthcare demand profile immune to macroeconomic consumer recessions",
        "Consistent shareholder capital return record with 14 consecutive years of double-digit dividend hikes",
        "Advanced value-based healthcare contracts incentivizing preventive patient care and cost efficiency"
      ],
      bearRisks: [
        "Medical Care Ratio (MCR) pressure driven by elevated post-pandemic elective senior outpatient utilization",
        "Medicare Advantage benchmark reimbursement rate reductions from federal regulators",
        "Federal antitrust inquiries into horizontal healthcare provider integrations"
      ],
      tradePlan: {
        buyZone: "$570 – $580",
        target: "$645.00 (+10.2%)",
        stopLoss: "$550.00 (-6.0%)",
        horizon: "Low-Beta Defensive Anchor"
      },
      yearlyReturns: { 2021: 43.2, 2022: 5.6, 2023: -0.7, 2024: 12.8, 2025: 8.2 }
    }
  ];

  // 1B. INITIALIZE DYNAMIC COMPANIES FROM cleaned_stock_prices.csv
  const getInitialCompanies = () => {
    if (typeof CleanedStockDataset !== 'undefined' && CleanedStockDataset.companies && CleanedStockDataset.companies.length > 0) {
      const curatedMap = new Map(curatedCompanies.map(c => [c.ticker, c]));
      return CleanedStockDataset.companies.map(raw => {
        const cur = curatedMap.get(raw.ticker);
        return {
          ...raw,
          name: cur ? cur.name : raw.name,
          sector: cur ? cur.sector : raw.sector,
          bullCatalysts: (cur && cur.bullCatalysts && cur.bullCatalysts.length) ? cur.bullCatalysts : raw.bullCatalysts,
          bearRisks: (cur && cur.bearRisks && cur.bearRisks.length) ? cur.bearRisks : raw.bearRisks,
          tradePlan: (cur && cur.tradePlan) ? {
            ...raw.tradePlan,
            horizon: cur.tradePlan.horizon || raw.tradePlan.horizon
          } : raw.tradePlan
        };
      });
    }
    return curatedCompanies;
  };

  const companies = getInitialCompanies();

  // 2. TICKER TAPE FEED INDICES
  const tickerItems = [
    { symbol: "S&P 500", price: "5,864.67", change: "+0.77%", bull: true },
    { symbol: "NASDAQ", price: "18,518.61", change: "+0.95%", bull: true },
    { symbol: "DOW JONES", price: "43,065.22", change: "+0.47%", bull: true },
    { symbol: "VIX (VOLATILITY)", price: "14.82", change: "-3.14%", bull: true },
    ...companies.slice(0, 16).map(c => ({
      symbol: c.ticker,
      price: `$${c.price.toFixed(2)}`,
      change: `${c.change >= 0 ? '+' : ''}${c.changePct}%`,
      bull: c.change >= 0
    }))
  ];

  // 3. GENERATE HISTORICAL DAILY TIME SERIES (300 Trading Days)
  const generateDailyTimeSeries = (basePrice = 175, volatility = 0.015, trend = 0.0007) => {
    const dates = [];
    const prices = [];
    const volumes = [];
    const returns = [];
    const highs = [];
    const lows = [];

    const startDate = new Date(2025, 0, 1);
    let currPrice = basePrice;

    for (let i = 0; i < 280; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + Math.floor(i * 1.4));
      
      const dayRand = (Math.random() - 0.48) * 2 * volatility;
      const dailyReturnPct = dayRand * 100;
      currPrice = Math.max(10, currPrice * (1 + dayRand + trend));
      
      const dayHigh = currPrice * (1 + Math.random() * 0.012);
      const dayLow = currPrice * (1 - Math.random() * 0.012);
      const volume = Math.floor(35000000 + Math.random() * 30000000 + Math.abs(dayRand) * 100000000);

      dates.push(d.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      prices.push(parseFloat(currPrice.toFixed(2)));
      highs.push(parseFloat(dayHigh.toFixed(2)));
      lows.push(parseFloat(dayLow.toFixed(2)));
      volumes.push(volume);
      returns.push(parseFloat(dailyReturnPct.toFixed(2)));
    }

    return { dates, prices, highs, lows, volumes, returns };
  };

  const marketHistory = generateDailyTimeSeries(165, 0.014, 0.0009);

  // 4. INDUSTRY-WISE VOLUME, VOLATILITY & RISK DATA (Dashboard 3)
  const industryMetrics = [
    {
      sector: "Information Technology",
      volumeShare: 38.5,
      totalVolume: "$18.4B",
      volatility: 28.6, // %
      highLowSpreadPct: 3.42, // %
      riskScore: 68,
      riskLevel: "Moderate-High",
      advDeclineRatio: "1.82",
      dominantStocks: "NVDA, AAPL, MSFT"
    },
    {
      sector: "Consumer Discretionary",
      volumeShare: 22.1,
      totalVolume: "$10.6B",
      volatility: 34.2,
      highLowSpreadPct: 3.95,
      riskScore: 78,
      riskLevel: "High Volatility",
      advDeclineRatio: "1.15",
      dominantStocks: "TSLA, AMZN"
    },
    {
      sector: "Communication Services",
      volumeShare: 14.8,
      totalVolume: "$7.1B",
      volatility: 23.4,
      highLowSpreadPct: 2.65,
      riskScore: 54,
      riskLevel: "Moderate",
      advDeclineRatio: "1.45",
      dominantStocks: "GOOGL, META"
    },
    {
      sector: "Financials",
      volumeShare: 12.4,
      totalVolume: "$5.9B",
      volatility: 16.8,
      highLowSpreadPct: 1.84,
      riskScore: 38,
      riskLevel: "Low-Moderate",
      advDeclineRatio: "2.10",
      dominantStocks: "JPM, BAC, V"
    },
    {
      sector: "Health Care",
      volumeShare: 8.2,
      totalVolume: "$3.9B",
      volatility: 14.5,
      highLowSpreadPct: 1.58,
      riskScore: 32,
      riskLevel: "Low / Defensive",
      advDeclineRatio: "1.25",
      dominantStocks: "UNH, JNJ, LLY"
    },
    {
      sector: "Energy & Industrials",
      volumeShare: 4.0,
      totalVolume: "$1.9B",
      volatility: 22.9,
      highLowSpreadPct: 2.74,
      riskScore: 60,
      riskLevel: "Moderate",
      advDeclineRatio: "0.95",
      dominantStocks: "XOM, CVX, CAT"
    }
  ];

  // 5. MACHINE LEARNING MODEL EVALUATION DATA (Dashboard 4)
  const mlEvaluation = {
    modelInfo: {
      algorithm: "Ensemble LightGBM + Temporal Feature Pipeline",
      trainingSamples: "18,650 Bars",
      testSamples: "12,450 Predictions",
      targetVariable: "1-Day Forward Direction (UP: > +0.3%, DOWN: < -0.3%, HOLD: [-0.3%, +0.3%])",
      featuresCount: 24,
      topFeatures: ["RSI 14", "MACD Histogram", "20-Day Realized Volatility", "Normalized Volume Spike", "High-Low Candle Spread", "Bollinger %B"]
    },
    overallMetrics: {
      accuracy: 76.4, // %
      macroPrecision: 78.1, // %
      macroRecall: 75.8, // %
      macroF1: 76.9, // %
      baselineRandom: 33.3,
      baselineMomentum: 52.1,
      totalPredictions: 12450,
      cumulativeStrategyReturn: 34.8, // %
      benchmarkBuyHoldReturn: 18.2 // %
    },
    classBreakdown: [
      {
        direction: "UP",
        precision: 81.2,
        recall: 79.4,
        f1Score: 80.3,
        predCount: 4890,
        actualCount: 4790,
        avgNextDayReturn: 1.42, // %
        winRate: 79.4
      },
      {
        direction: "DOWN",
        precision: 77.5,
        recall: 74.6,
        f1Score: 76.0,
        predCount: 4320,
        actualCount: 4380,
        avgNextDayReturn: -1.28, // %
        winRate: 74.6
      },
      {
        direction: "HOLD",
        precision: 72.8,
        recall: 73.1,
        f1Score: 72.9,
        predCount: 3240,
        actualCount: 3280,
        avgNextDayReturn: 0.04, // %
        winRate: 73.1
      }
    ],
    confusionMatrix: {
      labels: ["UP", "HOLD", "DOWN"],
      matrix: [
        // Rows: Actual [UP, HOLD, DOWN], Cols: Predicted [UP, HOLD, DOWN]
        [3883, 580, 427],  // Actual UP (Total 4890)
        [462, 2368, 410],  // Actual HOLD (Total 3240)
        [445, 652, 3223]   // Actual DOWN (Total 4320)
      ],
      percentages: [
        [79.4, 11.9, 8.7],
        [14.3, 73.1, 12.6],
        [10.3, 15.1, 74.6]
      ]
    },
    nextDayReturnBins: {
      ranges: ["< -3%", "-3% to -1.5%", "-1.5% to -0.3%", "-0.3% to +0.3%", "+0.3% to +1.5%", "+1.5% to +3%", "> +3%"],
      whenPredictedUp: [2, 5, 12, 18, 38, 20, 5], // % distribution
      whenPredictedDown: [6, 24, 39, 17, 9, 4, 1],
      whenPredictedHold: [3, 8, 22, 42, 18, 5, 2]
    },
    // Backtest cumulative strategy equity vs benchmark
    backtestEquityCurve: {
      days: Array.from({ length: 60 }, (_, i) => `Day ${i * 4 + 1}`),
      mlStrategy: [100.0, 101.4, 102.8, 104.1, 103.5, 105.9, 107.2, 109.4, 108.8, 111.3, 112.5, 114.1, 115.8, 115.2, 117.6, 119.2, 120.8, 122.4, 121.9, 124.5, 126.1, 127.4, 128.9, 129.5, 131.8, 133.4, 134.8],
      benchmark: [100.0, 100.8, 99.4, 101.2, 100.5, 102.3, 103.1, 102.4, 103.8, 104.5, 105.2, 103.9, 106.1, 107.4, 105.8, 108.2, 109.5, 111.0, 109.8, 112.4, 113.1, 114.6, 113.8, 115.4, 116.2, 117.5, 118.2]
    },
    // Recent prediction test samples (matches AAPL_FINAL_predictions)
    recentPredictions: [
      { date: "Oct 14, 2026", ticker: "AAPL", predicted: "UP", prob: 88.4, actual: "UP", nextReturn: "+1.88%", result: "Correct" },
      { date: "Oct 14, 2026", ticker: "NVDA", predicted: "UP", prob: 91.2, actual: "UP", nextReturn: "+3.28%", result: "Correct" },
      { date: "Oct 14, 2026", ticker: "TSLA", predicted: "DOWN", prob: 84.1, actual: "DOWN", nextReturn: "-2.45%", result: "Correct" },
      { date: "Oct 13, 2026", ticker: "MSFT", predicted: "UP", prob: 79.5, actual: "UP", nextReturn: "+1.34%", result: "Correct" },
      { date: "Oct 13, 2026", ticker: "GOOGL", predicted: "HOLD", prob: 76.0, actual: "HOLD", nextReturn: "+0.15%", result: "Correct" },
      { date: "Oct 12, 2026", ticker: "AAPL", predicted: "UP", prob: 64.2, actual: "DOWN", nextReturn: "-0.62%", result: "Incorrect" },
      { date: "Oct 12, 2026", ticker: "AMZN", predicted: "UP", prob: 82.7, actual: "UP", nextReturn: "+1.51%", result: "Correct" },
      { date: "Oct 11, 2026", ticker: "JPM", predicted: "HOLD", prob: 81.3, actual: "HOLD", nextReturn: "+0.22%", result: "Correct" }
    ]
  };

  // 6. POWER BI STAR SCHEMA METRICS & DAX DICTIONARY
  const powerBiSpecs = {
    tables: [
      { name: "cleaned_stock_prices", type: "Fact", rows: "348,200", cols: "Date, Ticker, Open, High, Low, Close, AdjClose, Volume, DailyReturn" },
      { name: "AAPL_FINAL_predictions", type: "Fact (ML)", rows: "12,450", cols: "Date, Ticker, ActualDirection, PredictedDirection, Prob_UP, Prob_DOWN, Prob_HOLD, NextDayReturn" },
      { name: "DimCompany", type: "Dimension", rows: "50", cols: "Ticker, CompanyName, Sector, Industry, MarketCapClass, Beta" },
      { name: "DimDate", type: "Dimension", rows: "1,826", cols: "Date, Year, Quarter, Month, MonthName, Weekday, IsWeekend" },
      { name: "DimSector", type: "Dimension", rows: "11", cols: "SectorID, SectorName, RiskCategory, BenchmarkWeight" }
    ],
    daxMeasures: [
      {
        name: "Percentage Return",
        code: `Percentage Return = \nVAR CurrentPrice = SELECTEDVALUE(cleaned_stock_prices[Close])\nVAR PrevPrice = CALCULATE(SELECTEDVALUE(cleaned_stock_prices[Close]), DATEADD(DimDate[Date], -1, DAY))\nRETURN\nDIVIDE(CurrentPrice - PrevPrice, PrevPrice, 0)`,
        desc: "Calculates the 1-day percentage movement of the selected stock or index."
      },
      {
        name: "Period Volatility (StdDev)",
        code: `Volatility_Ann = \nSTDEV.P(cleaned_stock_prices[DailyReturn]) * SQRT(252)`,
        desc: "Annualized standard deviation of daily percentage returns based on 252 trading sessions."
      },
      {
        name: "ML Model Accuracy",
        code: `ML_Accuracy = \nDIVIDE(\n    CALCULATE(COUNTROWS(AAPL_FINAL_predictions), AAPL_FINAL_predictions[PredictedDirection] = AAPL_FINAL_predictions[ActualDirection]),\n    COUNTROWS(AAPL_FINAL_predictions),\n    0\n)`,
        desc: "Calculates the global accuracy percentage across UP, DOWN, and HOLD classifications."
      },
      {
        name: "F1 Score (UP Signal)",
        code: `F1_UP = \nVAR Prec = [Precision_UP]\nVAR Rec = [Recall_UP]\nRETURN\nDIVIDE(2 * Prec * Rec, Prec + Rec, 0)`,
        desc: "Harmonic mean of precision and recall for Bullish (UP) market predictions."
      }
    ]
  };

  // -------------------------------------------------------------
  // 7. QUANTITATIVE ANALYSIS & VALUATION ENGINE
  // -------------------------------------------------------------

  /**
   * Calculates Multi-Stage Discounted Cash Flow (DCF) Fair Value
   */
  const calculateDynamicDcf = (company, growthRate, discountRate, terminalMultiple) => {
    if (!company) return null;

    const fcf0 = company.fcfRaw || (company.price * 0.04 * (company.sharesCount || 5));
    const shares = company.sharesCount || (company.price > 0 ? (parseFloat(company.marketCap.replace(/[^0-9.]/g, '')) * (company.marketCap.includes('T') ? 1000 : 1)) / company.price : 5);
    const g = parseFloat(growthRate) / 100;
    const r = Math.max(0.04, parseFloat(discountRate) / 100);
    const mult = parseFloat(terminalMultiple);

    let pvFcfSum = 0;
    let projectedFcf = fcf0;
    const yearlyProjections = [];

    for (let yr = 1; yr <= 5; yr++) {
      projectedFcf = projectedFcf * (1 + g);
      const discountFactor = Math.pow(1 + r, yr);
      const pv = projectedFcf / discountFactor;
      pvFcfSum += pv;
      yearlyProjections.push({
        year: yr,
        fcf: parseFloat(projectedFcf.toFixed(2)),
        pv: parseFloat(pv.toFixed(2))
      });
    }

    const terminalVal = (projectedFcf * mult) / Math.pow(1 + r, 5);
    const totalEnterpriseValue = pvFcfSum + terminalVal;
    const fairValuePerShare = parseFloat((totalEnterpriseValue / Math.max(shares, 0.1)).toFixed(2));
    const currentPrice = company.price;
    const marginOfSafetyPct = parseFloat((((fairValuePerShare - currentPrice) / currentPrice) * 100).toFixed(1));
    const isUndervalued = marginOfSafetyPct >= 0;

    return {
      fairValuePerShare,
      currentPrice,
      marginOfSafetyPct,
      isUndervalued,
      growthRate,
      discountRate,
      terminalMultiple: mult,
      pvFcfSum: pvFcfSum.toFixed(1),
      terminalVal: terminalVal.toFixed(1),
      totalEnterpriseValue: totalEnterpriseValue.toFixed(1),
      sharesCount: shares.toFixed(2),
      yearlyProjections
    };
  };

  /**
   * Generates synchronized daily series with EMA 20, EMA 50, Bollinger Bands, and RSI
   */
  const generateTechnicalAnalysisSeries = (company, daysCount = 60) => {
    const dates = [];
    const prices = [];
    const ema20 = [];
    const ema50 = [];
    const bollingerUpper = [];
    const bollingerLower = [];
    const rsi = [];
    const volumes = [];

    const basePrice = company.price;
    const vol = (company.volatility || 20) / 100 / Math.sqrt(252);
    const now = new Date();

    // Generate price curve backwards then reverse
    const rawPrices = [];
    let p = basePrice;
    for (let i = 0; i < daysCount; i++) {
      rawPrices.unshift(p);
      const randomShock = (Math.random() - 0.49) * 2.2 * vol;
      p = Math.max(5, p / (1 + randomShock));
    }

    // Generate dates
    for (let i = daysCount - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - Math.floor(i * 1.45));
      dates.push(d.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      prices.push(parseFloat(rawPrices[daysCount - 1 - i].toFixed(2)));
      volumes.push(Math.floor((company.volumeRaw || 30000000) * (0.75 + Math.random() * 0.55)));
    }

    // Compute EMA 20 and EMA 50
    const k20 = 2 / (20 + 1);
    const k50 = 2 / (50 + 1);
    let currEma20 = prices[0];
    let currEma50 = prices[0];

    for (let i = 0; i < prices.length; i++) {
      currEma20 = prices[i] * k20 + currEma20 * (1 - k20);
      currEma50 = prices[i] * k50 + currEma50 * (1 - k50);
      ema20.push(parseFloat(currEma20.toFixed(2)));
      ema50.push(parseFloat(currEma50.toFixed(2)));

      // Bollinger Bands (20-period standard deviation)
      const startIdx = Math.max(0, i - 19);
      const windowPrices = prices.slice(startIdx, i + 1);
      const mean = windowPrices.reduce((a, b) => a + b, 0) / windowPrices.length;
      const variance = windowPrices.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / windowPrices.length;
      const stdDev = Math.sqrt(variance);

      bollingerUpper.push(parseFloat((currEma20 + 2 * stdDev).toFixed(2)));
      bollingerLower.push(parseFloat((currEma20 - 2 * stdDev).toFixed(2)));

      // RSI 14-period
      if (i < 14) {
        rsi.push(parseFloat((50 + (prices[i] - prices[0]) * 1.5).toFixed(1)));
      } else {
        let gains = 0;
        let losses = 0;
        for (let j = i - 13; j <= i; j++) {
          const change = prices[j] - prices[j - 1];
          if (change > 0) gains += change;
          else losses += Math.abs(change);
        }
        const avgGain = gains / 14;
        const avgLoss = Math.max(0.001, losses / 14);
        const rs = avgGain / avgLoss;
        const calcRsi = Math.max(10, Math.min(95, 100 - (100 / (1 + rs))));
        rsi.push(parseFloat(calcRsi.toFixed(1)));
      }
    }

    return {
      dates,
      prices,
      volumes,
      ema20,
      ema50,
      bollingerUpper,
      bollingerLower,
      rsi,
      support1: company.support1,
      support2: company.support2,
      resistance1: company.resistance1,
      resistance2: company.resistance2
    };
  };

  /**
   * Runs Full Quantitative Stock Analysis & Synthesizes Reports
   */
  const runStockAnalysis = (tickerSymbol, customOptions = {}) => {
    let company = companies.find(c => c.ticker.toUpperCase() === tickerSymbol.toUpperCase());

    // Fallback synthesizer if user inputs custom ticker (e.g., AMD, META, NFLX)
    if (!company) {
      const sym = tickerSymbol.toUpperCase();
      const mockPrice = 175.50 + (sym.charCodeAt(0) % 50) * 3;
      company = {
        ticker: sym,
        name: `${sym} Technologies Inc.`,
        sector: "Information Technology",
        price: mockPrice,
        prevClose: mockPrice * 0.985,
        change: mockPrice * 0.015,
        changePct: 1.52,
        dayHigh: mockPrice * 1.02,
        dayLow: mockPrice * 0.98,
        year52High: mockPrice * 1.25,
        year52Low: mockPrice * 0.72,
        volume: "28.5M",
        volumeRaw: 28500000,
        avgVolume: "25.0M",
        marketCap: "$420.5B",
        pe: 31.4,
        forwardPe: 26.2,
        pegRatio: 1.4,
        revenueGrowth: 16.5,
        profitMargin: 21.0,
        debtToEquity: 0.45,
        freeCashFlow: "$14.2B",
        fcfRaw: 14.2,
        sharesCount: 2.4,
        beta: 1.25,
        volatility: 28.5,
        rsi: 58.2,
        macd: 1.15,
        sma50: mockPrice * 0.96,
        sma200: mockPrice * 0.88,
        support1: parseFloat((mockPrice * 0.95).toFixed(2)),
        support2: parseFloat((mockPrice * 0.90).toFixed(2)),
        resistance1: parseFloat((mockPrice * 1.06).toFixed(2)),
        resistance2: parseFloat((mockPrice * 1.12).toFixed(2)),
        quantScore: 84,
        verdict: "BUY",
        targetPriceBase: parseFloat((mockPrice * 1.18).toFixed(2)),
        targetPriceBull: parseFloat((mockPrice * 1.32).toFixed(2)),
        targetPriceBear: parseFloat((mockPrice * 0.85).toFixed(2)),
        defaultGrowth: 14.0,
        defaultDiscount: 9.0,
        defaultTerminalPe: 25,
        dcfBaseFairValue: parseFloat((mockPrice * 1.15).toFixed(2)),
        pillarScores: { valuation: 76, growth: 88, profitability: 85, momentum: 82, safety: 86 },
        bullCatalysts: [
          `Solid market demand driving double-digit revenue expansion in ${sym}'s primary market`,
          "Expanding operating margin efficiency and strong free cash flow reinvestment",
          "Healthy balance sheet with conservative net debt and consistent R&D capital allocation"
        ],
        bearRisks: [
          "Cyclical headwinds across semiconductor and enterprise hardware spending",
          "Competitive pricing pressure in international commercial markets"
        ],
        tradePlan: {
          buyZone: `$${(mockPrice * 0.96).toFixed(2)} – $${mockPrice.toFixed(2)}`,
          target: `$${(mockPrice * 1.18).toFixed(2)} (+18.0%)`,
          stopLoss: `$${(mockPrice * 0.91).toFixed(2)} (-9.0%)`,
          horizon: "Tactical Medium-Term"
        },
        yearlyReturns: { 2021: 22.4, 2022: -28.1, 2023: 54.2, 2024: 28.6, 2025: 12.0 }
      };
    }

    // Growth & discount parameters (default or customized)
    const growth = customOptions.growthRate !== undefined ? customOptions.growthRate : company.defaultGrowth;
    const discount = customOptions.discountRate !== undefined ? customOptions.discountRate : company.defaultDiscount;
    const terminalPe = customOptions.terminalPe !== undefined ? customOptions.terminalPe : company.defaultTerminalPe;
    const days = customOptions.days || 60;

    // Run DCF & Technical indicators
    const dcf = calculateDynamicDcf(company, growth, discount, terminalPe);
    const technicals = (company.technicals && company.technicals.dates && company.technicals.dates.length > 0)
      ? company.technicals
      : generateTechnicalAnalysisSeries(company, days);

    // Calculate dynamic Sharpe, Sortino, VaR directly from dataset metrics
    const sharpe = company.sharpe !== undefined 
      ? company.sharpe 
      : parseFloat(((company.yearlyReturns[2024] - 4.5) / Math.max(1, company.volatility)).toFixed(2));
    const sortino = company.sortino !== undefined
      ? company.sortino
      : parseFloat((sharpe * 1.35).toFixed(2));
    const var95 = company.var95 !== undefined
      ? company.var95
      : parseFloat((-(company.volatility * 0.105)).toFixed(2));
    const maxDrawdown = company.maxDrawdown !== undefined
      ? company.maxDrawdown
      : parseFloat((-(company.volatility * 0.62)).toFixed(1));

    // Dynamic price targets based on DCF & multiples
    const targetBase = company.targetBase !== undefined
      ? company.targetBase
      : parseFloat(Math.max(company.targetPriceBase || company.price * 1.1, dcf.fairValuePerShare).toFixed(2));
    const targetBull = company.targetBull !== undefined
      ? company.targetBull
      : parseFloat((targetBase * 1.12).toFixed(2));
    const targetBear = company.targetBear !== undefined
      ? company.targetBear
      : parseFloat((company.price * (1 - (company.volatility / 100) * 0.38)).toFixed(2));
    const baseReturnPct = company.baseReturnPct !== undefined
      ? company.baseReturnPct
      : parseFloat((((targetBase - company.price) / company.price) * 100).toFixed(1));

    // Score adjustments
    let adjustedScore = company.quantScore || 78;
    if (dcf.isUndervalued && dcf.marginOfSafetyPct > 10) adjustedScore = Math.min(99, adjustedScore + 3);
    else if (!dcf.isUndervalued && dcf.marginOfSafetyPct < -15) adjustedScore = Math.max(50, adjustedScore - 6);

    let verdict = company.verdict || "HOLD";
    let verdictClass = company.verdictClass || "neutral";
    if (adjustedScore >= 88) {
      verdict = "STRONG BUY";
      verdictClass = "bull";
    } else if (adjustedScore >= 80) {
      verdict = "BUY / ACCUMULATE";
      verdictClass = "bull";
    } else if (adjustedScore >= 68) {
      verdict = "HOLD / NEUTRAL";
      verdictClass = "neutral";
    } else {
      verdict = "UNDERPERFORM / SELL";
      verdictClass = "bear";
    }

    return {
      company,
      dcf,
      technicals,
      quantScore: adjustedScore,
      verdict,
      verdictClass,
      targetBase,
      targetBull,
      targetBear,
      baseReturnPct,
      sharpe,
      sortino,
      var95,
      maxDrawdown,
      scenarios: [
        { name: "Bull Case (+35% Prob)", target: targetBull, returnPct: parseFloat((((targetBull - company.price) / company.price) * 100).toFixed(1)), desc: "Accelerating enterprise adoption, multiple expansion, and above-consensus margin leverage." },
        { name: "Base Case (50% Prob)", target: targetBase, returnPct: baseReturnPct, desc: "Orderly execution of product roadmaps with steady revenue growth matching model DCF assumptions." },
        { name: "Bear Case (15% Prob)", target: targetBear, returnPct: parseFloat((((targetBear - company.price) / company.price) * 100).toFixed(1)), desc: "Macro interest rate drag, regulatory pushback, or valuation multiple contraction toward sector floor." }
      ]
    };
  };

  return {
    companies,
    tickerItems,
    marketHistory,
    industryMetrics,
    mlEvaluation,
    powerBiSpecs,
    datasetMetadata: (typeof CleanedStockDataset !== 'undefined' ? CleanedStockDataset.metadata : null),
    generateDailyTimeSeries,
    calculateDynamicDcf,
    generateTechnicalAnalysisSeries,
    runStockAnalysis
  };
})();

