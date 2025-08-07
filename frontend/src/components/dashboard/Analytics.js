import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  BarChart3,
  PieChart as PieChartIcon,
  Download
} from 'lucide-react';
import { mockEquityData, mockRecentTrades, mockLifetimeStats } from '../../utils/mockData';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');

  // Dati per i grafici
  const equityData = mockEquityData.map(item => ({
    ...item,
    date: new Date(item.time).toLocaleDateString('it-IT', { 
      month: 'short', 
      day: 'numeric' 
    })
  }));

  const tradesByMonth = [
    { month: 'Gen', trades: 45, profit: 850 },
    { month: 'Feb', trades: 52, profit: 1200 },
    { month: 'Mar', trades: 38, profit: 920 },
    { month: 'Apr', trades: 61, profit: 1450 },
    { month: 'Mag', trades: 51, profit: 1147 }
  ];

  const symbolDistribution = [
    { name: 'EURUSD', value: 35, color: '#3B82F6' },
    { name: 'GBPUSD', value: 25, color: '#10B981' },
    { name: 'USDJPY', value: 20, color: '#F59E0B' },
    { name: 'XAUUSD', value: 15, color: '#EF4444' },
    { name: 'Others', value: 5, color: '#8B5CF6' }
  ];

  const performanceMetrics = [
    { label: 'Total Return', value: `+${mockLifetimeStats.total_growth_percent}%`, color: 'text-green-400' },
    { label: 'Sharpe Ratio', value: mockLifetimeStats.sharpe_ratio, color: 'text-blue-400' },
    { label: 'Sortino Ratio', value: mockLifetimeStats.sortino_ratio, color: 'text-purple-400' },
    { label: 'Calmar Ratio', value: mockLifetimeStats.calmar_ratio, color: 'text-yellow-400' },
    { label: 'Max Drawdown', value: `${mockLifetimeStats.max_drawdown_percent}%`, color: 'text-red-400' },
    { label: 'Profit Factor', value: mockLifetimeStats.profit_factor, color: 'text-green-400' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg">
          <p className="text-slate-300">{`${label}`}</p>
          <p className="text-green-400">
            {`Equity: €${payload[0].value.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <TrendingUp className="text-green-400" />
            Analytics Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Analisi dettagliata delle performance e statistiche di trading
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-slate-800 rounded-lg p-1">
            {['7d', '30d', '90d', '1y'].map((period) => (
              <Button
                key={period}
                variant={timeRange === period ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTimeRange(period)}
                className={timeRange === period ? 'bg-blue-600' : 'text-slate-400'}
              >
                {period}
              </Button>
            ))}
          </div>
          <Button className="bg-green-600 hover:bg-green-700">
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {performanceMetrics.map((metric, index) => (
          <Card key={index} className="bg-slate-900/50 border-slate-700">
            <CardContent className="p-4 text-center">
              <p className="text-slate-400 text-sm mb-1">{metric.label}</p>
              <p className={`text-lg font-bold ${metric.color}`}>
                {metric.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Equity Curve */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <LineChart className="text-green-400" size={20} />
              Curva di Equity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={equityData}>
                  <defs>
                    <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#64748B"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="#64748B"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    tickFormatter={(value) => `€${value.toLocaleString()}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="equity"
                    stroke="#10B981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#equityGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Performance */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="text-blue-400" size={20} />
              Performance Mensile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tradesByMonth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#64748B"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="#64748B"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1E293B',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#F1F5F9'
                    }}
                  />
                  <Bar dataKey="profit" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Symbol Distribution */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <PieChartIcon className="text-purple-400" size={20} />
              Distribuzione Simboli
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={symbolDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                    >
                      {symbolDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid #334155',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-2">
                {symbolDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-slate-300 text-sm">{item.name}</span>
                    <span className="text-slate-500 text-sm">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Trades Performance */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="text-yellow-400" size={20} />
              Trades Recenti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {mockRecentTrades.map((trade, index) => (
                <div key={trade.id} className="bg-slate-800/50 p-3 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={trade.trade_type === 'BUY' ? 'default' : 'secondary'}
                        className={trade.trade_type === 'BUY' ? 'bg-green-600' : 'bg-red-600'}
                      >
                        {trade.trade_type}
                      </Badge>
                      <span className="font-semibold text-white">{trade.symbol}</span>
                      <span className="text-slate-400 text-xs">
                        {new Date(trade.timestamp).toLocaleDateString('it-IT')}
                      </span>
                    </div>
                    <div className={`font-bold text-sm ${trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {trade.pnl >= 0 ? '+' : ''}€{trade.pnl.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>Entry: {trade.entry_price}</span>
                    <span>Vol: {trade.quantity}</span>
                    <span>{trade.strategy}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Statistics */}
      <Card className="bg-slate-900/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Statistiche Avanzate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">156</p>
              <p className="text-slate-400 text-sm">Trades Vincenti</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-400">91</p>
              <p className="text-slate-400 text-sm">Trades Perdenti</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">€48.50</p>
              <p className="text-slate-400 text-sm">Profitto Medio</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-400">2.4 giorni</p>
              <p className="text-slate-400 text-sm">Durata Media Trade</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;