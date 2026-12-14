/**
 * CHART MANAGER & VISUALIZATION ENGINE
 * Custom Dark Theme configurations for Chart.js
 */

const ChartManager = (() => {
  // Chart instances registry
  const instances = {};

  // Global default styles
  const setupChartDefaults = () => {
    if (typeof Chart === 'undefined') return;

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 11;
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
    Chart.defaults.plugins.tooltip.titleColor = '#ffffff';
    Chart.defaults.plugins.tooltip.bodyColor = '#cbd5e1';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(255, 255, 255, 0.12)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.boxPadding = 6;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.boxWidth = 8;
    Chart.defaults.plugins.legend.labels.padding = 16;
  };

  // Helper to destroy previous instance
  const destroyIfExists = (id) => {
    if (instances[id]) {
      instances[id].destroy();
      delete instances[id];
    }
  };

  // -------------------------------------------------------------
  // DASHBOARD 1: MARKET OVERVIEW CHARTS
  // -------------------------------------------------------------

  // 1.1 Closing Price Trend with Volume
  const initMarketPerformanceChart = (canvasId, timeRange = 'ALL') => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const history = StockDataStore.marketHistory;
    let sliceLength = history.dates.length;
    if (timeRange === '1M') sliceLength = 22;
    else if (timeRange === '3M') sliceLength = 65;
    else if (timeRange === '1Y') sliceLength = 252;

    const dates = history.dates.slice(-sliceLength);
    const prices = history.prices.slice(-sliceLength);
    const volumes = history.volumes.slice(-sliceLength);

    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

    instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [
          {
            label: 'Index Closing Price ($)',
            data: prices,
            borderColor: '#06b6d4',
            borderWidth: 2.2,
            backgroundColor: gradient,
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: '#06b6d4',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
            yAxisID: 'y'
          },
          {
            type: 'bar',
            label: 'Trading Volume',
            data: volumes,
            backgroundColor: 'rgba(99, 102, 241, 0.18)',
            hoverBackgroundColor: 'rgba(99, 102, 241, 0.4)',
            borderRadius: 3,
            yAxisID: 'yVolume'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'end'
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.04)',
              drawBorder: false
            },
            ticks: {
              maxTicksLimit: 9,
              color: '#64748b'
            }
          },
          y: {
            type: 'linear',
            position: 'left',
            grid: {
              color: 'rgba(255, 255, 255, 0.05)',
              drawBorder: false
            },
            ticks: {
              callback: (val) => '$' + val,
              color: '#94a3b8'
            }
          },
          yVolume: {
            type: 'linear',
            position: 'right',
            grid: {
              display: false
            },
            ticks: {
              callback: (val) => (val / 1000000).toFixed(0) + 'M',
              color: '#64748b'
            },
            suggestedMax: Math.max(...volumes) * 4
          }
        }
      }
    });
  };

  // 1.2 Percentage Returns Distribution
  const initReturnDistributionChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const bins = ['<-3%', '-3% to -2%', '-2% to -1%', '-1% to 0%', '0% to +1%', '+1% to +2%', '+2% to +3%', '>+3%'];
    const frequencies = [8, 18, 42, 85, 94, 48, 22, 9];

    instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: bins,
        datasets: [{
          label: 'Frequency (Days)',
          data: frequencies,
          backgroundColor: bins.map(b => b.includes('-') ? 'rgba(244, 63, 94, 0.65)' : 'rgba(16, 185, 129, 0.65)'),
          borderColor: bins.map(b => b.includes('-') ? '#f43f5e' : '#10b981'),
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#64748b', font: { size: 10 } }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#64748b' }
          }
        }
      }
    });
  };

  // -------------------------------------------------------------
  // DASHBOARD 2: COMPANY COMPARISON CHARTS
  // -------------------------------------------------------------

  // 2.1 Normalized Relative Growth Comparison Line
  const initCompanyComparisonChart = (canvasId, selectedTickers = ['AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN']) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const dates = StockDataStore.marketHistory.dates.slice(-180);
    const colorMap = {
      AAPL: '#38bdf8',
      MSFT: '#818cf8',
      NVDA: '#10b981',
      TSLA: '#f43f5e',
      AMZN: '#fbbf24',
      GOOGL: '#ec4899',
      JPM: '#a855f7',
      UNH: '#14b8a6'
    };

    const datasets = selectedTickers.map(ticker => {
      const comp = StockDataStore.companies.find(c => c.ticker === ticker);
      const beta = comp ? comp.beta : 1.0;
      
      let baseVal = 100;
      const data = [baseVal];
      for (let i = 1; i < dates.length; i++) {
        const delta = (Math.sin(i / 10) * 0.4 + (Math.random() - 0.47) * 1.8) * beta;
        baseVal += delta;
        data.push(parseFloat(baseVal.toFixed(2)));
      }

      return {
        label: ticker,
        data: data,
        borderColor: colorMap[ticker] || '#6366f1',
        borderWidth: 2,
        tension: 0.25,
        pointRadius: 0,
        pointHoverRadius: 5
      };
    });

    instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: { labels: dates, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw} (base 100)`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            ticks: { maxTicksLimit: 8, color: '#64748b' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              callback: (val) => val + '%',
              color: '#94a3b8'
            }
          }
        }
      }
    });
  };

  // 2.2 Yearly Return Comparison Grouped Bar Chart
  const initYearlyReturnsChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const companies = StockDataStore.companies.slice(0, 6);
    const years = ['2021', '2022', '2023', '2024', '2025'];
    const colors = ['#38bdf8', '#818cf8', '#10b981', '#fbbf24', '#f43f5e', '#a855f7'];

    const datasets = companies.map((c, idx) => ({
      label: c.ticker,
      data: years.map(yr => c.yearlyReturns[yr] || 0),
      backgroundColor: colors[idx % colors.length] + 'cc',
      borderColor: colors[idx % colors.length],
      borderWidth: 1,
      borderRadius: 4
    }));

    instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: { labels: years, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'end' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw > 0 ? '+' : ''}${ctx.raw}%`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { callback: (val) => val + '%', color: '#64748b' }
          }
        }
      }
    });
  };

  // 2.3 Risk vs Return Bubble / Scatter
  const initRiskReturnScatterChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const data = StockDataStore.companies.map(c => ({
      x: c.volatility,
      y: c.yearlyReturns[2024],
      ticker: c.ticker,
      marketCap: c.marketCap
    }));

    instances[canvasId] = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [{
          label: 'Equities (Volatility vs 2024 Return)',
          data: data,
          backgroundColor: '#6366f1',
          borderColor: '#818cf8',
          borderWidth: 2,
          pointRadius: 8,
          pointHoverRadius: 11
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const item = ctx.raw;
                return `${item.ticker} | Volatility: ${item.x}% | Return: ${item.y}% | Cap: ${item.marketCap}`;
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Annualized Volatility (Risk %)', color: '#94a3b8' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { callback: (v) => v + '%', color: '#64748b' }
          },
          y: {
            title: { display: true, text: 'Yearly Return (Reward %)', color: '#94a3b8' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { callback: (v) => v + '%', color: '#64748b' }
          }
        }
      }
    });
  };

  // -------------------------------------------------------------
  // DASHBOARD 3: INDUSTRY VOLATILITY & RISK CHARTS
  // -------------------------------------------------------------

  // 3.1 Industry Volume Share Donut
  const initIndustryVolumeChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const metrics = StockDataStore.industryMetrics;
    const labels = metrics.map(m => m.sector);
    const shares = metrics.map(m => m.volumeShare);

    instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: shares,
          backgroundColor: [
            'rgba(99, 102, 241, 0.85)',
            'rgba(6, 182, 212, 0.85)',
            'rgba(16, 185, 129, 0.85)',
            'rgba(245, 158, 11, 0.85)',
            'rgba(236, 72, 153, 0.85)',
            'rgba(168, 85, 247, 0.85)'
          ],
          borderColor: '#0f172a',
          borderWidth: 3,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 10, padding: 12 } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.label}: ${ctx.raw}% ($${metrics[ctx.dataIndex].totalVolume})`
            }
          }
        },
        cutout: '68%'
      }
    });
  };

  // 3.2 Industry Volatility vs Daily High-Low Price Difference
  const initIndustryVolatilityBarChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const metrics = StockDataStore.industryMetrics;
    const sectors = metrics.map(m => m.sector);
    const vol = metrics.map(m => m.volatility);
    const highLowSpread = metrics.map(m => m.highLowSpreadPct);

    instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: sectors,
        datasets: [
          {
            label: 'Annualized Volatility (%)',
            data: vol,
            backgroundColor: 'rgba(244, 63, 94, 0.75)',
            borderColor: '#f43f5e',
            borderWidth: 1,
            borderRadius: 4
          },
          {
            label: 'Daily High-Low Price Spread (%)',
            data: highLowSpread,
            backgroundColor: 'rgba(245, 158, 11, 0.75)',
            borderColor: '#f59e0b',
            borderWidth: 1,
            borderRadius: 4
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'end' }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { callback: (v) => v + '%', color: '#64748b' }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#cbd5e1' }
          }
        }
      }
    });
  };

  // -------------------------------------------------------------
  // DASHBOARD 4: MACHINE LEARNING EVALUATION CHARTS
  // -------------------------------------------------------------

  // 4.1 Next-Day Return Distribution by Prediction (UP vs DOWN vs HOLD)
  const initMlNextDayReturnsChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const { ranges, whenPredictedUp, whenPredictedDown, whenPredictedHold } = StockDataStore.mlEvaluation.nextDayReturnBins;

    instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ranges,
        datasets: [
          {
            label: 'Predicted UP',
            data: whenPredictedUp,
            backgroundColor: 'rgba(16, 185, 129, 0.75)',
            borderColor: '#10b981',
            borderWidth: 1,
            borderRadius: 3
          },
          {
            label: 'Predicted DOWN',
            data: 'rgba(244, 63, 94, 0.75)',
            data: whenPredictedDown,
            backgroundColor: 'rgba(244, 63, 94, 0.75)',
            borderColor: '#f43f5e',
            borderWidth: 1,
            borderRadius: 3
          },
          {
            label: 'Predicted HOLD',
            data: whenPredictedHold,
            backgroundColor: 'rgba(245, 158, 11, 0.75)',
            borderColor: '#f59e0b',
            borderWidth: 1,
            borderRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'end' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}% of cases`
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Actual Next-Day Realized Return Range', color: '#94a3b8' },
            grid: { display: false },
            ticks: { color: '#94a3b8' }
          },
          y: {
            title: { display: true, text: 'Probability %', color: '#94a3b8' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { callback: (v) => v + '%', color: '#64748b' }
          }
        }
      }
    });
  };

  // 4.2 ML Strategy Equity Curve vs Benchmark Buy & Hold
  const initBacktestChart = (canvasId) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const { days, mlStrategy, benchmark } = StockDataStore.mlEvaluation.backtestEquityCurve;

    const grad = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

    instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: days.slice(0, mlStrategy.length),
        datasets: [
          {
            label: 'ML Model Directional Strategy (+34.8%)',
            data: mlStrategy,
            borderColor: '#10b981',
            borderWidth: 2.5,
            backgroundColor: grad,
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 6
          },
          {
            label: 'Benchmark S&P 500 Buy & Hold (+18.2%)',
            data: benchmark,
            borderColor: '#64748b',
            borderWidth: 1.8,
            borderDash: [5, 5],
            fill: false,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: $${ctx.raw} (Base $100)`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            ticks: { maxTicksLimit: 7, color: '#64748b' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              callback: (val) => '$' + val,
              color: '#94a3b8'
            }
          }
        }
      }
    });
  };

  // -------------------------------------------------------------
  // DASHBOARD 5: DEEP STOCK ANALYZER CHARTS
  // -------------------------------------------------------------

  /**
   * 5.1 Comprehensive Technical Indicator Price Overlay
   */
  const initAnalysisTechnicalChart = (canvasId, technicals, options = {}) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const { dates, prices, ema20, ema50, bollingerUpper, bollingerLower, support1, resistance1 } = technicals;
    const showEma20 = options.showEma20 !== false;
    const showEma50 = options.showEma50 !== false;
    const showBollinger = options.showBollinger !== false;
    const showPivots = options.showPivots !== false;

    const datasets = [];

    // Main Closing Price with neon glow
    const grad = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.28)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

    datasets.push({
      label: 'Close Price ($)',
      data: prices,
      borderColor: '#06b6d4',
      borderWidth: 2.4,
      backgroundColor: grad,
      fill: true,
      tension: 0.25,
      pointRadius: 0,
      pointHoverRadius: 5,
      order: 1
    });

    if (showEma20) {
      datasets.push({
        label: 'EMA 20 (Fast)',
        data: ema20,
        borderColor: '#f59e0b',
        borderWidth: 1.8,
        tension: 0.25,
        pointRadius: 0,
        fill: false,
        order: 2
      });
    }

    if (showEma50) {
      datasets.push({
        label: 'EMA 50 (Trend)',
        data: ema50,
        borderColor: '#a855f7',
        borderWidth: 1.8,
        tension: 0.25,
        pointRadius: 0,
        fill: false,
        order: 3
      });
    }

    if (showBollinger) {
      datasets.push({
        label: 'Upper Band (+2σ)',
        data: bollingerUpper,
        borderColor: 'rgba(56, 189, 248, 0.45)',
        borderWidth: 1.2,
        borderDash: [4, 4],
        pointRadius: 0,
        fill: false,
        order: 4
      });
      datasets.push({
        label: 'Lower Band (-2σ)',
        data: bollingerLower,
        borderColor: 'rgba(56, 189, 248, 0.45)',
        borderWidth: 1.2,
        borderDash: [4, 4],
        pointRadius: 0,
        fill: false,
        order: 5
      });
    }

    if (showPivots && resistance1) {
      datasets.push({
        label: `Resistance ($${resistance1})`,
        data: Array(dates.length).fill(resistance1),
        borderColor: 'rgba(244, 63, 94, 0.8)',
        borderWidth: 1.5,
        borderDash: [6, 4],
        pointRadius: 0,
        fill: false,
        order: 6
      });
    }

    if (showPivots && support1) {
      datasets.push({
        label: `Support ($${support1})`,
        data: Array(dates.length).fill(support1),
        borderColor: 'rgba(16, 185, 129, 0.8)',
        borderWidth: 1.5,
        borderDash: [6, 4],
        pointRadius: 0,
        fill: false,
        order: 7
      });
    }

    instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: { labels: dates, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              boxWidth: 10,
              padding: 10,
              font: { size: 10 }
            }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: $${ctx.raw}`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            ticks: { maxTicksLimit: 9, color: '#64748b' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              callback: (val) => '$' + val,
              color: '#94a3b8'
            }
          }
        }
      }
    });
  };

  /**
   * 5.2 Relative Strength Index (RSI 14) Oscillator Sub-Chart
   */
  const initAnalysisRsiChart = (canvasId, dates, rsiValues) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [
          {
            label: 'RSI (14)',
            data: rsiValues,
            borderColor: '#818cf8',
            borderWidth: 2,
            tension: 0.25,
            pointRadius: 0,
            fill: false
          },
          {
            label: 'Overbought (70)',
            data: Array(dates.length).fill(70),
            borderColor: 'rgba(244, 63, 94, 0.65)',
            borderWidth: 1,
            borderDash: [4, 4],
            pointRadius: 0,
            fill: false
          },
          {
            label: 'Oversold (30)',
            data: Array(dates.length).fill(30),
            borderColor: 'rgba(16, 185, 129, 0.65)',
            borderWidth: 1,
            borderDash: [4, 4],
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: { boxWidth: 8, padding: 8, font: { size: 9 } }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}`
            }
          }
        },
        scales: {
          x: { display: false },
          y: {
            min: 15,
            max: 85,
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            ticks: {
              stepSize: 20,
              color: '#64748b',
              font: { size: 9 }
            }
          }
        }
      }
    });
  };

  /**
   * 5.3 5-Pillar Spider / Radar Chart (Valuation, Growth, Health, Momentum, Safety)
   */
  const initAnalysisRadarChart = (canvasId, pillarScores = {}) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const labels = ['Valuation', 'Growth', 'Profitability', 'Momentum', 'Financial Safety'];
    const values = [
      pillarScores.valuation || 75,
      pillarScores.growth || 85,
      pillarScores.profitability || 90,
      pillarScores.momentum || 80,
      pillarScores.safety || 88
    ];

    instances[canvasId] = new Chart(ctx, {
      type: 'radar',
      data: {
        labels,
        datasets: [
          {
            label: 'Stock Factor Score',
            data: values,
            backgroundColor: 'rgba(99, 102, 241, 0.28)',
            borderColor: '#6366f1',
            borderWidth: 2,
            pointBackgroundColor: '#818cf8',
            pointBorderColor: '#ffffff',
            pointHoverRadius: 6
          },
          {
            label: 'Sector Benchmark Median',
            data: [65, 70, 70, 65, 75],
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderColor: '#64748b',
            borderWidth: 1.5,
            borderDash: [3, 3],
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 8, padding: 12, font: { size: 10 } }
          }
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
            pointLabels: {
              color: '#cbd5e1',
              font: { size: 11, weight: '600' }
            },
            ticks: {
              display: false,
              stepSize: 25
            }
          }
        }
      }
    });
  };

  /**
   * 5.4 Monte Carlo & Scenario Valuation Price Bar Chart
   */
  const initAnalysisScenarioChart = (canvasId, currentPrice, scenarios) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    destroyIfExists(canvasId);

    const labels = ['Current Market', 'Bear Case (15%)', 'Base Case (50%)', 'Bull Case (35%)'];
    const data = [
      currentPrice,
      scenarios[2].target,
      scenarios[1].target,
      scenarios[0].target
    ];

    const colors = [
      '#64748b',
      'rgba(244, 63, 94, 0.75)',
      'rgba(56, 189, 248, 0.8)',
      'rgba(16, 185, 129, 0.85)'
    ];

    const borderColors = [
      '#94a3b8',
      '#f43f5e',
      '#38bdf8',
      '#10b981'
    ];

    instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Price Target ($)',
          data,
          backgroundColor: colors,
          borderColor: borderColors,
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const diff = (((ctx.raw - currentPrice) / currentPrice) * 100).toFixed(1);
                return `$${ctx.raw} (${diff >= 0 ? '+' : ''}${diff}% vs Current)`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#cbd5e1', font: { size: 10 } }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              callback: (v) => '$' + v,
              color: '#94a3b8'
            }
          }
        }
      }
    });
  };

  return {
    setupChartDefaults,
    initMarketPerformanceChart,
    initReturnDistributionChart,
    initCompanyComparisonChart,
    initYearlyReturnsChart,
    initRiskReturnScatterChart,
    initIndustryVolumeChart,
    initIndustryVolatilityBarChart,
    initMlNextDayReturnsChart,
    initBacktestChart,
    initAnalysisTechnicalChart,
    initAnalysisRsiChart,
    initAnalysisRadarChart,
    initAnalysisScenarioChart
  };
})();

