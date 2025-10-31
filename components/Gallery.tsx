
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://picsum.photos/600/400?random=11",
    "https://picsum.photos/600/800?random=12",
    "https://picsum.photos/600/400?random=13",
    "https://picsum.photos/600/800?random=14",
    "https://picsum.photos/600/400?random=15",
    "https://picsum.photos/600/400?random=16",
  ];

  return (
    <section id="gallery" className="py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">A Feast for the Eyes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A glimpse into the world of culinary artistry and cozy ambiance that awaits you at Restaurant.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="grid gap-4">
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[0]} alt="Restaurant Gallery Image"/>
                </div>
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[1]} alt="Restaurant Gallery Image"/>
                </div>
            </div>
            <div className="grid gap-4">
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[2]} alt="Restaurant Gallery Image"/>
                </div>
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[3]} alt="Restaurant Gallery Image"/>
                </div>
            </div>
             <div className="grid gap-4 col-span-2">
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[4]} alt="Restaurant Gallery Image"/>
                </div>
                <div>
                    <img className="h-auto max-w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" src={images[5]} alt="Restaurant Gallery Image"/>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;