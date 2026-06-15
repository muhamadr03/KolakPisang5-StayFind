import React from 'react';
import { Link } from 'react-router-dom';
import { useProperties } from '../../hooks/useProperties';
import PropertyCard from '../ui/PropertyCard';
import { PropertyCardSkeleton } from '../ui/Skeleton';

const LatestSection = () => {
  const { data, loading, error } = useProperties({});

  if (error) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Kost Terbaru</h2>
            <p className="text-gray-500">Listing kost yang baru saja ditambahkan</p>
          </div>
          <Link to="/kost" className="hidden md:inline-flex text-brand-600 font-medium hover:text-brand-700 transition-colors">
            Lihat Semua &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))
          ) : (
            data?.data?.slice(0, 8).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </div>
        
        <div className="text-center md:hidden">
          <Link to="/kost" className="btn-outline inline-flex w-auto px-8">
            Lihat Semua Kost
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestSection;
