import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface InteractiveChartsProps {
  type: 'revenue' | 'fuel' | 'trips' | 'expenses';
  title: string;
  height?: number;
}

const InteractiveCharts: React.FC<InteractiveChartsProps> = ({ 
  type, 
  title, 
  height = 300 
}) => {
  const [data, setData] = useState<any[]>([]);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    generateData();
  }, [type, timeRange]);

  const generateData = () => {
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const newData = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      let value = 0;
      switch (type) {
        case 'revenue':
          value = Math.floor(Math.random() * 5000) + 15000;
          break;
        case 'fuel':
          value = Math.floor(Math.random() * 200) + 800;
          break;
        case 'trips':
          value = Math.floor(Math.random() * 20) + 30;
          break;
        case 'expenses':
          value = Math.floor(Math.random() * 2000) + 5000;
          break;
      }

      newData.push({
        date: date.toLocaleDateString('ro-RO', { month: 'short', day: 'numeric' }),
        value,
        fullDate: date.toISOString().split('T')[0]
      });
    }

    setData(newData);
  };

  const getColor = () => {
    switch (type) {
      case 'revenue': return '#10B981';
      case 'fuel': return '#F59E0B';
      case 'trips': return '#3B82F6';
      case 'expenses': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const formatValue = (value: number) => {
    if (type === 'revenue' || type === 'expenses') {
      return `$${value.toLocaleString()}`;
    }
    if (type === 'fuel') {
      return `${value}L`;
    }
    return value.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400">{label}</p>
          <p className="font-semibold text-slate-800 dark:text-white">
            {formatValue(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h3>
        <div className="flex space-x-2">
          {['7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                timeRange === range
                  ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        {type === 'revenue' ? (
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={getColor()} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={getColor()} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={formatValue}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={getColor()}
              fillOpacity={1}
              fill="url(#colorRevenue)"
              strokeWidth={2}
            />
          </AreaChart>
        ) : type === 'trips' ? (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              fill={getColor()}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        ) : (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={formatValue}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={getColor()}
              strokeWidth={3}
              dot={{ fill: getColor(), strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: getColor(), strokeWidth: 2 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default InteractiveCharts;