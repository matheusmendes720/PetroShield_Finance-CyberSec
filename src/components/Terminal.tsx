import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, ChevronRight, Cpu, ShieldAlert, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'warn' | 'error' | 'success' | 'agent';
  message: string;
}

export const Terminal: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
    };
    setLogs((prev) => [...prev.slice(-100), newLog]);
  };

  useEffect(() => {
    addLog('PETROSHIELD v2047.0.1 - KERNEL INITIALIZED', 'info');
    addLog('AUTHENTICATING AGENT: LUMEN-7...', 'info');
    addLog('SYSCALL: mprotect(OT_SEGMENT, PROT_READ|PROT_EXEC)... SUCCESS', 'success');
    addLog('ANOMALY DETECTED: SCADA NODE 492 - PRESSURE VARIANCE', 'warn');
    addLog('AXEGUARD PROTOCOL: STANDBY', 'agent');
    
    const fetchAuditLogs = async () => {
      try {
        const response = await fetch('/api/threats');
        const data = await response.json();
        const latest = data[0];
        if (latest) {
          if (latest.type === "DLP Breach Attempt") {
            addLog(`>> ALERT: LEAK PREVENTED AT ${latest.location.toUpperCase()}`, 'warn');
            addLog(`>> REDACTED: "${latest.query}"`, 'agent');
            addLog(`>> THREAT SCORE: ${latest.severity.toUpperCase()} [BLOCKED]`, 'error');
          } else {
            addLog(`>> QUERY LOG: ${latest.location} -> ${latest.query}`, 'info');
          }
        }
      } catch (error) {
        console.error('Error fetching audit logs:', error);
      }
    };

    const interval = setInterval(fetchAuditLogs, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    addLog(`usr@petroshield:~$ ${input}`, 'info');
    
    const cmd = input.toLowerCase().trim();
    if (cmd === 'help') {
      addLog('AVAIL: help, status, scan, scan-scada-details, clear, shutdown', 'info');
    } else if (cmd === 'status') {
      addLog('SYSTEM: NOMINAL', 'success');
      addLog('DLP SHIELD: 100% ENFORCED', 'success');
      addLog('PROFIT RECOVERY: $42.4K YTD', 'agent');
    } else if (cmd === 'scan') {
      addLog('INITIATING HEURISTIC SCAN...', 'warn');
      setTimeout(() => addLog('SCAN CLEAN: NO ACTIVE INTRUSIONS', 'success'), 1500);
    } else if (cmd === 'scan-scada-details') {
      addLog('DECOMPILING SCADA PACKETS...', 'agent');
      
      const findings = [
        { time: 500, msg: 'MAPPING NODE TOPOLOGY: P-93 (ZONE_ALFA)...', type: 'info' },
        { time: 1000, msg: 'AIRGAP VERIFIED: 99.8% ISOLATION', type: 'success' },
        { time: 1500, msg: 'OUTDATED FIRMWARE: UNIT_0x4F (v2.1) -> REPLACING SCRIPT...', type: 'warn' },
        { time: 2000, msg: 'SEGMENTATION LEAK: IT/OT CROSS-TALK ON VLAN 40', type: 'error' },
        { time: 2500, msg: 'DEPLOYING FIREWALL RULE 4721... APPLIED', type: 'success' },
        { time: 3000, msg: 'SCAN TERMINATED. NETWORK RE-STABILIZED.', type: 'agent' },
      ];

      findings.forEach(f => {
        setTimeout(() => addLog(f.msg, f.type as LogEntry['type']), f.time);
      });
    } else if (cmd === 'clear') {
      setLogs([]);
    } else if (cmd === 'shutdown') {
      addLog('CRITICAL: SHUTDOWN COMMAND IGNORED BY LUMEN-7 SENTRY', 'error');
    } else {
      addLog(`ERR: COMMAND "${cmd}" NOT FOUND`, 'error');
    }

    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-black/40">
      <div className="px-6 py-3 bg-white/[0.03] border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TerminalIcon className="w-5 h-5 text-neon-green" />
          <span className="text-[11px] font-bold text-neon-green uppercase tracking-[0.2em] font-hacker animate-pulse">
            Root Terminal - LUMEN-7 Sentry
          </span>
        </div>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-neon-green/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-neon-green/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-neon-green" />
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-8 font-hacker text-[16px] leading-relaxed overflow-y-auto space-y-1 scrollbar-hide select-none"
      >
        <div className="text-neon-green/30 mb-6 border-b border-neon-green/5 pb-3 font-mono text-[10px] tracking-widest uppercase">
          Session established at {new Date().toLocaleTimeString()} :: End-to-End Quantum Encryption Active
        </div>
        
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex gap-4 group",
                log.id.startsWith('temp') && "animate-pulse"
              )}
            >
              <span className={cn(
                "shrink-0 font-bold opacity-80",
                log.type === 'error' && "text-fire-orange shadow-[0_0_5px_#FF6200]",
                log.type === 'warn' && "text-fire-orange/60",
                log.type === 'success' && "text-neon-green",
                log.type === 'agent' && "text-terminal-cyan font-black",
                log.type === 'info' && "text-terminal-cyan/30"
              )}>
                [{log.timestamp.split(' ')[0]}]
              </span>
              <span className={cn(
                "break-all tracking-wide",
                log.type === 'error' && "text-fire-orange font-black bg-fire-orange/20 px-1",
                log.type === 'warn' && "text-fire-orange italic",
                log.type === 'success' && "text-neon-green",
                log.type === 'agent' && "text-terminal-cyan underline decoration-dotted",
                log.type === 'info' && "text-terminal-cyan/70"
              )}>
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <div className="flex items-center gap-3 mt-4">
          <span className="text-neon-green font-bold shrink-0">usr@petroshield:~$</span>
          <div className="relative flex-1 flex items-center">
            <span className="absolute left-0 text-neon-green animate-pulse">_</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleCommand} className="px-8 py-5 bg-black/60 border-t border-white/5 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-1 h-1 rounded-full bg-neon-green animate-pulse" />
          <span className="text-neon-green font-hacker text-sm font-bold tracking-widest uppercase">usr@petroshield:~$</span>
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none flex-1 font-hacker text-neon-green text-xl placeholder:text-neon-green/5 tracking-wider"
          placeholder="COMMAND_INPUT_EXPECTED_"
          autoFocus
        />
        <ChevronRight className="w-5 h-5 text-neon-green/40" />
      </form>
    </div>
  );
};
