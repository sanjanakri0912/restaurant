import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80',
      alt: 'Restaurant outdoor patio'
    },
    {
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80',
      alt: 'Delicious food spread on table'
    },
    {
      src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80',
      alt: 'Warm dining atmosphere'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
      
      {/* Image Carousel */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-20 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 leading-tight shadow-text">
          Savor Exquisite Flavors<br/>at Restaurant
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 shadow-text">
          A culinary journey where tradition meets innovation. Indulge in an unforgettable dining experience.
        </p>
      </div>
      
      {/* Dots indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;