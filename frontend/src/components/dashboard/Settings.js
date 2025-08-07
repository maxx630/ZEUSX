import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { 
  Settings as SettingsIcon, 
  Save, 
  RefreshCw, 
  Shield,
  Bell,
  TrendingUp,
  AlertTriangle,
  Database,
  Wifi,
  Lock
} from 'lucide-react';

const Settings = () => {
  const [settings, setSettings] = useState({
    // Trading Settings
    minScoreToTrade: 2.0,
    defaultRiskPercent: 1.0,
    maxSpreadPips: 3.0,
    riskRewardRatio: 1.5,
    atrStopLossMultiplier: 2.5,
    
    // Risk Management
    circuitBreakerEnabled: true,
    maxDailyDrawdown: 2.0,
    maxConsecutiveLosses: 3,
    trailingStopEnabled: true,
    scalingOutEnabled: true,
    scalingOutPercentage: 50,
    
    // Notifications
    telegramEnabled: true,
    emailEnabled: false,
    webhookEnabled: false,
    notifyOnTrades: true,
    notifyOnManagement: true,
    notifyOnErrors: true,
    
    // Advanced
    newsFilterEnabled: true,
    sentimentAnalysisEnabled: true,
    multiTimeframeEnabled: true,
    aiPredictorEnabled: false,
    
    // API & Security
    apiKey: 'zeus_api_key_2024',
    brokerConnection: 'MetaTrader 5',
    databaseBackup: true,
    logLevel: 'INFO'
  });

  const [isDirty, setIsDirty] = useState(false);

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setIsDirty(true);
  };

  const handleSave = () => {
    // Simula il salvataggio delle impostazioni
    setIsDirty(false);
    // Qui implementeresti la chiamata API per salvare le impostazioni
    console.log('Settings saved:', settings);
  };

  const handleReset = () => {
    // Reset alle impostazioni di default
    setIsDirty(false);
    // Qui implementeresti il reset delle impostazioni
  };

  const SettingCard = ({ title, description, icon: Icon, children, iconColor = "text-blue-400" }) => (
    <Card className="bg-slate-900/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Icon className={iconColor} size={20} />
          {title}
        </CardTitle>
        <p className="text-slate-400 text-sm">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
      </CardContent>
    </Card>
  );

  const SettingRow = ({ label, description, children }) => (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1">
        <label className="text-white font-medium">{label}</label>
        {description && <p className="text-slate-400 text-sm mt-1">{description}</p>}
      </div>
      <div className="ml-4">
        {children}
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <SettingsIcon className="text-gray-400" />
            System Settings
          </h1>
          <p className="text-slate-400 mt-1">
            Configura i parametri di trading e le impostazioni del sistema Zeus X
          </p>
        </div>

        <div className="flex items-center gap-4">
          {isDirty && (
            <Badge variant="secondary" className="bg-yellow-600">
              Modifiche non salvate
            </Badge>
          )}
          <Button variant="outline" onClick={handleReset} className="border-slate-600">
            <RefreshCw size={16} className="mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            <Save size={16} className="mr-2" />
            Salva Impostazioni
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trading Parameters */}
        <SettingCard 
          title="Parametri di Trading" 
          description="Configurazione principale per le decisioni di trading"
          icon={TrendingUp}
          iconColor="text-green-400"
        >
          <SettingRow
            label="Punteggio Minimo per Trading"
            description="Soglia minima per eseguire un trade"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.minScoreToTrade}
              onChange={(e) => updateSetting('minScoreToTrade', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
            />
          </SettingRow>

          <SettingRow
            label="Rischio Default (%)"
            description="Percentuale di capitale da rischiare per trade"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.defaultRiskPercent}
              onChange={(e) => updateSetting('defaultRiskPercent', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
            />
          </SettingRow>

          <SettingRow
            label="Max Spread (pips)"
            description="Spread massimo consentito per aprire posizioni"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.maxSpreadPips}
              onChange={(e) => updateSetting('maxSpreadPips', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
            />
          </SettingRow>

          <SettingRow
            label="Risk/Reward Ratio"
            description="Rapporto rischio/rendimento target"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.riskRewardRatio}
              onChange={(e) => updateSetting('riskRewardRatio', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
            />
          </SettingRow>

          <SettingRow
            label="Moltiplicatore ATR Stop Loss"
            description="Moltiplicatore dell'ATR per calcolare lo stop loss"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.atrStopLossMultiplier}
              onChange={(e) => updateSetting('atrStopLossMultiplier', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
            />
          </SettingRow>
        </SettingCard>

        {/* Risk Management */}
        <SettingCard 
          title="Gestione del Rischio" 
          description="Controlli di sicurezza e protezione del capitale"
          icon={Shield}
          iconColor="text-red-400"
        >
          <SettingRow
            label="Circuit Breaker"
            description="Sistema di arresto automatico in caso di perdite eccessive"
          >
            <Switch
              checked={settings.circuitBreakerEnabled}
              onCheckedChange={(checked) => updateSetting('circuitBreakerEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Max Drawdown Giornaliero (%)"
            description="Perdita massima giornaliera prima dell'arresto automatico"
          >
            <Input
              type="number"
              step="0.1"
              value={settings.maxDailyDrawdown}
              onChange={(e) => updateSetting('maxDailyDrawdown', parseFloat(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
              disabled={!settings.circuitBreakerEnabled}
            />
          </SettingRow>

          <SettingRow
            label="Max Perdite Consecutive"
            description="Numero massimo di trade perdenti consecutivi"
          >
            <Input
              type="number"
              value={settings.maxConsecutiveLosses}
              onChange={(e) => updateSetting('maxConsecutiveLosses', parseInt(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
              disabled={!settings.circuitBreakerEnabled}
            />
          </SettingRow>

          <SettingRow
            label="Trailing Stop"
            description="Attiva il trailing stop automatico"
          >
            <Switch
              checked={settings.trailingStopEnabled}
              onCheckedChange={(checked) => updateSetting('trailingStopEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Scaling Out"
            description="Chiusura parziale delle posizioni in profitto"
          >
            <Switch
              checked={settings.scalingOutEnabled}
              onCheckedChange={(checked) => updateSetting('scalingOutEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Percentuale Scaling Out (%)"
            description="Percentuale di posizione da chiudere"
          >
            <Input
              type="number"
              value={settings.scalingOutPercentage}
              onChange={(e) => updateSetting('scalingOutPercentage', parseInt(e.target.value))}
              className="w-20 bg-slate-800 border-slate-700"
              disabled={!settings.scalingOutEnabled}
            />
          </SettingRow>
        </SettingCard>

        {/* Notifications */}
        <SettingCard 
          title="Notifiche" 
          description="Configurazione delle notifiche per eventi importanti"
          icon={Bell}
          iconColor="text-yellow-400"
        >
          <SettingRow
            label="Notifiche Telegram"
            description="Invia notifiche tramite bot Telegram"
          >
            <Switch
              checked={settings.telegramEnabled}
              onCheckedChange={(checked) => updateSetting('telegramEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Notifiche Email"
            description="Invia notifiche via email"
          >
            <Switch
              checked={settings.emailEnabled}
              onCheckedChange={(checked) => updateSetting('emailEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Webhook"
            description="Invia notifiche a webhook personalizzato"
          >
            <Switch
              checked={settings.webhookEnabled}
              onCheckedChange={(checked) => updateSetting('webhookEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Notifica Nuovi Trade"
            description="Avvisa quando viene aperto un nuovo trade"
          >
            <Switch
              checked={settings.notifyOnTrades}
              onCheckedChange={(checked) => updateSetting('notifyOnTrades', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Notifica Gestione Posizioni"
            description="Avvisa per trailing stop e scaling out"
          >
            <Switch
              checked={settings.notifyOnManagement}
              onCheckedChange={(checked) => updateSetting('notifyOnManagement', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Notifica Errori"
            description="Avvisa per errori di connessione e problemi"
          >
            <Switch
              checked={settings.notifyOnErrors}
              onCheckedChange={(checked) => updateSetting('notifyOnErrors', checked)}
            />
          </SettingRow>
        </SettingCard>

        {/* Advanced Features */}
        <SettingCard 
          title="Funzioni Avanzate" 
          description="Filtri avanzati e intelligenza artificiale"
          icon={Database}
          iconColor="text-purple-400"
        >
          <SettingRow
            label="Filtro Notizie Economiche"
            description="Blocca il trading durante eventi ad alto impatto"
          >
            <Switch
              checked={settings.newsFilterEnabled}
              onCheckedChange={(checked) => updateSetting('newsFilterEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Analisi Sentiment"
            description="Utilizza il Fear & Greed Index per filtrare i trade"
          >
            <Switch
              checked={settings.sentimentAnalysisEnabled}
              onCheckedChange={(checked) => updateSetting('sentimentAnalysisEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Filtro Multi-Timeframe"
            description="Conferma i segnali su timeframe superiori"
          >
            <Switch
              checked={settings.multiTimeframeEnabled}
              onCheckedChange={(checked) => updateSetting('multiTimeframeEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="AI Predictor"
            description="Utilizza predizioni AI avanzate"
          >
            <Switch
              checked={settings.aiPredictorEnabled}
              onCheckedChange={(checked) => updateSetting('aiPredictorEnabled', checked)}
            />
          </SettingRow>

          <SettingRow
            label="Livello Log"
            description="Dettaglio dei log di sistema"
          >
            <Select 
              value={settings.logLevel} 
              onValueChange={(value) => updateSetting('logLevel', value)}
            >
              <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="DEBUG">DEBUG</SelectItem>
                <SelectItem value="INFO">INFO</SelectItem>
                <SelectItem value="WARNING">WARNING</SelectItem>
                <SelectItem value="ERROR">ERROR</SelectItem>
              </SelectContent>
            </Select>
          </SettingRow>

          <SettingRow
            label="Backup Database"
            description="Backup automatico giornaliero del database"
          >
            <Switch
              checked={settings.databaseBackup}
              onCheckedChange={(checked) => updateSetting('databaseBackup', checked)}
            />
          </SettingRow>
        </SettingCard>
      </div>

      {/* System Info */}
      <Card className="bg-slate-900/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Lock className="text-blue-400" size={20} />
            Informazioni Sistema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-slate-400 text-sm mb-2">Versione Sistema</p>
              <p className="text-white font-semibold">Zeus X v3.1.0</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-2">Broker</p>
              <p className="text-white font-semibold">{settings.brokerConnection}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-2">API Key</p>
              <div className="flex items-center gap-2">
                <Input
                  type="password"
                  value={settings.apiKey}
                  readOnly
                  className="bg-slate-800 border-slate-700 text-xs"
                />
                <Button size="sm" variant="outline" className="border-slate-600">
                  Regenerate
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;