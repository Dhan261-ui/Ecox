import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Leaf, Trees, Recycle, Sparkles, TrendingUp, ShieldCheck, Award, ArrowUpRight } from 'lucide-react';
import { useImpact } from '../context/ImpactContext';
import { ImpactMetricsCards } from '../components/ImpactMetricsCards';
import { useAuth } from '../context/AuthContext';

export const ImpactDashboard = () => {
  const { globalImpact, monthlyTrends, categoryBreakdown } = useImpact();
  const { user } = useAuth();
  const [chartType, setChartType] = useState('co2'); // 'co2', 'waste', 'items'

  const leaderboard = [
    { rank: 1, name: 'EcoTech Refurbishers', badge: 'Apex Pioneer', score: '38,400 pts', co2: '1,420 kg CO₂', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
    { rank: 2, name: 'Sarah Chen (EcoTech)', badge: 'Planet Champion', score: '2,480 pts', co2: '124.0 kg CO₂', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100' },
    { rank: 3, name: 'Alex Rivera (You)', badge: 'Eco Guardian', score: '1,250 pts', co2: '48.5 kg CO₂', avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', isCurrent: true },
    { rank: 4, name: 'VeloCycle Revive', badge: 'Mobility Hero', score: '1,120 pts', co2: '140.0 kg CO₂', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-1">
            <TrendingUp className="w-3.5 h-3.5" /> Collective Environmental Intelligence
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Community Impact Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time aggregate data tracking landfill diversion, carbon reduction, and tree equivalents.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-200/80">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
          <span className="text-xs font-bold text-emerald-900">Live Global Verification</span>
        </div>
      </div>

      {/* Aggregate Metric Cards */}
      <ImpactMetricsCards
        co2={globalImpact.co2SavedKg}
        waste={globalImpact.wasteReducedKg}
        items={globalImpact.productsReused}
        trees={globalImpact.treesEquivalent}
      />

      {/* Recharts Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Monthly Trend Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                Monthly Carbon Savings Trajectory
              </h3>
              <p className="text-xs text-slate-500">Continuous emissions avoidance across all 5 circular streams.</p>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setChartType('co2')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  chartType === 'co2' ? 'bg-white text-emerald-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                CO₂ Saved (kg)
              </button>
              <button
                onClick={() => setChartType('waste')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  chartType === 'waste' ? 'bg-white text-emerald-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Waste (kg)
              </button>
              <button
                onClick={() => setChartType('items')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  chartType === 'items' ? 'bg-white text-emerald-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Items Reused
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f281e',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={chartType}
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorGreen)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Category Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-heading">
              Circularity by Sector
            </h3>
            <p className="text-xs text-slate-500">Distribution of diverted goods by category.</p>
          </div>

          <div className="h-56 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center pointer-events-none">
              <span className="text-xs text-slate-400 block font-medium">Leading</span>
              <span className="text-lg font-extrabold text-slate-900 font-heading">Tech 42%</span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {categoryBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Eco Champions Leaderboard */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 font-heading flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" /> Top Circular Champions
            </h3>
            <p className="text-xs text-slate-500">Community members and businesses preventing the most waste.</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl">
            Monthly Leaderboard
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {leaderboard.map((item) => (
            <div
              key={item.rank}
              className={`py-4 flex items-center justify-between gap-4 transition-colors ${
                item.isCurrent ? 'bg-emerald-50/50 px-4 -mx-4 rounded-2xl' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  item.rank === 1 ? 'bg-amber-100 text-amber-900' :
                  item.rank === 2 ? 'bg-slate-200 text-slate-800' :
                  item.rank === 3 ? 'bg-amber-200 text-amber-900' : 'text-slate-400'
                }`}>
                  #{item.rank}
                </span>
                <img src={item.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    {item.name}
                    {item.isCurrent && <span className="text-[10px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded-md">You</span>}
                  </h4>
                  <span className="text-[11px] text-emerald-700 font-medium">{item.badge}</span>
                </div>
              </div>

              <div className="text-right text-xs">
                <span className="font-extrabold text-slate-900 block font-heading">{item.score}</span>
                <span className="text-[11px] text-slate-500">{item.co2} avoided</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
