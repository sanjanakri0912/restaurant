
import React, { useState, useEffect } from 'react';
import StarIcon from './icons/StarIcon';

interface RoomCardProps {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  images?: string[]; // Optional array of images for carousel
}

const RoomCard: React.FC<RoomCardProps> = ({ name, description, price, imageUrl, rating, images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Use images array if provided, otherwise use single imageUrl
  const displayImages = images && images.length > 0 ? images : [imageUrl];

  useEffect(() => {
    // Only auto-rotate if there are multiple images
    if (displayImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % displayImages.length);
      }, 4000); // Change image every 4 seconds

      return () => clearInterval(interval);
    }
  }, [displayImages.length]);

  return (
    <div className="bg-brand-light rounded-2xl shadow-lg overflow-hidden flex flex-col group transform hover:-translate-y-2 transition-transform duration-300">
      <div className="relative">
        <div className="relative overflow-hidden h-56">
          {displayImages.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt={name} 
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="absolute top-0 right-0 bg-brand-primary text-brand-light p-2 rounded-bl-2xl text-sm font-bold">
          ₹{price}
        </div>
        {/* Dots indicator for multiple images */}
        {displayImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
            {displayImages.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow min-h-[180px]">
        <h3 className="text-xl font-bold font-serif mb-2 text-brand-dark">{name}</h3>
        <div className="flex items-center mb-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`} />
          ))}
        </div>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default RoomCard;