import React, { useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';

const ImageGallery = ({ images = [] }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  if (!images || images.length === 0) return null;

  const openLightbox = (idx) => {
    setCurrentImageIdx(idx);
    setLightboxOpen(true);
  };

  // Up to 5 images for the grid
  const displayImages = images.slice(0, 5);

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className={`grid grid-cols-1 ${displayImages.length > 1 ? 'md:grid-cols-2' : ''} gap-2 h-[300px] md:h-[500px]`}>
          
          {/* Main Image */}
          <div 
            className="w-full h-full relative group cursor-pointer"
            onClick={() => openLightbox(0)}
          >
            <img 
              src={displayImages[0].image_url} 
              alt="Property main" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
          </div>

          {/* Grid of smaller images */}
          {displayImages.length > 1 && (
            <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-2 h-full">
              {displayImages.slice(1, 5).map((img, idx) => (
                <div 
                  key={img.id} 
                  className="w-full h-full relative group cursor-pointer overflow-hidden"
                  onClick={() => openLightbox(idx + 1)}
                >
                  <img 
                    src={img.image_url} 
                    alt={`Property ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  
                  {/* Show "View all photos" button on the last image if there are more */}
                  {idx === 3 && images.length > 5 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white font-medium text-lg">+{images.length - 5} foto</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mobile View All Photos Button */}
        <button 
          onClick={() => openLightbox(0)}
          className="md:hidden absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-lg text-sm font-medium shadow-sm flex items-center"
        >
          <ImageIcon className="w-4 h-4 mr-2" />
          Lihat semua foto
        </button>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center">
          <button 
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-5xl w-full max-h-screen p-4 flex flex-col items-center">
            <img 
              src={images[currentImageIdx].image_url} 
              alt={`Gallery ${currentImageIdx}`} 
              className="max-w-full max-h-[80vh] object-contain"
            />
            
            <div className="mt-4 flex gap-2 overflow-x-auto py-2 w-full justify-center">
              {images.map((img, idx) => (
                <button 
                  key={img.id}
                  onClick={() => setCurrentImageIdx(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    currentImageIdx === idx ? 'border-brand-500 opacity-100' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;
