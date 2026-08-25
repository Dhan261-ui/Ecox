import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, ShoppingBag, Leaf, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden eco-shadow eco-shadow-hover flex flex-col transition-all duration-300">
      
      {/* Product Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80'}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-full text-[11px] font-bold text-emerald-800 border border-emerald-200/60 shadow-xs flex items-center gap-1">
            <Leaf className="w-3 h-3 text-emerald-600 fill-emerald-600" />
            Eco {product.sustainabilityScore}/100
          </span>
          <span className="px-2.5 py-1 bg-slate-900/85 backdrop-blur-md rounded-full text-[11px] font-medium text-white shadow-xs">
            {product.condition}
          </span>
        </div>

        {/* Carbon Offset Floating Tag */}
        {product.co2OffsetKg && (
          <div className="absolute bottom-3 left-3 bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-md border border-emerald-700/50">
            -{product.co2OffsetKg} kg CO₂ vs New
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Seller */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span className="font-medium text-emerald-700">{product.category}</span>
            {product.seller && (
              <span className="flex items-center gap-1 text-slate-600 font-medium truncate max-w-[140px]">
                {product.seller.verified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                {product.seller.name}
              </span>
            )}
          </div>

          {/* Title */}
          <Link to={`/products/${product._id || product.id}`} className="group-hover:text-emerald-700 transition-colors">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 line-clamp-2 leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* Reviews Star */}
          <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="font-semibold text-slate-800">{product.seller?.rating || '4.9'}</span>
            <span className="text-slate-400">({product.seller?.reviewsCount || 42} reviews)</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
                ${product.price?.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice?.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-medium">Verified Circular</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => addToCart(product, 1)}
              className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white transition-all shadow-xs"
              title="Add to Cart"
              aria-label="Add to cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
            <Link
              to={`/products/${product._id || product.id}`}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 transition-all"
            >
              View
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
