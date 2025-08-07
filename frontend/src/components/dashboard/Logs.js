import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { 
  ScrollText, 
  Search, 
  Download, 
  RefreshCw,
  Play,
  Pause,
  Trash2,
  Filter
} from 'lucide-react';
import { mockLogs } from '../../utils/mockData';

const Logs = () => {
  const [logs, setLogs] = useState(mockLogs);
  const [filteredLogs, setFilteredLogs] = useState(mockLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [logLevel, setLogLevel] = useState('ALL');
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const logsEndRef = useRef(null);
  const logsContainerRef = useRef(null);

  useEffect(() => {
    if (isAutoScroll && !isPaused) {
      scrollToBottom();
    }
  }, [logs, isAutoScroll, isPaused]);

  useEffect(() => {
    filterLogs();
  }, [logs, searchTerm, logLevel]);

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filterLogs = () => {
    let filtered = logs;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(log =>
        log.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by log level
    if (logLevel !== 'ALL') {
      filtered = filtered.filter(log =>
        log.includes(`- ${logLevel} -`)
      );
    }

    setFilteredLogs(filtered);
  };

  const getLogLevel = (logText) => {
    if (logText.includes('- SUCCESS -')) return 'SUCCESS';
    if (logText.includes('- ERROR -')) return 'ERROR';
    if (logText.includes('- WARNING -')) return 'WARNING';
    if (logText.includes('- CRITICAL -')) return 'CRITICAL';
    if (logText.includes('- TRADE -')) return 'TRADE';
    if (logText.includes('- ANALYZE -')) return 'ANALYZE';
    if (logText.includes('- METRIC -')) return 'METRIC';
    return 'INFO';
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'SUCCESS': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'ERROR': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'WARNING': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'CRITICAL': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'TRADE': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'ANALYZE': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      case 'METRIC': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const formatLogText = (logText) => {
    // Rimuove il timestamp e il livello per mostrare solo il messaggio
    const parts = logText.split(' - ');
    if (parts.length >= 3) {
      return parts.slice(2).join(' - ');
    }
    return logText;
  };

  const getLogTimestamp = (logText) => {
    const parts = logText.split(' - ');
    return parts[0] || '';
  };

  const handleRefresh = () => {
    // Simula il refresh dei log (in realtà, aggiungerebbe nuovi log)
    const newLog = `${new Date().toLocaleString('sv-SE').replace('T', ' ').slice(0, 19)} - INFO - 🔄 Log refreshed manually`;
    setLogs(prev => [newLog, ...prev]);
  };

  const handleClear = () => {
    setLogs([]);
    setFilteredLogs([]);
  };

  const handleDownload = () => {
    const logData = filteredLogs.join('\n');
    const blob = new Blob([logData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zeus-logs-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const logLevels = ['ALL', 'INFO', 'SUCCESS', 'WARNING', 'ERROR', 'CRITICAL', 'TRADE', 'ANALYZE', 'METRIC'];

  return (
    <div className="p-6 space-y-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ScrollText className="text-purple-400" />
            System Logs
          </h1>
          <p className="text-slate-400 mt-1">
            Monitoraggio in tempo reale delle attività del sistema Zeus X
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-slate-600">
            {filteredLogs.length} logs
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={togglePause}
            className={`border-slate-600 ${isPaused ? 'text-yellow-400' : 'text-green-400'}`}
          >
            {isPaused ? <Play size={16} className="mr-2" /> : <Pause size={16} className="mr-2" />}
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleRefresh} className="border-slate-600">
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload} className="border-slate-600">
            <Download size={16} className="mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear} className="border-red-600 text-red-400">
            <Trash2 size={16} className="mr-2" />
            Clear
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-slate-900/50 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="text-slate-400" size={16} />
              <Select value={logLevel} onValueChange={setLogLevel}>
                <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {logLevels.map(level => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-slate-400 text-sm">Auto-scroll</label>
              <input
                type="checkbox"
                checked={isAutoScroll}
                onChange={(e) => setIsAutoScroll(e.target.checked)}
                className="w-4 h-4"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Display */}
      <Card className="bg-slate-900/50 border-slate-700 flex-1">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ScrollText className="text-purple-400" size={20} />
              Live Logs
              {isPaused && <Badge variant="secondary" className="bg-yellow-600">PAUSED</Badge>}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div 
            ref={logsContainerRef}
            className="h-96 overflow-y-auto font-mono text-sm bg-black/30 p-4"
            style={{ maxHeight: '500px' }}
          >
            {filteredLogs.length > 0 ? (
              <div className="space-y-1">
                {filteredLogs.map((log, index) => {
                  const level = getLogLevel(log);
                  const timestamp = getLogTimestamp(log);
                  const message = formatLogText(log);
                  
                  return (
                    <div 
                      key={index} 
                      className="flex items-start gap-3 py-1 px-2 rounded hover:bg-slate-800/30 transition-colors"
                    >
                      <div className="text-slate-500 text-xs font-mono min-w-fit">
                        {timestamp}
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`text-xs min-w-fit ${getLogLevelColor(level)}`}
                      >
                        {level}
                      </Badge>
                      <div className="text-slate-300 flex-1 break-all">
                        {message}
                      </div>
                    </div>
                  );
                })}
                <div ref={logsEndRef} />
              </div>
            ) : (
              <div className="text-center py-12">
                <ScrollText className="mx-auto mb-4 text-slate-600" size={48} />
                <p className="text-slate-400 text-lg mb-2">No logs available</p>
                <p className="text-slate-500 text-sm">
                  {searchTerm || logLevel !== 'ALL' 
                    ? 'No logs match your current filters'
                    : 'System logs will appear here when the trading engine is active'
                  }
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Log Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {logLevels.slice(1).map((level) => {
          const count = logs.filter(log => getLogLevel(log) === level).length;
          return (
            <Card key={level} className="bg-slate-900/50 border-slate-700">
              <CardContent className="p-3 text-center">
                <p className={`text-lg font-bold ${getLogLevelColor(level).split(' ')[0]}`}>
                  {count}
                </p>
                <p className="text-slate-400 text-xs">
                  {level}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Logs;