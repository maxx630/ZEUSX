import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Activity, 
  TrendingUp, 
  DollarSign, 
  Users,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Zap,
  BarChart3
} from 'lucide-react';
import { mockBotStatus, mockPerformanceStats, mockLifetimeStats, mockOpenPositions } from '../../utils/mockData';

const Overview = () => {
  const [botStatus, setBotStatus] = useState(mockBotStatus);
  const [performanceStats, setPerformanceStats] = useState(mockPerformanceStats);
  const [lifetimeStats, setLifetimeStats] = useState(mockLifetimeStats);
  const [openPositions, setOpenPositions] = useState(mockOpenPositions);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleBotToggle = () => {
    setBotStatus(prev => ({
      ...prev,
      is_autonomous_running: !prev.is_autonomous_running
    }));
  };

  const StatCard = ({ title, value, icon: Icon, trend, color = "blue" }) => {
    const colorClasses = {
      blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      green: "bg-green-500/10 text-green-400 border-green-500/20",
      red: "bg-red-500/10 text-red-400 border-red-500/20",
      yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      purple: "bg-purple-500/10 text-purple-400 border-purple-500/20"
    };

    return (
      <Card className="bg-slate-900/50 border-slate-700 hover:bg-slate-900/70 transition-all duration-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">{title}</p>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
              {trend && (
                <div className={`flex items-center mt-2 text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  <TrendingUp size={14} className={trend < 0 ? 'rotate-180' : ''} />
                  <span className="ml-1">{Math.abs(trend)}%</span>
                </div>
              )}
            </div>
            <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
              <Icon size={24} />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-slate-900" />
            </div>
            Zeus X Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            {currentTime.toLocaleString('it-IT')} • Quantum Trading System v3.1.0
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant={botStatus.is_connected_to_broker ? "success" : "destructive"} className="px-3 py-1">
            {botStatus.is_connected_to_broker ? (
              <>
                <CheckCircle size={14} className="mr-1" />
                Broker Connected
              </>
            ) : (
              <>
                <AlertTriangle size={14} className="mr-1" />
                Broker Disconnected
              </>
            )}
          </Badge>

          <Button
            onClick={handleBotToggle}
            className={`px-6 py-2 font-semibold ${
              botStatus.is_autonomous_running
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {botStatus.is_autonomous_running ? (
              <>
                <Pause size={16} className="mr-2" />
                Stop Trading
              </>
            ) : (
              <>
                <Play size={16} className="mr-2" />
                Start Trading
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total P&L"
          value={`€${performanceStats.total_pnl.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`}
          icon={DollarSign}
          trend={12.5}
          color="green"
        />
        <StatCard
          title="Win Rate"
          value={`${performanceStats.win_rate_percent}%`}
          icon={Target}
          trend={3.2}
          color="blue"
        />
        <StatCard
          title="Open Positions"
          value={performanceStats.open_positions}
          icon={Activity}
          color="yellow"
        />
        <StatCard
          title="Total Trades"
          value={performanceStats.total_trades}
          icon={BarChart3}
          trend={8.1}
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Performance */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="text-green-400" size={20} />
              Account Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-slate-400 text-sm">Current Equity</p>
                <p className="text-xl font-bold text-white">
                  €{lifetimeStats.current_equity.toLocaleString('it-IT', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-slate-400 text-sm">Growth</p>
                <p className="text-xl font-bold text-green-400">
                  +{lifetimeStats.total_growth_percent}%
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Annualized Return</span>
                <span className="text-green-400 font-semibold">{lifetimeStats.annualized_return_percent}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Sharpe Ratio</span>
                <span className="text-blue-400 font-semibold">{lifetimeStats.sharpe_ratio}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max Drawdown</span>
                <span className="text-red-400 font-semibold">{lifetimeStats.max_drawdown_percent}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Profit Factor</span>
                <span className="text-yellow-400 font-semibold">{lifetimeStats.profit_factor}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Open Positions */}
        <Card className="bg-slate-900/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="text-yellow-400" size={20} />
              Open Positions ({openPositions.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {openPositions.map((position, index) => (
                <div key={position.ticket} className="bg-slate-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={position.type === 'BUY' ? 'default' : 'secondary'}
                        className={position.type === 'BUY' ? 'bg-green-600' : 'bg-red-600'}
                      >
                        {position.type}
                      </Badge>
                      <span className="font-semibold text-white">{position.symbol}</span>
                      <span className="text-slate-400 text-sm">Vol: {position.volume}</span>
                    </div>
                    <div className={`font-bold ${position.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {position.profit >= 0 ? '+' : ''}€{position.profit.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>Entry: {position.price_open}</span>
                    <span>SL: {position.sl} | TP: {position.tp}</span>
                    <span>#{position.ticket}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card className="bg-slate-900/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Activity className="text-blue-400" size={20} />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                botStatus.is_autonomous_running ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
              }`}>
                {botStatus.is_autonomous_running ? <Play size={24} /> : <Pause size={24} />}
              </div>
              <h3 className="font-semibold text-white">Trading Engine</h3>
              <p className={`text-sm ${botStatus.is_autonomous_running ? 'text-green-400' : 'text-gray-400'}`}>
                {botStatus.is_autonomous_running ? 'Active' : 'Stopped'}
              </p>
            </div>

            <div className="text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                botStatus.is_connected_to_broker ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                <CheckCircle size={24} />
              </div>
              <h3 className="font-semibold text-white">Broker Connection</h3>
              <p className={`text-sm ${botStatus.is_connected_to_broker ? 'text-green-400' : 'text-red-400'}`}>
                {botStatus.is_connected_to_broker ? 'Connected' : 'Disconnected'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center bg-blue-500/20 text-blue-400">
                <Clock size={24} />
              </div>
              <h3 className="font-semibold text-white">Account Age</h3>
              <p className="text-sm text-blue-400">
                {lifetimeStats.account_age_days} days
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;