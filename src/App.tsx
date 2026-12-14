import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Terminal as TerminalIcon, 
  BarChart3, 
  Activity, 
  Settings, 
  Zap, 
  Lock, 
  Database,
  Cpu,
  AlertTriangle,
  ChevronRight,
  Menu,
  X,
  TrendingUp,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { ThreatTrendChart, SavingsChart, ScadaHealthChart } from './components/DashboardCharts';
import { Radar } from './components/Radar';
import { ThreatMap } from './components/ThreatMap';
import { AgentDetailModal } from './components/AgentDetailModal';
import { cn } from './lib/utils';
import { GlowingWidget } from './components/GlowingWidget';

import { ParallaxBackground } from './components/ParallaxBackground';

type Page = 'ops' | 'map' | 'dlp' | 'profit' | 'eval';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('ops');
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [stats, setStats] = useState({
    threatsBlocked: 1248,
    dataSaves: '4.2 TB',
    profitSaved: '$12.5M',
    systemHealth: 99.2,
    agentEfficiency: 98.5,
    dlpPrevention: 99.98
  });
  const [vendors, setVendors] = useState<any[]>([]);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      setStats(prev => ({ ...prev, ...data }));
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchVendors = async () => {
    try {
      const response = await fetch('/api/vendors');
      const data = await response.json();
      setVendors(data);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchVendors();
    const interval = setInterval(() => {
      fetchStats();
      fetchVendors();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const NavItem = ({ label, id, active }: { label: string, id: Page, active: boolean }) => (
    <button
      onClick={() => setActivePage(id)}
      className={cn(
        "px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500 relative group overflow-hidden",
        active ? "text-neon-green" : "text-white/30 hover:text-white/60"
      )}
    >
      <span className="relative z-10">{label}</span>
      {active && (
        <>
          <motion.div 
            layoutId="nav-glow"
            className="absolute inset-0 bg-neon-green/5 blur-md rounded-lg"
          />
          <motion.div 
            layoutId="nav-border"
            className="absolute bottom-0 left-4 right-4 h-0.5 bg-neon-green shadow-[0_0_15px_#00FF41] z-20"
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:animate-sweep"
            initial={{ left: '-100%' }}
            animate={{ left: '200%' }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/5 transition-opacity duration-300 rounded-lg" />
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-neon-green/30 relative">
      <ParallaxBackground />
      
      <div className="max-w-[1800px] mx-auto p-4 md:p-8 h-screen flex flex-col gap-6 relative z-10">
        {/* Top bar with system metadata */}
        <div className="flex justify-between items-center px-4 py-2 text-[9px] uppercase tracking-[0.3em] font-mono text-neon-green/30 border-b border-neon-green/10">
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping shadow-[0_0_10px_#00FF41]" />
              Satellite Link: Established
            </span>
            <span>Encryption: AES-256 Quantum-Safe</span>
          </div>
          <div className="flex gap-8">
            <span>Server: BR-SAO-04</span>
            <span>Uptime: 142:22:01</span>
          </div>
        </div>

        {/* Header / Navigation */}
        <header className="h-20 flex items-center justify-between px-4 shrink-0 relative">
          <div className="flex items-center gap-6 relative z-10">
            <div className="relative group">
              <div className="absolute inset-0 bg-neon-green blur-lg opacity-20" />
              <div className="relative bg-black border border-neon-green/30 p-2.5 rounded-xl">
                <Shield className="w-6 h-6 text-neon-green" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-[8px] text-white flex items-center gap-3">
                PETROSHIELD <span className="text-white/20 font-light text-xl">|</span> <span className="text-neon-green font-hacker text-2xl uppercase">soc</span>
              </h1>
              <p className="text-[9px] text-white/30 uppercase tracking-[0.3em] font-mono mt-0.5">Formula-1 Level Protection</p>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-2">
            <NavItem label="Operations" id="ops" active={activePage === 'ops'} />
            <NavItem label="Threat Map" id="map" active={activePage === 'map'} />
            <NavItem label="Data Loss" id="dlp" active={activePage === 'dlp'} />
            <NavItem label="Profit Recovery" id="profit" active={activePage === 'profit'} />
            <NavItem label="AI Evaluation" id="eval" active={activePage === 'eval'} />
          </nav>

          <div className="flex items-center gap-6 relative z-10">
            <div className="flex flex-col items-end mr-2">
              <span className="text-[10px] font-mono text-neon-green font-bold tracking-widest uppercase">LUMEN-7 v4.0</span>
              <span className="text-[8px] text-white/30 uppercase tracking-widest font-bold">MASTER SENTRY AGENT</span>
            </div>
            <div className="w-12 h-12 rounded-xl border border-neon-green/30 flex items-center justify-center bg-neon-green/5 relative group cursor-pointer">
              <Cpu className="w-6 h-6 text-neon-green" />
              <div className="absolute inset-0 rounded-xl border border-neon-green/10 border-t-neon-green animate-spin" style={{ animationDuration: '3s' }} />
            </div>
          </div>
        </header>

        <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Sidebar Navigation - Technical Info */}
          <aside className="w-80 p-0 flex flex-col gap-6 shrink-0 overflow-y-auto scrollbar-hide">
            <GlowingWidget glowColor="rgba(0, 255, 65, 0.2)">
              <div className="p-6 space-y-2 h-full bg-black/40">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Node Value Analysis</span>
                  <TrendingUp className="w-4 h-4 text-neon-green" />
                </div>
                <div className="text-5xl font-black text-white font-mono tracking-tighter">$13.3M</div>
                <div className="flex items-center gap-2">
                  <div className="px-2 py-0.5 rounded bg-neon-green/10 text-[9px] text-neon-green font-bold border border-neon-green/20">
                    +14.2% QTR
                  </div>
                  <span className="text-[9px] text-white/20 uppercase tracking-widest font-mono">Target: $15M</span>
                </div>
              </div>
            </GlowingWidget>

            <div className="space-y-6">
              <div className="flex justify-between items-center px-2">
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Node Vulnerabilities</span>
                <AlertTriangle className="w-4 h-4 text-fire-orange animate-pulse shadow-[0_0_8px_#FF6200]" />
              </div>
              <div className="space-y-3">
                {vendors.filter(v => v.riskLevel === 'CRITICAL' || v.riskLevel === 'HIGH').slice(0, 2).map((vendor, i) => (
                  <GlowingWidget key={vendor.id} delay={i * 0.1} glowColor={vendor.riskLevel === 'CRITICAL' ? "rgba(255, 98, 0, 0.4)" : "rgba(0, 255, 65, 0.2)"}>
                    <div className="p-4 bg-black/40 group hover:border-fire-orange/30 transition-all duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-white group-hover:text-fire-orange transition-colors uppercase tracking-wider">{vendor.name}</span>
                        <span className={cn(
                          "text-[8px] px-1.5 py-0.5 rounded font-black border",
                          vendor.riskLevel === 'CRITICAL' ? "bg-fire-orange/20 border-fire-orange/50 text-fire-orange" : "bg-neon-green/5 border-neon-green/20 text-neon-green/60"
                        )}>
                          {vendor.riskLevel}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-white/40 italic">Vector Protection</span>
                        <span className="text-white font-bold">{vendor.riskScore}%</span>
                      </div>
                      <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${100 - vendor.riskScore}%` }}
                          className={cn(
                            "h-full",
                            vendor.riskLevel === 'CRITICAL' ? "bg-fire-orange shadow-[0_0_12px_#FF6200]" : "bg-neon-green shadow-[0_0_12px_#00FF41]"
                          )} 
                        />
                      </div>
                    </div>
                  </GlowingWidget>
                ))}
              </div>
            </div>

            <GlowingWidget glowColor="rgba(0, 255, 65, 0.15)">
              <div className="p-6 relative overflow-hidden group h-full bg-black/40">
                <div className="absolute top-0 right-0 w-20 h-20 bg-neon-green/5 blur-3xl rounded-full" />
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold relative z-10">Cyber Shield Strength</span>
                <div className="text-3xl font-black text-white font-mono mt-2 relative z-10">{stats.dlpPrevention}%</div>
                <Zap className="absolute bottom-4 right-4 w-12 h-12 text-neon-green opacity-5 group-hover:opacity-20 transition-opacity" />
              </div>
            </GlowingWidget>

            <div className="mt-auto space-y-6">
              <div className="space-y-3 px-2">
                <div className="flex justify-between text-[11px] uppercase tracking-widest font-mono">
                  <span className="text-white/30">Agent Latency</span>
                  <span className="text-terminal-cyan font-bold">42 ms</span>
                </div>
                <div className="flex justify-between text-[11px] uppercase tracking-widest font-mono">
                  <span className="text-white/30">Global Sentry</span>
                  <span className="text-neon-green font-bold">ACTIVE</span>
                </div>
              </div>
              
              <GlowingWidget glowColor="rgba(0, 255, 65, 0.2)">
                <div className="p-4 bg-black/40 flex flex-col gap-2 h-full">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_8px_#00FF41]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white">Grid Health</span>
                  </div>
                  <div className="h-12 flex items-end gap-1">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ height: ['40%', '90%', '60%', '85%', '45%'] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                        className="flex-1 bg-neon-green shadow-[0_0_5px_rgba(0,255,65,0.3)] min-w-[2px]"
                      />
                    ))}
                  </div>
                </div>
              </GlowingWidget>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-0 overflow-y-auto scrollbar-hide bg-transparent relative">
            {/* Visual Ornaments */}
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none select-none h-full flex items-center">
              <div className="[writing-mode:vertical-rl] text-[240px] font-black text-white leading-none tracking-tighter">PETRO</div>
            </div>

            <AnimatePresence mode="wait">
                  {activePage === 'ops' && (
                    <motion.div
                      key="ops"
                      initial={{ opacity: 0, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="flex flex-col gap-10 h-full"
                    >
                      {/* Dashboard Grid Header */}
                      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                        <div className="lg:col-span-3 h-[340px]">
                          <GlowingWidget className="h-full">
                            <div className="p-8 h-full relative overflow-hidden group">
                              <div className="flex justify-between items-center mb-6 relative z-10">
                                <div className="space-y-1">
                                  <span className="text-[12px] uppercase tracking-[0.3em] text-neon-green font-black">Threat Velocity Index</span>
                                  <p className="text-[9px] text-white/30 uppercase tracking-widest">Digital Perimeter Metrics // Real-time</p>
                                </div>
                                <BarChart3 className="w-5 h-5 text-neon-green/30" />
                              </div>
                              <div className="h-44 w-full flex items-end gap-3 px-2 relative z-10">
                                {[25, 45, 30, 85, 60, 40, 75, 55, 65, 35].map((h, i) => (
                                  <motion.div 
                                    key={i} 
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 0.8, delay: i * 0.05 }}
                                    className={cn(
                                      "flex-1 rounded-sm transition-all duration-500",
                                      h > 70 
                                        ? "bg-gradient-to-t from-fire-orange/40 to-fire-orange shadow-[0_0_20px_#FF6200]" 
                                        : "bg-gradient-to-t from-neon-green/10 to-neon-green/60 shadow-[0_0_10px_rgba(0,255,65,0.2)]"
                                    )}
                                  />
                                ))}
                              </div>
                              <div className="absolute bottom-4 right-4 font-hacker text-[44px] text-white/5 select-none font-black italic tracking-tighter">HEURISTICS_SCAN</div>
                            </div>
                          </GlowingWidget>
                        </div>

                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 h-[340px]">
                          <div className="flex gap-6 h-full">
                            <GlowingWidget className="flex-1" delay={0.1}>
                              <div className="h-full relative group">
                                <div className="absolute top-6 left-6 z-10">
                                  <span className="text-[10px] uppercase tracking-[0.2em] text-terminal-cyan font-black">OT Defensive Perimeter</span>
                                </div>
                                <Radar />
                              </div>
                            </GlowingWidget>

                            <GlowingWidget className="flex-1" delay={0.2} glowColor="rgba(255, 98, 0, 0.3)">
                              <div className="p-6 flex flex-col h-full">
                                <div className="flex justify-between items-center mb-4">
                                  <span className="text-[10px] uppercase tracking-[0.2em] text-fire-orange font-black">Hot Zone Alerts</span>
                                  <div className="flex gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-fire-orange animate-ping" />
                                  </div>
                                </div>
                                <div className="flex-1 space-y-3 overflow-y-auto scrollbar-hide pr-1">
                                  {[
                                    { time: '14:22:01', msg: 'ZERO-DAY EXPLOIT AT P-93', type: 'critical' },
                                    { time: '14:18:55', msg: 'VLAN 40 LEAKAGE', type: 'warn' },
                                    { time: '14:10:12', msg: 'MASS DECRYPTION TRIG', type: 'critical' },
                                  ].map((alert, i) => (
                                    <motion.div 
                                      key={i} 
                                      initial={{ opacity: 0, x: 10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      className={cn(
                                        "p-3 rounded-xl border text-[10px]",
                                        alert.type === 'critical' ? "bg-fire-orange/10 border-fire-orange/20" : "bg-white/[0.02] border-white/10"
                                      )}
                                    >
                                      <span className="text-fire-orange/60 font-mono block mb-1">[{alert.time}]</span>
                                      <p className="text-white font-bold uppercase tracking-tight leading-tight">{alert.msg}</p>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            </GlowingWidget>
                          </div>
                        </div>
                      </div>

                      {/* Main Data Section */}
                      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                        {/* 24h SCADA Health */}
                        <div className="xl:col-span-3">
                          <GlowingWidget className="h-full" delay={0.3}>
                            <div className="p-8 relative overflow-hidden h-full flex gap-10">
                              <div className="w-40 shrink-0">
                                <div className="space-y-1">
                                  <h3 className="text-[20px] font-black uppercase leading-[1.1] text-white">GRID<br/>STABILITY<br/>REPORT</h3>
                                  <p className="text-[9px] text-white/30 uppercase tracking-[0.1em] mt-3 font-mono leading-relaxed">
                                    ZONE 7 - DEEP<br/>OCEAN<br/>EXTRACTION
                                  </p>
                                </div>
                                <div className="mt-8 space-y-3 text-[9px] uppercase tracking-[0.2em] font-black">
                                  <span className="flex items-center gap-2 text-neon-green"><div className="w-2 h-2 rounded-full bg-neon-green" /> FPSO_P93</span>
                                  <span className="flex items-center gap-2 text-fire-orange"><div className="w-2 h-2 rounded-full bg-fire-orange" /> REPLAN</span>
                                  <span className="flex items-center gap-2 text-terminal-cyan"><div className="w-2 h-2 rounded-full bg-terminal-cyan" /> REDUC</span>
                                </div>
                              </div>
                              <div className="flex-1 h-[280px]">
                                <ScadaHealthChart />
                              </div>
                            </div>
                          </GlowingWidget>
                        </div>

                        {/* Terminal Section */}
                        <div className="xl:col-span-2 h-full">
                          <GlowingWidget className="h-full" delay={0.6}>
                            <Terminal />
                          </GlowingWidget>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activePage === 'map' && (
                    <motion.div
                      key="map"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="h-full overflow-hidden"
                    >
                      <GlowingWidget className="h-full">
                        <ThreatMap />
                      </GlowingWidget>
                    </motion.div>
                  )}

                  {activePage === 'dlp' && (
                    <motion.div
                      key="dlp"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      className="space-y-10"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                          { label: 'Blocked Exfiltrations', value: '1,248', icon: ShieldCheck, color: 'neon-green' },
                          { label: 'Secure Endpoints', value: '4,502', icon: Globe, color: 'neon-green' },
                          { label: 'Encryption Leaks', value: '0.00', icon: Lock, color: 'neon-green' },
                        ].map((item, i) => (
                          <GlowingWidget key={i} delay={i * 0.1} className="h-full" glowColor="rgba(0, 255, 65, 0.3)">
                            <div className="p-10 group relative overflow-hidden h-full">
                              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/5 -mr-10 -mt-10 rounded-full blur-3xl group-hover:bg-neon-green/10 transition-colors" />
                              <item.icon className={cn("w-10 h-10 mb-8 transition-transform group-hover:scale-110 duration-500", `text-neon-green`)} />
                              <p className="text-[11px] uppercase tracking-[0.2em] text-white/30 mb-2 font-bold">{item.label}</p>
                              <p className="text-5xl font-black text-white font-mono tracking-tighter">{item.value}</p>
                            </div>
                          </GlowingWidget>
                        ))}
                      </div>
                      <GlowingWidget>
                        <div className="p-12 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none select-none text-[60px] font-black text-white italic">TRAFFIC_INSPECTION_CORE</div>
                          <h3 className="text-[14px] font-bold uppercase tracking-[0.4em] text-neon-green mb-12">DLP Detection Surface Index (24h)</h3>
                          <div className="h-[400px]">
                            <ThreatTrendChart />
                          </div>
                        </div>
                      </GlowingWidget>
                    </motion.div>
                  )}

                  {activePage === 'profit' && (
                    <motion.div
                      key="profit"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="space-y-10"
                    >
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                        <GlowingWidget delay={0.1} className="h-full" glowColor="rgba(0, 255, 65, 0.4)">
                          <div className="p-12 relative overflow-hidden h-full shrink-0">
                            <h3 className="text-[14px] font-bold uppercase tracking-[0.3em] text-neon-green mb-12 italic">Loss Mitigation Audit</h3>
                            <div className="h-[450px]">
                              <SavingsChart />
                            </div>
                          </div>
                        </GlowingWidget>
                        <div className="space-y-6 flex flex-col justify-center">
                          {[
                            { sector: 'SCADA Infrastructure', amount: '$5.2M', trend: '+8.4%', desc: 'Protection of OT pipelines' },
                            { sector: 'Data Intelligence', amount: '$4.1M', trend: '+12.1%', desc: 'Leak prevention metrics' },
                            { sector: 'Network Integrity', amount: '$2.1M', trend: '+5.0%', desc: 'Firewall & VPN savings' },
                            { sector: 'IoT Perimeter', amount: '$1.08M', trend: '+15.2%', desc: 'Smart asset lockdown' },
                          ].map((item, i) => (
                            <GlowingWidget key={i} delay={0.2 + i * 0.1}>
                              <motion.div 
                                whileHover={{ x: 20 }}
                                className="p-8 flex justify-between items-center group cursor-pointer"
                              >
                                <div className="flex gap-6 items-center">
                                  <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#00FF41]" />
                                  <div>
                                    <p className="text-[11px] uppercase tracking-[0.2em] text-white font-bold mb-1">{item.sector}</p>
                                    <p className="text-[10px] text-white/30 uppercase tracking-[0.1em]">{item.desc}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-2xl font-black text-white font-mono tracking-tight">{item.amount}</p>
                                  <span className="text-neon-green text-[10px] font-mono font-bold tracking-[0.2em]">{item.trend}</span>
                                </div>
                              </motion.div>
                            </GlowingWidget>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activePage === 'eval' && (
                    <motion.div
                      key="eval"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      className="space-y-10"
                    >
                      {/* Overall Health Summary */}
                      <GlowingWidget glowColor="rgba(0, 255, 65, 0.4)">
                        <div className="p-8 flex flex-col md:flex-row justify-between items-center gap-10 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none select-none text-[80px] font-black text-white italic tracking-tighter">SUMMARY_VECTOR</div>
                          <div className="flex gap-10 items-center shrink-0">
                            <div className="relative">
                              <svg className="w-32 h-32 transform -rotate-90">
                                <circle
                                  cx="64"
                                  cy="64"
                                  r="58"
                                  stroke="currentColor"
                                  strokeWidth="10"
                                  fill="transparent"
                                  className="text-white/5"
                                />
                                <motion.circle
                                  cx="64"
                                  cy="64"
                                  r="58"
                                  stroke="currentColor"
                                  strokeWidth="10"
                                  fill="transparent"
                                  strokeDasharray={364.4}
                                  initial={{ strokeDashoffset: 364.4 }}
                                  animate={{ strokeDashoffset: 364.4 * (1 - 0.885) }}
                                  transition={{ duration: 1.5, ease: "easeOut" }}
                                  className="text-neon-green shadow-[0_0_15px_#00FF41]"
                                />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-3xl font-black text-white font-hacker leading-none">89%</span>
                                <span className="text-[8px] uppercase tracking-widest text-neon-green font-bold">Health</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Agent Health Score</h3>
                              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-medium max-w-xs">
                                Composite integrity index derived from nodal stability, processing latency, and heuristic accuracy across all active sentry nodes.
                              </p>
                            </div>
                          </div>

                          <div className="flex-1 w-full flex justify-end gap-10 items-center">
                            {[
                              { label: 'Mean Efficiency', val: '91.4%' },
                              { label: 'Uptime Integrity', val: '99.9%' },
                              { label: 'Threat Accuracy', val: '94.2%' },
                            ].map((stat, i) => (
                              <div key={i} className="text-right">
                                <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold mb-1">{stat.label}</p>
                                <p className="text-xl font-black text-white font-mono">{stat.val}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </GlowingWidget>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <GlowingWidget>
                          <div className="p-12 relative overflow-hidden">
                            <h3 className="text-[14px] font-bold uppercase tracking-[0.3em] text-neon-green mb-12">LUMEN-7 Sentry Node Analytics</h3>
                          <div className="space-y-10">
                            {[
                              { name: 'Terminal-Alpha', health: 99.9, status: 'NOMINAL' },
                              { name: 'Refinery-Unit-04', health: 98.4, status: 'STABLE' },
                              { name: 'Storage-Cluster', health: 99.2, status: 'NOMINAL' },
                              { name: 'Offshore-Network-Link', health: 95.7, status: 'STABLE' },
                            ].map((node, i) => (
                              <div key={node.name} className="space-y-4">
                                <div className="flex justify-between text-[11px] font-hacker tracking-[0.2em] uppercase">
                                  <span className="text-white/60">{node.name}</span>
                                  <div className="flex gap-4">
                                    <span className="text-white/30 italic">{node.status}</span>
                                    <span className="text-neon-green font-bold">{node.health}%</span>
                                  </div>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${node.health}%` }}
                                    className="h-full bg-gradient-to-r from-neon-green/20 to-neon-green shadow-[0_0_20px_#00FF4150]"
                                  />
                                  <div className="absolute inset-0 bg-white/5 flex gap-[1px]">
                                    {Array.from({ length: 50 }).map((_, j) => (
                                      <div key={j} className="flex-1 border-r border-black/20" />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </GlowingWidget>
                      
                      <GlowingWidget glowColor="rgba(0, 255, 65, 0.4)">
                        <div className="p-12 relative flex flex-col h-full">
                          <h3 className="text-[14px] font-bold uppercase tracking-[0.3em] text-neon-green mb-12">Agent Performance Vector</h3>
                          <div className="grid grid-cols-2 gap-6 flex-1">
                            {[
                              { label: 'DLP_AGENT_01', status: 'OPTIMAL', score: 0.98, type: 'green' },
                              { label: 'SCADA_GUARD_04', status: 'STABLE', score: 0.89, type: 'green' },
                              { label: 'NET_SCAN_02', status: 'OPTIMAL', score: 0.95, type: 'green' },
                              { label: 'SENTRY_EYE_09', status: 'CALIBRATING', score: 0.72, type: 'green' },
                            ].map((agent, i) => (
                              <motion.div 
                                key={i} 
                                whileHover={{ y: -10, backgroundColor: 'rgba(0,255,65,0.05)' }}
                                onClick={() => setSelectedAgent(agent)}
                                className="p-8 rounded-[30px] bg-neon-green/[0.02] border border-neon-green/10 cursor-pointer flex flex-col justify-between group transition-all"
                              >
                                <div>
                                  <p className="text-[10px] font-mono text-neon-green/40 mb-3 tracking-widest">{agent.label}</p>
                                  <span className="text-lg font-black tracking-widest text-neon-green">{agent.status}</span>
                                </div>
                                <div className="mt-8 flex items-end justify-between">
                                  <div className="flex -space-x-1">
                                    {Array.from({ length: 5 }).map((_, j) => (
                                      <div key={j} className={cn("w-2 h-2 rounded-full border border-black shadow-[0_0_5px_#00FF4150] transition-colors", j < Math.ceil(agent.score * 5) ? "bg-neon-green" : "bg-neon-green/10")} />
                                    ))}
                                  </div>
                                  <span className="text-2xl font-black font-hacker text-neon-green">
                                    {(agent.score * 100).toFixed(0)}%
                                  </span>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </GlowingWidget>
                    </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </main>
            </div>
          </div>

        {/* Global Footer Meta */}
        <div className="h-6 flex items-center justify-between px-10 glass-thick rounded-b-xl border border-t-0 border-white/5 z-20">
          <div className="flex gap-10 text-[8px] uppercase tracking-[0.2em] font-mono font-bold">
            <span className="text-neon-green">Status: Online</span>
            <span className="text-white/30">CPU: 14%</span>
            <span className="text-white/30">RAM: 4.2GB / 16GB</span>
            <span className="text-white/30">IO: 1.2GB/s</span>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5, 6, 7].map(i => (
                <div key={i} className={cn("w-1 h-2", i < 5 ? "bg-neon-green" : "bg-white/10")} />
              ))}
            </div>
            <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.2em]">Sentry Sync: Nominal</span>
          </div>
        </div>

      <AgentDetailModal 
        agent={selectedAgent} 
        onClose={() => setSelectedAgent(null)} 
      />
    </div>
  );
}
