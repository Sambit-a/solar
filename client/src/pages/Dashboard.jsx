import React, { useState, useEffect } from 'react';
import { Sun, Zap, TrendingUp, AlertTriangle, Activity, Battery, Wind, Droplets, ThermometerSun } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const SolarDashboard = () => {
  const [liveData, setLiveData] = useState({
    currentPower: 4.8,
    voltage: 235,
    current: 20.4,
    temperature: 32,
    irradiance: 850,
    efficiency: 18.2,
    dailyEnergy: 24.6,
    status: 'Normal'
  });

  const [efficiencyData, setEfficiencyData] = useState([
    { time: '06:00', actual: 12.5, predicted: 14.0 },
    { time: '08:00', actual: 16.8, predicted: 17.2 },
    { time: '10:00', actual: 18.9, predicted: 18.5 },
    { time: '12:00', actual: 19.2, predicted: 19.0 },
    { time: '14:00', actual: 18.5, predicted: 18.8 },
    { time: '16:00', actual: 16.2, predicted: 17.0 },
    { time: '18:00', actual: 11.8, predicted: 13.5 }
  ]);

  const [alerts, setAlerts] = useState([
    {
      severity: 'warning',
      title: 'High Temperature Detected',
      message: 'Panel temperature exceeds optimal range. Efficiency may be reduced.',
      time: '2 min ago',
      action: 'View Details'
    },
    {
      severity: 'info',
      title: 'Peak Performance',
      message: 'System is operating at 98% of predicted capacity.',
      time: '15 min ago'
    },
    {
      severity: 'warning',
      title: 'Partial Shading',
      message: 'Array section B showing 12% reduction in output.',
      time: '1 hour ago',
      action: 'Investigate'
    }
  ]);

  const [historicalData, setHistoricalData] = useState([
    { time: '06:00', power: 1.2 },
    { time: '07:00', power: 2.8 },
    { time: '08:00', power: 3.9 },
    { time: '09:00', power: 4.5 },
    { time: '10:00', power: 5.2 },
    { time: '11:00', power: 5.6 },
    { time: '12:00', power: 5.8 },
    { time: '13:00', power: 5.5 },
    { time: '14:00', power: 5.0 },
    { time: '15:00', power: 4.2 },
    { time: '16:00', power: 3.5 },
    { time: '17:00', power: 2.1 },
    { time: '18:00', power: 0.8 }
  ]);

  useEffect(() => {
    const simulateLiveData = () => {
      setLiveData(prev => ({
        currentPower: (4.5 + Math.random() * 1.0).toFixed(1),
        voltage: (230 + Math.random() * 10).toFixed(1),
        current: (18 + Math.random() * 5).toFixed(1),
        temperature: (30 + Math.random() * 5).toFixed(1),
        irradiance: Math.floor(800 + Math.random() * 150),
        efficiency: (17.5 + Math.random() * 1.5).toFixed(1),
        dailyEnergy: (24 + Math.random() * 2).toFixed(1),
        status: Math.random() > 0.95 ? 'Warning' : 'Normal'
      }));
    };

    simulateLiveData();
    const interval = setInterval(simulateLiveData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return 'bg-red-500/20 border-red-500 text-red-400';
      case 'warning': return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'info': return 'bg-blue-500/20 border-blue-500 text-blue-400';
      default: return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      case 'warning': return <AlertTriangle className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Sun className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-bold">Solar Dashboard</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${liveData.status === 'Normal' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
              <span className="text-sm">{liveData.status}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Live Solar Monitoring</h1>
          <p className="text-gray-400">Real-time data updates every 5 seconds</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-yellow-500 transition">
            <div className="flex items-center justify-between mb-4">
              <Zap className="w-10 h-10 text-yellow-400" />
              <div className="text-right">
                <div className="text-3xl font-bold">{liveData.currentPower}</div>
                <div className="text-sm text-gray-400">kW</div>
              </div>
            </div>
            <h3 className="text-lg text-gray-300">Current Power</h3>
            <div className="mt-2 text-xs text-gray-500">Live</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition">
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-10 h-10 text-blue-400" />
              <div className="text-right">
                <div className="text-3xl font-bold">{liveData.voltage}</div>
                <div className="text-sm text-gray-400">V</div>
              </div>
            </div>
            <h3 className="text-lg text-gray-300">Voltage</h3>
            <div className="mt-2 text-xs text-gray-500">Live</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-purple-500 transition">
            <div className="flex items-center justify-between mb-4">
              <Battery className="w-10 h-10 text-purple-400" />
              <div className="text-right">
                <div className="text-3xl font-bold">{liveData.current}</div>
                <div className="text-sm text-gray-400">A</div>
              </div>
            </div>
            <h3 className="text-lg text-gray-300">Current</h3>
            <div className="mt-2 text-xs text-gray-500">Live</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-orange-500 transition">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10 text-orange-400" />
              <div className="text-right">
                <div className="text-3xl font-bold">{liveData.efficiency}</div>
                <div className="text-sm text-gray-400">%</div>
              </div>
            </div>
            <h3 className="text-lg text-gray-300">Efficiency</h3>
            <div className="mt-2 text-xs text-gray-500">Live</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <div className="flex items-center space-x-3 mb-2">
              <ThermometerSun className="w-6 h-6 text-red-400" />
              <span className="text-gray-300">Temperature</span>
            </div>
            <div className="text-2xl font-bold">{liveData.temperature}°C</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <div className="flex items-center space-x-3 mb-2">
              <Sun className="w-6 h-6 text-yellow-400" />
              <span className="text-gray-300">Irradiance</span>
            </div>
            <div className="text-2xl font-bold">{liveData.irradiance} W/m²</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <div className="flex items-center space-x-3 mb-2">
              <Battery className="w-6 h-6 text-green-400" />
              <span className="text-gray-300">Daily Energy</span>
            </div>
            <div className="text-2xl font-bold">{liveData.dailyEnergy} kWh</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <div className="flex items-center space-x-3 mb-2">
              <Activity className="w-6 h-6 text-cyan-400" />
              <span className="text-gray-300">Status</span>
            </div>
            <div className={`text-2xl font-bold ${liveData.status === 'Normal' ? 'text-green-400' : 'text-red-400'}`}>
              {liveData.status}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-6">Efficiency Analysis</h2>
            <p className="text-gray-400 mb-6">Actual vs Predicted Performance</p>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={efficiencyData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #475569',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#3b82f6" 
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="Actual Efficiency (%)"
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#10b981" 
                  fillOpacity={1}
                  fill="url(#colorPredicted)"
                  name="Predicted Efficiency (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-6">System Alerts</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No alerts at this time</p>
                </div>
              ) : (
                alerts.map((alert, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)} transition hover:scale-102`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="mt-1">
                        {getSeverityIcon(alert.severity)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{alert.title}</h3>
                        <p className="text-sm opacity-80">{alert.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-60">{alert.time}</span>
                          {alert.action && (
                            <button className="text-xs font-semibold hover:underline">
                              {alert.action}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
          <h2 className="text-2xl font-bold mb-6">Power Generation History</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="power" 
                stroke="#fbbf24" 
                strokeWidth={2}
                dot={{ fill: '#fbbf24', r: 4 }}
                name="Power (kW)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SolarDashboard;