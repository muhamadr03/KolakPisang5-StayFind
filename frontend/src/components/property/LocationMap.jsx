import React from 'react';

const LocationMap = ({ latitude, longitude, address }) => {
  // If no lat/lng, fallback to a search query based on address
  const mapSrc = latitude && longitude 
    ? `https://maps.google.com/maps?q=${latitude},${longitude}&hl=id&z=15&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(address)}&hl=id&z=15&output=embed`;

  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative">
      <iframe
        title="Property Location"
        src={mapSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0"
      ></iframe>
    </div>
  );
};

export default LocationMap;
