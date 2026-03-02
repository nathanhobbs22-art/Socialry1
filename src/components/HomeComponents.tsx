import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

// Types
export type PackageTier = 'mini' | 'signature' | 'grand';

export interface Package {
  id: PackageTier;
  name: string;
  price: number;
  description: string;
  features: string[];
  image?: string;
}

export const PACKAGES: Package[] = [
  {
    id: 'mini',
    name: 'The Mini Milestone',
    price: 100,
    description: 'A focused, high-impact display for smaller yards or intimate celebrations.',
    features: ['Compact Design', 'Theme Graphics', '1 Day Rental', 'Setup & Takedown'],
    image: 'https://drive.google.com/uc?export=view&id=16hnjTjIgt-2aUvKnAbAqJQRCJO1oGhzn'
  },
  {
    id: 'signature',
    name: 'The Signature Socialry',
    price: 150,
    description: 'Our most popular full-scale display with custom graphics and name sets.',
    features: ['Full Name Set', 'Custom Graphics', 'Theme Coordination', '1 Day Rental', 'Setup & Takedown'],
  },
  {
    id: 'grand',
    name: 'The Grand Gala',
    price: 200,
    description: 'An oversized, multi-layered "showstopper" installation for maximum impact.',
    features: ['Oversized Display', 'Multi-layered Graphics', 'Premium Accents', '1 Day Rental', 'Setup & Takedown', 'Photo Op Station'],
  },
];

export const Hero = () => (
  <div className="relative bg-socialry-cream overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80" 
        alt="Elegant celebration" 
        className="w-full h-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-black/40" />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Mooresville & Lake Norman
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 leading-tight">
            Curated <span className="italic">Celebrations</span>
          </h1>
          <p className="text-base text-white/90 mb-6 max-w-xl mx-auto font-light leading-relaxed">
            Premium yard card rentals designed to make your milestones unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/checkout" className="px-6 py-2 bg-white text-gray-900 text-xs font-bold tracking-widest uppercase hover:bg-socialry-pink hover:text-white transition-all duration-300">
              Reserve Your Date
            </a>
            <a href="#packages" className="px-6 py-2 border border-white text-white text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-gray-900 transition-all duration-300">
              View Collection
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 bg-socialry-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-socialry-pink text-[10px] font-bold tracking-[0.2em] uppercase mb-3 block">Portfolio</span>
          <h2 className="text-3xl font-serif text-gray-900 mb-4">Recent Installations</h2>
          <p className="text-base text-gray-500 font-light">Curated moments worth sharing.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { url: "https://drive.google.com/uc?export=view&id=16hnjTjIgt-2aUvKnAbAqJQRCJO1oGhzn", title: "Installation 1" },
            { url: "https://drive.google.com/uc?export=view&id=1p8oIN-TjpFd366o9vmvCu2UIzvrwaoHP", title: "Installation 2" },
            { url: "https://drive.google.com/uc?export=view&id=195D8zlE05km947InQ2PnaRO86yV0-Nl9", title: "Installation 3" },
            { url: "https://drive.google.com/uc?export=view&id=1PbW1-G4AUc7_p23WZmuF_cCZtS9aftrs", title: "Installation 4" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative group overflow-hidden aspect-square bg-gray-100 cursor-pointer"
              onClick={() => setSelectedImage(item.url)}
            >
              <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xs font-bold tracking-widest uppercase border border-white px-3 py-1">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 text-white hover:text-socialry-pink transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Enlarged view" 
              className="max-w-full max-h-[90vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const PricingSection = () => {
  const navigate = useNavigate();
  const [selectedTier, setSelectedTier] = useState<PackageTier>('signature');

  const handleSelect = (id: PackageTier) => {
    setSelectedTier(id);
    navigate(`/checkout?tier=${id}`);
  };

  return (
    <section id="packages" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-socialry-pink text-[10px] font-bold tracking-[0.2em] uppercase mb-3 block">The Collection</span>
          <h2 className="text-3xl font-serif text-gray-900 mb-4">Choose Your Experience</h2>
          <p className="text-base text-gray-500 font-light max-w-xl mx-auto">
            From intimate gatherings to grand galas, we have a curated package for every lawn.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -5 }}
              className={cn(
                "relative p-8 border transition-all cursor-pointer flex flex-col group",
                selectedTier === pkg.id 
                  ? "border-gray-900 bg-gray-50" 
                  : "border-gray-100 bg-white hover:border-gray-300 hover:shadow-lg"
              )}
              onClick={() => handleSelect(pkg.id)}
            >
              {pkg.id === 'signature' && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-1 text-[10px] font-bold tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-serif text-gray-900 mb-2">{pkg.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-serif text-gray-900">${pkg.price}</span>
                <span className="text-gray-400 ml-2 font-light text-sm">/ 24 hrs</span>
              </div>
              <p className="text-gray-500 mb-8 min-h-[3rem] leading-relaxed font-light text-sm">{pkg.description}</p>
              <ul className="space-y-3 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-600 font-light text-sm">
                    <div className="w-1 h-1 rounded-full bg-socialry-pink mr-3 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              {pkg.image && (
                <div className="mb-8 overflow-hidden rounded-sm border border-gray-100 aspect-[4/3]">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              )}
              <button className={cn(
                "w-full py-3 text-xs font-bold tracking-widest uppercase transition-all mt-auto border",
                selectedTier === pkg.id
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-transparent text-gray-900 border-gray-200 group-hover:border-gray-900 group-hover:bg-gray-900 group-hover:text-white"
              )}>
                {selectedTier === pkg.id ? 'Selected' : 'Select Package'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => (
  <section id="faq" className="py-16 bg-white">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif text-gray-900 mb-3">Common Questions</h2>
        <p className="text-base text-gray-500 font-light">Everything you need to know.</p>
      </div>
      <div className="space-y-6">
        {[
          { q: "How long is the rental for?", a: "Our standard rental period is 24 hours. We typically install the evening before or morning of your event and pick up the following day. Additional days can be added for $50/day." },
          { q: "What if it rains?", a: "We install in rain or shine! However, we cannot install during severe weather (lightning, high winds, frozen ground). If we have to cancel due to safety, you'll receive a full refund." },
          { q: "Can I customize the colors and graphics?", a: "Absolutely! Our Signature and Grand packages include custom graphics and theme coordination. Just let us know your preferences in the booking form." },
          { q: "Do you service my area?", a: "We primarily serve Mooresville and the Lake Norman area. Locations outside a 15-mile radius may incur a small delivery fee." }
        ].map((item, i) => (
          <div key={i} className="border-b border-gray-100 pb-6">
            <h3 className="font-serif text-lg text-gray-900 mb-2">{item.q}</h3>
            <p className="text-gray-500 font-light text-sm leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
