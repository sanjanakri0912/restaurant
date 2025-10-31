import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
      <img
        src="https://picsum.photos/1920/1080?random=101"
        alt="Delicious gourmet food spread"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 leading-tight shadow-text">
          Savor Exquisite Flavors<br/>at Restaurant
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 shadow-text">
          A culinary journey where tradition meets innovation. Indulge in an unforgettable dining experience.
        </p>
      </div>
    </section>
  );
};

export default Hero;