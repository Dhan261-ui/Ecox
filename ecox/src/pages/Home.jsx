import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  Leaf, 
  ShieldCheck, 
  ArrowRight, 
  Wrench, 
  RefreshCw, 
  HeartHandshake, 
  Recycle, 
  DollarSign, 
  Trees, 
  Star,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { ImpactMetricsCards } from '../components/ImpactMetricsCards';
import { sampleScans } from '../data/mockData';

export const Home = () => {
  const navigate = useNavigate();
  const { products, updateFilter } = useProducts();
  const [heroSearch, setHeroSearch] = useState('');

  const featuredProducts = products.slice(0, 4);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      updateFilter('search', heroSearch);
      navigate('/marketplace');
    }
  };

  const selectCategory = (category) => {
    updateFilter('category', category);
    navigate('/marketplace');
  };

  const categories = [
    { name: 'Electronics', count: '140+ items', icon: '💻', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80' },
    { name: 'Furniture', count: '95+ items', icon: '🪑', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&auto=format&fit=crop&q=80' },
    { name: 'Fashion', count: '210+ items', icon: '🧥', img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=80' },
    { name: 'Appliances', count: '65+ items', icon: '💡', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=80' },
    { name: 'Sports', count: '48+ items', icon: '🚲', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&auto=format&fit=crop&q=80' }
  ];

  const quickPills = ['MacBook Pro', 'Vintage Denim', 'Solid Oak Table', 'Road Bike', 'Audio Gear'];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Hero Section matching Mockup */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-semibold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                AI-Driven Circular Economy
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-heading leading-[1.1]">
                The Future of Reuse <br />
                <span className="text-emerald-700">starts here.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Transform unwanted products with intelligent AI recommendations: 
                <span className="font-semibold text-slate-800"> Reuse, Repair, Donate, Recycle, or Resell</span>. 
                Keep high-utility goods circulating and reduce landfill carbon emissions.
              </p>

              {/* Action buttons matching mockup */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/recommend"
                  className="px-7 py-3.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm shadow-lg shadow-emerald-900/20 flex items-center gap-2 transition-all hover:gap-3"
                >
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  Analyze an Item with AI
                </Link>
                <Link
                  to="/marketplace"
                  className="px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm shadow-xs transition-all"
                >
                  Explore Marketplace
                </Link>
              </div>

              {/* Hero Search Bar matching Mockup */}
              <div className="pt-6 max-w-xl">
                <form onSubmit={handleHeroSearch} className="relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search for sustainable goods, laptops, bicycles..."
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    className="w-full pl-12 pr-28 py-3.5 bg-white border border-slate-200/90 rounded-2xl text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-all"
                  >
                    Search
                  </button>
                </form>

                {/* Search tags */}
                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-400">Trending:</span>
                  {quickPills.map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        updateFilter('search', pill);
                        navigate('/marketplace');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 font-medium transition-colors"
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Hero Image matching Mockup (Warm interior aesthetic) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-4/3 sm:aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000&auto=format&fit=crop&q=80"
                  alt="Cozy Sustainable Living Space"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Eco Metrics Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">148,520 kg CO₂ Saved</p>
                      <p className="text-[10px] text-emerald-700 font-medium">By 12,450+ circular community actions</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-1 rounded-lg">
                    Live Verified
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. 5 Circular Pillars (Reuse, Repair, Donate, Recycle, Resell) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            5 Paths to Circular Sustainability
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            EcoX AI analyzes item condition, material composition, and local repair viability to pick the best path.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { title: 'Reuse', icon: RefreshCw, color: 'text-emerald-700', bg: 'bg-emerald-50', desc: 'Upcycle & adapt for new utility' },
            { title: 'Repair', icon: Wrench, color: 'text-amber-700', bg: 'bg-amber-50', desc: 'Extend lifetime with vetted local techs' },
            { title: 'Donate', icon: HeartHandshake, color: 'text-blue-700', bg: 'bg-blue-50', desc: 'Support grassroots community charities' },
            { title: 'Recycle', icon: Recycle, color: 'text-teal-700', bg: 'bg-teal-50', desc: 'Closed-loop certified material recovery' },
            { title: 'Resell', icon: DollarSign, color: 'text-emerald-800', bg: 'bg-emerald-100/60', desc: 'Monetize gently used goods on marketplace' }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-center flex flex-col items-center justify-between space-y-3"
              >
                <div className={`w-12 h-12 rounded-2xl ${pillar.bg} ${pillar.color} flex items-center justify-center shadow-xs`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">{pillar.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive AI Recommendation Demo Snippet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#102a1e] via-[#143527] to-[#0d2319] rounded-3xl text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" /> Instant Heuristic Vision Engine
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading tracking-tight leading-tight">
                Upload a Photo. <br />
                <span className="text-emerald-400">Get Instant Circular Guidance.</span>
              </h2>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                Our computer vision model recognizes component damage, market demand, and carbon savings in seconds.
              </p>
              <div className="pt-2">
                <Link
                  to="/recommend"
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl inline-flex items-center gap-2 shadow-md transition-all"
                >
                  Try AI Scanner Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Interactive Preview Card */}
            <div className="lg:col-span-6">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&auto=format&fit=crop&q=80"
                    alt="Sample Scan"
                    className="w-16 h-16 rounded-xl object-cover border border-white/20"
                  />
                  <div className="flex-1">
                    <span className="text-[10px] uppercase font-bold text-amber-300">Detected: Electronics / Laptop</span>
                    <h4 className="text-sm font-bold text-white">MacBook Air 13" (Cracked Display)</h4>
                    <p className="text-xs text-emerald-300 font-semibold">Recommended: REPAIR (94% confidence)</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-white/10 rounded-xl">
                    <span className="block font-bold text-white">185.4 kg</span>
                    <span className="text-[10px] text-slate-300">CO₂ Saved</span>
                  </div>
                  <div className="p-2 bg-white/10 rounded-xl">
                    <span className="block font-bold text-white">$350 - $420</span>
                    <span className="text-[10px] text-slate-300">Residual Value</span>
                  </div>
                  <div className="p-2 bg-white/10 rounded-xl">
                    <span className="block font-bold text-white">9.2 Trees</span>
                    <span className="text-[10px] text-slate-300">Absorption Eq.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Shop by Sustainable Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Every product certified for verified circularity and carbon diversion.
            </p>
          </div>
          <Link to="/marketplace" className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
            Browse All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => selectCategory(cat.name)}
              className="group relative rounded-2xl overflow-hidden aspect-4/5 text-left border border-slate-200/80 shadow-xs hover:shadow-lg transition-all"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4 flex flex-col justify-end text-white">
                <span className="text-xl mb-1">{cat.icon}</span>
                <h3 className="font-bold text-base font-heading">{cat.name}</h3>
                <span className="text-[11px] text-emerald-300">{cat.count}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Featured Sustainable Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Featured Verified Goods
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Top-rated refurbished laptops, salvaged wood furniture, and upcycled fashion.
            </p>
          </div>
          <Link to="/marketplace" className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
            View Marketplace <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Community Impact Metrics Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-emerald-900/10 border border-emerald-200/80 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Collective Planet Health
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading mt-1">
                EcoX Community Impact to Date
              </h2>
            </div>
            <Link
              to="/impact"
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              View Full Analytics
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ImpactMetricsCards />
        </div>
      </section>

    </div>
  );
};
