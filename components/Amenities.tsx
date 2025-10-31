
import React from 'react';

const AmenityItem: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center space-x-4">
    <div className="flex-shrink-0 bg-brand-primary/10 text-brand-primary rounded-full p-3">
      {icon}
    </div>
    <span className="font-semibold text-brand-dark">{title}</span>
  </div>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


const Amenities: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6">More Than Just A Meal</h2>
            <p className="text-lg text-gray-600 mb-8">
              We believe in serving not just food, but experiences. From our ingredients to our ambiance, every detail is curated for your delight.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AmenityItem icon={<CheckIcon />} title="Fresh Ingredients" />
              <AmenityItem icon={<CheckIcon />} title="World-Class Chefs" />
              <AmenityItem icon={<CheckIcon />} title="Cozy Ambiance" />
              <AmenityItem icon={<CheckIcon />} title="Fine Dining" />
              <AmenityItem icon={<CheckIcon />} title="Live Music Nights" />
              <AmenityItem icon={<CheckIcon />} title="Private Dining" />
            </div>
            <a href="#" className="mt-10 inline-block bg-brand-primary text-brand-light font-bold py-4 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
              About Us
            </a>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/600/700?random=106" alt="Restaurant interior with cozy lighting" className="w-full h-full object-cover"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;