import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/home/HeroSection';
import FeaturedSection from '../components/home/FeaturedSection';
import LatestSection from '../components/home/LatestSection';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        <FeaturedSection />
        <LatestSection />
        
        {/* Owner CTA Section */}
        <section className="py-24 bg-brand-600 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-brand-500 opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-brand-700 opacity-50 blur-3xl"></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <Home className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Punya Kost atau Apartemen?
            </h2>
            <p className="text-lg text-brand-100 mb-10 max-w-2xl mx-auto">
              Bergabunglah dengan ribuan pemilik properti lainnya. Kelola kost Anda dengan mudah dan jangkau lebih banyak pencari kost di seluruh Indonesia.
            </p>
            <Link to="/register" className="inline-flex bg-white text-brand-600 hover:bg-gray-50 px-8 py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Daftarkan Properti Anda Sekarang
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
