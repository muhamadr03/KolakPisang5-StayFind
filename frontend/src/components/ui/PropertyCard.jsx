import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import Badge from './Badge';
import { formatRupiah, getGenderLabel } from '../../lib/helpers';

const PropertyCard = ({ property }) => {
  return (
    <Link to={`/kost/${property.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col group-hover:-translate-y-1">
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          <img 
            src={property.thumbnail || 'https://via.placeholder.com/800x600?text=No+Image'} 
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={property.gender_type}>
              {getGenderLabel(property.gender_type)}
            </Badge>
            {property.room_available > 0 ? (
              <Badge variant="success">Sisa {property.room_available} Kamar</Badge>
            ) : (
              <Badge variant="danger">Penuh</Badge>
            )}
          </div>
          {/* Rating */}
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-accent-500 text-accent-500" />
            <span className="text-xs font-semibold">4.8</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-heading font-semibold text-gray-900 line-clamp-1 flex-grow">
              {property.title}
            </h3>
          </div>
          
          <div className="flex items-center text-gray-500 text-sm mb-3">
            <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
            <span className="line-clamp-1">{property.city || property.address}</span>
          </div>

          <div className="mt-auto pt-3 border-t border-gray-50">
            <div className="flex items-baseline">
              <span className="text-lg font-bold text-accent-600">{formatRupiah(property.price_per_month)}</span>
              <span className="text-gray-500 text-xs ml-1">/ bulan</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
