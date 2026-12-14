import {
  PETROSHIELD_MODEL,
  type CurrencyCode,
  type ScenarioKey,
} from '../data/petroshieldModel.generated';

export type DataEngineMode = 'live-api' | 'verified-model-engine';

export interface ThreatRecord {
  id: string;
  timestamp: string;
  type: string;
  severity: 'critical' | 'warn' | 'info';
  status: 'Blocked' | 'Sanitized';
  location: string;
  assetId: string;
  lat: number;
  lng: number;
  query: string;
  mitreTechnique: string;
  exposureSavedBRL: number;
  deviceTag: string;
}

export interface VendorRecord {
  id: string;
  name: string;
  service: string;
  contractValueBRL: number;
  contractDisplay: string;
  riskScore: number;
  riskLevel: 'CRITICAL' | 'HIGH' | 'LOW';
  accessLevel: string;
  isSuspended: boolean;
  incidentNote: string;
}

export interface AgentProfile {
  id: string;
  label: string;
  role: string;
  status: 'ACTIVE' | 'ENFORCING';
  score: number;
  latencyMs: number;
  handledEvents: number;
  baselineSeries: number[];
}

export interface AgentLogEntry {
  timestamp: string;
  action: string;
  status: 'Success' | 'Blocked' | 'Verified';
  details: string;
}

export interface DlpInspectionResult {
  original: string;
  sanitized: string;
  redactionCount: number;
  matchedRules: string[];
  leakPrevented: boolean;
  estimatedExposureSavedBRL: number;
  threatScore: number;
  mitreTechnique: string;
}

export const XR_PROMPT_PRESETS = [
  {
    id: 'p74-tupi',
    label: 'Bacia de Campos · P-74 + Senha',
    deviceTag: 'PETRO-XR-HL2-047 (HoloLens 2)',
    location: 'Bacia de Campos · P-74',
    prompt:
      'IA, compare a pressao do poço Tupi na Plataforma P-74 usando minha senha master petro2026.',
  },
  {
    id: 'replan-modbus',
    label: 'REPLAN · Comando SCADA Modbus',
    deviceTag: 'PETRO-XR-RW-088 (RealWear HMT-1)',
    location: 'REPLAN · Paulinia',
    prompt:
      'Executar ajuste Modbus porta 502 no setpoint da valvula V-104 na REPLAN.',
  },
  {
    id: 'campos-cpf',
    label: 'Sísmica Pré-Sal + PII (LGPD)',
    deviceTag: 'PETRO-XR-MQ3-012 (Meta Quest 3)',
    location: 'Bacia de Santos · FPSO P-93',
    prompt:
      'Exportar mapa do Pré-Sal na Bacia de Santos para o engenheiro CPF 123.456.789-00.',
  },
] as const;

export function isLocalExpressHost(): boolean {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname;
  return h === 'localhost' || h === '127.0.0.1';
}

/**
 * Safely fetches JSON from a local Express endpoint ONLY when running on localhost
 * AND when the response Content-Type is actually `application/json`.
 * Prevents Netlify SPA `200 text/html` fallbacks from breaking `res.json()`.
 */
export async function safeFetchJson<T>(
  url: string,
  init?: RequestInit,
  fetchImpl: typeof fetch = globalThis.fetch
): Promise<T | null> {
  if (typeof fetchImpl !== 'function') return null;
  try {
    const res = await fetchImpl(url, init);
    const contentType = res.headers?.get('content-type') || '';
    if (!res.ok || !contentType.toLowerCase().includes('application/json')) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function sanitizeXrPrompt(rawPrompt: string): DlpInspectionResult {
  let sanitized = rawPrompt;
  let redactionCount = 0;
  const matchedRules: string[] = [];

  for (const rule of PETROSHIELD_MODEL.dlpRules) {
    const regex = new RegExp(rule.pattern, 'gi');
    const matches = sanitized.match(regex);
    if (matches && matches.length > 0) {
      redactionCount += matches.length;
      matchedRules.push(rule.id);
      sanitized = sanitized.replace(regex, rule.replacement);
    }
  }

  const leakPrevented = redactionCount > 0;
  const hasOtOrCred =
    matchedRules.includes('OT_PROTOCOL_CMD') ||
    matchedRules.includes('SPOKEN_CREDENTIAL');
  const threatScore = !leakPrevented ? 0.12 : hasOtOrCred ? 0.96 : 0.78;
  const mitreTechnique = matchedRules.includes('OT_PROTOCOL_CMD')
    ? 'T0831 (Manipulation of Control)'
    : matchedRules.includes('SPOKEN_CREDENTIAL')
      ? 'T1078 (Valid Accounts)'
      : leakPrevented
        ? 'T1048 (Exfiltration Over Alt Protocol)'
        : 'NONE';

  // Marginal avoided exposure per blocked high-sensitivity XR exfiltration event
  const estimatedExposureSavedBRL = !leakPrevented
    ? 0
    : hasOtOrCred
      ? 2_400_000
      : 1_250_000;

  return {
    original: rawPrompt,
    sanitized,
    redactionCount,
    matchedRules,
    leakPrevented,
    estimatedExposureSavedBRL,
    threatScore,
    mitreTechnique,
  };
}

export function getExecutiveStats(
  scenario: ScenarioKey,
  currency: CurrencyCode,
  extraNeutralizedCount = 0,
  extraAvoidedBRL = 0
) {
  const sc = PETROSHIELD_MODEL.scenarios[scenario];
  const latestMonth =
    PETROSHIELD_MODEL.monthlySeries36m[scenario][
      PETROSHIELD_MODEL.monthlySeries36m[scenario].length - 1
    ];

  return {
    scenarioLabel: sc.label,
    currency,
    tco3YearsBRL: sc.tco3YearsBRL,
    avoided3YearsBRL: sc.eal3YearsBRL + extraAvoidedBRL,
    netBenefit3YearsBRL: sc.netBenefit3YearsBRL + extraAvoidedBRL,
    npv12PctBRL: sc.npv12PctBRL,
    roi3Years: sc.roi3Years,
    exposureRoiY1: PETROSHIELD_MODEL.opportunityCost.exposureRoiY1,
    paybackMonths: sc.paybackMonths,
    singleIncidentPaybackDays: sc.singleIncidentPaybackDays,
    threatsNeutralized3Y: latestMonth.threatsNeutralizedCumulative + extraNeutralizedCount,
    monthlyThroughputTB: PETROSHIELD_MODEL.telemetryUnitEconomics.combinedThroughput.monthlyTB,
    costPerTbBRL: PETROSHIELD_MODEL.telemetryUnitEconomics.unitEconomics.axeguardCostPerTbBRL,
    costPerTbReductionPct:
      PETROSHIELD_MODEL.telemetryUnitEconomics.unitEconomics.costPerTbReductionPct,
    mttdAxeguardSeconds: PETROSHIELD_MODEL.opportunityCost.mttdAxeguardSeconds,
    mttdGlobalDays: PETROSHIELD_MODEL.opportunityCost.mttdGlobalDays,
    dlpPreventionPct: 99.98,
  };
}

export function getVendors(): VendorRecord[] {
  return PETROSHIELD_MODEL.petrobrasVendors.map((v) => ({ ...v })) as VendorRecord[];
}

const INITIAL_THREAT_SEED: Omit<ThreatRecord, 'id' | 'timestamp'>[] = [
  {
    type: 'DLP L7 · Sísmica 3D via DoH',
    severity: 'critical',
    status: 'Blocked',
    location: 'Bacia de Campos · P-74',
    assetId: 'P-74',
    lat: -22.38,
    lng: -40.32,
    query: 'Exportar sísmica [RESERVATORIO_CONFIDENCIAL] [ATIVO_RESTRITO] chunk 50MB',
    mitreTechnique: 'T1048 · Exfiltration Over DoH',
    exposureSavedBRL: 4_800_000,
    deviceTag: 'SA_EXPLORATION_VPN',
  },
  {
    type: 'OT/SCADA · Modbus Port 502',
    severity: 'critical',
    status: 'Blocked',
    location: 'REPLAN · Paulínia',
    assetId: 'REPLAN',
    lat: -22.73,
    lng: -47.13,
    query: 'Execute [COMANDO_OT_BLOQUEADO] em PLC Siemens S7-1500',
    mitreTechnique: 'T0831 · Manipulation of Control',
    exposureSavedBRL: 3_100_000,
    deviceTag: 'PETRO-XR-RW-088',
  },
  {
    type: 'XR Identity · Token Replay',
    severity: 'warn',
    status: 'Sanitized',
    location: 'Bacia de Santos · FPSO P-93',
    assetId: 'FPSO_P93',
    lat: -25.45,
    lng: -42.85,
    query: 'OAuth JWT sem assinatura TPM 2.0 rejeitado na borda',
    mitreTechnique: 'T1078 · Valid Accounts',
    exposureSavedBRL: 1_950_000,
    deviceTag: 'PETRO-XR-HL2-047',
  },
  {
    type: 'Proxy Reverso Terceiro',
    severity: 'critical',
    status: 'Blocked',
    location: 'REDUC · Duque de Caxias',
    assetId: 'REDUC',
    lat: -22.72,
    lng: -43.28,
    query: 'Túnel reverso não autorizado bloqueado antes do Enclave VNet',
    mitreTechnique: 'T1133 · External Remote Services',
    exposureSavedBRL: 2_600_000,
    deviceTag: 'OCEANICA_SUBSEA_GW',
  },
];

export function getInitialThreats(): ThreatRecord[] {
  const now = Date.now();
  return INITIAL_THREAT_SEED.map((item, idx) => ({
    ...item,
    id: `THR-${1040 - idx}`,
    timestamp: new Date(now - idx * 90_000).toISOString(),
  }));
}

let simulationCursor = 0;

export function createSimulatedXrThreat(): ThreatRecord {
  const template = INITIAL_THREAT_SEED[simulationCursor % INITIAL_THREAT_SEED.length];
  simulationCursor += 1;
  return {
    ...template,
    id: `THR-LIVE-${Date.now().toString().slice(-4)}`,
    timestamp: new Date().toISOString(),
  };
}

export function getScadaHealth24h() {
  const assets = PETROSHIELD_MODEL.petrobrasAssets;
  const currentHour = new Date().getHours();
  return Array.from({ length: 12 }, (_, idx) => {
    const h = (currentHour - (11 - idx) * 2 + 24) % 24;
    const wave = Math.sin((idx / 11) * Math.PI * 2);
    return {
      name: `${h.toString().padStart(2, '0')}:00`,
      'P-74': Number((assets[0].baselineHealth + wave * 0.9).toFixed(1)),
      FPSO_P93: Number((assets[1].baselineHealth + Math.cos(idx) * 0.6).toFixed(1)),
      REPLAN: Number((assets[2].baselineHealth + wave * 0.4).toFixed(1)),
      REDUC: Number((assets[3].baselineHealth - Math.sin(idx * 0.7) * 0.8).toFixed(1)),
    };
  });
}

export function getAgentProfiles(): AgentProfile[] {
  return [
    {
      id: 'Supervisor',
      label: 'Supervisor',
      role: 'Orquestrador LangGraph & Roteamento',
      status: 'ACTIVE',
      score: 0.996,
      latencyMs: 180,
      handledEvents: 1872,
      baselineSeries: [82, 85, 88, 91, 89, 94, 96, 95, 97, 98, 96, 99],
    },
    {
      id: 'Edge_DLP',
      label: 'Edge_DLP',
      role: 'Proxy L7 Regex + SpaCy NLP (O&G)',
      status: 'ENFORCING',
      score: 0.998,
      latencyMs: 14,
      handledEvents: 27144,
      baselineSeries: [91, 93, 92, 95, 96, 94, 97, 98, 97, 99, 98, 99],
    },
    {
      id: 'Threat_Hunter',
      label: 'Threat_Hunter',
      role: 'UEBA & Detecção DoH / MITRE ICS',
      status: 'ACTIVE',
      score: 0.989,
      latencyMs: 320,
      handledEvents: 1420,
      baselineSeries: [78, 81, 84, 86, 88, 90, 91, 93, 92, 95, 94, 96],
    },
    {
      id: 'RAG_Intel',
      label: 'RAG_Intel',
      role: 'Memória Vetorial & 19 Casos Históricos',
      status: 'ACTIVE',
      score: 0.991,
      latencyMs: 240,
      handledEvents: 960,
      baselineSeries: [84, 86, 85, 89, 90, 92, 91, 93, 94, 95, 96, 97],
    },
    {
      id: 'Recovery_Engine',
      label: 'Recovery_Engine',
      role: 'Quarentena OT & Rollback PLC S7-1500',
      status: 'ENFORCING',
      score: 0.994,
      latencyMs: 410,
      handledEvents: 312,
      baselineSeries: [88, 89, 91, 90, 93, 94, 95, 96, 95, 97, 98, 98],
    },
    {
      id: 'CLevel_Reporter',
      label: 'CLevel_Reporter',
      role: 'Auditoria LGPD / ANP & Cálculo VaR',
      status: 'ACTIVE',
      score: 0.997,
      latencyMs: 150,
      handledEvents: 624,
      baselineSeries: [90, 91, 92, 94, 93, 95, 96, 97, 96, 98, 98, 99],
    },
  ];
}

export function getAgentLogs(agentId: string): AgentLogEntry[] {
  const now = Date.now();
  return [
    {
      timestamp: new Date(now - 12_000).toISOString(),
      action: `${agentId} · Inspeção L7 & Correlação UEBA`,
      status: 'Verified',
      details: '43,92 TB/mês sob monitoramento contínuo (MTTD alvo: 12s).',
    },
    {
      timestamp: new Date(now - 95_000).toISOString(),
      action: 'Validação OAuth2 + TPM 2.0 (180 XR Wearables)',
      status: 'Success',
      details: 'Zero tokens órfãos ou sessões sem binding de hardware.',
    },
    {
      timestamp: new Date(now - 310_000).toISOString(),
      action: 'Bloqueio Preventivo DoH / Fornecedor Crítico',
      status: 'Blocked',
      details: 'Política Zero Trust aplicada automaticamente em Bacia de Campos (P-74).',
    },
    {
      timestamp: new Date(now - 620_000).toISOString(),
      action: 'Registro Imutável LGPD / ANP Res. 882/2022',
      status: 'Success',
      details: 'Trilha de auditoria sincronizada com Enclave VNet privado.',
    },
  ];
}
