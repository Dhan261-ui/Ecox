import React from 'react';
import { Sparkles, Wrench, RefreshCw, HeartHandshake, Recycle, DollarSign, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export const RecommendationCard = ({ scan, onOpenServices, onListMarketplace }) => {
  if (!scan) return null;

  const getActionConfig = (action) => {
    switch (action?.toLowerCase()) {
      case 'repair':
        return {
          icon: Wrench,
          bg: 'bg-amber-500/10 text-amber-800 border-amber-300',
          badgeBg: 'bg-amber-500 text-slate-950',
          desc: 'High component viability. Repairing will yield maximum circular utility.',
          primaryBtnText: 'Find Local Repair Shops',
          color: '#f59e0b'
        };
      case 'reuse':
        return {
          icon: RefreshCw,
          bg: 'bg-emerald-500/10 text-emerald-800 border-emerald-300',
          badgeBg: 'bg-emerald-600 text-white',
          desc: 'Structure and materials in great condition. Minimal refurbishment needed.',
          primaryBtnText: 'Explore Upcycling Ideas',
          color: '#10b981'
        };
      case 'donate':
        return {
          icon: HeartHandshake,
          bg: 'bg-blue-500/10 text-blue-800 border-blue-300',
          badgeBg: 'bg-blue-600 text-white',
          desc: 'Ready for a second home. Connect with vetted charities for tax receipts.',
          primaryBtnText: 'Find Donation Drop-offs',
          color: '#3b82f6'
        };
      case 'recycle':
        return {
          icon: Recycle,
          bg: 'bg-teal-500/10 text-teal-800 border-teal-300',
          badgeBg: 'bg-teal-600 text-white',
          desc: 'Material-level closed-loop recycling will recover precious base resources.',
          primaryBtnText: 'Locate E-Waste Centers',
          color: '#0d9488'
        };
      case 'resell':
      default:
        return {
          icon: DollarSign,
          bg: 'bg-emerald-500/10 text-emerald-800 border-emerald-300',
          badgeBg: 'bg-emerald-700 text-white',
          desc: 'High consumer demand! List on EcoX Marketplace to earn cash circular value.',
          primaryBtnText: 'List on Marketplace',
          color: '#059669'
        };
    }
  };

  const actionCfg = getActionConfig(scan.recommendation);
  const ActionIcon = actionCfg.icon;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
      
      {/* Header bar */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 px-6 py-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span className="font-semibold text-sm tracking-wide font-heading">AI Circular Recommendation</span>
        </div>
        <span className="text-xs bg-emerald-800/80 px-2.5 py-1 rounded-full border border-emerald-600/50">
          Confidence: {scan.confidence || 94}%
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        
        {/* Main Recommendation Badge Hero */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-emerald-700 border border-emerald-100">
              <ActionIcon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Optimal Action</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading flex items-center gap-2">
                {scan.recommendation || 'Repair'}
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                  Primary
                </span>
              </h2>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs text-slate-500 block">Estimated Residual Value</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-900 font-heading">
              {scan.estimatedValue || '$120 - $180'}
            </span>
          </div>
        </div>

        {/* AI Reasoning summary */}
        <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/60">
          <p className="font-medium text-slate-900 mb-1">Algorithmic Assessment:</p>
          <p>{scan.reasoning || actionCfg.desc}</p>
        </div>

        {/* Environmental Impact Metrics Grid */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Positive Environmental Footprint
          </h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-emerald-800 font-heading block">
                {scan.co2SavedKg || 48.5} kg
              </span>
              <span className="text-[11px] font-medium text-emerald-700">CO₂ Diverted</span>
            </div>
            <div className="p-3.5 bg-teal-50 rounded-2xl border border-teal-100 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-teal-800 font-heading block">
                {scan.wasteSavedKg || 2.4} kg
              </span>
              <span className="text-[11px] font-medium text-teal-700">Waste Prevented</span>
            </div>
            <div className="p-3.5 bg-emerald-100/50 rounded-2xl border border-emerald-200 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-emerald-900 font-heading block">
                {scan.treesEquivalent || 2.4}
              </span>
              <span className="text-[11px] font-medium text-emerald-800">Tree Eq. / yr</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onOpenServices}
            className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
            {actionCfg.primaryBtnText}
          </button>
          <button
            onClick={onListMarketplace}
            className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            List on Marketplace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
