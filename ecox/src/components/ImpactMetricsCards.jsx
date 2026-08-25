import React from 'react';
import { Leaf, Trees, Recycle, Sparkles } from 'lucide-react';

export const ImpactMetricsCards = ({ co2 = 148520, waste = 89400, items = 12450, trees = 7426 }) => {
  const metrics = [
    {
      label: 'CO₂ Emissions Prevented',
      value: typeof co2 === 'number' ? `${co2.toLocaleString()} kg` : co2,
      subtext: 'Equivalent to 310 flights avoided',
      icon: Leaf,
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
      iconBg: 'bg-emerald-600 text-white'
    },
    {
      label: 'Landfill Waste Diverted',
      value: typeof waste === 'number' ? `${(waste / 1000).toFixed(1)} Tons` : waste,
      subtext: 'Solid electronic & textile scrap',
      icon: Recycle,
      bg: 'bg-teal-50 text-teal-800 border-teal-200/80',
      iconBg: 'bg-teal-600 text-white'
    },
    {
      label: 'Circular Products Reused',
      value: typeof items === 'number' ? items.toLocaleString() : items,
      subtext: 'Laptops, bikes, furniture restored',
      icon: Sparkles,
      bg: 'bg-emerald-100/50 text-emerald-900 border-emerald-300/80',
      iconBg: 'bg-emerald-700 text-white'
    },
    {
      label: 'Trees Equivalent Saved',
      value: typeof trees === 'number' ? trees.toLocaleString() : trees,
      subtext: 'Carbon absorption capacity',
      icon: Trees,
      bg: 'bg-amber-50 text-amber-900 border-amber-200/80',
      iconBg: 'bg-amber-600 text-white'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {metrics.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className={`p-6 rounded-3xl border ${item.bg} backdrop-blur-sm shadow-xs transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider opacity-80 font-heading">
                {item.label}
              </span>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-xs ${item.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading mb-1">
                {item.value}
              </h3>
              <p className="text-xs opacity-75 font-medium">{item.subtext}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
