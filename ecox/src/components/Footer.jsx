import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, Heart, ArrowUpRight, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0f281e] text-slate-300 pt-16 pb-12 border-t border-emerald-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-emerald-900/40">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white font-heading">
                Eco<span className="text-emerald-400">X</span>
              </span>
            </div>
            <p className="text-sm text-slate-300/80 max-w-sm leading-relaxed">
              Empowering individuals and businesses to build a zero-waste future. AI-guided reuse, verified repairs, circular recommerce, and measurable community carbon reduction.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/40 text-emerald-300 text-xs font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                100% Certified Circular Partners
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-heading">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/marketplace?category=Electronics" className="hover:text-emerald-400 transition-colors">
                  Refurbished Tech
                </Link>
              </li>
              <li>
                <Link to="/marketplace?category=Furniture" className="hover:text-emerald-400 transition-colors">
                  Upcycled Furniture
                </Link>
              </li>
              <li>
                <Link to="/marketplace?category=Fashion" className="hover:text-emerald-400 transition-colors">
                  Sustainable Fashion
                </Link>
              </li>
              <li>
                <Link to="/marketplace?condition=Refurbished" className="hover:text-emerald-400 transition-colors">
                  Certified Goods
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Circular Engine */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-heading">
              AI Circular Engine
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/recommend" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  AI Item Scanner <Sparkles className="w-3 h-3 text-emerald-400" />
                </Link>
              </li>
              <li>
                <Link to="/recommend" className="hover:text-emerald-400 transition-colors">
                  Repair vs Recycle Heuristics
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-emerald-400 transition-colors">
                  CO₂ Savings Calculator
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-emerald-400 transition-colors">
                  Community Impact Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Eco Community */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-heading">
              Stay in the Loop
            </h4>
            <p className="text-xs text-slate-300/80 mb-3">
              Get weekly circular tips, zero-waste guides, and exclusive eco deals.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to EcoX circular newsletter! +50 EcoPoints bonus!'); }} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full px-3.5 py-2 text-xs bg-emerald-950/80 border border-emerald-800/60 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded-xl transition-all shadow-md"
              >
                Join EcoX Network
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar matching Mockup */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 EcoX Inc. All rights reserved. Built for a regenerative planet.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-emerald-400 transition-colors">Terms of Service</Link>
            <Link to="/sustainability" className="hover:text-emerald-400 transition-colors">Sustainability Standards</Link>
            <span className="flex items-center gap-1 text-emerald-400">
              <Heart className="w-3.5 h-3.5 fill-emerald-400" /> Carbon Neutral Platform
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
