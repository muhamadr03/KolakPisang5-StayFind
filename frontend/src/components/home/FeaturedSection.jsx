import React from 'react';
import { useProperties } from '../../hooks/useProperties';
import PropertyCard from '../ui/PropertyCard';
import { PropertyCardSkeleton } from '../ui/Skeleton';

const FeaturedSection = () => {
  const { data, loading, error } = useProperties({ featured: true });

  if (error) return null; // Don't show section if error on featured

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Pilihan Terbaik</h2>
            <p className="text-gray-500">Kost rekomendasi pilihan dengan fasilitas lengkap</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))
          ) : (
            data?.data?.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
