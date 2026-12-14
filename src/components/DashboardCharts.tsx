import React, { useEffect, useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, LineChart, Line, Legend
} from 'recharts';

const data = [
  { name: '00:00', threats: 45, blocked: 44, savings: 1200 },
  { name: '04:00', threats: 52, blocked: 52, savings: 1500 },
  { name: '08:00', threats: 88, blocked: 85, savings: 3200 },
  { name: '12:00', threats: 65, blocked: 65, savings: 2100 },
  { name: '16:00', threats: 120, blocked: 118, savings: 5400 },
  { name: '20:00', threats: 95, blocked: 95, savings: 2800 },
];

const COLORS = ['#00FF41', '#FF6200', '#00F2FF', '#FFFFFF'];

export const ScadaHealthChart: React.FC = () => {
  const [healthData, setHealthData] = useState([]);

  useEffect(() => {
    fetch('/api/charts/scada-health')
      .then(res => res.json())
      .then(data => setHealthData(data));
  }, []);

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={healthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#ffffff20" 
            fontSize={9} 
            tickLine={false} 
            axisLine={false} 
            className="font-hacker"
          />
          <YAxis 
            stroke="#ffffff20" 
            fontSize={9} 
            tickLine={false} 
            axisLine={false} 
            domain={[80, 100]}
            className="font-hacker"
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#000000', border: '1px solid #00FF4150', borderRadius: '12px', backdropFilter: 'blur(8px)' }}
            itemStyle={{ fontSize: '11px', fontFamily: 'VT323', color: '#00FF41' }}
          />
          <Legend 
            wrapperStyle={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '2px', paddingTop: '15px', fontFamily: 'VT323' }}
          />
          <Line type="monotone" dataKey="FPSO_P93" stroke="#00FF41" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="REPLAN" stroke="#FF6200" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="REDUC" stroke="#00F2FF" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="P-93" stroke="#00FF41" strokeWidth={1} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ThreatTrendChart: React.FC = () => (
  <div className="h-[340px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF6200" stopOpacity={0.4}/>
            <stop offset="95%" stopColor="#FF6200" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00FF41" stopOpacity={0.4}/>
            <stop offset="95%" stopColor="#00FF41" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
        <XAxis 
          dataKey="name" 
          stroke="#ffffff20" 
          fontSize={9} 
          tickLine={false} 
          axisLine={false} 
          className="font-hacker"
        />
        <YAxis 
          stroke="#ffffff20" 
          fontSize={9} 
          tickLine={false} 
          axisLine={false} 
          className="font-hacker"
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#000000', border: '1px solid #00FF4130', borderRadius: '12px', backdropFilter: 'blur(8px)' }}
          itemStyle={{ fontSize: '11px', fontFamily: 'VT323', color: '#00FF41' }}
        />
        <Area 
          type="monotone" 
          dataKey="threats" 
          stroke="#FF6200" 
          fillOpacity={1} 
          fill="url(#colorThreats)" 
          strokeWidth={3}
        />
        <Area 
          type="monotone" 
          dataKey="blocked" 
          stroke="#00FF41" 
          fillOpacity={1} 
          fill="url(#colorBlocked)" 
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export const SavingsChart: React.FC = () => (
  <div className="h-[340px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
        <XAxis 
          dataKey="name" 
          stroke="#ffffff20" 
          fontSize={9} 
          tickLine={false} 
          axisLine={false} 
          className="font-hacker"
        />
        <YAxis 
          stroke="#ffffff20" 
          fontSize={9} 
          tickLine={false} 
          axisLine={false} 
          className="font-hacker"
        />
        <Tooltip 
          cursor={{ fill: '#00FF4105' }}
          contentStyle={{ backgroundColor: '#000000', border: '1px solid #00FF4130', borderRadius: '12px', backdropFilter: 'blur(8px)' }}
          itemStyle={{ fontSize: '11px', fontFamily: 'VT323', color: '#00FF41' }}
        />
        <Bar dataKey="savings" radius={[12, 12, 0, 0]}>
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={COLORS[index % COLORS.length]} 
              fillOpacity={0.8}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);
