import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Activity, 
  AlertTriangle, 
  Settings, 
  Play,
  Pause,
  Square,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Clock,
  Target
} from 'lucide-react';
import { mockOpenPositions, mockBotStatus } from '../../utils/mockData';

const Trading = () => {
  const [botStatus, setBotStatus] = useState(mockBotStatus);
  const [positions, setPositions] = useState(mockOpenPositions);
  const [selectedSymbol, setSelectedSymbol] = useState('EURUSD');
  const [tradeType, setTradeType] = useState('BUY');
  const [lotSize, setLotSize] = useState(0.1);
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');

  const symbols = ['EURUSD', 'GBPUSD', 'USDJPY', 'XAUUSD', 'USDCAD', 'AUDUSD', 'NZDUSD'];

  const handleBotToggle = () => {
    setBotStatus(prev => ({
      ...prev,
      is_autonomous_running: !prev.is_autonomous_running
    }));
  };

  const handleClosePosition = (ticket) => {
    setPositions(prev => prev.filter(pos => pos.ticket !== ticket));
  };

  const handleEmergencyClose = () => {
    if (window.confirm('Sei sicuro di voler chiudere tutte le posizioni? Questa azione non può essere annullata.')) {
      setPositions([]);
    }
  };

  const marketPrices = {
    'EURUSD': { bid: 1.0875, ask: 1.0877, spread: 0.2 },
    'GBPUSD': { bid: 1.2565, ask: 1.2567, spread: 0.2 },
    'USDJPY': { bid: 148.25, ask: 148.27, spread: 0.2 },
    'XAUUSD': { bid: 2045.67, ask: 2045.89, spread: 2.2 },
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Activity className="text-yellow-400" />
            Trading Control Center
          </h1>
          <p className="text-slate-400 mt-1">
            Controllo manuale e gestione delle operazioni di trading
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Badge 
            variant={botStatus.is_autonomous_running ? "default" : "secondary"}
            className={botStatus.is_autonomous_running ? 'bg-green-600' : 'bg-gray-600'}
          >
            {botStatus.is_autonomous_running ? 'Auto Trading ON' : 'Auto Trading OFF'}
          </Badge>
          <Button
            onClick={handleEmergencyClose}
            variant="destructive"
            className="bg-red-600 hover:bg-red-700"
            disabled={positions.length === 0}
          >
            <Square size={16} className="mr-2" />
            Emergency Close All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Trading Controls */}
        <div className="xl:col-span-1 space-y-6">
          {/* Bot Control */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Settings className="text-blue-400" size={20} />
                Bot Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center">
                <Button
                  onClick={handleBotToggle}
                  className={`w-full px-6 py-3 font-semibold ${
                    botStatus.is_autonomous_running
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {botStatus.is_autonomous_running ? (
                    <>
                      <Pause size={20} className="mr-2" />
                      Stop Auto Trading
                    </>
                  ) : (
                    <>
                      <Play size={20} className="mr-2" />
                      Start Auto Trading
                    </>
                  )}
                </Button>
              </div>
              
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400">Status:</span>
                  <span className={`font-semibold ${botStatus.is_autonomous_running ? 'text-green-400' : 'text-gray-400'}`}>
                    {botStatus.is_autonomous_running ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400">Broker:</span>
                  <span className="text-green-400 font-semibold">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Positions:</span>
                  <span className="text-white font-semibold">{positions.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Manual Trading */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="text-green-400" size={20} />
                Manual Trading
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-slate-400 text-sm mb-2 block">Symbol</label>
                <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                  <SelectTrigger className="bg-slate-800 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    {symbols.map(symbol => (
                      <SelectItem key={symbol} value={symbol}>{symbol}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant={tradeType === 'BUY' ? 'default' : 'outline'}
                  onClick={() => setTradeType('BUY')}
                  className={tradeType === 'BUY' ? 'bg-green-600 hover:bg-green-700' : 'border-slate-600'}
                >
                  <TrendingUp size={16} className="mr-2" />
                  BUY
                </Button>
                <Button 
                  variant={tradeType === 'SELL' ? 'default' : 'outline'}
                  onClick={() => setTradeType('SELL')}
                  className={tradeType === 'SELL' ? 'bg-red-600 hover:bg-red-700' : 'border-slate-600'}
                >
                  <TrendingDown size={16} className="mr-2" />
                  SELL
                </Button>
              </div>

              <div>
                <label className="text-slate-400 text-sm mb-2 block">Lot Size</label>
                <Input
                  type="number"
                  step="0.01"
                  value={lotSize}
                  onChange={(e) => setLotSize(parseFloat(e.target.value))}
                  className="bg-slate-800 border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-sm mb-2 block">Stop Loss</label>
                  <Input
                    type="number"
                    step="0.0001"
                    placeholder="Optional"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    className="bg-slate-800 border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-sm mb-2 block">Take Profit</label>
                  <Input
                    type="number"
                    step="0.0001"
                    placeholder="Optional"
                    value={takeProfit}
                    onChange={(e) => setTakeProfit(e.target.value)}
                    className="bg-slate-800 border-slate-700"
                  />
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Place Order
              </Button>
            </CardContent>
          </Card>

          {/* Market Prices */}
          <Card className="bg-slate-900/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <RefreshCw className="text-purple-400" size={20} />
                Market Prices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(marketPrices).map(([symbol, prices]) => (
                  <div key={symbol} className="bg-slate-800/50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-white">{symbol}</span>
                      <span className="text-xs text-slate-400">Spread: {prices.spread}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-red-400">
                        Bid: {prices.bid}
                      </div>
                      <div className="text-green-400">
                        Ask: {prices.ask}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Open Positions */}
        <div className="xl:col-span-2">
          <Card className="bg-slate-900/50 border-slate-700 h-full">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="text-yellow-400" size={20} />
                  Open Positions ({positions.length})
                </div>
                <Button variant="outline" size="sm" className="border-slate-600">
                  <RefreshCw size={16} className="mr-2" />
                  Refresh
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {positions.length > 0 ? (
                <div className="space-y-4">
                  {positions.map((position) => (
                    <div key={position.ticket} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant={position.type === 'BUY' ? 'default' : 'secondary'}
                            className={position.type === 'BUY' ? 'bg-green-600' : 'bg-red-600'}
                          >
                            {position.type}
                          </Badge>
                          <span className="font-bold text-lg text-white">{position.symbol}</span>
                          <span className="text-slate-400">Vol: {position.volume}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`font-bold text-lg ${position.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {position.profit >= 0 ? '+' : ''}€{position.profit.toFixed(2)}
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleClosePosition(position.ticket)}
                          >
                            Close
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400 mb-1">Entry Price</p>
                          <p className="font-semibold text-white">{position.price_open}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Stop Loss</p>
                          <p className="font-semibold text-red-400">{position.sl}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Take Profit</p>
                          <p className="font-semibold text-green-400">{position.tp}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Time</p>
                          <p className="font-semibold text-white flex items-center gap-1">
                            <Clock size={14} />
                            {new Date(position.time).toLocaleTimeString('it-IT', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-slate-600">
                        <p className="text-xs text-slate-400">
                          Ticket: #{position.ticket}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Activity className="mx-auto mb-4 text-slate-600" size={48} />
                  <p className="text-slate-400 text-lg mb-2">Nessuna posizione aperta</p>
                  <p className="text-slate-500 text-sm">
                    Le posizioni aperte dal sistema di trading automatico o manuale appariranno qui
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Trading;