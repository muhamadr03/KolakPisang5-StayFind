import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PropertyCard from '../components/ui/PropertyCard';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import { useProperties } from '../hooks/useProperties';
import { Search, Filter, X } from 'lucide-react';

const PropertyListPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    gender_type: searchParams.get('gender_type') || '',
    city: searchParams.get('city') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { data, loading, error } = useProperties(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = (e) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    navigate(`/kost?${params.toString()}`);
    setMobileFilterOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      {/* Search Header */}
      <div className="bg-brand-600 pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <form onSubmit={applyFilters} className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Cari nama kost atau alamat..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-accent-500"
              />
            </div>
            <button type="submit" className="hidden md:block bg-accent-500 hover:bg-accent-600 text-white px-8 py-3 rounded-xl font-medium shadow-sm transition-colors">
              Cari
            </button>
            <button 
              type="button" 
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center justify-center bg-white text-gray-700 px-4 py-3 rounded-xl shadow-sm"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filter
            </button>
          </form>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex gap-8 relative">
        
        {/* Desktop Sidebar Filter */}
        <aside className="hidden md:block w-72 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="font-heading font-semibold text-lg mb-6 flex items-center">
              <Filter className="w-5 h-5 mr-2" /> Filter Pencarian
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Kost</label>
                <select name="gender_type" value={filters.gender_type} onChange={handleFilterChange} className="input-field">
                  <option value="">Semua Tipe</option>
                  <option value="male">Kost Putra</option>
                  <option value="female">Kost Putri</option>
                  <option value="mixed">Kost Campur</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kota</label>
                <select name="city" value={filters.city} onChange={handleFilterChange} className="input-field">
                  <option value="">Semua Kota</option>
                  <option value="Bandung">Bandung</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="Yogyakarta">Yogyakarta</option>
                  <option value="Surabaya">Surabaya</option>
                  <option value="Semarang">Semarang</option>
                  <option value="Malang">Malang</option>
                  <option value="Depok">Depok</option>
                  <option value="Tangerang">Tangerang</option>
                  <option value="Bogor">Bogor</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Harga Minimum</label>
                <input type="number" name="min_price" value={filters.min_price} onChange={handleFilterChange} placeholder="Rp" className="input-field" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Harga Maksimum</label>
                <input type="number" name="max_price" value={filters.max_price} onChange={handleFilterChange} placeholder="Rp" className="input-field" />
              </div>

              <button onClick={applyFilters} className="btn-primary w-full">
                Terapkan Filter
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50">
            <div className="bg-white w-full max-w-md h-[90vh] sm:h-auto sm:rounded-2xl rounded-t-2xl flex flex-col animate-slide-up sm:animate-fade-in">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-heading font-semibold text-lg flex items-center">
                  <Filter className="w-5 h-5 mr-2" /> Filter
                </h3>
                <button onClick={() => setMobileFilterOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-4 overflow-y-auto flex-grow space-y-6">
                 {/* Similar fields as desktop */}
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Kost</label>
                  <select name="gender_type" value={filters.gender_type} onChange={handleFilterChange} className="input-field">
                    <option value="">Semua Tipe</option>
                    <option value="male">Kost Putra</option>
                    <option value="female">Kost Putri</option>
                    <option value="mixed">Kost Campur</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kota</label>
                  <select name="city" value={filters.city} onChange={handleFilterChange} className="input-field">
                    <option value="">Semua Kota</option>
                    <option value="Bandung">Bandung</option>
                    <option value="Jakarta">Jakarta</option>
                    <option value="Yogyakarta">Yogyakarta</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min Harga</label>
                    <input type="number" name="min_price" value={filters.min_price} onChange={handleFilterChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Harga</label>
                    <input type="number" name="max_price" value={filters.max_price} onChange={handleFilterChange} className="input-field" />
                  </div>
                </div>
              </div>
              <div className="p-4 border-t">
                <button onClick={applyFilters} className="btn-primary w-full">Terapkan</button>
              </div>
            </div>
          </div>
        )}

        {/* Results Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-heading font-bold text-gray-900">
              Menampilkan {data?.data?.length || 0} hasil pencarian
            </h1>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
              Gagal memuat data kost. Silakan coba lagi.
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : data?.data?.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">Kost tidak ditemukan</h3>
              <p className="text-gray-500">Coba ubah kata kunci atau filter pencarian Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.data?.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyListPage;
