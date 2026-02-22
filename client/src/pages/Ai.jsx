import React, { useState, useEffect } from 'react';
import { Sun, Zap, TrendingUp, Droplets, Wind, Cloud, Brain, Lightbulb, Calendar, Clock, CheckCircle, AlertCircle, ArrowRight, Leaf, DollarSign, Award, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell } from 'recharts';

const SolarRecommendationsAI = () => {
  const [activeTab, setActiveTab] = useState('recommendations');
  const [recommendations] = useState([
    {
      title: 'Panel Cleaning Required',
      description: 'Dust accumulation detected on panels 1-8. Cleaning could improve efficiency by 12-15%.',
      type: 'maintenance',
      priority: 'high',
      timing: 'Next 2 days',
      impact: '+12% efficiency',
      action: 'Schedule Cleaning',
      details: [
        { label: 'Affected Panels', value: '8/24' },
        { label: 'Efficiency Loss', value: '12.3%' },
        { label: 'Est. Recovery', value: '2.4 kWh/day' },
        { label: 'Cost Impact', value: '$18/month' }
      ]
    },
    {
      title: 'Optimal Weather Window',
      description: 'Clear skies predicted for next 5 days. Excellent opportunity for maximum generation.',
      type: 'weather',
      priority: 'low',
      timing: 'Next 5 days',
      impact: '+18% output',
      details: [
        { label: 'Forecast', value: 'Sunny' },
        { label: 'Peak Hours', value: '6-8 hrs' },
        { label: 'Expected Gen.', value: '42 kWh' },
        { label: 'vs Average', value: '+18%' }
      ]
    },
    {
      title: 'Energy Storage Optimization',
      description: 'AI suggests adjusting battery charging schedule based on usage patterns and grid prices.',
      type: 'optimization',
      priority: 'medium',
      timing: 'Immediate',
      impact: 'Save $45/mo',
      action: 'Apply Settings',
      details: [
        { label: 'Current Strategy', value: 'Time-based' },
        { label: 'Recommended', value: 'AI-optimized' },
        { label: 'Est. Savings', value: '$45/month' },
        { label: 'ROI Period', value: '3 months' }
      ]
    },
    {
      title: 'Peak Production Alert',
      description: 'System will reach peak production tomorrow at 1:30 PM. Consider scheduling high-energy tasks.',
      type: 'scheduling',
      priority: 'low',
      timing: 'Tomorrow 1:30 PM',
      impact: 'Max efficiency',
      details: [
        { label: 'Peak Time', value: '1:30 PM' },
        { label: 'Expected Output', value: '8.2 kW' },
        { label: 'Duration', value: '2.5 hours' },
        { label: 'Opportunity', value: 'High' }
      ]
    }
  ]);

  const [aiPredictions] = useState([
    {
      title: 'Tomorrow\'s Energy Production',
      description: 'Based on weather patterns and historical data, expect higher than average production.',
      confidence: 94,
      metrics: [
        { label: 'Predicted Output', value: '38.2 kWh' },
        { label: 'vs Average', value: '+15%' },
        { label: 'Peak Time', value: '1:30 PM' }
      ]
    },
    {
      title: 'Maintenance Prediction',
      description: 'Inverter efficiency trending downward. Recommend inspection within 2 weeks.',
      confidence: 78,
      metrics: [
        { label: 'Current Efficiency', value: '94.2%' },
        { label: 'Expected Drop', value: '-3%' },
        { label: 'Action Window', value: '14 days' }
      ]
    },
    {
      title: 'Weekly Savings Forecast',
      description: 'Optimal weather conditions predicted. Expect 22% increase in grid offset.',
      confidence: 91,
      metrics: [
        { label: 'Savings Est.', value: '$127' },
        { label: 'Grid Offset', value: '89%' },
        { label: 'vs Last Week', value: '+22%' }
      ]
    }
  ]);

  const [mlMetrics] = useState({
    accuracy: 94.7,
    predictions: 1247,
    optimizations: 89
  });

  const [impactData] = useState({
    co2Saved: 3847,
    co2Growth: 12,
    waterSaved: 15280,
    moneySaved: 2340,
    treesEquivalent: 64,
    distribution: [
      { name: 'CO₂ Reduction', value: 35 },
      { name: 'Energy Savings', value: 30 },
      { name: 'Water Conservation', value: 15 },
      { name: 'Grid Relief', value: 20 }
    ]
  });

  const [forecastData] = useState([
    { time: '6 AM', predicted: 2.1, actual: 2.3 },
    { time: '9 AM', predicted: 5.8, actual: 5.5 },
    { time: '12 PM', predicted: 7.9, actual: 8.1 },
    { time: '3 PM', predicted: 6.4, actual: 6.7 },
    { time: '6 PM', predicted: 3.2, actual: 3.0 },
    { time: '9 PM', predicted: 0.5, actual: 0.4 }
  ]);

  const [performanceRadar] = useState([
    { metric: 'Efficiency', current: 92, optimal: 98 },
    { metric: 'Output', current: 88, optimal: 95 },
    { metric: 'Uptime', current: 98, optimal: 99 },
    { metric: 'Cost Savings', current: 85, optimal: 92 },
    { metric: 'Grid Relief', current: 90, optimal: 95 },
    { metric: 'Sustainability', current: 94, optimal: 97 }
  ]);

  const [savingsBreakdown] = useState([
    { month: 'Jan', savings: 180 },
    { month: 'Feb', savings: 195 },
    { month: 'Mar', savings: 220 },
    { month: 'Apr', savings: 245 },
    { month: 'May', savings: 268 },
    { month: 'Jun', savings: 285 }
  ]);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'border-red-500 bg-red-500/10';
      case 'medium': return 'border-yellow-500 bg-yellow-500/10';
      case 'low': return 'border-green-500 bg-green-500/10';
      default: return 'border-blue-500 bg-blue-500/10';
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  const getRecommendationIcon = (type) => {
    switch(type) {
      case 'maintenance': return <Droplets className="w-6 h-6" />;
      case 'weather': return <Cloud className="w-6 h-6" />;
      case 'optimization': return <Zap className="w-6 h-6" />;
      case 'scheduling': return <Calendar className="w-6 h-6" />;
      default: return <Lightbulb className="w-6 h-6" />;
    }
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold">AI Solar Insights</span>
          </div>
          <div className="flex space-x-4">
            <button onClick={() => setActiveTab('recommendations')} className={`px-4 py-2 rounded-lg transition ${activeTab === 'recommendations' ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}>
              Recommendations
            </button>
            <button onClick={() => setActiveTab('ai-insights')} className={`px-4 py-2 rounded-lg transition ${activeTab === 'ai-insights' ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}>
              AI Insights
            </button>
            <button onClick={() => setActiveTab('impact')} className={`px-4 py-2 rounded-lg transition ${activeTab === 'impact' ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}>
              Impact
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'recommendations' && (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Smart Recommendations</h1>
              <p className="text-gray-400">AI-powered suggestions to optimize your solar system</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-sm p-6 rounded-xl border border-purple-500">
                <Brain className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{mlMetrics.accuracy}%</h3>
                <p className="text-gray-300">Model Accuracy</p>
              </div>

              <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm p-6 rounded-xl border border-blue-500">
                <Target className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{mlMetrics.predictions}</h3>
                <p className="text-gray-300">Active Predictions</p>
              </div>

              <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm p-6 rounded-xl border border-green-500">
                <Award className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{mlMetrics.optimizations}</h3>
                <p className="text-gray-300">Optimizations Applied</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {recommendations.map((rec, index) => (
                <div key={index} className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border-2 ${getPriorityColor(rec.priority)} transition hover:scale-102`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${getPriorityColor(rec.priority)}`}>
                        {getRecommendationIcon(rec.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold">{rec.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityBadge(rec.priority)}`}>
                            {rec.priority.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-300 mb-4">{rec.description}</p>
                        
                        {rec.details && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            {rec.details.map((detail, idx) => (
                              <div key={idx} className="bg-slate-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-400 mb-1">{detail.label}</p>
                                <p className="font-semibold">{detail.value}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-400">
                            {rec.timing && (
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{rec.timing}</span>
                              </div>
                            )}
                            {rec.impact && (
                              <div className="flex items-center space-x-1">
                                <TrendingUp className="w-4 h-4" />
                                <span>Impact: {rec.impact}</span>
                              </div>
                            )}
                          </div>
                          {rec.action && (
                            <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition">
                              <span>{rec.action}</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'ai-insights' && (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">AI-Powered Insights</h1>
              <p className="text-gray-400">Machine learning predictions and analysis</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
                <h2 className="text-2xl font-bold mb-6">Energy Production Forecast</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={forecastData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 5 }} name="AI Prediction (kWh)" />
                    <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" name="Actual (kWh)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
                <h2 className="text-2xl font-bold mb-6">Performance Analysis</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={performanceRadar}>
                    <PolarGrid stroke="#475569" />
                    <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                    <PolarRadiusAxis stroke="#94a3b8" />
                    <Radar name="Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Radar name="Optimal" dataKey="optimal" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 mb-8">
              <h2 className="text-2xl font-bold mb-6">AI Model Predictions</h2>
              <div className="space-y-4">
                {aiPredictions.map((prediction, index) => (
                  <div key={index} className="bg-slate-900/50 p-5 rounded-lg border border-slate-600">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{prediction.title}</h3>
                        <p className="text-gray-300 text-sm mb-3">{prediction.description}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        prediction.confidence >= 90 ? 'bg-green-500' :
                        prediction.confidence >= 70 ? 'bg-yellow-500 text-black' : 'bg-red-500'
                      }`}>
                        {prediction.confidence}% confidence
                      </div>
                    </div>
                    
                    {prediction.metrics && (
                      <div className="grid grid-cols-3 gap-4">
                        {prediction.metrics.map((metric, idx) => (
                          <div key={idx} className="bg-slate-800/50 p-3 rounded">
                            <p className="text-xs text-gray-400 mb-1">{metric.label}</p>
                            <p className="text-lg font-bold text-purple-400">{metric.value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'impact' && (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Environmental Impact</h1>
              <p className="text-gray-400">Your contribution to a sustainable future</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm p-6 rounded-xl border border-green-500">
                <Leaf className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-3xl font-bold mb-2">{impactData.co2Saved}</h3>
                <p className="text-gray-300">kg CO₂ Saved</p>
                <p className="text-sm text-green-400 mt-2">+{impactData.co2Growth}% this month</p>
              </div>

              <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm p-6 rounded-xl border border-blue-500">
                <Droplets className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-3xl font-bold mb-2">{impactData.waterSaved}</h3>
                <p className="text-gray-300">Liters Water Saved</p>
                <p className="text-sm text-blue-400 mt-2">Equivalent savings</p>
              </div>

              <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 backdrop-blur-sm p-6 rounded-xl border border-yellow-500">
                <DollarSign className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="text-3xl font-bold mb-2">${impactData.moneySaved}</h3>
                <p className="text-gray-300">Money Saved</p>
                <p className="text-sm text-yellow-400 mt-2">Total savings</p>
              </div>

              <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-sm p-6 rounded-xl border border-purple-500">
                <Award className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-3xl font-bold mb-2">{impactData.treesEquivalent}</h3>
                <p className="text-gray-300">Trees Planted Equivalent</p>
                <p className="text-sm text-purple-400 mt-2">Carbon offset</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
                <h2 className="text-2xl font-bold mb-6">Monthly Savings Breakdown</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={savingsBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} />
                    <Legend />
                    <Bar dataKey="savings" fill="#10b981" name="Savings ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700">
                <h2 className="text-2xl font-bold mb-6">Impact Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={impactData.distribution} cx="50%" cy="50%" labelLine={false} label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                      {impactData.distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700">
              <h2 className="text-2xl font-bold mb-6">Your Impact Milestones</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-slate-900/50 rounded-lg">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">1 Ton CO₂ Saved</h3>
                  <p className="text-gray-400 text-sm">Achieved 3 months ago</p>
                </div>
                <div className="text-center p-6 bg-slate-900/50 rounded-lg">
                  <CheckCircle className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">10,000 kWh Generated</h3>
                  <p className="text-gray-400 text-sm">Achieved 1 month ago</p>
                </div>
                <div className="text-center p-6 bg-slate-900/50 rounded-lg border-2 border-yellow-500">
                  <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">$5,000 Saved</h3>
                  <p className="text-gray-400 text-sm">87% complete</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SolarRecommendationsAI;