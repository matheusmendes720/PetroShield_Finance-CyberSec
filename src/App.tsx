import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  Lock,
  Database,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Globe,
  Cpu,
  Play,
  EyeOff,
  Layers,
  Server,
  ArrowRight,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { ExecutiveBI } from './components/ExecutiveBI';
import {
  ThreatTrendChart,
  ScadaHealthChart,
  OpsThroughputChart,
  CumulativeRoiChart,
  TelemetryCostEfficiencyChart,
  GlobalBreachBenchmarkChart,
} from './components/DashboardCharts';
import { Radar } from './components/Radar';
import { ThreatMap } from './components/ThreatMap';
import { AgentDetailModal } from './components/AgentDetailModal';
import { cn } from './lib/utils';
import {
  PETROSHIELD_MODEL,
  formatCompactMoney,
  formatMoney,
  type CurrencyCode,
  type ScenarioKey,
} from './data/petroshieldModel.generated';
import {
  XR_PROMPT_PRESETS,
  createSimulatedXrThreat,
  getAgentProfiles,
  getExecutiveStats,
  getInitialThreats,
  getScadaHealth24h,
  getVendors,
  isLocalExpressHost,
  safeFetchJson,
  sanitizeXrPrompt,
  type AgentProfile,
  type DataEngineMode,
  type DlpInspectionResult,
  type ThreatRecord,
  type VendorRecord,
} from './lib/dataService';

export type CtoTab = 'finance' | 'business' | 'infra' | 'bi';

export default function App() {
  const [activeTab, setActiveTab] = useState<CtoTab>('finance');
  const [scenario, setScenario] = useState<ScenarioKey>('base');
  const [currency, setCurrency] = useState<CurrencyCode>('BRL');
  const [engineMode, setEngineMode] = useState<DataEngineMode>('verified-model-engine');
  const [selectedAgent, setSelectedAgent] = useState<AgentProfile | null>(null);

  const [vendors, setVendors] = useState<VendorRecord[]>(() => getVendors());
  const [threats, setThreats] = useState<ThreatRecord[]>(() => getInitialThreats());
  const [scadaHealth, setScadaHealth] = useState<Array<Record<string, string | number>>>(() =>
    getScadaHealth24h()
  );
  const [extraBlockedCount, setExtraBlockedCount] = useState(0);
  const [extraAvoidedBRL, setExtraAvoidedBRL] = useState(0);

  const [dlpInput, setDlpInput] = useState<string>(XR_PROMPT_PRESETS[0].prompt);
  const [dlpResult, setDlpResult] = useState<DlpInspectionResult>(() =>
    sanitizeXrPrompt(XR_PROMPT_PRESETS[0].prompt)
  );

  const agents = useMemo(() => getAgentProfiles(), []);
  const stats = useMemo(
    () => getExecutiveStats(scenario, currency, extraBlockedCount, extraAvoidedBRL),
    [scenario, currency, extraBlockedCount, extraAvoidedBRL]
  );

  useEffect(() => {
    let active = true;
    if (!isLocalExpressHost()) return;

    (async () => {
      const health = await safeFetchJson<{ status: string }>('/api/health');
      if (!active || health?.status !== 'ok') return;
      setEngineMode('live-api');

      const remoteHealth = await safeFetchJson<Array<Record<string, string | number>>>(
        '/api/charts/scada-health'
      );
      if (active && remoteHealth && remoteHealth.length > 0) {
        setScadaHealth(remoteHealth);
      }
      if (active) setVendors(getVendors());
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleSimulateThreat = async () => {
    const newThreat = createSimulatedXrThreat();
    setThreats((prev) => [newThreat, ...prev.slice(0, 19)]);
    setExtraBlockedCount((c) => c + 1);
    setExtraAvoidedBRL((v) => v + newThreat.exposureSavedBRL);

    if (engineMode === 'live-api') {
      await safeFetchJson('/api/threats/simulate', { method: 'POST' });
    }
  };

  const handleRunDlpInspection = (promptText = dlpInput) => {
    const res = sanitizeXrPrompt(promptText);
    setDlpInput(promptText);
    setDlpResult(res);

    if (res.leakPrevented) {
      const entry: ThreatRecord = {
        id: `DLP-LIVE-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toISOString(),
        type: 'DLP L7 Sandbox · Prompt XR',
        severity: res.threatScore > 0.85 ? 'critical' : 'warn',
        status: 'Sanitized',
        location: 'Bacia de Campos · P-74',
        assetId: 'P-74',
        lat: -22.38,
        lng: -40.32,
        query: res.sanitized,
        mitreTechnique: res.mitreTechnique,
        exposureSavedBRL: res.estimatedExposureSavedBRL,
        deviceTag: 'PETRO-XR-SANDBOX',
      };
      setThreats((prev) => [entry, ...prev.slice(0, 19)]);
      setExtraBlockedCount((c) => c + 1);
      setExtraAvoidedBRL((v) => v + res.estimatedExposureSavedBRL);
    }
  };

  const handleTerminalDlpTest = (savedBRL: number, sanitizedText: string) => {
    setExtraBlockedCount((c) => c + 1);
    setExtraAvoidedBRL((v) => v + savedBRL);
    setDlpResult(sanitizeXrPrompt(sanitizedText));
  };

  const TabBtn = ({
    id,
    label,
    icon: Icon,
  }: {
    id: CtoTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }) => {
    const active = activeTab === id;
    return (
      <button
        onClick={() => setActiveTab(id)}
        className={cn(
          'px-3.5 py-2 text-[11px] uppercase tracking-wider transition-all relative cursor-pointer flex items-center gap-1.5',
          active ? 'text-accent-cyan font-bold' : 'text-white/50 hover:text-white/80'
        )}
      >
        <Icon className="w-3.5 h-3.5" />
        <span>{label}</span>
        {active && (
          <motion.div
            layoutId="cto-tab-active"
            className="absolute bottom-0 left-2 right-2 h-0.5 bg-accent-cyan shadow-[0_0_10px_#00f2ff]"
          />
        )}
      </button>
    );
  };

  const scData = PETROSHIELD_MODEL.scenarios[scenario];
  const cost = PETROSHIELD_MODEL.costStructure;
  const tel = PETROSHIELD_MODEL.telemetryUnitEconomics;

  return (
    <div className="min-h-screen flex bg-bg-dark circuit-bg selection:bg-accent-cyan/30 relative p-2 md:p-3">
      <div className="absolute inset-0 glow-overlay pointer-events-none z-0" />

      <div className="flex-1 flex flex-col glass-panel rounded-xl border border-glass-border overflow-hidden relative z-10">
        {/* Compact CTO Header (Iframe-Friendly) */}
        <header className="min-h-14 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 px-4 md:px-6 py-2 bg-black/55">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_8px_#39ff14] animate-pulse" />
            <div>
              <h1 className="text-sm md:text-base font-bold tracking-[1.5px] text-white uppercase flex items-center gap-1.5">
                PETROSHIELD <span className="text-white/25">/</span>
                <span className="text-accent-cyan">FINANCE &amp; CTO</span>
              </h1>
              <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                {engineMode === 'live-api'
                  ? 'EXPRESS + LIBSQL LIVE'
                  : 'VERIFIED DATA-SCIENCE MODEL · ZERO MOCK'}
              </p>
            </div>
          </div>

          {/* 3 Executive CTO Tabs */}
          <nav className="flex items-center gap-1 flex-wrap" aria-label="CTO Tabs">
            <TabBtn id="finance" label="1. Financeira & Perdas" icon={TrendingUp} />
            <TabBtn id="business" label="2. Negócio, Cadeia & XR" icon={Layers} />
            <TabBtn id="infra" label="3. Infra IT & Contabilidade" icon={Server} />
            <TabBtn id="bi" label="4. Executive BI & What-If" icon={BarChart3} />
          </nav>

          {/* Scenario & Currency Controls */}
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <div className="flex rounded border border-white/15 overflow-hidden bg-black/40">
              {(['conservative', 'base', 'optimistic'] as ScenarioKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setScenario(key)}
                  className={cn(
                    'px-2 py-1 uppercase transition-colors cursor-pointer',
                    scenario === key
                      ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                      : 'text-white/40 hover:text-white/75'
                  )}
                >
                  {key === 'conservative' ? 'Cons.' : key === 'base' ? 'Base' : 'Otim.'}
                </button>
              ))}
            </div>
            <div className="flex rounded border border-white/15 overflow-hidden bg-black/40">
              {(['BRL', 'USD'] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={cn(
                    'px-2 py-1 uppercase transition-colors cursor-pointer',
                    currency === c
                      ? 'bg-accent-green/20 text-accent-green font-bold'
                      : 'text-white/40 hover:text-white/75'
                  )}
                >
                  {c === 'BRL' ? 'R$' : 'US$'}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Executive Sidebar */}
          <aside className="w-full lg:w-68 border-b lg:border-b-0 lg:border-r border-white/10 p-4 md:p-5 flex flex-col gap-4 bg-black/25 shrink-0">
            <div className="space-y-0.5">
              <span className="text-[9px] uppercase tracking-widest text-white/45">
                Perda Evitada 3A ({stats.scenarioLabel})
              </span>
              <div className="text-2xl font-bold text-white font-mono">
                {formatCompactMoney(stats.avoided3YearsBRL, currency)}
              </div>
              <div className="text-[10px] text-accent-green flex items-center gap-1 font-mono">
                <TrendingUp className="w-3 h-3" /> ROI {stats.roi3Years}× · Payback{' '}
                {stats.paybackMonths}m
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase tracking-widest text-white/45">
                  Risco Fornecedores (10k+)
                </span>
                <span className="text-[9px] font-mono text-white/35">62% vetor</span>
              </div>
              <div className="space-y-2">
                {vendors
                  .filter((v) => v.riskLevel !== 'LOW')
                  .slice(0, 3)
                  .map((vendor) => (
                    <div
                      key={vendor.id}
                      className={cn(
                        'p-2.5 rounded-lg border',
                        vendor.riskLevel === 'CRITICAL'
                          ? 'bg-accent-red/5 border-accent-red/25'
                          : 'bg-orange-500/5 border-orange-500/20'
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-white uppercase">
                          {vendor.name}
                        </span>
                        <span
                          className={cn(
                            'text-[8px] px-1.5 py-0.5 rounded font-bold',
                            vendor.riskLevel === 'CRITICAL'
                              ? 'bg-accent-red/20 text-accent-red'
                              : 'bg-orange-500/20 text-orange-400'
                          )}
                        >
                          {vendor.riskScore}
                        </span>
                      </div>
                      <div className="text-[9px] text-white/50 font-mono flex justify-between mt-0.5">
                        <span>{vendor.contractDisplay}</span>
                        {vendor.isSuspended && (
                          <span className="text-accent-red flex items-center gap-0.5">
                            <AlertTriangle className="w-2.5 h-2.5" /> SUSPENSO
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/3 border-l-2 border-accent-cyan/60 space-y-0.5">
              <span className="text-[9px] uppercase tracking-widest text-white/45">
                Exposição Fechada
              </span>
              <div className="text-lg font-bold text-white font-mono">
                5,91 TB → 4,17 MB
              </div>
              <div className="text-[10px] text-accent-cyan font-mono">
                MTTD 197d (322d BR) → {stats.mttdAxeguardSeconds}s
              </div>
            </div>

            <div className="mt-auto pt-2 border-t border-white/10 text-[9px] font-mono text-white/50 flex justify-between">
              <span>{stats.monthlyThroughputTB} TB/mês</span>
              <span className="text-accent-green">{formatMoney(stats.costPerTbBRL, currency)}/TB</span>
            </div>
          </aside>

          {/* Main 3-Tab CTO Workspace */}
          <main className="flex-1 p-4 md:p-6 overflow-y-auto scrollbar-hide bg-black/10">
            <AnimatePresence mode="wait">
              {/* TAB 1: FINANCEIRA & PERDAS EVITADAS */}
              {activeTab === 'finance' && (
                <motion.div
                  key="finance"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  {/* 6-KPI Strip */}
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
                    {[
                      {
                        label: 'TCO 3 Anos',
                        value: formatCompactMoney(scData.tco3YearsBRL, currency),
                        sub: 'Setup + OPEX 36m',
                        accent: 'text-accent-cyan',
                      },
                      {
                        label: 'Perdas Evitadas 3A',
                        value: formatCompactMoney(stats.avoided3YearsBRL, currency),
                        sub: `EAL ${formatCompactMoney(scData.ealAnnualBRL, currency)}/ano`,
                        accent: 'text-accent-green',
                      },
                      {
                        label: 'Benefício Líquido',
                        value: formatCompactMoney(stats.netBenefit3YearsBRL, currency),
                        sub: 'EAL 3A - TCO 3A',
                        accent: 'text-white',
                      },
                      {
                        label: 'VPL / NPV (12%)',
                        value: formatCompactMoney(scData.npv12PctBRL, currency),
                        sub: 'Fluxo descontado exato',
                        accent: 'text-accent-green',
                      },
                      {
                        label: 'ROI 3A / Exp. Ano 1',
                        value: `${scData.roi3Years}× / ${stats.exposureRoiY1}×`,
                        sub: 'Realizado vs Exposição',
                        accent: 'text-accent-cyan',
                      },
                      {
                        label: 'Payback Base',
                        value: `${scData.paybackMonths} meses`,
                        sub: `${scData.singleIncidentPaybackDays}d em 1 incidente`,
                        accent: 'text-yellow-400',
                      },
                    ].map((kpi) => (
                      <div key={kpi.label} className="glass-panel p-3.5 rounded-lg border-white/10">
                        <p className="text-[9px] uppercase tracking-widest text-white/45">
                          {kpi.label}
                        </p>
                        <p className={cn('text-base md:text-lg font-bold font-mono mt-1', kpi.accent)}>
                          {kpi.value}
                        </p>
                        <p className="text-[9px] text-white/45 font-mono mt-0.5">{kpi.sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* Cumulative ROI Curve + Global Breach Benchmark */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                        <div>
                          <h2 className="text-xs uppercase tracking-widest text-accent-cyan font-bold">
                            Curva Diagnóstica &amp; Prognóstica (36 Meses)
                          </h2>
                          <p className="text-[10px] text-white/50">
                            Perdas Evitadas Acumuladas vs TCO PetroShield vs SIEM Legado
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-accent-green">
                          Break-even: EAL ≥{' '}
                          {formatCompactMoney(
                            PETROSHIELD_MODEL.sensitivity2D.breakevenAnnualEalBRL,
                            currency
                          )}
                          /ano
                        </span>
                      </div>
                      <CumulativeRoiChart scenario={scenario} currency={currency} />
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <h2 className="text-xs uppercase tracking-widest text-accent-cyan font-bold mb-1">
                        Rastro Financeiro Histórico vs Investimento Ano 1
                      </h2>
                      <p className="text-[10px] text-white/45 mb-3">
                        Prejuízos reais verificados (NotPetya, SolarWinds, Norsk Hydro, Campos) vs{' '}
                        {formatCompactMoney(cost.year1TotalCashOutlayBRL, currency)}
                      </p>
                      <GlobalBreachBenchmarkChart currency={currency} />
                    </div>
                  </div>

                  {/* Sensitivity 2D Matrix + Incident Prevention Ledger */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5 overflow-x-auto">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-2 font-bold">
                        Matriz 2D de Sensibilidade (Frequência F × Custo do Incidente C)
                      </h3>
                      <table className="w-full text-[10px] font-mono text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-white/45">
                            <th className="py-1.5 pr-2">F \ C</th>
                            {PETROSHIELD_MODEL.sensitivity2D.incidentCostsBRL.map((c) => (
                              <th key={c} className="py-1.5 px-2 text-right">
                                {formatCompactMoney(c, currency)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {PETROSHIELD_MODEL.sensitivity2D.matrix.map((row, idx) => (
                            <tr key={idx} className="border-b border-white/5">
                              <td className="py-1.5 pr-2 text-accent-cyan font-bold">
                                {row[0].f}/ano
                              </td>
                              {row.map((cell) => (
                                <td
                                  key={`${cell.f}-${cell.cBRL}`}
                                  className={cn(
                                    'py-1.5 px-2 text-right font-bold',
                                    cell.profitable ? 'text-accent-green' : 'text-accent-red'
                                  )}
                                >
                                  {cell.roi3Years}×
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="text-[9px] text-white/50 mt-2">
                        {PETROSHIELD_MODEL.sensitivity2D.academicNote}
                      </p>
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-white/5 space-y-2.5 max-h-[265px] overflow-y-auto scrollbar-hide">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan font-bold">
                        Como Cada Empresa Global Teria Evitado o Ataque
                      </h3>
                      {PETROSHIELD_MODEL.historicalBreaches.slice(0, 5).map((b) => (
                        <div key={b.id} className="p-2.5 rounded bg-white/3 border border-white/10">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="font-bold text-white">
                              {b.company} ({b.year}) · <span className="text-accent-red">{b.actor}</span>
                            </span>
                            <span className="font-mono text-accent-green">{b.costRangeUSDM}</span>
                          </div>
                          <p className="text-[10px] text-white/65 mt-1">{b.howPrevented}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: NEGÓCIO, CADEIA DE VALOR & XR */}
              {activeTab === 'business' && (
                <motion.div
                  key="business"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  {/* Value Chain Logistics Banner */}
                  <div className="glass-panel p-4 rounded-lg border-accent-cyan/25">
                    <p className="text-[9px] uppercase tracking-widest text-accent-cyan font-mono mb-2.5">
                      Cadeia de Valor &amp; Logística End-to-End (Do Fornecedor ao SOC Agêntico)
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-[10px] font-mono">
                      {[
                        { step: '1. VPN Terceiros', desc: '10k+ fornecedores · OAuth2 + TPM 2.0' },
                        { step: '2. Rede IT / OT', desc: 'Campos P-74 · Santos P-93 · REPLAN · REDUC' },
                        { step: '3. 180 Óculos XR', desc: 'HoloLens 2 · RealWear · Quest 3 · ML2' },
                        { step: '4. Proxy DLP L7', desc: 'FastAPI + NLP · Mascara em 14ms' },
                        { step: '5. SOC Agêntico', desc: '6 Agentes LangGraph · Corte em 12s' },
                      ].map((item, i) => (
                        <div
                          key={item.step}
                          className="p-2.5 rounded bg-white/3 border border-white/10 flex flex-col justify-between"
                        >
                          <span className="font-bold text-accent-green flex items-center justify-between">
                            {item.step}
                            {i < 4 && <ArrowRight className="w-3 h-3 text-white/30 hidden md:inline" />}
                          </span>
                          <span className="text-white/60 text-[9px] mt-1">{item.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Live L7 DLP Sandbox */}
                  <div className="glass-panel p-5 rounded-lg border-accent-cyan/30 space-y-3">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <h2 className="text-xs uppercase tracking-widest text-accent-cyan font-bold flex items-center gap-2">
                        <EyeOff className="w-4 h-4" /> Sandbox Ao Vivo · Proxy DLP Camada 7 (Óculos XR)
                      </h2>
                      <div className="flex flex-wrap gap-1.5">
                        {XR_PROMPT_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            onClick={() => handleRunDlpInspection(preset.prompt)}
                            className="px-2.5 py-1 rounded bg-white/5 hover:bg-accent-cyan/15 border border-white/15 text-[10px] font-mono text-white/80 cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-2.5">
                      <input
                        type="text"
                        value={dlpInput}
                        onChange={(e) => setDlpInput(e.target.value)}
                        className="flex-1 bg-black/60 border border-white/15 rounded px-3.5 py-2 text-xs font-mono text-white outline-none focus:border-accent-cyan"
                        placeholder="Digite um comando ou prompt de voz XR..."
                      />
                      <button
                        onClick={() => handleRunDlpInspection(dlpInput)}
                        className="px-4 py-2 rounded bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/50 text-accent-cyan text-xs font-mono uppercase font-bold cursor-pointer"
                      >
                        Inspecionar L7
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 rounded bg-accent-red/5 border border-accent-red/25">
                        <span className="text-[9px] uppercase tracking-widest text-accent-red font-mono block">
                          Prompt Bruto (Óculos XR)
                        </span>
                        <p className="text-xs font-mono text-white/90 mt-1 break-words">
                          {dlpResult.original}
                        </p>
                      </div>
                      <div className="p-3 rounded bg-accent-green/5 border border-accent-green/25">
                        <div className="flex justify-between text-[9px] font-mono">
                          <span className="uppercase tracking-widest text-accent-green">
                            Saída Sanitizada (Enclave Privado)
                          </span>
                          <span className="text-accent-cyan">
                            {dlpResult.redactionCount} máscaras ·{' '}
                            {formatCompactMoney(dlpResult.estimatedExposureSavedBRL, currency)} salvo
                          </span>
                        </div>
                        <p className="text-xs font-mono text-accent-green mt-1 break-words">
                          {dlpResult.sanitized}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Offline Geo Map + Radar + Live Feed */}
                  <ThreatMap
                    threats={threats}
                    currency={currency}
                    onSimulate={handleSimulateThreat}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                          Feed de Interceptações
                        </span>
                        <button
                          onClick={handleSimulateThreat}
                          className="px-2 py-1 rounded bg-accent-red/15 border border-accent-red/40 text-accent-red text-[9px] font-mono uppercase flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-2.5 h-2.5" /> Simular
                        </button>
                      </div>
                      <div className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-hide">
                        {threats.slice(0, 5).map((t) => (
                          <div key={t.id} className="p-2.5 rounded bg-white/3 border border-white/10 text-[10px]">
                            <div className="flex justify-between font-mono text-white/50">
                              <span>{t.location}</span>
                              <span className="text-accent-green">
                                +{formatCompactMoney(t.exposureSavedBRL, currency)}
                              </span>
                            </div>
                            <p className="text-white/90 font-semibold mt-0.5">{t.type}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-panel rounded-lg border-white/5 overflow-hidden relative min-h-[240px]">
                      <div className="absolute top-4 left-4 z-10 text-[10px] uppercase tracking-widest text-accent-cyan">
                        SCADA Defensive Grid
                      </div>
                      <Radar />
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <h3 className="text-[10px] uppercase tracking-widest text-accent-cyan mb-3">
                        6 Agentes LangGraph (Auditar)
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {agents.map((ag) => (
                          <button
                            key={ag.id}
                            onClick={() => setSelectedAgent(ag)}
                            className="p-2.5 rounded bg-white/3 border border-white/10 hover:border-accent-cyan/50 text-left cursor-pointer"
                          >
                            <div className="flex items-center justify-between">
                              <Cpu className="w-3.5 h-3.5 text-accent-cyan" />
                              <span className="text-[8px] font-mono text-accent-green">{ag.latencyMs}ms</span>
                            </div>
                            <p className="text-[10px] font-bold text-white font-mono mt-1 truncate">
                              {ag.label}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <h3 className="text-[10px] uppercase tracking-widest text-accent-cyan mb-3">
                        Integridade SCADA Petrobras (24h)
                      </h3>
                      <ScadaHealthChart data={scadaHealth} />
                    </div>
                    <Terminal
                      scenario={scenario}
                      currency={currency}
                      latestThreat={threats[0]}
                      onDlpTestExecuted={handleTerminalDlpTest}
                    />
                  </div>
                </motion.div>
              )}

              {/* TAB 3: INFRA IT & CONTABILIDADE DE SERVIÇOS */}
              {activeTab === 'infra' && (
                <motion.div
                  key="infra"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  {/* Unit Economics Header Strip */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="glass-panel p-4 rounded-lg border-white/10">
                      <p className="text-[9px] uppercase tracking-widest text-white/45">
                        Throughput Monitorado
                      </p>
                      <p className="text-xl font-bold text-accent-cyan font-mono mt-1">
                        {tel.combinedThroughput.monthlyTB} TB/mês
                      </p>
                      <p className="text-[9px] text-white/50 font-mono">
                        {tel.combinedThroughput.annualTB} TB/ano · {tel.combinedThroughput.sustainedMBps} MB/s
                      </p>
                    </div>
                    <div className="glass-panel p-4 rounded-lg border-white/10">
                      <p className="text-[9px] uppercase tracking-widest text-white/45">
                        Custo Unitário por TB
                      </p>
                      <p className="text-xl font-bold text-accent-green font-mono mt-1">
                        {formatMoney(tel.unitEconomics.axeguardCostPerTbBRL, currency)}/TB
                      </p>
                      <p className="text-[9px] text-accent-green font-mono">
                        -{tel.unitEconomics.costPerTbReductionPct}% vs SIEM legado
                      </p>
                    </div>
                    <div className="glass-panel p-4 rounded-lg border-white/10">
                      <p className="text-[9px] uppercase tracking-widest text-white/45">
                        OPEX Marginal / Óculos XR
                      </p>
                      <p className="text-xl font-bold text-white font-mono mt-1">
                        {formatMoney(tel.unitEconomics.xrDirectMonthlyOpexPerDeviceBRL, currency)}/mês
                      </p>
                      <p className="text-[9px] text-white/50 font-mono">
                        {tel.xrFleetTotalUnits} wearables XR ativos
                      </p>
                    </div>
                    <div className="glass-panel p-4 rounded-lg border-white/10">
                      <p className="text-[9px] uppercase tracking-widest text-white/45">
                        Retorno sobre OPEX (3A)
                      </p>
                      <p className="text-xl font-bold text-yellow-400 font-mono mt-1">
                        {scData.avoidedLossPerInfraOpex}×
                      </p>
                      <p className="text-[9px] text-white/50 font-mono">
                        Deploy completo em 90 dias
                      </p>
                    </div>
                  </div>

                  {/* Accounting Tables: Setup Year 0 + Monthly Recurring */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5 space-y-3">
                      <div className="flex justify-between items-center">
                        <h2 className="text-xs uppercase tracking-widest text-accent-cyan font-bold">
                          Contabilidade Setup Ano 0 (Único)
                        </h2>
                        <span className="font-mono text-xs font-bold text-white">
                          {formatMoney(cost.setupYear0BRL, currency)}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {cost.setupItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center text-[11px] py-1.5 border-b border-white/5"
                          >
                            <span className="text-white/75 pr-3">{item.label}</span>
                            <span className="font-mono text-accent-cyan shrink-0">
                              {formatMoney(item.brl, currency)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-white/5 space-y-3">
                      <div className="flex justify-between items-center">
                        <h2 className="text-xs uppercase tracking-widest text-accent-green font-bold">
                          Contabilidade Mensal OPEX (Ano 1)
                        </h2>
                        <span className="font-mono text-xs font-bold text-accent-green">
                          {formatMoney(cost.recurringMonthlyYear1BRL, currency)}/mês
                        </span>
                      </div>
                      <div className="space-y-2">
                        {cost.recurringMonthlyItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center text-[11px] py-1.5 border-b border-white/5"
                          >
                            <span className="text-white/75 pr-3">{item.label}</span>
                            <span className="font-mono text-accent-green shrink-0">
                              {formatMoney(item.brlPerMonth, currency)}/mês
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Telemetry Breakdown + Throughput vs Neutralization */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-3 font-bold">
                        Volume por Setor Crítico &amp; Frota XR (43,92 TB/mês)
                      </h3>
                      <TelemetryCostEfficiencyChart />
                    </div>
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-3 font-bold">
                        Telemetria Mensal vs Ameaças Bloqueadas (Ano 1)
                      </h3>
                      <OpsThroughputChart scenario={scenario} />
                    </div>
                  </div>

                  {/* Competitor Comparison + 90-Day Pilot Roadmap Bridge */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5 overflow-x-auto">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-3 font-bold">
                        Comparativo de Stack Real vs Mercado
                      </h3>
                      <table className="w-full text-[10px] font-mono text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-white/45">
                            <th className="py-1.5">Alternativa</th>
                            <th className="py-1.5 text-right">Custo Ano 1</th>
                            <th className="py-1.5 text-right">Deploy</th>
                            <th className="py-1.5 pl-3">Diferencial / Lacuna</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cost.legacyBenchmarks.map((b) => (
                            <tr
                              key={b.id}
                              className={cn(
                                'border-b border-white/5',
                                b.id === 'axeguard_enterprise' && 'bg-accent-green/10'
                              )}
                            >
                              <td className="py-2 font-bold text-white">{b.name}</td>
                              <td className="py-2 text-right text-accent-cyan">
                                {formatCompactMoney(b.annualCostBRL, currency)}
                              </td>
                              <td className="py-2 text-right">{b.deployDays}d</td>
                              <td className="py-2 pl-3 text-white/65">{b.gap}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-accent-green/25 space-y-3">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-green font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Ponte Executiva · Roadmap Piloto 90 Dias
                      </h3>
                      <div className="grid grid-cols-2 gap-2.5 text-[10px]">
                        {[
                          { phase: 'Dias 01–30 · Diagnóstico', text: 'Threat model P-74/P-93, SBOM XR e baseline MTTD.' },
                          { phase: 'Dias 31–60 · Setup COTS', text: 'MDM Kiosk, OAuth2+TPM 2.0, Proxy DLP L7 e VNet.' },
                          { phase: 'Dias 61–75 · Operação', text: '6 Agentes LangGraph ativos e auditoria LGPD/ANP.' },
                          { phase: 'Dias 76–90 · Escala', text: 'Medição ROI 6,4× e expansão para demais refinarias.' },
                        ].map((r) => (
                          <div key={r.phase} className="p-3 rounded bg-white/3 border border-white/10">
                            <p className="font-bold text-accent-cyan font-mono">{r.phase}</p>
                            <p className="text-white/70 mt-1">{r.text}</p>
                          </div>
                        ))}
                      </div>
                      <ThreatTrendChart scenario={scenario} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: EXECUTIVE BI & RISK-FINANCE ANALYTICS */}
              {activeTab === 'bi' && (
                <motion.div
                  key="bi"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ExecutiveBI
                    currency={currency}
                    engineMode={engineMode}
                    refreshTrigger={extraBlockedCount}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      <AgentDetailModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
    </div>
  );
}
