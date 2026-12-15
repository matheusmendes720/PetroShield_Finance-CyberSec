import React, { useEffect, useMemo, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from 'recharts';
import {
  SlidersHorizontal,
  ShieldAlert,
  TrendingUp,
  RotateCcw,
  RefreshCw,
  Building2,
  Activity,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeFetchJson, type DataEngineMode } from '../lib/dataService';
import { formatCompactMoney, type CurrencyCode } from '../data/petroshieldModel.generated';

export interface ProfitAttributionItem {
  token: string;
  label: string;
  mitreTechniques: string[];
  eventCount: number;
  unitValueBRL: number;
  totalAvoidedBRL: number;
}

export interface AssetRiskPoint {
  facilityZone: string;
  deviceCount: number;
  incidentFrequency: number;
  dailyRevenueAtRiskBRL: number;
  dailyRevenueAtRiskM: number;
  avgThreatScore: number;
  compromisedDevices: number;
  exposureScore: number;
}

export interface VendorScorecardRow {
  id: string;
  name: string;
  accessLevel: string;
  riskScore: number;
  riskLevel: string;
  contractValue: number;
  deviceCount: number;
  mdmCompliancePct: number;
  dlpViolations: number;
  exposureAtRiskBRL: number;
  isSuspended: boolean;
}

export interface ExecutiveBiSummary {
  generatedAt: string;
  source: string;
  liveAuditLogCount: number;
  liveAvoidedTotalBRL: number;
  profitProtectedAttribution: ProfitAttributionItem[];
  assetRiskConcentration: AssetRiskPoint[];
  vendorScorecard: VendorScorecardRow[];
  cumulativePaybackSeries: Array<{
    month: number;
    label: string;
    cumulativeAvoidedBRL: number;
    cumulativeTcoBRL: number;
  }>;
  financialParameters: {
    fxUsdToBrl: number;
    waccPct: number;
    tco3YearBRL: number;
    initialCapexBRL: number;
    annualOpexBRL: number;
    baselineBreachProbPct: number;
    baselineAnnualAvoidedBRL: number;
  };
}

const FALLBACK_BI_SUMMARY: ExecutiveBiSummary = {
  generatedAt: new Date().toISOString(),
  source: 'verified-model-fallback',
  liveAuditLogCount: 18,
  liveAvoidedTotalBRL: 34_640_000,
  profitProtectedAttribution: [
    {
      token: '[COMANDO_OT_BLOQUEADO]',
      label: 'OT / SCADA Command Interception',
      mitreTechniques: ['T0831'],
      eventCount: 4,
      unitValueBRL: 4_850_000,
      totalAvoidedBRL: 19_400_000,
    },
    {
      token: '[CREDENCIAL_BLOQUEADA]',
      label: 'Privileged Credential Redaction',
      mitreTechniques: ['T1078'],
      eventCount: 5,
      unitValueBRL: 2_150_000,
      totalAvoidedBRL: 10_750_000,
    },
    {
      token: '[ATIVO_RESTRITO]',
      label: 'Restricted Reservoir / Asset Data DLP',
      mitreTechniques: ['T1213'],
      eventCount: 9,
      unitValueBRL: 920_000,
      totalAvoidedBRL: 8_280_000,
    },
  ],
  assetRiskConcentration: [
    {
      facilityZone: 'FPSO_P93',
      deviceCount: 4,
      incidentFrequency: 7,
      dailyRevenueAtRiskBRL: 28_500_000,
      dailyRevenueAtRiskM: 28.5,
      avgThreatScore: 0.78,
      compromisedDevices: 0,
      exposureScore: 155.6,
    },
    {
      facilityZone: 'REPLAN',
      deviceCount: 3,
      incidentFrequency: 4,
      dailyRevenueAtRiskBRL: 32_000_000,
      dailyRevenueAtRiskM: 32.0,
      avgThreatScore: 0.48,
      compromisedDevices: 0,
      exposureScore: 61.4,
    },
    {
      facilityZone: 'REDUC',
      deviceCount: 2,
      incidentFrequency: 6,
      dailyRevenueAtRiskBRL: 19_500_000,
      dailyRevenueAtRiskM: 19.5,
      avgThreatScore: 0.86,
      compromisedDevices: 1,
      exposureScore: 117.0,
    },
    {
      facilityZone: 'P-93',
      deviceCount: 3,
      incidentFrequency: 3,
      dailyRevenueAtRiskBRL: 24_000_000,
      dailyRevenueAtRiskM: 24.0,
      avgThreatScore: 0.55,
      compromisedDevices: 0,
      exposureScore: 39.6,
    },
  ],
  vendorScorecard: [
    {
      id: 'OCEANICA_ENG',
      name: 'Oceânica Engenharia',
      accessLevel: 'OT',
      riskScore: 89.0,
      riskLevel: 'CRITICAL',
      contractValue: 4_200_000_000,
      deviceCount: 2,
      mdmCompliancePct: 100,
      dlpViolations: 4,
      exposureAtRiskBRL: 61_870_000,
      isSuspended: false,
    },
    {
      id: 'SA_EXPLORATION',
      name: 'SA Exploration',
      accessLevel: 'Data',
      riskScore: 95.0,
      riskLevel: 'CRITICAL',
      contractValue: 150_000_000,
      deviceCount: 1,
      mdmCompliancePct: 0,
      dlpViolations: 3,
      exposureAtRiskBRL: 12_187_500,
      isSuspended: false,
    },
    {
      id: 'VALARIS',
      name: 'Valaris',
      accessLevel: 'IT',
      riskScore: 22.0,
      riskLevel: 'LOW',
      contractValue: 850_000_000,
      deviceCount: 1,
      mdmCompliancePct: 100,
      dlpViolations: 1,
      exposureAtRiskBRL: 4_255_000,
      isSuspended: false,
    },
  ],
  cumulativePaybackSeries: Array.from({ length: 12 }, (_, idx) => {
    const month = (idx + 1) * 3;
    return {
      month,
      label: `M${month.toString().padStart(2, '0')}`,
      cumulativeAvoidedBRL: Math.round((74_500_000 / 12) * month),
      cumulativeTcoBRL: Math.round(7_200_000 + (8_400_000 / 12) * month),
    };
  }),
  financialParameters: {
    fxUsdToBrl: 5.0,
    waccPct: 12.0,
    tco3YearBRL: 32_400_000,
    initialCapexBRL: 7_200_000,
    annualOpexBRL: 8_400_000,
    baselineBreachProbPct: 28.0,
    baselineAnnualAvoidedBRL: 74_500_000,
  },
};

const tooltipStyle = {
  backgroundColor: '#05070a',
  border: '1px solid rgba(0, 242, 255, 0.25)',
  borderRadius: '6px',
  fontSize: '11px',
  fontFamily: 'Courier New, monospace',
};

interface ExecutiveBIProps {
  currency: CurrencyCode;
  engineMode: DataEngineMode;
  refreshTrigger?: number;
}

export const ExecutiveBI: React.FC<ExecutiveBIProps> = ({
  currency,
  engineMode,
  refreshTrigger = 0,
}) => {
  const [summary, setSummary] = useState<ExecutiveBiSummary>(FALLBACK_BI_SUMMARY);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(true);

  // Interactive What-If Scenario sliders
  const [fxRate, setFxRate] = useState<number>(5.0);
  const [breachMultiplier, setBreachMultiplier] = useState<number>(1.0);
  const [waccPct, setWaccPct] = useState<number>(12.0);

  const fetchSummary = async () => {
    setLoading(true);
    const data = await safeFetchJson<ExecutiveBiSummary>('/api/bi/executive-summary');
    if (data && data.financialParameters && Array.isArray(data.vendorScorecard)) {
      setSummary(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (engineMode === 'live-api') {
      fetchSummary();
    }
  }, [engineMode, refreshTrigger]);

  const resetWhatIf = () => {
    const params = summary.financialParameters;
    setFxRate(params ? params.fxUsdToBrl : 5.0);
    setBreachMultiplier(1.0);
    setWaccPct(params ? params.waccPct : 12.0);
  };

  // Dynamic What-If Financial Recalculation
  const whatIfMetrics = useMemo(() => {
    const fp = summary.financialParameters || FALLBACK_BI_SUMMARY.financialParameters;
    const baseFx = fp.fxUsdToBrl > 0 ? fp.fxUsdToBrl : 5.0;
    const fxScale = fxRate / baseFx;

    // 40% of TCO is USD-denominated cloud/licensing, 60% BRL local ops
    const adjustedCapexBRL = fp.initialCapexBRL * (0.6 + 0.4 * fxScale);
    const adjustedAnnualOpexBRL = fp.annualOpexBRL * (0.6 + 0.4 * fxScale);
    const adjustedTco3YBRL = adjustedCapexBRL + adjustedAnnualOpexBRL * 3;

    // Avoided loss scales with breach probability multiplier + live telemetry uplift
    const liveUplift = (summary.liveAvoidedTotalBRL || 0) * 0.25;
    const adjustedAnnualAvoidedBRL =
      (fp.baselineAnnualAvoidedBRL + liveUplift) * breachMultiplier * (0.5 + 0.5 * fxScale);
    const avoided3YBRL = adjustedAnnualAvoidedBRL * 3;

    // 3-Year NPV discounted at WACC
    const r = Math.max(0.01, waccPct / 100);
    const annualNetCashflow = adjustedAnnualAvoidedBRL - adjustedAnnualOpexBRL;
    let npvBRL = -adjustedCapexBRL;
    for (let yr = 1; yr <= 3; yr++) {
      npvBRL += annualNetCashflow / Math.pow(1 + r, yr);
    }

    // Payback months
    const monthlyNetBenefit = (adjustedAnnualAvoidedBRL - adjustedAnnualOpexBRL) / 12;
    const paybackMonths =
      monthlyNetBenefit > 0 ? Number((adjustedCapexBRL / monthlyNetBenefit).toFixed(1)) : 36.0;

    // ROSI % = (3Y Avoided Loss - 3Y TCO) / 3Y TCO * 100
    const rosiPct =
      adjustedTco3YBRL > 0
        ? Math.round(((avoided3YBRL - adjustedTco3YBRL) / adjustedTco3YBRL) * 100)
        : 0;

    const divisor = currency === 'USD' ? fxRate * 1_000_000 : 1_000_000;
    const series = Array.from({ length: 12 }, (_, idx) => {
      const month = (idx + 1) * 3;
      const cumAvoided = (adjustedAnnualAvoidedBRL / 12) * month;
      const cumTco = adjustedCapexBRL + (adjustedAnnualOpexBRL / 12) * month;
      return {
        label: `M${month.toString().padStart(2, '0')}`,
        month,
        avoided: Number((cumAvoided / divisor).toFixed(2)),
        tco: Number((cumTco / divisor).toFixed(2)),
      };
    });

    const paybackBucketMonth = Math.min(36, Math.max(3, Math.ceil(paybackMonths / 3) * 3));
    const paybackLabel = `M${paybackBucketMonth.toString().padStart(2, '0')}`;

    return {
      npvBRL,
      paybackMonths,
      rosiPct,
      avoided3YBRL,
      adjustedTco3YBRL,
      series,
      paybackLabel,
      effectiveBreachProbPct: Number((fp.baselineBreachProbPct * breachMultiplier).toFixed(1)),
    };
  }, [summary, fxRate, breachMultiplier, waccPct, currency]);

  const scatterData = useMemo(() => {
    const fxDiv = currency === 'USD' ? fxRate : 1;
    return (summary.assetRiskConcentration || []).map((pt) => ({
      ...pt,
      dailyRevDisplayM: Number((pt.dailyRevenueAtRiskM / fxDiv).toFixed(2)),
    }));
  }, [summary.assetRiskConcentration, currency, fxRate]);

  const unitLabel = currency === 'USD' ? 'US$ M' : 'R$ M';
  const formatDynamicMoney = (brlAmount: number) => {
    if (currency === 'USD') {
      const usd = brlAmount / (fxRate > 0 ? fxRate : 5.0);
      if (Math.abs(usd) >= 1_000_000_000) return `US$ ${(usd / 1_000_000_000).toFixed(2)}B`;
      if (Math.abs(usd) >= 1_000_000) return `US$ ${(usd / 1_000_000).toFixed(2)}M`;
      return `US$ ${(usd / 1_000).toFixed(0)}k`;
    }
    return formatCompactMoney(brlAmount, 'BRL');
  };

  return (
    <div className="space-y-5">
      {/* Top Bar: BI Status + What-If Drawer Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 glass-panel p-4 rounded-lg border border-accent-cyan/25">
        <div>
          <h2 className="text-xs md:text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent-cyan" />
            Executive BI &amp; Risk-Finance Analytics
          </h2>
          <p className="text-[10px] font-mono text-white/50 mt-0.5">
            Fonte: {summary.source === 'live-prisma' ? 'LIVE PRISMA / SQLITE' : 'MODELO VERIFICADO'} ·{' '}
            {summary.liveAuditLogCount} logs DLP auditados · Atualizado{' '}
            {new Date(summary.generatedAt).toLocaleTimeString('pt-BR')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {engineMode === 'live-api' && (
            <button
              onClick={fetchSummary}
              disabled={loading}
              className="px-2.5 py-1.5 rounded border border-white/15 bg-black/40 hover:bg-white/10 text-[10px] font-mono uppercase text-white/80 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={cn('w-3 h-3 text-accent-cyan', loading && 'animate-spin')} />
              Sync DB
            </button>
          )}
          <button
            onClick={() => setDrawerOpen((o) => !o)}
            className="px-3 py-1.5 rounded border border-accent-cyan/40 bg-accent-cyan/10 hover:bg-accent-cyan/20 text-[10px] font-mono uppercase text-accent-cyan font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Boardroom What-If
            {drawerOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Boardroom What-If Scenario Drawer / Panel */}
      {drawerOpen && (
        <div className="glass-panel p-4 md:p-5 rounded-lg border border-accent-cyan/30 bg-black/45 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-accent-cyan" />
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-accent-cyan">
                Simulador Boardroom What-If (Recálculo em Tempo Real)
              </h3>
            </div>
            <button
              onClick={resetWhatIf}
              className="text-[10px] font-mono text-white/55 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Resetar Baseline
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* FX Slider */}
            <div className="p-3 rounded bg-white/3 border border-white/10 space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60 uppercase">Câmbio USD/BRL</span>
                <span className="text-accent-cyan font-bold">R$ {fxRate.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={3.5}
                max={7.5}
                step={0.05}
                value={fxRate}
                onChange={(e) => setFxRate(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
                aria-label="Taxa de câmbio USD para BRL"
              />
              <div className="flex justify-between text-[9px] font-mono text-white/35">
                <span>R$ 3,50</span>
                <span>Base R$ 5,00</span>
                <span>R$ 7,50</span>
              </div>
            </div>

            {/* Breach Probability Multiplier Slider */}
            <div className="p-3 rounded bg-white/3 border border-white/10 space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60 uppercase">Multiplicador Prob. Breach</span>
                <span className="text-accent-green font-bold">
                  {breachMultiplier.toFixed(2)}× ({whatIfMetrics.effectiveBreachProbPct}%)
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={breachMultiplier}
                onChange={(e) => setBreachMultiplier(Number(e.target.value))}
                className="w-full accent-lime-400 cursor-pointer"
                aria-label="Multiplicador de probabilidade de violação"
              />
              <div className="flex justify-between text-[9px] font-mono text-white/35">
                <span>0,5× (Baixo)</span>
                <span>1,0× Base</span>
                <span>2,5× (Crise)</span>
              </div>
            </div>

            {/* WACC Slider */}
            <div className="p-3 rounded bg-white/3 border border-white/10 space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/60 uppercase">Taxa de Desconto (WACC)</span>
                <span className="text-yellow-400 font-bold">{waccPct.toFixed(1)}% a.a.</span>
              </div>
              <input
                type="range"
                min={6.0}
                max={22.0}
                step={0.5}
                value={waccPct}
                onChange={(e) => setWaccPct(Number(e.target.value))}
                className="w-full accent-yellow-400 cursor-pointer"
                aria-label="Taxa WACC anual"
              />
              <div className="flex justify-between text-[9px] font-mono text-white/35">
                <span>6,0%</span>
                <span>12,0% Base</span>
                <span>22,0%</span>
              </div>
            </div>
          </div>

          {/* Live Recalculated Boardroom KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-accent-green/5 border border-accent-green/25">
              <p className="text-[9px] uppercase tracking-widest text-white/50">VPL / NPV (3 Anos)</p>
              <p className="text-lg font-bold font-mono text-accent-green mt-1">
                {formatDynamicMoney(whatIfMetrics.npvBRL)}
              </p>
              <p className="text-[9px] font-mono text-white/45">Descontado a {waccPct.toFixed(1)}% WACC</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-400/5 border border-yellow-400/25">
              <p className="text-[9px] uppercase tracking-widest text-white/50">Payback Dinâmico</p>
              <p className="text-lg font-bold font-mono text-yellow-400 mt-1">
                {whatIfMetrics.paybackMonths} meses
              </p>
              <p className="text-[9px] font-mono text-white/45">Break-even CAPEX + OPEX</p>
            </div>
            <div className="p-3 rounded-lg bg-accent-cyan/5 border border-accent-cyan/25">
              <p className="text-[9px] uppercase tracking-widest text-white/50">ROSI (3 Anos)</p>
              <p className="text-lg font-bold font-mono text-accent-cyan mt-1">
                {whatIfMetrics.rosiPct}%
              </p>
              <p className="text-[9px] font-mono text-white/45">Return on Security Investment</p>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-white/15">
              <p className="text-[9px] uppercase tracking-widest text-white/50">Perda Evitada 3A</p>
              <p className="text-lg font-bold font-mono text-white mt-1">
                {formatDynamicMoney(whatIfMetrics.avoided3YBRL)}
              </p>
              <p className="text-[9px] font-mono text-white/45">
                vs TCO {formatDynamicMoney(whatIfMetrics.adjustedTco3YBRL)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Profit-Protected Attribution Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(summary.profitProtectedAttribution || []).map((item) => (
          <div
            key={item.token}
            className="glass-panel p-4 rounded-lg border border-white/10 flex flex-col justify-between gap-2"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10px] font-mono font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded">
                {item.token}
              </span>
              <span className="text-[9px] font-mono text-white/50">
                MITRE {item.mitreTechniques.join(', ')}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{item.label}</p>
              <div className="flex items-baseline justify-between mt-1.5 font-mono">
                <span className="text-base font-bold text-accent-green">
                  {formatDynamicMoney(item.totalAvoidedBRL)}
                </span>
                <span className="text-[10px] text-white/50">{item.eventCount} bloqueios</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main BI Charts Grid: Cumulative Avoided Loss vs TCO + Asset-Level Risk Matrix */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Chart 1: Cumulative Avoided Loss vs TCO */}
        <div className="glass-panel p-5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan font-bold flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Cumulative Avoided Loss vs. TCO (Live Payback Tracker)
            </h3>
            <span className="text-[10px] font-mono text-yellow-400">
              Payback: {whatIfMetrics.paybackMonths}m
            </span>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={whatIfMetrics.series}>
                <defs>
                  <linearGradient id="biAvoidedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39ff14" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="biTcoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00f2ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
                <XAxis dataKey="label" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#ffffff40"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  unit={` ${unitLabel}`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(val: number) => [`${val.toFixed(2)} ${unitLabel}`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '8px' }} />
                <ReferenceLine
                  x={whatIfMetrics.paybackLabel}
                  stroke="#FFD700"
                  strokeDasharray="3 3"
                  label={{
                    value: `Payback ${whatIfMetrics.paybackMonths}m`,
                    fill: '#FFD700',
                    fontSize: 9,
                    position: 'top',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="avoided"
                  name={`Perda Evitada Acumulada (${unitLabel})`}
                  stroke="#39ff14"
                  fill="url(#biAvoidedGrad)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="tco"
                  name={`TCO Acumulado (${unitLabel})`}
                  stroke="#00f2ff"
                  fill="url(#biTcoGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Asset-Level Risk Concentration Matrix */}
        <div className="glass-panel p-5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Asset-Level Risk Concentration Matrix
            </h3>
            <span className="text-[10px] font-mono text-white/45">
              Freq. Incidentes × Receita Diária ({unitLabel}/dia)
            </span>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis
                  type="number"
                  dataKey="incidentFrequency"
                  name="Incidentes DLP"
                  stroke="#ffffff40"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  label={{
                    value: 'Frequência de Incidentes',
                    position: 'insideBottom',
                    offset: -4,
                    fill: '#ffffff60',
                    fontSize: 9,
                  }}
                />
                <YAxis
                  type="number"
                  dataKey="dailyRevDisplayM"
                  name="Receita Diária em Risco"
                  stroke="#ffffff40"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  unit={` ${unitLabel}`}
                />
                <ZAxis type="number" dataKey="exposureScore" range={[120, 650]} name="Exposure Score" />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3', stroke: '#00f2ff40' }}
                  contentStyle={tooltipStyle}
                  formatter={(value: number, name: string) => {
                    if (name === 'Receita Diária em Risco') return [`${value.toFixed(2)} ${unitLabel}/dia`, name];
                    return [value, name];
                  }}
                  labelFormatter={(_, payload) => {
                    const item = payload && payload[0] && payload[0].payload;
                    return item ? `Ativo: ${item.facilityZone} (${item.deviceCount} XR)` : '';
                  }}
                />
                <Scatter name="Ativos Críticos" data={scatterData}>
                  {scatterData.map((entry, idx) => (
                    <Cell
                      key={entry.facilityZone || idx}
                      fill={
                        entry.compromisedDevices > 0 || entry.avgThreatScore >= 0.75
                          ? '#ff3131'
                          : entry.avgThreatScore >= 0.5
                            ? '#FFD700'
                            : '#00f2ff'
                      }
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Vendor Compliance & Risk Exposure Scorecard Table */}
      <div className="glass-panel p-5 rounded-lg border border-white/10 overflow-x-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan font-bold flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            Vendor Compliance &amp; Risk Exposure Scorecard
          </h3>
          <span className="text-[10px] font-mono text-white/45">
            MDM Compliance · Violações DLP · Exposure-at-Risk
          </span>
        </div>

        <table className="w-full text-[11px] font-mono text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/45 text-[10px] uppercase">
              <th className="py-2 pr-3">Fornecedor</th>
              <th className="py-2 px-3">Acesso</th>
              <th className="py-2 px-3">Nível Risco</th>
              <th className="py-2 px-3 text-right">MDM Compliance</th>
              <th className="py-2 px-3 text-right">Violações DLP</th>
              <th className="py-2 pl-3 text-right">Exposure-at-Risk ({currency})</th>
            </tr>
          </thead>
          <tbody>
            {(summary.vendorScorecard || []).map((v) => (
              <tr key={v.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                <td className="py-2.5 pr-3 font-bold text-white">
                  {v.name}
                  <span className="block text-[9px] text-white/40 font-normal">
                    {v.deviceCount} XR · Contrato {formatDynamicMoney(v.contractValue)}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-white/75">{v.accessLevel}</td>
                <td className="py-2.5 px-3">
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded text-[9px] font-bold uppercase',
                      v.riskLevel === 'CRITICAL'
                        ? 'bg-accent-red/20 text-accent-red'
                        : v.riskLevel === 'HIGH'
                          ? 'bg-orange-500/20 text-orange-400'
                          : 'bg-accent-green/20 text-accent-green'
                    )}
                  >
                    {v.riskLevel} ({v.riskScore})
                  </span>
                </td>
                <td className="py-2.5 px-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full',
                          v.mdmCompliancePct >= 90
                            ? 'bg-accent-green'
                            : v.mdmCompliancePct >= 50
                              ? 'bg-yellow-400'
                              : 'bg-accent-red'
                        )}
                        style={{ width: `${v.mdmCompliancePct}%` }}
                      />
                    </div>
                    <span
                      className={cn(
                        'font-bold',
                        v.mdmCompliancePct < 50 ? 'text-accent-red' : 'text-white'
                      )}
                    >
                      {v.mdmCompliancePct}%
                    </span>
                  </div>
                </td>
                <td className="py-2.5 px-3 text-right text-yellow-400 font-bold">
                  {v.dlpViolations}
                </td>
                <td className="py-2.5 pl-3 text-right text-accent-red font-bold">
                  {formatDynamicMoney(v.exposureAtRiskBRL)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
