import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  ShoppingBag, 
  Sparkles, 
  Heart, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Leaf, 
  Trees, 
  Recycle, 
  Package, 
  ExternalLink,
  ChevronRight,
  ArrowRight,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRecommendations } from '../context/RecommendationContext';
import { api } from '../services/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const UserDashboard = () => {
  const { user } = useAuth();
  const { history } = useRecommendations();
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'orders', 'scans'

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        const res = await api.getOrders();
        if (res.success && res.data) {
          setOrders(res.data);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchUserOrders();
  }, []);

  const personalTrendData = [
    { month: 'Apr', co2: 6.2 },
    { month: 'May', co2: 9.8 },
    { month: 'Jun', co2: 14.5 },
    { month: 'Jul', co2: 24.1 },
    { month: 'Aug', co2: 48.5 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Profile Hero matching Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Profile matching Mockup */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-6">
            
            {/* User Avatar Card */}
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt={user?.name || "Alex Rivera"}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm"
              />
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-heading leading-tight">
                  {user?.name || "Alex Rivera"}
                </h2>
                <p className="text-xs text-slate-500">{user?.email || "alex@ecox.org"}</p>
                <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  {user?.tier || "Eco Guardian"}
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="space-y-1">
              {[
                { id: 'overview', label: 'Dashboard Overview', icon: User },
                { id: 'orders', label: 'My Circular Orders', icon: Package, count: orders.length },
                { id: 'scans', label: 'Saved AI Analyses', icon: Sparkles, count: history.length }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeTab === tab.id
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </div>
                    {tab.count !== undefined && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        activeTab === tab.id ? 'bg-emerald-900 text-emerald-100' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Points Balance Box matching Mockup */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-900 to-teal-950 text-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Sustainability Points
                </span>
                <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              </div>
              <div>
                <span className="text-3xl font-black font-heading tracking-tight">
                  {user?.sustainabilityPoints?.toLocaleString() || '1,250'}
                </span>
                <span className="text-xs text-emerald-300 ml-1">pts</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Redeemable for instant discounts during checkout on any circular goods!
              </p>
            </div>

          </div>
        </aside>

        {/* Right Main Content matching Mockup */}
        <main className="lg:col-span-8 space-y-6">
          
          {/* Welcome Banner matching Mockup */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                  Welcome back, {user?.name?.split(' ')[0] || 'Alex'}! 👋
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Here is your real-time circular contribution and carbon diversion profile.
                </p>
              </div>

              <Link
                to="/recommend"
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-sm shadow-emerald-700/20"
              >
                <Sparkles className="w-3.5 h-3.5" /> Scan New Item
              </Link>
            </div>

            {/* 3 Metric Summary Cards matching Mockup */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                <span className="text-2xl sm:text-3xl font-black text-emerald-950 font-heading block">
                  {user?.co2SavedKg || 48.5}
                </span>
                <span className="text-xs font-medium text-emerald-700">kg CO₂ Diverted</span>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 text-center">
                <span className="text-2xl sm:text-3xl font-black text-teal-950 font-heading block">
                  {user?.itemsReused || 14}
                </span>
                <span className="text-xs font-medium text-teal-700">Items Reused</span>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                <span className="text-2xl sm:text-3xl font-black text-amber-950 font-heading block">
                  {user?.treesEquivalent || 2.4}
                </span>
                <span className="text-xs font-medium text-amber-800">Trees Saved Eq.</span>
              </div>
            </div>

            {/* Personal Impact Trends Mini Bar Chart matching Mockup */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-heading">
                  My Impact Trends (kg CO₂ Saved)
                </h3>
                <span className="text-xs text-emerald-700 font-semibold">+101% growth this month</span>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={personalTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f281e',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '11px'
                      }}
                    />
                    <Bar dataKey="co2" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Recent AI Recommendations matching Mockup */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Recent AI Item Recommendations
              </h3>
              <Link to="/recommend" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Scan More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {history.slice(0, 3).map((item) => (
                <div key={item.id || item._id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                      <p className="text-[11px] text-slate-500">{item.type} • {item.condition}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
                      {item.recommendation}
                    </span>
                    <Link
                      to="/recommend"
                      className="p-2 text-slate-400 hover:text-slate-700"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Circular Orders */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Recent Circular Purchases
              </h3>
              <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800">
                Browse More Goods
              </Link>
            </div>

            {orders.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No orders placed yet.</p>
            ) : (
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div key={ord._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 font-mono">{ord._id}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {ord.items?.length || 1} items • Razorpay Verified
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-extrabold text-slate-900 block font-heading">
                        ${ord.totalAmount?.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-semibold">
                        +{ord.ecoPointsEarned || Math.round(ord.totalAmount * 0.1)} EcoPoints
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </main>

      </div>

    </div>
  );
};
