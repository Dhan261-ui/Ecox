import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  ShieldCheck, 
  Leaf, 
  Truck, 
  RefreshCw, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Check, 
  ChevronRight, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCheckoutOpen } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs', 'impact', 'reviews'

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await api.getProductById(id);
        if (res.success && res.data) {
          setProduct(res.data);
          setRelated(res.related || []);
          setSelectedImage(0);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-emerald-300 border-t-emerald-700 rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500 font-medium">Loading circular product details...</p>
      </div>
    );
  }

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Breadcrumb Navigation matching Mockup */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-emerald-700">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/marketplace" className="hover:text-emerald-700">Marketplace</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Large Image */}
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-xs">
            <img
              src={product.images?.[selectedImage] || product.images?.[0]}
              alt={product.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 bg-white/95 backdrop-blur-md rounded-full text-xs font-bold text-emerald-800 border border-emerald-200/80 shadow-xs flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                Sustainability Score {product.sustainabilityScore}/100
              </span>
            </div>

            <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-xl">
              Condition: {product.condition}
            </div>
          </div>

          {/* Thumbnail Strip matching Mockup */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === idx ? 'border-emerald-600 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Info & Actions matching Mockup */}
        <div className="lg:col-span-5 space-y-6">
          
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-2">
              <span>{product.category}</span>
              <span>•</span>
              <span className="text-slate-500">In Stock ({product.stock} available)</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading leading-tight">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="font-bold text-slate-800">{product.seller?.rating || '4.9'}</span>
              <span>({product.seller?.reviewsCount || 142} verified circular reviews)</span>
            </div>
          </div>

          {/* Price Box */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 font-heading">
                  ${product.price?.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    ${product.originalPrice?.toFixed(2)}
                  </span>
                )}
              </div>
              <span className="text-xs text-emerald-800 font-semibold flex items-center gap-1 mt-0.5">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                Earn ~{Math.round(product.price * 0.1)} EcoPoints on purchase
              </span>
            </div>

            <div className="text-right text-xs">
              <span className="text-[10px] uppercase font-bold text-emerald-700 block">Carbon Savings</span>
              <span className="font-extrabold text-emerald-950 text-sm">-{product.co2OffsetKg || 312} kg CO₂</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Seller Trust Card matching Mockup */}
          {product.seller && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-sm">
                  {product.seller.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    {product.seller.name}
                    {product.seller.verified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                  </h4>
                  <p className="text-[11px] text-slate-500">Verified EcoX Certified Refurbisher</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg">
                100% Certified
              </span>
            </div>
          )}

          {/* CTA Buttons matching Mockup */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
              >
                Buy Now (Razorpay)
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-slate-500 pt-2">
              <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5 text-emerald-600" /> Carbon-Neutral Shipping</span>
              <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-emerald-600" /> 30-Day Circular Return</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs: Specifications & Carbon Impact */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-6 border-b border-slate-100 pb-4 text-sm">
          <button
            onClick={() => setActiveTab('specs')}
            className={`font-bold font-heading pb-1 transition-colors relative ${
              activeTab === 'specs' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            Technical Specifications
            {activeTab === 'specs' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full"></span>}
          </button>
          <button
            onClick={() => setActiveTab('impact')}
            className={`font-bold font-heading pb-1 transition-colors relative ${
              activeTab === 'impact' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            Circularity & Life Cycle Analysis
            {activeTab === 'impact' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full"></span>}
          </button>
        </div>

        {activeTab === 'specs' && product.specs && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(product.specs).map(([key, val]) => (
              <div key={key} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-500">{key}</span>
                <span className="font-bold text-slate-900">{val}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'impact' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              By opting for this <strong>{product.condition}</strong> product, you prevent approximately <strong>{product.co2OffsetKg || 312} kg of CO₂</strong> emissions associated with raw mineral extraction, foundry fabrication, and cross-continental freight.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                <span className="text-xl font-bold text-emerald-900 font-heading block">{product.co2OffsetKg || 312} kg</span>
                <span className="text-xs text-emerald-700 font-medium">CO₂ Avoided</span>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 text-center">
                <span className="text-xl font-bold text-teal-900 font-heading block">100%</span>
                <span className="text-xs text-teal-700 font-medium">Biodegradable Packaging</span>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-100/60 border border-emerald-200 text-center">
                <span className="text-xl font-bold text-emerald-950 font-heading block">+12 Mo.</span>
                <span className="text-xs text-emerald-800 font-medium">Extended Lifespan</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
              Related Circular Items
            </h3>
            <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
              View More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
