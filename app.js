/**
 * MAIN CONTROLLER & APPLICATION LOGIC
 * Manages UI interactions, tabs, filter slicers, live ticker, and ML Simulator
 */

document.addEventListener('DOMContentLoaded', () => {
  // Setup Chart default styling
  ChartManager.setupChartDefaults();

  // Initialize Lucide icons if available
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // State Management
  const state = {
    currentTab: 'tab-market',
    selectedMarketRange: '1Y',
    selectedMarketTicker: 'ALL',
    selectedCompareTickers: ['AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN'],
    mlSimInputs: {
      rsi: 68,
      macd: 1.45,
      volatility: 22,
      volumeRatio: 1.8
    },
    analyzerTicker: 'AAPL',
    analyzerFocus: 'comprehensive',
    analyzerHorizon: 'medium',
    analyzerRisk: 'balanced',
    analyzerTechnicalToggles: {
      showEma20: true,
      showEma50: true,
      showBollinger: true,
      showPivots: true
    },
    currentAnalysisResult: null
  };

  const showToast = (message) => {
    const toast = document.getElementById('appToast');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  const switchToAnalyzerWithTicker = (ticker) => {
    state.analyzerTicker = ticker.toUpperCase();
    const tabButtons = document.querySelectorAll('.nav-tab');
    const tabViews = document.querySelectorAll('.tab-view');

    tabButtons.forEach(b => b.classList.remove('active'));
    tabViews.forEach(v => v.classList.remove('active'));

    const analyzerBtn = document.getElementById('tab-btn-analyzer');
    const analyzerView = document.getElementById('tab-analyzer');

    if (analyzerBtn) analyzerBtn.classList.add('active');
    if (analyzerView) analyzerView.classList.add('active');

    state.currentTab = 'tab-analyzer';

    // Update select & preset chips
    const select = document.getElementById('analyzerStockSelect');
    if (select) select.value = state.analyzerTicker;

    const chips = document.querySelectorAll('#analyzerPresetChips .btn-chip');
    chips.forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-ticker') === state.analyzerTicker);
    });

    executeAnalysis(state.analyzerTicker);
  };

  // -------------------------------------------------------------
  // 1. TICKER TAPE RENDERING & REAL-TIME SIMULATION
  // -------------------------------------------------------------
  const initTickerTape = () => {
    const track = document.getElementById('ticker-track');
    if (!track) return;

    const renderItems = () => {
      // Repeat twice for seamless infinite scroll
      const items = [...StockDataStore.tickerItems, ...StockDataStore.tickerItems];
      track.innerHTML = items.map(item => `
        <div class="ticker-item">
          <span class="ticker-symbol">${item.symbol}</span>
          <span class="ticker-price">${item.price}</span>
          <span class="ticker-change ${item.bull ? 'bull' : 'bear'}">${item.change}</span>
        </div>
      `).join('');
    };

    renderItems();

    // Occasional simulated tick change
    setInterval(() => {
      const idx = Math.floor(Math.random() * StockDataStore.tickerItems.length);
      const item = StockDataStore.tickerItems[idx];
      if (item.symbol.includes("YIELD") || item.symbol.includes("VIX")) return;
      
      const delta = (Math.random() - 0.49) * 0.4;
      const curNum = parseFloat(item.price.replace(/[$,]/g, '')) || 100;
      const newNum = (curNum + delta).toFixed(2);
      item.price = item.price.startsWith('$') ? `$${newNum}` : newNum;
      item.bull = delta >= 0;
      item.change = `${delta >= 0 ? '+' : ''}${(delta / curNum * 100).toFixed(2)}%`;
      renderItems();
    }, 4000);
  };

  // -------------------------------------------------------------
  // 2. TAB SWITCHING SYSTEM
  // -------------------------------------------------------------
  const initTabs = () => {
    const tabButtons = document.querySelectorAll('.nav-tab');
    const tabViews = document.querySelectorAll('.tab-view');

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        
        tabButtons.forEach(b => b.classList.remove('active'));
        tabViews.forEach(v => v.classList.remove('active'));

        btn.classList.add('active');
        const targetView = document.getElementById(targetId);
        if (targetView) {
          targetView.classList.add('active');
          state.currentTab = targetId;
          onTabActivated(targetId);
        }
      });
    });
  };

  const onTabActivated = (tabId) => {
    // Refresh or trigger render for charts on newly visible tab
    setTimeout(() => {
      if (tabId === 'tab-market') {
        ChartManager.initMarketPerformanceChart('chartMarketTrend', state.selectedMarketRange);
        ChartManager.initReturnDistributionChart('chartReturnDist');
      } else if (tabId === 'tab-compare') {
        ChartManager.initCompanyComparisonChart('chartCompanyCompare', state.selectedCompareTickers);
        ChartManager.initYearlyReturnsChart('chartYearlyReturns');
        ChartManager.initRiskReturnScatterChart('chartRiskScatter');
      } else if (tabId === 'tab-industry') {
        ChartManager.initIndustryVolumeChart('chartIndustryVolume');
        ChartManager.initIndustryVolatilityBarChart('chartIndustryVolatility');
      } else if (tabId === 'tab-ml') {
        renderConfusionMatrixUI();
        ChartManager.initMlNextDayReturnsChart('chartMlNextReturns');
        ChartManager.initBacktestChart('chartMlBacktest');
        runMlSimulation();
      } else if (tabId === 'tab-analyzer') {
        if (!state.currentAnalysisResult || state.currentAnalysisResult.company.ticker !== state.analyzerTicker) {
          executeAnalysis(state.analyzerTicker);
        } else {
          renderAnalysisResults(state.currentAnalysisResult);
        }
      }
      if (window.lucide) window.lucide.createIcons();
    }, 50);
  };

  // -------------------------------------------------------------
  // 3. DASHBOARD 1: MARKET OVERVIEW LOGIC
  // -------------------------------------------------------------
  const initMarketDashboard = () => {
    // Slicer buttons for time range
    const rangeButtons = document.querySelectorAll('#range-slicers .btn-pill');
    rangeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        rangeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.selectedMarketRange = btn.getAttribute('data-range');
        ChartManager.initMarketPerformanceChart('chartMarketTrend', state.selectedMarketRange);
      });
    });

    // Stock selector slicer
    const marketSelect = document.getElementById('marketStockSelect');
    if (marketSelect) {
      StockDataStore.companies.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.ticker;
        opt.textContent = `${c.ticker} - ${c.name}`;
        marketSelect.appendChild(opt);
      });

      marketSelect.addEventListener('change', (e) => {
        state.selectedMarketTicker = e.target.value;
        updateMarketKpis(e.target.value);
      });
    }

    const btnMarketAnalyze = document.getElementById('btnMarketAnalyzeStock');
    if (btnMarketAnalyze) {
      btnMarketAnalyze.addEventListener('click', () => {
        const target = state.selectedMarketTicker === 'ALL' ? 'AAPL' : state.selectedMarketTicker;
        switchToAnalyzerWithTicker(target);
      });
    }

    ChartManager.initMarketPerformanceChart('chartMarketTrend', '1Y');
    ChartManager.initReturnDistributionChart('chartReturnDist');
  };

  const updateMarketKpis = (ticker) => {
    const kpiPrice = document.getElementById('kpiPrice');
    const kpiChange = document.getElementById('kpiChange');
    const kpiVolume = document.getElementById('kpiVolume');
    const kpiHighLow = document.getElementById('kpiHighLow');
    const kpiReturn = document.getElementById('kpiReturn');

    if (ticker === 'ALL') {
      if (kpiPrice) kpiPrice.textContent = '$188.45';
      if (kpiChange) {
        kpiChange.innerHTML = `<i data-lucide="trending-up"></i> +1.88% Today`;
        kpiChange.className = 'trend-badge bull';
      }
      if (kpiVolume) kpiVolume.textContent = '145.2M';
      if (kpiHighLow) kpiHighLow.textContent = '$192.30 / $184.10';
      if (kpiReturn) kpiReturn.textContent = '+21.4%';
    } else {
      const comp = StockDataStore.companies.find(c => c.ticker === ticker);
      if (!comp) return;

      if (kpiPrice) kpiPrice.textContent = `$${comp.price.toFixed(2)}`;
      if (kpiChange) {
        const isBull = comp.change >= 0;
        kpiChange.innerHTML = `<i data-lucide="${isBull ? 'trending-up' : 'trending-down'}"></i> ${isBull ? '+' : ''}${comp.changePct}%`;
        kpiChange.className = `trend-badge ${isBull ? 'bull' : 'bear'}`;
      }
      if (kpiVolume) kpiVolume.textContent = comp.volume;
      if (kpiHighLow) kpiHighLow.textContent = `$${comp.dayHigh.toFixed(2)} / $${comp.dayLow.toFixed(2)}`;
      if (kpiReturn) kpiReturn.textContent = `${comp.yearlyReturns[2024] > 0 ? '+' : ''}${comp.yearlyReturns[2024]}%`;
    }
    if (window.lucide) window.lucide.createIcons();
  };

  // -------------------------------------------------------------
  // 4. DASHBOARD 2: COMPANY COMPARISON LOGIC
  // -------------------------------------------------------------
  const initCompanyComparisonDashboard = () => {
    const listContainer = document.getElementById('companyPillsContainer');
    if (listContainer) {
      listContainer.innerHTML = StockDataStore.companies.map(c => {
        const isChecked = state.selectedCompareTickers.includes(c.ticker);
        return `
          <button class="btn-pill ${isChecked ? 'active' : ''}" data-ticker="${c.ticker}">
            ${c.ticker}
          </button>
        `;
      }).join('');

      listContainer.querySelectorAll('.btn-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const t = btn.getAttribute('data-ticker');
          if (state.selectedCompareTickers.includes(t)) {
            if (state.selectedCompareTickers.length > 1) {
              state.selectedCompareTickers = state.selectedCompareTickers.filter(x => x !== t);
              btn.classList.remove('active');
            }
          } else {
            state.selectedCompareTickers.push(t);
            btn.classList.add('active');
          }
          ChartManager.initCompanyComparisonChart('chartCompanyCompare', state.selectedCompareTickers);
        });
      });
    }

    // Populate Comparison Table
    const tableBody = document.getElementById('compareTableBody');
    if (tableBody) {
      tableBody.innerHTML = StockDataStore.companies.map(c => `
        <tr>
          <td>
            <div class="company-cell">
              <div class="company-avatar">${c.ticker.slice(0, 2)}</div>
              <div>
                <strong>${c.name}</strong>
                <div class="kpi-subtext">${c.ticker} • ${c.sector}</div>
              </div>
            </div>
          </td>
          <td class="mono"><strong>$${c.price.toFixed(2)}</strong></td>
          <td>
            <span class="trend-badge ${c.change >= 0 ? 'bull' : 'bear'}">
              ${c.change >= 0 ? '+' : ''}${c.changePct}%
            </span>
          </td>
          <td class="mono">${c.marketCap}</td>
          <td class="mono">${c.pe}x</td>
          <td class="mono">${c.beta}</td>
          <td>
            <span class="trend-badge ${c.volatility > 30 ? 'bear' : 'bull'}">
              ${c.volatility}%
            </span>
          </td>
          <td>
            <strong class="${c.yearlyReturns[2024] >= 0 ? 'bull' : 'bear'}">
              ${c.yearlyReturns[2024] > 0 ? '+' : ''}${c.yearlyReturns[2024]}%
            </strong>
          </td>
          <td>
            <strong class="${c.yearlyReturns[2025] >= 0 ? 'bull' : 'bear'}">
              ${c.yearlyReturns[2025] > 0 ? '+' : ''}${c.yearlyReturns[2025]}%
            </strong>
          </td>
          <td>
            <button class="btn-table-analyze" data-analyze-ticker="${c.ticker}">
              <i data-lucide="sparkles" style="width: 12px; height: 12px;"></i>
              <span>Analyze</span>
            </button>
          </td>
        </tr>
      `).join('');

      tableBody.querySelectorAll('.btn-table-analyze').forEach(btn => {
        btn.addEventListener('click', () => {
          const t = btn.getAttribute('data-analyze-ticker');
          switchToAnalyzerWithTicker(t);
        });
      });
    }

    ChartManager.initCompanyComparisonChart('chartCompanyCompare', state.selectedCompareTickers);
    ChartManager.initYearlyReturnsChart('chartYearlyReturns');
    ChartManager.initRiskReturnScatterChart('chartRiskScatter');
  };

  // -------------------------------------------------------------
  // 5. DASHBOARD 3: INDUSTRY VOLATILITY & RISK LOGIC
  // -------------------------------------------------------------
  const initIndustryDashboard = () => {
    // Populate Industry Table
    const industryTable = document.getElementById('industryTableBody');
    if (industryTable) {
      industryTable.innerHTML = StockDataStore.industryMetrics.map(ind => `
        <tr>
          <td><strong>${ind.sector}</strong></td>
          <td class="mono">${ind.totalVolume} (${ind.volumeShare}%)</td>
          <td>
            <span class="trend-badge ${ind.volatility > 25 ? 'bear' : 'bull'}">
              ${ind.volatility}%
            </span>
          </td>
          <td class="mono">${ind.highLowSpreadPct}%</td>
          <td>
            <span class="trend-badge ${ind.riskScore > 65 ? 'bear' : ind.riskScore > 45 ? 'neutral' : 'bull'}">
              ${ind.riskScore}/100 (${ind.riskLevel})
            </span>
          </td>
          <td class="mono">${ind.advDeclineRatio}</td>
          <td class="kpi-subtext">${ind.dominantStocks}</td>
        </tr>
      `).join('');
    }

    ChartManager.initIndustryVolumeChart('chartIndustryVolume');
    ChartManager.initIndustryVolatilityBarChart('chartIndustryVolatility');
  };

  // -------------------------------------------------------------
  // 6. DASHBOARD 4: MACHINE LEARNING MODEL EVALUATION LOGIC
  // -------------------------------------------------------------
  const renderConfusionMatrixUI = () => {
    const matrixBox = document.getElementById('confusionMatrixGrid');
    if (!matrixBox) return;

    const cm = StockDataStore.mlEvaluation.confusionMatrix;
    // Labels: UP, HOLD, DOWN
    // Rows = Actual, Cols = Predicted

    let html = `
      <div class="matrix-grid">
        <div class="matrix-header-cell">Actual \\ Pred</div>
        <div class="matrix-header-cell" style="color: #10b981;">PRED UP</div>
        <div class="matrix-header-cell" style="color: #f59e0b;">PRED HOLD</div>
        <div class="matrix-header-cell" style="color: #f43f5e;">PRED DOWN</div>
    `;

    cm.labels.forEach((actualLabel, rIdx) => {
      const color = actualLabel === 'UP' ? '#10b981' : actualLabel === 'HOLD' ? '#f59e0b' : '#f43f5e';
      html += `<div class="matrix-label-cell" style="color: ${color};">ACTUAL ${actualLabel}</div>`;
      
      cm.labels.forEach((predLabel, cIdx) => {
        const count = cm.matrix[rIdx][cIdx];
        const pct = cm.percentages[rIdx][cIdx];
        const isDiagonal = rIdx === cIdx;
        const cellClass = isDiagonal 
          ? (pct > 75 ? 'matrix-cell diagonal-high' : 'matrix-cell diagonal-med') 
          : 'matrix-cell off-diagonal';

        html += `
          <div class="${cellClass}" title="Actual: ${actualLabel}, Predicted: ${predLabel}">
            <div class="matrix-cell-count">${count.toLocaleString()}</div>
            <div class="matrix-cell-sub">${pct}%</div>
          </div>
        `;
      });
    });

    html += `</div>`;
    matrixBox.innerHTML = html;
  };

  const initMlDashboard = () => {
    // Populate Class Breakdown Metrics Table
    const mlClassTable = document.getElementById('mlClassMetricsBody');
    if (mlClassTable) {
      mlClassTable.innerHTML = StockDataStore.mlEvaluation.classBreakdown.map(cls => `
        <tr>
          <td>
            <span class="trend-badge ${cls.direction === 'UP' ? 'bull' : cls.direction === 'DOWN' ? 'bear' : 'neutral'}">
              ${cls.direction}
            </span>
          </td>
          <td class="mono"><strong>${cls.precision}%</strong></td>
          <td class="mono"><strong>${cls.recall}%</strong></td>
          <td class="mono"><strong style="color: var(--primary-light);">${cls.f1Score}%</strong></td>
          <td class="mono">${cls.predCount.toLocaleString()}</td>
          <td class="mono ${cls.avgNextDayReturn >= 0 ? 'bull' : 'bear'}">
            <strong>${cls.avgNextDayReturn > 0 ? '+' : ''}${cls.avgNextDayReturn}%</strong>
          </td>
          <td>
            <span class="trend-badge bull">${cls.winRate}%</span>
          </td>
        </tr>
      `).join('');
    }

    // Populate Recent Predictions Log
    const recentTable = document.getElementById('recentPredictionsBody');
    if (recentTable) {
      recentTable.innerHTML = StockDataStore.mlEvaluation.recentPredictions.map(p => `
        <tr>
          <td>${p.date}</td>
          <td><strong>${p.ticker}</strong></td>
          <td>
            <span class="trend-badge ${p.predicted === 'UP' ? 'bull' : p.predicted === 'DOWN' ? 'bear' : 'neutral'}">
              ${p.predicted}
            </span>
          </td>
          <td class="mono">${p.prob}%</td>
          <td>
            <span class="trend-badge ${p.actual === 'UP' ? 'bull' : p.actual === 'DOWN' ? 'bear' : 'neutral'}">
              ${p.actual}
            </span>
          </td>
          <td class="mono ${p.nextReturn.startsWith('+') ? 'bull' : 'bear'}"><strong>${p.nextReturn}</strong></td>
          <td>
            <span class="trend-badge ${p.result === 'Correct' ? 'bull' : 'bear'}">
              ${p.result}
            </span>
          </td>
        </tr>
      `).join('');
    }

    // Initialize Simulator Controls
    const rsiSlider = document.getElementById('simRsi');
    const macdSlider = document.getElementById('simMacd');
    const volSlider = document.getElementById('simVol');
    const volRatioSlider = document.getElementById('simVolRatio');

    const updateSliderUI = () => {
      if (rsiSlider) {
        document.getElementById('simRsiVal').textContent = rsiSlider.value;
        state.mlSimInputs.rsi = parseFloat(rsiSlider.value);
      }
      if (macdSlider) {
        document.getElementById('simMacdVal').textContent = (parseFloat(macdSlider.value) / 10).toFixed(1);
        state.mlSimInputs.macd = parseFloat(macdSlider.value) / 10;
      }
      if (volSlider) {
        document.getElementById('simVolVal').textContent = volSlider.value + '%';
        state.mlSimInputs.volatility = parseFloat(volSlider.value);
      }
      if (volRatioSlider) {
        document.getElementById('simVolRatioVal').textContent = (parseFloat(volRatioSlider.value) / 10).toFixed(1) + 'x';
        state.mlSimInputs.volumeRatio = parseFloat(volRatioSlider.value) / 10;
      }
      runMlSimulation();
    };

    [rsiSlider, macdSlider, volSlider, volRatioSlider].forEach(slider => {
      if (slider) slider.addEventListener('input', updateSliderUI);
    });

    renderConfusionMatrixUI();
    ChartManager.initMlNextDayReturnsChart('chartMlNextReturns');
    ChartManager.initBacktestChart('chartMlBacktest');
    runMlSimulation();
  };

  // Live ML Inference Simulator Logic
  const runMlSimulation = () => {
    const { rsi, macd, volatility, volumeRatio } = state.mlSimInputs;

    // Simulated XGBoost/GBDT scoring formula
    let bullScore = (rsi - 45) * 1.3 + macd * 18 + (volumeRatio - 1.0) * 12 - (volatility - 20) * 0.3;
    let bearScore = (55 - rsi) * 1.3 - macd * 18 + (volumeRatio - 1.0) * 8 + (volatility - 20) * 0.4;
    
    // Normalize into probabilities
    const expBull = Math.exp(bullScore / 25);
    const expBear = Math.exp(bearScore / 25);
    const expHold = Math.exp(0.5);
    const sum = expBull + expBear + expHold;

    const probUp = Math.round((expBull / sum) * 100);
    const probDown = Math.round((expBear / sum) * 100);
    const probHold = 100 - probUp - probDown;

    let prediction = 'HOLD';
    let maxProb = probHold;
    let badgeClass = 'trend-badge neutral';
    let expectedReturn = '+0.05%';

    if (probUp >= probDown && probUp >= probHold) {
      prediction = 'UP (BULLISH)';
      maxProb = probUp;
      badgeClass = 'trend-badge bull';
      expectedReturn = `+${(1.2 + (probUp / 100) * 0.8).toFixed(2)}%`;
    } else if (probDown > probUp && probDown >= probHold) {
      prediction = 'DOWN (BEARISH)';
      maxProb = probDown;
      badgeClass = 'trend-badge bear';
      expectedReturn = `-${(1.1 + (probDown / 100) * 0.7).toFixed(2)}%`;
    }

    const badgeEl = document.getElementById('simPredBadge');
    const probEl = document.getElementById('simPredProb');
    const returnEl = document.getElementById('simPredReturn');

    if (badgeEl) {
      badgeEl.className = `sim-pred-badge ${badgeClass}`;
      badgeEl.innerHTML = `<i data-lucide="${prediction.includes('UP') ? 'arrow-up-right' : prediction.includes('DOWN') ? 'arrow-down-right' : 'minus'}"></i> ${prediction}`;
    }
    if (probEl) probEl.textContent = `${maxProb}% Confidence`;
    if (returnEl) returnEl.textContent = expectedReturn;

    if (window.lucide) window.lucide.createIcons();
  };

  // -------------------------------------------------------------
  // 7. TAB 5: POWER BI SPECS & DAX DICTIONARY
  // -------------------------------------------------------------
  const initPowerBiSpecs = () => {
    const tablesList = document.getElementById('pbiTablesList');
    if (tablesList) {
      tablesList.innerHTML = StockDataStore.powerBiSpecs.tables.map(t => `
        <div class="arch-card">
          <div class="arch-card-header">
            <div class="arch-step-num"><i data-lucide="database"></i></div>
            <div>
              <strong>${t.name}</strong>
              <div class="kpi-subtext">${t.type} • ${t.rows} Rows</div>
            </div>
          </div>
          <div class="dax-code-block" style="color: #94a3b8; font-size: 0.76rem;">
            ${t.cols.split(', ').map(c => `<span style="display:inline-block; margin:2px 4px; padding:2px 6px; background:rgba(255,255,255,0.06); border-radius:3px; color:#e2e8f0;">${c}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    const daxContainer = document.getElementById('pbiDaxList');
    if (daxContainer) {
      daxContainer.innerHTML = StockDataStore.powerBiSpecs.daxMeasures.map(m => `
        <div class="arch-card" style="margin-bottom: 16px;">
          <div class="arch-card-header">
            <div class="arch-step-num"><i data-lucide="calculator"></i></div>
            <div>
              <strong style="color: var(--primary-light);">${m.name}</strong>
              <div class="kpi-subtext">${m.desc}</div>
            </div>
          </div>
          <pre class="dax-code-block"><code>${m.code}</code></pre>
        </div>
      `).join('');
    }
  };

  // -------------------------------------------------------------
  // 8. DASHBOARD 5: DEEP STOCK ANALYZER & QUANT LAB LOGIC
  // -------------------------------------------------------------
  const initStockAnalyzer = () => {
    // Populate dropdown
    const select = document.getElementById('analyzerStockSelect');
    if (select) {
      select.innerHTML = StockDataStore.companies.map(c => `
        <option value="${c.ticker}">${c.ticker} - ${c.name} ($${c.price.toFixed(2)})</option>
      `).join('');
      select.value = state.analyzerTicker;

      select.addEventListener('change', (e) => {
        state.analyzerTicker = e.target.value;
        updatePresetChips(e.target.value);
        executeAnalysis(state.analyzerTicker);
      });
    }

    // Preset chips
    const chipContainer = document.getElementById('analyzerPresetChips');
    if (chipContainer) {
      chipContainer.querySelectorAll('.btn-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const t = chip.getAttribute('data-ticker');
          state.analyzerTicker = t;
          updatePresetChips(t);
          if (select) select.value = t;
          executeAnalysis(t);
        });
      });
    }

    // Custom Ticker input & GO button
    const customInput = document.getElementById('analyzerCustomTickerInput');
    const customGo = document.getElementById('btnCustomTickerGo');

    const handleCustomTicker = () => {
      if (!customInput) return;
      const raw = customInput.value.trim().toUpperCase();
      if (!raw) return;
      state.analyzerTicker = raw;
      if (select) {
        let exists = Array.from(select.options).some(o => o.value === raw);
        if (!exists) {
          const opt = document.createElement('option');
          opt.value = raw;
          opt.textContent = `${raw} - Custom Analyzed Asset`;
          select.appendChild(opt);
        }
        select.value = raw;
      }
      updatePresetChips(raw);
      executeAnalysis(raw);
    };

    if (customGo) customGo.addEventListener('click', handleCustomTicker);
    if (customInput) {
      customInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleCustomTicker();
      });
    }

    // Diagnostic Focus dropdown
    const focusSelect = document.getElementById('analyzerFocusSelect');
    if (focusSelect) {
      focusSelect.addEventListener('change', (e) => {
        state.analyzerFocus = e.target.value;
        executeAnalysis(state.analyzerTicker);
      });
    }

    const horizonSelect = document.getElementById('analyzerHorizonSelect');
    if (horizonSelect) {
      horizonSelect.addEventListener('change', (e) => {
        state.analyzerHorizon = e.target.value;
        executeAnalysis(state.analyzerTicker);
      });
    }

    const riskSelect = document.getElementById('analyzerRiskSelect');
    if (riskSelect) {
      riskSelect.addEventListener('change', (e) => {
        state.analyzerRisk = e.target.value;
        executeAnalysis(state.analyzerTicker);
      });
    }

    // Run Live Analysis button
    const runBtn = document.getElementById('btnRunAnalysis');
    if (runBtn) {
      runBtn.addEventListener('click', () => {
        executeAnalysis(state.analyzerTicker);
      });
    }

    // Technical indicator toggles
    const toggleButtons = document.querySelectorAll('#technicalToggles .btn-toggle-indicator');
    toggleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const toggleKey = btn.getAttribute('data-toggle');
        state.analyzerTechnicalToggles[toggleKey] = !state.analyzerTechnicalToggles[toggleKey];
        btn.classList.toggle('active', state.analyzerTechnicalToggles[toggleKey]);
        const icon = btn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', state.analyzerTechnicalToggles[toggleKey] ? 'check' : 'x');
          if (window.lucide) window.lucide.createIcons();
        }
        if (state.currentAnalysisResult) {
          ChartManager.initAnalysisTechnicalChart('chartAnalysisTechnical', state.currentAnalysisResult.technicals, state.analyzerTechnicalToggles);
        }
      });
    });

    // DCF Sliders
    const growthSlider = document.getElementById('dcfGrowthSlider');
    const discountSlider = document.getElementById('dcfDiscountSlider');
    const terminalSlider = document.getElementById('dcfTerminalSlider');

    const handleDcfSliders = () => {
      if (!state.currentAnalysisResult) return;
      const g = parseFloat(growthSlider.value);
      const r = parseFloat(discountSlider.value);
      const mult = parseFloat(terminalSlider.value);

      document.getElementById('dcfGrowthVal').textContent = g.toFixed(1) + '%';
      document.getElementById('dcfDiscountVal').textContent = r.toFixed(2) + '%';
      document.getElementById('dcfTerminalVal').textContent = mult.toFixed(1) + 'x';

      const dcf = StockDataStore.calculateDynamicDcf(state.currentAnalysisResult.company, g, r, mult);
      if (dcf) {
        document.getElementById('dcfFairValue').textContent = `$${dcf.fairValuePerShare.toFixed(2)}`;
        const marginEl = document.getElementById('dcfMarginSafety');
        const badgeEl = document.getElementById('dcfValuationBadge');
        if (marginEl) {
          marginEl.textContent = `${dcf.marginOfSafetyPct >= 0 ? '+' : ''}${dcf.marginOfSafetyPct}%`;
          marginEl.className = `val mono ${dcf.isUndervalued ? 'bull' : 'bear'}`;
        }
        if (badgeEl) {
          badgeEl.className = `trend-badge ${dcf.isUndervalued ? 'bull' : 'bear'}`;
          badgeEl.textContent = dcf.marginOfSafetyPct > 15 ? 'DEEPLY UNDERVALUED' : dcf.isUndervalued ? 'UNDERVALUED' : 'OVERVALUED';
        }
        document.getElementById('dcfPvFcfSum').textContent = `$${dcf.pvFcfSum}B`;
        document.getElementById('dcfTerminalSum').textContent = `$${dcf.terminalVal}B`;
        document.getElementById('dcfEnterpriseVal').textContent = `$${dcf.totalEnterpriseValue}B`;
      }
    };

    [growthSlider, discountSlider, terminalSlider].forEach(slider => {
      if (slider) slider.addEventListener('input', handleDcfSliders);
    });

    // Top analysis buttons
    const exportAnalysisBtn = document.getElementById('btnExportAnalysis');
    if (exportAnalysisBtn) {
      exportAnalysisBtn.addEventListener('click', () => window.print());
    }

    const copyAnalysisBtn = document.getElementById('btnCopyAnalysis');
    if (copyAnalysisBtn) {
      copyAnalysisBtn.addEventListener('click', () => {
        if (!state.currentAnalysisResult) return;
        const r = state.currentAnalysisResult;
        const text = `📊 StockPulse AI Quantitative Report for ${r.company.ticker} (${r.company.name}):\nVerdict: ${r.verdict} | Quant Score: ${r.quantScore}/100\nCurrent Price: $${r.company.price.toFixed(2)} | 12M Base Target: $${r.targetBase.toFixed(2)} (${r.baseReturnPct >= 0 ? '+' : ''}${r.baseReturnPct}%)\nDCF Fair Value: $${r.dcf.fairValuePerShare.toFixed(2)} (Margin of Safety: ${r.dcf.marginOfSafetyPct}%)\nSharpe: ${r.sharpe} | 95% Daily VaR: ${r.var95}%\nRecommended Buy Zone: ${r.company.tradePlan ? r.company.tradePlan.buyZone : 'N/A'}`;
        navigator.clipboard.writeText(text).then(() => {
          showToast('Executive analysis briefing copied to clipboard!');
        }).catch(() => {
          showToast('Analysis briefing ready.');
        });
      });
    }

    const watchlistBtn = document.getElementById('btnAddToWatchlist');
    if (watchlistBtn) {
      watchlistBtn.addEventListener('click', () => {
        showToast(`Saved ${state.analyzerTicker} to your Quantitative Watchlist!`);
        if (window.confetti) {
          window.confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
        }
      });
    }
  };

  const updatePresetChips = (activeTicker) => {
    const chips = document.querySelectorAll('#analyzerPresetChips .btn-chip');
    chips.forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-ticker') === activeTicker);
    });
  };

  const executeAnalysis = (tickerSymbol) => {
    const overlay = document.getElementById('analyzingOverlay');
    const resultsDeck = document.getElementById('analysisResultsDeck');
    const tickerTitle = document.getElementById('analyzingTickerTitle');
    const progressFill = document.getElementById('analysisProgressFill');
    const statusMsg = document.getElementById('analyzingStatusMsg');

    if (overlay) overlay.classList.add('active');
    if (resultsDeck) resultsDeck.style.opacity = '0.35';
    if (tickerTitle) tickerTitle.textContent = tickerSymbol.toUpperCase();

    // Reset steps
    for (let i = 1; i <= 5; i++) {
      const stepEl = document.getElementById(`telemetryStep${i}`);
      if (stepEl) {
        stepEl.className = 'telemetry-step';
      }
    }
    const step1 = document.getElementById('telemetryStep1');
    if (step1) step1.classList.add('active');
    if (progressFill) progressFill.style.width = '20%';

    // Step 2
    setTimeout(() => {
      if (step1) { step1.classList.remove('active'); step1.classList.add('done'); }
      const step2 = document.getElementById('telemetryStep2');
      if (step2) step2.classList.add('active');
      if (progressFill) progressFill.style.width = '45%';
      if (statusMsg) statusMsg.textContent = 'Calculating technical oscillators: RSI (14), MACD, EMA 20/50/200, and Bollinger Bands...';
    }, 160);

    // Step 3
    setTimeout(() => {
      const step2 = document.getElementById('telemetryStep2');
      if (step2) { step2.classList.remove('active'); step2.classList.add('done'); }
      const step3 = document.getElementById('telemetryStep3');
      if (step3) step3.classList.add('active');
      if (progressFill) progressFill.style.width = '70%';
      if (statusMsg) statusMsg.textContent = 'Projecting 5-year Free Cash Flows and running Discounted Cash Flow (DCF) fair valuation...';
    }, 340);

    // Step 4
    setTimeout(() => {
      const step3 = document.getElementById('telemetryStep3');
      if (step3) { step3.classList.remove('active'); step3.classList.add('done'); }
      const step4 = document.getElementById('telemetryStep4');
      if (step4) step4.classList.add('active');
      if (progressFill) progressFill.style.width = '90%';
      if (statusMsg) statusMsg.textContent = 'Simulating Monte Carlo multi-scenario returns and calculating 95% Value-at-Risk (VaR)...';
    }, 520);

    // Step 5
    setTimeout(() => {
      const step4 = document.getElementById('telemetryStep4');
      if (step4) { step4.classList.remove('active'); step4.classList.add('done'); }
      const step5 = document.getElementById('telemetryStep5');
      if (step5) { step5.classList.add('active'); step5.classList.add('done'); }
      if (progressFill) progressFill.style.width = '100%';
      if (statusMsg) statusMsg.textContent = 'Synthesizing quantitative score, analyst consensus, and trade execution levels...';
    }, 700);

    // Complete
    setTimeout(() => {
      if (overlay) overlay.classList.remove('active');
      if (resultsDeck) resultsDeck.style.opacity = '1';

      const result = StockDataStore.runStockAnalysis(tickerSymbol, {
        focus: state.analyzerFocus,
        horizon: state.analyzerHorizon,
        risk: state.analyzerRisk
      });

      state.currentAnalysisResult = result;
      renderAnalysisResults(result);

      if (window.confetti && result.quantScore >= 85) {
        window.confetti({
          particleCount: 45,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 880);
  };

  const renderAnalysisResults = (result) => {
    if (!result) return;
    const { company, dcf, technicals, quantScore, verdict, verdictClass, targetBase, targetBull, targetBear, baseReturnPct, sharpe, sortino, var95, maxDrawdown, scenarios } = result;

    // 1. Circular Score Ring
    const scoreCircleBar = document.getElementById('scoreCircleBar');
    const scoreNum = document.getElementById('analyzerScoreNum');
    if (scoreCircleBar) {
      const offset = 283 - (283 * quantScore / 100);
      scoreCircleBar.style.strokeDashoffset = offset;
    }
    if (scoreNum) {
      scoreNum.textContent = quantScore;
    }

    // 2. Verdict Badge & Info
    const compName = document.getElementById('analyzerCompanyName');
    const compTicker = document.getElementById('analyzerCompanyTicker');
    const verdictBadge = document.getElementById('analyzerVerdictBadge');
    const verdictText = document.getElementById('analyzerVerdictText');

    if (compName) compName.textContent = company.name;
    if (compTicker) compTicker.textContent = company.ticker;
    if (verdictBadge) {
      verdictBadge.className = `verdict-pill-badge ${verdictClass}`;
    }
    if (verdictText) verdictText.textContent = verdict;

    // Metadata
    const sectorEl = document.getElementById('analyzerSector');
    const priceEl = document.getElementById('analyzerPrice');
    const changeEl = document.getElementById('analyzerChange');
    const mktCapEl = document.getElementById('analyzerMarketCap');
    const betaEl = document.getElementById('analyzerBeta');
    const h52El = document.getElementById('analyzer52W');

    if (sectorEl) sectorEl.textContent = company.sector;
    if (priceEl) priceEl.textContent = `$${company.price.toFixed(2)}`;
    if (changeEl) {
      changeEl.className = `trend-badge ${company.change >= 0 ? 'bull' : 'bear'}`;
      changeEl.textContent = `${company.change >= 0 ? '+' : ''}${company.changePct}%`;
    }
    if (mktCapEl) mktCapEl.textContent = company.marketCap;
    if (betaEl) betaEl.textContent = company.beta;
    if (h52El) h52El.textContent = `$${company.year52High.toFixed(2)} / $${company.year52Low.toFixed(2)}`;

    // Targets
    const targetBaseEl = document.getElementById('analyzerBaseTarget');
    const targetBaseRetEl = document.getElementById('analyzerBaseReturn');
    const targetBullEl = document.getElementById('analyzerBullTarget');
    const targetBullRetEl = document.getElementById('analyzerBullReturn');
    const targetBearEl = document.getElementById('analyzerBearTarget');
    const targetBearRetEl = document.getElementById('analyzerBearReturn');

    if (targetBaseEl) targetBaseEl.textContent = `$${targetBase.toFixed(2)}`;
    if (targetBaseRetEl) targetBaseRetEl.textContent = `${baseReturnPct >= 0 ? '+' : ''}${baseReturnPct}% Upside`;
    if (targetBullEl) targetBullEl.textContent = `$${targetBull.toFixed(2)}`;
    if (targetBullRetEl) targetBullRetEl.textContent = `+${(((targetBull - company.price) / company.price) * 100).toFixed(1)}% Upside`;
    if (targetBearEl) targetBearEl.textContent = `$${targetBear.toFixed(2)}`;
    if (targetBearRetEl) targetBearRetEl.textContent = `${(((targetBear - company.price) / company.price) * 100).toFixed(1)}% Downside`;

    // Charts
    ChartManager.initAnalysisTechnicalChart('chartAnalysisTechnical', technicals, state.analyzerTechnicalToggles);
    ChartManager.initAnalysisRsiChart('chartAnalysisRsi', technicals.dates, technicals.rsi);
    ChartManager.initAnalysisRadarChart('chartAnalysisRadar', company.pillarScores);
    ChartManager.initAnalysisScenarioChart('chartAnalysisScenario', company.price, scenarios);

    // Indicator Readouts
    const rsiBadge = document.getElementById('analyzerRsiBadge');
    if (rsiBadge) {
      const curRsi = technicals.rsi[technicals.rsi.length - 1];
      const rsiLabel = curRsi > 70 ? 'Overbought' : curRsi < 30 ? 'Oversold' : 'Neutral Momentum';
      rsiBadge.textContent = `RSI: ${curRsi} (${rsiLabel})`;
      rsiBadge.style.color = curRsi > 70 ? 'var(--bear)' : curRsi < 30 ? 'var(--bull)' : '#818cf8';
    }

    const emaStatus = document.getElementById('analyzerEmaStatus');
    if (emaStatus) {
      const isGolden = company.sma50 > company.sma200;
      emaStatus.textContent = isGolden ? 'Golden Cross Active (50 EMA > 200 EMA)' : 'Death Cross (50 EMA < 200 EMA)';
      emaStatus.style.color = isGolden ? 'var(--bull)' : 'var(--bear)';
    }

    const macdStatus = document.getElementById('analyzerMacdStatus');
    if (macdStatus) {
      macdStatus.textContent = `${company.macd >= 0 ? '+' : ''}${company.macd} (${company.macd >= 0 ? 'Bullish Expansion' : 'Bearish Divergence'})`;
      macdStatus.style.color = company.macd >= 0 ? 'var(--cyan)' : 'var(--bear)';
    }

    // Factor Breakdown Bars
    const factorBarsList = document.getElementById('factorBarsList');
    if (factorBarsList && company.pillarScores) {
      const pillars = [
        { name: 'Valuation & Multiple Discount', score: company.pillarScores.valuation, color: '#38bdf8' },
        { name: 'Growth & Guidance Trajectory', score: company.pillarScores.growth, color: '#10b981' },
        { name: 'Profitability & Operating Margin', score: company.pillarScores.profitability, color: '#6366f1' },
        { name: 'Price & Moving Average Momentum', score: company.pillarScores.momentum, color: '#f59e0b' },
        { name: 'Balance Sheet & Financial Safety', score: company.pillarScores.safety, color: '#a855f7' }
      ];

      factorBarsList.innerHTML = pillars.map(p => {
        const grade = p.score >= 90 ? 'A+' : p.score >= 80 ? 'A' : p.score >= 70 ? 'B+' : p.score >= 60 ? 'B' : 'C';
        return `
          <div class="factor-bar-row">
            <div class="factor-bar-meta">
              <span class="factor-bar-name">${p.name}</span>
              <span class="factor-bar-grade" style="color: ${p.color};">${p.score}/100 (${grade})</span>
            </div>
            <div class="factor-bar-track">
              <div class="factor-bar-progress" style="width: ${p.score}%; background: ${p.color};"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    // DCF Sliders Initial Setup
    const growthSlider = document.getElementById('dcfGrowthSlider');
    const discountSlider = document.getElementById('dcfDiscountSlider');
    const terminalSlider = document.getElementById('dcfTerminalSlider');

    if (growthSlider) {
      growthSlider.value = company.defaultGrowth;
      document.getElementById('dcfGrowthVal').textContent = company.defaultGrowth.toFixed(1) + '%';
    }
    if (discountSlider) {
      discountSlider.value = company.defaultDiscount;
      document.getElementById('dcfDiscountVal').textContent = company.defaultDiscount.toFixed(2) + '%';
    }
    if (terminalSlider) {
      terminalSlider.value = company.defaultTerminalPe;
      document.getElementById('dcfTerminalVal').textContent = company.defaultTerminalPe.toFixed(1) + 'x';
    }

    document.getElementById('dcfFairValue').textContent = `$${dcf.fairValuePerShare.toFixed(2)}`;
    document.getElementById('dcfCurrentPrice').textContent = `$${company.price.toFixed(2)}`;
    const marginEl = document.getElementById('dcfMarginSafety');
    const badgeEl = document.getElementById('dcfValuationBadge');
    if (marginEl) {
      marginEl.textContent = `${dcf.marginOfSafetyPct >= 0 ? '+' : ''}${dcf.marginOfSafetyPct}%`;
      marginEl.className = `val mono ${dcf.isUndervalued ? 'bull' : 'bear'}`;
    }
    if (badgeEl) {
      badgeEl.className = `trend-badge ${dcf.isUndervalued ? 'bull' : 'bear'}`;
      badgeEl.textContent = dcf.marginOfSafetyPct > 15 ? 'DEEPLY UNDERVALUED' : dcf.isUndervalued ? 'UNDERVALUED' : 'OVERVALUED';
    }
    document.getElementById('dcfPvFcfSum').textContent = `$${dcf.pvFcfSum}B`;
    document.getElementById('dcfTerminalSum').textContent = `$${dcf.terminalVal}B`;
    document.getElementById('dcfEnterpriseVal').textContent = `$${dcf.totalEnterpriseValue}B`;

    // Risk Metrics
    document.getElementById('riskVar95').textContent = var95;
    document.getElementById('riskMaxDd').textContent = maxDrawdown;
    document.getElementById('riskSharpe').textContent = sharpe;
    document.getElementById('riskSortino').textContent = sortino;

    // Scenarios Grid
    const scenariosGrid = document.getElementById('scenariosGrid');
    if (scenariosGrid) {
      scenariosGrid.innerHTML = scenarios.map((s, idx) => {
        const cls = idx === 0 ? 'bull-case' : idx === 1 ? 'base-case' : 'bear-case';
        const color = idx === 0 ? '#10b981' : idx === 1 ? 'var(--cyan)' : 'var(--bear)';
        return `
          <div class="scenario-card ${cls}">
            <div class="scenario-header" style="color: ${color};">
              <span>${s.name}</span>
              <span class="mono">${s.returnPct >= 0 ? '+' : ''}${s.returnPct}%</span>
            </div>
            <div class="scenario-price mono">$${s.target.toFixed(2)}</div>
            <p class="scenario-desc">${s.desc}</p>
          </div>
        `;
      }).join('');
    }

    // AI Analyst Bullet Points
    const bullList = document.getElementById('bullCatalystsList');
    if (bullList && company.bullCatalysts) {
      bullList.innerHTML = company.bullCatalysts.map(c => `<li>${c}</li>`).join('');
    }

    const bearList = document.getElementById('bearRisksList');
    if (bearList && company.bearRisks) {
      bearList.innerHTML = company.bearRisks.map(r => `<li>${r}</li>`).join('');
    }

    // Action Plan Box
    if (company.tradePlan) {
      document.getElementById('planBuyZone').textContent = company.tradePlan.buyZone;
      document.getElementById('planTarget').textContent = company.tradePlan.target;
      document.getElementById('planStopLoss').textContent = company.tradePlan.stopLoss;
      document.getElementById('planHorizon').textContent = company.tradePlan.horizon;
    }

    if (window.lucide) window.lucide.createIcons();
  };

  // -------------------------------------------------------------
  // 9. GLOBAL EXPORT & REFRESH BUTTONS
  // -------------------------------------------------------------
  const exportBtn = document.getElementById('btnExport');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      window.print();
    });
  }

  const refreshBtn = document.getElementById('btnRefresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.style.transform = 'rotate(180deg)';
      setTimeout(() => { refreshBtn.style.transform = 'none'; }, 400);
      onTabActivated(state.currentTab);
    });
  }

  const launchAnalyzerBtn = document.getElementById('btnLaunchAnalyzer');
  if (launchAnalyzerBtn) {
    launchAnalyzerBtn.addEventListener('click', () => {
      switchToAnalyzerWithTicker(state.analyzerTicker || 'AAPL');
    });
  }

  // Initialize All Systems
  initTickerTape();
  initTabs();
  initMarketDashboard();
  initCompanyComparisonDashboard();
  initIndustryDashboard();
  initMlDashboard();
  initStockAnalyzer();
  initPowerBiSpecs();
});
