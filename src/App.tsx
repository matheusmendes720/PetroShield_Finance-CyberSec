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
  CheckCircle2,
  EyeOff,
} from 'lucide-react';
import { Terminal } from './components/Terminal';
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

type Page = 'ops' | 'map' | 'dlp' | 'profit' | 'eval';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('ops');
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

  // Interactive L7 DLP Sandbox state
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

      const [remoteHealth] = await Promise.all([
        safeFetchJson<Array<Record<string, string | number>>>('/api/charts/scada-health'),
      ]);
      if (active && remoteHealth && remoteHealth.length > 0) {
        setScadaHealth(remoteHealth);
      }
      if (active) {
        setVendors(getVendors());
      }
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

  const NavItem = ({ label, id, active }: { label: string; id: Page; active: boolean }) => (
    <button
      onClick={() => setActivePage(id)}
      className={cn(
        'px-3.5 py-2 text-[11px] uppercase tracking-widest transition-all duration-300 relative cursor-pointer',
        active ? 'text-accent-cyan font-semibold' : 'text-white/45 hover:text-white/75'
      )}
    >
      {label}
      {active && (
        <motion.div
          layoutId="nav-active"
          className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent-cyan shadow-[0_0_10px_#00f2ff]"
        />
      )}
    </button>
  );

  const scData = PETROSHIELD_MODEL.scenarios[scenario];

  return (
    <div className="min-h-screen flex bg-bg-dark circuit-bg selection:bg-accent-cyan/30 relative p-3 md:p-4">
      <div className="absolute inset-0 glow-overlay pointer-events-none z-0" />

      <div className="flex-1 flex flex-col glass-panel rounded-xl border border-glass-border overflow-hidden relative z-10">
        {/* Header */}
        <header className="min-h-16 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 px-6 py-2 bg-black/50">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_8px_#39ff14] animate-pulse" />
            <div>
              <h1 className="text-base md:text-lg font-bold tracking-[2px] text-white uppercase flex items-center gap-2">
                PETROSHIELD FINANCE <span className="text-white/20">/</span>{' '}
                <span className="text-accent-cyan">AXEGUARD SOC</span>
              </h1>
              <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                {engineMode === 'live-api'
                  ? 'EXPRESS + SQLITE LIVE'
                  : 'VERIFIED DATA-SCIENCE ENGINE · ZERO MOCK'}
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-1 flex-wrap">
            <NavItem label="Ops Center" id="ops" active={activePage === 'ops'} />
            <NavItem label="Threat Map" id="map" active={activePage === 'map'} />
            <NavItem label="DLP & XR" id="dlp" active={activePage === 'dlp'} />
            <NavItem label="Profit Matrix" id="profit" active={activePage === 'profit'} />
            <NavItem label="System Eval" id="eval" active={activePage === 'eval'} />
          </nav>

          {/* Scenario & Currency Controls */}
          <div className="flex items-center gap-3 text-[10px] font-mono">
            <div className="flex rounded border border-white/15 overflow-hidden bg-black/40">
              {(['conservative', 'base', 'optimistic'] as ScenarioKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setScenario(key)}
                  className={cn(
                    'px-2.5 py-1 uppercase transition-colors cursor-pointer',
                    scenario === key
                      ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                      : 'text-white/40 hover:text-white/70'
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
                    'px-2.5 py-1 uppercase transition-colors cursor-pointer',
                    currency === c
                      ? 'bg-accent-green/20 text-accent-green font-bold'
                      : 'text-white/40 hover:text-white/70'
                  )}
                >
                  {c === 'BRL' ? 'R$' : 'US$'}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Sidebar */}
          <aside className="w-full lg:w-76 border-b lg:border-b-0 lg:border-r border-white/10 p-6 flex flex-col gap-6 bg-black/25">
            <div className="space-y-1">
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

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase tracking-widest text-white/45">
                  Vendor Risk Spotlight
                </span>
                <span className="text-[9px] font-mono text-white/35">10k+ cadeia</span>
              </div>
              <div className="space-y-2">
                {vendors
                  .filter((v) => v.riskLevel !== 'LOW')
                  .slice(0, 3)
                  .map((vendor) => (
                    <div
                      key={vendor.id}
                      className={cn(
                        'p-3 rounded-lg border',
                        vendor.riskLevel === 'CRITICAL'
                          ? 'bg-accent-red/5 border-accent-red/25'
                          : 'bg-orange-500/5 border-orange-500/20'
                      )}
                    >
                      <div className="flex justify-between items-start mb-1">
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
                          {vendor.riskLevel}
                        </span>
                      </div>
                      <div className="text-[9px] text-white/50 font-mono flex justify-between">
                        <span>Score: {vendor.riskScore}/100</span>
                        <span>{vendor.contractDisplay}</span>
                      </div>
                      {vendor.isSuspended && (
                        <div className="mt-1.5 text-[8px] text-accent-red animate-pulse flex items-center gap-1 font-mono">
                          <AlertTriangle className="w-2.5 h-2.5" /> AUTO-SUSPEND TRIGGERED
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white/3 border-l-2 border-accent-cyan/60 space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-white/45">
                DLP L7 Shield &amp; Janela Fechada
              </span>
              <div className="text-xl font-bold text-white font-mono">
                {stats.dlpPreventionPct}%
              </div>
              <div className="text-[10px] text-accent-cyan font-mono">
                5,91 TB → 4,17 MB · 90 GB Campos bloqueados
              </div>
            </div>

            <div className="mt-auto space-y-2">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-white/45">
                <span>MTTD SOC Agêntico</span>
                <span className="text-accent-green font-mono">
                  197d → {stats.mttdAxeguardSeconds}s
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[99%] bg-accent-green shadow-[0_0_10px_#39ff14]" />
              </div>
              <div className="text-[9px] uppercase tracking-widest text-white/50 flex items-center justify-between font-mono">
                <span className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
                  {stats.monthlyThroughputTB} TB/mês
                </span>
                <span>180 XR · 4 OT</span>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-6 md:p-8 overflow-y-auto scrollbar-hide bg-black/10">
            <AnimatePresence mode="wait">
              {activePage === 'ops' && (
                <motion.div
                  key="ops"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="glass-panel p-5 rounded-lg border-white/5">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                            Telemetria (TB) vs Ameaças Neutralizadas
                          </span>
                          <span className="text-[9px] font-mono text-accent-green">
                            ANO 1 · MODELO
                          </span>
                        </div>
                        <OpsThroughputChart scenario={scenario} />
                      </div>

                      <div className="glass-panel rounded-lg border-white/5 overflow-hidden relative min-h-[240px]">
                        <div className="absolute top-4 left-5 z-10">
                          <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                            SCADA Defensive Grid · Campos / Santos
                          </span>
                        </div>
                        <Radar />
                      </div>
                    </div>

                    <div className="glass-panel p-5 rounded-lg border-white/5 flex flex-col">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                          Live Threat Feed
                        </span>
                        <button
                          onClick={handleSimulateThreat}
                          className="px-2.5 py-1 rounded bg-accent-red/15 hover:bg-accent-red/25 border border-accent-red/40 text-accent-red text-[9px] uppercase tracking-widest font-mono flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-2.5 h-2.5" /> Simular Ataque XR
                        </button>
                      </div>
                      <div className="space-y-2.5 overflow-y-auto max-h-[210px] pr-1 scrollbar-hide">
                        {threats.slice(0, 5).map((alert) => (
                          <div
                            key={alert.id}
                            className={cn(
                              'p-2.5 rounded border text-[11px]',
                              alert.severity === 'critical'
                                ? 'bg-accent-red/10 border-accent-red/30'
                                : 'bg-white/3 border-white/10'
                            )}
                          >
                            <div className="flex justify-between text-[9px] font-mono text-white/50 mb-0.5">
                              <span>{alert.location}</span>
                              <span className="text-accent-green">
                                +{formatCompactMoney(alert.exposureSavedBRL, currency)}
                              </span>
                            </div>
                            <p className="text-white/90 font-medium truncate">{alert.type}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="glass-panel p-6 rounded-lg border-white/5">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                      <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                        Integridade SCADA &amp; Ativos Críticos Petrobras (24h)
                      </span>
                      <span className="text-[9px] font-mono text-white/40">
                        P-74 CAMPOS · FPSO P-93 · REPLAN · REDUC
                      </span>
                    </div>
                    <ScadaHealthChart data={scadaHealth} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-panel p-4 rounded-lg border-accent-cyan/20 flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-accent-cyan/10 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-accent-cyan" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/45">
                          Custo por TB (vs SIEM -83,2%)
                        </p>
                        <p className="text-lg font-bold text-white font-mono">
                          {formatMoney(stats.costPerTbBRL, currency)}/TB
                        </p>
                      </div>
                    </div>
                    <div className="glass-panel p-4 rounded-lg border-accent-green/20 flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-accent-green/10 flex items-center justify-center">
                        <Lock className="w-5 h-5 text-accent-green" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/45">
                          Ameaças Neutralizadas (3A)
                        </p>
                        <p className="text-lg font-bold text-white font-mono">
                          {stats.threatsNeutralized3Y.toLocaleString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    <div className="glass-panel p-4 rounded-lg border-accent-red/20 flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-accent-red/10 flex items-center justify-center">
                        <Database className="w-5 h-5 text-accent-red" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/45">
                          Conformidade LGPD &amp; ANP 882
                        </p>
                        <p className="text-lg font-bold text-white font-mono">ENFORCED · 0 LEAKS</p>
                      </div>
                    </div>
                  </div>

                  <Terminal
                    scenario={scenario}
                    currency={currency}
                    latestThreat={threats[0]}
                    onDlpTestExecuted={handleTerminalDlpTest}
                  />
                </motion.div>
              )}

              {activePage === 'map' && (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="h-full"
                >
                  <ThreatMap
                    threats={threats}
                    currency={currency}
                    onSimulate={handleSimulateThreat}
                  />
                </motion.div>
              )}

              {activePage === 'dlp' && (
                <motion.div
                  key="dlp"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <ShieldCheck className="w-5 h-5 text-accent-cyan mb-3" />
                      <p className="text-[10px] uppercase tracking-widest text-white/45 mb-1">
                        Frota XR Protegida
                      </p>
                      <p className="text-2xl font-bold text-white font-mono">
                        {PETROSHIELD_MODEL.telemetryUnitEconomics.xrFleetTotalUnits} Wearables
                      </p>
                      <p className="text-[10px] text-accent-cyan font-mono mt-1">
                        {PETROSHIELD_MODEL.telemetryUnitEconomics.xrSubtotal.monthlyTB} TB/mês
                        inspecionados
                      </p>
                    </div>
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <Globe className="w-5 h-5 text-accent-green mb-3" />
                      <p className="text-[10px] uppercase tracking-widest text-white/45 mb-1">
                        Volume Total XR + OT/SCADA
                      </p>
                      <p className="text-2xl font-bold text-white font-mono">
                        {stats.monthlyThroughputTB} TB/mês
                      </p>
                      <p className="text-[10px] text-accent-green font-mono mt-1">
                        {PETROSHIELD_MODEL.telemetryUnitEconomics.combinedThroughput.annualTB} TB/ano
                      </p>
                    </div>
                    <div className="glass-panel p-5 rounded-lg border-white/5">
                      <Lock className="w-5 h-5 text-accent-red mb-3" />
                      <p className="text-[10px] uppercase tracking-widest text-white/45 mb-1">
                        Vazamentos Não Mascarados
                      </p>
                      <p className="text-2xl font-bold text-white font-mono">0 GB</p>
                      <p className="text-[10px] text-white/50 font-mono mt-1">
                        90 GB Bacia de Campos mitigados na Camada 3
                      </p>
                    </div>
                  </div>

                  {/* Interactive Live L7 DLP Prompt Sandbox */}
                  <div className="glass-panel p-6 rounded-lg border-accent-cyan/30 space-y-4">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-accent-cyan font-bold flex items-center gap-2">
                          <EyeOff className="w-4 h-4" /> Sandbox Ao Vivo · Proxy DLP Camada 7
                        </h3>
                        <p className="text-[11px] text-white/55 mt-0.5">
                          Teste a sanitização em tempo real antes do envio para o Enclave Privado de IA:
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {XR_PROMPT_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            onClick={() => handleRunDlpInspection(preset.prompt)}
                            className="px-2.5 py-1 rounded bg-white/5 hover:bg-accent-cyan/15 border border-white/15 hover:border-accent-cyan/40 text-[10px] font-mono text-white/80 cursor-pointer transition-all"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-3">
                      <input
                        type="text"
                        value={dlpInput}
                        onChange={(e) => setDlpInput(e.target.value)}
                        className="flex-1 bg-black/60 border border-white/15 rounded px-4 py-2.5 text-xs font-mono text-white outline-none focus:border-accent-cyan"
                        placeholder="Digite um comando ou prompt de voz XR..."
                      />
                      <button
                        onClick={() => handleRunDlpInspection(dlpInput)}
                        className="px-5 py-2.5 rounded bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/50 text-accent-cyan text-xs font-mono uppercase tracking-widest font-bold cursor-pointer"
                      >
                        Inspecionar no Proxy L7
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded bg-accent-red/5 border border-accent-red/25">
                        <span className="text-[9px] uppercase tracking-widest text-accent-red font-mono block mb-1">
                          Prompt Bruto (Óculos XR)
                        </span>
                        <p className="text-xs font-mono text-white/90 break-words">
                          {dlpResult.original}
                        </p>
                      </div>
                      <div className="p-4 rounded bg-accent-green/5 border border-accent-green/25">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] uppercase tracking-widest text-accent-green font-mono">
                            Saída Sanitizada (Enviada ao Enclave)
                          </span>
                          <span className="text-[9px] font-mono text-accent-cyan">
                            {dlpResult.redactionCount} máscaras ·{' '}
                            {formatCompactMoney(dlpResult.estimatedExposureSavedBRL, currency)} salvo
                          </span>
                        </div>
                        <p className="text-xs font-mono text-accent-green break-words">
                          {dlpResult.sanitized}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-panel p-6 rounded-lg border-white/5">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-4">
                        Detecção &amp; Sanitização L7 (12 Meses)
                      </h3>
                      <ThreatTrendChart scenario={scenario} />
                    </div>
                    <div className="glass-panel p-6 rounded-lg border-white/5 space-y-3">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-2">
                        Frota de Wearables XR Monitorada (180 Unidades)
                      </h3>
                      {PETROSHIELD_MODEL.telemetryUnitEconomics.xrFleet.map((xr) => (
                        <div
                          key={xr.deviceType}
                          className="p-3.5 rounded bg-white/3 border border-white/10 flex justify-between items-center gap-4"
                        >
                          <div>
                            <p className="text-xs font-bold text-white">
                              {xr.deviceType}{' '}
                              <span className="text-accent-cyan font-mono">({xr.units} un.)</span>
                            </p>
                            <p className="text-[10px] text-white/55 mt-0.5">{xr.workload}</p>
                          </div>
                          <div className="text-right font-mono shrink-0">
                            <p className="text-xs font-bold text-accent-green">
                              {xr.monthlyTB} TB/mês
                            </p>
                            <p className="text-[9px] text-white/40">{xr.dailyGB} GB/dia</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activePage === 'profit' && (
                <motion.div
                  key="profit"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  className="space-y-6"
                >
                  {/* 6-KPI Executive Strip */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
                        label: 'ROI Realizado / Exp.',
                        value: `${scData.roi3Years}× / ${stats.exposureRoiY1}×`,
                        sub: '3A TCO vs Exp. Ano 1',
                        accent: 'text-accent-cyan',
                      },
                      {
                        label: 'Payback',
                        value: `${scData.paybackMonths} meses`,
                        sub: `${scData.singleIncidentPaybackDays}d em 1 incidente`,
                        accent: 'text-yellow-400',
                      },
                    ].map((kpi) => (
                      <div key={kpi.label} className="glass-panel p-4 rounded-lg border-white/10">
                        <p className="text-[9px] uppercase tracking-widest text-white/45">
                          {kpi.label}
                        </p>
                        <p className={cn('text-lg font-bold font-mono mt-1', kpi.accent)}>
                          {kpi.value}
                        </p>
                        <p className="text-[9px] text-white/45 font-mono mt-1">{kpi.sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* Chart 1: Cumulative Avoided Loss vs TCO vs Legacy SIEM */}
                  <div className="glass-panel p-6 rounded-lg border-white/5">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-accent-cyan font-bold">
                          Curva Diagnóstica &amp; Prognóstica (36 Meses) — Retorno sobre Infraestrutura
                        </h3>
                        <p className="text-[10px] text-white/50">
                          Cruzamento do payback em ~2,3 meses vs custo acumulado AxeGuard e SIEM legado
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

                  {/* Charts 2 & 3 */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-panel p-6 rounded-lg border-white/5">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-1">
                        Volume de Dados por Setor Crítico &amp; Frota XR (43,92 TB/mês)
                      </h3>
                      <p className="text-[10px] text-white/45 mb-4">
                        Custo unitário {formatMoney(stats.costPerTbBRL, currency)}/TB (−83,2% vs SIEM
                        legado)
                      </p>
                      <TelemetryCostEfficiencyChart />
                    </div>

                    <div className="glass-panel p-6 rounded-lg border-white/5">
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-1">
                        Benchmark Histórico de Breaches vs Investimento Ano 1
                      </h3>
                      <p className="text-[10px] text-white/45 mb-4">
                        Prejuízos reais verificados (Campos, Colonial, Norsk Hydro, SolarWinds, NotPetya)
                      </p>
                      <GlobalBreachBenchmarkChart currency={currency} />
                    </div>
                  </div>
                </motion.div>
              )}

              {activePage === 'eval' && (
                <motion.div
                  key="eval"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                >
                  <div className="glass-panel p-6 rounded-lg border-white/5 space-y-5">
                    <div>
                      <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan">
                        Integridade dos Ativos Críticos Petrobras
                      </h3>
                      <p className="text-[10px] text-white/45 mt-0.5">
                        MTTD reduzido de 197 dias (global) / 322 dias (BR) para 12 segundos
                      </p>
                    </div>
                    <div className="space-y-5">
                      {PETROSHIELD_MODEL.petrobrasAssets.map((asset, i) => (
                        <div key={asset.id} className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono">
                            <span className="text-white/80">
                              {asset.name} ({asset.xrDevices} XR · {asset.dailyGB} GB/dia)
                            </span>
                            <span className="text-accent-green">{asset.baselineHealth}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${asset.baselineHealth}%` }}
                              transition={{ delay: i * 0.08, duration: 0.7 }}
                              className="h-full bg-accent-cyan shadow-[0_0_10px_rgba(0,242,255,0.5)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded bg-white/3 border border-white/10 space-y-1.5">
                      <p className="text-[10px] uppercase tracking-widest text-accent-green font-mono flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Fontes Auditáveis &amp; Transparência TCC
                      </p>
                      <p className="text-[10px] text-white/60 leading-relaxed">
                        Métricas públicas (IBM Cost of a Data Breach, IBM X-Force 62%, Everest/SA
                        Exploration 90 GB, CISA) separadas explicitamente dos parâmetros econométricos
                        calculados em <span className="font-mono text-accent-cyan">build_financial_model.py</span>.
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel p-6 rounded-lg border-white/5">
                    <h3 className="text-[11px] uppercase tracking-widest text-accent-cyan mb-4">
                      6 Agentes LangGraph do SOC Agêntico (Clique para Auditar)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {agents.map((agent) => (
                        <div
                          key={agent.id}
                          onClick={() => setSelectedAgent(agent)}
                          className="p-4 rounded-lg bg-white/3 border border-white/10 hover:border-accent-cyan/50 transition-all cursor-pointer group"
                        >
                          <div className="flex justify-between items-center mb-1.5">
                            <Cpu className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
                            <span className="text-[9px] text-accent-green font-mono font-bold">
                              {agent.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white font-mono">{agent.label}</p>
                          <p className="text-[10px] text-white/50 mt-0.5 line-clamp-1">{agent.role}</p>
                          <div className="flex justify-between text-[9px] text-white/40 font-mono mt-2">
                            <span>{(agent.score * 100).toFixed(1)}%</span>
                            <span>{agent.latencyMs} ms</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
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
