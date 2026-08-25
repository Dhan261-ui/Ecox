import React, { useState } from 'react';
import { X, MapPin, Star, Phone, Globe, ShieldCheck, Check, Calendar, ArrowRight } from 'lucide-react';
import { seedServices } from '../data/mockData';

export const ServiceDirectoryModal = ({ isOpen, onClose, scanType }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [date, setDate] = useState('2026-08-28');

  if (!isOpen) return null;

  const handleBooking = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedService(null);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 animate-in zoom-in-95 duration-200">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">Verified Nearby Eco-Partners</h3>
            <p className="text-xs text-slate-500">
              Vetted local repair hubs, R2 certified recyclers, and charity networks.
            </p>
          </div>
        </div>

        {/* Directory List */}
        {!selectedService ? (
          <div className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
            {seedServices.map((srv) => (
              <div
                key={srv._id}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-200/70 hover:border-emerald-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      {srv.type}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{srv.distanceKm} away</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    {srv.name}
                    {srv.verified && <ShieldCheck className="w-4 h-4 text-emerald-600" />}
                  </h4>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {srv.address}
                  </p>
                  
                  {/* Capabilities Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {srv.servicesOffered.slice(0, 3).map((s, idx) => (
                      <span key={idx} className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
                  <div className="flex items-center gap-1 text-xs text-slate-700 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {srv.rating}
                    <span className="text-[11px] font-normal text-slate-400">({srv.reviewsCount})</span>
                  </div>
                  <button
                    onClick={() => setSelectedService(srv)}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold shadow-xs"
                  >
                    Schedule / Drop-off
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {bookingSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 font-heading">Appointment Scheduled!</h4>
                <p className="text-xs text-slate-600">
                  Confirmation sent for {selectedService.name}. You've earned 25 EcoPoints for taking circular action!
                </p>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <span className="text-[10px] font-bold uppercase text-emerald-700">Selected Partner</span>
                  <h4 className="text-base font-bold text-slate-900">{selectedService.name}</h4>
                  <p className="text-xs text-slate-600">{selectedService.address} • {selectedService.phone}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Time Window</label>
                    <select className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl">
                      <option>Morning (10:00 AM - 1:00 PM)</option>
                      <option>Afternoon (2:00 PM - 5:00 PM)</option>
                      <option>Doorstep Courier Pickup</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Special Notes / Damage Info</label>
                  <textarea
                    rows={2}
                    placeholder="E.g., Broken hinge, cracked LCD screen, includes charger..."
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
                  >
                    Back to List
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold"
                  >
                    Confirm Appointment
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
