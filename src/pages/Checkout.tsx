import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { differenceInCalendarDays, addDays, format, parseISO } from 'date-fns';
import { Moon, Check, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PACKAGES, PackageTier } from '../components/HomeComponents';
import { Navbar, Footer } from '../components/Layout';

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const initialTier = (searchParams.get('tier') as PackageTier) || 'signature';
  const [selectedTier, setSelectedTier] = useState<PackageTier>(initialTier);
  
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [isSpotlight, setIsSpotlight] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    occasion: '',
    theme: '',
    agreedToTerms: false,
  });

  useEffect(() => {
    const tier = searchParams.get('tier') as PackageTier;
    if (tier && PACKAGES.some(p => p.id === tier)) {
      setSelectedTier(tier);
    }
  }, [searchParams]);

  // Calculate costs
  const basePrice = PACKAGES.find(p => p.id === selectedTier)?.price || 0;
  
  let duration = 1;
  let rushFee = 0;
  
  if (startDate && endDate) {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    const daysDiff = differenceInCalendarDays(end, start);
    duration = daysDiff > 0 ? daysDiff : 1;
    
    // Rush fee logic (Same Day)
    const now = new Date();
    const daysUntilStart = differenceInCalendarDays(start, now);
    if (daysUntilStart === 0) {
      rushFee = 75;
    }
  }

  const extraDaysCost = Math.max(0, duration - 1) * 50;
  const spotlightCost = isSpotlight ? 25 : 0;
  const totalCost = basePrice + extraDaysCost + spotlightCost + rushFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToTerms) {
      alert('Please agree to the terms and conditions.');
      return;
    }
    // Handle payment integration here
    alert(`Proceeding to payment for $${totalCost}`);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-pink-100 selection:text-socialry-pink-dark">
      <Navbar />
      <section className="py-16 bg-gray-50 min-h-[calc(100vh-200px)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-xl overflow-hidden">
            <div className="bg-gray-900 p-8 text-white text-center">
              <span className="text-socialry-pink text-[10px] font-bold tracking-[0.2em] uppercase mb-3 block">Reserve</span>
              <h2 className="text-3xl font-serif mb-2">Secure Your Date</h2>
              <p className="text-gray-400 font-light text-sm">Let's make your celebration unforgettable.</p>
            </div>
            
            <div className="p-8 md:p-12">
              {/* Package Selection in Checkout */}
              <div className="mb-12">
                <h3 className="font-serif text-2xl text-gray-900 mb-6">Selected Package</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {PACKAGES.map((pkg) => (
                    <div 
                      key={pkg.id}
                      onClick={() => setSelectedTier(pkg.id)}
                      className={cn(
                        "p-4 border cursor-pointer transition-all",
                        selectedTier === pkg.id ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-serif text-lg">{pkg.name}</h4>
                        {selectedTier === pkg.id && <Check className="w-4 h-4 text-gray-900" />}
                      </div>
                      <p className="text-sm text-gray-500">${pkg.price} / 24hrs</p>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Date Selection */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">Installation Date</label>
                    <input 
                      type="date" 
                      required
                      min={format(new Date(), 'yyyy-MM-dd')}
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (!endDate || e.target.value >= endDate) {
                          const nextDay = addDays(parseISO(e.target.value), 1);
                          setEndDate(format(nextDay, 'yyyy-MM-dd'));
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">Removal Date</label>
                    <input 
                      type="date" 
                      required
                      min={startDate ? format(addDays(parseISO(startDate), 1), 'yyyy-MM-dd') : format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>

                {/* Add-ons */}
                <div className="space-y-6">
                  <h3 className="font-serif text-2xl text-gray-900">Enhancements</h3>
                  
                  <div 
                    className={cn(
                      "flex items-center justify-between p-6 border transition-all cursor-pointer group",
                      isSpotlight ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-400"
                    )}
                    onClick={() => setIsSpotlight(!isSpotlight)}
                  >
                    <div className="flex items-center">
                      <div className={cn("w-12 h-12 flex items-center justify-center mr-6 transition-colors", isSpotlight ? "text-gray-900" : "text-gray-400")}>
                        <Moon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-serif text-lg text-gray-900">Night-Watch Spotlight Kit</p>
                        <p className="text-sm text-gray-500 font-light">Keep your sign visible all night long</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="font-serif text-lg mr-6">+$25</span>
                      <div className={cn("w-6 h-6 border flex items-center justify-center transition-colors", isSpotlight ? "bg-gray-900 border-gray-900" : "border-gray-300")}>
                        {isSpotlight && <Check className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                  </div>

                  {rushFee > 0 && (
                    <div className="flex items-center justify-between p-6 border border-orange-200 bg-orange-50/50">
                      <div className="flex items-center">
                        <div className="w-12 h-12 text-orange-900 flex items-center justify-center mr-6">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-serif text-lg text-orange-900">Rush Service Applied</p>
                          <p className="text-sm text-orange-800 font-light">Same-day installation fee</p>
                        </div>
                      </div>
                      <span className="font-serif text-lg text-orange-900">+$75</span>
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="space-y-8">
                  <h3 className="font-serif text-2xl text-gray-900">Event Details</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="Occasion (e.g., 10th Birthday)" 
                      required
                      className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400"
                      value={formData.occasion}
                      onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                    />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Delivery Address (Mooresville / Lake Norman area)" 
                    required
                    className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                  <textarea 
                    placeholder="Theme Preferences & Special Requests (e.g., 'Taylor Swift theme', 'Pink & Gold', 'Dinosaurs')" 
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors placeholder-gray-400 resize-none"
                    value={formData.theme}
                    onChange={(e) => setFormData({...formData, theme: e.target.value})}
                  />
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-8 space-y-4 border border-gray-100">
                  <h3 className="font-serif text-xl text-gray-900 mb-6">Order Summary</h3>
                  <div className="flex justify-between text-gray-600 font-light">
                    <span>{PACKAGES.find(p => p.id === selectedTier)?.name} (Base)</span>
                    <span>${basePrice}</span>
                  </div>
                  {extraDaysCost > 0 && (
                    <div className="flex justify-between text-gray-600 font-light">
                      <span>Additional Days ({duration - 1})</span>
                      <span>${extraDaysCost}</span>
                    </div>
                  )}
                  {isSpotlight && (
                    <div className="flex justify-between text-gray-600 font-light">
                      <span>Spotlight Kit</span>
                      <span>${spotlightCost}</span>
                    </div>
                  )}
                  {rushFee > 0 && (
                    <div className="flex justify-between text-orange-900 font-light">
                      <span>Rush Fee</span>
                      <span>${rushFee}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-6 flex justify-between text-2xl font-serif text-gray-900">
                    <span>Total</span>
                    <span>${totalCost}</span>
                  </div>
                </div>

                {/* Terms */}
                <div className="space-y-6">
                  <div className="h-48 overflow-y-auto p-6 bg-gray-50 text-xs text-gray-500 border border-gray-200 font-light leading-relaxed">
                    <h4 className="font-bold text-gray-900 mb-2 uppercase tracking-widest">1. Rental Agreement</h4>
                    <p className="mb-4"><strong>Ownership:</strong> All signs, stakes, and equipment are the property of The Socialry Signs. Removing, moving, or disposing of any part of the display is strictly prohibited.</p>
                    <p className="mb-4"><strong>Property Preparation:</strong> The Client must ensure the lawn is watered (if the ground is hard) and that all pet waste is cleared from the installation area prior to our arrival.</p>
                    <p className="mb-4"><strong>Liability & Damage:</strong> The Client is responsible for any damage to the signs caused by lawnmowers, string trimmers, pets, or unauthorized relocation. A replacement fee of $25 per graphic or $15 per letter will be invoiced for damaged items.</p>
                    <p className="mb-4"><strong>Installation Safety:</strong> Please do not attach balloons to the signs, as the heat from the sun can cause the latex to melt and damage the Coroplast.</p>
                    <p className="mb-4"><strong>Right of Entry:</strong> The Client grants The Socialry Signs permission to enter the yard for both installation and removal at the agreed-upon times.</p>
                    
                    <h4 className="font-bold text-gray-900 mt-6 mb-2 uppercase tracking-widest">2. Terms of Service</h4>
                    <p className="mb-4"><strong>Payment & Booking:</strong> Full payment is required at the time of booking to reserve your date. Your reservation is not confirmed until the transaction is complete.</p>
                    <p className="mb-4"><strong>Cancellation & Refunds:</strong> Cancellations made 48 hours prior to installation will receive a full refund. Cancellations within 24-48 hours will receive a 50% refund or a full credit toward a future date. No refunds will be issued for "Same-Day" rush orders or weather-related delays unless the weather prevents us from safely installing the signs.</p>
                    <p className="mb-4"><strong>Inclement Weather:</strong> In the event of extreme wind (30+ mph), lightning, or frozen ground, we reserve the right to reschedule or cancel the installation for safety reasons. If we cannot install due to weather, a full refund will be provided.</p>
                    <p className="mb-4"><strong>Service Area:</strong> Our standard pricing applies to the Mooresville and Lake Norman area. Locations outside a 15-mile radius of Mooresville may incur an additional delivery fee.</p>
                    <p className="mb-4"><strong>The "Same-Day" Policy:</strong> Same-day installations are subject to a $75 rush fee and are based strictly on inventory and crew availability.</p>
                  </div>
                  
                  <label className="flex items-start cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
                      checked={formData.agreedToTerms}
                      onChange={(e) => setFormData({...formData, agreedToTerms: e.target.checked})}
                    />
                    <span className="ml-3 text-sm text-gray-500 font-light group-hover:text-gray-900 transition-colors">
                      I have read and agree to the Rental Agreement and Terms of Service.
                    </span>
                  </label>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-gray-900 text-white text-sm font-bold tracking-widest uppercase hover:bg-socialry-pink transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-900"
                  disabled={!formData.agreedToTerms}
                >
                  Proceed to Checkout (${totalCost})
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
