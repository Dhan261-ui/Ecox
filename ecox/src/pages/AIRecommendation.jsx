import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  UploadCloud, 
  Image as ImageIcon, 
  Wrench, 
  RefreshCw, 
  HeartHandshake, 
  Recycle, 
  DollarSign, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  Zap,
  ArrowRight,
  Info
} from 'lucide-react';
import { useRecommendations } from '../context/RecommendationContext';
import { sampleScans, seedServices } from '../data/mockData';
import { RecommendationCard } from '../components/RecommendationCard';
import { ServiceDirectoryModal } from '../components/ServiceDirectoryModal';

export const AIRecommendation = () => {
  const navigate = useNavigate();
  const { activeScan, setActiveScan, isScanning, runAnalysis } = useRecommendations();
  
  const [selectedSample, setSelectedSample] = useState(sampleScans[0].id);
  const [customTitle, setCustomTitle] = useState('');
  const [productType, setProductType] = useState('Electronics');
  const [condition, setCondition] = useState('Minor Damage');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [servicesModalOpen, setServicesModalOpen] = useState(false);

  const productTypes = ['Electronics', 'Furniture', 'Fashion', 'Appliances', 'Sports & Cycles', 'Household Goods'];
  const conditionOptions = [
    'Cosmetic Wear (Like New)',
    'Gently Used (Fully Functional)',
    'Minor Damage (Repairable)',
    'Faulty / Non-Booting',
    'Heavy Scrap (Material Recovery)'
  ];

  const handleSampleClick = (sample) => {
    setSelectedSample(sample.id);
    setProductType(sample.type);
    setCondition(sample.condition);
    setCustomTitle(sample.title);
    setCustomImageUrl(sample.image);
    runAnalysis({ sampleId: sample.id });
  };

  const handleCustomAnalyze = (e) => {
    e.preventDefault();
    runAnalysis({
      sampleId: selectedSample || undefined,
      title: customTitle || `${productType} (${condition})`,
      productType,
      condition,
      imageUrl: customImageUrl || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80'
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImageUrl(url);
      setSelectedSample(null);
      setCustomTitle(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Page Header matching Mockup */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Computer Vision & Circular Decision Matrix
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading">
          AI Item Analyzer
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
          Upload a photo of an unwanted or damaged product. Our AI instantly evaluates component viability, repair ROI, and maps nearby verified circular centers.
        </p>
      </div>

      {/* Main Analyzer Layout matching Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Upload Dropzone & Form */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-5">
            
            {/* Quick Demo Presets Bar */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Try Sample Scans:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {sampleScans.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleSampleClick(sample)}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                      selectedSample === sample.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <img src={sample.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                    <div className="truncate text-xs">
                      <span className="block truncate font-medium">{sample.title.split(' ')[0]}</span>
                      <span className="text-[10px] text-emerald-700 font-semibold">{sample.recommendation}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Photo Upload Dropzone with Scanning Animation */}
            <div className="relative">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Or Upload Item Image
              </label>
              
              <div className="relative border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-6 text-center transition-colors bg-slate-50/50 group overflow-hidden">
                {customImageUrl || activeScan?.image ? (
                  <div className="relative aspect-16/9 rounded-xl overflow-hidden shadow-xs">
                    <img
                      src={customImageUrl || activeScan?.image}
                      alt="Analyzing"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Visual AI Scan Beam Animation */}
                    {isScanning && (
                      <div className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 shadow-[0_0_15px_#10b981] animate-scan z-20"></div>
                    )}
                  </div>
                ) : (
                  <div className="py-6 flex flex-col items-center justify-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-slate-800">
                      Drag & Drop photo here, or <span className="text-emerald-700 underline">browse</span>
                    </p>
                    <p className="text-[10px] text-slate-400">JPG, PNG or WebP up to 10MB</p>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Manual Parameter Selectors */}
            <form onSubmit={handleCustomAnalyze} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product Category</label>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {productTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Current Physical Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {conditionOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={isScanning}
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Evaluating Circular Viability...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Analyze Item with EcoX AI (+25 pts)
                  </>
                )}
              </button>
            </form>

          </div>

        </div>

        {/* Right Column: AI Output & Nearby Services */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Scan Recommendation Card */}
          <RecommendationCard
            scan={activeScan}
            onOpenServices={() => setServicesModalOpen(true)}
            onListMarketplace={() => navigate('/marketplace')}
          />

          {/* Nearby Verified Services Map & Directory Widget */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  Nearby Verified Circular Partners
                </h3>
                <p className="text-xs text-slate-500">
                  Ready drop-off locations within 5 km of your location.
                </p>
              </div>
              <button
                onClick={() => setServicesModalOpen(true)}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {seedServices.slice(0, 2).map((srv) => (
                <div
                  key={srv._id}
                  onClick={() => setServicesModalOpen(true)}
                  className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200/80 transition-all cursor-pointer space-y-1"
                >
                  <span className="text-[10px] font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded-md">
                    {srv.type}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 truncate">{srv.name}</h4>
                  <p className="text-[11px] text-slate-500">{srv.distanceKm} away • {srv.address}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Services Directory Modal */}
      <ServiceDirectoryModal
        isOpen={servicesModalOpen}
        onClose={() => setServicesModalOpen(false)}
        scanType={activeScan?.type}
      />

    </div>
  );
};
