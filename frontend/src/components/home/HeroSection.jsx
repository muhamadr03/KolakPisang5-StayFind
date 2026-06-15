import React from 'react';
import SearchBar from './SearchBar';

const HeroSection = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-gray-900 pt-20 pb-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80" 
          alt="Modern living room" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white font-heading tracking-tight mb-6 animate-fade-in-up">
          Temukan Kost <span className="text-brand-400">Impianmu</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
          Lebih dari 10.000 pilihan kost eksklusif dengan fasilitas lengkap di seluruh Indonesia.
        </p>
        
        {/* Search Bar Component */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl md:rounded-full p-2 md:p-3 shadow-2xl">
          <SearchBar />
        </div>
        
        {/* Quick Tags */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <span className="text-sm text-gray-400">Pencarian populer:</span>
          {['Jakarta Selatan', 'Dekat UI', 'Bandung', 'Kost Eksklusif'].map((tag) => (
            <span key={tag} className="text-sm text-gray-300 hover:text-white cursor-pointer transition-colors border-b border-dashed border-gray-500 hover:border-white pb-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
