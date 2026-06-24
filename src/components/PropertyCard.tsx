import React from 'react';
import { BedDouble, Bath, Square, MapPin, CheckCircle } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  key?: React.Key;
  property: Property;
  onSelect: (propertyId: string) => void;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  // Helper to format price elegantly
  const formatPrice = (price: number) => {
    if (price >= 1000000000) {
      return `${(price / 1000000000).toFixed(1)} Billion`;
    } else if (price >= 1000000) {
      return `${(price / 1000000).toFixed(0)} Million`;
    }
    return price.toLocaleString();
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group h-full">
      {/* Property Image Cover */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Purpose Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="px-3 py-1 bg-[#0A2342] text-[#C8A44D] text-[10px] font-bold uppercase tracking-wider rounded-md shadow-md">
            {property.purpose === 'buy' ? 'For Sale' : property.purpose === 'rent' ? 'For Rent' : 'Short-Let'}
          </span>
          {property.estateName && (
            <span className="px-2.5 py-0.5 bg-slate-900/80 text-white text-[9px] font-medium tracking-wide rounded shadow backdrop-blur-xs">
              {property.estateName}
            </span>
          )}
        </div>

        {/* Verification Checkmark */}
        <div className="absolute top-3 right-3 flex items-center space-x-1 bg-emerald-500 text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-md">
          <CheckCircle className="h-3 w-3 fill-current" />
          <span>AGIS Verified</span>
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 left-3 bg-[#FCFBF9] text-[#0A2342] px-3.5 py-1.5 rounded-lg shadow-lg border-l-4 border-[#C8A44D]">
          <span className="text-sm font-black tracking-tight">
            ₦{formatPrice(property.price)}
            {property.purpose === 'rent' && <span className="text-[10px] text-gray-500 font-normal">/year</span>}
            {property.purpose === 'short-let' && <span className="text-[10px] text-gray-500 font-normal">/night</span>}
          </span>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center text-xs text-gray-400 mb-2 font-medium">
            <MapPin className="h-3.5 w-3.5 mr-1 text-[#C8A44D]" />
            <span>{property.location}, Abuja</span>
          </div>

          <h3 className="text-base font-bold text-gray-900 group-hover:text-[#0A2342] transition-colors leading-snug mb-3">
            {property.title}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
            {property.description}
          </p>
        </div>

        <div>
          {/* Amenities Badges Row */}
          {property.beds > 0 && (
            <div className="flex items-center justify-between border-t border-gray-100 pt-3.5 mb-4 text-gray-600">
              <div className="flex items-center space-x-1.5">
                <BedDouble className="h-4 w-4 text-[#C8A44D]" />
                <span className="text-xs font-semibold">{property.beds} <span className="text-[10px] text-gray-400 font-normal">Beds</span></span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Bath className="h-4 w-4 text-[#C8A44D]" />
                <span className="text-xs font-semibold">{property.baths} <span className="text-[10px] text-gray-400 font-normal">Baths</span></span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Square className="h-3.5 w-3.5 text-[#C8A44D]" />
                <span className="text-xs font-semibold">{property.sqm} <span className="text-[10px] text-gray-400 font-normal">Sqm</span></span>
              </div>
            </div>
          )}

          {property.beds === 0 && (
            <div className="flex items-center justify-between border-t border-gray-100 pt-3.5 mb-4 text-gray-600">
              <span className="text-xs font-bold text-[#C8A44D] bg-[#C8A44D]/10 px-2 py-1 rounded">
                Land Development Plot
              </span>
              <div className="flex items-center space-x-1.5">
                <Square className="h-3.5 w-3.5 text-[#C8A44D]" />
                <span className="text-xs font-semibold">{property.sqm} <span className="text-[10px] text-gray-400 font-normal">Sqm</span></span>
              </div>
            </div>
          )}

          {/* CTA Button */}
          <button
            onClick={() => onSelect(property.id)}
            className="w-full py-2.5 bg-gray-50 group-hover:bg-[#0A2342] text-gray-800 group-hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-gray-200 group-hover:border-transparent transition-all duration-200 cursor-pointer text-center"
          >
            View Property Details
          </button>
        </div>
      </div>
    </div>
  );
}
