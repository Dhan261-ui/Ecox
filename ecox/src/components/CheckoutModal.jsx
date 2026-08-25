import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, ArrowRight, Zap, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const CheckoutModal = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, total, totalCo2Saved, processCheckout, ecoPointsDiscount, redeemPoints } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState('form'); // 'form', 'processing', 'success'
  const [address, setAddress] = useState({
    fullName: user?.name || 'Alex Rivera',
    email: user?.email || 'alex@ecox.org',
    street: '742 Evergreen Terrace',
    city: 'Eco City',
    postalCode: '90210',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '•••'
  });
  const [completedOrder, setCompletedOrder] = useState(null);

  if (!isCheckoutOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate Razorpay secure gateway verification
    setTimeout(async () => {
      const res = await processCheckout({
        address: `${address.street}, ${address.city}, ${address.postalCode}`,
        email: address.email
      });
      if (res.success) {
        setCompletedOrder(res.order);
        setStep('success');
      } else {
        setStep('form');
        alert('Payment simulation error, please try again.');
      }
    }, 1500);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setStep('form');
    setCompletedOrder(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 animate-in zoom-in-95 duration-200">
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-heading">Secure Eco-Checkout</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Powered by Razorpay & EcoX SafeGuard
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Shipping details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Shipping Information</h4>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">City & Zip</label>
                    <input
                      type="text"
                      required
                      value={`${address.city}, ${address.postalCode}`}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment simulation */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Payment Details (Razorpay Demo)</h4>
                <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-950 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-emerald-700" /> Instant Razorpay Gateway
                    </span>
                    <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded-full">
                      TEST MODE
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <input
                        type="text"
                        disabled
                        value={address.cardNumber}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 font-mono"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        disabled
                        value={address.cardExp}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 text-center font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order total & rewards */}
              <div className="pt-2 p-3 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-1">
                <div className="flex justify-between font-medium text-slate-600">
                  <span>Payable Amount</span>
                  <span className="text-base font-extrabold text-slate-900 font-heading">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-amber-500" /> EcoPoints Earned</span>
                  <span>+{Math.round(total * 0.1)} pts</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
              >
                Pay ${total.toFixed(2)} with Razorpay
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {step === 'processing' && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
            <h4 className="text-lg font-bold text-slate-900 font-heading">Processing Secure Payment...</h4>
            <p className="text-xs text-slate-500 max-w-xs">
              Verifying tokenized transaction with Razorpay and updating circular impact metrics.
            </p>
          </div>
        )}

        {step === 'success' && (
          <div className="py-6 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 font-heading">Order Placed Successfully!</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Thank you for choosing circular reuse over manufacturing waste. Your invoice and tracking details have been generated.
            </p>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-500">Order ID:</span>
                <span className="font-mono font-bold text-slate-800">{completedOrder?._id || 'ord_2026_x'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Paid:</span>
                <span className="font-bold text-emerald-900">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CO₂ Avoided:</span>
                <span className="font-bold text-emerald-700">~{totalCo2Saved} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">EcoPoints Awarded:</span>
                <span className="font-bold text-amber-700">+{Math.round(total * 0.1)} Points</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="w-full py-3 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs"
            >
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
