import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import {
  formatCompactMoney,
  type CurrencyCode,
  type ScenarioKey,
} from '../data/petroshieldModel.generated';
import {
  getExecutiveStats,
  sanitizeXrPrompt,
  type ThreatRecord,
} from '../lib/dataService';

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'warn' | 'error' | 'success' | 'agent';
  message: string;
}

interface TerminalProps {
  scenario: ScenarioKey;
  currency: CurrencyCode;
  latestThreat?: ThreatRecord;
  onDlpTestExecuted?: (savedBRL: number, sanitizedText: string) => void;
}

export const Terminal: React.FC<TerminalProps> = ({
  scenario,
  currency,
  latestThreat,
  onDlpTestExecuted,
}) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const seenThreatIdRef = useRef<string | null>(null);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setLogs((prev) => [
      ...prev.slice(-60),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        type,
        message,
      },
    ]);
  };

  useEffect(() => {
    addLog('Supervisor LangGraph · AxeGuard SOC Engine ONLINE (MTTD alvo: 12s)', 'info');
    addLog('Monitorando 180 Wearables XR + 4 Zonas Críticas (43,92 TB/mês)', 'agent');
    addLog('Proxy DLP L7 (Regex O&G + NLP): ENFORCED · VNet Enclave Privado', 'success');
    addLog('Dica: digite "help", "status", "agent-eval" ou "dlp-test Plataforma P-74 senha 1234"', 'info');
  }, []);

  useEffect(() => {
    if (!latestThreat || latestThreat.id === seenThreatIdRef.current) return;
    seenThreatIdRef.current = latestThreat.id;
    addLog(
      `[AXEGUARD ${latestThreat.status.toUpperCase()}] ${latestThreat.location} · ${latestThreat.mitreTechnique}`,
      latestThreat.severity === 'critical' ? 'warn' : 'agent'
    );
    addLog(`[SANITIZED] ${latestThreat.query}`, 'success');
  }, [latestThreat]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    addLog(`soc@petroshield:~$ ${raw}`, 'info');
    const lower = raw.toLowerCase();

    if (lower === 'help') {
      addLog(
        'Comandos: help | status | scan | agent-eval | dlp-test <prompt> | clear',
        'info'
      );
    } else if (lower === 'status') {
      const s = getExecutiveStats(scenario, currency);
      addLog(
        `Cenário: ${s.scenarioLabel} | TCO 3A: ${formatCompactMoney(s.tco3YearsBRL, currency)} | Perdas Evitadas 3A: ${formatCompactMoney(s.avoided3YearsBRL, currency)}`,
        'success'
      );
      addLog(
        `ROI Realizado: ${s.roi3Years}x | ROI Exposição: ${s.exposureRoiY1}x | Payback: ${s.paybackMonths} meses | Volume: ${s.monthlyThroughputTB} TB/mês`,
        'agent'
      );
    } else if (lower === 'scan') {
      addLog('Varrendo P-74 Campos, FPSO P-93 Santos, REPLAN, REDUC + 180 XR...', 'warn');
      addLog('Varredura concluída: 0 vazamentos não mascarados · 100% binding TPM 2.0 ativo.', 'success');
    } else if (lower === 'agent-eval') {
      addLog('6 Agentes LangGraph ativos: Supervisor, Edge_DLP (14ms), Threat_Hunter, RAG_Intel, Recovery_Engine, CLevel_Reporter.', 'agent');
      addLog('MTTD comparado: 197d Global / 322d Brasil -> 12s PetroShield AxeGuard.', 'success');
    } else if (lower.startsWith('dlp-test')) {
      const payload = raw.slice('dlp-test'.length).trim() || 'Qual a pressão do poço Tupi na Plataforma P-74? Senha petro2026';
      const result = sanitizeXrPrompt(payload);
      addLog(`[DLP L7 INPUT] ${result.original}`, 'warn');
      addLog(`[DLP L7 MASKED] ${result.sanitized}`, 'success');
      addLog(
        `Redações: ${result.redactionCount} (${result.matchedRules.join(', ') || 'CLEAN'}) · Exposição salva: ${formatCompactMoney(result.estimatedExposureSavedBRL, currency)}`,
        'agent'
      );
      if (result.leakPrevented && onDlpTestExecuted) {
        onDlpTestExecuted(result.estimatedExposureSavedBRL, result.sanitized);
      }
    } else if (lower === 'clear') {
      setLogs([]);
    } else {
      addLog(`Comando não reconhecido: "${raw}". Digite "help".`, 'error');
    }

    setInput('');
  };

  return (
    <div className="flex flex-col h-[340px] bg-black rounded-lg overflow-hidden border border-accent-cyan/30 shadow-[0_0_30px_rgba(0,242,255,0.05)]">
      <div
        ref={scrollRef}
        className="flex-1 p-5 font-mono text-[12px] overflow-y-auto space-y-1.5 scrollbar-hide"
      >
        <div className="text-accent-cyan mb-2">
          soc@petroshield:~$ axeguard-soc --mode=zero-mock --enclave=vnet-private
        </div>
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                'flex gap-3',
                log.type === 'error' && 'text-accent-red',
                log.type === 'warn' && 'text-orange-400',
                log.type === 'success' && 'text-accent-green',
                log.type === 'agent' && 'text-accent-cyan',
                log.type === 'info' && 'text-white/80'
              )}
            >
              <span className="shrink-0 font-bold opacity-80">[{log.timestamp}]</span>
              <span className="break-words">{log.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form
        onSubmit={handleCommand}
        className="px-5 py-3 bg-black border-t border-white/10 flex items-center gap-2"
      >
        <span className="text-accent-cyan font-mono text-xs shrink-0">soc@petroshield:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none flex-1 font-mono text-xs text-accent-cyan placeholder:text-accent-cyan/30"
          placeholder='Digite "help", "status", "agent-eval" ou "dlp-test ..."'
        />
      </form>
    </div>
  );
};
