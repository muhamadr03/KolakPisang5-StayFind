import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ImageGallery from '../components/property/ImageGallery';
import FacilitiesList from '../components/property/FacilitiesList';
import RoomCard from '../components/property/RoomCard';
import LocationMap from '../components/property/LocationMap';
import Badge from '../components/ui/Badge';
import { useProperty } from '../hooks/useProperty';
import { MapPin, ChevronDown, ChevronUp, Share2, Heart, CheckCircle2 } from 'lucide-react';
import { formatRupiah, getGenderLabel } from '../lib/helpers';
import Skeleton from '../components/ui/Skeleton';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { property, loading, error } = useProperty(id);
  const [descExpanded, setDescExpanded] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 pb-12 max-w-7xl mx-auto px-4 w-full">
          <Skeleton className="w-full h-96 mb-8 rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
               <Skeleton className="w-3/4 h-10" />
               <Skeleton className="w-1/2 h-6" />
               <Skeleton className="w-full h-32" />
            </div>
            <div>
               <Skeleton className="w-full h-64 rounded-2xl" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 pb-12 flex items-center justify-center text-center px-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Properti tidak ditemukan</h2>
            <p className="text-gray-500 mb-6">Mungkin ID properti salah atau sudah dihapus.</p>
            <Link to="/kost" className="btn-primary inline-flex w-auto px-6">Kembali Cari Kost</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant={property.gender_type}>{getGenderLabel(property.gender_type)}</Badge>
                {property.verifications?.length > 0 && (
                  <Badge variant="success" className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-2">
                {property.title}
              </h1>
              <p className="text-gray-500 flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                {property.address}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button className="flex items-center justify-center p-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center p-2 rounded-full border border-gray-200 hover:bg-red-50 hover:text-red-500 text-gray-600 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Photo Gallery */}
          <ImageGallery images={property.images} />

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8 relative">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Description */}
              <section>
                <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-4">Tentang Kost Ini</h2>
                <div className="text-gray-600 leading-relaxed text-lg font-light">
                  <p className={!descExpanded ? "line-clamp-3" : ""}>
                    {property.description}
                  </p>
                  <button 
                    onClick={() => setDescExpanded(!descExpanded)}
                    className="flex items-center font-medium text-brand-600 hover:text-brand-700 mt-2"
                  >
                    {descExpanded ? (
                      <><ChevronUp className="w-4 h-4 mr-1" /> Sembunyikan</>
                    ) : (
                      <><ChevronDown className="w-4 h-4 mr-1" /> Baca selengkapnya</>
                    )}
                  </button>
                </div>
              </section>

              <hr className="border-gray-100" />

              {/* Facilities */}
              <section>
                <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-6">Fasilitas Kost</h2>
                <FacilitiesList facilities={property.facilities} />
              </section>

              <hr className="border-gray-100" />

              {/* Available Rooms */}
              <section>
                <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-6">
                  Kamar Tersedia <span className="text-brand-600">({property.rooms?.length || 0})</span>
                </h2>
                {property.rooms && property.rooms.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.rooms.map(room => (
                      <RoomCard key={room.id} room={room} />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">Saat ini tidak ada kamar yang tersedia.</p>
                )}
              </section>

              <hr className="border-gray-100" />

              {/* Location Map */}
              <section>
                <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-6">Lokasi</h2>
                <LocationMap 
                  latitude={property.latitude} 
                  longitude={property.longitude} 
                  address={property.address} 
                />
              </section>
              
            </div>

            {/* Sidebar Pricing Card */}
            <div className="relative">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl sticky top-24">
                <div className="mb-6">
                  <p className="text-gray-500 mb-1">Mulai dari</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-heading font-bold text-gray-900">
                      {formatRupiah(property.price_per_month)}
                    </span>
                    <span className="text-gray-500">/ bulan</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                    <span className="text-gray-500">Tipe Kost</span>
                    <span className="font-medium">{getGenderLabel(property.gender_type)}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                    <span className="text-gray-500">Sisa Kamar</span>
                    <span className="font-medium text-brand-600">{property.room_available} Kamar</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="btn-primary w-full shadow-brand-500/30 shadow-lg">
                    Ajukan Sewa
                  </button>
                  <button className="btn-outline w-full">
                    Hubungi Pemilik
                  </button>
                </div>

                {/* Owner info */}
                {property.owner && (
                  <div className="mt-8 flex items-center pt-6 border-t border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-lg font-bold">
                      {property.owner.full_name?.charAt(0) || 'O'}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-500">Dikelola oleh</p>
                      <p className="font-medium text-gray-900">{property.owner.full_name}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetailPage;
