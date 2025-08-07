// Mock data per la dashboard Zeus X
export const mockBotStatus = {
  is_connected_to_broker: true,
  is_autonomous_running: true
};

export const mockPerformanceStats = {
  total_trades: 247,
  winning_trades: 156,
  losing_trades: 91,
  win_rate_percent: 63.2,
  open_positions: 3,
  total_pnl: 4567.89
};

export const mockLifetimeStats = {
  account_age_days: 145,
  initial_balance: 10000.00,
  current_equity: 14567.89,
  total_growth_percent: 45.68,
  annualized_return_percent: 115.2,
  win_rate_percent: 63.2,
  profit_factor: 1.8,
  sharpe_ratio: 1.42,
  sortino_ratio: 2.1,
  calmar_ratio: 3.8,
  max_drawdown_percent: 8.5
};

export const mockOpenPositions = [
  {
    ticket: 123456789,
    symbol: 'EURUSD',
    type: 'BUY',
    volume: 0.1,
    time: '2024-01-15T10:30:00Z',
    price_open: 1.0845,
    sl: 1.0825,
    tp: 1.0875,
    profit: 25.50
  },
  {
    ticket: 123456790,
    symbol: 'GBPUSD',
    type: 'SELL',
    volume: 0.05,
    time: '2024-01-15T11:15:00Z',
    price_open: 1.2567,
    sl: 1.2587,
    tp: 1.2537,
    profit: -8.20
  },
  {
    ticket: 123456791,
    symbol: 'XAUUSD',
    type: 'BUY',
    volume: 0.01,
    time: '2024-01-15T12:00:00Z',
    price_open: 2045.67,
    sl: 2035.00,
    tp: 2065.00,
    profit: 45.80
  }
];

export const mockRecentTrades = [
  {
    id: 1,
    timestamp: '2024-01-15T09:30:00Z',
    symbol: 'EURUSD',
    trade_type: 'BUY',
    status: 'CLOSED',
    entry_price: 1.0830,
    quantity: 0.1,
    strategy: 'TrendFollowing',
    ticket_id: 123456788,
    pnl: 45.20
  },
  {
    id: 2,
    timestamp: '2024-01-15T08:45:00Z',
    symbol: 'GBPUSD',
    trade_type: 'SELL',
    status: 'CLOSED',
    entry_price: 1.2580,
    quantity: 0.05,
    strategy: 'MeanReversion',
    ticket_id: 123456787,
    pnl: -15.30
  },
  {
    id: 3,
    timestamp: '2024-01-15T08:00:00Z',
    symbol: 'USDJPY',
    trade_type: 'BUY',
    status: 'CLOSED',
    entry_price: 148.25,
    quantity: 0.1,
    strategy: 'Breakout',
    ticket_id: 123456786,
    pnl: 78.90
  }
];

export const mockLogs = [
  '2024-01-15 14:30:15 - SUCCESS - ✅ ORDINE ESEGUITO: Ticket #123456791 | XAUUSD BUY @ 2045.67',
  '2024-01-15 14:25:10 - INFO - --- Analisi per XAUUSD ---',
  '2024-01-15 14:25:05 - ANALYZE - Regime di Mercato per XAUUSD: TRENDING',
  '2024-01-15 14:20:00 - INFO - --- ⏰ Inizio Nuovo Ciclo Decisionale ---',
  '2024-01-15 14:19:55 - SUCCESS - ✅ Ciclo completato. Pausa di 300 secondi.',
  '2024-01-15 14:15:30 - TRADE - 🛡️ Trailing Stop Aggiornato per #123456789 a 1.0840',
  '2024-01-15 14:10:25 - WARNING - Simbolo GBPUSD in cooldown fino alle 14:30:00',
  '2024-01-15 14:05:20 - SUCCESS - Fear & Greed Index recuperato con successo: 45.30',
  '2024-01-15 14:00:15 - INFO - 📰 Filtro Notizie Economiche: Nessun evento ad alto impatto',
  '2024-01-15 13:55:10 - METRIC - 🎯 Raggiunto 1R per #123456789. Eseguo Scaling Out del 50%'
];

export const mockEquityData = [
  { time: '2024-01-01', equity: 10000 },
  { time: '2024-01-02', equity: 10150 },
  { time: '2024-01-03', equity: 10080 },
  { time: '2024-01-04', equity: 10280 },
  { time: '2024-01-05', equity: 10450 },
  { time: '2024-01-08', equity: 10320 },
  { time: '2024-01-09', equity: 10580 },
  { time: '2024-01-10', equity: 10720 },
  { time: '2024-01-11', equity: 10890 },
  { time: '2024-01-12', equity: 11050 },
  { time: '2024-01-15', equity: 14567.89 }
];

export const mockOhlcData = [
  { time: '2024-01-15T08:00:00Z', open: 1.0820, high: 1.0845, low: 1.0815, close: 1.0840, volume: 1250 },
  { time: '2024-01-15T09:00:00Z', open: 1.0840, high: 1.0855, low: 1.0825, close: 1.0850, volume: 1380 },
  { time: '2024-01-15T10:00:00Z', open: 1.0850, high: 1.0865, low: 1.0835, close: 1.0845, volume: 1420 },
  { time: '2024-01-15T11:00:00Z', open: 1.0845, high: 1.0860, low: 1.0830, close: 1.0855, volume: 1100 },
  { time: '2024-01-15T12:00:00Z', open: 1.0855, high: 1.0875, low: 1.0850, close: 1.0870, volume: 1650 },
  { time: '2024-01-15T13:00:00Z', open: 1.0870, high: 1.0880, low: 1.0860, close: 1.0875, volume: 1200 },
  { time: '2024-01-15T14:00:00Z', open: 1.0875, high: 1.0885, low: 1.0865, close: 1.0880, volume: 1350 }
];