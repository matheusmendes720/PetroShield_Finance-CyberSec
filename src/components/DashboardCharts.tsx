import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  Legend,
  ReferenceLine,
} from 'recharts';
import {
  PETROSHIELD_MODEL,
  type CurrencyCode,
  type ScenarioKey,
  formatCompactMoney,
} from '../data/petroshieldModel.generated';

const tooltipStyle = {
  backgroundColor: '#05070a',
  border: '1px solid rgba(0, 242, 255, 0.25)',
  borderRadius: '6px',
  fontSize: '11px',
  fontFamily: 'Courier New, monospace',
};

export const ScadaHealthChart: React.FC<{
  data: Array<Record<string, string | number>>;
}> = ({ data }) => (
  <div className="h-[260px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
        <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis
          stroke="#ffffff30"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          domain={[92, 100]}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend
          wrapperStyle={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            paddingTop: '8px',
          }}
        />
        <Line type="monotone" dataKey="P-74" stroke="#00f2ff" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="FPSO_P93" stroke="#39ff14" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="REPLAN" stroke="#ff3131" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="REDUC" stroke="#FFD700" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export const OpsThroughputChart: React.FC<{ scenario: ScenarioKey }> = ({ scenario }) => {
  const data = PETROSHIELD_MODEL.monthlySeries36m[scenario]
    .filter((p) => p.month >= 1 && p.month <= 12)
    .map((p) => ({
      name: p.label,
      threats: p.threatsNeutralizedMonthly,
      telemetryTB: p.telemetryTBMonthly,
    }));

  return (
    <div className="h-[175px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
          <XAxis dataKey="name" stroke="#ffffff30" fontSize={9} tickLine={false} axisLine={false} />
          <YAxis stroke="#ffffff30" fontSize={9} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="threats" name="Ameaças Neutralizadas" fill="#00f2ff" radius={[3, 3, 0, 0]} />
          <Bar dataKey="telemetryTB" name="Telemetria (TB/mês)" fill="#39ff14" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ThreatTrendChart: React.FC<{ scenario: ScenarioKey }> = ({ scenario }) => {
  const data = PETROSHIELD_MODEL.monthlySeries36m[scenario]
    .filter((p) => p.month >= 1 && p.month <= 12)
    .map((p) => ({
      name: p.label,
      redactions: p.dlpRedactionsMonthly,
      threats: p.threatsNeutralizedMonthly,
    }));

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRedactions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#00f2ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorThreatsDlp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#39ff14" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
          <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} />
          <YAxis stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '8px' }} />
          <Area
            type="monotone"
            dataKey="redactions"
            name="Sanitizações DLP L7"
            stroke="#00f2ff"
            fillOpacity={1}
            fill="url(#colorRedactions)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="threats"
            name="Tentativas Bloqueadas"
            stroke="#39ff14"
            fillOpacity={1}
            fill="url(#colorThreatsDlp)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CumulativeRoiChart: React.FC<{
  scenario: ScenarioKey;
  currency: CurrencyCode;
}> = ({ scenario, currency }) => {
  const fx = currency === 'USD' ? PETROSHIELD_MODEL.meta.fxUsdToBrl : 1;
  const data = PETROSHIELD_MODEL.monthlySeries36m[scenario]
    .filter((p) => p.month % 3 === 0)
    .map((p) => ({
      name: p.label,
      avoided: Math.round(p.avoidedLossCumulativeBRL / fx / 1_000_000 * 100) / 100,
      tco: Math.round(p.tcoCumulativeBRL / fx / 1_000_000 * 100) / 100,
      legacySiem: Math.round(p.legacySiemCumulativeBRL / fx / 1_000_000 * 100) / 100,
    }));

  const unit = currency === 'USD' ? 'US$ M' : 'R$ M';

  return (
    <div className="h-[290px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="avoidedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#39ff14" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="tcoGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#00f2ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
          <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#ffffff30"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            unit={` ${unit}`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(val: number) => [`${val.toFixed(2)} ${unit}`, '']}
          />
          <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '8px' }} />
          <ReferenceLine
            x="M03"
            stroke="#FFD700"
            strokeDasharray="3 3"
            label={{ value: 'Payback ~2,3m', fill: '#FFD700', fontSize: 9, position: 'top' }}
          />
          <Area
            type="monotone"
            dataKey="avoided"
            name={`Perdas Evitadas (${unit})`}
            stroke="#39ff14"
            fill="url(#avoidedGrad)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="legacySiem"
            name={`SIEM Legado (${unit})`}
            stroke="#ff3131"
            fillOpacity={0}
            strokeDasharray="4 4"
            strokeWidth={1.8}
          />
          <Area
            type="monotone"
            dataKey="tco"
            name={`TCO AxeGuard (${unit})`}
            stroke="#00f2ff"
            fill="url(#tcoGrad)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const TelemetryCostEfficiencyChart: React.FC = () => {
  const sectors: Array<{ name: string; monthlyTB: number }> =
    PETROSHIELD_MODEL.telemetryUnitEconomics.criticalSectors.map((s) => ({
      name: s.sectorId.replace('_', ' '),
      monthlyTB: s.monthlyTB,
    }));
  sectors.push({
    name: '180 XR FLEET',
    monthlyTB: PETROSHIELD_MODEL.telemetryUnitEconomics.xrSubtotal.monthlyTB,
  });

  const colors = ['#00f2ff', '#39ff14', '#FFD700', '#a855f7', '#ff6b35'];

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sectors}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
          <XAxis dataKey="name" stroke="#ffffff30" fontSize={9} tickLine={false} axisLine={false} />
          <YAxis stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} unit=" TB" />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="monthlyTB" name="Volume Protegido (TB/mês)" radius={[4, 4, 0, 0]}>
            {sectors.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const GlobalBreachBenchmarkChart: React.FC<{ currency: CurrencyCode }> = ({
  currency,
}) => {
  const fx = currency === 'USD' ? 1 : PETROSHIELD_MODEL.meta.fxUsdToBrl;
  const y1Invest = PETROSHIELD_MODEL.costStructure.year1TotalCashOutlayBRL;

  const data = [
    ...PETROSHIELD_MODEL.historicalBreaches
      .filter((b) => b.id !== 'EQUIFAX_2017')
      .map((b) => ({
        name: b.company.replace(' (via SA Exploration)', ' (SAE)').replace(' (Orion SUNBURST)', '').replace(' (Maersk / Merck / Global)', ''),
        costM: Number(((b.directCostUSDM * fx) / 1).toFixed(1)),
        rawBRL: b.directCostBRLM * 1_000_000,
        isOurs: false,
      })),
    {
      name: 'PetroShield Ano 1',
      costM: Number(
        ((currency === 'USD' ? y1Invest / 5 : y1Invest) / 1_000_000).toFixed(2)
      ),
      rawBRL: y1Invest,
      isOurs: true,
    },
  ];

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" horizontal={false} />
          <XAxis
            type="number"
            stroke="#ffffff30"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            unit={currency === 'USD' ? 'M US$' : 'M R$'}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke="#ffffff60"
            fontSize={9}
            width={130}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(_v: number, _n: string, item: { payload?: { rawBRL: number } }) => [
              item.payload ? formatCompactMoney(item.payload.rawBRL, currency) : '',
              'Impacto / Custo',
            ]}
          />
          <Bar dataKey="costM" radius={[0, 4, 4, 0]}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.isOurs ? '#39ff14' : '#ff3131'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
