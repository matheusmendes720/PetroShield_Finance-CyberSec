import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, MapPin, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import {
  PETROSHIELD_MODEL,
  formatCompactMoney,
  type CurrencyCode,
} from '../data/petroshieldModel.generated';
import type { ThreatRecord } from '../lib/dataService';

interface ThreatMapProps {
  threats: ThreatRecord[];
  currency: CurrencyCode;
  onSimulate: () => void;
}

export const ThreatMap: React.FC<ThreatMapProps> = ({ threats, currency, onSimulate }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    let mounted = true;

    const width = 800;
    const height = 450;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const projection = d3
      .geoMercator()
      .scale(120)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);
    const baseUrl =
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ??
      '/petroshield-finance/';
    const geoUrl = `${baseUrl}world.geojson`;

    d3.json(geoUrl)
      .then((data: any) => {
        if (!mounted || !data?.features) return;
        svg
          .selectAll('path.country')
          .data(data.features)
          .enter()
          .append('path')
          .attr('class', 'country')
          .attr('d', path as any)
          .attr('fill', '#ffffff07')
          .attr('stroke', '#00f2ff18')
          .attr('stroke-width', 0.6);

        const graticule = d3.geoGraticule();
        svg
          .append('path')
          .datum(graticule())
          .attr('class', 'graticule')
          .attr('d', path as any)
          .attr('fill', 'none')
          .attr('stroke', '#00f2ff08')
          .attr('stroke-width', 0.5);
      })
      .catch((err) => {
        console.error('GeoJSON offline load fallback:', err);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const projection = d3
    .geoMercator()
    .scale(120)
    .translate([800 / 2, 450 / 1.5]);

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 glass-panel p-6 rounded-lg border-white/5 relative overflow-hidden bg-black/40 min-h-[480px]">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-red shadow-[0_0_8px_#ff3131] animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
                PetroShield Global &amp; Offshore Asset Map (Campos · Santos · REPLAN · REDUC)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onSimulate}
                className="px-3 py-1.5 rounded bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/40 text-accent-cyan text-[10px] uppercase tracking-widest font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Zap className="w-3 h-3" /> Simular Vetor XR
              </button>
              <div className="flex gap-3 text-[9px] uppercase tracking-widest text-white/50">
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-red" /> Crítico
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Alerta
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-green" /> Ativo Protegido
                </span>
              </div>
            </div>
          </div>

          <div className="relative w-full flex items-center justify-center">
            <svg ref={svgRef} viewBox="0 0 800 450" className="w-full h-auto opacity-85" />

            <div className="absolute inset-0 pointer-events-none">
              {/* Static real Petrobras assets */}
              {PETROSHIELD_MODEL.petrobrasAssets.map((asset) => {
                const [x, y] = projection([asset.lng, asset.lat]) || [0, 0];
                return (
                  <div
                    key={asset.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                    style={{ left: `${(x / 800) * 100}%`, top: `${(y / 450) * 100}%` }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-accent-green shadow-[0_0_10px_#39ff14] ring-2 ring-accent-green/30" />
                    <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 rounded bg-[#05070a]/95 border border-accent-green/40 text-[10px] font-mono z-30">
                      <p className="font-bold text-accent-green">{asset.name}</p>
                      <p className="text-white/70">{asset.xrDevices} wearables XR · {asset.dailyGB} GB/dia</p>
                      <p className="text-accent-cyan">Integridade: {asset.baselineHealth}%</p>
                    </div>
                  </div>
                );
              })}

              {/* Active threat interceptions */}
              <AnimatePresence>
                {threats.slice(0, 8).map((threat) => {
                  const [x, y] = projection([threat.lng, threat.lat]) || [0, 0];
                  return (
                    <motion.div
                      key={threat.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                      style={{ left: `${(x / 800) * 100}%`, top: `${(y / 450) * 100}%` }}
                    >
                      <div
                        className={cn(
                          'relative w-3.5 h-3.5 rounded-full cursor-help',
                          threat.severity === 'critical' &&
                            'bg-accent-red shadow-[0_0_14px_#ff3131]',
                          threat.severity === 'warn' &&
                            'bg-orange-500 shadow-[0_0_12px_#f97316]',
                          threat.severity === 'info' &&
                            'bg-accent-cyan shadow-[0_0_12px_#00f2ff]'
                        )}
                      >
                        <div className="absolute inset-0 rounded-full animate-ping bg-current opacity-40" />
                      </div>
                      <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-60 p-3 rounded bg-black/95 border border-white/15 text-[10px] font-mono z-40">
                        <p className="font-bold text-white">{threat.type}</p>
                        <p className="text-accent-cyan mt-0.5">{threat.location}</p>
                        <p className="text-white/60 mt-1 break-words">{threat.query}</p>
                        <p className="text-accent-green mt-1">
                          Exposição evitada: {formatCompactMoney(threat.exposureSavedBRL, currency)}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-lg border-white/5 flex flex-col gap-4 max-h-[540px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-accent-cyan">
              Interceptações Ativas ({threats.length})
            </span>
            <ShieldAlert className="w-4 h-4 text-accent-red" />
          </div>
          <div className="space-y-3 overflow-y-auto scrollbar-hide pr-1">
            {threats.slice(0, 10).map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-lg bg-white/3 border border-white/10 space-y-1.5"
              >
                <div className="flex justify-between items-center text-[9px] font-mono">
                  <span className="text-accent-cyan flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" /> {t.assetId}
                  </span>
                  <span
                    className={cn(
                      'px-1.5 py-0.5 rounded uppercase font-bold',
                      t.severity === 'critical'
                        ? 'bg-accent-red/20 text-accent-red'
                        : 'bg-orange-500/20 text-orange-400'
                    )}
                  >
                    {t.status}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-white">{t.type}</p>
                <p className="text-[10px] text-white/50 font-mono truncate">{t.mitreTechnique}</p>
                <p className="text-[10px] text-accent-green font-mono">
                  +{formatCompactMoney(t.exposureSavedBRL, currency)} protegido
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
